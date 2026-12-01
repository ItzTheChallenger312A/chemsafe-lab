'use strict';

  const icons = {
    flask: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 3h5M10.5 3v5.3L4.9 18A2.4 2.4 0 0 0 7 21.5h10a2.4 2.4 0 0 0 2.1-3.5L13.5 8.3V3"/><path d="M7 14.5h10"/></svg>`,
    droplet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7c3.4 4.5 6 7.9 6 11.1a6 6 0 0 1-12 0c0-3.2 2.6-6.6 6-11.1Z"/><path d="M9.3 14.2a2.8 2.8 0 0 0 2.8 2.8"/></svg>`,
    cube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8 20.5 7.2v9.6L12 21.2 3.5 16.8V7.2L12 2.8Z"/><path d="m3.9 7.4 8.1 4.2 8.1-4.2M12 11.6v9.2"/></svg>`,
    fumes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16.5h10a4 4 0 0 0 .8-7.9A6 6 0 0 0 6.1 7.4 4.6 4.6 0 0 0 7 16.5Z"/><path d="M9 20.2c1.2-1.3 4.8-1.3 6 0"/><path d="M8.2 10.7h.01M11 9.2h.01"/></svg>`,
    metal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 8.5 4.6L12 12.2 3.5 7.6 12 3Z"/><path d="m3.5 12 8.5 4.6 8.5-4.6M3.5 16.4 12 21l8.5-4.6"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.2 4.2L19 7"/></svg>`,
    checkCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8.2 12.3 2.4 2.4 5.2-5.3"/></svg>`,
    warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 4.2 2.6 18a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4.5"/><path d="M12 17h.01"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.6 4.8L18.5 9.4l-4.9 1.7L12 16l-1.6-4.9L5.5 9.4l4.9-1.6L12 3Z"/><path d="M18.5 15.5 19.3 18l2.4.8-2.4.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8.8-2.5Z"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/></svg>`
  };

  const ghsInfo = {
    corrosion: {
      label: 'Ăn mòn',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.2h3v7.6l-2.1 2.1H5.1L3.5 11.3 7 7.8V3.2Z"/><path d="M9.9 12.8c1.2 1.6 1.8 2.5 1.8 3.4a1.8 1.8 0 1 1-3.6 0c0-.9.6-1.8 1.8-3.4Z"/><path d="M4 20.6h16M8 17.9l2.1-1M15.5 17.2l2.3.8"/></svg>`
    },
    toxic: {
      label: 'Độc hại',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.4c3.3 0 5.8 2.4 5.8 5.6 0 2.3-1.2 3.9-2.7 4.8v2H8.9v-2c-1.5-.9-2.7-2.5-2.7-4.8 0-3.2 2.5-5.6 5.8-5.6Z"/><circle cx="9.8" cy="9.9" r="1.05" fill="currentColor" stroke="none"/><circle cx="14.2" cy="9.9" r="1.05" fill="currentColor" stroke="none"/><path d="m10.4 13.2 1.6 1.4 1.6-1.4M9.6 16.1h4.8"/><path d="M9.2 20.8h5.6"/></svg>`
    },
    heat: {
      label: 'Tỏa nhiệt',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8c.6 3.5 4.7 5 4.7 9.2A4.7 4.7 0 0 1 12 16.7a4.7 4.7 0 0 1-4.7-4.7c0-1.7.8-3 1.8-4.1.3 1.4 1 2.1 1.7 2.4-.4-2.4.5-5.1 1.2-7.5Z"/><path d="M8.4 20.6h7.2"/></svg>`
    },
    flammable: {
      label: 'Khí dễ cháy',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8c.6 3.5 4.7 5 4.7 9.2A4.7 4.7 0 0 1 12 16.7a4.7 4.7 0 0 1-4.7-4.7c0-1.7.8-3 1.8-4.1.3 1.4 1 2.1 1.7 2.4-.4-2.4.5-5.1 1.2-7.5Z"/><path d="M8.4 20.6h7.2M5 8.5H2.8M21.2 8.5H19"/></svg>`
    },
    irritant: {
      label: 'Kích ứng',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.4 21 19.8H3L12 3.4Z"/><path d="M12 9.4v4.4"/><path d="M12 17.2h.01"/></svg>`
    },
    oxidizer: {
      label: 'Oxi hóa mạnh',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>`
    },
    radioactive: {
      label: 'Phóng xạ',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/><path d="M10.4 9.7 8.2 4.6A8.7 8.7 0 0 1 15.8 4.6L13.6 9.7M13.7 10.4l5.5 2.5a8.8 8.8 0 0 1-4.8 7.4l-2.7-5.7M10.3 10.4l-5.5 2.5a8.8 8.8 0 0 0 4.8 7.4l2.7-5.7"/></svg>`
    }
  };

  const chemicals = [
    { id: 'h2so4d', name: 'Acid sunfuric đặc', formula: 'H₂SO₄', group: 'acid', state: 'dd', color: '#fbbf24', ph: 0.4, ghs: ['corrosion', 'heat'], note: 'Háo nước, ăn mòn mạnh' },
    { id: 'hcl', name: 'Acid clohidric', formula: 'HCl', group: 'acid', state: 'dd', color: '#e2e8f0', ph: 1, ghs: ['corrosion'], note: 'Acid mạnh, bay hơi mùi hắc' },
    { id: 'ch3cooh', name: 'Giấm ăn (acid axetic)', formula: 'CH₃COOH', group: 'acid', state: 'dd', color: '#fef9c3', ph: 3, ghs: ['corrosion'], note: 'Acid yếu, mùi giấm' },
    { id: 'naoh', name: 'Natri hidroxit', formula: 'NaOH', group: 'base', state: 'dd', color: '#e0f2fe', ph: 13, ghs: ['corrosion'], note: 'Bazơ mạnh, ăn da' },
    { id: 'caoh2', name: 'Nước vôi trong', formula: 'Ca(OH)₂', group: 'base', state: 'dd', color: '#f1f5f9', ph: 12, ghs: ['irritant'], note: 'Bazơ trung bình' },
    { id: 'nh3', name: 'Amoniac', formula: 'NH₃', group: 'base', state: 'dd', color: '#ecfeff', ph: 11, ghs: ['toxic'], note: 'Mùi khai, kích ứng hô hấp' },
    { id: 'koh', name: 'Kali hidroxit', formula: 'KOH', group: 'base', state: 'dd', color: '#e0f2fe', ph: 13, ghs: ['corrosion'], note: 'Bazơ mạnh, ăn da' },
    { id: 'baoh2', name: 'Bari hidroxit', formula: 'Ba(OH)₂', group: 'base', state: 'dd', color: '#f1f5f9', ph: 12.7, ghs: ['toxic', 'corrosion'], note: 'Bazơ mạnh, chứa bari độc' },
    { id: 'cao', name: 'Vôi sống', formula: 'CaO', group: 'oxide', state: 'rắn', color: '#f8fafc', ph: 9, ghs: ['corrosion', 'heat'], note: 'Tôi vôi tỏa nhiệt rất mạnh' },
    { id: 'cuo', name: 'Đồng(II) oxit', formula: 'CuO', group: 'oxide', state: 'rắn', color: '#1f2937', ph: 7, ghs: ['irritant'], note: 'Oxit bazơ màu đen, tan trong acid' },
    { id: 'naclo', name: 'Nước Javel', formula: 'NaClO', group: 'oxidizer', state: 'dd', color: '#ecfccb', ph: 12, ghs: ['corrosion', 'toxic'], note: 'Chất oxi hóa, không trộn với acid' },
    { id: 'h2o2', name: 'Oxi già', formula: 'H₂O₂', group: 'oxidizer', state: 'dd', color: '#f0f9ff', ph: 5.5, ghs: ['irritant'], note: 'Dễ phân hủy sinh O₂' },
    { id: 'kmno4', name: 'Thuốc tím', formula: 'KMnO₄', group: 'oxidizer', state: 'dd', color: '#7c3aed', ph: 7, ghs: ['oxidizer', 'irritant'], note: 'Oxi hóa mạnh, dung dịch tím' },
    { id: 'agno3', name: 'Bạc nitrat', formula: 'AgNO₃', group: 'salt', state: 'dd', color: '#f8fafc', ph: 6, ghs: ['toxic'], note: 'Dùng nhận biết ion Cl⁻' },
    { id: 'nacl', name: 'Muối ăn', formula: 'NaCl', group: 'salt', state: 'dd', color: '#f8fafc', ph: 7, ghs: [], note: 'Dung dịch muối trung tính' },
    { id: 'caco3', name: 'Đá vôi', formula: 'CaCO₃', group: 'carbonate', state: 'rắn', color: '#f8fafc', ph: 8, ghs: [], note: 'Không tan trong nước' },
    { id: 'na2co3', name: 'Soda', formula: 'Na₂CO₃', group: 'carbonate', state: 'dd', color: '#f8fafc', ph: 11, ghs: ['irritant'], note: 'Muối của acid yếu, có tính bazơ' },
    { id: 'nahco3', name: 'Baking soda', formula: 'NaHCO₃', group: 'carbonate', state: 'dd', color: '#f8fafc', ph: 8.3, ghs: [], note: 'Sinh CO₂ khi gặp acid' },
    { id: 'cuso4', name: 'Đồng(II) sunfat', formula: 'CuSO₄', group: 'salt', state: 'dd', color: '#38bdf8', ph: 5, ghs: ['irritant'], note: 'Dung dịch xanh lam' },
    { id: 'bacl2', name: 'Bari clorua', formula: 'BaCl₂', group: 'salt', state: 'dd', color: '#f8fafc', ph: 6, ghs: ['toxic'], note: 'Muối bari tan, độc' },
    { id: 'na2so4', name: 'Natri sunfat', formula: 'Na₂SO₄', group: 'salt', state: 'dd', color: '#f8fafc', ph: 7, ghs: [], note: 'Dung dịch muối trung tính' },
    { id: 'fecl3', name: 'Sắt(III) clorua', formula: 'FeCl₃', group: 'salt', state: 'dd', color: '#d97706', ph: 2, ghs: ['corrosion'], note: 'Dung dịch vàng nâu, có tính acid' },
    { id: 'cucl2', name: 'Đồng(II) clorua', formula: 'CuCl₂', group: 'salt', state: 'dd', color: '#22c55e', ph: 5, ghs: ['irritant'], note: 'Dung dịch xanh lục' },
    { id: 'ki', name: 'Kali iotua', formula: 'KI', group: 'salt', state: 'dd', color: '#f8fafc', ph: 7, ghs: [], note: 'Nguồn ion I⁻, tạo kết tủa với Ag⁺' },
    { id: 'nh4cl', name: 'Amoni clorua', formula: 'NH₄Cl', group: 'salt', state: 'dd', color: '#f8fafc', ph: 5.5, ghs: ['irritant'], note: 'Gặp kiềm mạnh sinh khí NH₃' },
    { id: 'na2s2o3', name: 'Natri thiosunfat', formula: 'Na₂S₂O₃', group: 'salt', state: 'dd', color: '#f8fafc', ph: 7, ghs: [], note: 'Gặp acid tạo kết tủa lưu huỳnh' },
    { id: 'mg', name: 'Magie', formula: 'Mg', group: 'metal', state: 'rắn', color: '#cbd5e1', ph: 7, ghs: ['flammable'], note: 'Kim loại hoạt động mạnh' },
    { id: 'zn', name: 'Kẽm', formula: 'Zn', group: 'metal', state: 'rắn', color: '#cbd5e1', ph: 7, ghs: [], note: 'Kim loại hoạt động trung bình' },
    { id: 'fe', name: 'Sắt', formula: 'Fe', group: 'metal', state: 'rắn', color: '#94a3b8', ph: 7, ghs: [], note: 'Kim loại hoạt động trung bình' },
    { id: 'cu', name: 'Đồng', formula: 'Cu', group: 'metal', state: 'rắn', color: '#b45309', ph: 7, ghs: [], note: 'Kim loại kém hoạt động' },
    { id: 'al', name: 'Nhôm', formula: 'Al', group: 'metal', state: 'rắn', color: '#cbd5e1', ph: 7, ghs: [], note: 'Tan trong acid và kiềm mạnh' },
    { id: 'i2', name: 'Iot', formula: 'I₂', group: 'halogen', state: 'rắn', color: '#4c1d95', ph: 7, ghs: ['irritant', 'toxic'], note: 'Tinh thể tím đen, hóa xanh với tinh bột' },
    { id: 'h2o', name: 'Nước', formula: 'H₂O', group: 'solvent', state: 'dd', color: '#bae6fd', ph: 7, ghs: [], note: 'Dung môi phổ biến' },
    { id: 'sugar', name: 'Đường mía', formula: 'C₁₂H₂₂O₁₁', group: 'organic', state: 'rắn', color: '#fef3c7', ph: 7, ghs: [], note: 'Saccharose, tan trong nước' },
    { id: 'starch', name: 'Tinh bột', formula: '(C₆H₁₀O₅)ₙ', group: 'organic', state: 'rắn', color: '#f8fafc', ph: 6.5, ghs: [], note: 'Hồ tinh bột hóa xanh tím với iot' },
    { id: 'mno2', name: 'Mangan đioxit', formula: 'MnO₂', group: 'catalyst', state: 'rắn', color: '#1f2937', ph: 7, ghs: ['irritant'], note: 'Xúc tác phân hủy H₂O₂' }
  ];

  const FAMILY_LABEL = {
    'element-metal': 'Đơn chất kim loại',
    'element-nonmetal': 'Đơn chất phi kim',
    noble: 'Khí hiếm',
    synthetic: 'Nguyên tố phóng xạ / tổng hợp',
    'oxide-basic': 'Oxit bazơ',
    'oxide-acidic': 'Oxit axit',
    'oxide-amphoteric': 'Oxit lưỡng tính',
    'oxide-neutral': 'Oxit trung tính',
    'acid-strong': 'Axit mạnh',
    'acid-weak': 'Axit yếu',
    'base-soluble': 'Bazơ tan (kiềm)',
    'base-insoluble': 'Bazơ không tan',
    'hydroxide-amphoteric': 'Hiđroxit lưỡng tính',
    'salt-neutral': 'Muối trung hòa',
    'salt-acid': 'Muối axit',
    'hydrocarbon-alkane': 'Hydrocarbon — Ankan',
    'hydrocarbon-alkene': 'Hydrocarbon — Anken / Ankađien',
    'hydrocarbon-alkyne': 'Hydrocarbon — Ankin',
    'hydrocarbon-arene': 'Hydrocarbon — Aren',
    'halide-organic': 'Dẫn xuất halogen',
    alcohol: 'Ancol',
    phenol: 'Phenol',
    ether: 'Ete',
    aldehyde: 'Anđehit',
    ketone: 'Xeton',
    carboxylic: 'Axit cacboxylic',
    ester: 'Este',
    lipid: 'Chất béo (Lipit)',
    'carbohydrate-mono': 'Carbohydrate — Đường đơn',
    'carbohydrate-di': 'Carbohydrate — Đường đôi',
    'carbohydrate-poly': 'Carbohydrate — Tinh bột / Xenlulozơ',
    amine: 'Amin',
    aminoacid: 'Amino axit',
    peptide: 'Peptit',
    protein: 'Protein',
    'polymer-plastic': 'Polime — Chất dẻo',
    'polymer-fiber': 'Polime — Tơ',
    'polymer-rubber': 'Polime — Cao su',
    oxidizer: 'Chất oxi hóa',
    catalyst: 'Xúc tác',
    solvent: 'Dung môi',
    'hazard-radioactive': 'Phóng xạ (mô phỏng)',
    'hazard-nuclear': 'Hạt nhân (mô phỏng)',
    'hazard-explosive': 'Nổ (mô phỏng)',
    other: 'Khác'
  };

  const FAMILY_ORDER = [
    'element-metal', 'element-nonmetal', 'noble', 'synthetic',
    'oxide-basic', 'oxide-acidic', 'oxide-amphoteric', 'oxide-neutral',
    'acid-strong', 'acid-weak', 'base-soluble', 'base-insoluble', 'hydroxide-amphoteric',
    'salt-neutral', 'salt-acid',
    'hydrocarbon-alkane', 'hydrocarbon-alkene', 'hydrocarbon-alkyne', 'hydrocarbon-arene',
    'halide-organic', 'alcohol', 'phenol', 'ether', 'aldehyde', 'ketone', 'carboxylic', 'ester', 'lipid',
    'carbohydrate-mono', 'carbohydrate-di', 'carbohydrate-poly',
    'amine', 'aminoacid', 'peptide', 'protein',
    'polymer-plastic', 'polymer-fiber', 'polymer-rubber',
    'oxidizer', 'catalyst', 'solvent',
    'hazard-radioactive', 'hazard-nuclear', 'hazard-explosive'
  ];

  const FAMILY_GROUP = {
    'element-metal': 'metal', 'element-nonmetal': 'nonmetal', noble: 'noble', synthetic: 'synthetic',
    'oxide-basic': 'oxide', 'oxide-acidic': 'oxide', 'oxide-amphoteric': 'oxide', 'oxide-neutral': 'oxide',
    'acid-strong': 'acid', 'acid-weak': 'acid',
    'base-soluble': 'base', 'base-insoluble': 'base', 'hydroxide-amphoteric': 'base',
    'salt-neutral': 'salt', 'salt-acid': 'salt',
    'hydrocarbon-alkane': 'organic', 'hydrocarbon-alkene': 'organic', 'hydrocarbon-alkyne': 'organic', 'hydrocarbon-arene': 'organic',
    'halide-organic': 'organic', alcohol: 'organic', phenol: 'organic', ether: 'organic', aldehyde: 'organic',
    ketone: 'organic', carboxylic: 'organic', ester: 'organic', lipid: 'organic',
    'carbohydrate-mono': 'organic', 'carbohydrate-di': 'organic', 'carbohydrate-poly': 'organic',
    amine: 'organic', aminoacid: 'organic', peptide: 'organic', protein: 'organic',
    'polymer-plastic': 'organic', 'polymer-fiber': 'organic', 'polymer-rubber': 'organic',
    oxidizer: 'oxidizer', catalyst: 'catalyst', solvent: 'solvent',
    'hazard-radioactive': 'hazard', 'hazard-nuclear': 'hazard', 'hazard-explosive': 'hazard'
  };

  const EXISTING_FAMILY = {
    h2so4d: 'acid-strong', hcl: 'acid-strong', ch3cooh: 'acid-weak',
    naoh: 'base-soluble', caoh2: 'base-soluble', nh3: 'base-soluble', koh: 'base-soluble', baoh2: 'base-soluble',
    cao: 'oxide-basic', cuo: 'oxide-basic',
    naclo: 'oxidizer', h2o2: 'oxidizer', kmno4: 'oxidizer',
    agno3: 'salt-neutral', nacl: 'salt-neutral', caco3: 'salt-neutral', na2co3: 'salt-neutral', nahco3: 'salt-acid',
    cuso4: 'salt-neutral', bacl2: 'salt-neutral', na2so4: 'salt-neutral', fecl3: 'salt-neutral',
    cucl2: 'salt-neutral', ki: 'salt-neutral', nh4cl: 'salt-neutral', na2s2o3: 'salt-neutral',
    mg: 'element-metal', zn: 'element-metal', fe: 'element-metal', cu: 'element-metal', al: 'element-metal',
    i2: 'element-nonmetal', h2o: 'solvent', sugar: 'carbohydrate-di', starch: 'carbohydrate-poly', mno2: 'catalyst'
  };

  chemicals.forEach(c => { if (!c.family) c.family = EXISTING_FAMILY[c.id] || 'other'; });

  function addChem(o){
    const existing = chemicals.find(c => c.id === o.id);
    if (existing) return existing;
    const family = o.family || 'other';
    const group = o.group || FAMILY_GROUP[family] || 'other';
    const c = Object.assign({
      state: 'dd', color: '#e2e8f0', ph: 7, ghs: [], note: '', group, family
    }, o, { group, family });
    chemicals.push(c);
    return c;
  }

  function patchChem(id, data){
    const c = chemicals.find(x => x.id === id);
    if (c) Object.assign(c, data);
    return c;
  }

  const ELEMENT_TABLE = [
    ['H','Hydro','nonmetal',1,true,0], ['He','Heli','noble',0,false,0], ['Li','Liti','metal',1,true,8], ['Be','Beri','metal',2,true,9],
    ['B','Bo','metalloid',3,true,0], ['C','Cacbon','nonmetal',4,true,0], ['N','Nitơ','nonmetal',3,true,0], ['O','Oxi','nonmetal',2,true,0],
    ['F','Flo','nonmetal',1,true,0], ['Ne','Neon','noble',0,false,0], ['Na','Natri','metal',1,true,7], ['Mg','Magie','metal',2,true,9],
    ['Al','Nhôm','metal',3,true,10], ['Si','Silic','metalloid',4,true,0], ['P','Photpho','nonmetal',3,true,0], ['S','Lưu huỳnh','nonmetal',2,true,0],
    ['Cl','Clo','nonmetal',1,true,0], ['Ar','Argon','noble',0,false,0], ['K','Kali','metal',1,true,3], ['Ca','Canxi','metal',2,true,6],
    ['Sc','Scandi','metal',3,false,0], ['Ti','Titan','metal',4,true,0], ['V','Vanadi','metal',5,false,0], ['Cr','Crom','metal',3,true,13],
    ['Mn','Mangan','metal',2,true,11], ['Fe','Sắt','metal',3,true,14], ['Co','Coban','metal',2,false,0], ['Ni','Niken','metal',2,true,15],
    ['Cu','Đồng','metal',2,true,18], ['Zn','Kẽm','metal',2,true,12], ['Ga','Gali','metal',3,false,0], ['Ge','Gecmani','metalloid',4,false,0],
    ['As','Asen','metalloid',3,false,0], ['Se','Selen','nonmetal',2,false,0], ['Br','Brom','nonmetal',1,true,0], ['Kr','Kripton','noble',0,false,0],
    ['Rb','Rubidi','metal',1,true,2], ['Sr','Stronti','metal',2,true,5], ['Y','Ytri','metal',3,false,0], ['Zr','Zirconi','metal',4,false,0],
    ['Nb','Niobi','metal',5,false,0], ['Mo','Molypden','metal',6,false,0], ['Tc','Techneti','synthetic',7,false,0], ['Ru','Ruteni','metal',3,false,0],
    ['Rh','Rhodi','metal',3,false,0], ['Pd','Paladi','metal',2,false,0], ['Ag','Bạc','metal',1,true,20], ['Cd','Cadmi','metal',2,false,0],
    ['In','Indi','metal',3,false,0], ['Sn','Thiếc','metal',2,true,16], ['Sb','Antimon','metalloid',3,false,0], ['Te','Telu','metalloid',2,false,0],
    ['I','Iot','nonmetal',1,true,0], ['Xe','Xenon','noble',0,false,0], ['Cs','Xesi','metal',1,true,1], ['Ba','Bari','metal',2,true,4],
    ['La','Lantan','metal',3,false,0], ['Ce','Xeri','metal',3,false,0], ['Pr','Praseodym','metal',3,false,0], ['Nd','Neodym','metal',3,false,0],
    ['Pm','Prometi','synthetic',3,false,0], ['Sm','Samari','metal',3,false,0], ['Eu','Europi','metal',3,false,0], ['Gd','Gadolini','metal',3,false,0],
    ['Tb','Terbi','metal',3,false,0], ['Dy','Dysprosi','metal',3,false,0], ['Ho','Holmi','metal',3,false,0], ['Er','Erbi','metal',3,false,0],
    ['Tm','Thuli','metal',3,false,0], ['Yb','Ytterbi','metal',3,false,0], ['Lu','Luteti','metal',3,false,0], ['Hf','Hafni','metal',4,false,0],
    ['Ta','Tantal','metal',5,false,0], ['W','Wolfram','metal',6,false,0], ['Re','Rheni','metal',7,false,0], ['Os','Osmi','metal',4,false,0],
    ['Ir','Iridi','metal',3,false,0], ['Pt','Platin','metal',2,false,0], ['Au','Vàng','metal',3,false,0], ['Hg','Thủy ngân','metal',2,true,19],
    ['Tl','Thalli','metal',1,false,0], ['Pb','Chì','metal',2,true,17], ['Bi','Bismuth','metal',3,false,0], ['Po','Poloni','synthetic',2,false,0],
    ['At','Astatin','synthetic',1,false,0], ['Rn','Radon','noble',0,false,0], ['Fr','Franci','synthetic',1,false,0], ['Ra','Radi','synthetic',2,false,0],
    ['Ac','Actini','synthetic',3,false,0], ['Th','Thori','synthetic',4,false,0], ['Pa','Protactini','synthetic',5,false,0], ['U','Urani','synthetic',6,false,0],
    ['Np','Neptuni','synthetic',5,false,0], ['Pu','Plutoni','synthetic',4,false,0], ['Am','Americi','synthetic',3,false,0], ['Cm','Curi','synthetic',3,false,0],
    ['Bk','Berkelium','synthetic',3,false,0], ['Cf','Californium','synthetic',3,false,0], ['Es','Einsteini','synthetic',3,false,0], ['Fm','Fermi','synthetic',3,false,0],
    ['Md','Mendelevi','synthetic',3,false,0], ['No','Nobeli','synthetic',2,false,0], ['Lr','Lawrenci','synthetic',3,false,0], ['Rf','Rutherfordi','synthetic',4,false,0],
    ['Db','Dubni','synthetic',5,false,0], ['Sg','Seaborgi','synthetic',6,false,0], ['Bh','Bohri','synthetic',7,false,0], ['Hs','Hasi','synthetic',8,false,0],
    ['Mt','Meitneri','synthetic',0,false,0], ['Ds','Darmstadti','synthetic',0,false,0], ['Rg','Roentgeni','synthetic',0,false,0], ['Cn','Copernici','synthetic',0,false,0],
    ['Nh','Nihoni','synthetic',0,false,0], ['Fl','Flerovi','synthetic',0,false,0], ['Mc','Moscovi','synthetic',0,false,0], ['Lv','Livermori','synthetic',0,false,0],
    ['Ts','Tennessine','synthetic',0,false,0], ['Og','Oganesson','synthetic',0,false,0]
  ];

  const ELEMENT_ID = {
    H: 'h', C: 'c', N: 'n', O: 'o', F: 'f', Na: 'na', Mg: 'mg', Al: 'al', Si: 'si', P: 'p', S: 's', Cl: 'cl',
    K: 'k', Ca: 'ca', Cr: 'cr', Mn: 'mn', Fe: 'fe', Ni: 'ni', Cu: 'cu', Zn: 'zn', Br: 'br', Ag: 'ag',
    Sn: 'sn', I: 'i2', Ba: 'ba', Hg: 'hg', Pb: 'pb', Li: 'li', Be: 'be', Rb: 'rb', Sr: 'sr', Cs: 'cs', Ti: 'ti', B: 'b'
  };

  const ELEMENT_GAS = new Set(['H', 'N', 'O', 'F', 'Cl', 'He', 'Ne', 'Ar', 'Kr', 'Xe', 'Rn']);
  const ELEMENT_LIQUID = new Set(['Br', 'Hg']);
  const ELEMENT_COLOR = {
    H: '#e2e8f0', C: '#334155', N: '#bfdbfe', O: '#bae6fd', F: '#fef9c3', P: '#fb923c', S: '#facc15', Cl: '#d9f99d',
    Br: '#b45309', I: '#4c1d95', Fe: '#94a3b8', Cu: '#b45309', Au: '#fbbf24', Hg: '#94a3b8', Ag: '#e2e8f0',
    He: '#e9d5ff', Ne: '#fae8ff', Ar: '#ddd6fe', Kr: '#c4b5fd', Xe: '#a5b4fc', Rn: '#818cf8'
  };
  const ELEMENT_GHS = {
    H: ['flammable'], O: ['oxidizer'], F: ['toxic', 'corrosion'], Cl: ['toxic', 'corrosion'], Br: ['toxic', 'corrosion'],
    I: ['irritant', 'toxic'], P: ['flammable', 'toxic'], S: ['irritant'], Na: ['flammable', 'corrosion'],
    K: ['flammable', 'corrosion'], Li: ['flammable', 'corrosion'], Rb: ['flammable', 'corrosion'], Cs: ['flammable', 'corrosion'],
    Mg: ['flammable'], Hg: ['toxic'], Pb: ['toxic'], As: ['toxic'], Cd: ['toxic'], Cr: ['irritant', 'toxic']
  };
  const ELEMENT_NOTE = {
    H: 'Khí nhẹ nhất, dễ cháy khi gặp O₂ và tia lửa.',
    O: 'Khí duy trì cháy; hóa lỏng ở nhiệt độ rất thấp.',
    C: 'Than chì / kim cương / than vô định hình — các dạng thù hình.',
    N: 'Khí tương đối trơ ở điều kiện thường.',
    F: 'Phi kim hoạt động mạnh nhất, ăn mòn thủy tinh.',
    Cl: 'Khí vàng lục, độc, dùng khử trùng nước.',
    Br: 'Chất lỏng nâu đỏ, bay hơi độc.',
    I: 'Tinh thể tím đen, thăng hoa; hóa xanh với tinh bột.',
    S: 'Chất rắn vàng, cháy trong O₂ tạo SO₂.',
    P: 'Photpho trắng độc và dễ cháy; photpho đỏ bền hơn.',
    Na: 'Kim loại mềm, phản ứng mãnh liệt với nước.',
    K: 'Kim loại kiềm rất hoạt động, cháy trong không khí ẩm.',
    Mg: 'Kim loại nhẹ, cháy với ánh sáng trắng chói.',
    Al: 'Kim loại lưỡng tính, có lớp oxide bảo vệ.',
    Fe: 'Kim loại phổ biến; Fe²⁺/Fe³⁺ tạo nhiều muối màu.',
    Cu: 'Kim loại kém hoạt động, dẫn điện tốt.',
    Zn: 'Kim loại hoạt động trung bình, tan trong acid và kiềm.',
    Ag: 'Kim loại quý, dùng nhận biết ion Cl⁻.',
    Ba: 'Kim loại kiềm thổ hoạt động, hợp chất bari độc.',
    Hg: 'Kim loại lỏng ở nhiệt độ thường, hơi rất độc.',
    Pb: 'Kim loại nặng, độc tích lũy.',
    Sn: 'Kim loại mềm, dùng tráng thiếc chống gỉ.'
  };

  const DIATOMIC_ELEMENTS = new Set(['H', 'N', 'O', 'F', 'Cl', 'Br', 'I']);

  function elementFormula(sym){
    return sym + (DIATOMIC_ELEMENTS.has(sym) ? '₂' : '');
  }

  function elementFamily(cat){
    if (cat === 'synthetic') return 'synthetic';
    if (cat === 'noble') return 'noble';
    if (cat === 'metal') return 'element-metal';
    return 'element-nonmetal';
  }

  function elementGroup(sym, cat){
    if (cat === 'synthetic') return 'synthetic';
    if (cat === 'noble') return 'noble';
    if (cat === 'metal') return 'metal';
    if (['F', 'Cl', 'Br', 'I', 'At'].includes(sym)) return 'halogen';
    return 'nonmetal';
  }

  ELEMENT_TABLE.forEach(([sym, name, cat, valence, model, activity], idx) => {
    const id = ELEMENT_ID[sym] || sym.toLowerCase();
    const isSynthetic = cat === 'synthetic';
    const noChem = isSynthetic;
    const note = isSynthetic
      ? 'Nguyên tố phóng xạ hoặc tổng hợp — không mô phỏng phản ứng trong phòng lab ảo.'
      : (model ? (ELEMENT_NOTE[sym] || 'Nguyên tố hóa học.') : 'Có trong bảng tuần hoàn; mô phỏng chi tiết chưa hỗ trợ.');
    const data = {
      id,
      name,
      formula: elementFormula(sym),
      group: elementGroup(sym, cat),
      family: elementFamily(cat),
      state: ELEMENT_GAS.has(sym) ? 'khí' : ELEMENT_LIQUID.has(sym) ? 'lỏng' : 'rắn',
      color: ELEMENT_COLOR[sym] || (cat === 'noble' ? '#c4b5fd' : cat === 'synthetic' ? '#86efac' : '#cbd5e1'),
      ph: 7,
      ghs: ELEMENT_GHS[sym] || [],
      note,
      element: { z: idx + 1, sym, valence, model, activity, noChem, synthetic: isSynthetic, noble: cat === 'noble' }
    };
    if (sym === 'Fe') data.ghs = [];
    const existing = chemicals.find(c => c.id === id);
    if (existing) Object.assign(existing, { family: data.family, element: data.element, note: existing.note || note });
    else chemicals.push(data);
  });
  chemicals.forEach(c => {
    if (c.element && c.element.synthetic && !c.ghs.includes('radioactive')) c.ghs.push('radioactive');
  });

  patchChem('h2so4d', { acid: { anion: 'SO4', charge: 2, strong: true, organic: false } });
  patchChem('hcl', { acid: { anion: 'Cl', charge: 1, strong: true, organic: false } });
  patchChem('ch3cooh', { family: 'carboxylic', acid: { anion: 'CH3COO', charge: 1, strong: false, organic: true } });
  patchChem('naoh', { base: { cation: 'Na', charge: 1, weak: false } });
  patchChem('koh', { base: { cation: 'K', charge: 1, weak: false } });
  patchChem('caoh2', { base: { cation: 'Ca', charge: 2, weak: false } });
  patchChem('baoh2', { base: { cation: 'Ba', charge: 2, weak: false } });
  patchChem('nh3', { base: { cation: 'NH4', charge: 1, weak: true } });
  patchChem('cao', { oxide: { type: 'basic', cation: 'Ca', charge: 2 } });
  patchChem('cuo', { oxide: { type: 'basic', cation: 'Cu', charge: 2, color: '#16a34a' } });
  patchChem('agno3', { salt: { cation: 'Ag', cCharge: 1, anion: 'NO3', aCharge: 1, sol: 'tan' } });
  patchChem('nacl', { salt: { cation: 'Na', cCharge: 1, anion: 'Cl', aCharge: 1, sol: 'tan' } });
  patchChem('caco3', { salt: { cation: 'Ca', cCharge: 2, anion: 'CO3', aCharge: 2, sol: 'khong' } });
  patchChem('na2co3', { salt: { cation: 'Na', cCharge: 1, anion: 'CO3', aCharge: 2, sol: 'tan' } });
  patchChem('nahco3', { salt: { cation: 'Na', cCharge: 1, anion: 'HCO3', aCharge: 1, sol: 'tan' } });
  patchChem('cuso4', { salt: { cation: 'Cu', cCharge: 2, anion: 'SO4', aCharge: 2, sol: 'tan' } });
  patchChem('bacl2', { salt: { cation: 'Ba', cCharge: 2, anion: 'Cl', aCharge: 1, sol: 'tan' } });
  patchChem('na2so4', { salt: { cation: 'Na', cCharge: 1, anion: 'SO4', aCharge: 2, sol: 'tan' } });
  patchChem('fecl3', { salt: { cation: 'Fe', cCharge: 3, anion: 'Cl', aCharge: 1, sol: 'tan' } });
  patchChem('cucl2', { salt: { cation: 'Cu', cCharge: 2, anion: 'Cl', aCharge: 1, sol: 'tan' } });
  patchChem('ki', { salt: { cation: 'K', cCharge: 1, anion: 'I', aCharge: 1, sol: 'tan' } });
  patchChem('nh4cl', { salt: { cation: 'NH4', cCharge: 1, anion: 'Cl', aCharge: 1, sol: 'tan' } });
  patchChem('na2s2o3', { salt: { cation: 'Na', cCharge: 1, anion: 'S2O3', aCharge: 2, sol: 'tan' } });
  patchChem('sugar', { organic: { kind: 'sucrose' } });
  patchChem('starch', { organic: { kind: 'starch' } });

  function addAcid(id, formula, name, family, anion, charge, strong, extra){
    return addChem(Object.assign({
      id, formula, name, family, group: 'acid', state: 'dd',
      color: '#fef9c3', ph: strong ? 1 : 3, ghs: strong ? ['corrosion'] : ['irritant'], note: '',
      acid: { anion, charge, strong, organic: family === 'carboxylic' }
    }, extra || {}));
  }

  function addBase(id, formula, name, family, cation, charge, extra){
    const soluble = family === 'base-soluble';
    return addChem(Object.assign({
      id, formula, name, family, group: 'base',
      state: soluble ? 'dd' : 'rắn', color: '#f1f5f9', ph: soluble ? 13 : 9,
      ghs: soluble ? ['corrosion'] : ['irritant'], note: '',
      base: { cation, charge, weak: false, ampho: family === 'hydroxide-amphoteric' }
    }, extra || {}));
  }

  function addOxide(id, formula, name, family, meta, extra){
    return addChem(Object.assign({
      id, formula, name, family, group: 'oxide', state: 'rắn', color: '#f8fafc', ph: 7,
      ghs: ['irritant'], note: '', oxide: meta
    }, extra || {}));
  }

  function addSalt(id, formula, name, family, cation, cCharge, anion, aCharge, sol, extra){
    return addChem(Object.assign({
      id, formula, name, family,
      group: (anion === 'CO3' || anion === 'HCO3') ? 'carbonate' : 'salt',
      state: sol === 'khong' ? 'rắn' : 'dd', color: '#f8fafc', ph: 7, ghs: [], note: '',
      salt: { cation, cCharge, anion, aCharge, sol }
    }, extra || {}));
  }

  function addOrg(id, formula, name, family, kind, extra){
    return addChem(Object.assign({
      id, formula, name, family, group: 'organic', state: 'lỏng', color: '#f8fafc', ph: 7, ghs: [], note: '',
      organic: { kind }
    }, extra || {}));
  }

  // Acids
  addAcid('hfa', 'HF', 'Axit flohidric', 'acid-weak', 'F', 1, false, { ph: 2, color: '#f8fafc', ghs: ['toxic', 'corrosion'], note: 'Axit yếu nhưng ăn mòn thủy tinh; rất độc.' });
  addAcid('hbr', 'HBr', 'Axit bromhidric', 'acid-strong', 'Br', 1, true, { ph: 0.9, color: '#fef3c7', note: 'Axit mạnh, bay hơi mùi hắc.' });
  addAcid('hi', 'HI', 'Axit iođhidric', 'acid-strong', 'I', 1, true, { ph: 1, color: '#ede9fe', note: 'Axit mạnh, dễ bị oxi hóa.' });
  addAcid('h2s', 'H₂S', 'Axit sunfuhidric', 'acid-weak', 'S', 2, false, { state: 'khí', ph: 4.5, color: '#fef9c3', ghs: ['toxic', 'flammable'], note: 'Khí độc, mùi trứng thối; nguy hiểm trong không gian kín.' });
  addAcid('hclo3', 'HClO₃', 'Axit cloric', 'acid-strong', 'ClO3', 1, true, { ph: 1.2, color: '#f0fdf4', ghs: ['corrosion', 'oxidizer'] });
  addAcid('hclo4', 'HClO₄', 'Axit pecloric', 'acid-strong', 'ClO4', 1, true, { ph: 0.5, color: '#f8fafc', ghs: ['corrosion', 'oxidizer'], note: 'Axit rất mạnh và oxi hóa mạnh.' });
  addAcid('h3po4', 'H₃PO₄', 'Axit photphoric', 'acid-weak', 'PO4', 3, false, { ph: 2.1, color: '#f8fafc', note: 'Axit trung bình, phân li theo nấc.' });
  addAcid('hno3', 'HNO₃', 'Axit nitric', 'acid-strong', 'NO3', 1, true, { ph: 0.8, color: '#fef3c7', ghs: ['corrosion', 'oxidizer', 'toxic'], note: 'Axit mạnh, oxi hóa mạnh; hơi NO₂ độc.' });
  addAcid('h2so4l', 'H₂SO₄', 'Axit sunfuric loãng', 'acid-strong', 'SO4', 2, true, { ph: 1.5, color: '#f8fafc', note: 'Axit mạnh trong dung dịch loãng.' });
  addAcid('h2co3', 'H₂CO₃', 'Axit cacbonic', 'acid-weak', 'CO3', 2, false, { ph: 5.6, color: '#f0f9ff', note: 'Axit yếu, không bền; tồn tại trong nước có CO₂.' });
  addAcid('h2so3', 'H₂SO₃', 'Axit sunfurơ', 'acid-weak', 'SO3', 2, false, { ph: 2.8, color: '#f8fafc', note: 'Axit yếu, không bền; có tính khử.' });
  addAcid('hcooh', 'HCOOH', 'Axit fomic', 'carboxylic', 'HCOO', 1, false, { ph: 2.8, color: '#fef9c3', ghs: ['corrosion', 'toxic'], note: 'Axit cacboxylic đơn giản nhất; có tính khử.' });
  addAcid('c17h35cooh', 'C₁₇H₃₅COOH', 'Axit stearic', 'carboxylic', 'C17H35COO', 1, false, { state: 'rắn', ph: 4, color: '#f8fafc', ghs: [], note: 'Axit béo no, thành phần của chất béo.' });
  addAcid('c15h31cooh', 'C₁₅H₃₁COOH', 'Axit panmitic', 'carboxylic', 'C15H31COO', 1, false, { state: 'rắn', ph: 4, color: '#f8fafc', note: 'Axit béo no, phổ biến trong dầu thực vật.' });
  addAcid('c17h33cooh', 'C₁₇H₃₃COOH', 'Axit oleic', 'carboxylic', 'C17H33COO', 1, false, { ph: 3.8, color: '#fef3c7', note: 'Axit béo không no, có một liên kết đôi C=C.' });
  addAcid('h2c2o4', 'H₂C₂O₄', 'Axit oxalic', 'carboxylic', 'C2O4', 2, false, { state: 'rắn', ph: 2, color: '#f8fafc', ghs: ['toxic', 'corrosion'], note: 'Axit hữu cơ hai chức, độc.' });
  addAcid('c6h8o7', 'C₆H₈O₇', 'Axit xitric', 'carboxylic', 'C6H5O7', 3, false, { state: 'rắn', ph: 2.2, color: '#f8fafc', note: 'Axit hữu cơ ba chức, có trong chanh.' });
  addAcid('c3h6o3', 'C₃H₆O₃', 'Axit lactic', 'carboxylic', 'C3H5O3', 1, false, { ph: 2.5, color: '#fef9c3', note: 'Axit hữu cơ có trong sữa chua.' });
  addAcid('c6h5cooh', 'C₆H₅COOH', 'Axit benzoic', 'carboxylic', 'C6H5COO', 1, false, { state: 'rắn', ph: 3.2, color: '#f8fafc', note: 'Axit thơm, ít tan trong nước lạnh.' });
  addAcid('c7h6o3', 'C₇H₆O₃', 'Axit salixylic', 'carboxylic', 'C7H5O3', 1, false, { state: 'rắn', ph: 3, color: '#f8fafc', ghs: ['irritant'], note: 'Axit thơm, dùng tổng hợp aspirin.' });

  // Bases
  addBase('mgoh2', 'Mg(OH)₂', 'Magie hidroxit', 'base-insoluble', 'Mg', 2, { color: '#f8fafc', note: 'Bazơ không tan, dạng huyền phù trắng.' });
  addBase('aloh3', 'Al(OH)₃', 'Nhôm hidroxit', 'hydroxide-amphoteric', 'Al', 3, { color: '#f8fafc', note: 'Hiđroxit lưỡng tính: tan trong acid và kiềm mạnh.', base: { cation: 'Al', charge: 3, ampho: true, amphoAnion: 'AlO2', amphoCharge: 1 } });
  addBase('znoh2', 'Zn(OH)₂', 'Kẽm hidroxit', 'hydroxide-amphoteric', 'Zn', 2, { color: '#f8fafc', note: 'Hiđroxit lưỡng tính, tan trong kiềm dư.', base: { cation: 'Zn', charge: 2, ampho: true, amphoAnion: 'ZnO2', amphoCharge: 2 } });
  addBase('feoh2', 'Fe(OH)₂', 'Sắt(II) hidroxit', 'base-insoluble', 'Fe', 2, { color: '#bbf7d0', note: 'Kết tủa trắng xanh, dễ bị oxi hóa.' });
  addBase('feoh3', 'Fe(OH)₃', 'Sắt(III) hidroxit', 'base-insoluble', 'Fe', 3, { color: '#b45309', note: 'Kết tủa nâu đỏ đặc trưng.' });
  addBase('cuoh2', 'Cu(OH)₂', 'Đồng(II) hidroxit', 'base-insoluble', 'Cu', 2, { color: '#38bdf8', note: 'Kết tủa xanh lam; dùng nhận biết anđehit.' });
  addBase('croh3', 'Cr(OH)₃', 'Crom(III) hidroxit', 'hydroxide-amphoteric', 'Cr', 3, { color: '#4d7c0f', note: 'Hiđroxit lưỡng tính, màu lục xám.', base: { cation: 'Cr', charge: 3, ampho: true, amphoAnion: 'CrO2', amphoCharge: 1 } });
  addBase('mnoh2', 'Mn(OH)₂', 'Mangan(II) hidroxit', 'base-insoluble', 'Mn', 2, { color: '#f8fafc', note: 'Kết tủa nhạt, dễ bị oxi hóa trong không khí.' });
  addBase('pboh2', 'Pb(OH)₂', 'Chì(II) hidroxit', 'hydroxide-amphoteric', 'Pb', 2, { color: '#f8fafc', ghs: ['toxic'], note: 'Hiđroxit lưỡng tính, chứa chì độc.', base: { cation: 'Pb', charge: 2, ampho: true, amphoAnion: 'PbO2', amphoCharge: 2 } });
  addBase('nioh2', 'Ni(OH)₂', 'Niken(II) hidroxit', 'base-insoluble', 'Ni', 2, { color: '#86efac', ghs: ['toxic'], note: 'Kết tủa xanh lục.' });
  addBase('cooh2', 'Co(OH)₂', 'Coban(II) hidroxit', 'base-insoluble', 'Co', 2, { color: '#f9a8d4', note: 'Kết tủa hồng.' });
  addBase('cdoh2', 'Cd(OH)₂', 'Cadmi hidroxit', 'base-insoluble', 'Cd', 2, { color: '#f8fafc', ghs: ['toxic'], note: 'Hợp chất cadmi độc.' });

  // Oxides
  addOxide('na2o', 'Na₂O', 'Natri oxit', 'oxide-basic', { type: 'basic', cation: 'Na', charge: 1, hydroxide: 'NaOH' }, { color: '#f8fafc', ghs: ['corrosion'], note: 'Oxit bazơ mạnh, phản ứng mãnh liệt với nước.' });
  addOxide('k2o', 'K₂O', 'Kali oxit', 'oxide-basic', { type: 'basic', cation: 'K', charge: 1, hydroxide: 'KOH' }, { color: '#f8fafc', ghs: ['corrosion'], note: 'Oxit bazơ mạnh, hút ẩm.' });
  addOxide('bao', 'BaO', 'Bari oxit', 'oxide-basic', { type: 'basic', cation: 'Ba', charge: 2, hydroxide: 'Ba(OH)₂' }, { color: '#f8fafc', ghs: ['toxic', 'corrosion'], note: 'Oxit bazơ, hợp chất bari độc.' });
  addOxide('mgo', 'MgO', 'Magie oxit', 'oxide-basic', { type: 'basic', cation: 'Mg', charge: 2, hydroxide: 'Mg(OH)₂' }, { color: '#f8fafc', note: 'Oxit bazơ ít tan, chịu nhiệt cao.' });
  addOxide('feo', 'FeO', 'Sắt(II) oxit', 'oxide-basic', { type: 'basic', cation: 'Fe', charge: 2 }, { color: '#1f2937', note: 'Oxit bazơ màu đen.' });
  addOxide('fe2o3', 'Fe₂O₃', 'Sắt(III) oxit', 'oxide-basic', { type: 'basic', cation: 'Fe', charge: 3 }, { color: '#b45309', note: 'Oxit bazơ màu nâu đỏ (gỉ sắt).' });
  addOxide('fe3o4', 'Fe₃O₄', 'Sắt từ oxit', 'oxide-basic', { type: 'basic', cation: 'Fe', charge: 3 }, { color: '#1f2937', note: 'Oxit hỗn hợp FeO·Fe₂O₃, có từ tính.' });
  addOxide('hgo', 'HgO', 'Thủy ngân(II) oxit', 'oxide-basic', { type: 'basic', cation: 'Hg', charge: 2 }, { color: '#dc2626', ghs: ['toxic'], note: 'Oxit kim loại nặng, rất độc.' });
  addOxide('ag2o', 'Ag₂O', 'Bạc oxit', 'oxide-basic', { type: 'basic', cation: 'Ag', charge: 1 }, { color: '#475569', note: 'Oxit bazơ không tan, kém bền.' });
  addOxide('mno', 'MnO', 'Mangan(II) oxit', 'oxide-basic', { type: 'basic', cation: 'Mn', charge: 2 }, { color: '#4b5563', note: 'Oxit bazơ màu xám lục.' });
  addOxide('nio', 'NiO', 'Niken(II) oxit', 'oxide-basic', { type: 'basic', cation: 'Ni', charge: 2 }, { color: '#4d7c0f', ghs: ['toxic'], note: 'Oxit bazơ màu xanh lục.' });
  addOxide('coo', 'CoO', 'Coban(II) oxit', 'oxide-basic', { type: 'basic', cation: 'Co', charge: 2 }, { color: '#1e3a8a', note: 'Oxit bazơ màu xám xanh.' });
  addOxide('so2', 'SO₂', 'Lưu huỳnh đioxit', 'oxide-acidic', { type: 'acidic', anion: 'SO3', charge: 2, acidFormula: 'H₂SO₃' }, { state: 'khí', color: '#fef9c3', ghs: ['toxic', 'irritant'], note: 'Khí mùi hắc, gây mưa acid; độc đường hô hấp.' });
  addOxide('so3', 'SO₃', 'Lưu huỳnh trioxit', 'oxide-acidic', { type: 'acidic', anion: 'SO4', charge: 2, acidFormula: 'H₂SO₄' }, { state: 'lỏng', color: '#f8fafc', ghs: ['corrosion'], note: 'Phản ứng với nước rất mạnh tạo H₂SO₄.' });
  addOxide('p2o5', 'P₂O₅', 'Điphotpho pentaoxit', 'oxide-acidic', { type: 'acidic', anion: 'PO4', charge: 3, acidFormula: 'H₃PO₄' }, { color: '#f8fafc', ghs: ['corrosion'], note: 'Hút ẩm mạnh, tạo H₃PO₄ với nước.' });
  addOxide('n2o5', 'N₂O₅', 'Đinitơ pentaoxit', 'oxide-acidic', { type: 'acidic', anion: 'NO3', charge: 1, acidFormula: 'HNO₃' }, { color: '#f8fafc', ghs: ['corrosion', 'oxidizer'], note: 'Tạo HNO₃ với nước; không bền.' });
  addOxide('co2', 'CO₂', 'Cacbon đioxit', 'oxide-acidic', { type: 'acidic', anion: 'CO3', charge: 2, acidFormula: 'H₂CO₃' }, { state: 'khí', color: '#e2e8f0', note: 'Khí không màu, tạo acid yếu với nước; không duy trì cháy.' });
  addOxide('sio2', 'SiO₂', 'Silic đioxit', 'oxide-acidic', { type: 'acidic', anion: 'SiO3', charge: 2, acidFormula: 'H₂SiO₃' }, { color: '#e2e8f0', note: 'Oxit acid, không tan trong nước; thành phần chính của cát.' });
  addOxide('no2', 'NO₂', 'Nitơ đioxit', 'oxide-acidic', { type: 'acidic', anion: 'NO3', charge: 1, acidFormula: 'HNO₃', mixed: true }, { state: 'khí', color: '#b45309', ghs: ['toxic', 'oxidizer'], note: 'Khí nâu đỏ độc, gây mưa acid.' });
  addOxide('cro3', 'CrO₃', 'Crom(VI) oxit', 'oxide-acidic', { type: 'acidic', anion: 'CrO4', charge: 2, acidFormula: 'H₂CrO₄' }, { color: '#b91c1c', ghs: ['toxic', 'corrosion', 'oxidizer'], note: 'Chất oxi hóa mạnh, rất độc và gây ung thư.' });
  addOxide('al2o3', 'Al₂O₃', 'Nhôm oxit', 'oxide-amphoteric', { type: 'amphoteric', cation: 'Al', charge: 3, amphoAnion: 'AlO2', amphoCharge: 1 }, { color: '#f8fafc', note: 'Oxit lưỡng tính, rất bền (corundum).' });
  addOxide('zno', 'ZnO', 'Kẽm oxit', 'oxide-amphoteric', { type: 'amphoteric', cation: 'Zn', charge: 2, amphoAnion: 'ZnO2', amphoCharge: 2 }, { color: '#f8fafc', note: 'Oxit lưỡng tính, màu trắng.' });
  addOxide('cr2o3', 'Cr₂O₃', 'Crom(III) oxit', 'oxide-amphoteric', { type: 'amphoteric', cation: 'Cr', charge: 3, amphoAnion: 'CrO2', amphoCharge: 1 }, { color: '#166534', note: 'Oxit lưỡng tính, màu lục.' });
  addOxide('pbo', 'PbO', 'Chì(II) oxit', 'oxide-amphoteric', { type: 'amphoteric', cation: 'Pb', charge: 2, amphoAnion: 'PbO2', amphoCharge: 2 }, { color: '#eab308', ghs: ['toxic'], note: 'Oxit lưỡng tính, chứa chì độc.' });
  addOxide('sno', 'SnO', 'Thiếc(II) oxit', 'oxide-amphoteric', { type: 'amphoteric', cation: 'Sn', charge: 2, amphoAnion: 'SnO2', amphoCharge: 2 }, { color: '#1f2937', note: 'Oxit lưỡng tính màu nâu đen.' });
  addOxide('beo', 'BeO', 'Beri oxit', 'oxide-amphoteric', { type: 'amphoteric', cation: 'Be', charge: 2, amphoAnion: 'BeO2', amphoCharge: 2 }, { color: '#f8fafc', ghs: ['toxic'], note: 'Oxit lưỡng tính; bụi beri rất độc.' });
  addOxide('coox', 'CO', 'Cacbon monoxit', 'oxide-neutral', { type: 'neutral' }, { state: 'khí', color: '#e2e8f0', ghs: ['toxic', 'flammable'], note: 'Khí độc, không màu, không mùi; không tạo muối với kiềm.' });
  addOxide('noox', 'NO', 'Nitơ monoxit', 'oxide-neutral', { type: 'neutral' }, { state: 'khí', color: '#e2e8f0', ghs: ['toxic', 'oxidizer'], note: 'Khí không màu, dễ hóa nâu trong không khí.' });
  addOxide('n2o', 'N₂O', 'Đinitơ oxit', 'oxide-neutral', { type: 'neutral' }, { state: 'khí', color: '#e2e8f0', note: 'Khí gây cười, dùng trong y tế; không tạo muối với kiềm.' });

  // Salts
  addSalt('kcl', 'KCl', 'Kali clorua', 'salt-neutral', 'K', 1, 'Cl', 1, 'tan', { ph: 7, note: 'Muối tan, phân li thành K⁺ và Cl⁻.' });
  addSalt('cacl2', 'CaCl₂', 'Canxi clorua', 'salt-neutral', 'Ca', 2, 'Cl', 1, 'tan', { ph: 7, note: 'Muối tan, hút ẩm mạnh.' });
  addSalt('mgcl2', 'MgCl₂', 'Magie clorua', 'salt-neutral', 'Mg', 2, 'Cl', 1, 'tan', { ph: 7, note: 'Muối tan, có vị đắng.' });
  addSalt('alcl3', 'AlCl₃', 'Nhôm clorua', 'salt-neutral', 'Al', 3, 'Cl', 1, 'tan', { ph: 3, note: 'Muối tan, thủy phân tạo môi trường acid yếu.' });
  addSalt('fecl2', 'FeCl₂', 'Sắt(II) clorua', 'salt-neutral', 'Fe', 2, 'Cl', 1, 'tan', { color: '#bbf7d0', ph: 5, note: 'Dung dịch lục nhạt, dễ bị oxi hóa.' });
  addSalt('zncl2', 'ZnCl₂', 'Kẽm clorua', 'salt-neutral', 'Zn', 2, 'Cl', 1, 'tan', { ph: 6, note: 'Muối tan, dùng hàn kim loại.' });
  addSalt('agcl', 'AgCl', 'Bạc clorua', 'salt-neutral', 'Ag', 1, 'Cl', 1, 'khong', { color: '#f8fafc', ghs: ['irritant'], note: 'Kết tủa trắng, hóa sẫm ngoài ánh sáng.' });
  addSalt('k2so4', 'K₂SO₄', 'Kali sunfat', 'salt-neutral', 'K', 1, 'SO4', 2, 'tan', { ph: 7, note: 'Muối tan, dùng làm phân kali.' });
  addSalt('caso4', 'CaSO₄', 'Canxi sunfat', 'salt-neutral', 'Ca', 2, 'SO4', 2, 'it', { ph: 7, note: 'Ít tan, thành phần thạch cao.' });
  addSalt('mgso4', 'MgSO₄', 'Magie sunfat', 'salt-neutral', 'Mg', 2, 'SO4', 2, 'tan', { ph: 7, note: 'Muối tan, gọi là muối Epsom.' });
  addSalt('al2so43', 'Al₂(SO₄)₃', 'Nhôm sunfat', 'salt-neutral', 'Al', 3, 'SO4', 2, 'tan', { ph: 3, note: 'Muối tan, dùng xử lý nước.' });
  addSalt('feso4', 'FeSO₄', 'Sắt(II) sunfat', 'salt-neutral', 'Fe', 2, 'SO4', 2, 'tan', { color: '#bbf7d0', ph: 5, note: 'Muối xanh lục, dễ bị oxi hóa.' });
  addSalt('fe2so43', 'Fe₂(SO₄)₃', 'Sắt(III) sunfat', 'salt-neutral', 'Fe', 3, 'SO4', 2, 'tan', { color: '#d97706', ph: 2.5, note: 'Muối vàng nâu, thủy phân acid.' });
  addSalt('znso4', 'ZnSO₄', 'Kẽm sunfat', 'salt-neutral', 'Zn', 2, 'SO4', 2, 'tan', { ph: 6, note: 'Muối tan, dùng bổ sung kẽm.' });
  addSalt('baso4', 'BaSO₄', 'Bari sunfat', 'salt-neutral', 'Ba', 2, 'SO4', 2, 'khong', { color: '#f8fafc', ghs: ['toxic'], note: 'Kết tủa trắng không tan; dùng cản quang X-quang.' });
  addSalt('k2co3', 'K₂CO₃', 'Kali cacbonat', 'salt-neutral', 'K', 1, 'CO3', 2, 'tan', { ph: 11, ghs: ['irritant'], note: 'Muối tan, có tính bazơ.' });
  addSalt('mgco3', 'MgCO₃', 'Magie cacbonat', 'salt-neutral', 'Mg', 2, 'CO3', 2, 'khong', { color: '#f8fafc', note: 'Muối không tan, thành phần đá magie.' });
  addSalt('baco3', 'BaCO₃', 'Bari cacbonat', 'salt-neutral', 'Ba', 2, 'CO3', 2, 'khong', { color: '#f8fafc', ghs: ['toxic'], note: 'Kết tủa trắng, độc do chứa bari.' });
  addSalt('khco3', 'KHCO₃', 'Kali hidrocacbonat', 'salt-acid', 'K', 1, 'HCO3', 1, 'tan', { ph: 8.3, note: 'Muối acid, sinh CO₂ với acid.' });
  addSalt('nano3', 'NaNO₃', 'Natri nitrat', 'salt-neutral', 'Na', 1, 'NO3', 1, 'tan', { ph: 7, ghs: ['oxidizer'], note: 'Chất oxi hóa; không đun nóng trong bình kín.' });
  addSalt('kno3', 'KNO₃', 'Kali nitrat', 'salt-neutral', 'K', 1, 'NO3', 1, 'tan', { ph: 7, ghs: ['oxidizer'], note: 'Chất oxi hóa, dùng làm phân bón.' });
  addSalt('cano32', 'Ca(NO₃)₂', 'Canxi nitrat', 'salt-neutral', 'Ca', 2, 'NO3', 1, 'tan', { ph: 7, ghs: ['oxidizer'], note: 'Muối tan, có tính oxi hóa.' });
  addSalt('cuno32', 'Cu(NO₃)₂', 'Đồng(II) nitrat', 'salt-neutral', 'Cu', 2, 'NO3', 1, 'tan', { color: '#38bdf8', ph: 4, ghs: ['oxidizer', 'irritant'], note: 'Dung dịch xanh lam, oxi hóa mạnh khi đun.' });
  addSalt('feno33', 'Fe(NO₃)₃', 'Sắt(III) nitrat', 'salt-neutral', 'Fe', 3, 'NO3', 1, 'tan', { color: '#d97706', ph: 2, ghs: ['oxidizer', 'corrosion'], note: 'Dung dịch vàng nâu, thủy phân acid.' });
  addSalt('nh4no3', 'NH₄NO₃', 'Amoni nitrat', 'salt-neutral', 'NH4', 1, 'NO3', 1, 'tan', { ph: 5, ghs: ['oxidizer', 'irritant'], note: 'Chất oxi hóa; không đun nóng hay đóng kín.' });
  addSalt('na3po4', 'Na₃PO₄', 'Natri photphat', 'salt-neutral', 'Na', 1, 'PO4', 3, 'tan', { ph: 12, ghs: ['irritant'], note: 'Muối tan, có tính bazơ mạnh.' });
  addSalt('ca3po42', 'Ca₃(PO₄)₂', 'Canxi photphat', 'salt-neutral', 'Ca', 2, 'PO4', 3, 'khong', { color: '#f8fafc', note: 'Muối không tan, thành phần xương và phân lân.' });
  addSalt('cah2po42', 'Ca(H₂PO₄)₂', 'Canxi đihidrophotphat', 'salt-acid', 'Ca', 2, 'H2PO4', 1, 'tan', { ph: 3, note: 'Muối acid, thành phần phân superphotphat.' });
  addSalt('k2cr2o7', 'K₂Cr₂O₇', 'Kali đicromat', 'salt-neutral', 'K', 1, 'Cr2O7', 2, 'tan', { color: '#ea580c', ph: 4, ghs: ['toxic', 'oxidizer', 'corrosion'], note: 'Chất oxi hóa mạnh, rất độc và gây ung thư.' });

  addChem({ id: 'tollens', formula: '[Ag(NH₃)₂]OH', name: 'Thuốc thử Tollens', family: 'oxidizer', group: 'oxidizer', state: 'dd', color: '#f8fafc', ph: 11, ghs: ['corrosion', 'toxic'], note: 'Thuốc thử nhận biết anđehit / glucozơ (phản ứng tráng bạc).' });
  addChem({ id: 'caocl2', formula: 'CaOCl₂', name: 'Clorua vôi', family: 'oxidizer', group: 'oxidizer', state: 'rắn', color: '#ecfccb', ph: 10, ghs: ['corrosion', 'oxidizer', 'toxic'], note: 'Chất oxi hóa, tẩy trắng và khử trùng; không trộn với acid.' });
  addChem({ id: 'cacl2o2', formula: 'Ca(ClO)₂', name: 'Canxi hipoclorit', family: 'oxidizer', group: 'oxidizer', state: 'rắn', color: '#ecfccb', ph: 10, ghs: ['corrosion', 'oxidizer'], note: 'Chất oxi hóa, thành phần bột tẩy.' });
  addChem({ id: 'phenchua', formula: 'KAl(SO₄)₂·12H₂O', name: 'Phèn chua', family: 'salt-neutral', group: 'salt', state: 'rắn', color: '#f8fafc', ph: 4, ghs: ['irritant'], note: 'Muối kép, tan trong nước, dùng làm trong nước.' });

  // Hydrocarbons
  addOrg('ch4', 'CH₄', 'Metan', 'hydrocarbon-alkane', 'alkane', { state: 'khí', ghs: ['flammable'], color: '#e2e8f0', note: 'Khí tự nhiên, cháy tỏa nhiều nhiệt.' });
  addOrg('c2h6', 'C₂H₆', 'Etan', 'hydrocarbon-alkane', 'alkane', { state: 'khí', ghs: ['flammable'], color: '#e2e8f0', note: 'Ankan nhẹ, có trong khí dầu mỏ.' });
  addOrg('c3h8', 'C₃H₈', 'Propan', 'hydrocarbon-alkane', 'alkane', { state: 'khí', ghs: ['flammable'], color: '#e2e8f0', note: 'Khí hóa lỏng (LPG), dễ cháy.' });
  addOrg('c4h10', 'C₄H₁₀', 'Butan', 'hydrocarbon-alkane', 'alkane', { state: 'khí', ghs: ['flammable'], color: '#e2e8f0', note: 'Khí hóa lỏng, dùng trong bật lửa.' });
  addOrg('c5h12', 'C₅H₁₂', 'Pentan', 'hydrocarbon-alkane', 'alkane', { ghs: ['flammable'], color: '#fef9c3', note: 'Ankan lỏng dễ bay hơi.' });
  addOrg('c6h14', 'C₆H₁₄', 'Hexan', 'hydrocarbon-alkane', 'alkane', { ghs: ['flammable'], color: '#fef9c3', note: 'Dung môi không phân cực, dễ cháy.' });
  addOrg('c2h4', 'C₂H₄', 'Etilen', 'hydrocarbon-alkene', 'alkene', { state: 'khí', ghs: ['flammable'], color: '#e2e8f0', note: 'Anken đơn giản nhất; làm mất màu nước brom.' });
  addOrg('c3h6', 'C₃H₆', 'Propilen', 'hydrocarbon-alkene', 'alkene', { state: 'khí', ghs: ['flammable'], color: '#e2e8f0', note: 'Nguyên liệu tổng hợp polipropilen.' });
  addOrg('c4h6', 'C₄H₆', 'Butađien', 'hydrocarbon-alkene', 'diene', { state: 'khí', ghs: ['flammable'], color: '#e2e8f0', note: 'Ankađien liên hợp, nguyên liệu cao su buna.' });
  addOrg('c5h8', 'C₅H₈', 'Isopren', 'hydrocarbon-alkene', 'diene', { ghs: ['flammable'], color: '#fef9c3', note: 'Ankađien, đơn vị của cao su tự nhiên.' });
  addOrg('c2h2', 'C₂H₂', 'Axetilen', 'hydrocarbon-alkyne', 'alkyne', { state: 'khí', ghs: ['flammable'], color: '#e2e8f0', note: 'Ankin dùng trong hàn cắt kim loại.' });
  addOrg('c6h6', 'C₆H₆', 'Benzen', 'hydrocarbon-arene', 'arene', { ghs: ['flammable', 'toxic'], color: '#fef9c3', note: 'Dung môi thơm, độc; gây ung thư.' });
  addOrg('c7h8', 'C₇H₈', 'Toluen', 'hydrocarbon-arene', 'arene', { ghs: ['flammable', 'toxic'], color: '#fef9c3', note: 'Dung môi thơm, ít độc hơn benzen.' });
  addOrg('c8h10', 'C₈H₁₀', 'Xylen', 'hydrocarbon-arene', 'arene', { ghs: ['flammable', 'toxic'], color: '#fef9c3', note: 'Hỗn hợp ba đồng phân thơm.' });
  addOrg('c8h8', 'C₈H₈', 'Stiren', 'hydrocarbon-arene', 'arene', { ghs: ['flammable', 'irritant'], color: '#fef9c3', note: 'Nguyên liệu trùng hợp tạo polistiren.' });
  addOrg('c10h8', 'C₁₀H₈', 'Naphtalen', 'hydrocarbon-arene', 'arene', { state: 'rắn', ghs: ['flammable', 'toxic'], color: '#f8fafc', note: 'Chất rắn thơm, thăng hoa; có mùi băng phiến.' });

  // Halogen derivatives
  addOrg('ch3cl', 'CH₃Cl', 'Clorometan', 'halide-organic', 'halide', { state: 'khí', ghs: ['flammable', 'toxic'], color: '#e2e8f0', note: 'Dẫn xuất halogen dạng khí.' });
  addOrg('ch2cl2', 'CH₂Cl₂', 'Điclorometan', 'halide-organic', 'halide', { ghs: ['toxic', 'irritant'], color: '#f8fafc', note: 'Dung môi hữu cơ, bay hơi độc.' });
  addOrg('chcl3', 'CHCl₃', 'Clorofom', 'halide-organic', 'halide', { ghs: ['toxic', 'irritant'], color: '#f8fafc', note: 'Chất lỏng không màu, hơi độc; tránh ánh sáng.' });
  addOrg('ccl4', 'CCl₄', 'Cacbon tetraclorua', 'halide-organic', 'halide', { ghs: ['toxic'], color: '#f8fafc', note: 'Dung môi không cháy nhưng độc với gan.' });
  addOrg('c2h3cl', 'C₂H₃Cl', 'Vinyl clorua', 'halide-organic', 'halide', { state: 'khí', ghs: ['flammable', 'toxic'], color: '#e2e8f0', note: 'Nguyên liệu trùng hợp tạo PVC.' });
  addOrg('c2h5br', 'C₂H₅Br', 'Etyl bromua', 'halide-organic', 'halide', { ghs: ['flammable', 'irritant'], color: '#fef3c7', note: 'Chất lỏng dễ bay hơi.' });

  // Alcohols / phenol / ether
  addOrg('ch3oh', 'CH₃OH', 'Metanol', 'alcohol', 'alcohol', { ghs: ['flammable', 'toxic'], color: '#f8fafc', note: 'Ancol độc, uống vào gây mù.' });
  addOrg('c2h5oh', 'C₂H₅OH', 'Etanol', 'alcohol', 'alcohol', { ghs: ['flammable'], color: '#f8fafc', note: 'Ancol thông dụng, dễ cháy.' });
  addOrg('c3h7oh', 'C₃H₇OH', 'Propan-1-ol', 'alcohol', 'alcohol', { ghs: ['flammable'], color: '#f8fafc', note: 'Ancol bậc I, tan tốt trong nước.' });
  addOrg('c2h6o2', 'C₂H₆O₂', 'Etylen glicol', 'alcohol', 'alcohol', { ghs: ['toxic', 'irritant'], color: '#f8fafc', note: 'Ancol hai chức, độc; dùng làm chất chống đông.' });
  addOrg('c3h8o3', 'C₃H₈O₃', 'Glixerol', 'alcohol', 'alcohol', { color: '#f8fafc', note: 'Ancol ba chức, tạo phức xanh với Cu(OH)₂.' });
  addOrg('c6h5oh', 'C₆H₅OH', 'Phenol', 'phenol', 'phenol', { state: 'rắn', ghs: ['toxic', 'corrosion'], color: '#f8fafc', note: 'Tinh thể không màu, độc, có tính acid yếu.' });
  addOrg('c2h5oc2h5', '(C₂H₅)₂O', 'Đietyl ete', 'ether', 'ether', { ghs: ['flammable', 'irritant'], color: '#f8fafc', note: 'Dung môi bay hơi, rất dễ cháy.' });

  // Aldehydes / ketones
  addOrg('hcho', 'HCHO', 'Fomanđehit', 'aldehyde', 'aldehyde', { state: 'khí', ghs: ['toxic', 'flammable'], color: '#e2e8f0', note: 'Andehit đơn giản nhất; dung dịch formalin độc.' });
  addOrg('ch3cho', 'CH₃CHO', 'Axetanđehit', 'aldehyde', 'aldehyde', { ghs: ['flammable', 'irritant'], color: '#f8fafc', note: 'Andehit axetic, tham gia phản ứng tráng bạc.' });
  addOrg('ch3coch3', 'CH₃COCH₃', 'Axeton', 'ketone', 'ketone', { ghs: ['flammable', 'irritant'], color: '#f8fafc', note: 'Xeton đơn giản nhất, dung môi dễ cháy.' });

  // Esters and lipids
  addOrg('ch3cooc2h5', 'CH₃COOC₂H₅', 'Etyl axetat', 'ester', 'ester', { ghs: ['flammable'], color: '#f8fafc', note: 'Este có mùi thơm nhẹ, dễ bay hơi.' });
  addOrg('ch3cooc5h11', 'CH₃COOC₅H₁₁', 'Isoamyl axetat', 'ester', 'ester', { ghs: ['flammable'], color: '#f8fafc', note: 'Este có mùi chuối chín.' });
  addOrg('tristearin', 'C₅₇H₁₁₀O₆', 'Tristearin', 'lipid', 'lipid', { state: 'rắn', color: '#f8fafc', note: 'Chất béo no (este của glixerol và axit stearic).' });
  addOrg('tripanmitin', 'C₅₁H₉₈O₆', 'Tripanmitin', 'lipid', 'lipid', { state: 'rắn', color: '#f8fafc', note: 'Chất béo no, có trong mỡ động vật.' });
  addOrg('triolein', 'C₅₇H₁₀₄O₆', 'Triolein', 'lipid', 'lipid', { color: '#fef3c7', note: 'Chất béo không no, có trong dầu thực vật.' });

  // Carbohydrates
  addOrg('glucose', 'C₆H₁₂O₆', 'Glucozơ', 'carbohydrate-mono', 'glucose', { state: 'rắn', color: '#f8fafc', note: 'Đường đơn khử, có phản ứng tráng bạc.' });
  addOrg('fructose', 'C₆H₁₂O₆', 'Fructozơ', 'carbohydrate-mono', 'fructose', { state: 'rắn', color: '#f8fafc', note: 'Đường đơn có vị ngọt hơn glucozơ.' });
  addOrg('maltose', 'C₁₂H₂₂O₁₁', 'Mantozơ', 'carbohydrate-di', 'maltose', { state: 'rắn', color: '#f8fafc', note: 'Đường đôi khử, thủy phân tạo glucozơ.' });
  addOrg('cellulose', '(C₆H₁₀O₅)ₙ', 'Xenlulozơ', 'carbohydrate-poly', 'cellulose', { state: 'rắn', color: '#f8fafc', note: 'Polisaccarit cấu trúc, thành phần thành tế bào thực vật.' });

  // Amines
  addOrg('ch3nh2', 'CH₃NH₂', 'Metylamin', 'amine', 'amine', { group: 'base', state: 'khí', ghs: ['flammable', 'toxic'], base: { cation: 'CH3NH3', charge: 1, weak: true }, color: '#e2e8f0', note: 'Amin bậc I, mùi khai, có tính bazơ.' });
  addOrg('c2h7n', 'C₂H₇N', 'Đimetylamin', 'amine', 'amine', { group: 'base', state: 'khí', ghs: ['flammable', 'toxic'], base: { cation: 'C2H7NH', charge: 1, weak: true }, color: '#e2e8f0', note: 'Amin bậc II, có tính bazơ.' });
  addOrg('c3h9n', 'C₃H₉N', 'Trimetylamin', 'amine', 'amine', { group: 'base', state: 'khí', ghs: ['flammable', 'toxic'], base: { cation: 'C3H9NH', charge: 1, weak: true }, color: '#e2e8f0', note: 'Amin bậc III, mùi tanh.' });
  addOrg('c2h5nh2', 'C₂H₅NH₂', 'Etylamin', 'amine', 'amine', { group: 'base', state: 'khí', ghs: ['flammable', 'toxic'], base: { cation: 'C2H5NH3', charge: 1, weak: true }, color: '#e2e8f0', note: 'Amin bậc I, tan tốt trong nước.' });
  addOrg('c6h5nh2', 'C₆H₅NH₂', 'Anilin', 'amine', 'amine', { group: 'base', ghs: ['toxic'], base: { cation: 'C6H5NH3', charge: 1, weak: true }, color: '#fef9c3', note: 'Amin thơm, ít tan, độc; tạo kết tủa với nước brom.' });

  // Amino acids
  addOrg('glycine', 'H₂NCH₂COOH', 'Glyxin (axit aminoaxetic)', 'aminoacid', 'aminoacid', { state: 'rắn', color: '#f8fafc', acid: { anion: 'NH2CH2COO', charge: 1, strong: false }, base: { cation: 'NH3CH2COOH', charge: 1, weak: true }, note: 'Amino axit đơn giản nhất, lưỡng tính.' });
  addOrg('alanine', 'CH₃CH(NH₂)COOH', 'Alanin', 'aminoacid', 'aminoacid', { state: 'rắn', color: '#f8fafc', acid: { anion: 'CH3CH(NH2)COO', charge: 1, strong: false }, base: { cation: 'CH3CH(NH3)COOH', charge: 1, weak: true }, note: 'Amino axit lưỡng tính.' });
  addOrg('valine', '(CH₃)₂CHCH(NH₂)COOH', 'Valin', 'aminoacid', 'aminoacid', { state: 'rắn', color: '#f8fafc', acid: { anion: 'C4H8(NH2)COO', charge: 1, strong: false }, base: { cation: 'C4H8(NH3)COOH', charge: 1, weak: true }, note: 'Amino axit thiết yếu.' });
  addOrg('lysin', 'H₂N(CH₂)₄CH(NH₂)COOH', 'Lysin', 'aminoacid', 'aminoacid', { state: 'rắn', color: '#f8fafc', acid: { anion: 'C5H12(NH2)COO', charge: 1, strong: false }, base: { cation: 'C5H12(NH3)COOH', charge: 2, weak: true }, note: 'Amino axit có hai nhóm amin, tính bazơ mạnh hơn.' });
  addOrg('glutamic', 'HOOC(CH₂)₂CH(NH₂)COOH', 'Axit glutamic', 'aminoacid', 'aminoacid', { state: 'rắn', color: '#f8fafc', acid: { anion: 'C4H7(NH2)COO2', charge: 2, strong: false }, base: { cation: 'C4H8(NH3)(COOH)2', charge: 1, weak: true }, note: 'Amino axit hai nhóm cacboxyl, tính acid hơn.' });

  // Peptide / protein
  addOrg('glygly', 'H₂NCH₂CONHCH₂COOH', 'Gly-Gly (đipeptit)', 'peptide', 'peptide', { state: 'rắn', color: '#f8fafc', note: 'Đipeptit tạo từ hai phân tử glyxin.' });
  addOrg('albumin', 'Protein', 'Albumin (lòng trắng trứng)', 'protein', 'protein', { state: 'rắn', color: '#f8fafc', note: 'Protein tan trong nước, bị đông tụ khi đun nóng.' });

  // Polymers
  addOrg('pe', '(C₂H₄)ₙ', 'Polietilen (PE)', 'polymer-plastic', 'polyolefin', { state: 'rắn', color: '#f8fafc', note: 'Chất dẻo phổ biến, bền với acid và kiềm.' });
  addOrg('pp', '(C₃H₆)ₙ', 'Polipropilen (PP)', 'polymer-plastic', 'polyolefin', { state: 'rắn', color: '#f8fafc', note: 'Chất dẻo nhẹ, chịu nhiệt tốt hơn PE.' });
  addOrg('pvc', '(C₂H₃Cl)ₙ', 'Polivinyl clorua (PVC)', 'polymer-plastic', 'halopolymer', { state: 'rắn', color: '#f8fafc', ghs: ['irritant'], note: 'Chất dẻo chứa clo; gia công ở nhiệt độ cao sinh HCl.' });
  addOrg('ps', '(C₈H₈)ₙ', 'Polistiren (PS)', 'polymer-plastic', 'polyarene', { state: 'rắn', color: '#f8fafc', note: 'Chất dẻo trong suốt, dễ gia công.' });
  addOrg('caosubuna', '(C₄H₆)ₙ', 'Cao su buna', 'polymer-rubber', 'rubber', { state: 'rắn', color: '#fef3c7', note: 'Cao su tổng hợp từ butađien, có liên kết đôi.' });
  addOrg('caosuisopren', '(C₅H₈)ₙ', 'Cao su isopren', 'polymer-rubber', 'rubber', { state: 'rắn', color: '#fef3c7', note: 'Cao su tổng hợp cấu trúc giống cao su tự nhiên.' });
  addOrg('nilon6', '(C₆H₁₁NO)ₙ', 'Tơ nilon-6', 'polymer-fiber', 'polyamide', { state: 'rắn', color: '#f8fafc', note: 'Tơ poliamit, bền và dai.' });
  addOrg('nilon66', '(C₁₂H₂₂N₂O₂)ₙ', 'Tơ nilon-6,6', 'polymer-fiber', 'polyamide', { state: 'rắn', color: '#f8fafc', note: 'Tơ poliamit từ axit adipic và hexametylenđiamin.' });
  addOrg('capron', '(C₆H₁₁NO)ₙ', 'Tơ capron', 'polymer-fiber', 'polyamide', { state: 'rắn', color: '#f8fafc', note: 'Tơ poliamit, thường gọi chung với nilon-6.' });
  addOrg('lapsan', '(C₁₀H₈O₄)ₙ', 'Tơ lapsan', 'polymer-fiber', 'polyester', { state: 'rắn', color: '#f8fafc', note: 'Tơ polieste, bền với nhiệt.' });
  addOrg('nitron', '(C₃H₃N)ₙ', 'Tơ nitron', 'polymer-fiber', 'polyacrylonitrile', { state: 'rắn', color: '#f8fafc', note: 'Tơ tổng hợp từ acrilonitrin.' });

  addChem({ id: 'radsrc', name: 'Nguồn phóng xạ kín (mô phỏng)', formula: '☢', family: 'hazard-radioactive', group: 'hazard', state: 'rắn', color: '#facc15', ghs: ['radioactive'], hazard: 'radioactive', note: 'Nguồn kín giả lập để học cách phòng ngừa phóng xạ.' });
  addChem({ id: 'cs137', name: 'Cesi-137 (nguồn kín mô phỏng)', formula: '¹³⁷Cs', family: 'hazard-radioactive', group: 'hazard', state: 'rắn', color: '#facc15', ghs: ['radioactive', 'toxic'], hazard: 'radioactive', note: 'Mô phỏng nhận diện nguồn kín; không thao tác với nguồn thật.' });
  addChem({ id: 'co60', name: 'Coban-60 (nguồn kín mô phỏng)', formula: '⁶⁰Co', family: 'hazard-radioactive', group: 'hazard', state: 'rắn', color: '#fbbf24', ghs: ['radioactive', 'toxic'], hazard: 'radioactive', note: 'Mô phỏng giáo dục về cảnh báo và khoảng cách an toàn.' });
  addChem({ id: 'u235', name: 'Urani-235 (mô phỏng)', formula: '²³⁵U', family: 'hazard-radioactive', group: 'hazard', state: 'rắn', color: '#86efac', ghs: ['radioactive', 'toxic'], hazard: 'radioactive', note: 'Chỉ minh họa nhận diện nguy cơ; không mô phỏng phản ứng dây chuyền.' });
  addChem({ id: 'pu239', name: 'Plutoni-239 (mô phỏng)', formula: '²³⁹Pu', family: 'hazard-radioactive', group: 'hazard', state: 'rắn', color: '#fca5a5', ghs: ['radioactive', 'toxic'], hazard: 'radioactive', note: 'Mô phỏng an toàn; không cung cấp dữ liệu chế tạo hoặc xử lý thực tế.' });
  addChem({ id: 'nukesim', name: 'Bom hạt nhân (mô phỏng giáo dục)', formula: 'NUCLEAR SIM', family: 'hazard-nuclear', group: 'hazard', state: 'rắn', color: '#f87171', ghs: ['radioactive', 'heat'], hazard: 'nuclear', note: 'Mô phỏng khái niệm nguy hiểm; không mô tả cấu tạo, kích nổ hay quy mô thật.' });
  addChem({ id: 'explosivesim', name: 'Thiết bị nổ (mô phỏng giáo dục)', formula: 'BLAST SIM', family: 'hazard-explosive', group: 'hazard', state: 'rắn', color: '#fb923c', ghs: ['heat'], hazard: 'explosive', note: 'Mô hình minh họa sóng xung kích; không chứa công thức hay hướng dẫn chế tạo.' });
  addChem({ id: 'dirtybomb', name: 'Bom bẩn (mô phỏng giáo dục)', formula: 'RADIANT SIM', family: 'hazard-nuclear', group: 'hazard', state: 'rắn', color: '#facc15', ghs: ['radioactive', 'heat'], hazard: 'dirty', note: 'Mô phỏng phân tán phóng xạ; không mô tả nguồn phóng xạ hoặc cách chế tạo.' });

  const CHEM = Object.fromEntries(chemicals.map(c => [c.id, c]));
  const chemCountEl = document.getElementById('chemCount');
  if (chemCountEl) chemCountEl.textContent = `Thư viện ${chemicals.length} chất · chọn 2 chất bất kỳ`;

  const SUB_DIGITS = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
  const ALIASES = {
    h2so4d: 'axit sunfuric sulfuric acid vitriol',
    hcl: 'axit clohidric hydrochloric acid',
    ch3cooh: 'giấm ăn axit axetic acetic acid',
    naoh: 'xút sodium hydroxide',
    caoh2: 'nước vôi trong canxi hidroxit',
    nh3: 'amoniac ammonia',
    koh: 'xút kali potassium hydroxide',
    baoh2: 'bari hidroxit baryta',
    cao: 'vôi sống canxi oxit quicklime',
    cuo: 'đồng oxit cupric oxide đồng II oxit',
    naclo: 'nước javen javel bleach clo',
    h2o2: 'oxy già hydrogen peroxide',
    kmno4: 'thuốc tím',
    agno3: 'bạc nitrat',
    nacl: 'muối ăn',
    caco3: 'đá vôi canxi cacbonat',
    na2co3: 'soda xô đa',
    nahco3: 'baking soda muối nở',
    cuso4: 'đồng sunfat',
    bacl2: 'bari clorua',
    na2so4: 'natri sunfat',
    fecl3: 'sắt clorua sắt III clorua sắt ba clorua',
    cucl2: 'đồng clorua đồng II clorua',
    ki: 'kali iotua iot kali kali iodua',
    nh4cl: 'amoni clorua sal ammoniac',
    na2s2o3: 'natri thiosunfat hypo',
    mg: 'magie',
    zn: 'kẽm',
    fe: 'sắt',
    cu: 'đồng',
    al: 'nhôm aluminium aluminum',
    i2: 'iot iodine iốt tinh thể iot',
    h2o: 'nước',
    sugar: 'đường mía saccharose',
    starch: 'tinh bột hồ tinh bột bột sắn tinh bột sắn starch',
    mno2: 'mangan dioxit',
    hno3: 'axit nitric nitric acid',
    h3po4: 'axit photphoric phosphoric acid',
    h2so4l: 'axit sunfuric loang dilute sulfuric acid',
    h2co3: 'axit cacbonic carbonic acid',
    h2so3: 'axit sunfuro sulfurous acid',
    hfa: 'axit flohidric hydrofluoric acid',
    hbr: 'axit bromhidric hydrobromic acid',
    hi: 'axit iothidric hydroiodic acid',
    h2s: 'axit sunfuhidric hidro sunfua hydrogen sulfide',
    hclo3: 'axit cloric chloric acid',
    hclo4: 'axit pecloric perchloric acid',
    hcooh: 'axit fomic formic acid',
    c17h35cooh: 'axit stearic stearic acid',
    c15h31cooh: 'axit panmitic palmitic acid',
    c17h33cooh: 'axit oleic oleic acid',
    h2c2o4: 'axit oxalic oxalic acid',
    c6h8o7: 'axit xitric citric acid',
    c3h6o3: 'axit lactic lactic acid',
    c6h5cooh: 'axit benzoic benzoic acid',
    c7h6o3: 'axit salixylic salicylic acid',
    mgoh2: 'magie hidroxit magnesium hydroxide sua magie',
    aloh3: 'nhom hidroxit aluminium hydroxide',
    znoh2: 'kem hidroxit zinc hydroxide',
    feoh2: 'sat hai hidroxit sat II hidroxit iron hydroxide',
    feoh3: 'sat ba hidroxit sat III hidroxit',
    cuoh2: 'dong hai hidroxit dong II hidroxit copper hydroxide',
    croh3: 'crom hidroxit chromium hydroxide',
    na2o: 'natri oxit sodium oxide',
    k2o: 'kali oxit potassium oxide',
    bao: 'bari oxit barium oxide',
    mgo: 'magie oxit magnesium oxide',
    fe2o3: 'sat ba oxit sat III oxit gi sat',
    fe3o4: 'sat tu oxit magnetit',
    cuo2: 'dong oxit',
    so2: 'luu huynh dioxit khi sunfuro sulfur dioxide',
    so3: 'luu huynh trioxit sulfur trioxide',
    co2: 'cacbon dioxit khi cacbonic carbon dioxide',
    sio2: 'silic dioxit cat silicon dioxide',
    p2o5: 'diphotpho pentaoxit photpho pentoxit',
    al2o3: 'nhom oxit alumina aluminium oxide',
    zno: 'kem oxit zinc oxide',
    coox: 'cacbon monoxit carbon monoxide khi than',
    noox: 'nito monoxit nito oxit nitric oxide khi NO',
    n2o: 'dinito oxit khi gay cuoi nitrous oxide',
    kcl: 'kali clorua',
    cacl2: 'canxi clorua calcium chloride',
    mgcl2: 'magie clorua',
    alcl3: 'nhom clorua',
    fecl2: 'sat hai clorua sat II clorua',
    zncl2: 'kem clorua',
    agcl: 'bac clorua',
    k2so4: 'kali sunfat',
    caso4: 'canxi sunfat thach cao',
    mgso4: 'magie sunfat muoi epsom',
    al2so43: 'nhom sunfat',
    feso4: 'sat hai sunfat sat II sunfat',
    fe2so43: 'sat ba sunfat sat III sunfat',
    znso4: 'kem sunfat',
    baso4: 'bari sunfat',
    k2co3: 'kali cacbonat potash',
    mgco3: 'magie cacbonat',
    baco3: 'bari cacbonat',
    khco3: 'kali hidrocacbonat kali bicacbonat',
    nano3: 'natri nitrat',
    kno3: 'kali nitrat diem tieu',
    cano32: 'canxi nitrat',
    cuno32: 'dong nitrat dong II nitrat',
    feno33: 'sat nitrat sat III nitrat',
    nh4no3: 'amoni nitrat',
    na3po4: 'natri photphat',
    ca3po42: 'canxi photphat',
    cah2po42: 'canxi dihidrophotphat superphotphat',
    k2cr2o7: 'kali dicromat',
    tollens: 'thuoc thu tollens bac amoniac',
    caocl2: 'clorua voi clorua vôi',
    cacl2o2: 'canxi hipoclorit',
    phenchua: 'phen chua kali nhom sunfat',
    ch4: 'metan khi metan methane khi bieu sinh',
    c2h6: 'etan ethane',
    c3h8: 'propan propane gas',
    c4h10: 'butan butane',
    c5h12: 'pentan pentane',
    c6h14: 'hexan hexane',
    c2h4: 'etilen ethylene',
    c3h6: 'propilen propylene',
    c4h6: 'butadien buta-1 3-dien',
    c5h8: 'isopren isoprene',
    c2h2: 'axetilen acetylene',
    c6h6: 'benzen benzene',
    c7h8: 'toluen toluene',
    c8h10: 'xylen xylene',
    c8h8: 'stiren styrene',
    c10h8: 'naphtalen naphthalene băng phiến',
    ch3cl: 'clorometan metyl clorua',
    ch2cl2: 'diclorometan',
    chcl3: 'clorofom chloroform',
    ccl4: 'cacbon tetraclorua',
    c2h3cl: 'vinyl clorua vinyl chloride',
    c2h5br: 'etyl bromua',
    ch3oh: 'metanol ancol metylic methanol',
    c2h5oh: 'etanol ancol etylic còn cồn ethanol',
    c3h7oh: 'propanol ancol propylic',
    c2h6o2: 'etylen glicol ethylene glycol',
    c3h8o3: 'glixerol glycerol glyxerol',
    c6h5oh: 'phenol axit phenic',
    c2h5oc2h5: 'dietyl ete ete etylic',
    hcho: 'fomanđehit andehit fomic formalin',
    ch3cho: 'axetanđehit andehit axetic',
    ch3coch3: 'axeton acetone',
    ch3cooc2h5: 'etyl axetat etyl axetat',
    ch3cooc5h11: 'isoamyl axetat',
    tristearin: 'tristearin chat beo no',
    tripanmitin: 'tripanmitin',
    triolein: 'triolein dau thuc vat',
    glucose: 'glucozo duong glucozo glucose',
    fructose: 'fructozo duong fructozo fructose',
    maltose: 'mantozo duong maltose',
    cellulose: 'xenlulozo cellulose bot go',
    ch3nh2: 'metylamin',
    c2h7n: 'dimetylamin',
    c3h9n: 'trimetylamin',
    c2h5nh2: 'etylamin',
    c6h5nh2: 'anilin phenylamin',
    glycine: 'glyxin glyxin axit aminoaxetic',
    alanine: 'alanin',
    valine: 'valin',
    lysin: 'lysin',
    glutamic: 'axit glutamic glutamic acid',
    glygly: 'peptit dipeptit gly-gly',
    albumin: 'protein long trang trung albumin',
    pe: 'polietilen polyethylene PE nhua',
    pp: 'polipropilen polypropylene PP nhua',
    pvc: 'polivinyl clorua polyvinyl chloride PVC nhua',
    ps: 'polistiren polystyrene PS nhua',
    caosubuna: 'cao su buna rubber',
    caosuisopren: 'cao su isopren rubber',
    nilon6: 'to nilon 6 nylon',
    nilon66: 'to nilon 66 nylon 66',
    capron: 'to capron nylon 6',
    lapsan: 'to lapsan',
    nitron: 'to nitron',
    radsrc: 'nguon phong xa radiation source nguon kin',
    cs137: 'cesi 137 cs 137 phong xa',
    co60: 'coban 60 co 60 phong xa',
    u235: 'urani 235 u 235 phong xa',
    pu239: 'plutoni 239 pu 239 phong xa',
    nukesim: 'bom hat nhan nuclear bomb mo phong',
    explosivesim: 'bom thiet bi no explosive blast mo phong',
    dirtybomb: 'bom ban dirty bomb phong xa mo phong'
  };

  function foldText(value){
    return String(value)
      .toLowerCase()
      .replace(/đ/g, 'd')
      .replace(/[₀-₉]/g, ch => SUB_DIGITS[ch] || ch)
      .replace(/[—–]/g, ' ')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/axit/g, 'acid')
      .replace(/\s+/g, ' ')
      .trim();
  }

  const SEARCH_HAY = Object.fromEntries(chemicals.map(c => [
    c.id,
    foldText([c.name, c.formula, FAMILY_LABEL[c.family] || FAMILY_LABEL[c.group] || '', ALIASES[c.id] || ''].join(' '))
  ]));
  const SEARCH_CORE = Object.fromEntries(chemicals.map(c => [
    c.id,
    foldText([c.name, c.formula, FAMILY_LABEL[c.family] || FAMILY_LABEL[c.group] || '', ALIASES[c.id] || ''].join(' ')).split(' ')
  ]));

  const EMRG_ACID = {
    title: 'Bị acid H₂SO₄ bắn lên tay',
    desc: 'Trong lúc dung dịch sôi bùng, vài giọt acid đặc bắn lên mu bàn tay bạn. Bạn xử lý thế nào đầu tiên?',
    timeLimit: 20,
    options: [
      { text: 'Rửa ngay dưới vòi nước mát chảy liên tục 15–20 phút, sau đó tìm hỗ trợ y tế.', correct: true },
      { text: 'Dùng khăn khô lau sạch acid rồi bôi kem đánh răng lên vết bỏng.', correct: false },
      { text: 'Trung hòa bằng dung dịch NaOH loãng rồi rửa nhanh qua nước.', correct: false }
    ],
    explanation: 'Nước mát pha loãng và rửa trôi acid. Không trung hòa trực tiếp trên da vì phản ứng tỏa nhiệt, không thoa kem hay dầu lên vết bỏng hóa chất.'
  };

  const EMRG_SO2 = {
    title: 'Hít phải khí SO₂',
    desc: 'Bạn hít phải luồng khói có mùi hắc từ cốc thí nghiệm, thấy ho và cay mũi. Việc đầu tiên cần làm là gì?',
    timeLimit: 20,
    options: [
      { text: 'Rời ngay ra nơi thoáng khí, thả lỏng quần áo và gọi hỗ trợ y tế.', correct: true },
      { text: 'Tiếp tục đứng lại và hít thử xem mùi khí mạnh đến mức nào.', correct: false },
      { text: 'Uống ngay một cốc nước lạnh rồi tiếp tục quan sát.', correct: false }
    ],
    explanation: 'SO₂ kích ứng mạnh đường hô hấp. Cần rời khu vực nhiễm, nghỉ ngơi và gọi 115 nếu khó thở; không cố ngửi hay xử lý tại chỗ.'
  };

  const EMRG_CL2 = {
    title: 'Ngửi phải khí Clo',
    desc: 'Bạn ngửi thấy mùi clo hắc, mắt cay xè và bắt đầu ho. Bước xử lý đầu tiên là gì?',
    timeLimit: 20,
    options: [
      { text: 'Rời ngay khỏi khu vực, đến nơi thoáng khí và gọi 115; nghỉ ngơi, tránh gắng sức.', correct: true },
      { text: 'Mở vòi nước xả vào hỗn hợp rồi đứng lại khuấy đều.', correct: false },
      { text: 'Ngửi sâu thêm để kiểm tra nồng độ clo còn mạnh hay không.', correct: false }
    ],
    explanation: 'Clo nặng hơn không khí và gây tổn thương phổi. Ưu tiên rời vùng nhiễm, thông thoáng và gọi cấp cứu; không cố xử lý hỗn hợp tại chỗ.'
  };

  const EMRG_H2 = {
    title: 'Khí H₂ và cốc nóng',
    desc: 'Phản ứng làm cốc nóng ran và khí H₂ đang thoát ra. Bạn cần làm gì trước tiên để tránh nguy cơ cháy?',
    timeLimit: 20,
    options: [
      { text: 'Tắt mọi nguồn nhiệt/lửa gần đó và để khí thoát ra ở nơi thông thoáng.', correct: true },
      { text: 'Đưa que diêm lại gần để kiểm tra xem khí có cháy không.', correct: false },
      { text: 'Bịt kín miệng cốc bằng tay để khí không thoát ra ngoài.', correct: false }
    ],
    explanation: 'H₂ rất dễ cháy; tia lửa có thể đốt cháy hỗn hợp khí. Không thử bằng lửa và không bịt kín khí đang thoát ra.'
  };

  const EMRG_RADIATION = {
    title: 'Còi báo phóng xạ',
    desc: 'Mô phỏng phát hiện một nguồn phóng xạ kín trong khu vực. Hành động đầu tiên phù hợp là gì?',
    timeLimit: 20,
    options: [
      { text: 'Rời xa khu vực, cảnh báo mọi người và liên hệ người có chuyên môn; không chạm vào nguồn.', correct: true },
      { text: 'Tiến lại gần để quan sát nguồn kín và xác định ký hiệu trên bao bì.', correct: false },
      { text: 'Dùng tay không mang găng để đưa nguồn ra khỏi khu vực.', correct: false }
    ],
    explanation: 'Không thể nhận biết phóng xạ bằng mắt thường. Ưu tiên tăng khoảng cách, ngăn người khác tiếp cận và gọi lực lượng chuyên trách; không tự xử lý nguồn phóng xạ.'
  };

  const EMRG_BLAST = {
    title: 'Sóng xung kích trong mô phỏng',
    desc: 'Một thiết bị giả lập tạo sóng xung kích và mảnh vỡ. Bạn cần làm gì đầu tiên?',
    timeLimit: 20,
    options: [
      { text: 'Rời khỏi khu vực theo lối an toàn, tránh mảnh vỡ và gọi hỗ trợ khẩn cấp.', correct: true },
      { text: 'Chạy lại gần để kiểm tra thiết bị và thu dọn mảnh vỡ.', correct: false },
      { text: 'Đứng yên tại chỗ chờ hiện tượng kết thúc rồi mới di chuyển.', correct: false }
    ],
    explanation: 'Sau một sự cố nổ, cần rời khu vực, tránh mảnh vỡ và không tự ý quay lại. Chỉ lực lượng chuyên trách mới đánh giá và xử lý thiết bị nguy hiểm.'
  };

  const EMRG_CHLORAMINE = {
    title: 'Hít phải khí cloramin',
    desc: 'Bạn trộn nước Javel với amoniac và hít phải luồng khí hắc, thấy ho rát họng. Việc đầu tiên cần làm là gì?',
    timeLimit: 20,
    options: [
      { text: 'Rời ngay khu vực, hít thở không khí trong lành và gọi 115 nếu khó thở.', correct: true },
      { text: 'Đứng lại gần cốc để kiểm tra mùi khí mạnh đến đâu.', correct: false },
      { text: 'Đổ thêm nước Javel để pha loãng hỗn hợp tại chỗ.', correct: false }
    ],
    explanation: 'Cloramin và khí clo kích ứng mạnh đường hô hấp. Cần rời vùng nhiễm, thông thoáng và gọi cấp cứu khi khó thở.'
  };

  const PLUS = '<span class="op">+</span>';
  const ARROW = '<span class="arrow">→</span>';
  const CATALYSTS = {
    none: { label: 'Không', color: '#94a3b8' },
    mno2: { label: 'MnO₂', color: '#c4b5fd' },
    fecl3: { label: 'FeCl₃', color: '#fdba74' },
    cuo: { label: 'CuO', color: '#7dd3fc' },
    h2so4d: { label: 'H₂SO₄ đặc', color: '#fde68a' }
  };

  function prods(...items){
    return items.map(item => `<span class="prod">${item}</span>`).join(' ' + PLUS + ' ');
  }

  function arrowWithConditions(labels){
    const text = (labels || []).filter(Boolean).join(', ');
    return ARROW + (text ? `<span class="state">${text}</span>` : '');
  }

  function spanOf(c, extra){
    const cls = c.group === 'acid' ? 'acid' : c.id === 'h2o' ? 'water' : 'prod';
    return `<span class="${cls}">${c.formula}</span>${extra ? `<span class="state">${extra}</span>` : ''}`;
  }

  function stateTag(text){
    return `<span class="state">${text}</span>`;
  }

  function unionGhs(a, b, extra){
    return Array.from(new Set([...(a.ghs || []), ...(b.ghs || []), ...(extra || [])]));
  }

  function pairIs(a, b, x, y){
    return (a.id === x && b.id === y) || (a.id === y && b.id === x);
  }

  function isLiquid(c){
    return c.state === 'dd' || c.state === 'lỏng';
  }

  function mkRun(o){
    return Object.assign({
      name: '',
      hint: 'Quan sát hỗn hợp trong cốc.',
      cond: 'Điều kiện thường',
      equationNote: '',
      duration: 9000,
      liquidTop: 222,
      colorKeys: [[0, '#cbd5e1'], [1, '#cbd5e1']],
      tempKeys: [[0, 25], [0.6, 27], [1, 26]],
      phKeys: [[0, 7], [1, 7]],
      levelKeys: [[0, 'safe'], [1, 'safe']],
      bubbles: 0,
      steam: 0,
      splash: false,
      boilSplash: false,
      splashColor: '#7dd3fc',
      gas: 0,
      gasType: '',
      carbon: false,
      metal: false,
      sugar: false,
      chunks: null,
      chunkFade: 0,
      settles: false,
      solidColor: '#f1f5f9',
      metalShrink: 0.93,
      pour: false,
      pourType: 'slow',
      pourLabel: '',
      catalystDrop: false,
      catalystLabel: '',
      catalystColor: '#c4b5fd',
      bubbleColor: '#e2e8f0',
      pop: 0,
      popColor: '#bae6fd',
      radiation: 0,
      blast: null,
      alerts: {
        safe: 'Các chỉ số trong ngưỡng an toàn.',
        warning: 'Có dấu hiệu bất thường — quan sát kỹ.',
        danger: 'Nguy cơ cao — dừng quan sát!'
      },
      observations: [],
      mechanism: '',
      tips: [],
      successNote: '',
      emergency: null
    }, o);
  }

  function reaction(o){
    return {
      title: o.title,
      summary: o.summary || '',
      badge: o.badge || 'Phản ứng hóa học',
      tone: o.tone || 'sky',
      ghs: o.ghs || [],
      equation: o.equation || '',
      conditionHint: o.conditionHint || '',
      noChange: o.noChange,
      reference: !!o.reference,
      run: mkRun(o.run || {})
    };
  }

  function isNoChangeReaction(r){
    if (r.noChange != null) return !!r.noChange;
    return ['Không phản ứng', 'Không phản ứng ở điều kiện thường', 'Chưa có dữ liệu', 'Chưa mô phỏng', 'Cần đun nóng', 'Cần xúc tác', 'Thụ động hóa'].includes(r.badge);
  }

  function conditionBlocked(a, b, o){
    return inertReaction(a, b, Object.assign({
      badge: 'Cần đun nóng',
      noChange: true,
      conditionHint: 'Không phản ứng ở điều kiện thường — thử bật Đun nóng (t°).'
    }, o || {}));
  }

  function riskOf(run){
    const levels = run.levelKeys.map(k => k[1]);
    return levels.includes('danger') ? 'danger' : levels.includes('warning') ? 'warning' : 'safe';
  }

  function mixedPh(a, b){
    if (a.state === 'dd' && b.state !== 'dd') return a.ph;
    if (b.state === 'dd' && a.state !== 'dd') return b.ph;
    if (a.state !== 'dd' && b.state !== 'dd') return 7;
    return Math.abs(a.ph - 7) >= Math.abs(b.ph - 7) ? a.ph : b.ph;
  }

  function inertReaction(a, b, o){
    const liquid = isLiquid(a) ? a : isLiquid(b) ? b : null;
    const color = liquid ? liquid.color : '#94a3b8';
    const solids = [a, b].filter(c => !isLiquid(c));
    const metal = solids.some(c => c.group === 'metal');
    const chunks = solids.some(c => c.group !== 'metal') ? 'white' : null;
    const ph = o.ph != null ? o.ph : mixedPh(a, b);
    const level = o.level || 'safe';
    return reaction({
      title: o.title || 'Không có phản ứng đáng chú ý',
      summary: o.summary || o.reason,
      badge: o.badge || 'Không phản ứng',
      tone: 'sky',
      ghs: unionGhs(a, b, o.ghs),
      equation: o.equation || stateTag('không có phương trình phản ứng'),
      conditionHint: o.conditionHint || '',
      noChange: o.noChange,
      reference: !!o.reference,
      run: mkRun(Object.assign({
        name: `${a.formula} + ${b.formula}`,
        hint: o.hint || 'Quan sát hỗn hợp ở điều kiện thường.',
        cond: o.cond || 'Điều kiện thường • không đun nóng',
        equationNote: o.note || o.reason,
        duration: 7000,
        liquidTop: liquid ? 224 : 360,
        colorKeys: [[0, color], [1, color]],
        tempKeys: [[0, 25], [0.6, 26], [1, 25]],
        phKeys: [[0, ph], [1, ph]],
        levelKeys: [[0, level], [1, level]],
        metal,
        chunks,
        metalShrink: 0,
        alerts: {
          safe: o.reason,
          warning: o.reason,
          danger: 'Nguy cơ cao — dừng quan sát!'
        },
        observations: o.observations || [
          { at: 0.04, text: `Cho ${a.formula} và ${b.formula} vào cốc.` },
          { at: 0.32, text: 'Khuấy nhẹ — không thấy bọt khí, kết tủa hay đổi màu rõ rệt.' },
          { at: 0.74, text: o.reason }
        ],
        mechanism: o.mechanism || o.reason,
        tips: o.tips || [
          'Không phải mọi cặp chất đều phản ứng ở điều kiện thường.',
          'Cần ghi rõ nhiệt độ, nồng độ và xúc tác khi kết luận phản ứng.'
        ],
        successNote: o.successNote || 'Hỗn hợp không có hiện tượng hóa học rõ rệt ở điều kiện thường.'
      }, o.run || {}))
    });
  }

  function noData(a, b){
    const pair = [a, b];
    const liquid = pair.find(isLiquid) || null;
    const other = liquid ? (liquid === a ? b : a) : b;
    const solids = pair.filter(c => !isLiquid(c));
    const hazards = unionGhs(a, b);
    const hasOxidizer = pair.some(c => c.group === 'oxidizer' || hazards.includes('oxidizer'));
    const hasOrganic = pair.some(c => c.group === 'organic');
    const hasHazard = hazards.some(h => ['corrosion', 'toxic', 'oxidizer', 'flammable'].includes(h));
    const heated = state.temperature === 'heated';
    const tendency = clamp((hasOxidizer ? 0.5 : 0.12) + (heated ? 0.28 : 0) + (hasOrganic ? 0.08 : 0) + (liquid ? 0.08 : 0), 0, 0.92);
    const observationOnly = tendency < 0.2;
    const level = hasOxidizer && hasOrganic ? 'danger' : hasHazard ? 'warning' : 'safe';
    const startColor = liquid ? mixColor(liquid.color, other.color, 0.12) : '#94a3b8';
    const finalColor = liquid ? mixColor(startColor, other.color, 0.18) : mixColor(startColor, other.color, 0.08);
    const peakTemp = 25 + (hasOxidizer ? 12 : 5) + (heated ? 28 : 0) + (hasHazard ? 5 : 0);
    const ph = clamp(mixedPh(a, b), 0, 14);
    const bubbles = liquid ? (hasOxidizer ? 0.4 : heated ? 0.28 : observationOnly ? 0 : 0.14) : 0;
    const metal = solids.some(c => c.group === 'metal');
    const tips = [
      'Không tự trộn hóa chất chưa rõ phản ứng tại nhà.',
      'Tra cứu bảng tính tan, dãy hoạt động hóa học và tài liệu phòng thí nghiệm.'
    ];
    if (hazards.includes('corrosion')) tips.unshift('Chất ăn mòn — tránh tiếp xúc da và mắt, dùng kính, găng tay phù hợp.');
    if (hazards.includes('toxic')) tips.unshift('Có chất độc — chỉ quan sát mô phỏng, không thực hiện ngoài phòng thí nghiệm có hút khí.');
    if (hasOxidizer) tips.unshift('Có chất oxi hóa — tách xa chất dễ cháy và không đậy kín khi có thể sinh khí.');

    return reaction({
      title: observationOnly ? 'Quan sát cặp chất chưa xác định' : 'Mô phỏng tính chất tương tác',
      summary: 'Cặp chất nằm ngoài kịch bản THPT đã biên soạn. Hiệu ứng màu sắc, bọt khí và nhiệt chỉ mang tính minh họa theo tính chất hai chất.',
      badge: 'Mô phỏng tham khảo / Mở rộng',
      tone: 'amber',
      ghs: hazards,
      equation: stateTag('chưa xác định sản phẩm — không ghi phương trình phản ứng'),
      conditionHint: observationOnly
        ? 'Chưa đủ cơ sở kết luận có hay không phản ứng. Thử Đun nóng (t°) hoặc điều chỉnh nồng độ/xúc tác khi phù hợp, rồi quan sát lại.'
        : 'Đây là mô phỏng mở rộng, không phải phương trình đã xác minh. Có thể thử Đun nóng (t°); xúc tác và nồng độ chỉ áp dụng khi phù hợp.',
      noChange: observationOnly,
      reference: true,
      run: mkRun({
        name: `${a.formula} + ${b.formula} · tham khảo`,
        hint: observationOnly ? 'Quan sát sự trộn lẫn và thử các điều kiện khác nhau.' : 'Quan sát hiệu ứng tham khảo theo tính chất hai chất.',
        cond: `Mô phỏng tham khảo • ${heated ? 'Đun nóng (t°)' : 'Điều kiện thường'}`,
        equationNote: 'Chưa xác định sản phẩm nên không ghi phương trình phản ứng. Các hiệu ứng trực quan không thay thế kết quả thí nghiệm.',
        duration: observationOnly ? 7600 : 9200,
        liquidTop: liquid ? 232 : 360,
        colorKeys: [[0, startColor], [0.55, finalColor], [1, finalColor]],
        tempKeys: [[0, 25], [0.38, peakTemp], [1, 25 + (peakTemp - 25) * 0.45]],
        phKeys: [[0, ph], [1, ph]],
        levelKeys: [[0, 'safe'], [0.16, level], [1, level]],
        bubbles,
        bubbleColor: liquid ? sampleColor([[0, liquid.color], [1, other.color]], 0.35) : '#e2e8f0',
        steam: heated && liquid ? 0.16 : 0,
        gas: heated && hasOrganic ? 0.12 : 0,
        gasType: 'smoke',
        boilSplash: !!liquid && bubbles >= 0.28,
        chunks: solids.some(c => c.group !== 'metal') ? 'white' : null,
        metal,
        metalShrink: metal && tendency > 0.35 ? 0.05 : 0,
        alerts: {
          safe: observationOnly ? 'Chưa thấy hiện tượng rõ — đây chỉ là lượt quan sát tham khảo.' : 'Hiệu ứng tham khảo đang diễn ra; chưa xác định sản phẩm.',
          warning: 'Hỗn hợp có tính chất nguy hiểm — giữ khoảng cách và bảo hộ phù hợp.',
          danger: 'Có chất oxi hóa và chất hữu cơ — nguy cơ cháy/tỏa nhiệt, dừng quan sát thực tế.'
        },
        observations: observationOnly ? [
          { at: 0.04, text: `Cho ${a.formula} và ${b.formula} tiếp xúc trong điều kiện đang chọn.` },
          { at: 0.34, text: 'Chưa thấy dấu hiệu phản ứng rõ; màu sắc chủ yếu thể hiện sự trộn lẫn.', tone: 'warn' },
          { at: 0.76, text: 'Thử đun nóng hoặc thay đổi điều kiện phù hợp; không suy đoán sản phẩm khi chưa có dữ liệu.' }
        ] : [
          { at: 0.04, text: `Bắt đầu quan sát ${a.formula} + ${b.formula} ở chế độ tham khảo.` },
          { at: 0.3, text: 'Màu sắc và nhiệt thay đổi nhẹ để minh họa khả năng tương tác, chưa phải kết quả đã xác minh.', tone: 'warn' },
          { at: 0.68, text: bubbles ? 'Bọt khí/hơi là hiệu ứng mô phỏng; cần tài liệu hoặc thí nghiệm có giám sát để xác định sản phẩm.' : 'Không ghi nhận khí rõ ràng trong mô hình tham khảo này.' }
        ],
        mechanism: 'Không xác định sản phẩm nên không viết phương trình cân bằng. Mô hình chỉ minh họa sự tiếp xúc, trạng thái, màu sắc và nhiệt độ của hỗn hợp.',
        tips,
        successNote: 'Đã hoàn tất quan sát tham khảo. Kết quả trực quan không được dùng để kết luận sản phẩm phản ứng.',
        emergency: null
      })
    });
  }

  function hazardSimulation(a, b){
    const hazard = a.hazard ? a : b;
    const partner = hazard === a ? b : a;
    const type = hazard.hazard;
    const radioactive = type !== 'explosive';
    const blast = type !== 'radioactive';
    const nuclear = type === 'nuclear' || type === 'dirty';
    const copy = radioactive
      ? {
        title: nuclear ? 'Mô phỏng nguy cơ hạt nhân và phóng xạ' : 'Mô phỏng cảnh báo phóng xạ',
        summary: 'Mô phỏng giáo dục về nhận diện nguy cơ, tăng khoảng cách và liên hệ lực lượng chuyên trách. Không mô tả cấu tạo, kích nổ hoặc cách xử lý nguồn thật.',
        badge: nuclear ? 'Mô phỏng nguy hiểm' : 'Cảnh báo phóng xạ',
        hint: 'Quan sát ký hiệu phóng xạ, còi báo và vùng cảnh báo; không thao tác với nguồn thật.',
        mechanism: 'Bức xạ ion hóa có thể gây hại cho sinh vật. Trong mô phỏng, chỉ minh họa cảnh báo và nguyên tắc tăng khoảng cách, hạn chế thời gian tiếp xúc và gọi người có chuyên môn.',
        safe: 'Khu vực mô phỏng được đánh dấu cảnh báo phóng xạ.',
        warning: 'Phát hiện nguy cơ phóng xạ — tăng khoảng cách và liên hệ chuyên gia.',
        danger: 'Nguy cơ phóng xạ cao — không tiếp cận hoặc tự ý xử lý.',
        success: 'Hoàn tất mô phỏng an toàn. Nguồn phóng xạ thật chỉ do lực lượng chuyên trách xử lý.'
      }
      : {
        title: 'Mô phỏng sóng xung kích và an toàn',
        summary: 'Mô hình khái niệm minh họa tiếng nổ, ánh sáng và sóng xung kích. Không cung cấp công thức, linh kiện, cấu tạo hay hướng dẫn chế tạo.',
        badge: 'Mô phỏng nguy hiểm',
        hint: 'Quan sát vùng nguy hiểm và nguyên tắc rời khỏi khu vực; không thao tác với thiết bị thật.',
        mechanism: 'Sóng xung kích có thể gây tổn thương và hất văng mảnh vỡ. Mô phỏng chỉ nhấn mạnh việc rời khỏi khu vực, tránh mảnh vỡ và gọi hỗ trợ khẩn cấp.',
        safe: 'Khu vực mô phỏng đang được quan sát từ xa.',
        warning: 'Có dấu hiệu nguy hiểm — chuẩn bị rời khỏi khu vực.',
        danger: 'Sóng xung kích giả lập — không tiếp cận khu vực.',
        success: 'Hoàn tất mô phỏng an toàn. Không tự ý tiếp cận hoặc xử lý thiết bị nguy hiểm thật.'
      };
    const observations = radioactive
      ? [
        { at: 0.04, text: `Hiển thị mô phỏng ${hazard.formula} và biểu tượng cảnh báo phóng xạ.` },
        { at: 0.24, text: 'Còi báo vang lên; vùng cảnh báo được đánh dấu quanh khu vực.', tone: 'warn' },
        { at: 0.52, text: blast ? 'Mô phỏng phát tán năng lượng và bức xạ ở mức khái niệm, không theo quy mô thật.' : 'Không có phản ứng hóa học được suy diễn; chỉ hiển thị trạng thái cảnh báo.', tone: 'warn' },
        { at: 0.8, text: 'Nguyên tắc an toàn: giữ khoảng cách, hạn chế tiếp xúc và gọi lực lượng chuyên trách.', tone: 'danger' }
      ]
      : [
        { at: 0.04, text: `Hiển thị mô phỏng ${hazard.formula} trong vùng quan sát an toàn.` },
        { at: 0.28, text: 'Âm thanh căng thẳng báo hiệu nguy hiểm; khu vực được cách ly.', tone: 'warn' },
        { at: 0.52, text: 'Mô phỏng tạo tiếng nổ, chớp sáng và sóng xung kích ở mức khái niệm.', tone: 'danger' },
        { at: 0.8, text: 'Rời khỏi khu vực, tránh mảnh vỡ và gọi hỗ trợ khẩn cấp.', tone: 'danger' }
      ];
    return reaction({
      title: copy.title,
      summary: copy.summary,
      badge: copy.badge,
      tone: 'red',
      ghs: unionGhs(a, b),
      equation: stateTag('mô phỏng khái niệm — không ghi phương trình'),
      conditionHint: 'Không thử tạo, tháo dỡ hoặc xử lý thiết bị nguy hiểm thật. Đây chỉ là mô phỏng giáo dục.',
      reference: true,
      run: mkRun({
        name: `${hazard.formula} · mô phỏng`,
        hint: copy.hint,
        cond: 'Mô phỏng giáo dục • không thao tác thực tế',
        equationNote: 'Không có phương trình hóa học cho mô phỏng nguy hiểm này. Ứng dụng không mô tả cấu tạo, kích nổ, công thức hoặc quy mô thật.',
        duration: 9000,
        liquidTop: 360,
        colorKeys: [[0, '#1f2937'], [blast ? 0.5 : 1, blast ? '#7f1d1d' : '#334155'], [1, '#111827']],
        tempKeys: [[0, 25], [blast ? 0.52 : 0.4, blast ? 120 : 32], [1, 42]],
        phKeys: [[0, 7], [1, 7]],
        levelKeys: [[0, 'warning'], [blast ? 0.48 : 0.2, 'danger'], [1, 'warning']],
        bubbles: blast ? 0.55 : 0,
        bubbleColor: blast ? '#fed7aa' : '#facc15',
        steam: blast ? 0.42 : 0,
        gas: blast ? 0.58 : 0,
        gasType: 'smoke',
        splash: blast,
        boilSplash: blast,
        splashColor: blast ? '#fb923c' : '#facc15',
        pop: blast ? 0.4 : 0,
        popColor: blast ? '#fdba74' : '#facc15',
        radiation: radioactive ? 1 : 0,
        blast: blast ? { at: 0.52, strength: nuclear ? 0.92 : 0.72 } : null,
        chunks: 'white',
        solidColor: hazard.color,
        chunkFade: blast ? 0.32 : 0,
        alerts: { safe: copy.safe, warning: copy.warning, danger: copy.danger },
        observations,
        mechanism: copy.mechanism,
        tips: radioactive
          ? ['Không chạm vào nguồn phóng xạ hoặc thiết bị lạ.', 'Tăng khoảng cách, hạn chế thời gian tiếp xúc và gọi lực lượng chuyên trách.', 'Không tự ý tháo dỡ, vận chuyển hoặc xử lý nguồn phóng xạ thật.']
          : ['Không tiếp cận thiết bị nổ hoặc vật thể lạ.', 'Rời khỏi khu vực, tránh mảnh vỡ và gọi hỗ trợ khẩn cấp.', 'Không tự ý quay lại hoặc thu dọn thiết bị nguy hiểm.'],
        successNote: copy.success,
        emergency: radioactive ? EMRG_RADIATION : EMRG_BLAST
      })
    });
  }

  function acidIntoWater(a, b){
    const water = a, acid = b;
    return reaction({
      title: 'Pha loãng acid đặc đúng cách',
      summary: 'Rót acid từ từ vào nước — nhiệt phân tán đều, không sôi bùng.',
      badge: 'Tỏa nhiệt mạnh',
      tone: 'amber',
      ghs: ['corrosion', 'heat'],
      equation: `${spanOf(acid, 'đặc')} ${PLUS} ${spanOf(water)} ${ARROW} ${prods('H₃O⁺')} ${PLUS} ${prods('HSO₄⁻')}`,
      run: mkRun({
        name: 'Rót acid đặc vào nước',
        hint: 'Rót từ từ acid đặc theo thành cốc nước, khuấy nhẹ và làm mát.',
        cond: 'Rót acid vào nước • khuấy nhẹ • làm mát',
        equationNote: 'Nhiệt hydrat hóa phân tán đều trong khối nước nên hỗn hợp không sôi bùng.',
        duration: 10000,
        liquidTop: 214,
        colorKeys: [[0, '#8be0ff'], [1, '#38bdf8']],
        tempKeys: [[0, 25], [0.15, 31], [0.4, 44], [0.65, 54], [0.85, 51], [1, 47]],
        phKeys: [[0, 7], [0.2, 5.6], [0.45, 3.2], [0.7, 1.4], [1, 0.8]],
        levelKeys: [[0, 'safe'], [0.18, 'warning'], [1, 'warning']],
        steam: 0.35,
        pour: true,
        pourType: 'slow',
        pourLabel: 'H₂SO₄ đặc',
        bubbleColor: '#e0f2fe',
        alerts: {
          safe: 'Acid được rót đúng cách, nhiệt phân tán đều trong nước.',
          warning: 'Dung dịch nóng lên — vẫn cần kính bảo hộ và găng tay.',
          danger: 'Nhiệt độ vượt ngưỡng an toàn.'
        },
        observations: [
          { at: 0.04, text: 'Bắt đầu rót acid đặc từ từ theo thành cốc, khuấy nhẹ.' },
          { at: 0.28, text: 'Dung dịch ấm lên đều, hơi nước bốc lên nhẹ.' },
          { at: 0.58, text: 'Nhiệt độ khoảng 45–55°C, acid loãng dần và phân tán đều.', tone: 'warn' },
          { at: 0.86, text: 'Hoàn tất pha loãng: dung dịch trong, vẫn mang tính acid.' }
        ],
        mechanism: 'H₂SO₄ đặc khi gặp nước sẽ hydrat hóa rất mạnh, giải phóng lượng nhiệt lớn. Acid nặng hơn nước (d ≈ 1,84 g/mL) nên khi rót từ từ acid vào nước, acid chìm xuống và nhiệt được phân tán đều trong khối nước.',
        tips: [
          'Luôn rót acid từ từ vào nước, tuyệt đối không làm ngược lại.',
          'Đeo kính bảo hộ, găng tay và áo choàng thí nghiệm.',
          'Khuấy nhẹ, làm mát bằng nước đá nếu cần.',
          'Pha loãng lượng nhỏ trong cốc chịu nhiệt.'
        ],
        successNote: 'Thao tác đúng — acid loãng vẫn cần kính bảo hộ khi sử dụng.'
      })
    });
  }

  function waterIntoAcid(a, b){
    const acid = a, water = b;
    return reaction({
      title: 'Rót nước vào acid đặc — sai cách',
      summary: 'Nước sôi bùng, acid bắn ra ngoài — nguy cơ bỏng hóa chất.',
      badge: 'Sai thao tác',
      tone: 'red',
      ghs: ['corrosion', 'heat'],
      equation: `${spanOf(acid, 'đặc')} ${PLUS} ${spanOf(water)} ${ARROW} ${prods('H₃O⁺')} ${PLUS} ${prods('HSO₄⁻')}`,
      run: mkRun({
        name: 'Rót nước lên acid đặc',
        hint: 'Rót nước lên bề mặt acid đặc — thao tác nguy hiểm.',
        cond: 'Sai thao tác • nước nổi trên acid • sôi bùng',
        equationNote: 'Cùng phản ứng, nhưng nhiệt tập trung ở mặt tiếp xúc khiến nước sôi bùng và bắn acid ra ngoài.',
        duration: 9000,
        liquidTop: 214,
        colorKeys: [[0, '#fcd34d'], [0.45, '#fbbf24'], [1, '#f59e0b']],
        tempKeys: [[0, 25], [0.08, 38], [0.2, 70], [0.32, 105], [0.45, 126], [0.6, 132], [0.8, 115], [1, 98]],
        phKeys: [[0, 0.3], [0.5, 0.5], [1, 0.3]],
        levelKeys: [[0, 'safe'], [0.06, 'warning'], [0.22, 'danger'], [1, 'danger']],
        bubbles: 0.95,
        steam: 0.9,
        splash: true,
        pop: 0.9,
        popColor: '#fde68a',
        pour: true,
        pourType: 'fast',
        pourLabel: 'H₂O (nước)',
        bubbleColor: '#fffbeb',
        alerts: {
          safe: 'Chuẩn bị rót nước lên acid đặc.',
          warning: 'Lớp nước trên mặt acid bắt đầu sôi cục bộ.',
          danger: 'Dung dịch sôi bùng, acid bắn ra ngoài — nguy cơ bỏng hóa chất!'
        },
        observations: [
          { at: 0.03, text: 'Rót nước lên bề mặt acid đặc — lớp nước nổi phía trên.' },
          { at: 0.18, text: 'Mặt tiếp xúc nóng lên dữ dội, bắt đầu sôi cục bộ.', tone: 'warn' },
          { at: 0.3, text: 'Dung dịch sôi bùng, acid đặc bắn tia ra ngoài!', tone: 'danger' },
          { at: 0.5, text: 'Hơi acid mù mịt, nhiệt độ vượt 120°C, cốc rung mạnh.', tone: 'danger' },
          { at: 0.78, text: 'Nguy cơ bỏng hóa chất rất cao — dừng mô phỏng.', tone: 'danger' }
        ],
        mechanism: 'Nước nhẹ hơn acid đặc nên nổi thành lớp trên bề mặt. Tại mặt tiếp xúc, nhiệt hydrat hóa rất lớn làm nước sôi bùng và kéo theo acid đặc bắn ra ngoài, gây bỏng hóa chất nghiêm trọng.',
        tips: [
          'Tuyệt đối không đổ nước vào acid đặc.',
          'Nếu bị bắn acid: rửa ngay bằng nước mát 15–20 phút.',
          'Không trung hòa bằng bazơ trực tiếp trên da.',
          'Gọi hỗ trợ y tế 115 khi bỏng rộng hoặc đau dữ dội.'
        ],
        emergency: EMRG_ACID
      })
    });
  }

  function carbonSugar(a, b){
    return carbonOrganic(a, b, 'sugar');
  }

  function carbonStarch(a, b){
    return carbonOrganic(a, b, 'starch');
  }

  function carbonOrganic(a, b, kind){
    const isStarch = kind === 'starch';
    const organic = CHEM[kind];
    return reaction({
      title: isStarch ? 'Than hóa tinh bột bằng H₂SO₄ đặc' : 'Than hóa đường bằng H₂SO₄ đặc',
      summary: isStarch
        ? 'Acid đặc hút nước khỏi tinh bột, tạo khối carbon đen xốp và khí SO₂ kích ứng.'
        : 'Acid hút nước khỏi đường, tạo cột carbon đen và khí SO₂ kích ứng.',
      badge: 'Háo nước mạnh',
      tone: 'red',
      ghs: ['corrosion', 'heat', 'toxic'],
      equation: isStarch
        ? `${spanOf(organic)} ${ARROW} ${prods('6nC')} ${PLUS} ${prods('5nH₂O')}`
        : `${spanOf(organic)} ${ARROW} ${prods('12C')} ${PLUS} ${prods('11H₂O')}`,
      run: mkRun({
        name: `H₂SO₄ đặc + ${organic.name}`,
        hint: isStarch
          ? 'Acid đặc hút nước khỏi tinh bột, tạo khối carbon đen và hơi nóng.'
          : 'Acid đặc hút nước từ đường, tạo cột carbon đen và hơi nóng.',
        cond: 'H₂SO₄ đặc • phản ứng háo nước',
        equationNote: isStarch
          ? 'Mỗi mắt xích C₆H₁₀O₅ mất 5 phân tử nước dưới tác dụng của H₂SO₄ đặc, để lại carbon xốp.'
          : 'Acid hút 11 phân tử nước từ mỗi phân tử saccharose, để lại carbon xốp và giải phóng nhiệt.',
        duration: 11000,
        liquidTop: 218,
        colorKeys: isStarch
          ? [[0, '#f1f5f9'], [0.25, '#cbd5e1'], [0.55, '#57534e'], [1, '#0b0b10']]
          : [[0, '#c2772f'], [0.25, '#8a4b16'], [0.55, '#3b2410'], [1, '#0b0b10']],
        tempKeys: [[0, 25], [0.15, 38], [0.35, 58], [0.55, 78], [0.75, 90], [1, 82]],
        phKeys: [[0, 0.5], [0.6, 0.35], [1, 0.2]],
        levelKeys: [[0, 'safe'], [0.2, 'warning'], [0.42, 'danger'], [1, 'danger']],
        bubbles: 0.35,
        steam: 0.8,
        gas: 0.8,
        gasType: 'so2',
        carbon: true,
        sugar: !isStarch,
        chunks: isStarch ? 'white' : null,
        chunkFade: isStarch ? 0.7 : 0,
        pop: 0.35,
        popColor: '#fde68a',
        bubbleColor: '#fef3c7',
        alerts: {
          safe: 'Acid đặc bắt đầu hút nước khỏi chất hữu cơ.',
          warning: isStarch ? 'Tinh bột than hóa, cốc nóng lên nhanh.' : 'Đường than hóa, cốc nóng lên nhanh.',
          danger: 'Khí SO₂ kích ứng và cột carbon trào ra — tránh hít phải.'
        },
        observations: isStarch ? [
          { at: 0.04, text: 'Acid đặc tiếp xúc với tinh bột, bề mặt bắt đầu sẫm màu.' },
          { at: 0.22, text: 'Tinh bột mất nước, chuyển vàng rồi hóa than.', tone: 'warn' },
          { at: 0.44, text: 'Khối carbon đen xốp phồng lên, hơi nước bốc mạnh.', tone: 'warn' },
          { at: 0.66, text: 'Khí SO₂ kích ứng thoát ra — tuyệt đối không hít phải.', tone: 'danger' },
          { at: 0.88, text: 'Khối carbon phồng to, cốc rất nóng — cần găng chịu nhiệt.', tone: 'danger' }
        ] : [
          { at: 0.04, text: 'Acid đặc tiếp xúc với đường mía, bề mặt bắt đầu sẫm màu.' },
          { at: 0.22, text: 'Đường mất nước, chuyển nâu vàng rồi hóa than.', tone: 'warn' },
          { at: 0.44, text: 'Cột carbon đen xốp trào lên, hơi nước bốc mạnh.', tone: 'warn' },
          { at: 0.66, text: 'Khí SO₂ kích ứng thoát ra — tuyệt đối không hít phải.', tone: 'danger' },
          { at: 0.88, text: 'Khối carbon phồng to, cốc rất nóng — cần găng chịu nhiệt.', tone: 'danger' }
        ],
        mechanism: isStarch
          ? 'H₂SO₄ đặc háo nước rất mạnh, hút nước khỏi tinh bột (C₆H₁₀O₅)ₙ theo tỉ lệ 5 phân tử nước cho mỗi mắt xích, để lại khối carbon đen xốp. Phản ứng tỏa nhiệt lớn và sinh một phần SO₂ kích ứng.'
          : 'H₂SO₄ đặc háo nước rất mạnh, hút nước từ đường (C₁₂H₂₂O₁₁) theo tỉ lệ 11 phân tử nước, để lại cột carbon đen xốp. Phản ứng tỏa nhiệt lớn, hơi nước bốc lên; một phần SO₂/SO₃ sinh ra gây kích ứng đường hô hấp.',
        tips: [
          'Thực hiện trong tủ hút hoặc nơi thật thoáng khí.',
          'Không ngửi trực tiếp, giữ khoảng cách an toàn.',
          'Chất hữu cơ + acid đặc rất nóng, không chạm vào cốc.',
          'Hơi SO₂ gây ho, đau họng — rời khu vực ngay.'
        ],
        emergency: EMRG_SO2
      })
    });
  }

  function concAcidMetal(a, b, metalId){
    const metal = CHEM[metalId];
    const sulfate = metalId === 'mg' ? 'MgSO₄' : 'ZnSO₄';
    const peak = metalId === 'mg' ? 84 : 72;
    return reaction({
      title: `${metal.name} + H₂SO₄ đặc sinh SO₂`,
      summary: 'Acid đặc oxi hóa kim loại mạnh, giải phóng khí SO₂ độc.',
      badge: 'Khí độc SO₂',
      tone: 'red',
      ghs: ['corrosion', 'toxic', 'heat'],
      equation: `${spanOf(metal)} ${PLUS} 2 ${spanOf(CHEM.h2so4d, 'đặc')} ${ARROW} ${prods(sulfate, 'SO₂↑', '2H₂O')}`,
      run: mkRun({
        name: `${metal.formula} + H₂SO₄ đặc`,
        hint: 'H₂SO₄ đặc có tính oxi hóa mạnh — không dùng để điều chế H₂.',
        cond: 'H₂SO₄ đặc • kim loại mạnh • sinh SO₂',
        equationNote: 'Acid đặc oxi hóa kim loại thành muối sunfat, đồng thời bị khử thành SO₂ thay vì giải phóng H₂.',
        duration: 10000,
        liquidTop: 228,
        colorKeys: [[0, '#fbbf24'], [0.45, '#fde68a'], [1, '#e2e8f0']],
        tempKeys: [[0, 25], [0.2, 48], [0.45, peak], [0.75, peak - 8], [1, peak - 18]],
        phKeys: [[0, 0.4], [0.5, 0.8], [1, 1.1]],
        levelKeys: [[0, 'safe'], [0.1, 'warning'], [0.2, 'danger'], [1, 'danger']],
        bubbles: 0.85,
        steam: 0.5,
        gas: 0.9,
        gasType: 'so2',
        metal: true,
        metalShrink: 0.9,
        bubbleColor: '#fef3c7',
        alerts: {
          safe: 'Kim loại tiếp xúc với acid đặc.',
          warning: 'Sủi bọt mạnh, cốc nóng lên nhanh.',
          danger: 'Khí SO₂ độc thoát ra — rời khu vực ngay!'
        },
        observations: [
          { at: 0.03, text: `Thả ${metal.name.toLowerCase()} vào H₂SO₄ đặc — phản ứng bắt đầu.` },
          { at: 0.18, text: 'Sủi bọt mạnh, hơi khí có mùi hắc xuất hiện.', tone: 'warn' },
          { at: 0.34, text: 'SO₂ thoát ra, cốc nóng nhanh — khác hoàn toàn với acid loãng.', tone: 'danger' },
          { at: 0.62, text: 'Kim loại tan dần, dung dịch nóng và bốc hơi.', tone: 'danger' },
          { at: 0.86, text: 'Không hít khí — SO₂ gây bỏng đường hô hấp.', tone: 'danger' }
        ],
        mechanism: 'H₂SO₄ đặc có tính oxi hóa mạnh nhờ lưu huỳnh ở mức oxi hóa +6. Khi tác dụng với kim loại hoạt động, acid bị khử thành SO₂; đây là lý do không dùng H₂SO₄ đặc để điều chế H₂.',
        tips: [
          'Muốn điều chế H₂, dùng acid loãng (HCl hoặc H₂SO₄ loãng).',
          'Thí nghiệm với H₂SO₄ đặc phải làm trong tủ hút.',
          'Không hít khí SO₂; rời khu vực nếu thấy ho, rát họng.',
          'Đeo kính bảo hộ và găng tay chịu hóa chất.'
        ],
        emergency: EMRG_SO2
      })
    });
  }

  function hotConcSulfuricMetal(a, b, metalId){
    const metal = CHEM[metalId];
    const data = {
      cu: { salt: 'CuSO₄', metalCoef: 1, acidCoef: 2, so2Coef: 1, waterCoef: 2, peak: 126, color: '#38bdf8' },
      fe: { salt: 'Fe₂(SO₄)₃', metalCoef: 2, acidCoef: 6, so2Coef: 3, waterCoef: 6, peak: 136, color: '#d97706' },
      al: { salt: 'Al₂(SO₄)₃', metalCoef: 2, acidCoef: 6, so2Coef: 3, waterCoef: 6, peak: 140, color: '#e2e8f0' }
    }[metalId];
    return reaction({
      title: `${metal.name} + H₂SO₄ đặc nóng`,
      summary: 'Đun nóng phá lớp bảo vệ hoặc tạo điều kiện cho phản ứng oxi hóa – khử mạnh; khí SO₂ độc thoát ra.',
      badge: 'Phản ứng mạnh · SO₂',
      tone: 'red',
      ghs: ['corrosion', 'toxic', 'heat'],
      equation: `${data.metalCoef > 1 ? data.metalCoef + ' ' : ''}${spanOf(metal)} ${PLUS} ${data.acidCoef} ${spanOf(CHEM.h2so4d, 'đặc')} ${arrowWithConditions(['t°'])} ${prods(data.salt, `${data.so2Coef > 1 ? data.so2Coef : ''}SO₂↑`, `${data.waterCoef > 1 ? data.waterCoef : ''}H₂O`)}`,
      run: mkRun({
        name: `${metal.formula} + H₂SO₄ đặc nóng`,
        hint: 'Đun nóng nhẹ trong tủ hút — phản ứng mạnh và sinh khí SO₂ rất độc.',
        cond: 'H₂SO₄ đặc • đun nóng (t°) • sinh SO₂',
        equationNote: 'Khi đun nóng, H₂SO₄ đặc thể hiện tính oxi hóa mạnh. Kim loại bị oxi hóa tạo muối sunfat, còn acid bị khử thành SO₂ chứ không giải phóng H₂.',
        duration: 10000,
        liquidTop: 226,
        colorKeys: [[0, '#f8fafc'], [0.35, '#fef3c7'], [1, data.color]],
        tempKeys: [[0, 25], [0.18, 88], [0.5, data.peak], [0.78, data.peak - 8], [1, data.peak - 24]],
        phKeys: [[0, 0.5], [0.45, 1.1], [1, 2]],
        levelKeys: [[0, 'safe'], [0.08, 'warning'], [0.22, 'danger'], [1, 'danger']],
        bubbles: 0.95,
        steam: 0.68,
        gas: 0.98,
        gasType: 'so2',
        metal: true,
        metalShrink: 0.92,
        bubbleColor: '#fef3c7',
        alerts: {
          safe: 'Hỗn hợp bắt đầu được đun nóng.',
          warning: 'Sủi bọt mạnh, dung dịch nóng lên nhanh.',
          danger: 'Khí SO₂ độc thoát ra — rời khu vực ngay!'
        },
        observations: [
          { at: 0.04, text: `Đun nóng ${metal.name.toLowerCase()} với H₂SO₄ đặc.` },
          { at: 0.2, text: 'Lớp bảo vệ trên bề mặt kim loại bị phá vỡ, sủi bọt bắt đầu.', tone: 'warn' },
          { at: 0.42, text: 'Phản ứng mạnh, khí SO₂ có mùi hắc thoát ra.', tone: 'danger' },
          { at: 0.7, text: 'Kim loại tan dần, dung dịch chuyển màu và cốc rất nóng.', tone: 'danger' },
          { at: 0.9, text: 'Không hít khí — SO₂ gây bỏng đường hô hấp.', tone: 'danger' }
        ],
        mechanism: 'H₂SO₄ đặc nóng oxi hóa kim loại thành ion kim loại và bị khử thành SO₂. Với Fe và Al, nhiệt làm phá vỡ lớp oxide gây thụ động hóa ở điều kiện nguội.',
        tips: [
          'Chỉ thực hiện trong tủ hút với lượng nhỏ.',
          'Không đậy kín dụng cụ đang sinh khí.',
          'Không hít SO₂; rời khu vực nếu ho hoặc rát họng.',
          'Dùng kính bảo hộ, găng tay hóa chất và dụng cụ chịu nhiệt.'
        ],
        emergency: EMRG_SO2
      })
    });
  }

  function passivatedIron(a, b){
    return inertReaction(a, b, {
      title: 'Sắt bị thụ động hóa',
      summary: 'H₂SO₄ đặc nguội phủ lớp oxide lên sắt, ngăn phản ứng tiếp diễn.',
      badge: 'Thụ động hóa',
      noChange: true,
      conditionHint: 'Sắt bị thụ động hóa trong H₂SO₄ đặc nguội — thử bật Đun nóng (t°) để quan sát phản ứng mạnh.',
      level: 'warning',
      equation: stateTag('bề mặt thụ động — không ghi phương trình phản ứng'),
      note: 'Lớp oxide mỏng, đặc hình thành trên bề mặt sắt, bảo vệ kim loại khỏi acid đặc nguội.',
      reason: 'Fe bị thụ động hóa trong H₂SO₄ đặc nguội: bề mặt phủ lớp oxide bảo vệ nên không thấy sủi bọt khí.',
      hint: 'Quan sát bề mặt thanh sắt trong H₂SO₄ đặc nguội.',
      observations: [
        { at: 0.05, text: 'Nhúng thanh sắt vào H₂SO₄ đặc nguội.' },
        { at: 0.35, text: 'Bề mặt kim loại sẫm lại, không có bọt khí.' },
        { at: 0.7, text: 'Lớp oxide bảo vệ hình thành — sắt bị thụ động hóa.' }
      ],
      tips: [
        'Không nhầm thụ động hóa với “không có phản ứng hóa học”.',
        'Không chạm tay trần vào acid đặc.',
        'Khi đun nóng, phản ứng có thể xảy ra theo hướng khác.'
      ],
      successNote: 'Thụ động hóa giúp bảo vệ sắt, nhưng acid đặc vẫn rất nguy hiểm khi tiếp xúc.'
    });
  }

  function copperColdAcid(a, b){
    return inertReaction(a, b, {
      title: 'Đồng không phản ứng với acid đặc nguội',
      summary: 'Cu đứng sau H và cần đun nóng mới phản ứng với H₂SO₄ đặc.',
      badge: 'Cần đun nóng',
      noChange: true,
      conditionHint: 'Không phản ứng ở điều kiện thường — thử bật Đun nóng (t°) để Cu tác dụng với H₂SO₄ đặc.',
      level: 'warning',
      equation: `${spanOf(CHEM.cu)} ${PLUS} ${spanOf(CHEM.h2so4d, 'đặc')} ${ARROW} ${stateTag('không phản ứng ở nhiệt độ thường')}`,
      note: 'Ở nhiệt độ thường, Cu không phản ứng với H₂SO₄ đặc; cần đun nóng để phản ứng oxi hóa – khử xảy ra.',
      reason: 'Đồng kém hoạt động và không phản ứng với H₂SO₄ đặc nguội; cần cung cấp nhiệt để phản ứng.',
      hint: 'Quan sát thanh đồng trong H₂SO₄ đặc nguội.',
      observations: [
        { at: 0.06, text: 'Nhúng thanh đồng vào H₂SO₄ đặc nguội.' },
        { at: 0.4, text: 'Không có bọt khí, dung dịch không đổi màu.' },
        { at: 0.76, text: 'Cần đun nóng mới có phản ứng — không kết luận vội.' }
      ],
      tips: [
        'Không đun acid đặc trong dụng cụ kín.',
        'Nếu đun nóng, khí SO₂ độc có thể sinh ra.',
        'Thực hiện trong tủ hút và có giám sát.'
      ],
      successNote: 'Điều kiện nhiệt độ quyết định phản ứng có xảy ra hay không.'
    });
  }

  function acidMetal(acid, metal){
    if (metal.id === 'al') return aluminiumAcid(acid);
    const info = acidMetalGeneric(acid, metal);
    if (!info) return noData(acid, metal);
    const strong = info.strong;
    const salt = info.salt;
    const power = info.power;
    const endColor = metal.id === 'fe' ? '#bbf7d0' : ionColor(metal.element ? metal.element.sym : '');
    const temps = info.temps;
    const phs = info.phs;
    return reaction({
      title: `${metal.name} + ${acid.formula}: sinh khí H₂`,
      summary: strong ? 'Kim loại tan dần, sủi bọt H₂ và tỏa nhiệt.' : 'Acid yếu tác dụng chậm, bọt khí H₂ ít hơn.',
      badge: 'Sinh khí H₂',
      tone: strong ? 'amber' : 'sky',
      ghs: unionGhs(acid, metal, ['flammable']),
      equation: `${spanOf(metal)} ${PLUS} 2 ${spanOf(acid)} ${ARROW} ${prods(salt, 'H₂↑')}`,
      run: mkRun({
        name: `${acid.formula} + ${metal.formula}`,
        hint: strong ? 'Thả kim loại vào acid — bọt khí H₂ sủi mạnh.' : 'Acid yếu phản ứng chậm với kim loại.',
        cond: strong ? 'Acid mạnh • kim loại hoạt động' : 'Acid yếu • phản ứng chậm',
        equationNote: 'Kim loại đứng trước H trong dãy hoạt động đẩy được H ra khỏi acid, giải phóng H₂ dễ cháy.',
        duration: 10000,
        liquidTop: 232,
        colorKeys: [[0, acid.color], [0.45, acid.color], [1, endColor]],
        tempKeys: temps,
        phKeys: phs,
        levelKeys: strong ? [[0, 'safe'], [0.12, 'warning'], [1, 'warning']] : [[0, 'safe'], [1, 'safe']],
        bubbles: strong ? power : power * 0.42,
        steam: strong && metal.id === 'mg' ? 0.3 : strong && metal.id === 'zn' ? 0.15 : 0,
        metal: true,
        metalShrink: 0.93,
        pop: strong ? { mg: 0.5, zn: 0.35, fe: 0.2 }[metal.id] : 0.15,
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Kim loại bắt đầu tan trong acid.',
          warning: 'Tỏa nhiệt và sinh H₂ — tránh xa nguồn lửa.',
          danger: 'Nhiệt độ và khí H₂ vượt ngưỡng an toàn.'
        },
        observations: [
          { at: 0.03, text: `Thả ${metal.name.toLowerCase()} vào ${acid.formula} — phản ứng bắt đầu.` },
          { at: 0.16, text: 'Bọt khí H₂ sủi mạnh, bám kín bề mặt kim loại.', tone: strong ? 'warn' : 'info' },
          { at: 0.4, text: 'Kim loại tan dần, dung dịch nóng lên.', tone: strong ? 'warn' : 'info' },
          { at: 0.66, text: 'Khí H₂ tích tụ phía trên — tránh xa mọi nguồn lửa.', tone: strong ? 'danger' : 'warn' },
          { at: 0.88, text: 'Thanh kim loại gần tan hết; cẩn thận cốc nóng.' }
        ],
        mechanism: 'Kim loại hoạt động hơn hiđro đẩy H ra khỏi acid, tạo muối và khí H₂. Phản ứng tỏa nhiệt; H₂ dễ cháy nên tuyệt đối không đưa lửa lại gần.',
        tips: [
          'Chỉ dùng lượng kim loại nhỏ, trong dụng cụ chịu nhiệt.',
          'Không đưa nguồn lửa đến gần khí H₂.',
          'Kẹp ống nghiệm hướng miệng ra xa người quan sát.',
          'Đeo kính bảo hộ và găng tay khi thao tác.'
        ],
        emergency: strong ? EMRG_H2 : null
      })
    });
  }

  function aluminiumAcid(acid){
    const sulfuric = acid.id === 'h2so4l';
    const strong = acid.id === 'hcl' || sulfuric;
    const salt = acid.id === 'hcl' ? '2AlCl₃' : sulfuric ? 'Al₂(SO₄)₃' : '2Al(CH₃COO)₃';
    const acidCoef = sulfuric ? 3 : 6;
    return reaction({
      title: `Nhôm tan trong ${acid.formula} sinh H₂`,
      summary: 'Lớp oxide bị phá vỡ, nhôm tan dần và giải phóng khí H₂ dễ cháy.',
      badge: 'Sinh khí H₂',
      tone: strong ? 'amber' : 'sky',
      ghs: unionGhs(acid, CHEM.al, ['flammable']),
      equation: `2 ${spanOf(CHEM.al)} ${PLUS} ${acidCoef} ${spanOf(acid)} ${ARROW} ${prods(salt, '3H₂↑')}`,
      run: mkRun({
        name: `${acid.formula} + Al`,
        hint: 'Thả lá nhôm vào acid — lớp oxide tan trước, sau đó sủi bọt H₂.',
        cond: strong ? 'Acid mạnh • nhôm tan, sinh H₂' : 'Acid yếu • phản ứng chậm',
        equationNote: 'Acid hòa tan lớp Al₂O₃ bảo vệ rồi tấn công nhôm kim loại, giải phóng H₂. Nhôm tan chậm hơn Mg nhưng mạnh hơn Fe.',
        duration: 11000,
        liquidTop: 232,
        colorKeys: [[0, acid.color], [0.5, acid.color], [1, '#e2e8f0']],
        tempKeys: strong ? [[0, 25], [0.2, 45], [0.55, 72], [1, 64]] : [[0, 25], [0.6, 32], [1, 30]],
        phKeys: strong ? [[0, 1], [0.35, 2.2], [0.7, 3.4], [1, 4.2]] : [[0, 3], [0.6, 4.4], [1, 5.2]],
        levelKeys: strong ? [[0, 'safe'], [0.12, 'warning'], [1, 'warning']] : [[0, 'safe'], [1, 'safe']],
        bubbles: strong ? 0.88 : 0.3,
        steam: strong ? 0.25 : 0,
        metal: true,
        metalShrink: 0.9,
        pop: strong ? 0.55 : 0.12,
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Acid bắt đầu hòa tan lớp oxide trên nhôm.',
          warning: 'Nhôm tan và sinh H₂ — tránh xa nguồn lửa.',
          danger: 'Nhiệt và khí H₂ tăng — dừng quan sát!'
        },
        observations: [
          { at: 0.03, text: 'Thả lá nhôm vào acid — bề mặt hơi xám, bọt khí còn ít.' },
          { at: 0.18, text: 'Lớp oxide bị hòa tan, bọt khí H₂ sủi mạnh dần.', tone: strong ? 'warn' : 'info' },
          { at: 0.45, text: 'Nhôm tan dần, dung dịch nóng lên rõ rệt.', tone: strong ? 'warn' : 'info' },
          { at: 0.72, text: 'Khí H₂ tích tụ phía trên — tuyệt đối không để gần lửa.', tone: strong ? 'danger' : 'warn' }
        ],
        mechanism: 'Bề mặt nhôm luôn có lớp Al₂O₃ rất bền. Acid hòa tan lớp oxide này trước, sau đó H⁺ oxi hóa nhôm thành Al³⁺ và bị khử thành H₂. Đây là lí do nhôm cần thời gian “khởi động” so với magie.',
        tips: [
          'Dùng lượng nhôm nhỏ, cốc chịu nhiệt, nơi thoáng khí.',
          'Không đưa lửa lại gần khí H₂.',
          'Acid bắn vào mắt rất nguy hiểm — đeo kính bảo hộ.',
          'Rửa dụng cụ ngay sau thí nghiệm.'
        ],
        emergency: strong ? EMRG_H2 : null
      })
    });
  }

  function aluminiumBase(base, metal){
    const aluminate = { naoh: '2NaAlO₂', koh: '2KAlO₂', caoh2: 'Ca(AlO₂)₂', baoh2: 'Ba(AlO₂)₂' }[base.id] || '2NaAlO₂';
    const mono = base.id === 'caoh2' || base.id === 'baoh2';
    return reaction({
      title: 'Nhôm tan trong kiềm mạnh',
      summary: 'Nhôm lưỡng tính: tan trong kiềm mạnh, giải phóng H₂ và tạo aluminate.',
      badge: 'Sinh khí H₂',
      tone: 'amber',
      ghs: unionGhs(base, metal, ['flammable']),
      equation: `2 ${spanOf(metal)} ${PLUS} ${mono ? '' : '2 '}${spanOf(base)} ${PLUS} 2 ${spanOf(CHEM.h2o)} ${ARROW} ${prods(aluminate, '3H₂↑')}`,
      run: mkRun({
        name: `${metal.formula} + ${base.formula}`,
        hint: 'Thả lá nhôm vào kiềm mạnh — bọt khí H₂ sủi lên sau khi lớp oxide tan.',
        cond: 'Kiềm mạnh • nhôm lưỡng tính',
        equationNote: 'Nhôm tan trong kiềm tạo muối aluminate và khí H₂. Phản ứng chậm lúc đầu do lớp oxide, sau đó mạnh dần.',
        duration: 11000,
        liquidTop: 230,
        colorKeys: [[0, base.color], [0.5, '#e0f2fe'], [1, '#e2e8f0']],
        tempKeys: [[0, 25], [0.35, 44], [0.7, 58], [1, 52]],
        phKeys: [[0, base.ph], [0.5, 12.2], [1, 11.6]],
        levelKeys: [[0, 'safe'], [0.14, 'warning'], [1, 'warning']],
        bubbles: 0.92,
        steam: 0.2,
        metal: true,
        metalShrink: 0.88,
        pop: 0.55,
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Kiềm đang hòa tan lớp oxide trên nhôm.',
          warning: 'Sủi bọt H₂ và tỏa nhiệt — tránh nguồn lửa.',
          danger: 'Khí H₂ và kiềm ăn da — dừng quan sát!'
        },
        observations: [
          { at: 0.03, text: `Thả lá nhôm vào ${base.formula}.` },
          { at: 0.2, text: 'Lớp oxide tan dần, bọt khí H₂ bắt đầu sủi mạnh.', tone: 'warn' },
          { at: 0.46, text: 'Nhôm tan nhanh, dung dịch ấm lên.', tone: 'warn' },
          { at: 0.72, text: 'Khí H₂ tích tụ — không để gần lửa; kiềm gây bỏng da.', tone: 'danger' }
        ],
        mechanism: 'Nhôm là kim loại lưỡng tính. Trong kiềm mạnh, lớp Al₂O₃ bị hòa tan, sau đó nhôm tan tạo ion aluminate AlO₂⁻ và giải phóng H₂. Cùng một kim loại nhưng lại tan trong cả acid lẫn kiềm.',
        tips: [
          'Kiềm ăn da rất mạnh — đeo kính và găng tay.',
          'Không đậy kín bình khi đang sinh khí H₂.',
          'Không để khí H₂ gần nguồn lửa hoặc tia lửa.',
          'Xử lý dung dịch kiềm dư đúng quy định.'
        ],
        emergency: EMRG_H2
      })
    });
  }

  function passivatedAluminium(a, b){
    return inertReaction(a, b, {
      title: 'Nhôm bị thụ động hóa',
      summary: 'H₂SO₄ đặc nguội phủ lớp oxide bền lên nhôm, ngăn phản ứng tiếp diễn.',
      badge: 'Thụ động hóa',
      noChange: true,
      conditionHint: 'Nhôm bị thụ động hóa trong H₂SO₄ đặc nguội — thử bật Đun nóng (t°) để phá màng bảo vệ.',
      level: 'warning',
      equation: `${spanOf(CHEM.al)} ${PLUS} ${spanOf(CHEM.h2so4d, 'đặc')} ${ARROW} ${stateTag('bề mặt thụ động')}`,
      note: 'Lớp Al₂O₃ mỏng, đặc hình thành trên bề mặt nhôm, bảo vệ kim loại khỏi acid đặc nguội.',
      reason: 'Nhôm bị thụ động hóa trong H₂SO₄ đặc nguội: lớp oxide bảo vệ dày lên nên không thấy sủi bọt khí.',
      hint: 'Quan sát lá nhôm trong H₂SO₄ đặc nguội.',
      observations: [
        { at: 0.05, text: 'Nhúng lá nhôm vào H₂SO₄ đặc nguội.' },
        { at: 0.35, text: 'Bề mặt kim loại sẫm lại, không có bọt khí.' },
        { at: 0.7, text: 'Lớp oxide bảo vệ hình thành — nhôm bị thụ động hóa.' }
      ],
      tips: [
        'Không nhầm thụ động hóa với “không có phản ứng hóa học”.',
        'Không chạm tay trần vào acid đặc.',
        'Khi đun nóng, phản ứng có thể xảy ra theo hướng khác.'
      ],
      successNote: 'Lớp oxide bảo vệ giúp nhôm bền trong acid đặc nguội.'
    });
  }

  function aluminiumDisplacement(metal, salt){
    const data = {
      cuso4: { saltProduct: 'Al₂(SO₄)₃', displaced: '3Cu↓', start: '#38bdf8', end: '#e2e8f0', temp: 36, colorName: 'đồng đỏ' },
      cucl2: { saltProduct: '2AlCl₃', displaced: '3Cu↓', start: '#22c55e', end: '#e2e8f0', temp: 34, colorName: 'đồng đỏ' },
      agno3: { saltProduct: 'Al(NO₃)₃', displaced: '3Ag↓', start: '#f8fafc', end: '#f1f5f9', temp: 33, colorName: 'bạc sáng' }
    }[salt.id];
    return reaction({
      title: `${metal.name} đẩy ${salt.id === 'agno3' ? 'bạc' : 'đồng'} khỏi muối`,
      summary: 'Nhôm hoạt động mạnh hơn, đẩy kim loại yếu hơn ra khỏi dung dịch muối.',
      badge: 'Phản ứng thế',
      tone: 'sky',
      ghs: unionGhs(metal, salt),
      equation: salt.id === 'agno3'
        ? `${spanOf(metal)} ${PLUS} 3 ${spanOf(salt)} ${ARROW} ${prods(data.saltProduct, data.displaced)}`
        : `2 ${spanOf(metal)} ${PLUS} 3 ${spanOf(salt)} ${ARROW} ${prods(data.saltProduct, data.displaced)}`,
      run: mkRun({
        name: `${metal.formula} + ${salt.formula}`,
        hint: 'Nhúng lá nhôm vào dung dịch muối và quan sát lớp kim loại bám trên bề mặt.',
        cond: 'Nhôm hoạt động hơn • phản ứng thế',
        equationNote: 'Nhôm nhường electron cho ion kim loại yếu hơn; kim loại mới bám lên bề mặt lá nhôm, dung dịch nhạt màu dần.',
        duration: 10000,
        liquidTop: 228,
        colorKeys: [[0, data.start], [0.45, data.end], [1, data.end]],
        tempKeys: [[0, 25], [0.5, data.temp], [1, data.temp - 2]],
        phKeys: [[0, salt.ph], [1, Math.max(3, salt.ph - 1)]],
        levelKeys: [[0, 'safe'], [0.2, 'warning'], [1, 'warning']],
        metal: true,
        metalShrink: 0.16,
        pop: 0.15,
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Lá nhôm tiếp xúc với dung dịch muối.',
          warning: 'Kim loại mới bám lên bề mặt — quan sát màu dung dịch.',
          danger: 'Nguy cơ cao — dừng quan sát!'
        },
        observations: [
          { at: 0.03, text: `Nhúng lá nhôm vào ${salt.formula}.` },
          { at: 0.2, text: 'Lớp oxide mỏng tan dần, bề mặt nhôm hoạt động mạnh hơn.', tone: 'warn' },
          { at: 0.45, text: `Một lớp ${data.colorName} bám lên lá nhôm.` },
          { at: 0.72, text: 'Màu dung dịch nhạt dần — phản ứng gần hoàn tất.' }
        ],
        mechanism: 'Nhôm đứng trước kim loại kém hoạt động trong dãy điện hóa. Al nhường electron, ion kim loại nhận electron thành kim loại bám trên bề mặt. Lớp oxide ban đầu làm phản ứng chậm hơn.',
        tips: [
          'AgNO₃ để lại vết đen trên da và quần áo — đeo găng tay.',
          'Dùng lượng nhỏ dung dịch muối, tránh đổ ra môi trường.',
          'Thu gom kim loại và dung dịch sau thí nghiệm.',
          'Rửa tay sau khi thao tác.'
        ],
        successNote: 'Lớp kim loại bám và màu dung dịch nhạt đi chứng tỏ phản ứng thế đã xảy ra.'
      })
    });
  }

  function acidCarbonate(acid, carbonate){
    const coefs = carbonateProductsGeneric(acid, carbonate);
    if (!coefs) return noData(acid, carbonate);
    const strong = acid.acid ? !!acid.acid.strong : acid.id !== 'ch3cooh';
    const coated = (acid.id === 'h2so4d' || acid.id === 'h2so4l') && carbonate.id === 'caco3';
    const endPh = acid.id === 'h2so4d' ? 2.4 : strong ? 3.6 : 5.4;
    return reaction({
      title: 'Acid tác dụng với muối carbonate',
      summary: 'Sủi bọt khí CO₂ — hiện tượng đặc trưng của muối carbonate.',
      badge: 'Sinh khí CO₂',
      tone: strong ? 'amber' : 'sky',
      ghs: unionGhs(acid, carbonate, strong ? ['corrosion'] : []),
      equation: `${coefs.acidCoef > 1 ? coefs.acidCoef + ' ' : ''}${spanOf(acid)} ${PLUS} ${coefs.carbonCoef > 1 ? coefs.carbonCoef + ' ' : ''}${spanOf(carbonate)} ${ARROW} ${prods(...coefs.products)}`,
      run: mkRun({
        name: `${acid.formula} + ${carbonate.formula}`,
        hint: 'Cho acid vào muối carbonate và quan sát bọt khí.',
        cond: strong ? 'Acid mạnh • sủi bọt CO₂' : 'Acid yếu • sủi bọt nhẹ',
        equationNote: 'Ion H⁺ của acid phản ứng với ion CO₃²⁻/HCO₃⁻, giải phóng CO₂. Phản ứng cũng tỏa ít nhiệt.',
        duration: 9000,
        liquidTop: 228,
        colorKeys: [[0, acid.color], [0.4, acid.color], [1, '#f1f5f9']],
        tempKeys: [[0, 25], [0.35, 31], [1, 29]],
        phKeys: [[0, acid.ph], [0.5, (acid.ph + endPh) / 2], [1, endPh]],
        levelKeys: strong ? [[0, 'safe'], [0.1, 'warning'], [1, 'warning']] : [[0, 'safe'], [1, 'safe']],
        bubbles: coated ? 0.45 : 0.9,
        pop: strong ? 0.3 : 0.12,
        chunks: carbonate.id === 'caco3' ? 'white' : null,
        chunkFade: carbonate.id === 'caco3' ? 0.6 : 0,
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Acid tiếp xúc với muối carbonate.',
          warning: 'Sủi bọt CO₂ mạnh — tránh để acid bắn ra.',
          danger: 'Nguy cơ cao — dừng quan sát!'
        },
        observations: [
          { at: 0.03, text: `Cho ${acid.formula} vào ${carbonate.formula}.` },
          { at: 0.16, text: 'Bọt khí CO₂ sủi lên từ bề mặt chất rắn/dung dịch.', tone: strong ? 'warn' : 'info' },
          { at: 0.42, text: coated ? 'Lớp CaSO₄ ít tan phủ bề mặt, phản ứng chậm dần.' : 'Khí CO₂ thoát ra liên tục, dung dịch sủi bọt.', tone: 'warn' },
          { at: 0.75, text: 'Bọt khí giảm dần khi acid hoặc carbonate được tiêu thụ.' }
        ],
        mechanism: 'Muối carbonate tác dụng với acid tạo muối mới, CO₂ và nước. Với CaCO₃ và H₂SO₄, lớp CaSO₄ ít tan bám trên bề mặt làm phản ứng chậm lại.',
        tips: [
          'Giữ bình thoáng, không đậy kín khi đang sủi mạnh.',
          'Tránh để acid bắn vào mắt; đeo kính bảo hộ.',
          'CO₂ không duy trì sự cháy và có thể gây ngạt trong phòng kín.',
          'Không dùng phản ứng này để thay thế bình chữa cháy.'
        ],
        successNote: 'CO₂ là khí không màu — nhận biết bằng bọt khí và làm đục nước vôi trong.'
      })
    });
  }

  function acidOxide(acid, oxide){
    const key = `${oxide.id}|${acid.id}`;
    const table = {
      'cao|hcl': { product: 'CaCl₂', end: '#e0f2fe', temp: 55, level: 'warning', phEnd: 3.2 },
      'cao|h2so4d': { product: 'CaSO₄↓', end: '#f1f5f9', temp: 92, level: 'danger', phEnd: 2.6 },
      'cao|ch3cooh': { product: '(CH₃COO)₂Ca', end: '#f8fafc', temp: 36, level: 'safe', phEnd: 5.2 },
      'cuo|hcl': { product: 'CuCl₂', end: '#22c55e', temp: 40, level: 'safe', phEnd: 2.8 },
      'cuo|h2so4d': { product: 'CuSO₄', end: '#38bdf8', temp: 48, level: 'warning', phEnd: 2.2 },
      'cuo|ch3cooh': { product: '(CH₃COO)₂Cu', end: '#16a34a', temp: 31, level: 'safe', phEnd: 4.8 }
    };
    const info = table[key] || acidOxideInfoGeneric(acid, oxide);
    if (!info) return noData(acid, oxide);
    const hot = info.temp >= 60;
    const copper = oxide.id === 'cuo';
    const oxAtoms = formulaAtoms(oxide.formula);
    const nO = oxAtoms.O || 1;
    const md = oxide.oxide || {};
    const nMet = md.cation ? (oxAtoms[md.cation] || 1) : 1;
    const aH = Math.abs(acid.acid ? acid.acid.charge : 1) || 1;
    const metCharge = Math.abs(md.charge || 2);
    const saltCations = aH / gcdInt(metCharge, aH);
    const hNeed = 2 * nO;
    const L = hNeed / gcdInt(hNeed, aH) * aH;
    const oxideCoef = L / hNeed;
    const acidCoef = L / aH;
    const waterCoef = nO * oxideCoef;
    const saltCoef = nMet * oxideCoef / saltCations;
    return reaction({
      title: `Oxit bazơ tan trong ${acid.formula}`,
      summary: copper
        ? 'Chất rắn đen tan dần, dung dịch chuyển xanh — oxit bazơ tác dụng với acid.'
        : 'Chất rắn trắng tan, tỏa nhiệt mạnh — oxit bazơ tác dụng với acid.',
      badge: 'Oxit bazơ + acid',
      tone: hot ? 'amber' : 'sky',
      ghs: unionGhs(acid, oxide, hot ? ['heat'] : []),
      equation: `${oxideCoef > 1 ? oxideCoef + ' ' : ''}${spanOf(oxide)} ${PLUS} ${acidCoef > 1 ? acidCoef + ' ' : ''}${spanOf(acid)} ${ARROW} ${prods(`${saltCoef > 1 ? saltCoef : ''}${info.product}`, `${waterCoef > 1 ? waterCoef : ''}H₂O`)}`,
      run: mkRun({
        name: `${oxide.formula} + ${acid.formula}`,
        hint: 'Cho oxit kim loại vào acid và quan sát chất rắn tan, màu dung dịch đổi.',
        cond: hot ? 'Oxit bazơ + acid đặc • tỏa nhiệt mạnh' : 'Điều kiện thường • oxit bazơ + acid',
        equationNote: 'Oxit bazơ tác dụng với acid tạo muối và nước. Chất rắn tan dần; với CuO, dung dịch chuyển xanh đặc trưng của ion Cu²⁺.',
        duration: 10000,
        liquidTop: 226,
        colorKeys: [[0, acid.color], [0.45, info.end], [1, info.end]],
        tempKeys: [[0, 25], [0.25, 25 + (info.temp - 25) * 0.5], [0.65, info.temp], [1, info.temp - 5]],
        phKeys: [[0, acid.ph], [0.5, (acid.ph + info.phEnd) / 2], [1, info.phEnd]],
        levelKeys: info.level === 'danger'
          ? [[0, 'safe'], [0.06, 'warning'], [0.3, 'danger'], [1, 'danger']]
          : info.level === 'warning'
            ? [[0, 'safe'], [0.15, 'warning'], [1, 'warning']]
            : [[0, 'safe'], [1, 'safe']],
        bubbles: 0.18,
        steam: hot ? 0.45 : info.temp > 40 ? 0.15 : 0,
        chunks: copper ? 'dark' : 'white',
        chunkFade: 0.55,
        pop: hot ? 0.3 : 0.1,
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Oxit bắt đầu tan trong acid.',
          warning: 'Chất rắn tan, dung dịch nóng lên — cần bảo hộ.',
          danger: 'Nhiệt độ rất cao, hơi acid bốc lên — dừng quan sát!'
        },
        observations: [
          { at: 0.03, text: `Cho ${oxide.formula} vào ${acid.formula}.` },
          { at: 0.2, text: copper ? 'Chất rắn đen bắt đầu tan, dung dịch ngả xanh.' : 'Chất rắn trắng tan dần, dung dịch nóng lên.', tone: info.level === 'danger' ? 'danger' : 'warn' },
          { at: 0.48, text: copper ? 'Màu xanh của ion Cu²⁺ hiện rõ trong dung dịch.' : 'Oxit tan gần hết, hơi nước bốc lên.', tone: info.level === 'safe' ? 'info' : 'warn' },
          { at: 0.78, text: info.level === 'danger' ? 'Cốc rất nóng, hơi acid thoát ra — không chạm vào.' : 'Phản ứng gần hoàn tất, dung dịch muối trong dần.' }
        ],
        mechanism: 'Oxit bazơ (CaO, CuO) tác dụng với acid tạo muối và nước. Đây là phản ứng trao đổi ion kèm hòa tan chất rắn. Với CaO và H₂SO₄ đặc, nhiệt hydrat hóa cộng với nhiệt trung hòa làm hỗn hợp rất nóng, dễ sôi bắn.',
        tips: [
          'Cho oxit từ từ vào acid, không đổ ngược acid vào oxit nóng.',
          'Đeo kính bảo hộ và găng tay; làm nơi thoáng khí.',
          'Không dùng cốc thủy tinh thường cho hỗn hợp quá nóng.',
          'Rửa dụng cụ ngay sau thí nghiệm.'
        ],
        successNote: copper
          ? 'Dung dịch xanh là dấu hiệu ion Cu²⁺ được giải phóng khi CuO tan.'
          : 'Oxit bazơ tan trong acid tạo muối và nước.'
      })
    });
  }

  function quicklimeWater(a, b){
    return reaction({
      title: 'Tôi vôi — CaO gặp nước',
      summary: 'Vôi sống tan, tỏa nhiệt dữ dội, nước sôi lăn tăn và hơi bốc mạnh.',
      badge: 'Tỏa nhiệt rất mạnh',
      tone: 'amber',
      ghs: ['corrosion', 'heat'],
      equation: `${spanOf(CHEM.cao)} ${PLUS} ${spanOf(CHEM.h2o)} ${ARROW} ${prods('Ca(OH)₂')}`,
      run: mkRun({
        name: 'CaO + H₂O (tôi vôi)',
        hint: 'Cho vôi sống vào nước — quan sát hơi nước và sự nóng lên.',
        cond: 'Tỏa nhiệt rất mạnh • nước có thể sôi cục bộ',
        equationNote: 'CaO kết hợp với nước tạo Ca(OH)₂, giải phóng lượng nhiệt rất lớn. Đây là phản ứng tỏa nhiệt mạnh thường gặp trong tôi vôi.',
        duration: 10000,
        liquidTop: 226,
        colorKeys: [[0, '#f1f5f9'], [0.4, '#f0f9ff'], [1, '#e0f2fe']],
        tempKeys: [[0, 25], [0.1, 48], [0.25, 82], [0.45, 100], [0.7, 96], [1, 70]],
        phKeys: [[0, 7], [0.3, 10.8], [0.65, 12.2], [1, 12.4]],
        levelKeys: [[0, 'safe'], [0.06, 'warning'], [0.3, 'danger'], [1, 'danger']],
        bubbles: 0.4,
        steam: 0.9,
        chunks: 'white',
        chunkFade: 0.7,
        pop: 0.9,
        popColor: '#f8fafc',
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Vôi sống bắt đầu tiếp xúc với nước.',
          warning: 'Hơi nước bốc mạnh, cốc nóng nhanh — giữ khoảng cách.',
          danger: 'Nước có thể sôi bắn và Ca(OH)₂ ăn da — dừng quan sát!'
        },
        observations: [
          { at: 0.03, text: 'Cho vôi sống vào nước — các cục rắn bắt đầu vỡ ra.' },
          { at: 0.12, text: 'Hơi nước bốc lên, các bọt nhỏ vỡ lách tách trên mặt nước.', tone: 'warn' },
          { at: 0.32, text: 'Hỗn hợp nóng dữ dội, cốc rung nhẹ — nhiệt độ tiến gần 100°C.', tone: 'danger' },
          { at: 0.55, text: 'Vôi tan thành nước vôi trong, vẫn rất nóng và ăn da.', tone: 'danger' },
          { at: 0.82, text: 'Để nguội hoàn toàn trước khi chạm vào — Ca(OH)₂ gây bỏng kiềm.' }
        ],
        mechanism: 'CaO + H₂O → Ca(OH)₂ là phản ứng hóa hợp tỏa rất nhiều nhiệt (tôi vôi). Nhiệt này có thể làm nước sôi cục bộ, bắn các giọt kiềm nóng ra ngoài. Ca(OH)₂ là bazơ mạnh, gây bỏng kiềm.',
        tips: [
          'Chỉ dùng lượng vôi sống rất nhỏ, trong cốc chịu nhiệt.',
          'Đeo kính bảo hộ, găng tay và giữ mặt cách xa miệng cốc.',
          'Tuyệt đối không làm trong bình kín — hơi nước và nhiệt có thể làm bật nắp.',
          'Nếu kiềm bắn vào da: rửa ngay bằng nước mát 15–20 phút.'
        ],
        successNote: 'Tôi vôi tỏa nhiệt mạnh — vôi sống và nước vôi đều ăn da, cần bảo hộ đầy đủ.'
      })
    });
  }

  function neutralization(acid, base){
    const table = {
      hcl: {
        naoh: { products: ['NaCl', 'H₂O'], finalPh: 7, temp: 38 },
        caoh2: { products: ['CaCl₂', '2H₂O'], finalPh: 7, temp: 36 },
        koh: { products: ['KCl', 'H₂O'], finalPh: 7, temp: 38 },
        baoh2: { products: ['BaCl₂', '2H₂O'], finalPh: 7, temp: 37 },
        nh3: { products: ['NH₄Cl'], finalPh: 5.5, temp: 30 }
      },
      h2so4d: {
        naoh: { products: ['Na₂SO₄', '2H₂O'], finalPh: 7, temp: 72 },
        caoh2: { products: ['CaSO₄', '2H₂O'], finalPh: 7, temp: 68, cloudy: true },
        koh: { products: ['K₂SO₄', '2H₂O'], finalPh: 7, temp: 72 },
        baoh2: { products: ['BaSO₄↓', '2H₂O'], finalPh: 7, temp: 70, cloudy: true },
        nh3: { products: ['(NH₄)₂SO₄'], finalPh: 5.5, temp: 55 }
      },
      ch3cooh: {
        naoh: { products: ['CH₃COONa', 'H₂O'], finalPh: 8.5, temp: 33 },
        caoh2: { products: ['(CH₃COO)₂Ca', '2H₂O'], finalPh: 8.2, temp: 32 },
        koh: { products: ['CH₃COOK', 'H₂O'], finalPh: 8.5, temp: 33 },
        baoh2: { products: ['(CH₃COO)₂Ba', '2H₂O'], finalPh: 8.2, temp: 32 },
        nh3: { products: ['CH₃COONH₄'], finalPh: 7, temp: 29 }
      }
    };
    const data = (table[acid.id] && table[acid.id][base.id]) || neutralDataGeneric(acid, base);
    if (!data) return noData(acid, base);
    const hot = data.temp >= 50;
    const title = `${acid.formula} + ${base.formula}: trung hòa`;
    const aq = acid.acid ? Math.abs(acid.acid.charge || 1) : 1;
    const bc = base.base ? Math.abs(base.base.charge || 1) : 1;
    const g = gcdInt(aq, bc);
    const acidCoef = bc / g;
    const baseCoef = aq / g;
    return reaction({
      title: 'Phản ứng trung hòa',
      summary: hot ? 'Acid đặc gặp bazơ mạnh — tỏa nhiệt mạnh, cần làm mát.' : 'Acid và bazơ trung hòa, tạo muối và nước.',
      badge: 'Trung hòa tỏa nhiệt',
      tone: hot ? 'amber' : 'sky',
      ghs: unionGhs(acid, base, hot ? ['heat'] : []),
      equation: `${acidCoef > 1 ? acidCoef + ' ' : ''}${spanOf(acid)} ${PLUS} ${baseCoef > 1 ? baseCoef + ' ' : ''}${spanOf(base)} ${ARROW} ${prods(...data.products)}`,
      run: mkRun({
        name: title,
        hint: 'Cho từ từ acid và bazơ vào nhau, khuấy nhẹ và theo dõi nhiệt độ.',
        cond: hot ? 'Acid đặc + bazơ mạnh • tỏa nhiệt' : 'Điều kiện thường • phản ứng trung hòa',
        equationNote: 'Ion H⁺ và OH⁻ kết hợp tạo nước; phản ứng tỏa nhiệt. Muối tạo thành phụ thuộc cặp acid – bazơ.',
        duration: 9000,
        liquidTop: 224,
        colorKeys: [[0, acid.color], [0.4, '#dbeafe'], [1, data.cloudy ? '#f1f5f9' : '#e0f2fe']],
        tempKeys: [[0, 25], [0.3, 25 + (data.temp - 25) * 0.55], [0.7, data.temp], [1, data.temp - 4]],
        phKeys: [[0, acid.ph], [0.35, (acid.ph + data.finalPh) / 2], [0.75, data.finalPh], [1, data.finalPh]],
        levelKeys: hot ? [[0, 'safe'], [0.15, 'warning'], [1, 'warning']] : [[0, 'safe'], [1, 'safe']],
        steam: hot ? 0.3 : 0,
        pour: isLiquid(acid) && isLiquid(base),
        pourType: 'slow',
        pourLabel: base.formula,
        bubbleColor: '#e0f2fe',
        alerts: {
          safe: 'Acid và bazơ đang trung hòa.',
          warning: 'Hỗn hợp nóng lên — cần làm mát và bảo hộ.',
          danger: 'Nhiệt độ vượt ngưỡng an toàn.'
        },
        observations: [
          { at: 0.03, text: `Cho ${base.formula} vào ${acid.formula}, khuấy nhẹ.` },
          { at: 0.22, text: 'Dung dịch ấm lên, pH tiến dần về vùng trung tính.', tone: hot ? 'warn' : 'info' },
          { at: 0.5, text: 'Muối tan dần trong dung dịch; nhiệt tỏa ra đều.', tone: hot ? 'warn' : 'info' },
          { at: 0.78, text: data.cloudy ? 'Dung dịch hơi đục do CaSO₄ ít tan.' : 'Phản ứng gần hoàn tất, pH ổn định.' }
        ],
        mechanism: hot
          ? 'Acid đặc và bazơ mạnh trung hòa rất mạnh, giải phóng nhiều nhiệt. Cần rót từ từ, khuấy đều và làm mát để tránh sôi bắn.'
          : 'H⁺ của acid kết hợp với OH⁻ của bazơ tạo nước. Phản ứng tỏa nhiệt nhưng với dung dịch loãng, nhiệt lượng thường được phân tán.',
        tips: [
          'Rót từ từ, khuấy đều để nhiệt phân tán.',
          'Đeo kính bảo hộ và găng tay.',
          'Không dùng cốc thủy tinh thường cho acid đặc + bazơ mạnh.',
          'Theo dõi pH để biết phản ứng đã hoàn tất.'
        ],
        successNote: 'Sản phẩm là muối và nước — pH cuối phụ thuộc cặp acid/bazơ.'
      })
    });
  }

  function ammoniumSmoke(a, b){
    return reaction({
      title: 'Khói trắng amoni clorua',
      summary: 'NH₃ và HCl gặp nhau tạo khói trắng NH₄Cl lơ lửng.',
      badge: 'Khói trắng',
      tone: 'amber',
      ghs: unionGhs(CHEM.nh3, CHEM.hcl),
      equation: `${spanOf(CHEM.nh3)} ${PLUS} ${spanOf(CHEM.hcl)} ${ARROW} ${prods('NH₄Cl')}`,
      run: mkRun({
        name: 'NH₃ + HCl',
        hint: 'Đưa hai dung dịch lại gần nhau và quan sát khói trắng.',
        cond: 'Hai khí gặp nhau • tạo khói trắng',
        equationNote: 'NH₃ và HCl kết hợp trực tiếp thành tinh thể NH₄Cl nhỏ li ti, nhìn như khói trắng.',
        duration: 9000,
        liquidTop: 226,
        colorKeys: [[0, '#ecfeff'], [0.5, '#f0fdfa'], [1, '#f8fafc']],
        tempKeys: [[0, 25], [0.5, 28], [1, 27]],
        phKeys: [[0, 11], [0.5, 8], [1, 7]],
        levelKeys: [[0, 'safe'], [0.12, 'warning'], [1, 'warning']],
        gas: 0.8,
        gasType: 'smoke',
        pour: true,
        pourType: 'slow',
        pourLabel: 'HCl',
        alerts: {
          safe: 'Hai dung dịch bắt đầu tiếp xúc.',
          warning: 'Khói trắng xuất hiện — tránh hít khí NH₃/HCl.',
          danger: 'Nồng độ khí kích ứng cao — rời khu vực.'
        },
        observations: [
          { at: 0.04, text: 'Đưa HCl và NH₃ lại gần nhau.' },
          { at: 0.2, text: 'Khói trắng NH₄Cl bắt đầu hình thành.', tone: 'warn' },
          { at: 0.5, text: 'Khói trắng lơ lửng phía trên miệng cốc.', tone: 'warn' },
          { at: 0.8, text: 'Khói tan dần; NH₃ và HCl đều kích ứng đường hô hấp.' }
        ],
        mechanism: 'Phân tử NH₃ và HCl khuếch tán trong không khí, gặp nhau tạo NH₄Cl rắn ở dạng hạt rất nhỏ. Các hạt này tán xạ ánh sáng nên trông như khói trắng.',
        tips: [
          'Chỉ ngửi bằng cách phẩy nhẹ khí về phía mũi.',
          'Làm trong tủ hút hoặc nơi thoáng khí.',
          'NH₃ và HCl đều gây kích ứng mắt, hô hấp.',
          'Không trộn trực tiếp lượng lớn hai dung dịch đậm đặc.'
        ],
        successNote: 'Khói trắng là NH₄Cl rắn — không phải hơi nước.'
      })
    });
  }

  function chlorineRelease(a, b, acidId){
    const acid = CHEM[acidId];
    const equation = acidId === 'hcl'
      ? `2 ${spanOf(acid)} ${PLUS} ${spanOf(CHEM.naclo)} ${ARROW} ${prods('NaCl', 'Cl₂↑', 'H₂O')}`
      : acidId === 'h2so4d'
        ? `2 ${spanOf(CHEM.naclo)} ${PLUS} ${spanOf(acid, 'đặc')} ${ARROW} ${prods('Na₂SO₄', '2HClO')}`
        : `${spanOf(acid)} ${PLUS} ${spanOf(CHEM.naclo)} ${ARROW} ${prods('CH₃COONa', 'HClO')}`;
    const slow = acidId === 'ch3cooh';
    return reaction({
      title: 'Acid + nước Javel sinh khí độc',
      summary: 'Khí Cl₂/HClO kích ứng mạnh thoát ra — tuyệt đối không trộn chất tẩy với acid.',
      badge: 'Khí Clo độc',
      tone: 'red',
      ghs: ['toxic', 'corrosion'],
      equation,
      run: mkRun({
        name: `${acid.formula} + NaClO`,
        hint: 'Trộn acid với nước Javel — quan sát khí vàng lục và mùi hắc.',
        cond: 'Môi trường acid • khí Cl₂/HClO thoát ra',
        equationNote: acidId === 'hcl'
          ? 'Phản ứng oxi hóa – khử giải phóng Cl₂ màu vàng lục, nặng hơn không khí và rất độc.'
          : 'HClO sinh ra không bền, phân hủy tạo khí kích ứng; thực tế còn có thể tạo Cl₂ rất độc.',
        duration: slow ? 11000 : 10000,
        liquidTop: 224,
        colorKeys: [[0, '#ecfccb'], [0.4, '#d9f99d'], [1, '#bef264']],
        tempKeys: [[0, 24], [0.5, 33], [1, 31]],
        phKeys: [[0, acid.ph], [0.4, Math.min(2.5, acid.ph + 0.8)], [1, Math.min(3, acid.ph + 1)]],
        levelKeys: slow ? [[0, 'safe'], [0.14, 'warning'], [0.32, 'danger'], [1, 'danger']] : [[0, 'safe'], [0.08, 'warning'], [0.18, 'danger'], [1, 'danger']],
        bubbles: 0.9,
        gas: 1,
        gasType: 'cl2',
        pour: true,
        pourType: 'slow',
        pourLabel: 'NaClO',
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Bắt đầu trộn hai dung dịch.',
          warning: 'Xuất hiện bọt khí và mùi hắc.',
          danger: 'Khí Cl₂/HClO độc hại đang thoát ra — rời khu vực ngay!'
        },
        observations: [
          { at: 0.03, text: `Trộn ${acid.formula} với nước Javel (NaClO).` },
          { at: 0.16, text: 'Dung dịch sủi bọt mạnh, mùi hắc bắt đầu xuất hiện.', tone: 'warn' },
          { at: 0.32, text: 'Khí vàng lục thoát ra — rất độc với đường hô hấp.', tone: 'danger' },
          { at: 0.58, text: 'Khí tích tụ quanh miệng cốc và lan vào không khí.', tone: 'danger' },
          { at: 0.84, text: 'Nồng độ khí tăng — rời khu vực ngay, không hít khí.', tone: 'danger' }
        ],
        mechanism: 'Nước Javel chứa NaClO. Trong môi trường acid, cân bằng chuyển về phía tạo HClO không bền; HClO và Cl⁻ có thể tạo Cl₂. Clo nặng hơn không khí, tích tụ ở vùng thấp và gây bỏng đường hô hấp.',
        tips: [
          'Không bao giờ trộn chất tẩy chứa clo với acid.',
          'Mở cửa thông gió, rời khu vực nếu ngửi mùi hắc.',
          'Không cố trung hòa hỗn hợp tại chỗ.',
          'Gọi 115 nếu khó thở, ho kéo dài.'
        ],
        emergency: EMRG_CL2
      })
    });
  }

  function chloramine(a, b){
    return reaction({
      title: 'Amoniac + nước Javel sinh cloramin',
      summary: 'Khí cloramin độc hình thành — không trộn chất tẩy chứa clo với amoniac.',
      badge: 'Khí cloramin độc',
      tone: 'red',
      ghs: ['toxic', 'corrosion'],
      equation: `${spanOf(CHEM.nh3)} ${PLUS} ${spanOf(CHEM.naclo)} ${ARROW} ${prods('NH₂Cl↑', 'NaOH')}`,
      run: mkRun({
        name: 'NH₃ + NaClO',
        hint: 'Trộn amoniac với nước Javel và quan sát khí kích ứng.',
        cond: 'Hai chất tẩy rửa • khí cloramin',
        equationNote: 'NH₃ phản ứng với NaClO tạo cloramin (NH₂Cl) — khí độc, kích ứng mạnh đường hô hấp.',
        duration: 10000,
        liquidTop: 226,
        colorKeys: [[0, '#f0fdfa'], [0.5, '#ecfccb'], [1, '#e2f5c9']],
        tempKeys: [[0, 25], [0.5, 28], [1, 27]],
        phKeys: [[0, 11], [0.5, 10], [1, 9.5]],
        levelKeys: [[0, 'safe'], [0.06, 'warning'], [0.16, 'danger'], [1, 'danger']],
        bubbles: 0.55,
        gas: 0.9,
        gasType: 'smoke',
        pour: true,
        pourType: 'slow',
        pourLabel: 'NaClO',
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Bắt đầu trộn hai dung dịch.',
          warning: 'Khí kích ứng bắt đầu hình thành.',
          danger: 'Khí cloramin độc — rời khu vực ngay!'
        },
        observations: [
          { at: 0.03, text: 'Trộn amoniac với nước Javel.' },
          { at: 0.14, text: 'Khí có mùi hắc, kích ứng mũi và họng xuất hiện.', tone: 'warn' },
          { at: 0.3, text: 'Cloramin thoát ra — độc hơn amoniac và clo riêng lẻ.', tone: 'danger' },
          { at: 0.6, text: 'Không hít khí; rời ngay khu vực.', tone: 'danger' }
        ],
        mechanism: 'NaClO oxi hóa NH₃ tạo cloramin (NH₂Cl), một khí kích ứng mạnh. Đây là lý do tuyệt đối không trộn nước Javel với các sản phẩm chứa amoniac.',
        tips: [
          'Không trộn nước Javel với amoniac hoặc chất tẩy có mùi khai.',
          'Rời khu vực ngay khi ngửi mùi hắc.',
          'Thông gió mạnh, gọi 115 nếu khó thở.',
          'Chỉ dùng một loại chất tẩy cho mỗi lần vệ sinh.'
        ],
        emergency: EMRG_CHLORAMINE
      })
    });
  }

  function peroxideDecomp(a, b, kind){
    const h2o2 = CHEM.h2o2;
    const spec = {
      mno2: {
        title: 'MnO₂ xúc tác phân hủy H₂O₂',
        summary: 'Oxi già sủi bọt mạnh, giải phóng khí O₂ dưới tác dụng của MnO₂.',
        badge: 'Sinh khí O₂',
        equation: `2 ${spanOf(h2o2)} ${arrowWithConditions(['xt: MnO₂'])} ${prods('2H₂O', 'O₂↑')}`,
        note: 'MnO₂ không bị tiêu thụ — nó làm giảm năng lượng hoạt hóa để H₂O₂ phân hủy nhanh hơn.',
        cond: 'MnO₂ làm xúc tác • sinh O₂',
        catalystLabel: 'MnO₂',
        catalystColor: '#c4b5fd',
        temp: 38,
        ph: 6.5,
        level: 'safe',
        color: [[0, '#f0f9ff'], [0.5, '#e0f2fe'], [1, '#dbeafe']],
        bubbles: 1,
        chunks: 'dark',
        mechanism: 'H₂O₂ phân hủy thành nước và oxi. MnO₂ là chất xúc tác: tăng tốc phản ứng nhưng không bị biến đổi về lượng.',
        observations: [
          { at: 0.03, text: 'Nhỏ MnO₂ vào H₂O₂ — bọt khí bắt đầu sủi.' },
          { at: 0.2, text: 'Bọt khí O₂ sủi mạnh, tạo lớp bọt trắng.', tone: 'info' },
          { at: 0.5, text: 'Cốc ấm lên nhẹ; MnO₂ vẫn còn trong cốc.' },
          { at: 0.8, text: 'Phản ứng chậm dần khi H₂O₂ cạn.' }
        ],
        tips: [
          'O₂ duy trì sự cháy — không để gần lửa.',
          'Dùng lượng nhỏ, cốc chịu nhiệt.',
          'MnO₂ dạng bột có thể gây kích ứng — tránh hít bụi.'
        ]
      },
      fecl3: {
        title: 'FeCl₃ xúc tác phân hủy H₂O₂',
        summary: 'Ion Fe³⁺ trong dung dịch FeCl₃ làm H₂O₂ phân hủy nhanh, giải phóng O₂.',
        badge: 'Sinh khí O₂',
        equation: `2 ${spanOf(h2o2)} ${arrowWithConditions(['xt: FeCl₃'])} ${prods('2H₂O', 'O₂↑')}`,
        note: 'Fe³⁺ làm xúc tác cho phản ứng phân hủy H₂O₂; trong mô phỏng đơn giản, tổng phản ứng vẫn tạo nước và oxi.',
        cond: 'FeCl₃ làm xúc tác • sinh O₂',
        catalystLabel: 'FeCl₃',
        catalystColor: '#fdba74',
        temp: 39,
        ph: 3,
        level: 'warning',
        color: [[0, '#fef9c3'], [0.5, '#fef3c7'], [1, '#e0f2fe']],
        bubbles: 0.9,
        chunks: null,
        mechanism: 'Fe³⁺ tạo chu trình oxi hóa – khử với H₂O₂, làm tăng tốc phân hủy. Phương trình tổng quát: 2H₂O₂ → 2H₂O + O₂.',
        observations: [
          { at: 0.03, text: 'Nhỏ FeCl₃ vào H₂O₂ — dung dịch chuyển vàng nâu nhẹ.' },
          { at: 0.2, text: 'Bọt khí O₂ sủi nhanh, mạnh hơn khi không có xúc tác.', tone: 'info' },
          { at: 0.52, text: 'FeCl₃ vẫn có trong dung dịch, đóng vai trò xúc tác.' },
          { at: 0.82, text: 'Bọt khí giảm dần khi H₂O₂ gần cạn.' }
        ],
        tips: [
          'FeCl₃ ăn mòn — tránh tiếp xúc với da và mắt.',
          'O₂ duy trì sự cháy — không để gần lửa.',
          'Dùng lượng nhỏ và thông thoáng.'
        ]
      },
      cuo: {
        title: 'CuO xúc tác phân hủy H₂O₂',
        summary: 'CuO dạng rắn màu đen tiếp xúc H₂O₂, làm bọt O₂ thoát ra nhanh.',
        badge: 'Sinh khí O₂',
        equation: `2 ${spanOf(h2o2)} ${arrowWithConditions(['xt: CuO'])} ${prods('2H₂O', 'O₂↑')}`,
        note: 'CuO là xúc tác dị thể trong mô phỏng này; chất rắn đen vẫn còn sau phản ứng.',
        cond: 'CuO làm xúc tác • sinh O₂',
        catalystLabel: 'CuO',
        catalystColor: '#7dd3fc',
        temp: 37,
        ph: 6.5,
        level: 'safe',
        color: [[0, '#f0f9ff'], [0.5, '#e0f2fe'], [1, '#dbeafe']],
        bubbles: 0.85,
        chunks: 'dark',
        mechanism: 'Bề mặt CuO làm giảm năng lượng hoạt hóa của phản ứng phân hủy H₂O₂. Tổng phản ứng tạo nước và oxi; CuO không bị tiêu thụ.',
        observations: [
          { at: 0.03, text: 'Nhỏ CuO vào H₂O₂ — bọt khí bắt đầu sủi quanh chất rắn đen.' },
          { at: 0.2, text: 'O₂ thoát ra mạnh, tạo lớp bọt trắng.', tone: 'info' },
          { at: 0.55, text: 'CuO vẫn còn dưới đáy cốc.' },
          { at: 0.84, text: 'Phản ứng chậm dần khi H₂O₂ cạn.' }
        ],
        tips: [
          'CuO có thể gây kích ứng — tránh hít bụi.',
          'O₂ duy trì sự cháy — không để gần lửa.',
          'Dùng lượng nhỏ, cốc chịu nhiệt.'
        ]
      },
      kmno4: {
        title: 'Thuốc tím oxi hóa oxi già',
        summary: 'Màu tím nhạt dần, khí O₂ sủi ra và xuất hiện MnO₂ nâu đen.',
        badge: 'Oxi hóa – khử',
        equation: `2 ${spanOf(CHEM.kmno4)} ${PLUS} 3 ${spanOf(h2o2)} ${ARROW} ${prods('2MnO₂↓', '2KOH', '3O₂↑', '2H₂O')}`,
        note: 'KMnO₄ bị khử thành MnO₂ (nâu đen), đồng thời H₂O₂ bị oxi hóa thành O₂.',
        temp: 34,
        ph: 9,
        level: 'warning',
        color: [[0, '#7c3aed'], [0.45, '#6d28d9'], [1, '#78350f']],
        bubbles: 0.85,
        chunks: null,
        mechanism: 'Trong môi trường trung tính/kiềm nhẹ, MnO₄⁻ bị khử thành MnO₂ nâu đen, còn H₂O₂ bị oxi hóa thành O₂. Màu tím của thuốc tím biến mất.',
        observations: [
          { at: 0.03, text: 'Cho H₂O₂ vào dung dịch thuốc tím.' },
          { at: 0.2, text: 'Màu tím nhạt dần, bọt khí O₂ sủi lên.', tone: 'warn' },
          { at: 0.45, text: 'Xuất hiện kết tủa nâu đen MnO₂.', tone: 'warn' },
          { at: 0.8, text: 'Dung dịch chuyển nâu, phản ứng gần kết thúc.' }
        ],
        tips: [
          'Thuốc tím là chất oxi hóa mạnh — tránh tiếp xúc với chất dễ cháy.',
          'Đeo găng tay vì thuốc tím bám màu da.',
          'O₂ sinh ra duy trì sự cháy.'
        ]
      },
      naclo: {
        title: 'Nước Javel oxi hóa oxi già',
        summary: 'Bọt khí O₂ sủi lên; phản ứng dịu hơn so với trộn với acid.',
        badge: 'Sinh khí O₂',
        equation: `${spanOf(CHEM.naclo)} ${PLUS} ${spanOf(h2o2)} ${ARROW} ${prods('NaCl', 'H₂O', 'O₂↑')}`,
        note: 'NaClO oxi hóa H₂O₂ thành O₂, đồng thời bị khử thành NaCl.',
        temp: 34,
        ph: 10,
        level: 'safe',
        color: [[0, '#ecfccb'], [0.5, '#f0fdf4'], [1, '#f8fafc']],
        bubbles: 0.8,
        chunks: null,
        mechanism: 'H₂O₂ vừa là chất khử vừa dễ phân hủy. NaClO oxi hóa nó, giải phóng O₂ và tạo NaCl, nước.',
        observations: [
          { at: 0.03, text: 'Trộn nước Javel với oxi già.' },
          { at: 0.2, text: 'Bọt khí O₂ sủi lên, dung dịch nhạt màu.', tone: 'info' },
          { at: 0.55, text: 'Không có mùi clo mạnh như khi trộn với acid.', tone: 'info' },
          { at: 0.82, text: 'Bọt khí giảm dần.' }
        ],
        tips: [
          'Không trộn nước Javel với acid để tránh sinh Cl₂.',
          'O₂ duy trì sự cháy — không để gần lửa.',
          'Dùng lượng nhỏ, thông thoáng.'
        ]
      }
    }[kind];
    return reaction({
      title: spec.title,
      summary: spec.summary,
      badge: spec.badge,
      tone: kind === 'kmno4' ? 'amber' : 'sky',
      ghs: unionGhs(CHEM.h2o2, CHEM[kind] || CHEM.mno2),
      equation: spec.equation,
      run: mkRun({
        name: spec.title,
        hint: spec.catalystLabel ? `Nhỏ ${spec.catalystLabel} vào H₂O₂ và quan sát bọt khí.` : 'Cho hai chất tiếp xúc và quan sát bọt khí.',
        cond: spec.cond || 'Phản ứng oxi hóa – khử • sinh O₂',
        equationNote: spec.note,
        duration: 9000,
        liquidTop: 224,
        colorKeys: spec.color,
        tempKeys: [[0, 25], [0.4, spec.temp], [1, spec.temp - 3]],
        phKeys: [[0, 5.5], [0.5, spec.ph], [1, spec.ph]],
        levelKeys: [[0, 'safe'], [0.1, spec.level], [1, spec.level]],
        bubbles: spec.bubbles,
        pop: kind === 'kmno4' ? 0.5 : kind === 'naclo' ? 0.25 : 0.15,
        chunks: spec.chunks,
        catalystDrop: !!spec.catalystLabel,
        catalystLabel: spec.catalystLabel || '',
        catalystColor: spec.catalystColor || CATALYSTS.mno2.color,
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Bọt khí O₂ bắt đầu hình thành.',
          warning: 'Phản ứng mạnh — quan sát và giữ khoảng cách.',
          danger: 'Nguy cơ cao — dừng quan sát!'
        },
        observations: spec.observations,
        mechanism: spec.mechanism,
        tips: spec.tips,
        successNote: 'Khí O₂ không màu, duy trì sự cháy — nhận biết bằng bọt khí.'
      })
    });
  }

  function peroxideWater(a, b){
    if (['mno2', 'fecl3', 'cuo'].includes(state.catalyst)) return peroxideDecomp(a, b, state.catalyst);
    if (state.temperature === 'heated'){
      return reaction({
        title: 'Đun nóng làm H₂O₂ phân hủy chậm',
        summary: 'Nhiệt độ tăng tốc độ phân hủy H₂O₂; oxi thoát ra chậm hơn nhiều so với có MnO₂.',
        badge: 'Sinh khí O₂',
        tone: 'sky',
        ghs: unionGhs(CHEM.h2o2, CHEM.h2o, ['oxidizer']),
        equation: `2 ${spanOf(CHEM.h2o2)} ${arrowWithConditions(['t°'])} ${prods('2H₂O', 'O₂↑')}`,
        run: mkRun({
          name: 'H₂O₂ phân hủy do đun nóng',
          hint: 'Đun nóng nhẹ — bọt O₂ xuất hiện chậm và không mạnh bằng khi có MnO₂.',
          cond: 'Đun nóng (t°) • không có xúc tác',
          equationNote: 'H₂O₂ không bền, đun nóng làm phản ứng phân hủy nhanh hơn nhưng hiệu quả xúc tác của MnO₂ cao hơn nhiều.',
          duration: 9000,
          liquidTop: 224,
          colorKeys: [[0, '#f0f9ff'], [1, '#e0f2fe']],
          tempKeys: [[0, 25], [0.3, 66], [0.7, 74], [1, 62]],
          phKeys: [[0, 5.5], [0.5, 6.2], [1, 6.5]],
          levelKeys: [[0, 'safe'], [0.25, 'warning'], [1, 'warning']],
          bubbles: 0.4,
          steam: 0.15,
          pop: 0.1,
          bubbleColor: '#f8fafc',
          alerts: {
            safe: 'Dung dịch bắt đầu ấm lên.',
            warning: 'Bọt O₂ xuất hiện — tránh xa nguồn lửa.',
            danger: 'Nhiệt độ tăng bất thường — dừng quan sát!'
          },
          observations: [
            { at: 0.04, text: 'Đun nóng nhẹ dung dịch oxi già.' },
            { at: 0.28, text: 'Một số bọt khí O₂ bắt đầu xuất hiện.', tone: 'warn' },
            { at: 0.6, text: 'Phân hủy diễn ra chậm, không sủi mạnh như có MnO₂.' },
            { at: 0.86, text: 'Dung dịch vẫn ấm; cần tránh nguồn lửa.' }
          ],
          mechanism: 'Nhiệt độ cao làm tăng phân tử có năng lượng vượt năng lượng hoạt hóa, nhờ đó H₂O₂ phân hủy thành nước và oxi nhanh hơn. Chất xúc tác tạo một con đường phản ứng có năng lượng hoạt hóa thấp hơn.',
          tips: [
            'Không đun H₂O₂ đặc trong dụng cụ kín.',
            'O₂ duy trì sự cháy — tránh xa lửa và tia lửa.',
            'Dùng kính bảo hộ và lượng dung dịch nhỏ.'
          ],
          successNote: 'Đun nóng có thể làm H₂O₂ phân hủy, nhưng MnO₂ tăng tốc phản ứng rõ rệt hơn.'
        })
      });
    }
    return conditionBlocked(a, b, {
      title: 'H₂O₂ chưa phân hủy nhanh',
      summary: 'Ở điều kiện thường và chưa có xúc tác, H₂O₂ chỉ phân hủy rất chậm nên khó quan sát.',
      badge: 'Cần xúc tác',
      conditionHint: 'Không phản ứng ở điều kiện thường — thử bật Đun nóng (t°) hoặc thêm MnO₂, FeCl₃ hoặc CuO.',
      reason: 'Chưa có xúc tác hoặc đun nóng nên phản ứng phân hủy H₂O₂ diễn ra quá chậm để thấy hiện tượng rõ rệt.',
      cond: 'Điều kiện thường • chưa có xúc tác'
    });
  }

  function kmno4Chlorine(a, b){
    return reaction({
      title: 'Thuốc tím + HCl sinh khí Cl₂',
      summary: 'KMnO₄ oxi hóa HCl đậm đặc, giải phóng khí Clo rất độc.',
      badge: 'Khí Clo độc',
      tone: 'red',
      ghs: ['toxic', 'corrosion', 'oxidizer'],
      equation: `2 ${spanOf(CHEM.kmno4)} ${PLUS} 16 ${spanOf(CHEM.hcl)} ${ARROW} ${prods('2KCl', '2MnCl₂', '5Cl₂↑', '8H₂O')}`,
      run: mkRun({
        name: 'KMnO₄ + HCl',
        hint: 'Trộn thuốc tím với HCl đậm đặc — khí vàng lục độc thoát ra.',
        cond: 'KMnO₄ + HCl đậm đặc • sinh Cl₂',
        equationNote: 'MnO₄⁻ oxi hóa Cl⁻ thành Cl₂; dung dịch tím bị mất màu.',
        duration: 10000,
        liquidTop: 224,
        colorKeys: [[0, '#7c3aed'], [0.4, '#a78bfa'], [1, '#fef9c3']],
        tempKeys: [[0, 25], [0.4, 36], [1, 34]],
        phKeys: [[0, 0.8], [1, 1.2]],
        levelKeys: [[0, 'safe'], [0.07, 'warning'], [0.16, 'danger'], [1, 'danger']],
        bubbles: 0.9,
        gas: 1,
        gasType: 'cl2',
        pour: true,
        pourType: 'slow',
        pourLabel: 'HCl',
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Thuốc tím tiếp xúc với HCl.',
          warning: 'Khí vàng lục bắt đầu thoát ra.',
          danger: 'Khí Cl₂ độc — rời khu vực ngay!'
        },
        observations: [
          { at: 0.03, text: 'Trộn dung dịch thuốc tím với HCl đậm đặc.' },
          { at: 0.14, text: 'Màu tím nhạt nhanh, bọt khí xuất hiện.', tone: 'warn' },
          { at: 0.3, text: 'Khí vàng lục Cl₂ thoát ra, mùi hắc mạnh.', tone: 'danger' },
          { at: 0.6, text: 'Không hít khí; rời khu vực ngay.', tone: 'danger' }
        ],
        mechanism: 'Trong môi trường acid mạnh, MnO₄⁻ oxi hóa Cl⁻ thành Cl₂. Clo nặng hơn không khí, gây tổn thương đường hô hấp.',
        tips: [
          'Chỉ thực hiện trong tủ hút chuyên dụng.',
          'Không hít khí; đeo mặt nạ phòng độc phù hợp.',
          'Không trộn thuốc tím với HCl khi chưa có giám sát.',
          'Rời khu vực và gọi 115 nếu khó thở.'
        ],
        emergency: EMRG_CL2
      })
    });
  }

  function precipRun(a, b, o){
    return reaction({
      title: o.title,
      summary: o.summary,
      badge: 'Phản ứng kết tủa',
      tone: 'sky',
      ghs: unionGhs(a, b, o.ghs),
      equation: `${spanOf(a)} ${PLUS} ${spanOf(b)} ${ARROW} ${prods(...o.products)}`,
      run: mkRun({
        name: o.title,
        hint: 'Cho từ từ hai dung dịch vào nhau và quan sát kết tủa.',
        cond: 'Điều kiện thường • kết tủa hình thành',
        equationNote: o.note,
        duration: 9000,
        liquidTop: 224,
        colorKeys: [[0, o.start], [0.45, o.mid || o.end], [1, o.end]],
        tempKeys: [[0, 25], [0.5, 27], [1, 26]],
        phKeys: [[0, o.ph], [1, o.phEnd != null ? o.phEnd : o.ph]],
        levelKeys: [[0, 'safe'], [1, o.level || 'safe']],
        pour: isLiquid(a) && isLiquid(b),
        pourType: 'slow',
        pourLabel: b.formula,
        bubbleColor: '#f8fafc',
        chunks: 'white',
        settles: true,
        solidColor: o.solidColor || '#f1f5f9',
        alerts: {
          safe: o.summary,
          warning: o.summary,
          danger: 'Nguy cơ cao — dừng quan sát!'
        },
        observations: o.observations,
        mechanism: o.mechanism,
        tips: o.tips || [
          'Thu gom kết tủa và xử lý theo quy định phòng thí nghiệm.',
          'Đeo kính bảo hộ và găng tay khi thao tác.'
        ],
        successNote: o.successNote || 'Kết tủa hình thành — đây là hiện tượng nhận biết ion trong dung dịch.'
      })
    });
  }

  function silverChloride(a, b){
    const withHcl = a.id === 'hcl' || b.id === 'hcl';
    const withNacl = a.id === 'nacl' || b.id === 'nacl';
    const withNh4cl = a.id === 'nh4cl' || b.id === 'nh4cl';
    const withCucl2 = a.id === 'cucl2' || b.id === 'cucl2';
    const withFecl3 = a.id === 'fecl3' || b.id === 'fecl3';
    const products = withHcl ? ['AgCl↓', 'HNO₃']
      : withNacl ? ['AgCl↓', 'NaNO₃']
        : withNh4cl ? ['AgCl↓', 'NH₄NO₃']
          : withCucl2 ? ['2AgCl↓', 'Cu(NO₃)₂']
            : withFecl3 ? ['3AgCl↓', 'Fe(NO₃)₃']
              : ['AgCl↓', 'Ba(NO₃)₂'];
    return precipRun(a, b, {
      title: 'Kết tủa trắng AgCl',
      summary: 'Kết tủa trắng đặc trưng giúp nhận biết ion Cl⁻.',
      products,
      start: withCucl2 ? '#22c55e' : withFecl3 ? '#d97706' : '#e2e8f0',
      mid: '#e2e8f0',
      end: '#f8fafc',
      ph: withHcl ? 2 : withFecl3 ? 2 : 6,
      phEnd: withHcl ? 1.8 : withFecl3 ? 2.2 : 6,
      level: withFecl3 ? 'warning' : 'safe',
      note: 'Ag⁺ kết hợp với Cl⁻ tạo AgCl trắng, không tan trong acid loãng.',
      observations: [
        { at: 0.03, text: 'Nhỏ dung dịch chứa ion Cl⁻ vào AgNO₃.' },
        { at: 0.2, text: 'Xuất hiện vẩn đục trắng như sữa.', tone: 'info' },
        { at: 0.5, text: 'Kết tủa trắng AgCl lắng xuống đáy cốc.' },
        { at: 0.8, text: 'Kết tủa không tan khi thêm acid loãng.' }
      ],
      mechanism: 'Phản ứng trao đổi ion: Ag⁺ + Cl⁻ → AgCl↓. AgCl có độ tan rất nhỏ nên tách ra khỏi dung dịch dưới dạng kết tủa trắng. Dung dịch FeCl₃ có màu vàng nâu nên dễ lẫn màu trước khi kết tủa lắng.',
      tips: [
        'AgNO₃ để lại vết đen trên da và quần áo — đeo găng tay.',
        'Tránh ánh sáng mạnh khi bảo quản AgNO₃.',
        'Thu gom kết tủa đúng quy định.'
      ],
      successNote: 'AgCl kết tủa trắng, không tan trong acid loãng — dấu hiệu nhận biết ion Cl⁻.'
    });
  }

  function bariumSulfate(a, b, kind){
    const withAcid = kind === 'acid';
    const withCopper = kind === 'copper';
    const withBase = kind === 'base';
    return precipRun(a, b, {
      title: 'Kết tủa trắng BaSO₄',
      summary: 'BaSO₄ kết tủa trắng, rất ít tan — dùng nhận biết ion SO₄²⁻.',
      products: withAcid ? ['BaSO₄↓', '2HCl'] : withCopper ? ['BaSO₄↓', 'CuCl₂'] : withBase ? ['BaSO₄↓', '2NaOH'] : ['BaSO₄↓', '2NaCl'],
      start: withCopper ? '#38bdf8' : withBase ? '#e0f2fe' : '#e2e8f0',
      mid: withCopper ? '#7dd3fc' : '#e2e8f0',
      end: withCopper ? '#bae6fd' : '#f8fafc',
      ph: withAcid ? 1.5 : withCopper ? 5 : withBase ? 12.7 : 6,
      level: withAcid || withBase ? 'warning' : 'safe',
      note: 'Ba²⁺ + SO₄²⁻ → BaSO₄↓. Kết tủa trắng, không tan trong acid mạnh.',
      observations: [
        { at: 0.03, text: withBase ? 'Cho Ba(OH)₂ vào dung dịch Na₂SO₄.' : 'Trộn dung dịch chứa ion SO₄²⁻ với BaCl₂.' },
        { at: 0.2, text: 'Kết tủa trắng đục hình thành rất nhanh.', tone: withAcid || withBase ? 'warn' : 'info' },
        { at: 0.5, text: 'BaSO₄ lắng xuống đáy cốc.' },
        { at: 0.82, text: 'Kết tủa không tan trong acid loãng — đặc trưng của BaSO₄.' }
      ],
      mechanism: 'Ba²⁺ và SO₄²⁻ kết hợp tạo BaSO₄ có tích số tan rất nhỏ. Kết tủa trắng bền trong acid, khác với BaCO₃. Với Ba(OH)₂, ion Ba²⁺ đến từ bazơ thay vì muối BaCl₂.',
      tips: [
        'BaCl₂ và Ba(OH)₂ đều độc — đeo găng tay, không để tiếp xúc da.',
        'Không dùng hóa chất bari gần thực phẩm.',
        'Thu gom kết tủa theo quy định.'
      ],
      successNote: 'BaSO₄ là kết tủa trắng bền trong acid, dùng để nhận biết gốc sunfat.'
    });
  }

  function bariumCarbonate(a, b){
    return precipRun(a, b, {
      title: 'Kết tủa trắng BaCO₃',
      summary: 'BaCO₃ kết tủa trắng, nhưng tan trong acid — khác BaSO₄.',
      products: ['BaCO₃↓', '2NaCl'],
      start: '#f1f5f9',
      end: '#f8fafc',
      ph: 8.5,
      phEnd: 8.2,
      note: 'Ba²⁺ + CO₃²⁻ → BaCO₃↓. Trong môi trường acid, kết tủa này có thể tan.',
      observations: [
        { at: 0.03, text: 'Trộn BaCl₂ với Na₂CO₃.' },
        { at: 0.2, text: 'Kết tủa trắng BaCO₃ xuất hiện.', tone: 'info' },
        { at: 0.5, text: 'Kết tủa lắng xuống đáy cốc.' },
        { at: 0.82, text: 'Nếu thêm acid, BaCO₃ sẽ tan và sủi bọt CO₂.' }
      ],
      mechanism: 'Ba²⁺ kết hợp với CO₃²⁻ tạo BaCO₃ ít tan. Khác BaSO₄, BaCO₃ tan trong acid vì tạo CO₂.',
      tips: [
        'BaCl₂ là muối độc — đeo găng tay.',
        'Phân biệt BaCO₃ và BaSO₄ bằng acid loãng.',
        'Thu gom kết tủa đúng quy định.'
      ]
    });
  }

  function carbonateBase(base, carbonate){
    const ba = base.id === 'baoh2';
    const nahco3 = carbonate.id === 'nahco3';
    const precipitate = ba ? 'BaCO₃↓' : 'CaCO₃↓';
    const products = nahco3 ? [precipitate, 'NaOH', 'H₂O'] : [precipitate, '2NaOH'];
    return precipRun(base, carbonate, {
      title: `Kết tủa trắng ${precipitate.replace('↓', '')}`,
      summary: `Kiềm + muối carbonate tạo kết tủa trắng ${precipitate.replace('↓', '')}.`,
      products,
      start: base.color,
      mid: '#f1f5f9',
      end: '#f8fafc',
      ph: base.ph,
      phEnd: Math.max(8, base.ph - 1.5),
      level: ba ? 'warning' : 'safe',
      note: 'Ion kim loại trong kiềm kết hợp với CO₃²⁻/HCO₃⁻ tạo muối carbonate ít tan, màu trắng.',
      observations: [
        { at: 0.03, text: `Cho ${carbonate.formula} vào ${base.formula}.` },
        { at: 0.2, text: 'Dung dịch đục dần, hạt kết tủa trắng xuất hiện.', tone: 'info' },
        { at: 0.5, text: `${precipitate.replace('↓', '')} lắng xuống đáy cốc.` },
        { at: 0.82, text: 'Kết tủa carbonate có thể tan nếu thêm acid — khác BaSO₄.' }
      ],
      mechanism: 'Phản ứng trao đổi ion tạo muối carbonate ít tan. Với Ca(OH)₂, kết tủa CaCO₃ màu trắng là hiện tượng quen thuộc khi sục CO₂ vào nước vôi trong (theo chiều ngược).',
      tips: [
        'Kiềm ăn da — đeo kính và găng tay.',
        'Ba(OH)₂ chứa bari độc, không để tiếp xúc da.',
        'Thu gom kết tủa theo quy định phòng thí nghiệm.'
      ],
      successNote: 'Kết tủa trắng là muối carbonate ít tan của kim loại trong kiềm.'
    });
  }

  function ammoniaRelease(base, salt){
    const withTwo = base.id === 'caoh2' || base.id === 'baoh2';
    const fallbackSalt = { naoh: 'NaCl', koh: 'KCl', caoh2: 'CaCl₂', baoh2: 'BaCl₂' }[base.id] || 'muối';
    const saltProduct = (salt.salt && base.base)
      ? ionFormula(base.base.cation, base.base.charge, salt.salt.anion, salt.salt.aCharge)
      : fallbackSalt;
    const products = withTwo ? ['2NH₃↑', saltProduct, '2H₂O'] : ['NH₃↑', saltProduct, 'H₂O'];
    return reaction({
      title: 'Muối amoni + kiềm sinh khí NH₃',
      summary: 'Khí amoniac có mùi khai thoát ra — cách nhận biết muối amoni.',
      badge: 'Sinh khí NH₃',
      tone: 'amber',
      ghs: unionGhs(base, salt, ['toxic']),
      equation: `${withTwo ? '2 ' : ''}${spanOf(salt)} ${PLUS} ${spanOf(base)} ${ARROW} ${prods(...products)}`,
      run: mkRun({
        name: `${salt.formula} + ${base.formula}`,
        hint: 'Cho kiềm vào muối amoni — quan sát khí và mùi khai đặc trưng.',
        cond: 'Muối amoni + kiềm mạnh • sinh NH₃',
        equationNote: 'Ion NH₄⁺ gặp OH⁻ chuyển thành NH₃ không bền trong nước, thoát ra dưới dạng khí có mùi khai. Đây là phản ứng nhận biết muối amoni.',
        duration: 9000,
        liquidTop: 226,
        colorKeys: [[0, base.color], [0.5, '#ecfeff'], [1, '#f8fafc']],
        tempKeys: [[0, 25], [0.4, 32], [1, 30]],
        phKeys: [[0, base.ph], [0.4, Math.max(9, base.ph - 2)], [1, Math.max(8.5, base.ph - 3)]],
        levelKeys: [[0, 'safe'], [0.1, 'warning'], [1, 'warning']],
        gas: 0.65,
        gasType: 'smoke',
        bubbles: 0.15,
        pop: 0.1,
        pour: true,
        pourType: 'slow',
        pourLabel: base.formula,
        bubbleColor: '#ecfeff',
        alerts: {
          safe: 'Kiềm tiếp xúc với muối amoni.',
          warning: 'Khí NH₃ thoát ra — tránh hít trực tiếp.',
          danger: 'Nồng độ NH₃ cao — rời khu vực.'
        },
        observations: [
          { at: 0.03, text: `Cho ${base.formula} vào dung dịch ${salt.formula}.` },
          { at: 0.2, text: 'Bọt khí nhẹ và mùi khai bắt đầu xuất hiện.', tone: 'warn' },
          { at: 0.48, text: 'Khí NH₃ thoát ra; giấy quỳ tím ẩm hóa xanh.', tone: 'warn' },
          { at: 0.78, text: 'Mùi khai rõ — làm nơi thoáng khí, không ngửi trực tiếp.' }
        ],
        mechanism: 'NH₄⁺ + OH⁻ → NH₃↑ + H₂O. Amoniac tan tốt trong nước nhưng dễ thoát ra khi đun nóng hoặc khi môi trường kiềm mạnh. NH₃ làm quỳ tím ẩm hóa xanh và có mùi khai đặc trưng.',
        tips: [
          'Làm trong tủ hút hoặc nơi thoáng khí.',
          'Không ngửi trực tiếp; dùng tay phẩy nhẹ khí về phía mũi.',
          'Kiềm mạnh ăn da — đeo kính và găng tay.',
          'Không trộn lượng lớn trong bình kín.'
        ],
        successNote: 'Khí làm quỳ tím ẩm hóa xanh và có mùi khai là NH₃ — dấu hiệu nhận biết muối amoni.'
      })
    });
  }

  function thiosulfateAcid(acid, salt){
    const withHcl = acid.id === 'hcl';
    const withH2so4 = acid.id === 'h2so4d';
    const productSalt = withHcl ? '2NaCl' : withH2so4 ? 'Na₂SO₄' : '2CH₃COONa';
    const coef = withH2so4 ? '' : '2 ';
    return reaction({
      title: 'Acid phân hủy natri thiosunfat',
      summary: 'Dung dịch đục dần do lưu huỳnh tách ra, kèm khí SO₂ kích ứng.',
      badge: 'Phản ứng “đồng hồ”',
      tone: 'amber',
      ghs: unionGhs(acid, salt, ['irritant']),
      equation: `${spanOf(salt)} ${PLUS} ${coef}${spanOf(acid)} ${ARROW} ${prods('S↓', 'SO₂↑', productSalt, 'H₂O')}`,
      run: mkRun({
        name: `${acid.formula} + Na₂S₂O₃`,
        hint: 'Cho acid vào dung dịch thiosunfat — chờ dung dịch đục dần.',
        cond: 'Điều kiện thường • lưu huỳnh tách ra',
        equationNote: 'Acid phân hủy thiosunfat sinh lưu huỳnh keo màu trắng đục, khí SO₂ và muối. Thời gian đục dần phụ thuộc nồng độ — dùng làm “phản ứng đồng hồ”.',
        duration: withH2so4 ? 9000 : 11000,
        liquidTop: 226,
        colorKeys: [[0, acid.color], [0.4, '#fef9c3'], [1, '#f1f5f9']],
        tempKeys: [[0, 25], [0.45, 33], [1, 31]],
        phKeys: [[0, acid.ph], [0.4, acid.ph + 0.6], [1, acid.ph + (acid.id === 'ch3cooh' ? 2.2 : 1.2)]],
        levelKeys: [[0, 'safe'], [0.14, 'warning'], [1, 'warning']],
        bubbles: 0.2,
        gas: 0.35,
        gasType: 'so2',
        steam: 0.1,
        pop: 0.12,
        pour: true,
        pourType: 'slow',
        pourLabel: acid.formula,
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Acid bắt đầu phân hủy thiosunfat.',
          warning: 'Dung dịch đục dần, có khí SO₂ — tránh hít.',
          danger: 'Khí SO₂ kích ứng — rời khu vực.'
        },
        observations: [
          { at: 0.03, text: `Cho ${acid.formula} vào dung dịch Na₂S₂O₃ trong suốt.` },
          { at: 0.22, text: 'Dung dịch bắt đầu mờ, màu vàng nhạt xuất hiện.', tone: 'warn' },
          { at: 0.48, text: 'Lưu huỳnh keo tách ra làm dung dịch đục như sữa.', tone: 'warn' },
          { at: 0.78, text: 'Khí SO₂ nhẹ thoát ra — làm nơi thoáng khí.' }
        ],
        mechanism: 'Trong môi trường acid, ion thiosunfat S₂O₃²⁻ không bền, phân hủy thành lưu huỳnh và SO₂. Lưu huỳnh sinh ra ở dạng hạt keo rất nhỏ làm dung dịch đục dần. Tốc độ đục phụ thuộc nồng độ và nhiệt độ — cơ sở của thí nghiệm “đồng hồ”.',
        tips: [
          'SO₂ kích ứng đường hô hấp — làm nơi thoáng khí.',
          'Không ngửi trực tiếp; tránh để acid bắn vào mắt.',
          'Dùng nồng độ nhỏ để quan sát phản ứng đồng hồ.',
          'Rửa dụng cụ và thu gom dung dịch đúng quy định.'
        ],
        successNote: 'Dung dịch đục dần là lưu huỳnh keo tách ra — phản ứng “đồng hồ” phụ thuộc nồng độ.'
      })
    });
  }

  function iodineStarch(a, b){
    return reaction({
      title: 'Iot hóa xanh tím với tinh bột',
      summary: 'Vài giọt iot làm hồ tinh bột chuyển xanh tím — phản ứng nhận biết đặc trưng.',
      badge: 'Nhận biết tinh bột',
      tone: 'sky',
      ghs: unionGhs(CHEM.i2, CHEM.starch),
      equation: `${spanOf(CHEM.i2)} ${PLUS} ${spanOf(CHEM.starch)} ${ARROW} ${stateTag('hợp chất xanh tím')}`,
      run: mkRun({
        name: 'I₂ + tinh bột',
        hint: 'Nhỏ dung dịch iot vào hồ tinh bột và quan sát màu xanh tím.',
        cond: 'Điều kiện thường • tạo phức màu xanh tím',
        equationNote: 'Iot phân tử chui vào cấu trúc xoắn của amylose trong tinh bột, tạo phức có màu xanh tím đặc trưng. Đun nóng màu biến mất, nguội lại màu trở về.',
        duration: 9000,
        liquidTop: 224,
        colorKeys: [[0, '#e2e8f0'], [0.35, '#4c1d95'], [1, '#1e1b4b']],
        tempKeys: [[0, 25], [0.6, 27], [1, 26]],
        phKeys: [[0, 6.5], [1, 6.5]],
        levelKeys: [[0, 'safe'], [1, 'safe']],
        bubbles: 0.06,
        chunks: 'dark',
        chunkFade: 0.55,
        pop: 0.08,
        bubbleColor: '#c4b5fd',
        alerts: {
          safe: 'Iot tiếp xúc với hồ tinh bột.',
          warning: 'Màu xanh tím xuất hiện — iot có thể gây kích ứng.',
          danger: 'Nguy cơ cao — dừng quan sát!'
        },
        observations: [
          { at: 0.03, text: 'Nhỏ vài giọt dung dịch iot lên hồ tinh bột.' },
          { at: 0.2, text: 'Vệt xanh tím lan rộng từ chỗ tiếp xúc.', tone: 'info' },
          { at: 0.5, text: 'Hồ tinh bột chuyển màu xanh tím đậm đặc trưng.' },
          { at: 0.8, text: 'Màu bền ở nhiệt độ thường — đây là phép thử nhận biết tinh bột.' }
        ],
        mechanism: 'Amylose trong tinh bột tạo cấu trúc xoắn ốc. Phân tử I₂ chui vào lòng xoắn, tạo phức chuyển điện tích có màu xanh tím. Đun nóng làm cấu trúc xoắn giãn ra, màu nhạt đi; nguội lại màu hồi phục.',
        tips: [
          'Iot gây kích ứng và bám màu — tránh tiếp xúc da, không nếm thử.',
          'Dùng dung dịch iot rất loãng, lượng nhỏ.',
          'Đây là phép thử nhận biết tinh bột, không phải phản ứng tạo chất mới bền.',
          'Rửa dụng cụ ngay để tránh vết iot.'
        ],
        successNote: 'Màu xanh tím là dấu hiệu nhận biết tinh bột bằng iot.'
      })
    });
  }

  function iodineIodide(a, b){
    return reaction({
      title: 'Iot tan trong dung dịch KI',
      summary: 'I₂ tan trong KI tạo dung dịch nâu vàng của ion triiodide I₃⁻.',
      badge: 'Tạo ion I₃⁻',
      tone: 'amber',
      ghs: unionGhs(CHEM.i2, CHEM.ki),
      equation: `${spanOf(CHEM.i2)} ${PLUS} ${spanOf(CHEM.ki)} ${ARROW} ${prods('KI₃')}`,
      run: mkRun({
        name: 'I₂ + KI',
        hint: 'Cho tinh thể iot vào dung dịch KI và lắc nhẹ.',
        cond: 'Điều kiện thường • iot tan nhờ ion I⁻',
        equationNote: 'Iot ít tan trong nước nhưng tan tốt khi có ion I⁻ nhờ tạo ion triiodide I₃⁻ có màu nâu vàng.',
        duration: 8000,
        liquidTop: 228,
        colorKeys: [[0, '#f8fafc'], [0.4, '#b45309'], [1, '#92400e']],
        tempKeys: [[0, 25], [0.6, 26], [1, 26]],
        phKeys: [[0, 7], [1, 7]],
        levelKeys: [[0, 'safe'], [1, 'warning']],
        bubbles: 0.05,
        chunks: 'dark',
        chunkFade: 0.7,
        pop: 0.06,
        bubbleColor: '#fde68a',
        alerts: {
          safe: 'Tinh thể iot tiếp xúc với dung dịch KI.',
          warning: 'Dung dịch nâu vàng — iot gây kích ứng, tránh hít hơi.',
          danger: 'Nguy cơ cao — dừng quan sát!'
        },
        observations: [
          { at: 0.03, text: 'Cho tinh thể iot tím đen vào dung dịch KI trong suốt.' },
          { at: 0.2, text: 'Tinh thể iot tan dần, dung dịch ngả nâu vàng.', tone: 'warn' },
          { at: 0.5, text: 'Dung dịch nâu vàng của I₃⁻ hình thành rõ.' },
          { at: 0.8, text: 'Iot đã tan hoàn toàn nhờ ion I⁻ — không còn cặn tím.' }
        ],
        mechanism: 'I₂ + I⁻ ⇌ I₃⁻. Ion triiodide tan tốt trong nước, giúp iot ít tan trở nên tan rõ rệt. Dung dịch I₃⁻ có màu nâu vàng và vẫn giữ tính oxi hóa của iot.',
        tips: [
          'Iot thăng hoa và gây kích ứng — làm nơi thoáng khí.',
          'Không để iot tiếp xúc da, quần áo; đeo găng tay.',
          'Không nếm thử dung dịch iot.',
          'Bảo quản KI và iot trong lọ kín, tránh ánh sáng.'
        ],
        successNote: 'Iot tan trong KI nhờ tạo I₃⁻ — dung dịch nâu vàng đặc trưng.'
      })
    });
  }

  function iodineThiosulfate(a, b){
    return reaction({
      title: 'Thiosunfat khử iot — mất màu',
      summary: 'Dung dịch nâu vàng của iot nhạt dần rồi mất màu khi thêm thiosunfat.',
      badge: 'Khử iot',
      tone: 'sky',
      ghs: unionGhs(CHEM.i2, CHEM.na2s2o3, ['irritant']),
      equation: `${spanOf(CHEM.i2)} ${PLUS} 2 ${spanOf(CHEM.na2s2o3)} ${ARROW} ${prods('2NaI', 'Na₂S₄O₆')}`,
      run: mkRun({
        name: 'I₂ + Na₂S₂O₃',
        hint: 'Nhỏ từ từ thiosunfat vào dung dịch iot và quan sát mất màu.',
        cond: 'Điều kiện thường • phản ứng oxi hóa – khử',
        equationNote: 'Thiosunfat bị oxi hóa thành tetrathionat, đồng thời khử I₂ thành I⁻ không màu. Đây là cơ sở của phương pháp chuẩn độ iot.',
        duration: 9000,
        liquidTop: 226,
        colorKeys: [[0, '#b45309'], [0.45, '#fde68a'], [1, '#f8fafc']],
        tempKeys: [[0, 25], [0.6, 27], [1, 26]],
        phKeys: [[0, 7], [1, 7.2]],
        levelKeys: [[0, 'safe'], [1, 'safe']],
        bubbles: 0.05,
        chunks: 'dark',
        chunkFade: 0.8,
        pop: 0.06,
        bubbleColor: '#fef3c7',
        alerts: {
          safe: 'Thiosunfat bắt đầu khử iot.',
          warning: 'Màu nâu vàng nhạt dần — phản ứng đang tiến triển.',
          danger: 'Nguy cơ cao — dừng quan sát!'
        },
        observations: [
          { at: 0.03, text: 'Nhỏ dung dịch thiosunfat vào dung dịch iot nâu vàng.' },
          { at: 0.22, text: 'Màu nâu vàng nhạt dần, dung dịch chuyển vàng rơm.', tone: 'info' },
          { at: 0.52, text: 'Iot bị khử thành I⁻ không màu.' },
          { at: 0.82, text: 'Dung dịch gần như trong suốt — iot đã phản ứng hết.' }
        ],
        mechanism: 'Thiosunfat S₂O₃²⁻ bị oxi hóa thành tetrathionat S₄O₆²⁻, còn I₂ bị khử thành I⁻. Màu nâu vàng của iot biến mất khi iot được khử hết. Phản ứng này dùng trong chuẩn độ oxi hóa – khử.',
        tips: [
          'Iot gây kích ứng — đeo găng tay, làm nơi thoáng khí.',
          'Nhỏ từ từ để quan sát điểm mất màu hoàn toàn.',
          'Thu gom dung dịch iot dư theo quy định.',
          'Không nếm thử hóa chất.'
        ],
        successNote: 'Mất màu hoàn toàn chứng tỏ iot đã bị thiosunfat khử thành I⁻.'
      })
    });
  }

  function silverIodide(a, b){
    return precipRun(a, b, {
      title: 'Kết tủa vàng AgI',
      summary: 'AgI kết tủa vàng đặc trưng, nhận biết ion I⁻.',
      products: ['AgI↓', 'KNO₃'],
      start: '#f8fafc',
      mid: '#fef9c3',
      end: '#facc15',
      ph: 6.5,
      phEnd: 6.5,
      note: 'Ag⁺ + I⁻ → AgI↓. Kết tủa vàng, rất ít tan, khác với AgCl trắng.',
      observations: [
        { at: 0.03, text: 'Nhỏ dung dịch KI vào AgNO₃.' },
        { at: 0.2, text: 'Kết tủa vàng tươi xuất hiện nhanh.', tone: 'info' },
        { at: 0.5, text: 'AgI lắng xuống đáy cốc.' },
        { at: 0.8, text: 'Kết tủa vàng bền, không tan trong acid loãng — đặc trưng của ion I⁻.' }
      ],
      mechanism: 'Ag⁺ kết hợp với I⁻ tạo AgI có tích số tan cực nhỏ. Màu vàng của AgI giúp phân biệt với AgCl trắng và AgBr vàng nhạt.',
      tips: [
        'AgNO₃ để lại vết đen trên da và quần áo — đeo găng tay.',
        'Tránh ánh sáng mạnh khi bảo quản AgNO₃.',
        'Thu gom kết tủa đúng quy định.'
      ],
      successNote: 'AgI kết tủa vàng là dấu hiệu nhận biết ion I⁻.'
    });
  }

  function hydroxidePrecip(base, salt){
    const data = {
      cuso4: {
        ion: 'Cu²⁺', hydroxide: 'Cu(OH)₂↓', title: 'Kết tủa xanh lam Cu(OH)₂', colorName: 'xanh lam',
        start: '#38bdf8', mid: '#3b82f6', end: '#2563eb',
        anion: { naoh: 'Na₂SO₄', koh: 'K₂SO₄', caoh2: 'CaSO₄', baoh2: 'BaSO₄↓', nh3: '(NH₄)₂SO₄' }
      },
      cucl2: {
        ion: 'Cu²⁺', hydroxide: 'Cu(OH)₂↓', title: 'Kết tủa xanh lam Cu(OH)₂', colorName: 'xanh lam',
        start: '#22c55e', mid: '#0ea5e9', end: '#2563eb',
        anion: { naoh: '2NaCl', koh: '2KCl', caoh2: 'CaCl₂', baoh2: 'BaCl₂', nh3: '2NH₄Cl' }
      },
      fecl3: {
        ion: 'Fe³⁺', hydroxide: 'Fe(OH)₃↓', title: 'Kết tủa nâu đỏ Fe(OH)₃', colorName: 'nâu đỏ',
        start: '#d97706', mid: '#b45309', end: '#92400e',
        anion: { naoh: '3NaCl', koh: '3KCl', caoh2: '3CaCl₂', baoh2: '3BaCl₂', nh3: '3NH₄Cl' }
      }
    }[salt.id];
    let products = [data.hydroxide, data.anion[base.id]];
    if (salt.id === 'cuso4' && base.id === 'baoh2') products = ['Cu(OH)₂↓', 'BaSO₄↓'];
    const toxicBase = base.id === 'baoh2';
    return precipRun(base, salt, {
      title: data.title,
      summary: `Nhỏ ${base.formula} vào ${salt.formula}: kết tủa ${data.colorName} xuất hiện.`,
      products,
      start: data.start,
      mid: data.mid,
      end: data.end,
      ph: base.ph,
      phEnd: Math.max(7, base.ph - 2.6),
      level: toxicBase ? 'warning' : 'safe',
      note: `Ion OH⁻ kết hợp với ${data.ion} tạo ${data.hydroxide}, chất ít tan có màu ${data.colorName}. Đây là phản ứng trao đổi ion đặc trưng.`,
      observations: [
        { at: 0.03, text: `Nhỏ ${base.formula} vào dung dịch ${salt.formula}.` },
        { at: 0.2, text: `Kết tủa ${data.colorName} xuất hiện dần.`, tone: 'info' },
        { at: 0.5, text: `${data.hydroxide} lắng xuống đáy cốc.` },
        { at: 0.82, text: salt.id === 'fecl3' ? 'Kết tủa nâu đỏ đặc trưng — nhận biết ion Fe³⁺.' : 'Kết tủa không tan trong kiềm dư — nhận biết ion Cu²⁺.' }
      ],
      mechanism: `Phản ứng trao đổi ion: ${data.ion} + OH⁻ → ${data.hydroxide}. Hiđroxit này có tích số tan rất nhỏ nên tách ra khỏi dung dịch dưới dạng kết tủa ${data.colorName}. Dùng lượng kiềm vừa đủ để quan sát rõ kết tủa.`,
      tips: [
        'Kiềm và muối kim loại nặng đều cần găng tay, kính bảo hộ.',
        'Không đổ kết tủa xuống cống — thu gom theo quy định.',
        'Rửa dụng cụ ngay sau thí nghiệm.',
        toxicBase ? 'Ba(OH)₂ chứa bari độc — không để tiếp xúc da, không dùng gần thực phẩm.' : 'Nhỏ kiềm từ từ để tránh kết tủa tan trong kiềm dư (với một số hiđroxit).'
      ],
      successNote: `Màu ${data.colorName} của ${data.hydroxide} là dấu hiệu nhận biết ${data.ion} trong dung dịch.`
    });
  }

  function copperAmmonia(a, b){
    return reaction({
      title: 'Dung dịch phức đồng amoniac',
      summary: 'Kết tủa xanh tan trong NH₃ dư, tạo dung dịch xanh thẫm.',
      badge: 'Tạo phức chất',
      tone: 'sky',
      ghs: unionGhs(CHEM.nh3, CHEM.cuso4),
      equation: `${spanOf(CHEM.cuso4)} ${PLUS} 4 ${spanOf(CHEM.nh3)} ${ARROW} ${prods('[Cu(NH₃)₄]SO₄')}`,
      run: mkRun({
        name: 'CuSO₄ + NH₃ dư',
        hint: 'Nhỏ từ từ amoniac vào dung dịch đồng sunfat.',
        cond: 'NH₃ dư • tạo phức chất tan',
        equationNote: 'Ban đầu có thể thấy kết tủa xanh; khi NH₃ dư, kết tủa tan tạo phức [Cu(NH₃)₄]²⁺ xanh thẫm.',
        duration: 9000,
        liquidTop: 226,
        colorKeys: [[0, '#38bdf8'], [0.35, '#3b82f6'], [1, '#1d4ed8']],
        tempKeys: [[0, 25], [0.5, 28], [1, 27]],
        phKeys: [[0, 5], [0.5, 8], [1, 9.5]],
        levelKeys: [[0, 'safe'], [1, 'safe']],
        gas: 0.15,
        gasType: 'smoke',
        pour: true,
        pourType: 'slow',
        pourLabel: 'NH₃',
        bubbleColor: '#bfdbfe',
        alerts: {
          safe: 'Amoniac bắt đầu tác dụng với dung dịch đồng.',
          warning: 'Dung dịch chuyển xanh thẫm — tránh hít NH₃.',
          danger: 'Nồng độ NH₃ cao — rời khu vực.'
        },
        observations: [
          { at: 0.03, text: 'Nhỏ vài giọt NH₃ vào CuSO₄.' },
          { at: 0.18, text: 'Có thể thấy kết tủa xanh Cu(OH)₂ xuất hiện.', tone: 'info' },
          { at: 0.42, text: 'Khi NH₃ dư, kết tủa tan dần.', tone: 'info' },
          { at: 0.75, text: 'Dung dịch chuyển xanh thẫm của phức [Cu(NH₃)₄]²⁺.' }
        ],
        mechanism: 'NH₃ thay thế phân tử nước trong phức đồng, tạo phức tetraammin đồng(II) tan, có màu xanh thẫm. Đây là ví dụ về phức chất trong chương trình THPT.',
        tips: [
          'NH₃ có mùi khai, kích ứng — làm nơi thoáng khí.',
          'Không hít trực tiếp hơi amoniac.',
          'Dung dịch phức cần thu gom đúng quy định.'
        ],
        successNote: 'Màu xanh thẫm là màu của phức đồng – amoniac, không phải màu CuSO₄ ban đầu.'
      })
    });
  }

  function cuoh2Ammonia(){
    const cuoh2 = CHEM.cuoh2;
    const nh3 = CHEM.nh3;
    return reaction({
      title: 'Cu(OH)₂ tan trong NH₃ dư — phức xanh thẫm',
      summary: 'Kết tủa xanh lam tan dần khi amoniac dư, tạo dung dịch phức đồng xanh thẫm.',
      badge: 'Tạo phức chất',
      tone: 'sky',
      ghs: unionGhs(nh3, cuoh2),
      equation: `${spanOf(cuoh2)} ${PLUS} 4 ${spanOf(nh3)} ${ARROW} ${prods('[Cu(NH₃)₄](OH)₂')}`,
      run: mkRun({
        name: 'Cu(OH)₂ + NH₃ dư',
        hint: 'Nhỏ amoniac dư vào kết tủa Cu(OH)₂ và quan sát kết tủa tan.',
        cond: 'NH₃ dư • tạo phức chất tan',
        equationNote: 'NH₃ dư hòa tan Cu(OH)₂ nhờ tạo phức tan [Cu(NH₃)₄]²⁺ có màu xanh thẫm — ứng dụng nhận biết ion Cu²⁺.',
        duration: 9000,
        liquidTop: 226,
        colorKeys: [[0, '#38bdf8'], [0.4, '#3b82f6'], [1, '#1d4ed8']],
        tempKeys: [[0, 25], [0.5, 28], [1, 27]],
        phKeys: [[0, 9], [0.5, 10], [1, 11]],
        levelKeys: [[0, 'safe'], [1, 'safe']],
        chunks: 'white',
        chunkFade: 0.85,
        gas: 0.15,
        gasType: 'smoke',
        pour: true,
        pourType: 'slow',
        pourLabel: 'NH₃',
        bubbleColor: '#bfdbfe',
        alerts: {
          safe: 'Amoniac bắt đầu hòa tan kết tủa.',
          warning: 'Kết tủa xanh tan dần — tránh hít NH₃.',
          danger: 'Nồng độ NH₃ cao — rời khu vực.'
        },
        observations: [
          { at: 0.04, text: 'Nhỏ NH₃ vào kết tủa Cu(OH)₂ xanh lam.' },
          { at: 0.3, text: 'Kết tủa bắt đầu tan, dung dịch đậm màu hơn.', tone: 'info' },
          { at: 0.7, text: 'Dung dịch xanh thẫm của phức [Cu(NH₃)₄]²⁺ hiện rõ.' }
        ],
        mechanism: 'Các phân tử NH₃ thay thế nước trong phức chất, tạo phức tetraammin đồng(II) tan. Kết tủa Cu(OH)₂ tan hết khi NH₃ dư.',
        tips: [
          'NH₃ kích ứng đường hô hấp — làm nơi thoáng khí.',
          'Chỉ dùng NH₃ dư mới hòa tan được kết tủa.',
          'Thu gom dung dịch phức đúng quy định.'
        ],
        successNote: 'Kết tủa tan trong NH₃ dư tạo màu xanh thẫm là dấu hiệu của ion Cu²⁺.'
      })
    });
  }

  function acidMetalNo(a, b, metal){
    const acid = a.group === 'acid' ? a : b;
    return inertReaction(a, b, {
      title: `${metal.name} không phản ứng với ${acid.formula} loãng`,
      summary: 'Kim loại đứng sau H trong dãy hoạt động không đẩy được H₂ khỏi acid.',
      badge: 'Không phản ứng',
      reason: `${metal.name} đứng sau H trong dãy hoạt động hóa học nên không phản ứng với ${acid.formula} loãng ở điều kiện thường.`,
      equation: `${spanOf(metal)} ${PLUS} ${spanOf(acid)} ${ARROW} ${stateTag('không phản ứng')}`,
      hint: `Quan sát thanh ${metal.name.toLowerCase()} trong dung dịch acid.`,
      observations: [
        { at: 0.05, text: `Nhúng ${metal.name.toLowerCase()} vào dung dịch acid.` },
        { at: 0.35, text: 'Không có bọt khí, bề mặt kim loại không thay đổi.' },
        { at: 0.72, text: `${metal.name} đứng sau H nên không đẩy được H₂ khỏi acid loãng.` }
      ],
      tips: [
        'Dùng dãy hoạt động hóa học để dự đoán phản ứng.',
        'Không nếm hay chạm trực tiếp dung dịch acid.',
        'Kim loại kém hoạt động chỉ phản ứng với một số acid oxi hóa mạnh khi đun nóng.'
      ],
      successNote: 'Không phải kim loại nào cũng tan trong acid loãng.'
    });
  }

  function displacement(metal, salt){
    const table = {
      cuso4: {
        start: '#38bdf8',
        by: {
          mg: { products: ['MgSO₄', 'Cu↓'], end: '#f1f5f9', temp: 42, level: 'warning' },
          zn: { products: ['ZnSO₄', 'Cu↓'], end: '#e2e8f0', temp: 31, level: 'safe' },
          fe: { products: ['FeSO₄', 'Cu↓'], end: '#bbf7d0', temp: 30, level: 'safe' }
        }
      },
      cucl2: {
        start: '#22c55e',
        by: {
          mg: { products: ['MgCl₂', 'Cu↓'], end: '#f1f5f9', temp: 41, level: 'warning' },
          zn: { products: ['ZnCl₂', 'Cu↓'], end: '#e2e8f0', temp: 31, level: 'safe' },
          fe: { products: ['FeCl₂', 'Cu↓'], end: '#bbf7d0', temp: 30, level: 'safe' }
        }
      },
      agno3: {
        start: '#f8fafc',
        by: {
          mg: { products: ['Mg(NO₃)₂', '2Ag↓'], end: '#f1f5f9', temp: 40, level: 'warning' },
          zn: { products: ['Zn(NO₃)₂', '2Ag↓'], end: '#e2e8f0', temp: 31, level: 'safe' },
          fe: { products: ['Fe(NO₃)₂', '2Ag↓'], end: '#bbf7d0', temp: 30, level: 'safe' },
          cu: { products: ['Cu(NO₃)₂', '2Ag↓'], end: '#93c5fd', temp: 29, level: 'safe' }
        }
      }
    };
    const info = table[salt.id].by[metal.id];
    const coef = salt.id === 'agno3' ? 2 : 1;
    return reaction({
      title: `${metal.name} đẩy ${salt.id === 'agno3' ? 'bạc' : 'đồng'} khỏi muối`,
      summary: 'Kim loại hoạt động mạnh hơn đẩy kim loại yếu hơn ra khỏi dung dịch muối.',
      badge: 'Phản ứng thế',
      tone: 'sky',
      ghs: unionGhs(metal, salt),
      equation: `${spanOf(metal)} ${PLUS} ${coef > 1 ? '2 ' : ''}${spanOf(salt)} ${ARROW} ${prods(...info.products)}`,
      run: mkRun({
        name: `${metal.formula} + ${salt.formula}`,
        hint: 'Nhúng thanh kim loại vào dung dịch muối và quan sát bề mặt.',
        cond: 'Kim loại hoạt động hơn • phản ứng thế',
        equationNote: 'Kim loại mạnh nhường electron cho ion kim loại yếu hơn, tạo kim loại mới bám trên bề mặt.',
        duration: 10000,
        liquidTop: 228,
        colorKeys: [[0, table[salt.id].start], [0.45, info.end], [1, info.end]],
        tempKeys: [[0, 25], [0.5, info.temp], [1, info.temp - 2]],
        phKeys: [[0, salt.ph], [1, Math.max(3, salt.ph - 1)]],
        levelKeys: [[0, 'safe'], [0.2, info.level], [1, info.level]],
        metal: true,
        metalShrink: 0.12,
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Kim loại tiếp xúc với dung dịch muối.',
          warning: 'Phản ứng tỏa nhiệt nhẹ — quan sát bề mặt kim loại.',
          danger: 'Nguy cơ cao — dừng quan sát!'
        },
        observations: [
          { at: 0.03, text: `Nhúng ${metal.name.toLowerCase()} vào ${salt.formula}.` },
          { at: 0.2, text: 'Màu dung dịch bắt đầu nhạt dần.', tone: info.level === 'warning' ? 'warn' : 'info' },
          { at: 0.45, text: `Kim loại mới bám lên bề mặt thanh ${metal.name.toLowerCase()}.` },
          { at: 0.72, text: 'Dung dịch đổi màu rõ rệt, phản ứng gần hoàn tất.' }
        ],
        mechanism: 'Phản ứng thế: kim loại hoạt động mạnh hơn nhường electron, ion kim loại yếu hơn nhận electron và kết tủa thành kim loại. Màu dung dịch thay đổi theo ion mới.',
        tips: [
          'Dùng lượng nhỏ dung dịch muối, đeo găng tay.',
          'AgNO₃ để lại vết đen trên da và quần áo.',
          'Thu gom dung dịch sau phản ứng đúng quy định.',
          'Không nhầm lớp kim loại bám với bọt khí.'
        ],
        successNote: 'Màu dung dịch và lớp kim loại bám là bằng chứng của phản ứng thế.'
      })
    });
  }

  function zincBase(a, b){
    const base = a.group === 'base' ? a : b.group === 'base' ? b : CHEM.naoh;
    const mono = base.id === 'caoh2' || base.id === 'baoh2';
    const salt = { koh: 'K₂[Zn(OH)₄]', caoh2: 'Ca[Zn(OH)₄]', baoh2: 'Ba[Zn(OH)₄]' }[base.id] || 'Na₂[Zn(OH)₄]';
    return reaction({
      title: 'Kẽm tan trong kiềm mạnh',
      summary: `Zn lưỡng tính, tan trong ${base.formula} và giải phóng khí H₂.`,
      badge: 'Sinh khí H₂',
      tone: 'amber',
      ghs: ['corrosion', 'flammable'],
      equation: `${spanOf(CHEM.zn)} ${PLUS} ${mono ? '' : '2 '}${spanOf(base)} ${PLUS} 2 ${spanOf(CHEM.h2o)} ${ARROW} ${prods(salt, 'H₂↑')}`,
      run: mkRun({
        name: `Zn + ${base.formula}`,
        hint: 'Thả kẽm vào dung dịch kiềm mạnh và quan sát bọt khí.',
        cond: 'Kiềm mạnh • kẽm lưỡng tính',
        equationNote: 'Zn tan trong kiềm tạo phức zincat và giải phóng H₂ — khác với nhiều kim loại khác.',
        duration: 10000,
        liquidTop: 230,
        colorKeys: [[0, base.color], [1, '#e2e8f0']],
        tempKeys: [[0, 25], [0.4, 45], [1, 42]],
        phKeys: [[0, base.ph], [0.6, base.ph - 0.6], [1, base.ph - 1]],
        levelKeys: [[0, 'safe'], [0.14, 'warning'], [1, 'warning']],
        bubbles: 0.88,
        steam: 0.15,
        metal: true,
        metalShrink: 0.9,
        pop: 0.5,
        bubbleColor: '#f8fafc',
        alerts: {
          safe: 'Kẽm bắt đầu tan trong kiềm.',
          warning: 'Sinh khí H₂ và tỏa nhiệt — tránh nguồn lửa.',
          danger: 'Nguy cơ cao — dừng quan sát!'
        },
        observations: [
          { at: 0.03, text: `Thả thanh kẽm vào dung dịch ${base.formula}.` },
          { at: 0.18, text: 'Bọt khí H₂ sủi lên từ bề mặt kẽm.', tone: 'warn' },
          { at: 0.44, text: 'Kẽm tan dần, dung dịch ấm lên.', tone: 'warn' },
          { at: 0.72, text: 'Khí H₂ tích tụ — không để gần nguồn lửa.' }
        ],
        mechanism: 'Kẽm là kim loại lưỡng tính: ngoài acid, nó còn tan trong kiềm mạnh tạo phức zincat và khí H₂. Đây là điểm khác biệt so với nhiều kim loại thông thường.',
        tips: [
          `${base.formula} ăn da mạnh — đeo kính và găng tay.`,
          'Không để khí H₂ gần lửa.',
          'Thực hiện lượng nhỏ, nơi thoáng khí.',
          'Thu gom dung dịch kiềm đúng quy định.'
        ],
        emergency: EMRG_H2
      })
    });
  }

  function waterRun(a, b){
    const water = a.id === 'h2o' ? a : b;
    const other = a.id === 'h2o' ? b : a;
    if (other.state !== 'dd'){
      if (other.id === 'sugar'){
        return inertReaction(a, b, {
          title: 'Hòa tan đường vào nước',
          summary: 'Đường tan trong nước nhưng không tạo chất mới.',
          badge: 'Hòa tan',
          reason: 'Saccharose tan trong nước nhờ liên kết hiđro với phân tử nước; đây là quá trình vật lí, không phải phản ứng hóa học.',
          equation: `${spanOf(CHEM.sugar)} + ${spanOf(CHEM.h2o)} ${ARROW} ${stateTag('dung dịch đường')}`,
          hint: 'Khuấy đường trong nước và quan sát.',
          observations: [
            { at: 0.05, text: 'Cho đường vào nước và khuấy nhẹ.' },
            { at: 0.35, text: 'Các tinh thể đường tan dần.' },
            { at: 0.72, text: 'Dung dịch trong suốt — không có phản ứng hóa học.' }
          ]
        });
      }
      if (other.id === 'starch'){
        return inertReaction(a, b, {
          title: 'Tinh bột tạo huyền phù trong nước',
          summary: 'Tinh bột không tan hoàn toàn mà tạo huyền phù trắng, lắng dần khi để yên.',
          badge: 'Huyền phù',
          reason: 'Các hạt tinh bột trương nở và lơ lửng trong nước; đây là huyền phù, không phải dung dịch thật. Đun nóng sẽ tạo hồ tinh bột.',
          equation: `${spanOf(CHEM.starch)} + ${spanOf(CHEM.h2o)} ${ARROW} ${stateTag('huyền phù tinh bột')}`,
          hint: 'Khuấy tinh bột trong nước và quan sát.',
          observations: [
            { at: 0.05, text: 'Cho tinh bột vào nước và khuấy nhẹ.' },
            { at: 0.35, text: 'Nước đục trắng, các hạt tinh bột lơ lửng.' },
            { at: 0.72, text: 'Để yên, tinh bột lắng dần xuống đáy — không tan thật.' }
          ],
          tips: [
            'Tinh bột không phải chất tan thật trong nước lạnh.',
            'Đun nóng mới tạo hồ tinh bột (quá trình hồ hóa).',
            'Không đổ huyền phù xuống cống.'
          ],
          successNote: 'Huyền phù khác dung dịch: hạt tinh bột lơ lửng và lắng lại khi để yên.'
        });
      }
      if (other.group === 'metal'){
        return inertReaction(a, b, {
          title: `${other.name} không phản ứng với nước lạnh`,
          summary: 'Kim loại này cần nhiệt độ cao hoặc hơi nước mới phản ứng.',
          badge: 'Không phản ứng',
          reason: `${other.name} không phản ứng rõ rệt với nước lạnh ở điều kiện thường.`,
          equation: `${spanOf(other)} + ${spanOf(water)} ${ARROW} ${stateTag('không phản ứng ở nhiệt độ thường')}`,
          hint: 'Quan sát kim loại trong nước lạnh.'
        });
      }
      return inertReaction(a, b, {
        title: 'Không tan hoặc không phản ứng với nước',
        summary: `${other.name} không tạo hiện tượng rõ rệt trong nước ở điều kiện thường.`,
        badge: 'Không phản ứng',
        reason: `${other.name} không tan hoặc không phản ứng với nước ở điều kiện thường.`,
        equation: `${spanOf(other)} + ${spanOf(water)} ${ARROW} ${stateTag('không có hiện tượng')}`,
        hint: 'Khuấy chất rắn trong nước và quan sát.'
      });
    }
    const warm = other.group === 'base';
    const endPh = other.ph + (7 - other.ph) * 0.28;
    return reaction({
      title: `Pha loãng ${other.name.toLowerCase()}`,
      summary: 'Thể tích tăng, nồng độ giảm — không sinh chất mới.',
      badge: 'Pha loãng',
      tone: 'sky',
      ghs: other.ghs,
      equation: `${spanOf(other)} + ${spanOf(water)} ${ARROW} ${stateTag('dung dịch loãng hơn')}`,
      run: mkRun({
        name: `${other.formula} + H₂O`,
        hint: 'Rót từ từ dung dịch vào nước và khuấy nhẹ.',
        cond: 'Pha loãng • không đun nóng',
        equationNote: 'Pha loãng làm giảm nồng độ ion; đây là quá trình pha trộn, không phải phản ứng hóa học.',
        duration: 8000,
        liquidTop: 224,
        colorKeys: [[0, mixColor(other.color, '#bae6fd', 0.15)], [1, mixColor(other.color, '#bae6fd', 0.55)]],
        tempKeys: warm ? [[0, 25], [0.5, 34], [1, 31]] : [[0, 25], [0.5, 27], [1, 26]],
        phKeys: [[0, other.ph], [0.5, (other.ph + endPh) / 2], [1, endPh]],
        levelKeys: [[0, 'safe'], [1, 'safe']],
        steam: warm ? 0.2 : 0,
        pour: true,
        pourType: 'slow',
        pourLabel: other.formula,
        bubbleColor: '#e0f2fe',
        alerts: {
          safe: 'Dung dịch được pha loãng, nhiệt độ thay đổi nhẹ.',
          warning: 'Hỗn hợp ấm lên — vẫn cần bảo hộ.',
          danger: 'Nguy cơ cao — dừng quan sát!'
        },
        observations: [
          { at: 0.03, text: `Rót ${other.formula} vào nước, khuấy nhẹ.` },
          { at: 0.3, text: warm ? 'Dung dịch ấm lên nhẹ, nồng độ giảm dần.' : 'Dung dịch pha loãng, không có bọt khí.', tone: warm ? 'warn' : 'info' },
          { at: 0.62, text: 'pH tiến gần hơn về vùng trung tính.' },
          { at: 0.86, text: 'Không tạo chất mới — chỉ thay đổi nồng độ.' }
        ],
        mechanism: 'Pha loãng làm tăng thể tích dung dịch và giảm nồng độ mol của các ion. Với bazơ mạnh, quá trình pha loãng có thể tỏa một ít nhiệt.',
        tips: [
          'Rót từ từ và khuấy đều để tránh nóng cục bộ.',
          'Với H₂SO₄ đặc, luôn rót acid vào nước, không làm ngược lại.',
          'Đeo kính bảo hộ khi pha loãng acid/bazơ.',
          'Không dùng cốc thủy tinh thường cho dung dịch quá nóng.'
        ],
        successNote: 'Pha loãng không tạo chất mới nhưng làm thay đổi pH và nồng độ.'
      })
    });
  }
