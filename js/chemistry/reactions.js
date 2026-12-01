'use strict';

  function wrapIon(ion, n){
    const text = String(ion);
    if (n > 1 && ionIsPoly(text) && !text.startsWith('[') && !text.startsWith('(')) return `(${text})`;
    return text;
  }
  function fmtIon(ion){
    return String(ion).replace(/\d/g, d => UNI_SUB[+d] || d);
  }
  function ionFormula(cation, cCharge, anion, aCharge){
    const cc = Math.abs(cCharge || 1);
    const ac = Math.abs(aCharge || 1);
    const g = gcdInt(cc, ac);
    const nC = ac / g;
    const nA = cc / g;
    return `${wrapIon(fmtIon(cation), nC)}${uniSub(nC)}${wrapIon(fmtIon(anion), nA)}${uniSub(nA)}`;
  }
  const HYDROX_SOLUBLE = new Set(['Li', 'Na', 'K', 'Rb', 'Cs', 'Ca', 'Sr', 'Ba', 'NH4']);
  const INSOLUBLE_SALT = {
    'Ag|Cl': 1, 'Pb|Cl': 1, 'Hg|Cl': 1,
    'Ag|Br': 1, 'Pb|Br': 1, 'Hg|Br': 1,
    'Ag|I': 1, 'Pb|I': 1, 'Hg|I': 1,
    'Ba|SO4': 1, 'Pb|SO4': 1, 'Sr|SO4': 1,
    'Ba|CO3': 1, 'Ca|CO3': 1, 'Mg|CO3': 1, 'Fe|CO3': 1, 'Cu|CO3': 1, 'Zn|CO3': 1, 'Ag|CO3': 1, 'Pb|CO3': 1,
    'Ag|PO4': 1, 'Ca|PO4': 1, 'Mg|PO4': 1, 'Fe|PO4': 1, 'Cu|PO4': 1, 'Zn|PO4': 1, 'Al|PO4': 1,
    'Ba|CrO4': 1, 'Pb|CrO4': 1, 'Ag|CrO4': 1,
    'Ca|SO3': 1, 'Ba|SO3': 1
  };
  function saltInsoluble(cation, anion){
    if (!cation || !anion) return false;
    if (anion === 'OH') return !HYDROX_SOLUBLE.has(cation);
    return !!INSOLUBLE_SALT[`${cation}|${anion}`];
  }
  const ION_COLOR = {
    Cu: '#38bdf8', Fe: '#bbf7d0', Fe3: '#d97706', Cr: '#4d7c0f', Ni: '#86efac', Co: '#f9a8d4',
    Mn: '#f8fafc', Ag: '#f1f5f9', Pb: '#f8fafc', Hg: '#94a3b8', Cd: '#f8fafc', Sn: '#e2e8f0',
    Zn: '#f8fafc', Al: '#f8fafc', Mg: '#f8fafc', Ca: '#f8fafc', Ba: '#f8fafc'
  };
  function ionColor(sym){ return ION_COLOR[sym] || '#e2e8f0'; }
  function elementBySym(sym){
    return chemicals.find(c => c.element && c.element.sym === sym) || null;
  }
  function modelElement(c){
    return !!(c && c.element && c.element.model && !c.element.noChem);
  }
  function metalActivityOf(c){
    if (!c || !c.element) return 15;
    const a = c.element.activity;
    return a > 0 ? a : 15;
  }
  function cationActivityOf(sym){
    const el = elementBySym(sym);
    if (!el || !el.element.activity) return null;
    return el.element.activity;
  }

  function neutralDataGeneric(acid, base){
    if (!acid.acid || !base.base) return null;
    const protonAcceptor = base.id === 'nh3' || base.family === 'amine';
    const salt = ionFormula(base.base.cation, base.base.charge, acid.acid.anion, acid.acid.charge);
    const aq = Math.abs(acid.acid.charge || 1);
    const bc = Math.abs(base.base.charge || 1);
    const nWater = (aq * bc) / gcdInt(aq, bc);
    const products = protonAcceptor ? [salt] : [salt, `${nWater > 1 ? nWater : ''}H₂O`];
    const finalPh = protonAcceptor ? 5.5 : (acid.acid.strong && !base.base.weak ? 7 : !acid.acid.strong && !base.base.weak ? 8.4 : 6.6);
    const temp = acid.id === 'h2so4d' ? (protonAcceptor ? 50 : 68) : (base.base.weak ? 30 : 35);
    const cloudy = (base.base.cation === 'Ba' || base.base.cation === 'Ca') && acid.acid.anion === 'SO4';
    return { products, finalPh, temp, cloudy };
  }

  function formulaAtoms(formula){
    const subs = '₀₁₂₃₄₅₆₇₈₉';
    const s = String(formula || '');
    const out = {};
    let i = 0;
    while (i < s.length) {
      const m = /^([A-Z][a-z]?)([₀-₉]*)/.exec(s.slice(i));
      if (!m) { i++; continue; }
      const n = m[2] ? Number(m[2].split('').map(d => subs.indexOf(d)).join('')) : 1;
      out[m[1]] = (out[m[1]] || 0) + n;
      i += m[0].length;
    }
    return out;
  }

  function carbonateProductsGeneric(acid, carbonate){
    if (!acid.acid || !carbonate.salt) return null;
    const s = carbonate.salt;
    const aH = Math.abs(acid.acid.charge || 1);
    const acidAnionCharge = Math.abs(acid.acid.charge || 1);
    const anionCharge = Math.abs(s.aCharge || 2);
    const g1 = gcdInt(aH, anionCharge);
    const acidCoef = anionCharge / g1;
    const carbonCoef = aH / g1;
    const salt = ionFormula(s.cation, s.cCharge, acid.acid.anion, acid.acid.charge);
    const cationAtoms = anionCharge / gcdInt(Math.abs(s.cCharge || 1), anionCharge);
    const saltCations = acidAnionCharge / gcdInt(Math.abs(s.cCharge || 1), acidAnionCharge);
    const saltCoef = carbonCoef * cationAtoms / saltCations;
    const co2 = carbonCoef > 1 ? `${carbonCoef}CO₂↑` : 'CO₂↑';
    const water = carbonCoef > 1 ? `${carbonCoef}H₂O` : 'H₂O';
    const products = [`${saltCoef > 1 ? saltCoef : ''}${salt}`, co2, water];
    return { products, acidCoef, carbonCoef };
  }

  function acidOxideInfoGeneric(acid, oxide){
    if (!acid.acid || !oxide.oxide || !oxide.oxide.cation) return null;
    const product = ionFormula(oxide.oxide.cation, oxide.oxide.charge, acid.acid.anion, acid.acid.charge);
    const hot = acid.id === 'h2so4d';
    const end = ionColor(oxide.oxide.cation);
    return {
      product,
      end,
      temp: hot ? 62 : acid.acid.strong ? 39 : 31,
      level: hot ? 'warning' : 'safe',
      phEnd: acid.acid.strong ? 2.8 : 5.2
    };
  }

  function acidMetalGeneric(acid, metal){
    const md = metal.element;
    if (!md) return null;
    const v = metal.id === 'fe' ? 2 : (md.valence || 2);
    const salt = ionFormula(md.sym, v, acid.acid.anion, acid.acid.charge);
    const strong = !!acid.acid.strong;
    const power = { mg: 1, zn: 0.78, fe: 0.55 }[metal.id] || Math.max(0.28, Math.min(0.92, 1.05 - metalActivityOf(metal) * 0.035));
    const peak = Math.round(25 + 22 * power + 18 * power * power);
    return { salt, strong, power, temps: strong ? [[0, 25], [0.25, Math.round(25 + (peak - 25) * 0.55)], [0.62, peak], [1, peak - 5]] : [[0, 25], [0.6, 28], [1, 30]], phs: strong ? [[0, 1], [0.5, 2.8], [1, 4.2]] : [[0, 3], [0.6, 4.3], [1, 5.2]] };
  }

  function nitricAcidMetal(acid, metal){
    const md = metal.element;
    if (!md) return inertReaction(acid, metal, { title: 'Không có dữ liệu', summary: 'Chưa đủ dữ liệu cho cặp này.', badge: 'Không phản ứng' });
    const v = md.valence || 2;
    const salt = ionFormula(md.sym, v, 'NO3', 1);
    const g = gcdInt(v, 3);
    const mCoef = 3 / g;
    const noCoef = v / g;
    const acidCoef = 4 * noCoef;
    const waterCoef = 2 * noCoef;
    return reaction({
      title: `${metal.name} + HNO₃: sinh khí NO độc`,
      summary: 'Kim loại tan trong acid nitric, giải phóng khí NO không màu (hóa nâu trong không khí).',
      badge: 'Khí NO độc',
      tone: 'red',
      ghs: unionGhs(acid, metal, ['toxic', 'corrosion']),
      equation: `${mCoef > 1 ? mCoef + ' ' : ''}${spanOf(metal)} ${PLUS} ${acidCoef} ${spanOf(acid)} ${ARROW} ${prods(`${mCoef > 1 ? mCoef : ''}${salt}`, `${noCoef > 1 ? noCoef : ''}NO↑`, `${waterCoef > 1 ? waterCoef : ''}H₂O`)}`,
      run: mkRun({
        name: `${metal.formula} + HNO₃`,
        hint: 'Thả kim loại vào acid nitric — không có bọt H₂ mà có khí NO.',
        cond: 'Acid nitric • tính oxi hóa mạnh',
        equationNote: 'HNO₃ oxi hóa kim loại, bản thân bị khử thành NO. Khí NO gặp không khí hóa nâu đỏ thành NO₂ rất độc.',
        duration: 10000,
        liquidTop: 228,
        colorKeys: [[0, acid.color], [0.5, '#fef3c7'], [1, ionColor(md.sym)]],
        tempKeys: [[0, 25], [0.4, 44], [1, 40]],
        phKeys: [[0, acid.ph], [0.5, 2], [1, 3.2]],
        levelKeys: [[0, 'safe'], [0.1, 'warning'], [0.35, 'danger'], [1, 'danger']],
        bubbles: 0.5,
        gas: 0.55,
        gasType: 'smoke',
        metal: true,
        metalShrink: 0.88,
        bubbleColor: '#fca5a5',
        alerts: {
          safe: 'Kim loại bắt đầu tan, khí không màu thoát ra.',
          warning: 'Khí NO độc — làm trong tủ hút.',
          danger: 'Khí NO/NO₂ tích tụ — dừng và rời khu vực!'
        },
        observations: [
          { at: 0.04, text: `Cho ${metal.name.toLowerCase()} vào ${acid.formula}.` },
          { at: 0.2, text: 'Kim loại tan dần, khí không màu sủi lên.', tone: 'warn' },
          { at: 0.5, text: 'Khí gặp không khí chuyển màu nâu đỏ — đó là NO₂ độc.', tone: 'danger' },
          { at: 0.8, text: 'Dung dịch có màu của ion kim loại; khí độc vẫn thoát ra.' }
        ],
        mechanism: 'Acid nitric là chất oxi hóa mạnh. Ion NO₃⁻ bị khử tạo NO, còn kim loại bị oxi hóa thành ion. Không giống acid loãng thông thường, HNO₃ không giải phóng H₂ khi tác dụng với nhiều kim loại.',
        tips: [
          'Luôn làm trong tủ hút vì NO/NO₂ rất độc.',
          'Không đậy kín bình khi đang sinh khí.',
          'Đeo kính và găng tay; acid gây bỏng nặng.',
          'Không trộn acid nitric với chất hữu cơ hoặc chất khử mạnh.'
        ],
        successNote: 'Khí NO hóa nâu trong không khí là dấu hiệu nhận biết phản ứng với HNO₃.'
      })
    });
  }

  function metalSaltRun(metal, salt){
    if (!salt.salt || !metal.element) return null;
    const s = salt.salt;
    if (salt.state === 'rắn' && s.sol !== 'tan') return null;
    if (s.sol !== 'tan') return inertReaction(metal, salt, {
      title: 'Muối không tan — không có phản ứng thế',
      summary: `${salt.formula} không tan nên không cung cấp ion kim loại cho phản ứng.`,
      badge: 'Không phản ứng',
      reason: 'Phản ứng thế cần dung dịch muối tan; muối không tan không tạo đủ ion trong dung dịch.'
    });
    if (s.cation === 'NH4' || s.cation === 'H') return null;
    if (metal.element.sym === s.cation) {
      return inertReaction(metal, salt, {
        title: `${metal.name} không đẩy được chính nó`,
        summary: 'Cùng một kim loại nên không có phản ứng thế.',
        badge: 'Không phản ứng',
        reason: `${metal.name} không thể đẩy ${s.cation} ra khỏi dung dịch muối của chính nó.`
      });
    }
    if (metalActivityOf(metal) <= 8) return activeMetalWater(metal, CHEM.h2o, salt);
    const catAct = cationActivityOf(s.cation);
    if (catAct == null) return null;
    if (metalActivityOf(metal) >= catAct) {
      return inertReaction(metal, salt, {
        title: `${metal.name} không đẩy được ${s.cation}`,
        summary: 'Kim loại đứng sau trong dãy hoạt động không đẩy được kim loại đứng trước.',
        badge: 'Không phản ứng',
        reason: `${metal.name} kém hoạt động hơn ${s.cation} nên không đẩy được ${s.cation} ra khỏi muối.`
      });
    }
    const v = metal.id === 'fe' ? 2 : (metal.element.valence || 2);
    const newSalt = ionFormula(metal.element.sym, v, s.anion, s.aCharge);
    const displaced = `${s.cation}↓`;
    return reaction({
      title: `${metal.name} đẩy ${s.cation} khỏi dung dịch muối`,
      summary: 'Kim loại hoạt động mạnh hơn đẩy kim loại yếu hơn ra khỏi muối; kim loại mới bám lên bề mặt.',
      badge: 'Phản ứng thế',
      tone: 'sky',
      ghs: unionGhs(metal, salt),
      equation: `${spanOf(metal)} ${PLUS} ${spanOf(salt)} ${ARROW} ${prods(newSalt, displaced)}`,
      run: mkRun({
        name: `${metal.formula} + ${salt.formula}`,
        hint: 'Nhúng kim loại vào dung dịch muối và quan sát lớp kim loại bám trên bề mặt.',
        cond: 'Kim loại hoạt động hơn • phản ứng thế',
        equationNote: `${metal.name} nhường electron cho ion ${s.cation}, ion này bị khử thành kim loại bám lên thanh kim loại; dung dịch nhạt màu dần.`,
        duration: 10000,
        liquidTop: 228,
        colorKeys: [[0, salt.color], [0.5, mixColor(salt.color, ionColor(s.cation), 0.4)], [1, ionColor(metal.element.sym)]],
        tempKeys: [[0, 25], [0.5, 31], [1, 29]],
        phKeys: [[0, salt.ph], [1, salt.ph]],
        levelKeys: [[0, 'safe'], [1, 'safe']],
        metal: true,
        metalShrink: 0.94,
        chunks: 'dark',
        chunkFade: 0.5,
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Kim loại bắt đầu đẩy kim loại yếu hơn khỏi muối.',
          warning: 'Lớp kim loại bám lên bề mặt — quan sát màu dung dịch.',
          danger: 'Nguy cơ cao — dừng quan sát!'
        },
        observations: [
          { at: 0.04, text: `Nhúng ${metal.name.toLowerCase()} vào ${salt.formula}.` },
          { at: 0.22, text: `Bề mặt kim loại bắt đầu sẫm màu do ${s.cation} bám vào.`, tone: 'info' },
          { at: 0.52, text: 'Màu dung dịch nhạt dần khi ion kim loại bị khử.' },
          { at: 0.82, text: 'Lớp kim loại mới bám chắc lên thanh kim loại ban đầu.' }
        ],
        mechanism: 'Kim loại đứng trước trong dãy hoạt động hóa học đẩy kim loại đứng sau ra khỏi dung dịch muối. Phản ứng là oxi hóa – khử: kim loại mạnh nhường electron, ion kim loại yếu nhận electron.',
        tips: [
          'Dùng dung dịch muối loãng, lượng kim loại nhỏ.',
          'Đeo kính bảo hộ; một số muối kim loại nặng rất độc.',
          'Thu gom dung dịch sau phản ứng đúng quy định.',
          'So sánh vị trí hai kim loại trong dãy hoạt động để dự đoán chiều phản ứng.'
        ],
        successNote: 'Kim loại mới bám lên bề mặt là dấu hiệu của phản ứng thế.'
      })
    });
  }

  function saltSaltRun(a, b){
    const A = a.salt, B = b.salt;
    if (!A || !B) return null;
    const p1 = saltInsoluble(A.cation, B.anion) ? ionFormula(A.cation, A.cCharge, B.anion, B.aCharge) : null;
    const p2 = saltInsoluble(B.cation, A.anion) ? ionFormula(B.cation, B.cCharge, A.anion, A.aCharge) : null;
    if (!p1 && !p2) return null;
    const products = [];
    if (p1) products.push(`${p1}↓`);
    else if (p2) products.push(`${p2}↓`);
    const solubleA = ionFormula(B.cation, B.cCharge, A.anion, A.aCharge);
    const solubleB = ionFormula(A.cation, A.cCharge, B.anion, B.aCharge);
    if (p1 && saltInsoluble(A.cation, B.anion)) products.push(p2 ? `${p2}↓` : solubleA);
    if (!p1 && p2) products.push(solubleB);
    return precipRun(a, b, {
      title: 'Hai dung dịch muối tạo kết tủa',
      summary: 'Các ion kết hợp thành muối không tan, tách ra khỏi dung dịch.',
      products,
      start: mixColor(a.color, b.color, 0.5),
      mid: '#e2e8f0',
      end: '#f1f5f9',
      ph: 7,
      phEnd: 7,
      level: 'safe',
      note: 'Phản ứng trao đổi ion: cation của muối này kết hợp với anion của muối kia tạo muối không tan (kết tủa). Đây là một trong các điều kiện xảy ra phản ứng trao đổi.',
      observations: [
        { at: 0.04, text: `Trộn ${a.formula} và ${b.formula}.` },
        { at: 0.2, text: 'Dung dịch bắt đầu vẩn đục.', tone: 'info' },
        { at: 0.5, text: `Kết tủa ${p1 || p2} lắng xuống đáy cốc.` },
        { at: 0.8, text: 'Kết tủa không tan khi để yên — dấu hiệu phản ứng trao đổi.' }
      ],
      mechanism: 'Hai muối tan trao đổi ion với nhau. Khi một tổ hợp ion tạo muối ít tan, muối đó tách ra dưới dạng kết tủa, kéo phản ứng về phía sản phẩm.',
      tips: [
        'Nhỏ từ từ từng dung dịch để quan sát kết tủa rõ hơn.',
        'Thu gom kết tủa, không đổ xuống cống.',
        'Một số muối kim loại nặng rất độc — đeo găng tay.'
      ],
      successNote: 'Kết tủa hình thành là dấu hiệu của phản ứng trao đổi ion.'
    });
  }

  function metalHydroxideRun(base, salt){
    if (!base.base || !salt.salt) return null;
    if (base.family === 'base-insoluble' || base.family === 'hydroxide-amphoteric') return null;
    const s = salt.salt;
    if (s.sol !== 'tan') return null;
    if (HYDROX_SOLUBLE.has(s.cation)) return null;
    const hyd = ionFormula(s.cation, s.cCharge, 'OH', 1);
    const otherSalt = base.id === 'nh3' || base.family === 'amine'
      ? ionFormula(base.base.cation, base.base.charge, s.anion, s.aCharge)
      : ionFormula(base.base.cation, base.base.charge, s.anion, s.aCharge);
    const products = [`${hyd}↓`, otherSalt];
    if (saltInsoluble(base.base.cation, s.anion)) products[1] = `${otherSalt}↓`;
    const colors = {
      Cu: ['#38bdf8', '#3b82f6', '#2563eb', 'xanh lam'],
      Fe: ['#d97706', '#b45309', '#92400e', 'nâu đỏ'],
      Al: ['#f8fafc', '#e2e8f0', '#cbd5e1', 'trắng keo'],
      Zn: ['#f8fafc', '#e2e8f0', '#cbd5e1', 'trắng keo'],
      Mg: ['#f8fafc', '#e2e8f0', '#cbd5e1', 'trắng'],
      Cr: ['#4d7c0f', '#3f6212', '#365314', 'lục xám'],
      Ni: ['#86efac', '#4ade80', '#22c55e', 'xanh lục'],
      Co: ['#f9a8d4', '#f472b6', '#db2777', 'hồng'],
      Pb: ['#f8fafc', '#e2e8f0', '#cbd5e1', 'trắng'],
      Cd: ['#f8fafc', '#e2e8f0', '#cbd5e1', 'trắng'],
      Mn: ['#f8fafc', '#e2e8f0', '#cbd5e1', 'trắng nhạt']
    };
    const cc = colors[s.cation] || ['#e2e8f0', '#cbd5e1', '#94a3b8', 'trắng'];
    const ampho = ['Al', 'Zn', 'Cr', 'Pb', 'Sn', 'Be'].includes(s.cation);
    return precipRun(base, salt, {
      title: `Kết tủa ${hyd}`,
      summary: `Nhỏ ${base.formula} vào ${salt.formula}: kết tủa ${cc[3]} xuất hiện.`,
      products,
      start: mixColor(salt.color, '#e2e8f0', 0.2),
      mid: cc[0],
      end: cc[2],
      ph: base.ph,
      phEnd: Math.max(7, base.ph - 2),
      level: base.id === 'baoh2' ? 'warning' : 'safe',
      note: `Ion OH⁻ kết hợp với ${s.cation} tạo ${hyd}, hiđroxit ít tan có màu ${cc[3]}. Đây là phản ứng trao đổi ion đặc trưng trong dung dịch.`,
      observations: [
        { at: 0.04, text: `Nhỏ ${base.formula} vào dung dịch ${salt.formula}.` },
        { at: 0.2, text: `Kết tủa ${cc[3]} bắt đầu xuất hiện.`, tone: 'info' },
        { at: 0.5, text: `${hyd} lắng xuống đáy cốc.` },
        { at: 0.8, text: ampho ? 'Kết tủa có thể tan nếu tiếp tục cho kiềm dư.' : 'Kết tủa không tan trong kiềm dư.' }
      ],
      mechanism: `Phản ứng trao đổi ion: ${s.cation} + OH⁻ → ${hyd}. Hiđroxit này có tích số tan nhỏ nên tách ra khỏi dung dịch dưới dạng kết tủa ${cc[3]}.`,
      tips: [
        'Nhỏ kiềm từ từ, quan sát màu kết tủa.',
        'Kiềm và muối kim loại nặng cần găng tay, kính bảo hộ.',
        'Thu gom kết tủa đúng quy định.',
        ampho ? 'Với Al³⁺, Zn²⁺, Cr³⁺…, kết tủa tan trong kiềm dư do tính lưỡng tính.' : 'Kết tủa không tan trong kiềm dư là dấu hiệu nhận biết ion này.'
      ],
      successNote: `Màu ${cc[3]} của ${hyd} giúp nhận biết ${s.cation} trong dung dịch.`
    });
  }

  function baseOxideRun(base, oxide){
    if (!base.base || !oxide.oxide) return null;
    const o = oxide.oxide;
    if (o.type === 'neutral') {
      return inertReaction(base, oxide, {
        title: 'Oxit trung tính không tác dụng với bazơ',
        summary: `${oxide.formula} không tạo muối với dung dịch kiềm.`,
        badge: 'Không phản ứng',
        reason: `${oxide.formula} là oxit trung tính: không tác dụng với nước, acid hay bazơ ở điều kiện thường.`
      });
    }
    if (o.type === 'acidic' && o.anion) {
      const salt = ionFormula(base.base.cation, base.base.charge, o.anion, o.charge);
      const products = saltInsoluble(base.base.cation, o.anion) ? [`${salt}↓`, 'H₂O'] : [salt, 'H₂O'];
      return reaction({
        title: `Oxit axit tác dụng với bazơ`,
        summary: `${oxide.formula} bị ${base.formula} hấp thụ, tạo muối và nước.`,
        badge: 'Tạo muối',
        tone: 'sky',
        ghs: unionGhs(base, oxide),
        equation: `${spanOf(oxide)} ${PLUS} ${spanOf(base)} ${ARROW} ${prods(...products)}`,
        run: mkRun({
          name: `${oxide.formula} + ${base.formula}`,
          hint: 'Sục oxit axit vào dung dịch kiềm và quan sát.',
          cond: 'Oxit axit + dung dịch bazơ',
          equationNote: 'Oxit axit tạo acid khi gặp nước, acid này bị bazơ trung hòa thành muối và nước.',
          duration: 9000,
          liquidTop: 226,
          colorKeys: [[0, base.color], [0.5, mixColor(base.color, '#f1f5f9', 0.5)], [1, '#f1f5f9']],
          tempKeys: [[0, 25], [0.5, 29], [1, 27]],
          phKeys: [[0, base.ph], [0.5, 9], [1, 7.5]],
          levelKeys: [[0, 'safe'], [1, 'safe']],
          bubbles: 0.18,
          gas: 0.2,
          gasType: 'smoke',
          bubbleColor: '#f8fafc',
          alerts: {
            safe: 'Khí oxit axit bị dung dịch kiềm hấp thụ.',
            warning: 'Nồng độ khí cao — làm nơi thoáng khí.',
            danger: 'Khí độc tích tụ — dừng quan sát!'
          },
          observations: [
            { at: 0.04, text: `Sục ${oxide.formula} vào ${base.formula}.` },
            { at: 0.25, text: 'Khí bị hấp thụ, dung dịch dần mất tính bazơ.', tone: 'info' },
            { at: 0.55, text: saltInsoluble(base.base.cation, o.anion) ? 'Kết tủa trắng xuất hiện.' : 'Muối tan hình thành trong dung dịch.' },
            { at: 0.82, text: 'pH giảm dần về vùng gần trung tính.' }
          ],
          mechanism: 'Oxit axit như CO₂, SO₂, SO₃ tác dụng với dung dịch kiềm tạo muối và nước. Đây là cơ sở của việc dùng nước vôi trong để nhận biết CO₂.',
          tips: [
            'Sục khí từ từ, không sục quá mạnh.',
            'Làm nơi thoáng khí với các khí độc như SO₂.',
            'Kết tủa có thể tan nếu sục khí dư (với CO₂).',
            'Thu gom dung dịch sau thí nghiệm.'
          ],
          successNote: 'Oxit axit + bazơ tạo muối và nước — hiện tượng dùng nhận biết CO₂, SO₂.'
        })
      });
    }
    if (o.type === 'amphoteric' && (base.family === 'base-soluble' || base.id === 'nh3')) {
      const salt = ionFormula(base.base.cation, base.base.charge, o.amphoAnion, o.amphoCharge);
      return reaction({
        title: 'Oxit lưỡng tính tan trong kiềm mạnh',
        summary: `${oxide.formula} tan dần trong kiềm mạnh tạo muối tan.`,
        badge: 'Oxit lưỡng tính',
        tone: 'sky',
        ghs: unionGhs(base, oxide),
        equation: `${spanOf(oxide)} ${PLUS} 2 ${spanOf(base)} ${PLUS} ${spanOf(CHEM.h2o)} ${ARROW} ${prods(salt)}`,
        run: mkRun({
          name: `${oxide.formula} + ${base.formula}`,
          hint: 'Cho oxit lưỡng tính vào kiềm mạnh và quan sát chất rắn tan.',
          cond: 'Kiềm mạnh • oxit lưỡng tính',
          equationNote: 'Oxit lưỡng tính tan trong cả acid lẫn kiềm mạnh. Trong kiềm, nó tạo muối tan (aluminat, zincat…).',
          duration: 9000,
          liquidTop: 228,
          colorKeys: [[0, base.color], [1, mixColor(base.color, '#e2e8f0', 0.4)]],
          tempKeys: [[0, 25], [0.5, 30], [1, 28]],
          phKeys: [[0, base.ph], [1, base.ph - 0.8]],
          levelKeys: [[0, 'safe'], [1, 'safe']],
          chunks: 'white',
          chunkFade: 0.7,
          bubbleColor: '#f8fafc',
          alerts: { safe: 'Oxit bắt đầu tan trong kiềm.', warning: 'Chất rắn tan dần.', danger: 'Nguy cơ cao — dừng quan sát!' },
          observations: [
            { at: 0.04, text: `Cho ${oxide.formula} vào ${base.formula}.` },
            { at: 0.3, text: 'Chất rắn bắt đầu tan, dung dịch trong dần.' },
            { at: 0.62, text: 'Oxit lưỡng tính tan hết trong kiềm dư.' },
            { at: 0.86, text: 'Dung dịch muối trong suốt.' }
          ],
          mechanism: 'Oxit lưỡng tính vừa tác dụng với acid vừa tác dụng với kiềm mạnh. Trong kiềm, oxit tan tạo muối của anion lưỡng tính như AlO₂⁻, ZnO₂²⁻.',
          tips: [
            'Kiềm mạnh ăn da — đeo kính và găng tay.',
            'Cho oxit từ từ để quan sát rõ sự tan.',
            'Không dùng lượng lớn kiềm đặc.'
          ],
          successNote: 'Chất rắn tan trong kiềm là dấu hiệu của oxit lưỡng tính.'
        })
      });
    }
    return null;
  }

  function oxidePairRun(a, b){
    if (!a.oxide || !b.oxide) return null;
    const acidic = a.oxide.type === 'acidic' ? a : b.oxide.type === 'acidic' ? b : null;
    const basic = a.oxide.type === 'basic' ? a : b.oxide.type === 'basic' ? b : null;
    if (!acidic || !basic) return null;
    if (state.temperature !== 'heated'){
      return conditionBlocked(a, b, {
        title: 'Hai oxit cần đun nóng để tạo muối',
        summary: 'Ở điều kiện thường, oxit bazơ và oxit axit chưa kết hợp tạo muối với tốc độ rõ rệt.',
        conditionHint: 'Không phản ứng ở điều kiện thường — thử bật Đun nóng (t°) để hai oxit kết hợp.',
        reason: 'Hai chất rắn cần tiếp xúc và được đun nóng để phản ứng tạo muối diễn ra nhanh hơn.',
        level: 'warning'
      });
    }
    const salt = ionFormula(basic.oxide.cation, basic.oxide.charge, acidic.oxide.anion, acidic.oxide.charge);
    return reaction({
      title: 'Oxit bazơ + oxit axit: tạo muối',
      summary: 'Hai oxit kết hợp trực tiếp tạo muối khi đun nóng.',
      badge: 'Tạo muối',
      tone: 'amber',
      ghs: unionGhs(acidic, basic, ['heat']),
      equation: `${spanOf(basic)} ${PLUS} ${spanOf(acidic)} ${arrowWithConditions(['t°'])} ${prods(salt)}`,
      run: mkRun({
        name: `${basic.formula} + ${acidic.formula}`,
        hint: 'Trộn hai oxit rắn và đun nóng nhẹ.',
        cond: 'Đun nóng • hai oxit kết hợp',
        equationNote: 'Oxit bazơ và oxit axit có thể kết hợp trực tiếp với nhau tạo muối, không cần qua dung dịch.',
        duration: 9000,
        liquidTop: 356,
        colorKeys: [[0, '#e2e8f0'], [1, '#f8fafc']],
        tempKeys: [[0, 25], [0.4, 120], [1, 90]],
        phKeys: [[0, 7], [1, 7]],
        levelKeys: [[0, 'safe'], [0.15, 'warning'], [1, 'warning']],
        chunks: 'white',
        chunkFade: 0.6,
        steam: 0.1,
        alerts: { safe: 'Hai oxit bắt đầu tiếp xúc.', warning: 'Hỗn hợp nóng lên — cẩn thận bỏng.', danger: 'Nhiệt độ cao — dừng quan sát!' },
        observations: [
          { at: 0.05, text: `Trộn ${basic.formula} và ${acidic.formula}, đun nhẹ.` },
          { at: 0.35, text: 'Hỗn hợp nóng lên, bắt đầu kết khối.' },
          { at: 0.72, text: `Muối ${salt} hình thành.` }
        ],
        mechanism: 'Oxit bazơ đóng vai trò bazơ, oxit axit đóng vai trò acid; chúng kết hợp trực tiếp tạo muối. Phản ứng thường cần đun nóng.',
        tips: [
          'Dùng lượng nhỏ, đun nhẹ trên đèn cồn.',
          'Kẹp ống nghiệm hướng miệng ra xa người.',
          'Đeo kính bảo hộ, tránh hít bụi oxit.'
        ],
        successNote: 'Hai oxit kết hợp thành muối — ví dụ CaO + CO₂ → CaCO₃.'
      })
    });
  }

  function oxideWaterRun(oxide, water){
    const o = oxide.oxide;
    if (!o) return null;
    if (o.type === 'neutral') {
      return inertReaction(oxide, water, {
        title: 'Oxit trung tính không tác dụng với nước',
        summary: `${oxide.formula} không tan và không phản ứng với nước ở điều kiện thường.`,
        badge: 'Không phản ứng',
        reason: `${oxide.formula} là oxit trung tính, không tạo acid hay bazơ khi gặp nước.`
      });
    }
    if (o.type === 'acidic') {
      if (oxide.id === 'sio2') {
        return inertReaction(oxide, water, {
          title: 'SiO₂ không tan trong nước',
          summary: 'Silic đioxit không tác dụng với nước ở điều kiện thường.',
          badge: 'Không phản ứng',
          reason: 'SiO₂ là oxit axit nhưng liên kết Si–O rất bền, không tan và không tác dụng với nước ở điều kiện thường.'
        });
      }
      if (!o.acidFormula) return null;
      const strong = ['SO4', 'NO3', 'ClO4', 'PO4'].includes(o.anion);
      const acidColor = strong ? '#fef3c7' : '#f0f9ff';
      return reaction({
        title: `${oxide.formula} + H₂O: tạo acid`,
        summary: strong ? 'Oxit tan trong nước rất mạnh, tạo acid mạnh và tỏa nhiệt.' : 'Oxit tan một phần trong nước, tạo dung dịch acid yếu.',
        badge: 'Oxit axit + nước',
        tone: strong ? 'amber' : 'sky',
        ghs: unionGhs(oxide, water, strong ? ['corrosion'] : []),
        equation: `${spanOf(oxide)} ${PLUS} ${spanOf(water)} ${ARROW} ${prods(o.acidFormula)}`,
        run: mkRun({
          name: `${oxide.formula} + H₂O`,
          hint: 'Sục oxit vào nước và kiểm tra pH.',
          cond: strong ? 'Oxit axit + nước • tỏa nhiệt' : 'Oxit axit + nước • acid yếu',
          equationNote: 'Oxit axit kết hợp với nước tạo acid tương ứng. Một số oxit tan rất mạnh và tỏa nhiều nhiệt.',
          duration: 9000,
          liquidTop: 226,
          colorKeys: [[0, '#e0f2fe'], [0.5, acidColor], [1, acidColor]],
          tempKeys: strong ? [[0, 25], [0.3, 55], [0.7, 72], [1, 60]] : [[0, 25], [0.5, 27], [1, 26]],
          phKeys: [[0, 7], [0.4, strong ? 2.5 : 5], [1, strong ? 1 : 3.8]],
          levelKeys: strong ? [[0, 'safe'], [0.15, 'warning'], [1, 'warning']] : [[0, 'safe'], [1, 'safe']],
          steam: strong ? 0.3 : 0,
          bubbles: 0.15,
          bubbleColor: '#e0f2fe',
          alerts: {
            safe: 'Oxit bắt đầu tan trong nước.',
            warning: 'Dung dịch nóng lên và có tính acid.',
            danger: 'Hơi acid thoát ra — dừng quan sát!'
          },
          observations: [
            { at: 0.04, text: `Sục ${oxide.formula} vào nước.` },
            { at: 0.25, text: 'Khí tan dần vào nước.', tone: 'info' },
            { at: 0.55, text: 'Dung dịch chuyển sang môi trường acid.', tone: strong ? 'warn' : 'info' },
            { at: 0.82, text: `Tạo dung dịch ${o.acidFormula}.` }
          ],
          mechanism: 'Oxit axit + nước tạo acid tương ứng. CO₂ tạo H₂CO₃ yếu; SO₃ tạo H₂SO₄ rất mạnh và tỏa nhiệt.',
          tips: [
            'Sục khí từ từ, không hít trực tiếp khí oxit.',
            'Với SO₃, P₂O₅: phản ứng rất mạnh, cần bảo hộ.',
            'Kiểm tra pH bằng giấy chỉ thị.',
            'Không đậy kín bình khi khí còn thoát ra.'
          ],
          successNote: 'Oxit axit tan trong nước tạo dung dịch acid — làm quỳ tím hóa đỏ.'
        })
      });
    }
    if (o.type === 'basic' && ['Na', 'K', 'Ba', 'Ca', 'Li'].includes(o.cation)) {
      const hyd = ionFormula(o.cation, o.charge, 'OH', 1);
      const hot = o.cation === 'Na' || o.cation === 'K' || o.cation === 'Ba';
      return reaction({
        title: `${oxide.formula} + H₂O: tạo bazơ`,
        summary: hot ? 'Oxit tan rất mạnh trong nước, tỏa nhiều nhiệt tạo dung dịch kiềm.' : 'Oxit tan trong nước tạo dung dịch bazơ.',
        badge: 'Oxit bazơ + nước',
        tone: 'amber',
        ghs: unionGhs(oxide, water, ['corrosion']),
        equation: `${spanOf(oxide)} ${PLUS} ${spanOf(water)} ${ARROW} ${prods(hyd)}`,
        run: mkRun({
          name: `${oxide.formula} + H₂O`,
          hint: 'Cho oxit vào nước và quan sát sự nóng lên, đổi pH.',
          cond: 'Oxit bazơ + nước • tỏa nhiệt',
          equationNote: 'Oxit bazơ của kim loại kiềm/kiềm thổ tan trong nước tạo hiđroxit, tỏa nhiều nhiệt.',
          duration: 9000,
          liquidTop: 224,
          colorKeys: [[0, '#f1f5f9'], [0.4, '#f0f9ff'], [1, '#e0f2fe']],
          tempKeys: hot ? [[0, 25], [0.15, 60], [0.5, 95], [1, 75]] : [[0, 25], [0.5, 45], [1, 40]],
          phKeys: [[0, 7], [0.3, 11], [0.7, 13], [1, 13.4]],
          levelKeys: hot ? [[0, 'safe'], [0.1, 'warning'], [0.35, 'danger'], [1, 'danger']] : [[0, 'safe'], [0.15, 'warning'], [1, 'warning']],
          steam: hot ? 0.6 : 0.2,
          bubbles: 0.2,
          chunks: 'white',
          chunkFade: 0.8,
          bubbleColor: '#f8fafc',
          alerts: {
            safe: 'Oxit bắt đầu tan trong nước.',
            warning: 'Dung dịch nóng lên, có tính kiềm mạnh.',
            danger: 'Hơi nóng và kiềm mạnh — dừng quan sát!'
          },
          observations: [
            { at: 0.04, text: `Cho ${oxide.formula} vào nước.` },
            { at: 0.2, text: 'Oxit tan nhanh, nước nóng lên.', tone: 'warn' },
            { at: 0.5, text: 'Dung dịch có tính kiềm mạnh.', tone: hot ? 'warn' : 'info' },
            { at: 0.82, text: `Tạo dung dịch ${hyd}.` }
          ],
          mechanism: 'Oxit bazơ tan trong nước tạo hiđroxit. Phản ứng hydrat hóa tỏa nhiệt; với Na₂O, K₂O, BaO nhiệt lượng rất lớn, có thể làm nước sôi bắn.',
          tips: [
            'Cho từ từ oxit vào nước, không đổ nhanh.',
            'Đeo kính và găng tay; dung dịch tạo thành ăn da.',
            'Không dùng cốc thủy tinh mỏng cho phản ứng tỏa nhiệt mạnh.'
          ],
          successNote: 'Oxit bazơ + nước tạo dung dịch kiềm — pH tăng mạnh.'
        })
      });
    }
    return null;
  }

  function activeMetalWater(metal, water, saltContext){
    const md = metal.element;
    if (!md || md.noChem) return null;
    const act = metalActivityOf(metal);
    if (act > 8) return null;
    const hyd = ionFormula(md.sym, md.valence || 2, 'OH', 1);
    const fierce = act <= 7;
    const mono = (md.valence || 2) === 1;
    const left = mono
      ? `2${spanOf(metal)} ${PLUS} 2${spanOf(water)}`
      : `${spanOf(metal)} ${PLUS} 2${spanOf(water)}`;
    const right = mono ? `${prods('2' + hyd, 'H₂↑')}` : `${prods(hyd, 'H₂↑')}`;
    return reaction({
      title: `${metal.name} + nước: sinh H₂`,
      summary: fierce ? 'Kim loại kiềm tan mãnh liệt, H₂ thoát mạnh và dung dịch nóng mạnh.' : 'Kim loại kiềm thổ tan dần, sinh H₂ và tạo dung dịch kiềm.',
      badge: 'Sinh khí H₂',
      tone: 'amber',
      ghs: unionGhs(metal, water, ['flammable', 'corrosion']),
      equation: `${left} ${ARROW} ${right}`,
      run: mkRun({
        name: `${metal.formula} + H₂O`,
        hint: saltContext ? 'Thả kim loại vào dung dịch muối — phản ứng với nước chiếm ưu thế.' : 'Thả một mẩu kim loại rất nhỏ vào nước.',
        cond: 'Kim loại rất hoạt động • phản ứng với nước',
        equationNote: 'Kim loại kiềm/kiềm thổ khử nước tạo hiđroxit và H₂. Phản ứng tỏa nhiệt mạnh; H₂ rất dễ cháy.',
        duration: 10000,
        liquidTop: 224,
        colorKeys: [[0, '#e0f2fe'], [0.4, fierce ? '#fef3c7' : '#f0f9ff'], [1, '#e0f2fe']],
        tempKeys: fierce ? [[0, 25], [0.12, 65], [0.35, 100], [1, 82]] : [[0, 25], [0.3, 50], [0.7, 68], [1, 58]],
        phKeys: [[0, 7], [0.25, 11.5], [0.6, 13], [1, 13.5]],
        levelKeys: fierce ? [[0, 'safe'], [0.06, 'warning'], [0.2, 'danger'], [1, 'danger']] : [[0, 'safe'], [0.12, 'warning'], [1, 'warning']],
        bubbles: fierce ? 1 : 0.65,
        steam: fierce ? 0.7 : 0.3,
        metal: true,
        metalShrink: 0.82,
        pop: fierce ? 0.75 : 0.35,
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Kim loại bắt đầu phản ứng với nước.',
          warning: 'Sinh H₂ và tỏa nhiệt mạnh — tránh nguồn lửa.',
          danger: 'H₂ dễ cháy và dung dịch kiềm ăn da — dừng quan sát!'
        },
        observations: [
          { at: 0.03, text: `Thả lượng rất nhỏ ${metal.name.toLowerCase()} vào nước.` },
          { at: 0.16, text: 'Bọt khí H₂ sủi mạnh quanh mẩu kim loại.', tone: 'warn' },
          { at: 0.42, text: 'Kim loại tan nhanh, nước nóng lên rõ rệt.', tone: 'danger' },
          { at: 0.72, text: 'Dung dịch có tính kiềm mạnh; H₂ vẫn thoát ra.', tone: 'danger' }
        ],
        mechanism: 'Kim loại kiềm và kiềm thổ rất hoạt động, khử nước thành H₂ và tạo hiđroxit. Phản ứng tỏa nhiệt mạnh, có thể làm nước sôi và bắn kiềm ra ngoài.',
        tips: [
          'Chỉ dùng một mẩu kim loại cực nhỏ, kẹp chặt, sau tấm chắn.',
          'Tuyệt đối không để gần nguồn lửa vì H₂ dễ cháy.',
          'Đeo kính bảo hộ và găng tay; kiềm tạo thành ăn da.',
          'Không dùng nước nóng hoặc lượng lớn kim loại.'
        ],
        emergency: EMRG_H2,
        successNote: 'Kim loại kiềm/kiềm thổ tan trong nước tạo dung dịch kiềm và khí H₂.'
      })
    });
  }

  function halogenWaterRun(halogen, water){
    const sym = halogen.element && halogen.element.sym;
    if (!sym) return null;
    if (sym === 'F') {
      return reaction({
        title: 'Flo tác dụng dữ dội với nước',
        summary: 'F₂ oxi hóa nước rất mạnh, tạo HF và O₂ — phản ứng cực kỳ nguy hiểm.',
        badge: 'Phản ứng rất mạnh',
        tone: 'red',
        ghs: ['toxic', 'corrosion', 'oxidizer'],
        equation: `2 ${spanOf(halogen)} ${PLUS} 2 ${spanOf(water)} ${ARROW} ${prods('4HF', 'O₂↑')}`,
        run: mkRun({
          name: 'F₂ + H₂O',
          hint: 'Chỉ quan sát từ xa — flo phản ứng dữ dội với nước.',
          cond: 'Flo • oxi hóa nước mãnh liệt',
          equationNote: 'Flo có tính oxi hóa mạnh nhất trong các halogen, oxi hóa cả nước tạo HF và O₂.',
          duration: 8000,
          liquidTop: 224,
          colorKeys: [[0, '#fef9c3'], [0.5, '#fde68a'], [1, '#fef3c7']],
          tempKeys: [[0, 25], [0.2, 80], [1, 60]],
          phKeys: [[0, 7], [0.3, 3], [1, 2]],
          levelKeys: [[0, 'safe'], [0.06, 'warning'], [0.18, 'danger'], [1, 'danger']],
          bubbles: 0.9,
          gas: 0.65,
          gasType: 'smoke',
          pop: 0.4,
          bubbleColor: '#fef9c3',
          alerts: { safe: 'Flo tiếp xúc với nước.', warning: 'Khí và hơi acid thoát mạnh.', danger: 'Cực kỳ nguy hiểm — rời khu vực!' },
          observations: [
            { at: 0.03, text: 'Cho một lượng cực nhỏ F₂ tiếp xúc với nước.' },
            { at: 0.2, text: 'Phản ứng dữ dội, khí thoát ra mạnh.', tone: 'danger' },
            { at: 0.6, text: 'HF tạo thành rất ăn mòn và độc.', tone: 'danger' }
          ],
          mechanism: 'F₂ oxi hóa nước: flo bị khử thành F⁻, oxi bị oxi hóa thành O₂. Phản ứng tỏa nhiệt rất lớn, không phù hợp thực hành phổ thông.',
          tips: [
            'Không thực hiện phản ứng này trong phòng lab phổ thông.',
            'HF và F₂ đều cực độc, ăn mòn thủy tinh và mô.',
            'Nếu có tiếp xúc, rời khu vực và gọi hỗ trợ y tế ngay.'
          ],
          successNote: 'Flo phản ứng với nước mạnh hơn hẳn Cl₂, Br₂.'
        })
      });
    }
    if (sym === 'Cl' || sym === 'Br') {
      return reaction({
        title: `${halogen.name} tác dụng một phần với nước`,
        summary: `Tạo hỗn hợp ${sym === 'Cl' ? 'HCl + HClO' : 'HBr + HBrO'}; dung dịch có tính acid yếu và tẩy màu.`,
        badge: 'Nước halogen',
        tone: 'sky',
        ghs: unionGhs(halogen, water, ['toxic']),
        equation: `${spanOf(halogen)} ${PLUS} ${spanOf(water)} ${ARROW} ${prods(sym === 'Cl' ? 'HCl' : 'HBr', sym === 'Cl' ? 'HClO' : 'HBrO')}`,
        run: mkRun({
          name: `${halogen.formula} + H₂O`,
          hint: 'Sục khí halogen vào nước và quan sát màu dung dịch.',
          cond: 'Halogen + nước • phản ứng thuận nghịch',
          equationNote: 'Một phần halogen tan và phản ứng với nước tạo acid halogenua và acid hipohalơ. HClO/HBrO có tính tẩy màu.',
          duration: 9000,
          liquidTop: 224,
          colorKeys: [[0, '#e0f2fe'], [0.5, sym === 'Cl' ? '#ecfccb' : '#fef3c7'], [1, sym === 'Cl' ? '#d9f99d' : '#fcd34d']],
          tempKeys: [[0, 25], [0.5, 28], [1, 27]],
          phKeys: [[0, 7], [0.5, 4], [1, 3]],
          levelKeys: [[0, 'safe'], [0.14, 'warning'], [1, 'warning']],
          bubbles: 0.25,
          gas: 0.35,
          gasType: 'smoke',
          bubbleColor: sym === 'Cl' ? '#d9f99d' : '#fcd34d',
          alerts: {
            safe: 'Halogen bắt đầu tan trong nước.',
            warning: 'Hơi halogen kích ứng — làm nơi thoáng khí.',
            danger: 'Nồng độ khí cao — dừng quan sát!'
          },
          observations: [
            { at: 0.04, text: `Sục ${halogen.formula} vào nước.` },
            { at: 0.25, text: 'Dung dịch có màu và mùi đặc trưng.', tone: 'warn' },
            { at: 0.55, text: 'Một phần halogen phản ứng tạo acid.', tone: 'warn' },
            { at: 0.82, text: 'Dung dịch có tính tẩy màu nhờ HClO/HBrO.' }
          ],
          mechanism: 'Halogen vừa tan vừa phản ứng thuận nghịch với nước, tạo acid halogenua và acid hipohalơ. Acid hipohalơ có tính oxi hóa mạnh nên tẩy màu.',
          tips: [
            'Làm trong tủ hút; halogen kích ứng mạnh đường hô hấp.',
            'Không ngửi trực tiếp miệng bình.',
            'Tránh ánh sáng mạnh với nước clo (HClO phân hủy).'
          ],
          successNote: 'Nước clo/nước brom có tính acid yếu và tẩy màu.'
        })
      });
    }
    return null;
  }

  function halogenBaseRun(halogen, base){
    const sym = halogen.element && halogen.element.sym;
    if (!sym || !base.base || !['Cl', 'Br', 'I'].includes(sym)) return null;
    if (base.family !== 'base-soluble') return null;
    if (base.id === 'nh3') return null;
    const halide = ionFormula(base.base.cation, base.base.charge, sym, 1);
    const hypo = ionFormula(base.base.cation, base.base.charge, `${sym}O`, 1);
    return reaction({
      title: `Halogen + kiềm: tạo nước tẩy`,
      summary: `${halogen.name} tự oxi hóa – tự khử trong kiềm, tạo muối halogenua và muối hipohalit.`,
      badge: 'Phản ứng tự oxi hóa – khử',
      tone: 'sky',
      ghs: unionGhs(halogen, base, ['corrosion']),
      equation: `${spanOf(halogen)} ${PLUS} 2 ${spanOf(base)} ${ARROW} ${prods(halide, hypo, 'H₂O')}`,
      run: mkRun({
        name: `${halogen.formula} + ${base.formula}`,
        hint: 'Sục khí halogen vào kiềm nguội và quan sát dung dịch.',
        cond: 'Kiềm nguội • halogen tự oxi hóa – khử',
        equationNote: 'Trong kiềm, halogen vừa bị oxi hóa vừa bị khử: tạo halogenua và hipohalit. Đây là cách tạo nước tẩy (Javel).',
        duration: 9000,
        liquidTop: 224,
        colorKeys: [[0, base.color], [0.5, '#ecfccb'], [1, '#f7fee7']],
        tempKeys: [[0, 25], [0.4, 31], [1, 29]],
        phKeys: [[0, base.ph], [0.5, 11], [1, 9]],
        levelKeys: [[0, 'safe'], [1, 'safe']],
        bubbles: 0.2,
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Halogen tan vào dung dịch kiềm.',
          warning: 'Dung dịch có mùi tẩy nhẹ — tránh hít.',
          danger: 'Khí halogen thoát ra — dừng quan sát!'
        },
        observations: [
          { at: 0.04, text: `Sục ${halogen.formula} vào ${base.formula} nguội.` },
          { at: 0.25, text: 'Màu của halogen nhạt dần.' },
          { at: 0.55, text: 'Dung dịch tạo thành có tính tẩy.' },
          { at: 0.82, text: `Muối ${halide} và ${hypo} hình thành.` }
        ],
        mechanism: 'Halogen không cân bằng phân tử trong kiềm: một phần bị khử thành halogenua, một phần bị oxi hóa thành hipohalit. Sản phẩm là hỗn hợp muối và nước.',
        tips: [
          'Làm trong tủ hút, không trộn với acid.',
          'Không trộn nước tẩy với amoniac.',
          'Đeo kính và găng tay.'
        ],
        successNote: 'Nước Javel chứa NaClO — sản phẩm của Cl₂ với kiềm nguội.'
      })
    });
  }

  function halogenSaltRun(halogen, salt){
    const sym = halogen.element && halogen.element.sym;
    if (!sym || !salt.salt || !['Cl', 'Br', 'I'].includes(sym)) return null;
    if (salt.salt.sol !== 'tan') return null;
    const anion = salt.salt.anion;
    const order = { Cl: 3, Br: 2, I: 1 };
    if (!order[anion] || order[sym] <= order[anion]) return null;
    const newSalt = ionFormula(salt.salt.cation, salt.salt.cCharge, sym, 1);
    const displaced = anion === 'I' ? 'I₂' : anion === 'Br' ? 'Br₂' : 'Cl₂';
    return reaction({
      title: `${halogen.name} đẩy ${anion === 'I' ? 'iot' : 'brom'} khỏi muối`,
      summary: 'Halogen mạnh hơn đẩy halogen yếu hơn ra khỏi dung dịch muối.',
      badge: 'Phản ứng thế',
      tone: 'sky',
      ghs: unionGhs(halogen, salt, ['irritant']),
      equation: `${spanOf(halogen)} ${PLUS} 2 ${spanOf(salt)} ${ARROW} ${prods(`2${newSalt}`, displaced)}`,
      run: mkRun({
        name: `${halogen.formula} + ${salt.formula}`,
        hint: 'Sục khí halogen vào muối và quan sát màu dung dịch.',
        cond: 'Halogen hoạt động hơn • phản ứng thế',
        equationNote: 'Tính oxi hóa giảm dần Cl₂ > Br₂ > I₂. Halogen mạnh hơn oxi hóa ion halogenua yếu hơn thành halogen tự do.',
        duration: 9000,
        liquidTop: 226,
        colorKeys: [[0, salt.color], [0.4, anion === 'I' ? '#ede9fe' : '#fef3c7'], [1, anion === 'I' ? '#c4b5fd' : '#fcd34d']],
        tempKeys: [[0, 25], [0.5, 29], [1, 28]],
        phKeys: [[0, 7], [1, 7]],
        levelKeys: [[0, 'safe'], [1, 'safe']],
        bubbles: 0.1,
        bubbleColor: anion === 'I' ? '#c4b5fd' : '#fcd34d',
        alerts: { safe: 'Phản ứng bắt đầu.', warning: 'Dung dịch đổi màu — tránh hít halogen.', danger: 'Nguy cơ cao — dừng quan sát!' },
        observations: [
          { at: 0.04, text: `Cho ${halogen.formula} vào ${salt.formula}.` },
          { at: 0.25, text: 'Dung dịch bắt đầu đổi màu.', tone: 'info' },
          { at: 0.55, text: `${displaced} được giải phóng, có màu đặc trưng.` },
          { at: 0.82, text: 'Halogen mạnh hơn đã chiếm chỗ trong muối.' }
        ],
        mechanism: 'Halogen đứng trên trong nhóm oxi hóa ion halogenua của halogen đứng dưới thành halogen tự do. Đây là phản ứng thế giữa các halogen.',
        tips: [
          'Làm lượng nhỏ, nơi thoáng khí.',
          'I₂ thăng hoa tím, Br₂ bay hơi độc.',
          'Thu gom dung dịch đúng quy định.'
        ],
        successNote: 'Cl₂ đẩy được Br₂ và I₂; Br₂ đẩy được I₂; I₂ không đẩy được Cl₂, Br₂.'
      })
    });
  }

  function elementPairRun(a, b){
    if (!a.element || !b.element) return null;
    const s1 = a.element.sym, s2 = b.element.sym;
    const has = sym => s1 === sym || s2 === sym;
    const other = sym => s1 === sym ? b : a;
    if (has('O')) {
      const o = other('O');
      if (!o.element || o.element.noble) return inertReaction(a, b, { title: 'Khí hiếm không phản ứng với oxi', summary: 'Khí hiếm rất trơ ở điều kiện thường.', badge: 'Không phản ứng', reason: 'Cấu hình electron bền vững khiến khí hiếm gần như không tham gia phản ứng hóa học thông thường.' });
      const sym = o.element.sym;
      if (o.element.sym === 'H') return hydrogenOxygenRun(a, b);
      if (['C', 'S', 'P', 'Si'].includes(sym)) {
        const prod = { C: 'CO₂↑', S: 'SO₂↑', P: 'P₂O₅', Si: 'SiO₂' }[sym];
        const toxic = sym === 'S' || sym === 'P';
        return reaction({
          title: `${o.name} + O₂: oxit axit`,
          summary: toxic ? 'Cháy trong oxi tạo oxit axit, khói/hơi độc.' : 'Cháy trong oxi tạo oxit tương ứng.',
          badge: 'Cháy trong oxi',
          tone: toxic ? 'red' : 'amber',
          ghs: unionGhs(o, other('O'), toxic ? ['toxic', 'irritant'] : []),
          equation: `${spanOf(o)} ${PLUS} O₂ ${ARROW} ${prods(prod)}`,
          run: mkRun({
            name: `${o.formula} + O₂`,
            hint: 'Đốt một lượng nhỏ trong khí oxi.',
            cond: 'Đốt cháy trong oxi',
            equationNote: 'Phi kim cháy trong oxi tạo oxit axit. Khí sinh ra có thể tan vào nước tạo acid.',
            duration: 9000,
            liquidTop: 356,
            colorKeys: [[0, '#e2e8f0'], [1, '#f8fafc']],
            tempKeys: [[0, 25], [0.25, 120], [0.7, 180], [1, 120]],
            phKeys: [[0, 7], [1, 7]],
            levelKeys: toxic ? [[0, 'safe'], [0.1, 'warning'], [0.3, 'danger'], [1, 'danger']] : [[0, 'safe'], [0.15, 'warning'], [1, 'warning']],
            gas: toxic ? 0.55 : 0.3,
            gasType: 'smoke',
            chunks: 'dark',
            chunkFade: 0.7,
            pop: 0.3,
            alerts: { safe: 'Chất bắt đầu nóng lên.', warning: 'Cháy mạnh, tỏa nhiều nhiệt.', danger: 'Khí độc/thử nghiệm quá nóng — dừng!' },
            observations: [
              { at: 0.04, text: `Đốt ${o.name.toLowerCase()} trong oxi.` },
              { at: 0.25, text: 'Ngọn lửa xuất hiện, tỏa nhiệt mạnh.', tone: 'warn' },
              { at: 0.6, text: `Sản phẩm là ${prod}.`, tone: toxic ? 'danger' : 'info' }
            ],
            mechanism: 'Phi kim kết hợp với oxi tạo oxit axit. Sản phẩm tan trong nước tạo dung dịch acid tương ứng.',
            tips: ['Chỉ đốt lượng rất nhỏ trong khay chịu nhiệt.', 'Không hít khói/hơi sản phẩm.', 'Đeo kính bảo hộ.']
          })
        });
      }
      if (sym === 'N') {
        return inertReaction(a, b, { title: 'N₂ cần tia lửa điện', summary: 'N₂ và O₂ chỉ phản ứng ở nhiệt độ rất cao hoặc có tia lửa điện.', badge: 'Không phản ứng ở điều kiện thường', reason: 'Liên kết ba N≡N rất bền; ở điều kiện thường nitơ không phản ứng với oxi.' });
      }
      if (o.element.model && (o.group === 'metal')) {
        const v = o.element.valence || 2;
        const oxide = ionFormula(o.element.sym, v, 'O', 2);
        return reaction({
          title: `${o.name} cháy trong oxi`,
          summary: 'Kim loại kết hợp với oxi tạo oxit bazơ, tỏa nhiệt mạnh.',
          badge: 'Oxit bazơ',
          tone: 'amber',
          ghs: unionGhs(o, other('O'), ['heat']),
          equation: `${spanOf(o)} ${PLUS} O₂ ${ARROW} ${prods(oxide)}`,
          run: mkRun({
            name: `${o.formula} + O₂`,
            hint: 'Đốt một mẩu kim loại nhỏ trong oxi.',
            cond: 'Đốt cháy • tỏa nhiệt mạnh',
            equationNote: 'Kim loại phản ứng với oxi tạo oxit bazơ. Phản ứng tỏa nhiệt, có thể phát sáng mạnh.',
            duration: 9000,
            liquidTop: 356,
            colorKeys: [[0, '#1f2937'], [1, '#334155']],
            tempKeys: [[0, 25], [0.25, 150], [0.7, 240], [1, 150]],
            phKeys: [[0, 7], [1, 7]],
            levelKeys: [[0, 'safe'], [0.1, 'warning'], [0.3, 'danger'], [1, 'danger']],
            chunks: 'dark',
            chunkFade: 0.7,
            pop: 0.4,
            alerts: { safe: 'Kim loại bắt đầu nóng lên.', warning: 'Cháy sáng, tỏa nhiệt mạnh.', danger: 'Nhiệt độ rất cao — dừng quan sát!' },
            observations: [
              { at: 0.04, text: `Đốt ${o.name.toLowerCase()} trong oxi.` },
              { at: 0.22, text: 'Kim loại cháy sáng, tỏa nhiệt mạnh.', tone: 'warn' },
              { at: 0.65, text: `Lớp ${oxide} hình thành.` }
            ],
            mechanism: 'Kim loại nhường electron cho oxi tạo oxit bazơ. Phản ứng tỏa nhiệt mạnh, một số kim loại cháy với ánh sáng chói.',
            tips: ['Đốt lượng rất nhỏ, dùng kẹp dài.', 'Đeo kính chống chói và bảo hộ.', 'Không nhìn trực tiếp ngọn lửa magie.'],
            successNote: 'Oxit bazơ tạo thành có thể tan trong nước tạo dung dịch kiềm.'
          })
        });
      }
      return null;
    }
    if (has('H') && has('N')) {
      return reaction({
        title: 'Tổng hợp amoniac từ N₂ và H₂',
        summary: 'Nitơ và hiđro kết hợp ở nhiệt độ cao, áp suất cao với xúc tác sắt.',
        badge: 'Tổng hợp NH₃',
        tone: 'sky',
        ghs: ['toxic', 'flammable'],
        equation: `N₂ ${PLUS} 3H₂ ${ARROW} 2NH₃`,
        run: mkRun({
          name: 'N₂ + H₂',
          hint: 'Phản ứng công nghiệp — cần nhiệt độ, áp suất và xúc tác.',
          cond: '450–500 °C • áp suất cao • xúc tác Fe',
          equationNote: 'Phản ứng thuận nghịch, hiệu suất không cao; NH₃ tạo thành được thu hồi liên tục.',
          duration: 10000,
          liquidTop: 224,
          colorKeys: [[0, '#e0f2fe'], [1, '#ecfeff']],
          tempKeys: [[0, 25], [0.4, 450], [1, 450]],
          phKeys: [[0, 7], [1, 11]],
          levelKeys: [[0, 'safe'], [0.2, 'warning'], [1, 'warning']],
          gas: 0.3,
          gasType: 'smoke',
          alerts: { safe: 'Hỗn hợp khí được nén và đun nóng.', warning: 'NH₃ tạo thành có mùi khai.', danger: 'Áp suất cao — thiết bị chuyên dụng!' },
          observations: [
            { at: 0.04, text: 'Nén hỗn hợp N₂ và H₂, đun nóng với xúc tác Fe.' },
            { at: 0.35, text: 'Phản ứng thuận nghịch bắt đầu, NH₃ hình thành.', tone: 'warn' },
            { at: 0.75, text: 'NH₃ được làm lạnh và tách khỏi hỗn hợp.' }
          ],
          mechanism: 'N₂ và H₂ kết hợp tạo NH₃ theo phản ứng thuận nghịch. Cần xúc tác Fe, nhiệt độ và áp suất cao để đạt hiệu suất hợp lý.',
          tips: ['Chỉ mô phỏng nguyên lí công nghiệp, không tự làm thiết bị áp suất.', 'NH₃ kích ứng đường hô hấp.', 'Không đun nóng bình kín.'],
          successNote: 'Đây là phản ứng Haber–Bosch, nền tảng sản xuất phân đạm.'
        })
      });
    }
    if (has('H') && (has('Cl') || has('F') || has('Br') || has('I'))) {
      const hal = other('H');
      const sym = hal.element.sym;
      const acid = `H${sym}`;
      return reaction({
        title: `${hal.name} + H₂: tạo ${acid}`,
        summary: 'Halogen kết hợp với hiđro tạo khí hidro halogenua, tan trong nước thành acid.',
        badge: 'Tổng hợp acid',
        tone: 'sky',
        ghs: unionGhs(hal, other('H'), ['toxic', 'corrosion']),
        equation: `${spanOf(hal)} ${PLUS} H₂ ${ARROW} 2${acid}`,
        run: mkRun({
          name: `${hal.formula} + H₂`,
          hint: 'Đốt hỗn hợp hoặc chiếu sáng để khởi phản ứng.',
          cond: 'Ánh sáng/đun nóng • phản ứng tỏa nhiệt',
          equationNote: 'H₂ và halogen kết hợp tạo hidro halogenua; tan trong nước tạo acid tương ứng.',
          duration: 9000,
          liquidTop: 224,
          colorKeys: [[0, '#fef9c3'], [1, '#f0f9ff']],
          tempKeys: [[0, 25], [0.4, 70], [1, 50]],
          phKeys: [[0, 7], [0.4, 3], [1, 1.5]],
          levelKeys: [[0, 'safe'], [0.15, 'warning'], [1, 'warning']],
          gas: 0.4,
          gasType: 'smoke',
          bubbleColor: '#f8fafc',
          alerts: { safe: 'Hỗn hợp khí bắt đầu phản ứng.', warning: 'Khí acid kích ứng mạnh.', danger: 'Khí độc — dừng quan sát!' },
          observations: [
            { at: 0.04, text: `Trộn H₂ với ${hal.formula}.` },
            { at: 0.25, text: 'Phản ứng tỏa nhiệt, khí mới có mùi hắc.', tone: 'warn' },
            { at: 0.7, text: `Khí ${acid} tan vào nước tạo acid mạnh.` }
          ],
          mechanism: 'Halogen kết hợp với hiđro tạo hidro halogenua. Sản phẩm tan trong nước tạo acid; HCl, HBr, HI là acid mạnh, HF là acid yếu nhưng ăn mòn.',
          tips: ['Làm lượng nhỏ trong tủ hút.', 'Không hít khí HCl/HF.', 'Đeo kính và găng tay.'],
          successNote: 'Khí hidro halogenua tan trong nước tạo acid.'
        })
      });
    }
    const halSym = ['F', 'Cl', 'Br', 'I'].find(s => has(s));
    if (halSym) {
      const halogen = halSym === s1 ? a : b;
      const partner = halSym === s1 ? b : a;
      if (partner.element && partner.group === 'metal' && partner.element.model) {
        const copperIodide = partner.element.sym === 'Cu' && halSym === 'I';
        const v = copperIodide ? 1 : partner.element.valence || 2;
        const halide = ionFormula(partner.element.sym, v, halSym, 1);
        const gg = gcdInt(v, 2);
        const nM = 2 / gg;
        const nX = v / gg;
        const fierce = halSym === 'F';
        return reaction({
          title: `${partner.name} + ${halogen.name}: tạo ${halide}`,
          summary: copperIodide
            ? 'Cu kết hợp với I₂ tạo CuI; CuI₂ không bền và phân hủy ngay.'
            : fierce ? 'Flo oxi hóa kim loại rất mãnh liệt, tạo muối florua.' : 'Kim loại kết hợp với halogen tạo muối halogenua.',
          badge: 'Tạo muối halogenua',
          tone: copperIodide || fierce ? 'red' : 'amber',
          ghs: unionGhs(partner, halogen, ['corrosion', 'heat']),
          equation: `${nM > 1 ? nM + ' ' : ''}${spanOf(partner)} ${PLUS} ${nX > 1 ? nX + ' ' : ''}${spanOf(halogen)} ${ARROW} ${prods(`${nM > 1 ? nM : ''}${halide}`)}`,
          run: mkRun({
            name: `${partner.formula} + ${halogen.formula}`,
            hint: 'Cho lượng rất nhỏ halogen tiếp xúc kim loại.',
            cond: fierce ? 'Flo • phản ứng cực mạnh' : 'Đun nóng • kim loại + halogen',
            equationNote: copperIodide
              ? 'CuI có kết tủa trắng; không ghi CuI₂ như sản phẩm bền vì hợp chất này dễ phân hủy thành CuI và I₂.'
              : 'Kim loại kết hợp trực tiếp với halogen tạo muối halogenua. Flo phản ứng mạnh nhất, có thể gây cháy.',
            duration: 9000,
            liquidTop: 356,
            colorKeys: [[0, '#1f2937'], [1, copperIodide ? '#e5e7eb' : '#334155']],
            tempKeys: copperIodide ? [[0, 25], [0.3, 46], [1, 30]] : [[0, 25], [0.2, 120], [0.6, 200], [1, 100]],
            phKeys: [[0, 7], [1, 7]],
            levelKeys: copperIodide ? [[0, 'safe'], [0.08, 'warning'], [1, 'warning']] : [[0, 'safe'], [0.08, 'warning'], [0.25, 'danger'], [1, 'danger']],
            chunks: 'white',
            chunkFade: 0.7,
            gas: copperIodide ? 0.12 : 0.35,
            gasType: 'smoke',
            pop: copperIodide ? 0.05 : 0.3,
            alerts: { safe: 'Halogen tiếp xúc kim loại.', warning: copperIodide ? 'Kết tủa CuI trắng hình thành.' : 'Phản ứng tỏa nhiệt mạnh.', danger: 'Hơi halogen rất độc — dừng quan sát!' },
            observations: [
              { at: 0.04, text: `Cho một lượng rất nhỏ ${halogen.formula} tiếp xúc ${partner.name.toLowerCase()}.` },
              { at: 0.22, text: copperIodide ? 'Kết tủa CuI trắng hình thành.' : 'Phản ứng tỏa nhiệt, muối rắn hình thành.', tone: 'warn' },
              { at: 0.65, text: `Muối ${halide} tạo thành.` }
            ],
            mechanism: copperIodide
              ? 'Cu kết hợp với I₂ tạo CuI; CuI₂ không bền và phân hủy ngay.'
              : 'Kim loại nhường electron cho halogen, tạo muối halogenua. Flo có tính oxi hóa mạnh nhất nên phản ứng dữ dội nhất.',
            tips: ['Halogen rất độc, làm trong tủ hút.', 'Chỉ dùng lượng cực nhỏ.', 'Đeo kính và găng tay.'],
            successNote: copperIodide ? 'Sản phẩm bền là CuI, không phải CuI₂.' : 'NaCl, FeCl₃… là sản phẩm của kim loại với halogen.'
          })
        });
      }
    }
    if (has('S') && (s1 === 'Fe' || s2 === 'Fe' || s1 === 'Cu' || s2 === 'Cu' || s1 === 'Zn' || s2 === 'Zn')) {
      const m = other('S');
      const v = m.element.valence || 2;
      const sulfide = ionFormula(m.element.sym, v, 'S', 2);
      return reaction({
        title: `${m.name} + lưu huỳnh: tạo sulfide`,
        summary: 'Kim loại kết hợp với lưu huỳnh khi đun nóng tạo muối sulfide.',
        badge: 'Tạo muối sulfide',
        tone: 'amber',
        ghs: unionGhs(m, other('S'), ['heat']),
        equation: `${spanOf(m)} ${PLUS} S ${ARROW} ${prods(sulfide)}`,
        run: mkRun({
          name: `${m.formula} + S`,
          hint: 'Trộn bột kim loại với bột lưu huỳnh và đun nhẹ.',
          cond: 'Đun nóng • phản ứng tỏa nhiệt',
          equationNote: 'Kim loại kết hợp với lưu huỳnh tạo sulfide. Phản ứng tỏa nhiệt và có thể phát sáng.',
          duration: 9000,
          liquidTop: 356,
          colorKeys: [[0, '#334155'], [1, '#1f2937']],
          tempKeys: [[0, 25], [0.3, 120], [0.7, 220], [1, 140]],
          phKeys: [[0, 7], [1, 7]],
          levelKeys: [[0, 'safe'], [0.12, 'warning'], [0.35, 'danger'], [1, 'warning']],
          chunks: 'dark',
          chunkFade: 0.6,
          pop: 0.3,
          steam: 0.2,
          alerts: { safe: 'Hỗn hợp bắt đầu nóng lên.', warning: 'Phản ứng tỏa nhiệt mạnh.', danger: 'Nhiệt độ cao — dừng quan sát!' },
          observations: [
            { at: 0.04, text: `Trộn ${m.name.toLowerCase()} với bột lưu huỳnh.` },
            { at: 0.25, text: 'Hỗn hợp nóng đỏ lên, tỏa nhiệt.', tone: 'warn' },
            { at: 0.7, text: `Sulfide ${sulfide} hình thành.` }
          ],
          mechanism: 'Kim loại và lưu huỳnh kết hợp trực tiếp khi đun nóng tạo muối sulfide. Đây là phản ứng oxi hóa – khử.',
          tips: ['Dùng lượng nhỏ, đun nhẹ.', 'Không hít khí sinh ra.', 'Đeo kính bảo hộ.'],
          successNote: 'Fe + S → FeS là ví dụ kinh điển của phản ứng giữa kim loại và phi kim.'
        })
      });
    }
    return null;
  }

  function hydrogenOxygenRun(a, b){
    return reaction({
      title: 'Hiđro cháy trong oxi tạo nước',
      summary: 'H₂ cháy trong O₂ với ngọn lửa xanh nhạt, tạo hơi nước.',
      badge: 'Tạo nước',
      tone: 'amber',
      ghs: ['flammable', 'heat'],
      equation: `2H₂ ${PLUS} O₂ ${ARROW} 2H₂O`,
      run: mkRun({
        name: 'H₂ + O₂',
        hint: 'Đốt khí H₂ trong oxi — quan sát ngọn lửa và hơi nước.',
        cond: 'Đốt cháy • tỏa nhiệt mạnh',
        equationNote: 'H₂ cháy trong oxi tạo hơi nước, tỏa nhiệt rất lớn.',
        duration: 8000,
        liquidTop: 224,
        colorKeys: [[0, '#e0f2fe'], [1, '#f0f9ff']],
        tempKeys: [[0, 25], [0.3, 120], [0.7, 180], [1, 90]],
        phKeys: [[0, 7], [1, 7]],
        levelKeys: [[0, 'safe'], [0.1, 'warning'], [0.3, 'danger'], [1, 'warning']],
        gas: 0.2,
        steam: 0.7,
        pop: 0.5,
        bubbleColor: '#bfdbfe',
        alerts: { safe: 'Khí H₂ bắt đầu cháy.', warning: 'Ngọn lửa nóng, hơi nước bốc mạnh.', danger: 'Hỗn hợp H₂–O₂ cháy rất mạnh — dừng!' },
        observations: [
          { at: 0.04, text: 'Đốt khí H₂ trong oxi.' },
          { at: 0.25, text: 'Ngọn lửa xanh nhạt, tỏa nhiệt mạnh.', tone: 'warn' },
          { at: 0.6, text: 'Hơi nước ngưng tụ trên thành cốc.' }
        ],
        mechanism: 'H₂ bị oxi hóa thành H₂O, tỏa nhiều nhiệt. Hỗn hợp H₂ và O₂ cháy nổ mạnh nếu tỉ lệ phù hợp — tuyệt đối không thử với lượng lớn.',
        tips: ['Chỉ đốt luồng khí cực nhỏ, đã thử độ tinh khiết.', 'Giữ nguồn lửa xa bình chứa H₂.', 'Đeo kính bảo hộ.'],
        successNote: 'Sản phẩm duy nhất của phản ứng là nước.'
      })
    });
  }

  function coOxygen(a, b){
    const co = CHEM.coox, oxygen = CHEM.o;
    return reaction({
      title: 'CO cháy trong oxi tạo CO₂',
      summary: 'CO cháy với ngọn lửa xanh nhạt, tỏa nhiệt và tạo CO₂.',
      badge: 'Phản ứng cháy',
      tone: 'red',
      ghs: unionGhs(co, oxygen, ['toxic', 'flammable']),
      equation: `2${spanOf(co)} ${PLUS} O₂ ${ARROW} 2CO₂↑`,
      run: mkRun({
        name: 'CO + O₂',
        hint: 'Đốt một luồng CO rất nhỏ trong oxi và quan sát ngọn lửa.',
        cond: 'Đốt cháy • ngọn lửa xanh nhạt',
        equationNote: 'CO bị oxi hóa thành CO₂, tỏa nhiệt. CO là khí độc không màu, không mùi.',
        duration: 9000,
        liquidTop: 356,
        colorKeys: [[0, '#cbd5e1'], [1, '#e2e8f0']],
        tempKeys: [[0, 25], [0.3, 140], [0.7, 220], [1, 120]],
        phKeys: [[0, 7], [1, 7]],
        levelKeys: [[0, 'safe'], [0.08, 'warning'], [0.25, 'danger'], [1, 'danger']],
        gas: 0.55,
        gasType: 'smoke',
        pop: 0.35,
        bubbleColor: '#fdba74',
        alerts: { safe: 'CO bắt đầu cháy.', warning: 'Ngọn lửa xanh và khí CO₂ thoát ra.', danger: 'CO rất độc — dừng quan sát!' },
        observations: [
          { at: 0.04, text: 'Đốt một luồng CO rất nhỏ trong oxi.' },
          { at: 0.22, text: 'Ngọn lửa xanh nhạt xuất hiện.', tone: 'warn' },
          { at: 0.6, text: 'CO₂ sinh ra, khí CO độc giảm dần.' }
        ],
        mechanism: 'CO cháy trong oxi: cacbon trong CO bị oxi hóa từ +2 lên +4 tạo CO₂. Phản ứng tỏa nhiệt mạnh.',
        tips: ['CO không màu, không mùi nhưng rất độc — làm trong tủ hút.', 'Không đốt lượng lớn CO.', 'Đeo kính bảo hộ và giữ khoảng cách.'],
        successNote: 'CO cháy trong oxi tạo CO₂ — vẫn phải cẩn thận vì CO độc.'
      })
    });
  }

  function noOxygen(a, b){
    const no = CHEM.noox, oxygen = CHEM.o;
    return reaction({
      title: 'NO hóa nâu trong không khí tạo NO₂',
      summary: 'NO kết hợp ngay với O₂ tạo NO₂ màu nâu đỏ, rất độc.',
      badge: 'Khí NO₂ nâu đỏ',
      tone: 'red',
      ghs: unionGhs(no, oxygen, ['toxic', 'oxidizer']),
      equation: `2${spanOf(no)} ${PLUS} O₂ ${ARROW} 2NO₂↑`,
      run: mkRun({
        name: 'NO + O₂',
        hint: 'Cho NO tiếp xúc không khí/oxi và quan sát khí chuyển màu nâu đỏ.',
        cond: 'Điều kiện thường • oxi hóa nhanh',
        equationNote: 'NO bị oxi hóa thành NO₂ màu nâu đỏ. Đây là hiện tượng đặc trưng khi khí NO thoát ra không khí.',
        duration: 8000,
        liquidTop: 356,
        colorKeys: [[0, '#e2e8f0'], [1, '#cbd5e1']],
        tempKeys: [[0, 25], [0.4, 45], [1, 35]],
        phKeys: [[0, 7], [1, 7]],
        levelKeys: [[0, 'safe'], [0.1, 'warning'], [0.3, 'danger'], [1, 'danger']],
        gas: 0.9,
        gasType: 'smoke',
        pop: 0.2,
        bubbleColor: '#fca5a5',
        alerts: { safe: 'NO gặp oxi.', warning: 'Khí chuyển màu nâu đỏ.', danger: 'NO₂ rất độc — rời khu vực!' },
        observations: [
          { at: 0.04, text: 'Cho NO tiếp xúc với oxi/không khí.' },
          { at: 0.25, text: 'Khí không màu chuyển dần sang nâu đỏ.', tone: 'danger' },
          { at: 0.65, text: 'NO₂ nâu đỏ lơ lửng — khí rất độc.' }
        ],
        mechanism: 'NO bị O₂ oxi hóa thành NO₂. Phản ứng xảy ra rất nhanh ở điều kiện thường, tạo khí nâu đỏ đặc trưng.',
        tips: ['Luôn làm trong tủ hút.', 'Không hít khí nâu đỏ.', 'Đeo kính và găng tay.'],
        successNote: 'NO hóa nâu trong không khí là dấu hiệu nhận biết khí NO.'
      })
    });
  }

  function hfEtchGlass(){
    const hf = CHEM.hfa, sio2 = CHEM.sio2;
    return reaction({
      title: 'HF ăn mòn thủy tinh (SiO₂)',
      summary: 'HF hòa tan SiO₂ trong thủy tinh, tạo SiF₄ bay hơi — không đựng HF trong lọ thủy tinh.',
      badge: 'Ăn mòn thủy tinh',
      tone: 'red',
      ghs: unionGhs(hf, sio2, ['toxic', 'corrosion']),
      equation: `${spanOf(sio2)} ${PLUS} 4HF ${ARROW} SiF₄↑ ${PLUS} 2H₂O`,
      run: mkRun({
        name: 'HF + SiO₂',
        hint: 'Mô phỏng nhỏ dung dịch HF lên bề mặt thủy tinh và quan sát bề mặt bị ăn mòn.',
        cond: 'Điều kiện thường • HF ăn mòn thủy tinh',
        equationNote: 'SiO₂ trong thủy tinh bị HF hòa tan tạo SiF₄ (khí) và nước. Vì vậy HF phải đựng trong bình nhựa đặc biệt.',
        duration: 10000,
        liquidTop: 226,
        colorKeys: [[0, '#f8fafc'], [0.5, '#f1f5f9'], [1, '#e2e8f0']],
        tempKeys: [[0, 25], [0.6, 27], [1, 26]],
        phKeys: [[0, 2], [1, 2.2]],
        levelKeys: [[0, 'safe'], [0.15, 'warning'], [1, 'warning']],
        chunks: 'white',
        chunkFade: 0.85,
        gas: 0.25,
        gasType: 'smoke',
        bubbleColor: '#f8fafc',
        alerts: { safe: 'HF tiếp xúc bề mặt thủy tinh.', warning: 'Bề mặt thủy tinh bị ăn mòn dần.', danger: 'HF cực độc và ăn mòn mô — dừng quan sát!' },
        observations: [
          { at: 0.04, text: 'Nhỏ dung dịch HF lên bề mặt thủy tinh (SiO₂).' },
          { at: 0.3, text: 'Bề mặt thủy tinh bị mờ và ăn mòn dần.', tone: 'warn' },
          { at: 0.7, text: 'SiF₄ thoát ra, bề mặt bị ăn mòn rõ rệt.', tone: 'warn' },
          { at: 0.9, text: 'Không dùng lọ thủy tinh để đựng HF.' }
        ],
        mechanism: 'SiO₂ + 4HF → SiF₄↑ + 2H₂O. Acid flohidric phá liên kết Si–O của thủy tinh nên được dùng để khắc thủy tinh; đồng thời HF cực độc và gây bỏng sâu.',
        tips: ['HF tuyệt đối không tiếp xúc da — gây bỏng sâu và hạ calci máu.', 'Không đựng HF trong lọ thủy tinh.', 'Làm trong tủ hút, đeo găng chuyên dụng và kính bảo hộ.'],
        successNote: 'HF ăn mòn thủy tinh là lý do phải dùng bình nhựa đựng HF.'
      })
    });
  }

  function concAcidChloride(a, b){
    const acid = CHEM.h2so4d, salt = CHEM.nacl;
    if (state.temperature !== 'heated'){
      return conditionBlocked(a, b, {
        title: 'H₂SO₄ đặc + NaCl cần đun nóng',
        summary: 'Ở nhiệt độ thường, chưa thấy khí HCl thoát ra rõ rệt.',
        conditionHint: 'Không phản ứng ở điều kiện thường — thử bật Đun nóng (t°) để sinh khí HCl.',
        reason: 'Cần đun nóng để H₂SO₄ đặc tác dụng với NaCl và giải phóng HCl.',
        level: 'warning'
      });
    }
    return reaction({
      title: 'H₂SO₄ đặc nóng + NaCl: sinh HCl',
      summary: 'Đun nóng muối clorua với acid đặc làm thoát khí HCl ăn mòn, kích ứng.',
      badge: 'Khí HCl ăn mòn',
      tone: 'red',
      ghs: ['corrosion', 'toxic', 'heat'],
      equation: `${spanOf(acid, 'đặc')} ${PLUS} 2 ${spanOf(salt)} ${arrowWithConditions(['t°'])} ${prods('Na₂SO₄', '2HCl↑')}`,
      run: mkRun({
        name: 'H₂SO₄ đặc + NaCl',
        hint: 'Đun nóng nhẹ trong tủ hút — khí HCl tạo khói trắng ăn mòn.',
        cond: 'H₂SO₄ đặc • đun nóng (t°) • sinh HCl',
        equationNote: 'HCl là acid dễ bay hơi. Khi đun nóng, nó thoát khỏi hỗn hợp và kéo phản ứng theo chiều tạo sản phẩm.',
        duration: 9000,
        liquidTop: 224,
        colorKeys: [[0, '#f8fafc'], [0.5, '#fef9c3'], [1, '#f8fafc']],
        tempKeys: [[0, 25], [0.3, 96], [0.65, 122], [1, 92]],
        phKeys: [[0, 0.5], [0.6, 1.2], [1, 3]],
        levelKeys: [[0, 'safe'], [0.1, 'warning'], [0.25, 'danger'], [1, 'danger']],
        bubbles: 0.52,
        steam: 0.62,
        gas: 0.85,
        gasType: 'smoke',
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Hỗn hợp bắt đầu được đun nóng.',
          warning: 'Khói trắng HCl bắt đầu xuất hiện.',
          danger: 'Khí HCl ăn mòn — rời khu vực và thông gió!'
        },
        observations: [
          { at: 0.04, text: 'Đun nóng nhẹ H₂SO₄ đặc với NaCl.' },
          { at: 0.24, text: 'Xuất hiện khói trắng do HCl gặp hơi nước trong không khí.', tone: 'warn' },
          { at: 0.55, text: 'Khí HCl thoát mạnh, gây kích ứng mắt và đường hô hấp.', tone: 'danger' },
          { at: 0.86, text: 'Không hít khí; thí nghiệm phải trong tủ hút.', tone: 'danger' }
        ],
        mechanism: 'H₂SO₄ đặc + 2NaCl → Na₂SO₄ + 2HCl↑. Nhiệt độ và sự bay hơi của HCl giúp phản ứng tạo khí diễn ra rõ rệt.',
        tips: [
          'Không đun acid đặc trong bình kín.',
          'Làm trong tủ hút và tránh hít khói HCl.',
          'Đeo kính, găng tay hóa chất và dụng cụ chịu nhiệt.'
        ],
        successNote: 'Khói trắng là hơi HCl hút ẩm, không phải hơi nước vô hại.'
      })
    });
  }

  function mno2Chlorine(a, b){
    const mno2 = CHEM.mno2, hcl = CHEM.hcl;
    if (state.temperature !== 'heated'){
      return conditionBlocked(a, b, {
        title: 'MnO₂ + HCl cần đun nóng',
        summary: 'Ở nhiệt độ thường, MnO₂ chưa oxi hóa Cl⁻ thành Cl₂ với tốc độ quan sát được.',
        conditionHint: 'Không phản ứng ở điều kiện thường — thử bật Đun nóng (t°) để điều chế Cl₂.',
        reason: 'Phản ứng tạo clo cần HCl đặc và đun nóng; đừng hít khí nếu phản ứng bắt đầu.',
        level: 'warning'
      });
    }
    return reaction({
      title: 'MnO₂ + HCl đặc: điều chế Cl₂',
      summary: 'Đun nóng MnO₂ với HCl đặc, khí Cl₂ vàng lục thoát ra — khí rất độc.',
      badge: 'Khí Clo độc',
      tone: 'red',
      ghs: ['toxic', 'corrosion', 'irritant'],
      equation: `${spanOf(mno2)} ${PLUS} 4 ${spanOf(hcl, 'đặc')} ${arrowWithConditions(['t°'])} MnCl₂ ${PLUS} Cl₂↑ ${PLUS} 2H₂O`,
      run: mkRun({
        name: 'MnO₂ + HCl đặc',
        hint: 'Đun nóng nhẹ hỗn hợp và quan sát khí vàng lục thoát ra.',
        cond: 'Đun nóng • HCl đặc • phản ứng oxi hóa – khử',
        equationNote: 'MnO₂ oxi hóa Cl⁻ trong HCl đặc thành Cl₂. Đây là cách điều chế clo trong phòng thí nghiệm.',
        duration: 10000,
        liquidTop: 226,
        colorKeys: [[0, '#f1f5f9'], [0.4, '#ecfccb'], [1, '#d9f99d']],
        tempKeys: [[0, 25], [0.3, 60], [0.7, 90], [1, 70]],
        phKeys: [[0, 1], [0.5, 2], [1, 2.5]],
        levelKeys: [[0, 'safe'], [0.08, 'warning'], [0.22, 'danger'], [1, 'danger']],
        chunks: 'dark',
        chunkFade: 0.6,
        gas: 0.9,
        gasType: 'cl2',
        bubbles: 0.6,
        bubbleColor: '#d9f99d',
        alerts: { safe: 'Hỗn hợp bắt đầu được đun nóng.', warning: 'Khí vàng lục thoát ra — clo rất độc.', danger: 'Khí Cl₂ tích tụ — dừng và rời khu vực!' },
        observations: [
          { at: 0.04, text: 'Đun nóng nhẹ MnO₂ với HCl đặc.' },
          { at: 0.22, text: 'Khí vàng lục có mùi hắc bắt đầu thoát ra.', tone: 'warn' },
          { at: 0.55, text: 'MnO₂ tan dần, khí Cl₂ thoát mạnh.', tone: 'danger' },
          { at: 0.85, text: 'Dung dịch có màu của ion Mn²⁺ nhạt.' }
        ],
        mechanism: 'MnO₂ + 4HCl → MnCl₂ + Cl₂↑ + 2H₂O. Mn(+4) bị khử thành Mn(+2), Cl⁻ bị oxi hóa thành Cl₂. Cần HCl đặc và đun nóng.',
        tips: ['Cl₂ rất độc — làm trong tủ hút.', 'Không hít khí vàng lục.', 'Dùng lượng nhỏ, có kẹp và kính bảo hộ.'],
        successNote: 'Khí vàng lục làm mất màu nước vôi/giấy quỳ ẩm là Cl₂.'
      })
    });
  }

  function bleachingPowderChlorine(){
    const powder = CHEM.caocl2, hcl = CHEM.hcl;
    return reaction({
      title: 'Clorua vôi + HCl: sinh Cl₂',
      summary: 'Clorua vôi gặp acid giải phóng khí Cl₂ vàng lục rất độc.',
      badge: 'Khí Clo độc',
      tone: 'red',
      ghs: unionGhs(powder, hcl, ['toxic', 'corrosion']),
      equation: `${spanOf(powder)} ${PLUS} 2${spanOf(hcl)} ${ARROW} CaCl₂ ${PLUS} Cl₂↑ ${PLUS} H₂O`,
      run: mkRun({
        name: 'CaOCl₂ + HCl',
        hint: 'Nhỏ HCl vào clorua vôi và quan sát khí vàng lục.',
        cond: 'Điều kiện thường • phản ứng giải phóng clo',
        equationNote: 'Clorua vôi chứa Cl⁻ và ClO⁻; trong acid, hai ion này phản ứng tạo Cl₂. Không trộn clorua vôi với acid.',
        duration: 9000,
        liquidTop: 226,
        colorKeys: [[0, '#f8fafc'], [0.4, '#ecfccb'], [1, '#d9f99d']],
        tempKeys: [[0, 25], [0.4, 35], [1, 32]],
        phKeys: [[0, 9], [0.5, 5], [1, 2]],
        levelKeys: [[0, 'safe'], [0.1, 'warning'], [0.25, 'danger'], [1, 'danger']],
        chunks: 'white',
        chunkFade: 0.7,
        gas: 0.95,
        gasType: 'cl2',
        bubbles: 0.6,
        bubbleColor: '#d9f99d',
        alerts: { safe: 'Clorua vôi tiếp xúc acid.', warning: 'Khí vàng lục thoát ra — clo rất độc.', danger: 'Khí Cl₂ tích tụ — rời khu vực!' },
        observations: [
          { at: 0.04, text: 'Nhỏ HCl vào clorua vôi.' },
          { at: 0.2, text: 'Khí vàng lục sủi mạnh, mùi hắc.', tone: 'warn' },
          { at: 0.55, text: 'Chất rắn tan dần, khí Cl₂ tiếp tục thoát.', tone: 'danger' },
          { at: 0.85, text: 'Dung dịch trong hơn, khí độc vẫn còn.' }
        ],
        mechanism: 'CaOCl₂ + 2HCl → CaCl₂ + Cl₂↑ + H₂O. Ion ClO⁻ oxi hóa Cl⁻ trong môi trường acid tạo Cl₂.',
        tips: ['Tuyệt đối không trộn clorua vôi với acid.', 'Làm trong tủ hút, đeo kính và găng tay.', 'Nếu hít phải, rời khu vực và tìm không khí trong lành.'],
        successNote: 'Clorua vôi + acid giải phóng Cl₂ — phản ứng cần tránh hoàn toàn trong thực tế.'
      })
    });
  }

  function organicSpecialRun(org, other){
    const k = org.organic && org.organic.kind;
    if (!k) return null;
    if (other.id === 'o') return combustionRun(org);
    if (other.id === 'kmno4') return kmno4Organic(org, other);
    if (other.id === 'h') return hydrogenationRun(org);
    if (other.id === 'tollens') return tollensRun(org, other);
    if (other.id === 'cuoh2') return cuoh2Organic(org, other);
    if (other.id === 'i2') {
      if (k === 'cellulose') return inertReaction(org, other, { title: 'Xenlulozơ không cho màu xanh tím với iot', summary: 'Chỉ tinh bột mới tạo phức xanh tím đặc trưng với iot.', badge: 'Không phản ứng', reason: 'Xenlulozơ có cấu trúc khác tinh bột nên không tạo phức màu xanh tím với iot ở điều kiện thường.' });
      if (k === 'starch') return null;
    }
    if (other.group === 'halogen' && other.element && (other.element.sym === 'Br' || other.element.sym === 'Cl')) {
      const rh = halogenWaterOrganic(org, other);
      if (rh) return rh;
    }
    if (other.group === 'base' && k === 'phenol') return phenolBaseRun(org, other);
    if (other.group === 'base' && k === 'lipid') return saponifyRun(org, other);
    if (other.group === 'base' && k === 'ester') return esterHydrolysisRun(org, other);
    if (other.family === 'alcohol' && org.family === 'carboxylic') return null;
    if (other.family === 'carboxylic' && k === 'alcohol') return esterificationRun(other, org);
    if (other.family === 'carboxylic' && k === 'ester') return null;
    if (other.family === 'aminoacid' && org.acid) return aminoAcidSaltRun(org, other, 'both');
    if (k === 'aminoacid') {
      if (other.group === 'acid') return aminoAcidSaltRun(org, other, 'acid');
      if (other.group === 'base') return aminoAcidSaltRun(org, other, 'base');
    }
    if ((k === 'protein' || k === 'peptide') && other.id === 'cuoh2') return null;
    return null;
  }

  function combustionRun(org){
    const oxygen = CHEM.o || CHEM.oxygen;
    const polymer = org.family && org.family.indexOf('polymer') === 0;
    return reaction({
      title: `${org.name} cháy trong oxi`,
      summary: polymer ? 'Polime cháy tỏa nhiệt, có thể sinh khói và khí độc.' : 'Chất hữu cơ cháy hoàn toàn tạo CO₂ và H₂O, tỏa nhiều nhiệt.',
      badge: 'Phản ứng cháy',
      tone: polymer ? 'red' : 'amber',
      ghs: unionGhs(org, oxygen || org, ['flammable', 'heat']),
      equation: `${spanOf(org)} ${PLUS} O₂ ${ARROW} ${prods('CO₂↑', 'H₂O')}`,
      run: mkRun({
        name: `${org.formula} + O₂`,
        hint: 'Đốt một lượng nhỏ chất hữu cơ trong oxi.',
        cond: 'Đốt cháy hoàn toàn',
        equationNote: 'Chất hữu cơ cháy trong oxi tạo CO₂ và H₂O, tỏa nhiều nhiệt. Đốt không hoàn toàn có thể sinh CO và muội than.',
        duration: 9000,
        liquidTop: 356,
        colorKeys: [[0, org.color], [1, '#334155']],
        tempKeys: [[0, 25], [0.25, 160], [0.6, 260], [1, 120]],
        phKeys: [[0, 7], [1, 7]],
        levelKeys: polymer ? [[0, 'safe'], [0.08, 'warning'], [0.25, 'danger'], [1, 'danger']] : [[0, 'safe'], [0.12, 'warning'], [0.4, 'warning'], [1, 'warning']],
        gas: polymer ? 0.6 : 0.35,
        gasType: 'smoke',
        chunks: 'dark',
        chunkFade: 0.7,
        pop: 0.3,
        steam: 0.2,
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Chất bắt đầu bốc hơi và nóng lên.',
          warning: 'Cháy tỏa nhiệt mạnh — tránh hít khói.',
          danger: polymer ? 'Khói polime có thể rất độc — dừng quan sát!' : 'Ngọn lửa lớn — dừng quan sát!'
        },
        observations: [
          { at: 0.04, text: `Đốt một lượng nhỏ ${org.name.toLowerCase()}.` },
          { at: 0.2, text: 'Chất cháy với ngọn lửa tỏa nhiệt.', tone: 'warn' },
          { at: 0.55, text: 'Khí CO₂ và hơi nước thoát ra.', tone: polymer ? 'danger' : 'info' },
          { at: 0.82, text: polymer ? 'Khói và muội có thể chứa chất độc — không hít.' : 'Phản ứng cháy gần hoàn tất.' }
        ],
        mechanism: 'Chất hữu cơ bị oxi hóa hoàn toàn thành CO₂ và H₂O, giải phóng năng lượng lớn. Polime và chất có chứa N, Cl có thể sinh thêm khí độc khi cháy.',
        tips: [
          'Chỉ đốt lượng rất nhỏ trong khay chịu nhiệt.',
          'Không hít khói; làm nơi thoáng khí.',
          'Không đốt gần chất dễ cháy khác.',
          'Đeo kính bảo hộ và găng tay.'
        ],
        successNote: 'Phản ứng cháy hoàn toàn của hợp chất hữu cơ tạo CO₂ và H₂O.'
      })
    });
  }

  function kmno4Organic(org, kmno4){
    const k = org.organic.kind;
    if (!['alkene', 'alkyne', 'diene', 'aldehyde', 'alcohol'].includes(k)) return null;
    return reaction({
      title: `${org.name} làm mất màu dung dịch KMnO₄`,
      summary: 'Dung dịch tím KMnO₄ nhạt màu, xuất hiện kết tủa nâu MnO₂.',
      badge: 'Mất màu KMnO₄',
      tone: 'sky',
      ghs: unionGhs(org, kmno4, ['irritant']),
      equation: `${spanOf(org)} ${PLUS} KMnO₄ ${PLUS} H₂O ${ARROW} ${prods('sản phẩm oxi hóa', 'MnO₂↓', 'KOH')}`,
      run: mkRun({
        name: `${org.formula} + KMnO₄`,
        hint: 'Nhỏ dung dịch KMnO₄ vào chất hữu cơ và lắc nhẹ.',
        cond: 'Điều kiện thường • phản ứng oxi hóa',
        equationNote: 'KMnO₄ oxi hóa liên kết bội/anđehit/ancol, bản thân bị khử thành MnO₂ nâu. Màu tím mất dần là dấu hiệu nhận biết.',
        duration: 9000,
        liquidTop: 226,
        colorKeys: [[0, '#7c3aed'], [0.35, '#a78bfa'], [1, '#f8fafc']],
        tempKeys: [[0, 25], [0.5, 30], [1, 28]],
        phKeys: [[0, org.ph], [0.5, 8], [1, 9]],
        levelKeys: [[0, 'safe'], [1, 'safe']],
        chunks: 'dark',
        chunkFade: 0.6,
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Dung dịch tím bắt đầu nhạt màu.',
          warning: 'Kết tủa nâu xuất hiện — KMnO₄ là chất oxi hóa mạnh.',
          danger: 'Nguy cơ cao — dừng quan sát!'
        },
        observations: [
          { at: 0.04, text: `Nhỏ KMnO₄ vào ${org.name.toLowerCase()}.` },
          { at: 0.25, text: 'Màu tím nhạt dần.', tone: 'info' },
          { at: 0.55, text: 'Kết tủa nâu MnO₂ xuất hiện.' },
          { at: 0.82, text: 'Dung dịch gần như mất màu tím ban đầu.' }
        ],
        mechanism: 'KMnO₄ oxi hóa chất hữu cơ (liên kết C=C, nhóm –CHO, –OH) và bị khử thành MnO₂. Đây là phản ứng oxi hóa – khử dùng nhận biết anken, ankin, anđehit.',
        tips: [
          'KMnO₄ là chất oxi hóa mạnh, tránh tiếp xúc da.',
          'Dùng dung dịch loãng, lượng nhỏ.',
          'Thu gom kết tủa MnO₂ đúng quy định.'
        ],
        successNote: 'Mất màu tím và kết tủa nâu là hiện tượng nhận biết hợp chất không no/anđehit.'
      })
    });
  }

  function hydrogenationRun(org){
    const k = org.organic.kind;
    if (!['alkene', 'alkyne', 'diene', 'arene', 'aldehyde', 'ketone'].includes(k)) return null;
    const map = {
      c2h4: 'C₂H₆', c3h6: 'C₃H₈', c2h2: 'C₂H₆', c4h6: 'C₄H₁₀', c5h8: 'C₅H₁₂', c6h6: 'C₆H₁₂',
      hcho: 'CH₃OH', ch3cho: 'C₂H₅OH', ch3coch3: 'C₃H₇OH'
    };
    const carbonyl = k === 'aldehyde' || k === 'ketone';
    const product = map[org.id] || (carbonyl ? 'ancol tương ứng' : 'sản phẩm no hóa');
    return reaction({
      title: carbonyl ? `${org.name} + H₂: khử thành ancol` : `${org.name} + H₂: phản ứng cộng hiđro`,
      summary: carbonyl ? 'Nhóm C=O bị khử thành nhóm –OH, tạo ancol tương ứng.' : 'Liên kết bội bị bão hòa, chất chuyển thành dạng no hơn.',
      badge: carbonyl ? 'Khử C=O' : 'Phản ứng cộng H₂',
      tone: 'sky',
      ghs: unionGhs(org, CHEM.h || org, ['flammable']),
      equation: `${spanOf(org)} ${PLUS} H₂ ${ARROW} ${prods(product)}`,
      run: mkRun({
        name: `${org.formula} + H₂`,
        hint: 'Đun nóng với xúc tác Ni — quan sát chất lỏng/khí thay đổi.',
        cond: 'Ni, đun nóng • phản ứng cộng',
        equationNote: carbonyl
          ? 'H₂ khử nhóm C=O của anđehit/xeton thành nhóm –OH, tạo ancol tương ứng (xúc tác Ni, đun nóng).'
          : 'H₂ cộng vào liên kết bội của anken, ankin, ankađien hoặc vòng thơm khi có xúc tác kim loại.',
        duration: 9000,
        liquidTop: 226,
        colorKeys: [[0, org.color], [1, '#f8fafc']],
        tempKeys: [[0, 25], [0.4, 60], [1, 55]],
        phKeys: [[0, 7], [1, 7]],
        levelKeys: [[0, 'safe'], [0.2, 'warning'], [1, 'warning']],
        bubbles: 0.2,
        gas: 0.15,
        gasType: 'smoke',
        bubbleColor: '#f8fafc',
        alerts: { safe: 'Hỗn hợp bắt đầu được đun nóng với Ni.', warning: 'Phản ứng cộng H₂ xảy ra — tránh nguồn lửa.', danger: 'Nguy cơ cao — dừng quan sát!' },
        observations: [
          { at: 0.04, text: `Trộn ${org.name.toLowerCase()} với H₂, thêm xúc tác Ni.` },
          { at: 0.25, text: 'Hỗn hợp được đun nóng.', tone: 'info' },
          { at: 0.6, text: 'Liên kết bội bị bão hòa dần.' },
          { at: 0.85, text: `Sản phẩm ${product} hình thành.` }
        ],
        mechanism: 'Phản ứng cộng H₂ vào liên kết bội, có xúc tác Ni/Pt/Pd và nhiệt độ. Vòng benzen cần điều kiện khắc nghiệt hơn anken.',
        tips: ['H₂ dễ cháy — không để gần lửa.', 'Dùng lượng nhỏ, có xúc tác.', 'Thiết bị đun nóng phải an toàn.'],
        successNote: 'Phản ứng cộng H₂ làm no hóa liên kết bội.'
      })
    });
  }

  function tollensRun(org, tollens){
    const k = org.organic.kind;
    const reducing = k === 'aldehyde' || k === 'glucose' || k === 'fructose' || k === 'maltose' || org.id === 'hcooh';
    if (!reducing) {
      return inertReaction(org, tollens, { title: 'Không có phản ứng tráng bạc', summary: `${org.name} không khử được phức bạc amoniac.`, badge: 'Không phản ứng', reason: 'Phản ứng tráng bạc đặc trưng cho nhóm –CHO (anđehit, glucozơ, fructozơ, mantozơ); chất này không có nhóm khử.' });
    }
    return reaction({
      title: 'Phản ứng tráng bạc',
      summary: 'Bạc kim loại sáng bóng bám lên thành ống nghiệm — phản ứng đặc trưng của nhóm –CHO.',
      badge: 'Tráng bạc',
      tone: 'sky',
      ghs: unionGhs(org, tollens, ['irritant']),
      equation: `${spanOf(org)} ${PLUS} 2[Ag(NH₃)₂]OH ${ARROW} ${prods('RCOONH₄', '2Ag↓', '3NH₃', 'H₂O')}`,
      run: mkRun({
        name: `${org.formula} + thuốc thử Tollens`,
        hint: 'Đun nhẹ ống nghiệm chứa chất thử với thuốc thử Tollens.',
        cond: 'Đun nhẹ • phản ứng tráng bạc',
        equationNote: 'Nhóm –CHO bị oxi hóa thành nhóm cacboxylat, ion Ag⁺ bị khử thành Ag kim loại bám lên thành ống nghiệm.',
        duration: 10000,
        liquidTop: 226,
        colorKeys: [[0, '#f8fafc'], [0.45, '#f1f5f9'], [1, '#e2e8f0']],
        tempKeys: [[0, 25], [0.35, 55], [0.7, 65], [1, 45]],
        phKeys: [[0, 9], [1, 8]],
        levelKeys: [[0, 'safe'], [0.1, 'warning'], [1, 'safe']],
        chunks: 'white',
        chunkFade: 0.2,
        steam: 0.15,
        bubbleColor: '#f8fafc',
        alerts: { safe: 'Hỗn hợp được đun nhẹ.', warning: 'Lớp bạc bắt đầu bám thành ống.', danger: 'Nguy cơ cao — dừng quan sát!' },
        observations: [
          { at: 0.04, text: `Cho ${org.name.toLowerCase()} vào thuốc thử Tollens.` },
          { at: 0.3, text: 'Đun nhẹ, thành ống nghiệm bắt đầu sáng.' },
          { at: 0.65, text: 'Lớp bạc kim loại bám thành gương sáng.' },
          { at: 0.88, text: 'Phản ứng tráng bạc hoàn tất.' }
        ],
        mechanism: 'Anđehit và đường khử bị oxi hóa, ion Ag⁺ trong phức [Ag(NH₃)₂]OH bị khử thành Ag kim loại. Bạc bám thành ống tạo lớp gương.',
        tips: [
          'Thuốc thử Tollens phải pha mới, không để lâu.',
          'Đun nhẹ, không đun sôi mạnh.',
          'Rửa sạch ống nghiệm ngay sau thí nghiệm.',
          'Thu gom dung dịch chứa bạc đúng quy định.'
        ],
        successNote: 'Lớp bạc sáng là dấu hiệu nhận biết nhóm –CHO và đường khử.'
      })
    });
  }

  function halogenWaterOrganic(org, halogen){
    const k = org.organic.kind;
    const sym = halogen.element.sym;
    const isPhenol = k === 'phenol';
    const isAniline = org.id === 'c6h5nh2';
    const addMap = sym === 'Br'
      ? { c2h4: 'C₂H₄Br₂', c3h6: 'C₃H₆Br₂', c2h2: 'C₂H₂Br₄', c4h6: 'C₄H₆Br₄', c5h8: 'C₅H₈Br₄', c8h8: 'C₈H₈Br₂' }
      : { c2h4: 'C₂H₄Cl₂', c3h6: 'C₃H₆Cl₂', c2h2: 'C₂H₂Cl₄', c4h6: 'C₄H₆Cl₄', c5h8: 'C₅H₈Cl₄', c8h8: 'C₈H₈Cl₂' };
    const product = addMap[org.id];
    if (!product && !isPhenol && !isAniline) return null;
    const waterName = sym === 'Br' ? 'nước brom' : 'nước clo';
    const startColor = sym === 'Br' ? '#f97316' : '#d9f99d';
    const midColor = sym === 'Br' ? '#fbbf24' : '#ecfccb';
    if (product) {
      const nX = (k === 'alkyne' || k === 'diene') ? 2 : 1;
      return reaction({
        title: `${org.name} làm mất màu ${waterName}`,
        summary: `${halogen.formula} cộng vào liên kết bội, màu ${sym === 'Br' ? 'nâu cam' : 'vàng lục'} của ${waterName} nhạt dần.`,
        badge: sym === 'Br' ? 'Mất màu nước brom' : 'Mất màu nước clo',
        tone: 'sky',
        ghs: unionGhs(org, halogen, ['irritant', 'toxic']),
        equation: `${spanOf(org)} ${PLUS} ${nX > 1 ? nX + ' ' : ''}${spanOf(halogen)} ${ARROW} ${prods(product)}`,
        run: mkRun({
          name: `${org.formula} + ${halogen.formula} (${waterName})`,
          hint: `Nhỏ từng giọt ${waterName} vào chất hữu cơ và lắc nhẹ.`,
          cond: 'Điều kiện thường • phản ứng cộng',
          equationNote: `Halogen cộng vào liên kết C=C/C≡C, làm mất màu ${waterName}. Đây là phản ứng nhận biết hợp chất không no.`,
          duration: 9000,
          liquidTop: 226,
          colorKeys: [[0, startColor], [0.45, midColor], [1, '#f8fafc']],
          tempKeys: [[0, 25], [0.5, 28], [1, 27]],
          phKeys: [[0, 7], [1, 6]],
          levelKeys: [[0, 'safe'], [0.15, 'warning'], [1, 'warning']],
          bubbleColor: '#f8fafc',
          alerts: { safe: `Bắt đầu nhỏ ${waterName} vào chất hữu cơ.`, warning: `Màu ${sym === 'Br' ? 'nâu cam' : 'vàng lục'} nhạt dần — halogen phản ứng.`, danger: 'Hơi halogen độc — dừng quan sát!' },
          observations: [
            { at: 0.04, text: `Nhỏ ${waterName} vào ${org.name.toLowerCase()}.` },
            { at: 0.28, text: `Màu ${sym === 'Br' ? 'nâu cam' : 'vàng lục'} của ${waterName} nhạt dần.`, tone: 'info' },
            { at: 0.68, text: `Sản phẩm cộng ${product} hình thành.` },
            { at: 0.9, text: `Dung dịch gần như mất màu — dấu hiệu có liên kết bội.` }
          ],
          mechanism: 'Anken, ankin, ankađien (và stiren) cộng halogen vào liên kết bội. Phản ứng làm mất màu nước brom/nước clo nên được dùng nhận biết hợp chất không no.',
          tips: [
            'Nước brom/nước clo rất độc, làm trong tủ hút.',
            'Dùng dung dịch loãng, nhỏ từng giọt.',
            'Đeo kính và găng tay; tránh để hóa chất bắn vào mắt.'
          ],
          successNote: `Mất màu ${waterName} là dấu hiệu của liên kết C=C hoặc C≡C.`
        })
      });
    }
    const ring = isPhenol ? `C₆H₂${sym}₃OH` : `C₆H₂${sym}₃NH₂`;
    const hx = `3H${sym}`;
    return reaction({
      title: `${org.name} + ${waterName}: kết tủa trắng`,
      summary: `Vòng thơm hoạt hóa phản ứng mạnh với ${waterName}, tạo kết tủa trắng đặc trưng.`,
      badge: 'Kết tủa trắng',
      tone: 'amber',
      ghs: unionGhs(org, halogen, ['toxic', 'irritant']),
      equation: `${spanOf(org)} ${PLUS} 3${spanOf(halogen)} ${ARROW} ${prods(ring + '↓', hx)}`,
      run: mkRun({
        name: `${org.formula} + ${halogen.formula}`,
        hint: `Nhỏ ${waterName} vào dung dịch ${org.name.toLowerCase()} và quan sát kết tủa.`,
        cond: 'Điều kiện thường • phản ứng thế vào vòng thơm',
        equationNote: `${org.name} phản ứng với ${waterName} tạo dẫn xuất tribrom hóa (hoặc triclo hóa) kết tủa trắng.`,
        duration: 9000,
        liquidTop: 226,
        colorKeys: [[0, '#f8fafc'], [0.5, '#f1f5f9'], [1, '#e2e8f0']],
        tempKeys: [[0, 25], [0.5, 28], [1, 27]],
        phKeys: [[0, 6], [1, 2]],
        levelKeys: [[0, 'safe'], [0.12, 'warning'], [1, 'warning']],
        chunks: 'white',
        chunkFade: 0.25,
        bubbleColor: '#f8fafc',
        alerts: { safe: `Nhỏ ${waterName} vào ${org.name.toLowerCase()}.`, warning: 'Kết tủa trắng xuất hiện.', danger: 'Hơi halogen độc — dừng quan sát!' },
        observations: [
          { at: 0.04, text: `Nhỏ ${waterName} vào dung dịch ${org.name.toLowerCase()}.` },
          { at: 0.25, text: 'Dung dịch vẩn đục rồi xuất hiện kết tủa trắng.', tone: 'info' },
          { at: 0.6, text: `Kết tủa ${ring} lắng xuống.` },
          { at: 0.85, text: `Màu ${sym === 'Br' ? 'nâu cam' : 'vàng lục'} của ${waterName} nhạt dần.` }
        ],
        mechanism: 'Nhóm –OH của phenol hoặc –NH₂ của anilin hoạt hóa vòng benzen, khiến phản ứng thế với nước brom (hoặc clo) xảy ra ở cả ba vị trí 2, 4, 6, tạo kết tủa trắng. Đây là phản ứng nhận biết phenol và anilin.',
        tips: [
          `Dùng ${waterName} loãng, nhỏ từng giọt.`,
          'Phenol và anilin đều độc, tránh tiếp xúc da.',
          'Thu gom kết tủa và dung dịch đúng quy định.'
        ],
        successNote: 'Kết tủa trắng là dấu hiệu nhận biết phenol hoặc anilin.'
      })
    });
  }

  function cuoh2Organic(org, cuoh2){
    const k = org.organic.kind;
    if (k === 'protein' || k === 'peptide') {
      return reaction({
        title: 'Phản ứng biure — màu tím đặc trưng',
        summary: 'Protein/peptit tạo phức màu tím với Cu(OH)₂ trong môi trường kiềm.',
        badge: 'Phản ứng biure',
        tone: 'sky',
        ghs: unionGhs(org, cuoh2),
        equation: `${spanOf(org)} ${PLUS} Cu(OH)₂ ${ARROW} ${stateTag('phức màu tím')}`,
        run: mkRun({
          name: `${org.name} + Cu(OH)₂`,
          hint: 'Nhỏ Cu(OH)₂/kiềm vào dung dịch protein và quan sát màu.',
          cond: 'Môi trường kiềm • phản ứng biure',
          equationNote: 'Các liên kết peptit tạo phức với Cu²⁺, cho màu tím đặc trưng.',
          duration: 8000,
          liquidTop: 226,
          colorKeys: [[0, '#38bdf8'], [0.5, '#7c3aed'], [1, '#5b21b6']],
          tempKeys: [[0, 25], [0.5, 28], [1, 27]],
          phKeys: [[0, 9], [1, 10]],
          levelKeys: [[0, 'safe'], [1, 'safe']],
          bubbleColor: '#ddd6fe',
          alerts: { safe: 'Thuốc thử biure được thêm vào.', warning: 'Dung dịch chuyển màu tím.', danger: 'Nguy cơ cao — dừng quan sát!' },
          observations: [
            { at: 0.04, text: `Thêm Cu(OH)₂ trong kiềm vào ${org.name.toLowerCase()}.` },
            { at: 0.3, text: 'Dung dịch chuyển dần sang màu tím.', tone: 'info' },
            { at: 0.7, text: 'Màu tím đặc trưng của phức biure hiện rõ.' }
          ],
          mechanism: 'Liên kết peptit trong peptit/protein tạo phức với ion Cu²⁺ trong môi trường kiềm, hấp thụ ánh sáng cho màu tím đặc trưng.',
          tips: ['Dùng Cu(OH)₂ mới điều chế.', 'Môi trường phải kiềm nhẹ.', 'Rửa dụng cụ ngay sau thí nghiệm.'],
          successNote: 'Màu tím là dấu hiệu nhận biết liên kết peptit.'
        })
      });
    }
    if (k === 'alcohol' && (org.id === 'c3h8o3' || org.id === 'c2h6o2')) {
      return reaction({
        title: `${org.name} hòa tan Cu(OH)₂ tạo phức xanh lam`,
        summary: 'Các nhóm –OH kề nhau tạo phức đồng(II) tan, dung dịch chuyển xanh lam thẫm.',
        badge: 'Phức xanh lam',
        tone: 'sky',
        ghs: unionGhs(org, cuoh2, ['irritant']),
        equation: `${spanOf(org)} ${PLUS} Cu(OH)₂ ${ARROW} ${prods('phức đồng(II) xanh lam', '2H₂O')}`,
        run: mkRun({
          name: `${org.formula} + Cu(OH)₂`,
          hint: 'Thêm Cu(OH)₂ mới điều chế vào ancol đa chức và lắc nhẹ.',
          cond: 'Điều kiện thường • ancol đa chức',
          equationNote: 'Ancol có hai nhóm –OH liền kề trở lên tạo phức tan với Cu(OH)₂, cho màu xanh lam thẫm đặc trưng.',
          duration: 8000,
          liquidTop: 226,
          colorKeys: [[0, '#38bdf8'], [0.5, '#2563eb'], [1, '#1d4ed8']],
          tempKeys: [[0, 25], [0.5, 27], [1, 26]],
          phKeys: [[0, 7], [1, 8]],
          levelKeys: [[0, 'safe'], [1, 'safe']],
          chunks: 'white',
          chunkFade: 0.5,
          bubbleColor: '#bfdbfe',
          alerts: { safe: 'Cu(OH)₂ tiếp xúc với ancol đa chức.', warning: 'Kết tủa tan, dung dịch xanh lam thẫm.', danger: 'Nguy cơ cao — dừng quan sát!' },
          observations: [
            { at: 0.04, text: `Thêm Cu(OH)₂ vào ${org.name.toLowerCase()}.` },
            { at: 0.3, text: 'Kết tủa xanh lam bắt đầu tan.', tone: 'info' },
            { at: 0.7, text: 'Dung dịch trong và có màu xanh lam thẫm của phức đồng.' }
          ],
          mechanism: 'Ancol đa chức có các nhóm –OH kề nhau tạo phức vòng với ion Cu²⁺, làm kết tủa Cu(OH)₂ tan thành dung dịch xanh lam thẫm. Đây là phản ứng nhận biết glixerol, etylen glicol.',
          tips: ['Dùng Cu(OH)₂ mới điều chế.', 'Lắc nhẹ, không đun nóng.', 'Rửa dụng cụ ngay sau thí nghiệm.'],
          successNote: 'Kết tủa tan cho dung dịch xanh lam là dấu hiệu ancol đa chức có –OH kề nhau.'
        })
      });
    }
    const reducing = k === 'aldehyde' || k === 'glucose' || k === 'fructose' || k === 'maltose';
    if (!reducing) {
      return inertReaction(org, cuoh2, { title: 'Không có phản ứng với Cu(OH)₂', summary: `${org.name} không khử Cu(OH)₂ trong điều kiện này.`, badge: 'Không phản ứng', reason: 'Phản ứng với Cu(OH)₂/NaOH nóng đặc trưng cho anđehit và đường khử.' });
    }
    const carboxylate = org.id === 'hcho' ? 'HCOONa' : org.id === 'ch3cho' ? 'CH₃COONa' : 'C₆H₁₁O₇Na';
    return reaction({
      title: 'Kết tủa đỏ gạch Cu₂O',
      summary: 'Đun nóng với Cu(OH)₂ trong kiềm, xuất hiện kết tủa đỏ gạch.',
      badge: 'Kết tủa đỏ gạch',
      tone: 'amber',
      ghs: unionGhs(org, cuoh2, ['irritant']),
      equation: `${spanOf(org)} ${PLUS} 2Cu(OH)₂ ${PLUS} NaOH ${ARROW} ${prods(carboxylate, 'Cu₂O↓', '3H₂O')}`,
      run: mkRun({
        name: `${org.formula} + Cu(OH)₂/NaOH`,
        hint: 'Đun nóng nhẹ hỗn hợp và quan sát kết tủa đỏ gạch.',
        cond: 'Đun nóng • môi trường kiềm',
        equationNote: 'Nhóm –CHO bị oxi hóa, Cu(OH)₂ bị khử thành Cu₂O kết tủa đỏ gạch.',
        duration: 10000,
        liquidTop: 226,
        colorKeys: [[0, '#38bdf8'], [0.4, '#f97316'], [1, '#b45309']],
        tempKeys: [[0, 25], [0.3, 55], [0.7, 75], [1, 50]],
        phKeys: [[0, 11], [1, 10]],
        levelKeys: [[0, 'safe'], [0.1, 'warning'], [1, 'safe']],
        chunks: 'dark',
        chunkFade: 0.3,
        steam: 0.15,
        bubbleColor: '#fed7aa',
        alerts: { safe: 'Hỗn hợp được đun nóng nhẹ.', warning: 'Kết tủa đỏ gạch xuất hiện.', danger: 'Nguy cơ cao — dừng quan sát!' },
        observations: [
          { at: 0.04, text: `Thêm Cu(OH)₂/NaOH vào ${org.name.toLowerCase()}.` },
          { at: 0.3, text: 'Hỗn hợp được đun nhẹ.', tone: 'info' },
          { at: 0.6, text: 'Kết tủa đỏ gạch Cu₂O bắt đầu xuất hiện.' },
          { at: 0.86, text: 'Kết tủa đỏ gạch lắng xuống đáy.' }
        ],
        mechanism: 'Anđehit/đường khử bị oxi hóa thành muối cacboxylat; Cu(OH)₂ bị khử thành Cu₂O kết tủa đỏ gạch. Đây là phản ứng nhận biết nhóm –CHO.',
        tips: [
          'Dùng Cu(OH)₂ mới điều chế, môi trường kiềm.',
          'Đun nhẹ, không đun sôi mạnh.',
          'Thu gom kết tủa đúng quy định.'
        ],
        successNote: 'Kết tủa đỏ gạch Cu₂O là dấu hiệu nhận biết anđehit/glucozơ.'
      })
    });
  }

  function amphoBaseDissolve(ampho, base){
    if (!ampho.base || !ampho.base.ampho || !base.base) return null;
    const amphoCharge = Math.abs(ampho.base.amphoCharge || 1);
    const baseCharge = Math.abs(base.base.charge || 1);
    const salt = ionFormula(base.base.cation, base.base.charge, ampho.base.amphoAnion, ampho.base.amphoCharge);
    const amphoCoef = baseCharge;
    const baseCoef = amphoCharge;
    const waterCoef = 2 * baseCharge;
    return reaction({
      title: `${ampho.name} tan trong kiềm mạnh`,
      summary: 'Hiđroxit lưỡng tính tan dần trong kiềm mạnh, dung dịch trở nên trong.',
      badge: 'Tan trong kiềm',
      tone: 'sky',
      ghs: unionGhs(ampho, base, ['corrosion']),
      equation: `${amphoCoef > 1 ? amphoCoef + ' ' : ''}${spanOf(ampho)} ${PLUS} ${baseCoef > 1 ? baseCoef + ' ' : ''}${spanOf(base)} ${ARROW} ${prods(salt, `${waterCoef > 1 ? waterCoef : ''}H₂O`)}`,
      run: mkRun({
        name: `${ampho.formula} + ${base.formula}`,
        hint: 'Cho hiđroxit lưỡng tính vào kiềm mạnh dư và quan sát kết tủa tan.',
        cond: 'Kiềm mạnh dư • hiđroxit lưỡng tính',
        equationNote: 'Hiđroxit lưỡng tính tan trong kiềm mạnh tạo muối (aluminat, zincat…) và nước. Kết tủa tan dần cho dung dịch trong.',
        duration: 9000,
        liquidTop: 228,
        colorKeys: [[0, base.color], [0.5, mixColor(base.color, '#e2e8f0', 0.4)], [1, '#e2e8f0']],
        tempKeys: [[0, 25], [0.5, 29], [1, 27]],
        phKeys: [[0, base.ph], [0.5, base.ph - 0.6], [1, base.ph - 1.2]],
        levelKeys: [[0, 'safe'], [1, 'safe']],
        chunks: 'white',
        chunkFade: 0.85,
        bubbleColor: '#f8fafc',
        alerts: { safe: 'Kết tủa bắt đầu tiếp xúc với kiềm dư.', warning: 'Kết tủa tan dần, dung dịch trong hơn.', danger: 'Kiềm ăn da — dừng quan sát!' },
        observations: [
          { at: 0.04, text: `Cho ${ampho.formula} vào ${base.formula} dư.` },
          { at: 0.3, text: 'Kết tủa trắng bắt đầu tan.', tone: 'info' },
          { at: 0.65, text: 'Kết tủa tan dần, dung dịch trở nên trong.' },
          { at: 0.88, text: `Muối ${salt} tan hình thành.` }
        ],
        mechanism: 'Hiđroxit lưỡng tính vừa phản ứng với acid, vừa phản ứng với kiềm mạnh. Trong kiềm dư, nó tan tạo muối của anion lưỡng tính như AlO₂⁻, ZnO₂²⁻.',
        tips: ['Dùng kiềm mạnh, không dùng NH₃.', 'Cho kết tủa vào kiềm dư để quan sát rõ sự tan.', 'Kiềm ăn da — đeo kính và găng tay.'],
        successNote: 'Kết tủa tan trong kiềm dư là dấu hiệu của hiđroxit lưỡng tính.'
      })
    });
  }

  function phenolBaseRun(phenol, base){
    if (!base.base) return null;
    if (base.id === 'nh3' || base.family === 'amine' || !(base.family === 'base-soluble')) {
      return inertReaction(phenol, base, {
        title: 'Phenol không đủ acid để phản ứng',
        summary: 'Phenol có tính acid rất yếu, không phản ứng rõ với bazơ yếu như NH₃/amin.',
        badge: 'Không phản ứng',
        reason: 'Phenol chỉ phản ứng với kiềm mạnh như NaOH, KOH; không phản ứng với NH₃ hoặc amin.'
      });
    }
    const salt = ionFormula(base.base.cation, base.base.charge, 'C6H5O', 1);
    return reaction({
      title: 'Phenol tan trong kiềm mạnh',
      summary: 'Phenol ít tan trong nước nhưng tan tốt trong kiềm mạnh tạo muối phenolat.',
      badge: 'Tạo muối phenolat',
      tone: 'sky',
      ghs: unionGhs(phenol, base, ['corrosion']),
      equation: `${spanOf(phenol)} ${PLUS} ${spanOf(base)} ${ARROW} ${prods(salt, 'H₂O')}`,
      run: mkRun({
        name: `${phenol.formula} + ${base.formula}`,
        hint: 'Cho phenol vào kiềm mạnh và lắc — chất rắn tan dần.',
        cond: 'Kiềm mạnh • phenol có tính acid yếu',
        equationNote: 'Phenol có tính acid yếu hơn acid cacbonic nhưng đủ để phản ứng với kiềm mạnh, tạo muối phenolat tan.',
        duration: 8000,
        liquidTop: 226,
        colorKeys: [[0, '#f8fafc'], [0.5, '#f1f5f9'], [1, '#e2e8f0']],
        tempKeys: [[0, 25], [0.5, 28], [1, 27]],
        phKeys: [[0, 5.5], [0.5, 9], [1, 12]],
        levelKeys: [[0, 'safe'], [1, 'safe']],
        chunks: 'white',
        chunkFade: 0.8,
        bubbleColor: '#f8fafc',
        alerts: { safe: 'Phenol bắt đầu tan trong kiềm.', warning: 'Phenol độc, tránh tiếp xúc da.', danger: 'Nguy cơ cao — dừng quan sát!' },
        observations: [
          { at: 0.04, text: `Cho phenol vào ${base.formula}.` },
          { at: 0.3, text: 'Phenol ít tan bắt đầu tan dần.', tone: 'info' },
          { at: 0.65, text: 'Dung dịch trong hơn, muối phenolat hình thành.' }
        ],
        mechanism: 'Phenol có tính acid yếu, phản ứng với kiềm mạnh tạo muối phenolat tan trong nước. Phenol không phản ứng với NH₃/amin.',
        tips: ['Phenol độc, gây bỏng da — đeo găng tay.', 'Kiềm mạnh ăn da.', 'Thu gom dung dịch đúng quy định.'],
        successNote: 'Phenol tan trong kiềm mạnh nhưng không tan trong bazơ yếu — dùng phân biệt phenol.'
      })
    });
  }

  function saponifyRun(lipid, base){
    if (!base.base) return null;
    if (!(base.family === 'base-soluble') || base.id === 'nh3' || base.family === 'amine') return null;
    const bc = Math.abs(base.base.charge || 1);
    const soap = ionFormula(base.base.cation, base.base.charge, lipid.id === 'triolein' ? 'C17H33COO' : 'C17H35COO', 1);
    return reaction({
      title: 'Xà phòng hóa chất béo',
      summary: 'Chất béo bị thủy phân trong kiềm, tạo glixerol và muối của axit béo (xà phòng).',
      badge: 'Xà phòng hóa',
      tone: 'amber',
      ghs: unionGhs(lipid, base, ['corrosion']),
      equation: `${bc > 1 ? bc + ' ' : ''}${spanOf(lipid)} ${PLUS} 3 ${spanOf(base)} ${ARROW} ${prods(`${bc > 1 ? bc : ''}C₃H₅(OH)₃`, `3${soap}`)}`,
      run: mkRun({
        name: `${lipid.formula} + ${base.formula}`,
        hint: 'Đun nóng chất béo với kiềm và quan sát hỗn hợp sánh dần.',
        cond: 'Đun nóng • kiềm mạnh',
        equationNote: 'Liên kết este trong chất béo bị thủy phân bởi kiềm, tạo glixerol và muối axit béo tan (xà phòng).',
        duration: 11000,
        liquidTop: 224,
        colorKeys: [[0, '#fef3c7'], [0.5, '#fde68a'], [1, '#fcd34d']],
        tempKeys: [[0, 25], [0.3, 60], [0.7, 90], [1, 70]],
        phKeys: [[0, base.ph], [1, 10]],
        levelKeys: [[0, 'safe'], [0.15, 'warning'], [1, 'warning']],
        steam: 0.4,
        bubbles: 0.3,
        bubbleColor: '#f8fafc',
        alerts: { safe: 'Chất béo và kiềm bắt đầu hòa vào nhau.', warning: 'Hỗn hợp sánh lại do xà phòng tạo thành.', danger: 'Hỗn hợp kiềm nóng — dừng quan sát!' },
        observations: [
          { at: 0.04, text: `Đun ${lipid.name.toLowerCase()} với ${base.formula}.` },
          { at: 0.3, text: 'Hỗn hợp nóng lên, dần sánh lại.', tone: 'warn' },
          { at: 0.6, text: 'Xà phòng và glixerol hình thành.' },
          { at: 0.85, text: 'Hỗn hợp sánh đặc, có thể tách xà phòng.' }
        ],
        mechanism: 'Chất béo là este của glixerol với axit béo. Kiềm thủy phân liên kết este, tạo glixerol và muối axit béo — phản ứng xà phòng hóa.',
        tips: ['Kiềm nóng ăn da — đeo kính, găng tay.', 'Đun nhẹ, khuấy đều.', 'Thu gom sản phẩm đúng quy định.'],
        successNote: 'Xà phòng là muối natri/kali của axit béo.'
      })
    });
  }

  function esterHydrolysisRun(ester, base){
    if (!base.base || !(base.family === 'base-soluble') || base.id === 'nh3') return null;
    const salt = ionFormula(base.base.cation, base.base.charge, 'CH3COO', 1);
    const alcohol = ester.id === 'ch3cooc5h11' ? 'C₅H₁₁OH' : 'C₂H₅OH';
    return reaction({
      title: 'Thủy phân este trong kiềm',
      summary: 'Este bị xà phòng hóa tạo muối cacboxylat và ancol.',
      badge: 'Xà phòng hóa este',
      tone: 'sky',
      ghs: unionGhs(ester, base, ['corrosion']),
      equation: `${spanOf(ester)} ${PLUS} ${spanOf(base)} ${ARROW} ${prods(salt, alcohol)}`,
      run: mkRun({
        name: `${ester.formula} + ${base.formula}`,
        hint: 'Đun nóng este với kiềm và quan sát mùi thơm giảm dần.',
        cond: 'Đun nóng • kiềm mạnh',
        equationNote: 'Este bị thủy phân trong kiềm tạo muối cacboxylat và ancol. Phản ứng một chiều, thường dùng để xà phòng hóa.',
        duration: 10000,
        liquidTop: 224,
        colorKeys: [[0, ester.color], [1, '#f1f5f9']],
        tempKeys: [[0, 25], [0.4, 60], [1, 50]],
        phKeys: [[0, base.ph], [1, base.ph - 2]],
        levelKeys: [[0, 'safe'], [0.15, 'warning'], [1, 'warning']],
        steam: 0.2,
        bubbleColor: '#f8fafc',
        alerts: { safe: 'Este và kiềm bắt đầu phản ứng.', warning: 'Hỗn hợp nóng lên, mùi este giảm.', danger: 'Nguy cơ cao — dừng quan sát!' },
        observations: [
          { at: 0.04, text: `Đun ${ester.name.toLowerCase()} với ${base.formula}.` },
          { at: 0.3, text: 'Mùi thơm của este giảm dần.', tone: 'info' },
          { at: 0.7, text: 'Muối cacboxylat và ancol hình thành.' }
        ],
        mechanism: 'Kiềm thủy phân liên kết este tạo muối cacboxylat và ancol. Khác với thủy phân acid, phản ứng trong kiềm xảy ra một chiều.',
        tips: ['Đun nhẹ, khuấy đều.', 'Kiềm ăn da — bảo hộ đầy đủ.', 'Thu gom sản phẩm đúng quy định.'],
        successNote: 'Phản ứng xà phòng hóa este là phản ứng một chiều.'
      })
    });
  }

  function esterificationRun(acid, alcohol){
    if (!acid.acid || !acid.acid.organic || !alcohol.organic) return null;
    const hasHeat = state.temperature === 'heated';
    const hasCatalyst = state.catalyst === 'h2so4d';
    if (!hasHeat || !hasCatalyst){
      const hint = !hasHeat && !hasCatalyst
        ? 'Phản ứng este hóa cần H₂SO₄ đặc làm xúc tác và đun nóng — chọn H₂SO₄ đặc rồi bật Đun nóng (t°).'
        : !hasCatalyst
          ? 'Đã đun nóng — hãy chọn xúc tác H₂SO₄ đặc để tăng tốc phản ứng este hóa.'
          : 'Đã có H₂SO₄ đặc — hãy bật Đun nóng (t°) để phản ứng diễn ra rõ rệt.';
      return conditionBlocked(acid, alcohol, {
        title: 'Este hóa cần đủ điều kiện',
        summary: 'Acid cacboxylic và ancol chưa tạo este nhanh khi thiếu xúc tác hoặc nhiệt.',
        badge: !hasCatalyst ? 'Cần xúc tác' : 'Cần đun nóng',
        conditionHint: hint,
        cond: hasHeat ? 'Đun nóng (t°) • chưa có xúc tác' : hasCatalyst ? 'H₂SO₄ đặc • chưa đun nóng' : 'Điều kiện thường • chưa đủ xúc tác và nhiệt',
        reason: 'Phản ứng este hóa thuận nghịch diễn ra chậm ở điều kiện thường; cần H₂SO₄ đặc làm xúc tác và đun nóng.'
      });
    }
    const map = {
      'ch3cooh|c2h5oh': 'CH₃COOC₂H₅',
      'hcooh|c2h5oh': 'HCOOC₂H₅',
      'ch3cooh|ch3oh': 'CH₃COOCH₃',
      'ch3cooh|c3h7oh': 'CH₃COOC₃H₇',
      'c6h5cooh|c2h5oh': 'C₆H₅COOC₂H₅',
      'c17h35cooh|c2h5oh': 'C₁₇H₃₅COOC₂H₅'
    };
    const ester = map[`${acid.id}|${alcohol.id}`] || 'RCOOR′';
    return reaction({
      title: 'Phản ứng este hóa',
      summary: 'Acid cacboxylic và ancol tạo este có mùi thơm, phản ứng thuận nghịch.',
      badge: 'Este hóa',
      tone: 'sky',
      ghs: unionGhs(acid, alcohol, CHEM.h2so4d.ghs),
      equation: `${spanOf(acid)} ${PLUS} ${spanOf(alcohol)} <span class="arrow">⇌</span>${stateTag('xt: H₂SO₄ đặc, t°')} ${prods(ester, 'H₂O')}`,
      run: mkRun({
        name: `${acid.formula} + ${alcohol.formula}`,
        hint: 'Nhỏ H₂SO₄ đặc rồi đun nóng nhẹ và quan sát mùi thơm.',
        cond: 'H₂SO₄ đặc • đun nóng • thuận nghịch',
        equationNote: 'Acid cacboxylic + ancol ⇌ este + nước, xúc tác H₂SO₄ đặc. Phản ứng thuận nghịch, cần tách nước để tăng hiệu suất.',
        duration: 10000,
        liquidTop: 224,
        colorKeys: [[0, '#f0f9ff'], [0.5, '#fef9c3'], [1, '#fef3c7']],
        tempKeys: [[0, 25], [0.3, 55], [0.7, 70], [1, 55]],
        phKeys: [[0, acid.ph], [0.5, 3], [1, 4]],
        levelKeys: [[0, 'safe'], [0.12, 'warning'], [1, 'warning']],
        steam: 0.25,
        catalystDrop: true,
        catalystLabel: 'H₂SO₄ đặc',
        catalystColor: '#fde68a',
        bubbleColor: '#f8fafc',
        alerts: { safe: 'Hỗn hợp được đun nóng có xúc tác.', warning: 'Este tạo thành có mùi thơm.', danger: 'H₂SO₄ đặc và hơi nóng — dừng quan sát!' },
        observations: [
          { at: 0.04, text: `Nhỏ H₂SO₄ đặc vào ${acid.name.toLowerCase()} và ${alcohol.name.toLowerCase()}.` },
          { at: 0.3, text: 'Hỗn hợp nóng lên, mùi thơm xuất hiện.', tone: 'info' },
          { at: 0.65, text: 'Este hình thành, tách khỏi hỗn hợp.' },
          { at: 0.86, text: 'Phản ứng thuận nghịch — hiệu suất chưa 100%.' }
        ],
        mechanism: 'Nhóm –OH của acid cacboxylic kết hợp với H của ancol tạo nước; phần còn lại tạo este. Xúc tác H₂SO₄ đặc và đun nóng giúp phản ứng thuận lợi.',
        tips: [
          'Rót H₂SO₄ đặc từ từ, không đổ nước vào acid đặc.',
          'Đun nhẹ, dùng sinh hàn nếu có.',
          'Este dễ bay hơi và cháy — tránh nguồn lửa.'
        ],
        successNote: 'Mùi thơm đặc trưng là dấu hiệu este tạo thành.'
      })
    });
  }

  function aminoAcidSaltRun(aa, partner, mode){
    if (mode === 'acid' || (mode === 'both' && partner.group === 'acid')) {
      if (!partner.acid || !aa.base) return null;
      const salt = ionFormula(aa.base.cation, aa.base.charge, partner.acid.anion, partner.acid.charge);
      return reaction({
        title: 'Amino axit phản ứng với acid',
        summary: 'Nhóm –NH₂ của amino axit nhận proton, tạo muối amoni.',
        badge: 'Tính bazơ của amino axit',
        tone: 'sky',
        ghs: unionGhs(aa, partner),
        equation: `${spanOf(aa)} ${PLUS} ${spanOf(partner)} ${ARROW} ${prods(salt)}`,
        run: mkRun({
          name: `${aa.formula} + ${partner.formula}`,
          hint: 'Nhỏ acid vào dung dịch amino axit và kiểm tra pH.',
          cond: 'Điều kiện thường • amino axit thể hiện tính bazơ',
          equationNote: 'Nhóm –NH₂ nhận H⁺ từ acid, tạo muối amoni. Amino axit có tính lưỡng tính: phản ứng được với cả acid và bazơ.',
          duration: 8000,
          liquidTop: 224,
          colorKeys: [[0, aa.color], [1, '#f0f9ff']],
          tempKeys: [[0, 25], [0.5, 30], [1, 28]],
          phKeys: [[0, 6], [1, 2]],
          levelKeys: [[0, 'safe'], [1, 'safe']],
          bubbleColor: '#f8fafc',
          alerts: { safe: 'Acid được thêm vào amino axit.', warning: 'pH giảm, muối amoni hình thành.', danger: 'Nguy cơ cao — dừng quan sát!' },
          observations: [
            { at: 0.04, text: `Nhỏ ${partner.formula} vào ${aa.name.toLowerCase()}.` },
            { at: 0.3, text: 'pH giảm dần.', tone: 'info' },
            { at: 0.7, text: 'Muối amoni của amino axit hình thành.' }
          ],
          mechanism: 'Amino axit vừa có nhóm –NH₂ (tính bazơ) vừa có nhóm –COOH (tính acid). Với acid mạnh, nhóm –NH₂ bị proton hóa tạo muối.',
          tips: ['Đeo kính bảo hộ khi dùng acid.', 'So sánh pH trước và sau phản ứng.'],
          successNote: 'Amino axit thể hiện tính bazơ khi gặp acid.'
        })
      });
    }
    if (mode === 'base' || (mode === 'both' && partner.group === 'base')) {
      if (!partner.base || !aa.acid) return null;
      const salt = ionFormula(partner.base.cation, partner.base.charge, aa.acid.anion, aa.acid.charge);
      return reaction({
        title: 'Amino axit phản ứng với bazơ',
        summary: 'Nhóm –COOH của amino axit bị trung hòa, tạo muối và nước.',
        badge: 'Tính acid của amino axit',
        tone: 'sky',
        ghs: unionGhs(aa, partner, ['corrosion']),
        equation: `${spanOf(aa)} ${PLUS} ${spanOf(partner)} ${ARROW} ${prods(salt, 'H₂O')}`,
        run: mkRun({
          name: `${aa.formula} + ${partner.formula}`,
          hint: 'Nhỏ kiềm vào dung dịch amino axit và kiểm tra pH.',
          cond: 'Điều kiện thường • amino axit thể hiện tính acid',
          equationNote: 'Nhóm –COOH nhường H⁺ cho OH⁻, tạo muối và nước. Amino axit có tính lưỡng tính.',
          duration: 8000,
          liquidTop: 224,
          colorKeys: [[0, aa.color], [1, '#f1f5f9']],
          tempKeys: [[0, 25], [0.5, 29], [1, 28]],
          phKeys: [[0, 6], [1, 10]],
          levelKeys: [[0, 'safe'], [1, 'safe']],
          bubbleColor: '#f8fafc',
          alerts: { safe: 'Kiềm được thêm vào amino axit.', warning: 'pH tăng, muối hình thành.', danger: 'Kiềm ăn da — dừng quan sát!' },
          observations: [
            { at: 0.04, text: `Nhỏ ${partner.formula} vào ${aa.name.toLowerCase()}.` },
            { at: 0.3, text: 'pH tăng dần.', tone: 'info' },
            { at: 0.7, text: 'Muối của amino axit hình thành.' }
          ],
          mechanism: 'Nhóm –COOH của amino axit nhường proton cho OH⁻ tạo muối và nước. Cùng một phân tử có thể phản ứng với cả acid lẫn bazơ.',
          tips: ['Kiềm ăn da — đeo găng tay.', 'So sánh pH trước và sau phản ứng.'],
          successNote: 'Amino axit thể hiện tính acid khi gặp bazơ.'
        })
      });
    }
    return null;
  }

  function waterOrganicRun(org){
    const k = org.organic && org.organic.kind;
    const soluble = ['alcohol', 'glucose', 'fructose', 'maltose', 'aminoacid', 'amine'].includes(k);
    const hydrocarbon = ['alkane', 'alkene', 'alkyne', 'diene', 'arene'].includes(k);
    if (soluble) {
      return reaction({
        title: `${org.name} tan trong nước`,
        summary: 'Chất tan vào nước tạo dung dịch đồng nhất — chủ yếu là quá trình vật lí.',
        badge: 'Hòa tan',
        tone: 'sky',
        ghs: unionGhs(org, CHEM.h2o || org),
        equation: `${spanOf(org)} ${PLUS} ${spanOf(CHEM.h2o)} ${ARROW} ${stateTag('dung dịch')}`,
        run: mkRun({
          name: `${org.formula} + H₂O`,
          hint: 'Khuấy chất vào nước và quan sát.',
          cond: 'Điều kiện thường • hòa tan',
          equationNote: 'Các nhóm –OH, –NH₂ hoặc nhiều nhóm ưa nước tạo liên kết hiđro với nước, giúp chất tan tốt. Đây chủ yếu là quá trình vật lí.',
          duration: 7000,
          liquidTop: 224,
          colorKeys: [[0, mixColor(org.color, '#bae6fd', 0.3)], [1, mixColor(org.color, '#bae6fd', 0.55)]],
          tempKeys: [[0, 25], [0.5, 27], [1, 26]],
          phKeys: [[0, org.ph], [1, org.ph]],
          levelKeys: [[0, 'safe'], [1, 'safe']],
          bubbleColor: '#e0f2fe',
          alerts: { safe: 'Chất bắt đầu tan trong nước.', warning: 'Dung dịch đồng nhất.', danger: 'Nguy cơ cao — dừng quan sát!' },
          observations: [
            { at: 0.04, text: `Khuấy ${org.name.toLowerCase()} trong nước.` },
            { at: 0.35, text: 'Chất tan dần, dung dịch trong.' },
            { at: 0.75, text: 'Dung dịch đồng nhất — không có phản ứng hóa học.' }
          ],
          mechanism: 'Các phân tử nước tạo liên kết hiđro với nhóm –OH/–NH₂ của chất, kéo chất vào dung dịch. Quá trình này chủ yếu là vật lí.',
          tips: ['Không nhầm hòa tan với phản ứng hóa học.', 'Một số ancol/amin độc — không uống, tránh hít hơi.'],
          successNote: 'Hòa tan tạo dung dịch đồng nhất nhưng không sinh chất mới.'
        })
      });
    }
    if (hydrocarbon) {
      return inertReaction(org, CHEM.h2o, {
        title: `${org.name} không tan trong nước`,
        summary: 'Hiđrocacbon không phân cực nên không tan trong nước, tách thành lớp riêng.',
        badge: 'Không tan',
        reason: `${org.name} là phân tử không phân cực, không tạo liên kết hiđro với nước nên không tan và tách lớp.`,
        equation: `${spanOf(org)} + ${spanOf(CHEM.h2o)} ${ARROW} ${stateTag('tách lớp')}`,
        hint: 'Cho chất vào nước và quan sát hiện tượng tách lớp.'
      });
    }
    if (k === 'cellulose' || k === 'polymer-plastic' || k === 'polymer-rubber' || k === 'polymer-fiber' || k === 'protein') {
      return inertReaction(org, CHEM.h2o, {
        title: `${org.name} không tan trong nước lạnh`,
        summary: 'Polime/protein không tan hoặc chỉ trương nở trong nước.',
        badge: 'Không tan',
        reason: `${org.name} có khối lượng phân tử lớn, không tan trong nước lạnh; protein có thể trương nở hoặc tạo keo.`,
        equation: `${spanOf(org)} + ${spanOf(CHEM.h2o)} ${ARROW} ${stateTag('không tan')}`,
        hint: 'Khuấy chất trong nước và quan sát.'
      });
    }
    return null;
  }


  function resolveGuardPair(a, b){
    if (a.id === b.id){
      return inertReaction(a, b, {
        title: 'Cùng một chất',
        summary: 'Không có phản ứng khi trộn một chất với chính nó.',
        badge: 'Không phản ứng',
        reason: 'Hai ô chọn đang là cùng một chất — hãy chọn hai chất khác nhau.'
      });
    }
    if (a.hazard || b.hazard) return hazardSimulation(a, b);
    const elemA = a.element, elemB = b.element;
    if ((elemA && elemA.synthetic) || (elemB && elemB.synthetic)) {
      return inertReaction(a, b, {
        title: 'Quan sát an toàn nguyên tố phóng xạ / tổng hợp',
        summary: 'Lượt quan sát vẫn chạy, nhưng ứng dụng không dựng phản ứng hóa học cho nguyên tố phóng xạ hoặc siêu nặng.',
        badge: 'Quan sát an toàn',
        noChange: true,
        reference: true,
        conditionHint: 'Không thử tạo phản ứng thực tế. Hãy chọn cặp chất phổ biến để xem mô phỏng có phương trình và điều kiện rõ ràng.',
        reason: 'Các nguyên tố phóng xạ/tổng hợp cần thiết bị đặc biệt và không phù hợp thực hành phổ thông. Ứng dụng chỉ giữ lượt quan sát an toàn.',
        equation: `${spanOf(a)} ${PLUS} ${spanOf(b)} ${ARROW} ${stateTag('quan sát an toàn')}`,
        observations: [
          { at: 0.04, text: `Mở lượt quan sát an toàn cho ${a.formula} và ${b.formula}.` },
          { at: 0.4, text: 'Không dựng hiện tượng phản ứng cho nguyên tố phóng xạ/tổng hợp.', tone: 'warn' },
          { at: 0.8, text: 'Hãy chọn cặp chất THPT để xem phương trình, điều kiện và sơ cứu chi tiết.' }
        ]
      });
    }
    if ((elemA && elemA.noble) || (elemB && elemB.noble)) {
      const noble = elemA && elemA.noble ? a : b;
      const partner = noble === a ? b : a;
      return inertReaction(a, b, {
        title: `${noble.name} rất trơ`,
        summary: 'Khí hiếm có lớp electron bền vững, gần như không phản ứng ở điều kiện thường.',
        badge: 'Không phản ứng',
        reason: `${noble.name} là khí hiếm, cấu hình electron bền nên hầu như không tham gia phản ứng hóa học thông thường với ${partner.name.toLowerCase()}.`,
        observations: [
          { at: 0.05, text: `Cho ${noble.formula} tiếp xúc với ${partner.formula}.` },
          { at: 0.4, text: 'Không có bọt khí, kết tủa hay đổi màu.' },
          { at: 0.8, text: 'Khí hiếm vẫn trơ — không có phản ứng hóa học.' }
        ]
      });
    }
    const rawElem = (elemA && !elemA.model) ? a : (elemB && !elemB.model) ? b : null;
    if (rawElem) return noData(a, b);
    return null;
  }

  function resolveCatalogPair(a, b){
    if (a.id === 'h2so4d' && b.id === 'h2o') return waterIntoAcid(a, b);
    if (a.id === 'h2o' && b.id === 'h2so4d') return acidIntoWater(a, b);
    if (pairIs(a, b, 'h2o', 'cao')) return quicklimeWater(a, b);
    if (pairIs(a, b, 'h2so4d', 'sugar')) return carbonSugar(a, b);
    if (pairIs(a, b, 'h2so4d', 'starch')) return carbonStarch(a, b);
    if (pairIs(a, b, 'h2so4d', 'mg')) return concAcidMetal(a, b, 'mg');
    if (pairIs(a, b, 'h2so4d', 'zn')) return concAcidMetal(a, b, 'zn');
    if (pairIs(a, b, 'h2so4d', 'fe')) return state.temperature === 'heated' ? hotConcSulfuricMetal(a, b, 'fe') : passivatedIron(a, b);
    if (pairIs(a, b, 'h2so4d', 'al')) return state.temperature === 'heated' ? hotConcSulfuricMetal(a, b, 'al') : passivatedAluminium(a, b);
    if (pairIs(a, b, 'h2so4d', 'cu')) return state.temperature === 'heated' ? hotConcSulfuricMetal(a, b, 'cu') : copperColdAcid(a, b);
    if (pairIs(a, b, 'i2', 'starch')) return iodineStarch(a, b);
    if (pairIs(a, b, 'i2', 'ki')) return iodineIodide(a, b);
    if (pairIs(a, b, 'i2', 'na2s2o3')) return iodineThiosulfate(a, b);
    if (pairIs(a, b, 'hcl', 'kmno4')) return kmno4Chlorine(a, b);
    if (pairIs(a, b, 'hcl', 'naclo')) return chlorineRelease(a, b, 'hcl');
    if (pairIs(a, b, 'h2so4d', 'naclo')) return chlorineRelease(a, b, 'h2so4d');
    if (pairIs(a, b, 'ch3cooh', 'naclo')) return chlorineRelease(a, b, 'ch3cooh');
    if (pairIs(a, b, 'nh3', 'naclo')) return chloramine(a, b);
    if (pairIs(a, b, 'h2o2', 'mno2')) return peroxideDecomp(a, b, 'mno2');
    if (pairIs(a, b, 'h2o2', 'fecl3')) return peroxideDecomp(a, b, 'fecl3');
    if (pairIs(a, b, 'h2o2', 'cuo')) return peroxideDecomp(a, b, 'cuo');
    if (pairIs(a, b, 'h2o2', 'h2o')) return peroxideWater(a, b);
    if (pairIs(a, b, 'h2o2', 'kmno4')) return peroxideDecomp(a, b, 'kmno4');
    if (pairIs(a, b, 'h2o2', 'naclo')) return peroxideDecomp(a, b, 'naclo');
    if (pairIs(a, b, 'nh3', 'hcl')) return ammoniumSmoke(a, b);
    if (pairIs(a, b, 'nh3', 'cuso4')) return copperAmmonia(a, b);
    if (pairIs(a, b, 'cuoh2', 'nh3')) return cuoh2Ammonia();
    if (pairIs(a, b, 'naoh', 'zn')) return zincBase(a, b);
    if (pairIs(a, b, 'coox', 'o')) return coOxygen(a, b);
    if (pairIs(a, b, 'noox', 'o')) return noOxygen(a, b);
    if (pairIs(a, b, 'hfa', 'sio2')) return hfEtchGlass(a, b);
    if (pairIs(a, b, 'mno2', 'hcl')) return mno2Chlorine(a, b);
    if (pairIs(a, b, 'caocl2', 'hcl')) return bleachingPowderChlorine(a, b);

    if (pairIs(a, b, 'hcl', 'agno3')) return silverChloride(a, b);
    if (pairIs(a, b, 'agno3', 'nacl')) return silverChloride(a, b);
    if (pairIs(a, b, 'agno3', 'bacl2')) return silverChloride(a, b);
    if (pairIs(a, b, 'agno3', 'nh4cl')) return silverChloride(a, b);
    if (pairIs(a, b, 'agno3', 'cucl2')) return silverChloride(a, b);
    if (pairIs(a, b, 'agno3', 'fecl3')) return silverChloride(a, b);
    if (pairIs(a, b, 'agno3', 'ki')) return silverIodide(a, b);
    if (pairIs(a, b, 'h2so4d', 'bacl2') || pairIs(a, b, 'h2so4l', 'bacl2')) return bariumSulfate(a, b, 'acid');
    if (pairIs(a, b, 'bacl2', 'na2so4')) return bariumSulfate(a, b, 'salt');
    if (pairIs(a, b, 'bacl2', 'cuso4')) return bariumSulfate(a, b, 'copper');
    if (pairIs(a, b, 'bacl2', 'na2co3')) return bariumCarbonate(a, b);
    return null;
  }

  function resolveWaterPair(a, b){
    if (a.id !== 'h2o' && b.id !== 'h2o') return null;
    const water = a.id === 'h2o' ? a : b;
    const other = a.id === 'h2o' ? b : a;
    if (other.group === 'metal' && modelElement(other)) {
      const r = activeMetalWater(other, water);
      if (r) return r;
    }
    if (other.oxide) {
      const r = oxideWaterRun(other, water);
      if (r) return r;
    }
    if (other.element && ['F', 'Cl', 'Br'].includes(other.element.sym)) {
      const r = halogenWaterRun(other, water);
      if (r) return r;
    }
    if (other.organic) {
      const r = waterOrganicRun(other);
      if (r) return r;
    }
    return waterRun(a, b);
  }

  function resolveAmphotericBaseMetal(a, b, base, metal){
    if (metal.id === 'zn') return zincBase(a, b);
    if (metal.id === 'al' && base.id !== 'nh3') return aluminiumBase(base, metal);
    if (modelElement(metal) && ['Cr', 'Pb', 'Sn', 'Be'].includes(metal.element.sym) && base.family === 'base-soluble' && base.id !== 'nh3') {
      const v = metal.element.valence || 2;
      const complexCharge = v > 2 ? 1 : 2;
      const complex = `[${metal.element.sym}(OH)₄]`;
      const saltFormula = ionFormula(base.base.cation, base.base.charge, complex, complexCharge);
      return reaction({
        title: `${metal.name} tan trong kiềm mạnh`,
        summary: 'Kim loại lưỡng tính tan trong kiềm dư, giải phóng H₂ và tạo phức hiđroxo.',
        badge: 'Sinh khí H₂',
        tone: 'amber',
        ghs: unionGhs(metal, base, ['flammable', 'corrosion']),
        equation: `${spanOf(metal)} ${PLUS} ${spanOf(base)} ${PLUS} 2 ${spanOf(CHEM.h2o)} ${ARROW} ${prods(saltFormula, 'H₂↑')}`,
        run: mkRun({
          name: `${metal.formula} + ${base.formula}`,
          hint: 'Thả kim loại vào kiềm mạnh và quan sát bọt khí.',
          cond: 'Kiềm mạnh • kim loại lưỡng tính',
          equationNote: 'Kim loại lưỡng tính như Cr, Pb, Sn, Be tan trong kiềm mạnh tạo phức hiđroxo và khí H₂.',
          duration: 10000,
          liquidTop: 230,
          colorKeys: [[0, base.color], [1, '#e2e8f0']],
          tempKeys: [[0, 25], [0.4, 45], [1, 42]],
          phKeys: [[0, base.ph], [1, base.ph - 0.8]],
          levelKeys: [[0, 'safe'], [0.14, 'warning'], [1, 'warning']],
          bubbles: 0.75,
          steam: 0.15,
          metal: true,
          metalShrink: 0.9,
          pop: 0.4,
          bubbleColor: '#f8fafc',
          alerts: { safe: 'Kim loại bắt đầu tan trong kiềm.', warning: 'Sinh H₂ và tỏa nhiệt — tránh nguồn lửa.', danger: 'Nguy cơ cao — dừng quan sát!' },
          observations: [
            { at: 0.03, text: `Thả ${metal.name.toLowerCase()} vào ${base.formula}.` },
            { at: 0.2, text: 'Bọt khí H₂ sủi lên từ bề mặt kim loại.', tone: 'warn' },
            { at: 0.6, text: 'Kim loại tan dần, dung dịch ấm lên.' }
          ],
          mechanism: 'Kim loại lưỡng tính tan trong kiềm mạnh tạo phức hiđroxo tan và giải phóng H₂. Tính chất này khác với kim loại thông thường.',
          tips: ['Kiềm ăn da — đeo kính và găng tay.', 'Không để H₂ gần lửa.', 'Dùng lượng nhỏ, nơi thoáng khí.']
        })
      });
    }
    return inertReaction(a, b, { title: `${metal.name} không tan trong bazơ`, summary: 'Kim loại này không phản ứng với kiềm ở điều kiện thường.', badge: 'Không phản ứng', reason: `${metal.name} không phản ứng với bazơ ở điều kiện thường.` });
  }

  function resolvePair(a, b){
    const guarded = resolveGuardPair(a, b);
    if (guarded) return guarded;

    const explicit = resolveCatalogPair(a, b);
    if (explicit) return explicit;

    const waterResult = resolveWaterPair(a, b);
    if (waterResult) return waterResult;

    if (a.element && b.element) {
      const r = elementPairRun(a, b);
      if (r) return r;
    }

    const acid = a.group === 'acid' ? a : b.group === 'acid' ? b : null;
    const base = a.group === 'base' ? a : b.group === 'base' ? b : null;
    const carbonate = a.group === 'carbonate' ? a : b.group === 'carbonate' ? b : null;
    const metal = a.group === 'metal' ? a : b.group === 'metal' ? b : null;
    const salt = a.group === 'salt' ? a : b.group === 'salt' ? b : null;
    const oxidizer = a.group === 'oxidizer' ? a : b.group === 'oxidizer' ? b : null;
    const oxide = a.group === 'oxide' ? a : b.group === 'oxide' ? b : null;
    const halogen = a.group === 'halogen' ? a : b.group === 'halogen' ? b : null;

    if (a.group === 'organic' || b.group === 'organic') {
      const org = a.group === 'organic' ? a : b;
      const partner = org === a ? b : a;
      const r = organicSpecialRun(org, partner)
        || (partner.group === 'organic' ? organicSpecialRun(partner, org) : null);
      if (r) return r;
    }

    if (a.group === 'acid' && b.group === 'acid') return inertReaction(a, b, { title: 'Hai acid không phản ứng', summary: 'Trộn hai acid chỉ làm thay đổi nồng độ, không tạo phản ứng rõ rệt.', badge: 'Không phản ứng', reason: 'Hai acid không trung hòa lẫn nhau; chỉ xảy ra pha trộn.' });
    if (a.group === 'base' && b.group === 'base') {
      const ampho = a.base && a.base.ampho ? a : b.base && b.base.ampho ? b : null;
      const otherBase = ampho ? (ampho === a ? b : a) : null;
      if (ampho && otherBase && otherBase.family === 'base-soluble' && otherBase.id !== 'nh3') {
        const rAmpho = amphoBaseDissolve(ampho, otherBase);
        if (rAmpho) return rAmpho;
      }
      return inertReaction(a, b, { title: 'Hai bazơ không phản ứng', summary: 'Trộn hai bazơ chỉ làm thay đổi nồng độ.', badge: 'Không phản ứng', reason: 'Hai bazơ không trung hòa lẫn nhau; chỉ xảy ra pha trộn.' });
    }

    if (halogen && base) {
      if (base.organic && (base.id === 'c6h5nh2' || base.organic.kind === 'phenol')) {
        const ro = halogenWaterOrganic(base, halogen);
        if (ro) return ro;
      }
      const r = halogenBaseRun(halogen, base);
      if (r) return r;
    }
    if (halogen && salt) {
      const r = halogenSaltRun(halogen, salt);
      if (r) return r;
    }
    if (metal && halogen) {
      const r = elementPairRun(metal, halogen);
      if (r) return r;
    }

    if (acid && base) return neutralization(acid, base);
    if (acid && oxide) {
      if (oxide.oxide && (oxide.oxide.type === 'acidic' || oxide.oxide.type === 'neutral')) {
        return inertReaction(a, b, {
          title: 'Acid không tác dụng với oxit axit/oxit trung tính',
          summary: 'Hai chất cùng tính acid hoặc oxit không có tính bazơ nên không trung hòa nhau.',
          badge: 'Không phản ứng',
          reason: `${oxide.formula} không có tính bazơ nên không phản ứng với ${acid.formula}.`
        });
      }
      return acidOxide(acid, oxide);
    }
    if (acid && carbonate) return acidCarbonate(acid, carbonate);
    if (acid && metal){
      if (acid.id === 'hno3') return nitricAcidMetal(acid, metal);
      if (acid.id === 'h2s') {
        return inertReaction(a, b, {
          title: 'H₂S là acid yếu và rất độc',
          summary: 'Khí H₂S độc, yếu hơn nhiều acid thông thường; phản ứng với kim loại không phải hiện tượng an toàn để mô phỏng.',
          badge: 'Không phản ứng',
          reason: 'H₂S rất độc và dễ bay hơi. Trang web không mô phỏng phản ứng kim loại – H₂S để tránh thao tác nguy hiểm.'
        });
      }
      if (acid.id === 'h2so4d' && !['mg', 'zn', 'fe', 'al', 'cu'].includes(metal.id)) return noData(a, b);
      if (metalActivityOf(metal) > 16) return acidMetalNo(a, b, metal);
      return acidMetal(acid, metal);
    }

    if (metal && b.group === 'metal') return inertReaction(a, b, { title: 'Hai kim loại không phản ứng', summary: 'Các kim loại không phản ứng với nhau ở điều kiện thường.', badge: 'Không phản ứng', reason: 'Kim loại không phản ứng với kim loại ở điều kiện thường; khi nấu chảy có thể tạo hợp kim (quá trình vật lí).' });
    if (metal && salt){
      const r = metalSaltRun(metal, salt);
      if (r) return r;
      return inertReaction(a, b, { title: 'Không có phản ứng thế', summary: 'Kim loại không đẩy được ion của muối này.', badge: 'Không phản ứng', reason: `${metal.name} không phản ứng với ${salt.formula} ở điều kiện thường.` });
    }

    if (base && oxide) {
      const r = baseOxideRun(base, oxide);
      if (r) return r;
    }
    if (oxide && oxide) {
      const r = oxidePairRun(a, b);
      if (r) return r;
    }

    if (base && salt){
      const r = metalHydroxideRun(base, salt);
      if (r) return r;
      if (salt.salt && salt.salt.cation === 'NH4') return ammoniaRelease(base, salt);
      if (base.id === 'nh3' && salt.id === 'nh4cl') return inertReaction(a, b, { title: 'Không sinh thêm khí NH₃', summary: 'NH₃ và NH₄Cl cùng chứa nitơ amoniac — không tạo khí mới.', badge: 'Không phản ứng', reason: 'Dung dịch NH₃ và NH₄Cl không tạo khí mới. Muối amoni chỉ sinh NH₃ khi gặp kiềm mạnh như NaOH, KOH hoặc Ca(OH)₂.' });
      if (base.id === 'baoh2' && salt.id === 'na2so4') return bariumSulfate(a, b, 'base');
      if ((base.id === 'caoh2' || base.id === 'baoh2') && (salt.id === 'na2co3' || salt.id === 'nahco3')) return carbonateBase(base, salt);
      return inertReaction(a, b, { title: 'Bazơ và muối không tạo kết tủa', summary: 'Các ion không kết hợp thành chất kết tủa hoặc khí.', badge: 'Không phản ứng', reason: 'Cặp bazơ – muối này không tạo kết tủa hoặc khí ở điều kiện thường.' });
    }

    if (carbonate && salt){
      return inertReaction(a, b, { title: 'Carbonate không phản ứng với muối này', summary: 'Không có kết tủa hoặc khí rõ rệt.', badge: 'Không phản ứng', reason: 'Các ion trong hai chất không tạo kết tủa hoặc khí ở điều kiện thường.' });
    }

    if (acid && salt){
      if (salt.id === 'na2s2o3') return thiosulfateAcid(acid, salt);
      if (acid.id === 'h2so4d' && (salt.id === 'ki' || salt.id === 'fecl3' || salt.id === 'cucl2')) return noData(a, b);
      if (acid.id === 'h2so4d' && salt.id === 'nacl') return concAcidChloride(a, b);
      return inertReaction(a, b, { title: 'Không có kết tủa hoặc khí', summary: 'Acid không tạo kết tủa với muối này.', badge: 'Không phản ứng', reason: 'Ion của acid và muối không kết hợp thành kết tủa hoặc khí ở điều kiện thường.' });
    }

    if (base && metal) return resolveAmphotericBaseMetal(a, b, base, metal);

    if (a.group === 'salt' && b.group === 'salt'){
      const r = saltSaltRun(a, b);
      if (r) return r;
      return inertReaction(a, b, { title: 'Hai dung dịch muối không phản ứng', summary: 'Không tạo kết tủa hoặc khí nên hỗn hợp gần như không đổi.', badge: 'Không phản ứng', reason: 'Các ion của hai muối tan này không kết hợp thành kết tủa hoặc khí ở điều kiện thường.' });
    }

    if (oxidizer || oxide || halogen) return noData(a, b);

    if (a.group === 'organic' || b.group === 'organic'){
      const org = a.group === 'organic' ? a : b;
      return inertReaction(a, b, { title: `${org.name} không phản ứng`, summary: `${org.name} chỉ tan hoặc không có hiện tượng rõ rệt.`, badge: 'Không phản ứng', reason: `${org.name} không phản ứng với chất này ở điều kiện thường.` });
    }

    if (a.group === 'carbonate' || b.group === 'carbonate'){
      return inertReaction(a, b, { title: 'Không có hiện tượng rõ rệt', summary: 'Muối carbonate không phản ứng với chất này.', badge: 'Không phản ứng', reason: 'Ở điều kiện thường, cặp chất này không tạo kết tủa, khí hay đổi màu rõ rệt.' });
    }

    if (a.group === 'catalyst' || b.group === 'catalyst'){
      return inertReaction(a, b, { title: 'MnO₂ không phản ứng', summary: 'MnO₂ chỉ là xúc tác trong phản ứng phân hủy H₂O₂.', badge: 'Không phản ứng', reason: 'MnO₂ không phản ứng với chất này ở điều kiện thường.' });
    }

    return noData(a, b);
  }
