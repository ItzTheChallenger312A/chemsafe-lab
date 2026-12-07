'use strict';

/*
 * 15 Interactive Biology Simulations (THCS KHTN 6-9 & THPT Sinh hoc 10-12, GDPT 2018)
 */
const BIOLOGY_PREVIEW = {
  title: 'Sinh học',
  summary: 'Khám phá tế bào, chuyển hóa năng lượng, phân bào, DNA - RNA - protein và tiến hóa chuẩn THCS - THPT.'
};

const BIOLOGY_LESSONS = [
  {
    id: 'cell-structure',
    kind: 'cell-structure',
    duration: 10000,
    title: [
      'Cấu trúc tế bào nhân thực',
      'Eukaryotic cell structure',
      '真核细胞结构',
      '真核細胞の構造',
      '진핵세포 구조',
      'Structure de la cellule eucaryote'
    ],
    summary: [
      'Quan sát mô hình cắt lớp tế bào nhân thực với nhân, lưới nội chất hạt, bộ máy Golgi, ti thể có mào và lysosome.',
      'Inspect a cutaway eukaryotic cell featuring nucleus, rough ER, Golgi apparatus, cristae mitochondria, and lysosomes.',
      '三维剖视真核细胞的细胞核、粗面内质网、高尔基体、具嵴线粒体与溶酶体的协同分工。',
      '細胞核・粗面小胞体・ゴルジ体・クリステを持つミトコンドリア・リソソームを3D断面で観察します。',
      '세포핵, 거친면 소포체, 골지체, 크리스타 미토콘드리아, 리소좀의 입체 단면을 살펴봅니다.',
      'Explorez noyau, réticulum rugueux, appareil de Golgi, mitochondries et lysosomes en coupe 3D.'
    ],
    explanation: [
      'Tế bào là đơn vị cấu trúc và chức năng cơ bản của mọi sinh vật. Tế bào nhân thực có hệ thống nội màng chia ngăn rõ rệt: nhân mang NST DNA có màng nhân bao bọc, lưới nội chất hạt tổng hợp protein đưa qua bộ máy Golgi đóng gói thành túi tiết, và ti thể thực hiện hô hấp hiếu khí tạo ATP.',
      'The eukaryotic cell compartmentalizes biochemistry via internal membranes: the nuclear envelope shields DNA, rough ER ribosomes synthesize proteins packaged by Golgi vesicles, and mitochondria generate ATP aerobically.',
      '真核细胞利用内膜系统形成高度分工的细胞器：细胞核保护遗传物质，粗面内质网与高尔基体串联完成蛋白质合成、加工与分泌，线粒体持续产生 ATP。',
      '真核細胞は内膜系で機能分担します。核がDNAを守り、小胞体とゴルジ体がタンパク質を加工・輸送し、ミトコンドリアがATPを産生します。',
      '진핵세포는 내막계로 기능이 분화되어 핵이 DNA를 보호하고, 소포체와 골지체가 단백질을 가공·분비하며 미토콘드리아가 ATP를 만듭니다.',
      'La cellule eucaryote compartimente ses fonctions entre noyau, réticulum rugueux, appareil de Golgi et mitochondries.'
    ],
    params: [
      { label: ['Độ phóng đại quan sát', 'Microscope zoom', '观察放大倍率', '観察倍率', '관찰 배율', 'Grossissement'], min: 100, max: 1000, step: 50, value: 400, unit: '×', digits: 0 },
      { label: ['Hoạt tính trao đổi chất', 'Metabolic activity', '代谢活性', '代謝活性', '대사 활성도', 'Activité métabolique'], min: 0.2, max: 1.5, step: 0.05, value: 1.0, unit: '1', digits: 2 },
      { label: ['Mức bài tiết Protein', 'Protein secretion load', '蛋白质分泌水平', 'タンパク質分泌率', '단백질 분비량', 'Sécrétion protéique'], min: 20, max: 100, step: 5, value: 70, unit: '%', digits: 0 }
    ],
    metrics: [
      { label: ['Đường kính tế bào TB', 'Cell diameter', '细胞直径', '細胞直径', '세포 지름', 'Diamètre cellulaire'], unit: 'μm', digits: 1, calc: (p, v) => 22 + 4 * v[1] },
      { label: ['Nhịp tổng hợp ATP', 'ATP synthesis rate', 'ATP 合成速率', 'ATP 合成速度', 'ATP 합성률', 'Synthèse ATP'], unit: '%', digits: 0, calc: (p, v) => Math.min(100, v[1] * 68) },
      { label: ['Túi tiết Golgi / phút', 'Golgi vesicles / min', '高尔基体囊泡/分', 'ゴルジ小胞 / 分', '골지 소포 / 분', 'Vésicules Golgi / min'], unit: '1', digits: 0, calc: (p, v) => Math.round(12 * v[1] * ((v[2] || 70) / 100)) }
    ],
    quiz: [
      {
        question: [
          'Bào quan nào có vai trò chính là "nhà máy năng lượng" tổng hợp phần lớn ATP cho tế bào nhân thực?',
          'Which organelle serves as the primary ATP-synthesizing "powerhouse" in eukaryotic cells?'
        ],
        options: [
          ['Ti thể', 'Mitochondrion'],
          ['Bộ máy Golgi', 'Golgi apparatus'],
          ['Trung thể', 'Centrosome']
        ],
        answer: 0,
        explanation: [
          'Ti thể có màng trong gấp nếp tạo thành các mào chứa chuỗi chuyền electron và ATP synthase, sản xuất phần lớn ATP.',
          'Mitochondria house electron transport chains and ATP synthase along folded inner cristae.'
        ]
      },
      {
        question: [
          'Chuỗi bào quan nào phối hợp trực tiếp trong con đường tổng hợp, biến đổi và xuất bào protein?',
          'Which organelle sequence cooperates to synthesize, process, and secrete proteins?'
        ],
        options: [
          ['Nhân → Lysosome → Không bào', 'Nucleus → Lysosome → Vacuole'],
          ['Lưới nội chất hạt → Bộ máy Golgi → Màng sinh chất', 'Rough ER → Golgi apparatus → Plasma membrane'],
          ['Ti thể → Lục lạp → Nhân con', 'Mitochondrion → Chloroplast → Nucleolus']
        ],
        answer: 1,
        explanation: [
          'Ribosome trên lưới nội chất hạt tổng hợp chuỗi polypeptide, sau đó túi vận chuyển đưa tới Golgi biến đổi, đóng gói và xuất ra màng sinh chất.',
          'Proteins made on rough ER are modified and packaged by the Golgi before exocytosis at the plasma membrane.'
        ]
      }
    ]
  },
  {
    id: 'membrane-osmosis',
    kind: 'osmosis',
    duration: 10000,
    title: [
      'Vận chuyển qua màng & co nguyên sinh',
      'Membrane transport & plasmolysis',
      '跨膜运输与质壁分离',
      '膜輸送と原形質分離',
      '세포막 수송과 원형질 분리',
      'Transport membranaire et plasmolyse'
    ],
    summary: [
      'Khảo sát mô hình khảm động lớp kép phospholipid, kênh aquaporin và tế bào thực vật co/phản co nguyên sinh.',
      'Explore fluid-mosaic phospholipid bilayer, aquaporin channel, and plant cell turgor/plasmolysis.',
      '观察流动镶嵌磷脂双分子层、水通道蛋白以及高渗/低渗环境下植物细胞的质壁分离反应。',
      '流動モザイク二重層、アクアポリン、および植物細胞の膨圧と原形質分離を観察します。',
      '유동 모자이크 인지질 이중층, 아쿠아포린 통로 및 식물 세포의 원형질 분리를 확인합니다.',
      'Explorez bicouche fluide, aquaporine, turgescence et plasmolyse végétale.'
    ],
    explanation: [
      'Màng sinh chất cấu tạo theo mô hình khảm động: lớp kép phospholipid (đầu ưa nước quay ra ngoài, đuôi axit béo kị nước quay vào giữa) cùng các protein xuyên màng, cholesterol và glycoprotein. Nước thẩm thấu từ môi trường nhược trương sang ưu trương qua kênh aquaporin, làm thay đổi thể tích không bào và gây co nguyên sinh ở tế bào thực vật.',
      'The fluid-mosaic plasma membrane combines an amphipathic phospholipid bilayer with aquaporin water channels, cholesterol, and glycoproteins. Water moves osmotically toward higher solute concentration, swelling plant vacuoles in hypotonic solutions or triggering plasmolysis in hypertonic media.',
      '细胞膜为流动镶嵌结构，水分子顺水势梯度经水通道蛋白跨膜扩散，高渗环境下植物细胞失水导致质壁分离。',
      '細胞膜の流動モザイク構造を水が浸透し、高張液では植物細胞の液胞が縮み原形質分離が起こります。',
      '유동 모자이크 세포막의 아쿠아포린을 통해 물이 삼투 이동하며 고장액에서 식물 세포의 원형질 분리가 일어납니다.',
      'La membrane en mosaïque fluide laisse diffuser l’eau par osmose vers le milieu hypertonique, provoquant la plasmolyse.'
    ],
    params: [
      { label: ['Nồng độ chất tan ngoài', 'External solute conc.', '胞外溶质浓度', '外液濃度', '외부 용질 농도', 'Concentration externe'], min: 0.1, max: 2.0, step: 0.05, value: 0.9, unit: '%', digits: 2 },
      { label: ['Mật độ kênh aquaporin', 'Aquaporin channels', '水通道蛋白密度', 'アクアポリン密度', '아쿠아포린 밀도', 'Densité aquaporines'], min: 0.4, max: 1.6, step: 0.1, value: 1.0, unit: '1', digits: 1 },
      { label: ['Nồng độ nội bào (đẳng trương)', 'Internal cell solute', '胞内基准浓度', '細胞内基準濃度', '세포 내 용질 농도', 'Concentration interne'], min: 0.5, max: 1.2, step: 0.05, value: 0.9, unit: '%', digits: 2 }
    ],
    metrics: [
      { label: ['Áp suất thẩm thấu ngoài', 'External osmotic P', '外界渗透压', '外液浸透圧', '외부 삼투압', 'Pression osmotique'], unit: 'kPa', digits: 0, calc: (p, v) => v[0] * 420 },
      { label: ['Thể tích không bào', 'Vacuole volume', '液泡相对体积', '液胞体積', '액포 부피', 'Volume vacuolaire'], unit: '%', digits: 0, calc: (p, v) => Math.max(38, Math.min(132, 100 - (v[0] - (v[2] || 0.9)) * 52)) },
      { label: ['Thông lượng nước ròng', 'Net water flux', '净水通量速率', '純水透過速度', '순 물 이동량', 'Flux hydrique net'], unit: '1', digits: 2, calc: (p, v) => Math.abs(v[0] - (v[2] || 0.9)) * v[1] * 1.4 }
    ],
    quiz: [
      {
        question: [
          'Khi ngâm lá thài lài tía trong dung dịch muối ưu trương (nồng độ ngoài cao hơn trong tế bào), hiện tượng gì xảy ra?',
          'Placing plant leaf epidermis cells into a hypertonic salt solution causes which effect?'
        ],
        options: [
          ['Nước đi vào làm tế bào trương phồng vỡ tung', 'Water rushes in until the cell bursts'],
          ['Nước thoát ra ngoài làm không bào teo lại và màng sinh chất tách khỏi thành tế bào (co nguyên sinh)', 'Water exits, shrinking the vacuole and pulling the membrane away from the cell wall (plasmolysis)'],
          ['Không có phân tử nước nào đi qua màng', 'No water crosses the membrane']
        ],
        answer: 1,
        explanation: [
          'Do thế nước trong tế bào cao hơn bên ngoài (môi trường ưu trương), nước thẩm thấu ra ngoài khiến nguyên sinh chất co rời khỏi thành cellulose cứng.',
          'Water diffuses out down its water-potential gradient into the hypertonic medium, shrinking the protoplast.'
        ]
      },
      {
        question: [
          'Cấu trúc nào giúp tăng tốc độ vận chuyển thụ động các phân tử nước qua lớp kép phospholipid kị nước?',
          'Which transmembrane structure speeds up passive water transport across the hydrophobic lipid core?'
        ],
        options: [
          ['Kênh protein Aquaporin', 'Aquaporin channel proteins'],
          ['Sợi cellulose thành tế bào', 'Cellulose wall fibers'],
          ['Phân tử RNA thông tin', 'Messenger RNA strands']
        ],
        answer: 0,
        explanation: [
          'Các kênh protein xuyên màng đặc hiệu aquaporin tạo đường dẫn ưa nước cho H₂O đi qua rất nhanh.',
          'Aquaporin channels provide hydrophilic pores for rapid osmotic water passage.'
        ]
      }
    ]
  },
  {
    id: 'enzyme-activity',
    kind: 'enzyme',
    duration: 9500,
    title: [
      'Hoạt tính enzyme theo nhiệt độ và pH',
      'Enzyme catalysis vs. temperature & pH',
      '温度与 pH 对酶活性的影响',
      '温度・pH と酵素の働き',
      '온도와 pH에 따른 효소 활성',
      'Activité enzymatique selon T et pH'
    ],
    summary: [
      'Quan sát mô hình khớp cảm ứng Enzyme - Cơ chất, tốc độ bão hòa [S] và sự biến tính khi quá nóng hoặc sai pH.',
      'Observe induced-fit enzyme catalysis, [S] saturation, and 3D unfolding under extreme temperature or pH.',
      '通过诱导契合三维模型观察温度、pH 与底物浓度对酶催化速率及空间结构变性的影响。',
      '誘導適合モデルで温度・pH・基質濃度による酵素活性と熱変性を視覚的に確認します。',
      '유도 적합 모형으로 온도, pH, 기질 농도에 따른 효소 활성과 입체 구조 변성을 관찰합니다.',
      'Observez l’ajustement induit, la saturation [S] et la dénaturation thermique ou acide.'
    ],
    explanation: [
      'Enzyme là chất xúc tác sinh học làm giảm năng lượng hoạt hóa của phản ứng nhờ vùng trung tâm hoạt động có cấu hình phù hợp với cơ chất. Tốc độ phản ứng tăng theo nồng độ cơ chất đến điểm bão hòa và đạt đỉnh tại nhiệt độ tối ưu (khoảng 37-40 °C ở người) và pH tối ưu; vượt quá ngưỡng sẽ làm biến tính protein.',
      'Enzymes accelerate biochemical reactions by lowering activation energy at a specific active site. Catalysis rises with substrate concentration [S] toward saturation and peaks near optimal temperature (~37–40 °C) and pH before denaturing.',
      '酶通过活性中心与底物特异性结合降低反应活化能。催化速率随底物浓度 [S] 趋于饱和，并在最适温度与 pH 达到峰值，过热或过酸碱会导致空间结构变性。',
      '酵素は活性部位で基質と結合して活性化エネルギーを下げ、最適温度・pH で最大活性に達したあと高温などで変性します。',
      '효소는 활성 부위에 기질이 결합해 활성화 에너지를 낮추며 최적 온도와 pH에서 활성이 최대가 되고 과열 시 변성됩니다.',
      'Les enzymes abaissent l’énergie d’activation via leur site actif avant de se dénaturer hors des valeurs optimales de T et pH.'
    ],
    params: [
      { label: ['Nhiệt độ môi trường T', 'Temperature T', '环境温度 T', '温度 T', '온도 T', 'Température T'], min: 10, max: 75, step: 1, value: 37, unit: '°C', digits: 0 },
      { label: ['Độ pH dung dịch', 'Solution pH', '溶液 pH', '溶液の pH', '용액 pH', 'pH du milieu'], min: 2.0, max: 11.0, step: 0.2, value: 7.0, unit: 'pH', digits: 1 },
      { label: ['Nồng độ cơ chất [S]', 'Substrate conc. [S]', '底物浓度 [S]', '基質濃度 [S]', '기질 농도 [S]', 'Substrat [S]'], min: 10, max: 100, step: 5, value: 75, unit: '%', digits: 0 }
    ],
    metrics: [
      {
        label: ['Hoạt tính enzyme', 'Enzyme activity', '酶活性', '酵素活性', '효소 활성도', 'Activité enzymatique'],
        unit: '%',
        digits: 0,
        calc: (p, v) => {
          const tFactor = v[0] <= 40 ? Math.exp(-Math.pow((v[0] - 38) / 17, 2)) : Math.exp(-Math.pow((v[0] - 40) / 10, 2));
          const pFactor = Math.exp(-Math.pow((v[1] - 7.0) / 2.2, 2));
          const s = v[2] || 75;
          const sFactor = (s / (25 + s)) * 1.25;
          return Math.max(2, Math.min(100, 100 * tFactor * pFactor * sFactor));
        }
      },
      {
        label: ['Tỷ lệ biến tính', 'Denatured fraction', '变性比例', '変性率', '변성 비율', 'Fraction dénaturée'],
        unit: '%',
        digits: 0,
        calc: (p, v) => {
          const heat = v[0] > 42 ? Math.min(100, (v[0] - 42) * 3.1) : 0;
          const pDev = Math.abs(v[1] - 7) > 2 ? Math.min(95, (Math.abs(v[1] - 7) - 2) * 26) : 0;
          return Math.min(100, Math.max(heat, pDev));
        }
      },
      {
        label: ['Tốc độ tạo sản phẩm', 'Product rate', '产物生成速率', '生成物速度', '생성물 속도', 'Vitesse catalyse'],
        unit: 'μM/s',
        digits: 1,
        calc: (p, v) => {
          const tFactor = v[0] <= 40 ? Math.exp(-Math.pow((v[0] - 38) / 17, 2)) : Math.exp(-Math.pow((v[0] - 40) / 10, 2));
          const pFactor = Math.exp(-Math.pow((v[1] - 7.0) / 2.2, 2));
          const s = v[2] || 75;
          const sFactor = (s / (25 + s)) * 1.25;
          return 18 * tFactor * pFactor * sFactor;
        }
      }
    ],
    quiz: [
      {
        question: [
          'Tại sao khi đun nóng dung dịch chứa enzyme amylase lên 75 °C, tốc độ phân giải tinh bột giảm về gần 0?',
          'Why does starch digestion by amylase drop near zero when heated to 75 °C?'
        ],
        options: [
          ['Nhiệt độ cao làm gãy các liên kết yếu, biến tính cấu trúc không gian của trung tâm hoạt động enzyme', 'High heat breaks weak stabilizing bonds and denatures the enzyme active site'],
          ['Tinh bột bay hơi hết ở 75 °C', 'Starch evaporates completely at 75 °C'],
          ['Enzyme chỉ tác dụng ở 0 °C', 'Enzymes work only at 0 °C']
        ],
        answer: 0,
        explanation: [
          'Bản chất enzyme là protein nên nhiệt độ cao phá vỡ cấu trúc bậc ba đặc hiệu, làm cơ chất không còn gắn khớp được.',
          'Protein enzymes lose their 3D active-site conformation at high heat, preventing substrate binding.'
        ]
      },
      {
        question: [
          'Enzyme pepsin hoạt động trong dạ dày người có độ pH tối ưu xấp xỉ bao nhiêu?',
          'Approximately what optimum pH does human stomach pepsin work best at?'
        ],
        options: [
          ['pH ≈ 2 (môi trường acid mạnh)', 'pH ≈ 2 (strongly acidic)'],
          ['pH ≈ 7 (trung tính)', 'pH ≈ 7 (neutral)'],
          ['pH ≈ 10 (kiềm mạnh)', 'pH ≈ 10 (alkaline)']
        ],
        answer: 0,
        explanation: [
          'Mỗi loại enzyme thích nghi với môi trường riêng: pepsin trong dịch vị dạ dày hoạt động tốt nhất ở pH ~1,5 - 2,0.',
          'Pepsin operates in gastric acid around pH 1.5–2.0, unlike amylase (~pH 7) or trypsin (~pH 8).'
        ]
      }
    ]
  },
  {
    id: 'photosynthesis-light',
    kind: 'photosynthesis',
    duration: 10000,
    title: [
      'Quang hợp ở lục lạp & thải khí O₂',
      'Photosynthesis in chloroplasts',
      '叶绿体光合作用与放氧',
      '葉緑体での光合成と酸素発生',
      '엽록체 광합성과 산소 방출',
      'Photosynthèse dans le chloroplaste'
    ],
    summary: [
      'Quan sát lục lạp cắt lớp: pha sáng trên màng thylakoid giải phóng O₂ và pha tối chu trình Calvin tạo glucose trong stroma.',
      'Examine cutaway chloroplast grana splitting H₂O into O₂ and stroma Calvin cycle assembling glucose.',
      '三维剖视叶绿体：类囊体基粒光反应放氧并输送 ATP/NADPH 至基质卡尔文循环合成葡萄糖。',
      '葉緑体断面でチラコイドの光化学反応による酸素発生とストロマでのカルビン回路糖合成を見ます。',
      '엽록체 단면에서 틸라코이드 명반응 산소 발생과 스트로마 캘빈 회로의 포도당 합성을 봅니다.',
      'Observez thylakoïdes (phase claire, O₂) et cycle de Calvin dans le stroma produisant le glucose.'
    ],
    explanation: [
      'Quá trình quang hợp diễn ra qua 2 pha: pha sáng xảy ra trên màng thylakoid sử dụng photon ánh sáng quang phân li nước (2H₂O → 4H⁺ + 4e⁻ + O₂↑) và tạo ATP, NADPH; pha tối (chu trình Calvin) diễn ra trong chất nền stroma dùng ATP và NADPH để cố định CO₂ tạo đường glucose C₆H₁₂O₆.',
      'Photosynthesis combines thylakoid light reactions (splitting H₂O into O₂ while generating ATP and NADPH) with the stroma Calvin cycle fixing CO₂ into glucose (6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O).',
      '光合作用分为类囊体膜上的光反应（水光解放 O₂ 并产生 ATP、NADPH）与基质中的卡尔文循环（利用 ATP、NADPH 固定 CO₂ 合成葡萄糖）。',
      '光合成はチラコイドでの明反応（H₂O 分解による O₂ 放出と ATP・NADPH 生成）とストロマでのカルビン回路から成ります。',
      '광합성은 틸라코이드 명반응(물 광분해로 O₂ 발생, ATP·NADPH 생성)과 스트로마 암반응(캘빈 회로 탄소 고정)으로 진행됩니다.',
      'La phase claire sur les thylakoïdes libère O₂ et produit ATP/NADPH pour fixer le CO₂ dans le stroma.'
    ],
    params: [
      { label: ['Cường độ ánh sáng', 'Light intensity', '光照强度', '光の強さ', '빛의 세기', 'Intensité lumineuse'], min: 10, max: 100, step: 5, value: 70, unit: '%', digits: 0 },
      { label: ['Nồng độ CO₂', 'CO₂ concentration', 'CO₂ 浓度', 'CO₂ 濃度', 'CO₂ 농도', 'Concentration CO₂'], min: 10, max: 100, step: 5, value: 60, unit: '%', digits: 0 },
      { label: ['Nhiệt độ lá', 'Leaf temperature', '叶片温度', '葉の温度', '잎 온도', 'Température foliaire'], min: 10, max: 48, step: 1, value: 28, unit: '°C', digits: 0 }
    ],
    metrics: [
      { label: ['Tốc độ thải O₂', 'O₂ release rate', 'O₂ 释放速率', 'O₂ 発生速度', 'O₂ 방출 속도', 'Libération O₂'], unit: '%', digits: 0, calc: (p, v) => { const tf = Math.exp(-Math.pow(((v[2] || 28) - 28) / 16, 2)); return Math.min(100, Math.min(v[0], v[1] * 1.1) * 0.96 * tf); } },
      { label: ['Tổng hợp ATP/NADPH', 'ATP/NADPH yield', 'ATP/NADPH 产量', 'ATP/NADPH 生成', 'ATP/NADPH 생성', 'Rendement ATP/NADPH'], unit: '%', digits: 0, calc: (p, v) => v[0] * 0.92 },
      { label: ['Tích lũy Glucose', 'Glucose synthesis', '葡萄糖合成量', 'グルコース合成', '포도당 합성량', 'Synthèse glucose'], unit: 'mg/h', digits: 1, calc: (p, v) => { const tf = Math.exp(-Math.pow(((v[2] || 28) - 28) / 16, 2)); return 0.42 * Math.min(v[0], v[1]) * tf; } }
    ],
    quiz: [
      {
        question: [
          'Khí oxy (O₂) giải phóng trong quá trình quang hợp có nguồn gốc trực tiếp từ chất tham gia nào?',
          'Which reactant molecule is the direct chemical source of O₂ released during photosynthesis?'
        ],
        options: [
          ['Khí CO₂ hấp thụ qua khí khổng', 'Atmospheric CO₂'],
          ['Nước (H₂O) qua phản ứng quang phân li trên màng thylakoid', 'Water (H₂O) via photolysis at thylakoids'],
          ['Phân tử đường glucose bị phân giải', 'Breakdown of glucose']
        ],
        answer: 1,
        explanation: [
          'Thực nghiệm dùng đồng vị đánh dấu O¹⁸ đã chứng minh toàn bộ O₂ thoát ra ở pha sáng đến từ sự quang phân li phân tử nước H₂O.',
          'Isotope tracing proved photosynthetic O₂ comes from splitting water molecules in light reactions.'
        ]
      },
      {
        question: [
          'Sản phẩm của pha sáng được chuyển sang chất nền stroma để cung cấp năng lượng cho chu trình Calvin là gì?',
          'Which energy-carrying light-reaction products drive the stroma Calvin cycle?'
        ],
        options: [
          ['ATP và NADPH', 'ATP and NADPH'],
          ['Acid lactic và Ethanol', 'Lactic acid and Ethanol'],
          ['CO₂ và tinh bột', 'CO₂ and Starch']
        ],
        answer: 0,
        explanation: [
          'Pha sáng cung cấp đồng hóa lực ATP và lực khử NADPH cho pha tối cố định CO₂ thành chất hữu cơ.',
          'ATP provides energy and NADPH provides reducing power for carbon fixation.'
        ]
      }
    ]
  },
  {
    id: 'cellular-respiration',
    kind: 'respiration',
    duration: 10000,
    title: [
      'Hô hấp tế bào & chuỗi chuyền electron',
      'Cellular respiration & ATP synthase',
      '细胞呼吸与 ATP 合成',
      '細胞呼吸と ATP 合成',
      '세포 호흡과 ATP 합성',
      'Respiration cellulaire et synthèse d’ATP'
    ],
    summary: [
      'Khám phá ti thể cắt lớp gồm chu trình Krebs, chuỗi chuyền electron qua màng mào và tua-bin xoay ATP synthase.',
      'Inspect a cutaway mitochondrion with Krebs cycle, cristae electron transport chain, and spinning ATP synthase.',
      '三维剖视有氧呼吸全貌：三羧酸循环、线粒体嵴电子传递链与旋转合成 ATP 的 ATP 合酶。',
      'ミトコンドリア内部のクエン酸回路・電子伝達系・ATP 合成酵素の回転運動を観察します。',
      '미토콘드리아 내부 TCA 회로, 전자전달계, 회전하는 ATP 합성효소를 입체 관찰합니다.',
      'Explorez cycle de Krebs, crêtes mitochondriales et turbine ATP synthase.'
    ],
    explanation: [
      'Hô hấp hiếu khí chuyển hóa năng lượng trong glucose C₆H₁₂O₆ qua 3 giai đoạn chính: đường phân (tế bào chất, tạo 2 ATP và pyruvate), chu trình Krebs (chất nền ti thể, sinh NADH/FADH₂ và CO₂) và chuỗi chuyền electron trên màng trong gấp nếp tạo động lực proton H⁺ quay tua-bin ATP synthase, thu được tổng cộng khoảng 30-32 ATP.',
      'Aerobic respiration harvests ~30–32 ATP per glucose across glycolysis (cytosol), the Krebs cycle (matrix releasing CO₂), and the inner-membrane electron transport chain powering proton-driven ATP synthase turbines when O₂ serves as final acceptor.',
      '有氧呼吸包括细胞质糖酵解、线粒体基质三羧酸循环以及内膜嵴上的电子传递链；H⁺ 浓度梯度驱动 ATP 合成酶旋转高效产生约 30-32 个 ATP。',
      '好気呼吸は解糖系・クエン酸回路・内膜上の電子伝達系から成り、プロトン勾配が ATP 合成酵素を回して約30〜32 ATP を生みます。',
      '산소 호흡은 해당과정, 미토콘드리아 기질의 TCA 회로, 내막 전자전달계를 거쳐 H⁺ 기울기로 ATP 합성효소를 돌려 약 30~32 ATP를 생산합니다.',
      'La respiration aérobie produit ~30–32 ATP grâce à la glycolyse, au cycle de Krebs et à la turbine ATP synthase.'
    ],
    params: [
      { label: ['Nguồn Glucose', 'Glucose supply', '葡萄糖供应', 'グルコース量', '포도당 공급', 'Apport glucose'], min: 10, max: 100, step: 5, value: 75, unit: '%', digits: 0 },
      { label: ['Nồng độ Oxy (O₂)', 'Oxygen level (O₂)', '氧气浓度 (O₂)', '酸素濃度 (O₂)', '산소 농도 (O₂)', 'Taux O₂'], min: 10, max: 100, step: 5, value: 80, unit: '%', digits: 0 },
      { label: ['Nhu cầu ATP tế bào', 'Cellular ATP demand', 'ATP 需求水平', 'ATP 需要度', '세포 ATP 수요', 'Demande ATP'], min: 20, max: 100, step: 5, value: 65, unit: '%', digits: 0 }
    ],
    metrics: [
      { label: ['Sản lượng ATP / Glucose', 'ATP per glucose', '每分子葡萄糖 ATP', 'ATP 収量', '포도당당 ATP', 'ATP / glucose'], unit: 'ATP', digits: 1, calc: (p, v) => 2 + (v[1] / 100) * 30 },
      { label: ['Tốc độ thải CO₂', 'CO₂ release rate', 'CO₂ 释放速率', 'CO₂ 排出速度', 'CO₂ 방출률', 'Rejet CO₂'], unit: '%', digits: 0, calc: (p, v) => Math.min(v[0], v[1]) * (0.6 + 0.4 * ((v[2] || 65) / 100)) },
      { label: ['Nhiệt năng giải phóng', 'Heat dissipation', '热量比例', '発熱割合', '열 방출', 'Chaleur dissipée'], unit: '%', digits: 0, calc: (p, v) => 35 + 0.3 * v[0] }
    ],
    quiz: [
      {
        question: [
          'Trong chuỗi chuyền electron hô hấp ở màng trong ti thể, chất nào đóng vai trò là chất nhận electron cuối cùng?',
          'In the mitochondrial electron transport chain, which molecule acts as the final electron acceptor?'
        ],
        options: [
          ['Khí Carbon dioxide (CO₂)', 'Carbon dioxide (CO₂)'],
          ['Phân tử Oxy (O₂) kết hợp H⁺ tạo thành H₂O', 'Molecular Oxygen (O₂), forming H₂O'],
          ['Phân tử Glucose', 'Glucose']
        ],
        answer: 1,
        explanation: [
          'O₂ nhận electron cuối chuỗi chuyền và kết hợp với H⁺ tạo nước H₂O; nếu thiếu O₂ chuỗi chuyền tắc nghẽn ngay.',
          'O₂ accepts low-energy electrons at Complex IV and binds H⁺ to form H₂O.'
        ]
      },
      {
        question: [
          'Giai đoạn nào trong hô hấp tế bào tạo ra nhiều phân tử ATP nhất cho tế bào?',
          'Which stage of aerobic cellular respiration yields the largest share of ATP?'
        ],
        options: [
          ['Chuỗi chuyền electron & hóa thẩm trên màng trong ti thể (~26-28 ATP)', 'Electron transport & chemiosmosis at cristae (~26–28 ATP)'],
          ['Đường phân ở tế bào chất (2 ATP)', 'Cytosolic glycolysis (2 ATP)'],
          ['Lên men lactic', 'Lactic acid fermentation']
        ],
        answer: 0,
        explanation: [
          'Chuỗi chuyền electron khai thác NADH và FADH₂ tạo động lực proton quay ATP synthase, sinh ~26-28 trên tổng 30-32 ATP.',
          'Oxidative phosphorylation produces ~26–28 of the ~30–32 ATP total.'
        ]
      }
    ]
  },
  {
    id: 'mitosis-division',
    kind: 'mitosis',
    duration: 10500,
    title: [
      'Chu kỳ tế bào & nguyên phân',
      'Mitosis & chromosome segregation',
      '细胞周期与有丝分裂',
      '細胞周期と体細胞分裂',
      '세포 주기와 체세포 분열',
      'Cycle cellulaire et mitose'
    ],
    summary: [
      'Theo dõi đầy đủ 4 kì phân chia (kì đầu - giữa - sau - cuối) với thoi phân bào, trung thể và phân chia tế bào chất.',
      'Track prophase, metaphase, anaphase, and telophase with full spindle microtubules, centrosomes, and cytokinesis.',
      '完整追踪前期、中期、后期与末期：中心体纺锤丝牵引姐妹染色单体均分并缢裂出两个 2n 子细胞。',
      '前期・中期・後期・終期における紡錘糸・中心体・細胞質分裂の一連の流れを3Dで確認します。',
      '전기·중기·후기·말기에 걸친 방추사 형성, 염색분체 분리, 세포질 분열 과정을 입체 관찰합니다.',
      'Suivez prophase, métaphase, anaphase et télophase avec fuseau et centrosomes complets.'
    ],
    explanation: [
      'Sau kì trung gian nhân đôi DNA và trung thể, nguyên phân gồm 4 kì nối tiếp: kì đầu (NST kép co xoắn, màng nhân tiêu biến, thoi vô sắc hình thành), kì giữa (xếp 1 hàng trên mặt phẳng xích đạo), kì sau (tách từng nhiễm sắc tử chị em tiến về hai cực), và kì cuối (tái lập hai nhân mới, tạo 2 tế bào con 2n giống hệt tế bào mẹ).',
      'After S-phase DNA replication, mitosis advances through prophase (condensation and spindle assembly), metaphase (equatorial alignment), anaphase (sister chromatid separation toward centrosomes), and telophase/cytokinesis into two genetically identical 2n cells.',
      '完成间期复制后，有丝分裂经前期凝缩、中期赤道板排列、后期姐妹染色单体分离、末期胞质分裂，产生两个与母细胞相同的 2n 子细胞。',
      '複製後に前期（凝縮・紡錘体形成）、中期（赤道面整列）、後期（両極分離）、終期（2つの 2n 娘細胞形成）と進みます。',
      '복제 후 전기·중기(적도 배열)·후기(염색분체 분리)·말기(세포질 분열)를 거쳐 모세포와 동일한 2n 딸세포 2개가 생깁니다.',
      'Prophase, métaphase, anaphase et télophase répartissent équitablement les chromatides sœurs en deux cellules 2n.'
    ],
    params: [
      { label: ['Tiến trình phân bào', 'Division phase', '分裂进程', '分裂進行度', '분열 진행도', 'Progression mitotique'], min: 0, max: 100, step: 2, value: 45, unit: '%', digits: 0 },
      { label: ['Bộ NST lưỡng bội 2n', 'Diploid count 2n', '二倍体染色体 2n', '二倍体数 2n', '이배체 수 2n', 'Nombre 2n'], min: 4, max: 12, step: 2, value: 6, unit: 'NST', digits: 0 },
      { label: ['Tốc độ hoạt hóa MPF', 'Cycle rate speed', '周期推进速度', '周期進行速度', '세포주기 속도', 'Vitesse du cycle'], min: 0.5, max: 2.0, step: 0.1, value: 1.0, unit: '1', digits: 1 }
    ],
    metrics: [
      { label: ['NST mỗi tế bào mới', 'Chromosomes / cell', '子细胞染色体数', '娘細胞染色体数', '딸세포 염색체 수', 'Chromosomes / cellule'], unit: 'NST', digits: 0, calc: (p, v) => v[1] },
      { label: ['Hàm lượng DNA tương đối', 'Relative DNA', '相对 DNA 量', '相対 DNA 量', '상대 DNA 양', 'ADN relatif'], unit: 'C', digits: 1, calc: (p, v) => (v[0] >= 80 ? 2.0 : 4.0) },
      { label: ['Số tế bào tạo thành', 'Resulting cells', '形成细胞数', '生成細胞数', '생성 세포 수', 'Cellules formées'], unit: '1', digits: 0, calc: (p, v) => (v[0] >= 85 ? 2 : 1) }
    ],
    quiz: [
      {
        question: [
          'Ở kì nào của nguyên phân các nhiễm sắc thể kép đóng xoắn cực đại và xếp thành một hàng trên mặt phẳng xích đạo?',
          'During which phase of mitosis do condensed sister chromatid pairs align in a single row along the equatorial plate?'
        ],
        options: [
          ['Kì đầu', 'Prophase'],
          ['Kì giữa', 'Metaphase'],
          ['Kì sau', 'Anaphase']
        ],
        answer: 1,
        explanation: [
          'Tại kì giữa, toàn bộ NST kép co xoắn cực đại nên dễ quan sát hình thái nhất và tập trung thẳng hàng ở xích đạo thoi phân bào.',
          'At metaphase chromosomes reach peak condensation and align along the metaphase plate.'
        ]
      },
      {
        question: [
          'Một tế bào sinh dưỡng có bộ NST 2n = 8 trải qua một lần nguyên phân tạo ra kết quả thế nào?',
          'A somatic cell with 2n = 8 chromosomes undergoes one mitotic division. What are the daughter cells?'
        ],
        options: [
          ['2 tế bào con, mỗi tế bào có 2n = 8 NST', '2 daughter cells, each with 2n = 8 chromosomes'],
          ['4 tế bào con, mỗi tế bào có n = 4 NST', '4 daughter cells, each with n = 4 chromosomes'],
          ['2 tế bào con, mỗi tế bào có 4n = 16 NST', '2 daughter cells, each with 4n = 16 chromosomes']
        ],
        answer: 0,
        explanation: [
          'Nguyên phân giữ nguyên bộ nhiễm sắc thể lưỡng bội 2n từ tế bào mẹ sang hai tế bào con.',
          'Mitosis preserves the exact 2n diploid count in both daughter cells.'
        ]
      }
    ]
  },
  {
    id: 'meiosis-gametes',
    kind: 'meiosis',
    duration: 11000,
    title: [
      'Giảm phân tạo giao tử & trao đổi chéo',
      'Meiosis, crossing-over & gametes',
      '减数分裂与交叉互换',
      '減数分裂と乗換え・配偶子形成',
      '감수 분열과 교차 및 생식세포',
      'Méiose, crossing-over et gamètes'
    ],
    summary: [
      'Quan sát cặp NST tương đồng bắt đôi trao đổi chéo kì đầu I và hai lần phân bào tạo 4 giao tử đơn bội (n) khác biệt di truyền.',
      'Inspect homologous tetrad crossing-over in prophase I and two divisions yielding four diverse haploid (n) gametes.',
      '观察减数第一次分裂前期同源染色体交叉互换片段与基因重组，及最终形成的 4 个遗传各异的单倍体配子。',
      '相同染色体の乗換えと減数 I・II を経て遺伝的に異なる4個の半数体配偶子 n が生じる過程を見ます。',
      '상동염색체 교차와 감수 1·2분열을 거쳐 유전적으로 다양한 4개의 생식세포(n) 형성을 확인합니다.',
      'Observez tétrade, chiasmas de crossing-over et quatre gamètes haploïdes n génétiquement distincts.'
    ],
    explanation: [
      'Giảm phân xảy ra ở tế bào sinh dục chín gồm 1 lần nhân đôi DNA nhưng 2 lần phân bào liên tiếp (Giảm phân I và Giảm phân II). Tại kì đầu I, các NST tương đồng bắt cặp và trao đổi chéo từng đoạn chromatid tạo tổ hợp alen mới; kết thúc cho 4 giao tử đơn bội (n) mang tổ hợp gene đa dạng.',
      'Meiosis couples a single S phase with two nuclear divisions. Homologous synapsis and crossing-over in prophase I exchange chromatid segments, while independent assortment yields four genetically unique haploid (n) gametes.',
      '减数分裂经历一次复制和两次分裂。前期 I 同源染色体联会交叉互换以及后期自由组合，最终形成 4 个遗传多样化的单倍体（n）配子。',
      '減数分裂は前期 I での乗換えと独立分配によって組換え染色体を持つ4つの半数体配偶子（n）をつくります。',
      '감수 분열은 감수 1분열 전기에 교차가 일어나고 두 번의 분열로 재조합된 n 생식세포 4개를 만듭니다.',
      'Le crossing-over en prophase I et le brassage interchromosomique créent quatre gamètes haploïdes n variés.'
    ],
    params: [
      { label: ['Tần suất trao đổi chéo', 'Crossing-over rate', '交叉互换频率', '乗換え頻度', '교차 빈도', 'Taux crossing-over'], min: 0, max: 100, step: 5, value: 60, unit: '%', digits: 0 },
      { label: ['Cặp NST tương đồng n', 'Haploid pairs n', '同源染色体对数 n', '半数体数 n', '상동염색체 쌍 n', 'Paires n'], min: 2, max: 8, step: 1, value: 3, unit: 'cặp', digits: 0 },
      { label: ['Tác động biến dị tái tổ hợp', 'Assortment diversity', '重组变异程度', '多様性指数', '유전적 다양성', 'Brassage génétique'], min: 1, max: 3, step: 1, value: 2, unit: 'mức', digits: 0 }
    ],
    metrics: [
      { label: ['Số giao tử tạo thành', 'Gametes produced', '产生配子数', '生成配偶子数', '생성 생식세포 수', 'Gamètes produits'], unit: '1', digits: 0, calc: () => 4 },
      { label: ['NST mỗi giao tử', 'Chromosomes / gamete', '单配子染色体数', '配偶子染色体数', '생식세포 염색체 수', 'Chromosomes / gamète'], unit: 'NST', digits: 0, calc: (p, v) => v[1] },
      { label: ['Tổ hợp giao tử (2ⁿ)', 'Assortment combos', '自由组合种类', '独立組合せ数', '조합 가짓수', 'Combinaisons (2ⁿ)'], unit: '1', digits: 0, calc: (p, v) => Math.pow(2, v[1]) }
    ],
    quiz: [
      {
        question: [
          'Sự trao đổi chéo giữa các chromatid khác nguồn gốc trong cặp NST kép tương đồng diễn ra ở kì nào của giảm phân?',
          'In which stage of meiosis does crossing-over occur between non-sister homologous chromatids?'
        ],
        options: [
          ['Kì đầu I (Giảm phân I)', 'Prophase I'],
          ['Kì giữa II (Giảm phân II)', 'Metaphase II'],
          ['Kì cuối II', 'Telophase II']
        ],
        answer: 0,
        explanation: [
          'Ở kì đầu I, các NST kép tương đồng tiếp hợp cặp đôi và có thể trao đổi đoạn chromatid cho nhau tại điểm bắt chéo.',
          'Homologous synapsis and chiasma exchange happen strictly in Prophase I.'
        ]
      },
      {
        question: [
          'Từ 1 tế bào sinh tinh có 2n = 6 (tức n = 3 cặp NST khác nhau), số loại giao tử tối đa có thể tạo ra chỉ do phân li độc lập (chưa tính trao đổi chéo) là bao nhiêu?',
          'With n = 3 heterozygous chromosome pairs (2n = 6), how many unique gamete combinations arise from independent assortment alone?'
        ],
        options: [
          ['6 loại', '6 types'],
          ['8 loại (2³)', '8 types (2³)'],
          ['3 loại', '3 types']
        ],
        answer: 1,
        explanation: [
          'Theo quy luật phân li độc lập 2ⁿ, với n = 3 cặp NST ta thu được 2³ = 8 loại giao tử.',
          'Independent assortment yields 2ⁿ = 2³ = 8 distinct chromosome combinations.'
        ]
      }
    ]
  },
  {
    id: 'dna-structure-replication',
    kind: 'dna-replication',
    duration: 11000,
    title: [
      'Cấu trúc xoắn kép DNA & tái bản bán bảo toàn',
      'DNA double helix & replication',
      'DNA 双螺旋与半保留复制',
      'DNA 二重らせんと半保存的複製',
      'DNA 이중나선과 반보존적 복제',
      'Double hélice d’ADN et réplication'
    ],
    summary: [
      'Quan sát xoắn kép DNA nguyên tắc bổ sung A=T, G≡C, chạc chữ Y, mạch dẫn liên tục và mạch chậm Okazaki.',
      'Explore antiparallel A=T / G≡C rungs, helicase fork, continuous leading polymerase, and Okazaki lagging synthesis.',
      '观察 DNA 双螺旋 A=T 与 G≡C 互补氢键、解旋酶复制叉、前导链连续合成以及冈崎片段后随链。',
      'A=T・G≡C 水素結合、ヘリカーゼフォーク、リーディング鎖とラギング鎖（岡崎フラグメント）を観察します。',
      'A=T·G≡C 수소결합, 헬리케이스 복제 분기점, 선도 가닥과 오카자키 절편 지연 가닥을 살펴봅니다.',
      'Observez hélicase, paires A=T / G≡C, brin précoce continu et fragments d’Okazaki.'
    ],
    explanation: [
      'Phân tử DNA gồm 2 mạch polynucleotide xoắn ngược chiều 3\'→5\' và 5\'→3\' nối nhau bằng liên kết hydro bổ sung (A=T có 2 liên kết, G≡C có 3 liên kết). Khi tái bản tại chạc ba chữ Y, enzyme Helicase tháo xoắn tách hai mạch, DNA polymerase chỉ lắp nucleotide mới theo chiều 5\'→3\' nên một mạch tổng hợp liên tục (mạch dẫn) còn mạch kia tổng hợp gián đoạn thành các đoạn Okazaki, tạo 2 DNA con theo nguyên tắc bán bảo toàn.',
      'Antiparallel DNA strands pair via A=T (2 H-bonds) and G≡C (3 H-bonds). At the replication fork, helicase unzips strands while 5\'→3\' DNA polymerase synthesizes one continuous leading strand and discontinuous Okazaki fragments semiconservatively.',
      'DNA 双链反向平行并通过 A=T（两氢键）和 G≡C（三氢键）配对。复制叉上 DNA 聚合酶仅沿 5\'→3\' 延伸，形成连续的前导链与冈崎片段构成的半保留子代 DNA。',
      'DNAポリメラーゼは5\'→3\'方向にのみ合成するため、リーディング鎖は連続、ラギング鎖は岡崎フラグメントで半保存的複製を行います。',
      'DNA 중합효소는 5\'→3\' 방향으로만 합성하므로 선도 가닥은 연속, 지연 가닥은 오카자키 절편으로 반보존적 복제를 합니다.',
      'L’ADN polymérase allonge uniquement en 5\'→3\', produisant un brin continu et des fragments d’Okazaki semi-conservatifs.'
    ],
    params: [
      { label: ['Tốc độ tháo xoắn Helicase', 'Helicase rate', '解旋酶速率', 'ヘリカーゼ速度', '헬리케이스 속도', 'Vitesse hélicase'], min: 0.4, max: 2.0, step: 0.1, value: 1.0, unit: '1', digits: 1 },
      { label: ['Tỷ lệ cặp G-C (%)', 'G-C pair content (%)', 'G-C 碱基对比例', 'G-C 含量 (%)', 'G-C 비율', 'Taux G-C'], min: 20, max: 80, step: 5, value: 50, unit: '%', digits: 0 },
      { label: ['Nồng độ Nucleotide tự do', 'Free dNTP pool', '游离核苷酸供给', '遊離 dNTP 濃度', '유리 뉴클레오타이드', 'Réserve dNTP'], min: 30, max: 100, step: 5, value: 80, unit: '%', digits: 0 }
    ],
    metrics: [
      { label: ['Tỷ lệ cặp A-T', 'A-T pair share', 'A-T 碱基对比例', 'A-T 含量', 'A-T 비율', 'Part A-T'], unit: '%', digits: 0, calc: (p, v) => 100 - v[1] },
      { label: ['Liên kết Hydro / 100 cặp', 'H-bonds / 100 bp', '每100bp氢键数', '100bpあたり水素結合', '100bp당 수소결합', 'Liaisons H / 100 pb'], unit: '1', digits: 0, calc: (p, v) => 2 * (100 - v[1]) + 3 * v[1] },
      { label: ['Số DNA con giống nhau', 'Daughter helices', '生成子代 DNA 数', '生成 DNA 数', '딸 DNA 분자 수', 'Hélices filles'], unit: '1', digits: 0, calc: () => 2 }
    ],
    quiz: [
      {
        question: [
          'Trong phân tử DNA, cặp nucleotide bổ sung nào liên kết với nhau bằng 3 liên kết hydro nên làm tăng độ bền nhiệt của DNA?',
          'Which complementary DNA base pair is joined by three hydrogen bonds and increases thermal stability?'
        ],
        options: [
          ['Adenine (A) và Thymine (T)', 'Adenine (A) and Thymine (T)'],
          ['Guanine (G) và Cytosine (C)', 'Guanine (G) and Cytosine (C)'],
          ['Adenine (A) và Uracil (U)', 'Adenine (A) and Uracil (U)']
        ],
        answer: 1,
        explanation: [
          'Cặp G≡C có 3 liên kết hydro bền hơn cặp A=T (2 liên kết), do đó vùng DNA giàu G-C có nhiệt độ nóng chảy cao hơn.',
          'G≡C pairs form three hydrogen bonds versus two for A=T.'
        ]
      },
      {
        question: [
          'Vì sao trên chạc ba tái bản chữ Y có một mạch mới được tổng hợp gián đoạn thành từng đoạn ngắn Okazaki?',
          'Why is one daughter DNA strand synthesized discontinuously in Okazaki fragments at the replication fork?'
        ],
        options: [
          ['Enzyme DNA polymerase chỉ có thể gắn thêm nucleotide mới theo chiều 5\' → 3\'', 'DNA polymerase can only extend strands in the 5\' → 3\' direction'],
          ['Enzyme Helicase chỉ cắt mạch theo từng đoạn', 'Helicase unzips DNA in chunks'],
          ['Không đủ nucleotide A và T', 'Insufficient A and T bases']
        ],
        answer: 0,
        explanation: [
          'Hai mạch khuôn ngược chiều nhau trong khi DNA polymerase chỉ tổng hợp theo 5\'→3\', nên mạch khuôn 5\'→3\' buộc phải tổng hợp gián đoạn ngược hướng mở chạc.',
          'Because DNA templates are antiparallel and DNA polymerase works solely 5\'→3\', the lagging strand must loop back as Okazaki fragments.'
        ]
      }
    ]
  },
  {
    id: 'transcription-rna',
    kind: 'transcription',
    duration: 10000,
    title: [
      'Phiên mã tổng hợp phân tử mRNA',
      'Transcription: DNA to mRNA',
      '转录合成 mRNA',
      '転写：DNA から mRNA へ',
      '전사: DNA에서 mRNA 합성',
      'Transcription de l’ADN en ARNm'
    ],
    summary: [
      'Quan sát bóng tháo xoắn cục bộ DNA, RNA polymerase lắp ráp ribonucleotide theo A→U, T→A, G↔C tạo sợi đơn mRNA.',
      'Observe a DNA transcription bubble as RNA polymerase pairs A→U, T→A, G↔C into a single mRNA transcript.',
      '观察 RNA 聚合酶形成局部转录泡，按 A→U、T→A、G↔C 互补规则合成单链 mRNA。',
      '転写バブル内で RNA ポリメラーゼが A→U・T→A・G↔C の対合で mRNA を合成する様子を見ます。',
      '전사 거품 안에서 RNA 중합효소가 A→U, T→A, G↔C 규칙으로 mRNA를 합성하는 과정을 봅니다.',
      'Observez la bulle de transcription où l’ARN polymérase assemble l’ARNm selon A→U, T→A, G↔C.'
    ],
    explanation: [
      'Phiên mã là quá trình truyền thông tin di truyền từ DNA mạch khuôn 3\'→5\' sang phân tử RNA mạch đơn. Enzyme RNA polymerase bám vùng khởi động, tháo xoắn cục bộ một đoạn DNA và liên kết các ribonucleotide tự do (A, U, G, C) theo nguyên tắc bổ sung để tổng hợp mạch mRNA theo chiều 5\'→3\'.',
      'Transcription copies one template gene from DNA into single-stranded mRNA. RNA polymerase unwinds a local transcription bubble and pairs incoming ribonucleotides (A, U, G, C) complementary to the 3\'→5\' DNA template.',
      '转录时 RNA 聚合酶解开局部 DNA 双螺旋，以 3\'→5\' 链为模板按碱基互补规则连接核糖核苷酸形成 5\'→3\' 单链 mRNA。',
      '転写では RNA ポリメラーゼが 3\'→5\' 鋳型鎖に沿って U を含む一本鎖 mRNA を 5\'→3\' 方向へ伸ばします。',
      '전사 과정에서 RNA 중합효소는 3\'→5\' DNA 주형에 A→U, T→A, G↔C로 리보뉴클레오타이드를 결합시킵니다.',
      'L’ARN polymérase lit le brin matrice 3\'→5\' et polymérise l’ARNm 5\'→3\' en remplaçant T par U.'
    ],
    params: [
      { label: ['Hoạt tính RNA Polymerase', 'RNA Pol activity', 'RNA 聚合酶活性', 'RNA ポリメラーゼ活性', 'RNA 중합효소 활성', 'Activité ARN Pol'], min: 0.4, max: 2.0, step: 0.1, value: 1.0, unit: '1', digits: 1 },
      { label: ['Độ dài đoạn gene (nu)', 'Gene length (nt)', '基因长度', '遺伝子長 (nt)', '유전자 길이 (nt)', 'Longueur gène (nt)'], min: 60, max: 300, step: 30, value: 150, unit: 'nu', digits: 0 },
      { label: ['Tỷ lệ đoạn Exon mã hóa', 'Coding Exon fraction', '外显子比例', 'エキソン比率', '엑손 비율', 'Fraction d’exons'], min: 40, max: 100, step: 5, value: 75, unit: '%', digits: 0 }
    ],
    metrics: [
      { label: ['Chiều dài mRNA trưởng thành', 'Mature mRNA length', '成熟 mRNA 长度', '成熟 mRNA 長', '성숙 mRNA 길이', 'Longueur ARNm'], unit: 'nu', digits: 0, calc: (p, v) => Math.round(v[1] * ((v[2] || 75) / 100)) },
      { label: ['Số codon mã hóa', 'Coding codons', '密码子数', 'コドン数', '코돈 수', 'Nombre codons'], unit: 'codon', digits: 0, calc: (p, v) => Math.floor(Math.round(v[1] * ((v[2] || 75) / 100)) / 3) },
      { label: ['Tốc độ tổng hợp', 'Synthesis speed', '合成速率', '合成速度', '합성 속도', 'Vitesse synthèse'], unit: 'nu/s', digits: 1, calc: (p, v) => 45 * v[0] }
    ],
    quiz: [
      {
        question: [
          'Nếu mạch khuôn DNA mang trình tự 3\' - TAC GGA CAT - 5\', mạch mRNA được phiên mã sẽ có trình tự nào?',
          'If a DNA template strand reads 3\' - TAC GGA CAT - 5\', what is the transcribed mRNA sequence?'
        ],
        options: [
          ['5\' - AUG CCU GUA - 3\'', '5\' - AUG CCU GUA - 3\''],
          ['5\' - ATG CCT GTA - 3\'', '5\' - ATG CCT GTA - 3\''],
          ['3\' - AUG CCU GUA - 5\'', '3\' - AUG CCU GUA - 5\'']
        ],
        answer: 0,
        explanation: [
          'Bắt cặp bổ sung từ DNA 3\'→5\' theo A→U, T→A, G→C, C→G tạo mRNA chiều 5\'→3\' là 5\' - AUG CCU GUA - 3\'.',
          'Complementary base pairing replaces Thymine with Uracil in a 5\'→3\' mRNA transcript.'
        ]
      },
      {
        question: [
          'Ở sinh vật nhân thực, trước khi ra tế bào chất dịch mã, tiền mRNA trải qua quá trình chế biến nào?',
          'In eukaryotic cells, how is pre-mRNA processed before nuclear export?'
        ],
        options: [
          ['Cắt bỏ các đoạn Intron không mã hóa và nối các đoạn Exon lại', 'Introns are spliced out and coding exons joined together'],
          ['Nhân đôi thành DNA mạch kép', 'Converted back into double-stranded DNA'],
          ['Gắn trực tiếp amino acid tại nhân', 'Attached directly to amino acids in the nucleus']
        ],
        answer: 0,
        explanation: [
          'Phân tử tiền mRNA nhân thực cắt intron và nối exon để tạo mRNA trưởng thành hoàn chỉnh.',
          'Eukaryotic RNA splicing removes non-coding introns and ligates exons into mature mRNA.'
        ]
      }
    ]
  },
  {
    id: 'translation-ribosome',
    kind: 'translation',
    duration: 10500,
    title: [
      'Dịch mã tổng hợp chuỗi Polypeptide',
      'Translation at the ribosome',
      '核糖体翻译合成多肽链',
      'リボソームでの翻訳とポリペプチド合成',
      '리보솜에서의 번역과 폴리펩타이드 합성',
      'Traduction ribosomique en polypeptide'
    ],
    summary: [
      'Theo dõi Ribosome 2 tiểu phần kẹp mRNA mang các codon, phân tử tRNA khớp đối mã giao amino acid tạo chuỗi xoắn polypeptide.',
      'Track large/small ribosome subunits scanning mRNA codons as tRNAs deliver amino acids to fold a polypeptide.',
      '观察核糖体大小亚基沿 mRNA 读取密码子、tRNA 反密码子精准配对递送氨基酸形成多肽链。',
      '大小リボソームサブユニットと tRNA が mRNA 上のコドンを読み、ポリペプチド鎖を伸長させます。',
      '리보솜 대·소단위체와 tRNA가 mRNA 코돈을 읽어 아미노산 사슬을 연결하는 과정을 봅니다.',
      'Suivez ribosome 60S/40S, ARNt avec anticodons et repliement de la chaîne polypeptidique.'
    ],
    explanation: [
      'Dịch mã chuyển mã di truyền trên mRNA thành trình tự amino acid của chuỗi polypeptide. Khi tiểu phần nhỏ và lớn của ribosome lắp ráp ở mã mở đầu AUG, các tRNA mang bộ ba đối mã (anticodon) khớp bổ sung vào từng codon trên mRNA theo chiều 5\'→3\', tạo liên kết peptide kéo dài chuỗi cho tới mã kết thúc (UAA, UAG, UGA). Nhiều ribosome cùng trượt trên một mRNA gọi là polysome giúp tăng hiệu suất tổng hợp protein.',
      'Translation decodes mRNA codons (starting at AUG) using complementary tRNA anticodons inside the ribosome A/P/E sites, forging peptide bonds until a stop codon releases the folding polypeptide. Polysomes allow simultaneous protein production.',
      '翻译在核糖体上进行，tRNA 通过反密码子与 mRNA 密码子配对并递送对应氨基酸，肽键不断延伸至终止密码子；多聚核糖体可大幅提升翻译效率。',
      '翻訳では AUG 開始コドンから tRNA のアンチコドンがコドンと結合し、ポリソームによって効率よくポリペプチドが合成されます。',
      '번역은 AUG에서 시작해 tRNA의 안티코돈이 코돈과 맞물려 펩타이드 결합을 만들며 폴리솜은 합성 효율을 높입니다.',
      'Le ribosome assemble les acides aminés apportés par les ARNt depuis AUG jusqu’au codon stop.'
    ],
    params: [
      { label: ['Tốc độ trượt Ribosome', 'Ribosome scan rate', '核糖体速率', 'リボソーム速度', '리보솜 속도', 'Vitesse ribosome'], min: 0.4, max: 2.0, step: 0.1, value: 1.0, unit: '1', digits: 1 },
      { label: ['Nguồn tRNA - Amino acid', 'tRNA / amino pool', 'tRNA 与氨基酸供应', 'tRNA 供給量', 'tRNA·아미노산 풀', 'Réserve ARNt'], min: 30, max: 100, step: 5, value: 85, unit: '%', digits: 0 },
      { label: ['Số Ribosome (Polysome)', 'Polysome ribosomes', '多聚核糖体数', 'ポリソーム数', '폴리솜 리보솜 수', 'Nombre ribosomes'], min: 1, max: 4, step: 1, value: 2, unit: '1', digits: 0 }
    ],
    metrics: [
      { label: ['Số acid amin đã nối', 'Amino acids linked', '已连接氨基酸', '連結アミノ酸', '연결된 아미노산', 'Acides aminés liés'], unit: 'aa', digits: 0, calc: (p, v) => Math.round((0.15 + 0.85 * (Number.isFinite(p) ? p : 0.5)) * 18 * (v[1] / 100)) },
      { label: ['Tốc độ tổng hợp chuỗi', 'Polypeptide throughput', '多肽总合成速率', '総合成速度', '총 합성 속도', 'Débit protéique'], unit: 'aa/s', digits: 1, calc: (p, v) => 12 * v[0] * (v[1] / 100) * (v[2] || 2) },
      { label: ['Liên kết peptide', 'Peptide bonds', '肽键数', 'ペプチド結合数', '펩타이드 결합 수', 'Liaisons peptidiques'], unit: '1', digits: 0, calc: (p, v) => Math.max(0, Math.round((0.15 + 0.85 * (Number.isFinite(p) ? p : 0.5)) * 18 * (v[1] / 100)) - 1) }
    ],
    quiz: [
      {
        question: [
          'Mã mở đầu trên mRNA là 5\'-AUG-3\' quy định amino acid mở đầu (Methionine ở nhân thực), vậy bộ ba đối mã (anticodon) trên tRNA tương ứng là gì?',
          'For start codon 5\'-AUG-3\' on mRNA, what is the complementary tRNA anticodon sequence?'
        ],
        options: [
          ['3\'-UAC-5\'', '3\'-UAC-5\''],
          ['5\'-TAC-3\'', '5\'-TAC-3\''],
          ['3\'-ATG-5\'', '3\'-ATG-5\'']
        ],
        answer: 0,
        explanation: [
          'RNA dùng U thay vì T và bắt cặp ngược chiều với codon 5\'-AUG-3\' thành anticodon 3\'-UAC-5\'.',
          'RNA pairing replaces Thymine with Uracil, yielding antiparallel anticodon 3\'-UAC-5\'.'
        ]
      },
      {
        question: [
          'Ý nghĩa sinh học của hiện tượng nhiều ribosome cùng trượt trên một phân tử mRNA (Polysome) là gì?',
          'What is the biological advantage of multiple ribosomes translating one mRNA simultaneously (polysome)?'
        ],
        options: [
          ['Tạo ra nhiều loại protein khác nhau hoàn toàn', 'Synthesizes completely unrelated protein species'],
          ['Tăng hiệu suất tổng hợp nhanh nhiều chuỗi polypeptide cùng loại trong thời gian ngắn', 'Rapidly amplifies production of many identical polypeptide copies'],
          ['Phá hủy nhanh phân tử mRNA', 'Destroys mRNA immediately']
        ],
        answer: 1,
        explanation: [
          'Cả nhóm ribosome cùng đọc chung bản mã mRNA giúp tạo hàng loạt chuỗi polypeptide giống hệt nhau đáp ứng kịp nhu cầu tế bào.',
          'Polysomes amplify synthesis yield of the encoded protein without duplicating transcription.'
        ]
      }
    ]
  },
  {
    id: 'operon-lac',
    kind: 'operon-lac',
    duration: 10000,
    title: [
      'Điều hòa biểu hiện gene — Operon Lac',
      'Gene regulation: the Lac operon',
      '基因表达调控：乳糖操纵子',
      '遺伝子発現調節：ラクトースオペロン',
      '유전자 발현 조절: 젖당 오페론',
      'Régulation génique : l’opéron Lac'
    ],
    summary: [
      'Khảo sát mô hình E. coli với gene điều hòa lacI, vùng P-O, cụm gene Z-Y-A, chất cảm ứng Lactose và mức Glucose.',
      'Test E. coli Lac operon regulation across lacI repressor, operator O, structural Z-Y-A genes, Lactose, and Glucose.',
      '在大肠杆菌乳糖操纵子模型中调节乳糖、葡萄糖与阻遏蛋白水平，观察操纵基因 O 开关状态。',
      '大腸菌のラクトースオペロンで乳糖・ブドウ糖・リプレッサーによる Z-Y-A 転写制御を確認します。',
      '대장균 젖당 오페론에서 젖당, 포도당 및 억제 단백질 농도에 따른 Z-Y-A 전사 조절을 확인합니다.',
      'Étudiez l’opéron Lac d’E. coli selon lactose, glucose et protéine répressive.'
    ],
    explanation: [
      'Trong Operon Lac của vi khuẩn E. coli: gene điều hòa (lacI) luôn tổng hợp protein ức chế. Khi không có lactose, protein ức chế gắn chặt vào vùng vận hành (O) cản trở RNA polymerase phiên mã cụm gene cấu trúc lacZ, lacY, lacA. Khi có lactose (chất cảm ứng allolactose) và môi trường cạn glucose, protein ức chế tách ra để bật phiên mã tạo đồng loạt các enzyme phân giải lactose.',
      'In E. coli, the lacI repressor locks onto operator O to block RNA polymerase whenever lactose is absent. Lactose acts as an inducer (allolactose) that detaches the repressor, while low glucose further boosts lacZ-Y-A transcription of lactose-digesting enzymes.',
      '无乳糖时阻遏蛋白占据操纵区 O 阻止转录；当乳糖存在且葡萄糖较低时，乳糖诱导阻遏蛋白变构脱落，高效转录表达乳糖代谢酶。',
      'ラクトースがない時はリプレッサーが O 領域を塞ぎますが、ラクトース存在下では結合が外れ Z・Y・A 遺伝子が転写されます。',
      '젖당이 없으면 억제 단백질이 작동부위 O를 막지만, 젖당이 있고 포도당이 적을 때 전사가 활발해져 분해 효소가 만들어집니다.',
      'En présence de lactose et faible glucose, le répresseur se détache de l’opérateur O et active lacZ, lacY et lacA.'
    ],
    params: [
      { label: ['Nồng độ Lactose', 'Lactose level', '乳糖浓度', 'ラクトース濃度', '젖당 농도', 'Taux de lactose'], min: 0, max: 100, step: 5, value: 65, unit: '%', digits: 0 },
      { label: ['Lượng protein ức chế', 'Repressor level', '阻遏蛋白水平', 'リプレッサー量', '억제 단백질 양', 'Niveau répresseur'], min: 20, max: 100, step: 5, value: 70, unit: '%', digits: 0 },
      { label: ['Nồng độ Glucose ưu tiên', 'Glucose level', '葡萄糖浓度', 'グルコース濃度', '포도당 농도', 'Niveau glucose'], min: 0, max: 100, step: 5, value: 15, unit: '%', digits: 0 }
    ],
    metrics: [
      { label: ['Độ mở vùng vận hành O', 'Operator O openness', '操纵区 O 开放度', 'オペレーター開放率', '작동부위 O 개방률', 'Ouverture O'], unit: '%', digits: 0, calc: (p, v) => Math.max(0, Math.min(100, v[0] * 1.15 - v[1] * 0.15)) },
      { label: ['Mức phiên mã Z-Y-A', 'lacZ/Y/A transcription', 'Z-Y-A 转录水平', 'Z-Y-A 転写レベル', 'Z-Y-A 전사 수준', 'Transcription Z-Y-A'], unit: '%', digits: 0, calc: (p, v) => { const open = Math.max(0, Math.min(100, v[0] * 1.15 - v[1] * 0.15)); const capBoost = 1 - 0.55 * ((v[2] || 15) / 100); return Math.max(2, Math.min(100, open * capBoost)); } },
      { label: ['Enzyme phân giải tạo ra', 'Lactase enzyme rate', '乳糖分解酶活性', '分解酵素生成量', '젖당 분해 효소', 'Enzyme lactase'], unit: '%', digits: 0, calc: (p, v) => { const open = Math.max(0, Math.min(100, v[0] * 1.15 - v[1] * 0.15)); const capBoost = 1 - 0.55 * ((v[2] || 15) / 100); return Math.max(2, Math.min(100, open * capBoost * 0.92)); } }
    ],
    quiz: [
      {
        question: [
          'Trong cơ chế điều hòa Operon Lac, thành phần nào trực tiếp bám vào vùng vận hành (O) để ngăn cản phiên mã khi không có lactose?',
          'Which molecule binds directly to operator O to block transcription when lactose is absent?'
        ],
        options: [
          ['Protein ức chế (do gene điều hòa lacI tổng hợp)', 'Repressor protein encoded by lacI'],
          ['Enzyme β-galactosidase', 'β-galactosidase enzyme'],
          ['Phân tử đường Lactose', 'Lactose molecules']
        ],
        answer: 0,
        explanation: [
          'Protein ức chế nhận diện và gắn vào trình tự đặc hiệu của vùng O, ngăn cản enzyme RNA polymerase di chuyển trượt qua cụm gene cấu trúc.',
          'The lacI repressor physically blocks RNA polymerase movement across the promoter/operator site.'
        ]
      },
      {
        question: [
          'Vì sao khi môi trường có cả dồi dào Glucose và Lactose, E. coli ưu tiên dùng Glucose trước khi tăng tốc phiên mã Operon Lac?',
          'Why does E. coli prefer glucose first even when lactose is also abundant?'
        ],
        options: [
          ['Tiết kiệm năng lượng vì Glucose dùng trực tiếp cho đường phân, không cần tốn công tổng hợp enzyme phân giải Lactose', 'Saves energy because glucose enters glycolysis directly without synthesizing new lactase enzymes'],
          ['Vì Glucose phá hủy phân tử DNA', 'Because glucose destroys DNA'],
          ['Vì Lactose không đi qua được màng tế bào', 'Because lactose cannot enter any cell']
        ],
        answer: 0,
        explanation: [
          'Vi khuẩn điều hòa chuyển hóa rất tiết kiệm năng lượng: chỉ bật mạnh phiên mã Operon Lac khi có lactose và glucose đã cạn.',
          'Bacteria conserve ATP by using glucose immediately via constitutive glycolysis before expressing lac enzymes.'
        ]
      }
    ]
  },
  {
    id: 'cardiac-circulation',
    kind: 'circulation',
    duration: 10000,
    title: [
      'Hoạt động tim mạch & hai vòng tuần hoàn',
      'Heart cycle & double circulation',
      '心脏搏动与双循环系统',
      '心臓の拍動と二重循環',
      '심장 박동과 이중 혈액 순환',
      'Cycle cardiaque et double circulation'
    ],
    summary: [
      'Quan sát trái tim 4 ngăn, hệ mao mạch phổi - cơ thể, tế bào máu đỏ/xanh và đồ thị điện tâm đồ ECG.',
      'Examine the 4-chamber heart, pulmonary/systemic capillary beds, RBC flow, and live ECG waveform.',
      '观察四腔心脏、肺毛细血管与体毛细血管交换过程，并监测模拟心电图 ECG 波形变化。',
      '4部屋の心臓・肺と全身の毛細血管網・赤血球循環および心電図波形を観察します。',
      '4심방·심실 심장, 폐·체 모세혈관 및 심전도 ECG 파형 변화를 실시간 관찰합니다.',
      'Explorez cœur à 4 cavités, lits capillaires pulmonaires/systémiques et tracé ECG.'
    ],
    explanation: [
      'Tim người gồm 4 ngăn (2 tâm nhĩ, 2 tâm thất) hoạt động theo chu kỳ: tâm nhĩ co (0,1s) → tâm thất co (0,3s) → giãn chung (0,4s ở nhịp 75 bpm). Vòng tuần hoàn nhỏ đưa máu đỏ thẫm nghèo O₂ từ tâm thất phải lên phổi nhận O₂; vòng tuần hoàn lớn đưa máu đỏ tươi giàu O₂ từ tâm thất trái theo động mạch chủ đi nuôi tế bào khắp cơ thể.',
      'The four-chamber human heart pumps blood through two circuits: the right ventricle sends O₂-poor blood to pulmonary alveolar capillaries, while the left ventricle propels O₂-rich blood through the aorta to systemic body tissues.',
      '人体四腔心脏按房缩、室缩、全心舒张节律搏动，分别驱动肺循环完成氧合与体循环向全身组织供血。',
      '4部屋の心臓がリズミカルに収縮し、右心室が肺循環、左心室が体循環を駆動して全身へ酸素を届けます。',
      '4개의 방으로 된 심장이 폐순환(우심실→폐)과 체순환(좌심실→온몸)을 동시에 구동합니다.',
      'Le cœur à 4 cavités propulse le sang veineux aux poumons et le sang oxygéné à l’ensemble des tissus.'
    ],
    params: [
      { label: ['Nhịp tim (bpm)', 'Heart rate (bpm)', '心率 (bpm)', '心拍数 (bpm)', '심박수 (bpm)', 'Fréquence cardiaque'], min: 50, max: 160, step: 5, value: 75, unit: 'bpm', digits: 0 },
      { label: ['Sức cản mạch ngoại biên', 'Vascular resistance', '外周血管阻力', '末梢血管抵抗', '말초 혈관 저항', 'Résistance vasculaire'], min: 0.6, max: 1.8, step: 0.05, value: 1.0, unit: '1', digits: 2 },
      { label: ['Thể tích tâm thu', 'Stroke volume', '每搏输出量', '1回拍出量', '1회 박출량', 'Volume d’éjection'], min: 50, max: 100, step: 2, value: 72, unit: 'mL', digits: 0 }
    ],
    metrics: [
      { label: ['Cung lượng tim', 'Cardiac output', '心输出量', '心拍出量', '심박출량', 'Débit cardiaque'], unit: 'L/phút', digits: 1, calc: (p, v) => (v[0] * ((v[2] || 72) / 1000)) / Math.sqrt(v[1]) },
      { label: ['Huyết áp tâm thu', 'Systolic pressure', '收缩压', '収縮期血圧', '수축기 혈압', 'Pression systolique'], unit: 'mmHg', digits: 0, calc: (p, v) => 85 + v[0] * 0.25 * v[1] + 22 * v[1] },
      { label: ['Chu kỳ tim', 'Cardiac cycle', '心动周期', '心周期', '심장 주기', 'Cycle cardiaque'], unit: 's', digits: 2, calc: (p, v) => 60 / v[0] }
    ],
    quiz: [
      {
        question: [
          'Ngăn tim nào có thành cơ dày nhất để tạo áp lực lớn bơm máu đi khắp vòng tuần hoàn lớn?',
          'Which heart chamber has the thickest muscular wall to pump blood throughout the systemic body loop?'
        ],
        options: [
          ['Tâm nhĩ phải', 'Right atrium'],
          ['Tâm thất phải', 'Right ventricle'],
          ['Tâm thất trái', 'Left ventricle']
        ],
        answer: 2,
        explanation: [
          'Tâm thất trái đẩy máu qua động mạch chủ đi khắp toàn thân có sức cản lớn nên thành cơ tâm thất trái dày nhất.',
          'The left ventricle generates high systemic arterial pressure and therefore has the thickest myocardium.'
        ]
      },
      {
        question: [
          'Ở vòng tuần hoàn nhỏ, máu giàu CO₂ đi từ tâm thất phải qua động mạch phổi tới phổi để thực hiện quá trình gì?',
          'In the pulmonary circuit, what occurs as blood travels from the right ventricle to the lungs?'
        ],
        options: [
          ['Thải khí CO₂ và nhận O₂ biến thành máu giàu O₂ về tâm nhĩ trái', 'Releases CO₂ and absorbs O₂ before returning to the left atrium'],
          ['Tiêu hóa lipid', 'Digests dietary lipids'],
          ['Lọc tạo nước tiểu', 'Filters urine']
        ],
        answer: 0,
        explanation: [
          'Tại mao mạch phổi, khí CO₂ khuếch tán ra phế nang còn O₂ vào máu biến máu sẫm thành máu đỏ tươi đổ về tâm nhĩ trái.',
          'Alveolar gas exchange oxygenates blood before pulmonary veins return it to the left atrium.'
        ]
      }
    ]
  },
  {
    id: 'lung-gas-exchange',
    kind: 'respiratory-lung',
    duration: 10000,
    title: [
      'Thông khí phổi & trao đổi khí phế nang',
      'Lung ventilation & alveolar gas exchange',
      '肺通气与肺泡气体交换',
      '肺の換気と肺胞でのガス交換',
      '폐 환기와 폐포의 기체 교환',
      'Ventilation pulmonaire et échanges alvéolaires'
    ],
    summary: [
      'Quan sát khí quản phân nhánh vào hai lá phổi, cơ hoành hạ xuống hít vào và phế nang phóng đại trao đổi O₂ - CO₂.',
      'Inspect cartilaginous trachea, bronchi, diaphragm piston motion, and magnified alveolus exchanging O₂/CO₂.',
      '观察带软骨环的气管支气管树、膈肌升降以及放大的肺泡-毛细血管 O₂ 与 CO₂ 交换截面。',
      '気管軟骨輪・左右肺葉・横隔膜の上下と拡大された肺胞でのガス拡散を3Dで観察します。',
      '기관 연골 고리, 좌우 폐엽, 횡격막 상하 운동 및 확대된 폐포 모세혈관 가스 교환을 봅니다.',
      'Observez trachée, diaphragme et alvéole agrandie échangeant O₂ et CO₂.'
    ],
    explanation: [
      'Thông khí phổi diễn ra theo cơ chế thay đổi áp suất âm trong khoang ngực: khi cơ hoành co hạ xuống và cơ liên sườn nâng xương sườn, thể tích phổi nở rộng làm áp suất phế nang giảm thấp hơn áp suất khí quyển → không khí giàu O₂ tràn vào. Ở hàng trăm triệu phế nang thành mỏng có mạng mao mạch bao bọc, O₂ khuếch tán vào hồng cầu còn CO₂ thoát ra ngoài.',
      'Diaphragm contraction expands thoracic volume and lowers alveolar pressure below atmospheric pressure to draw air inward. Across millions of thin-walled alveoli wrapped in capillaries, O₂ diffuses into hemoglobin while CO₂ leaves the blood.',
      '膈肌下降扩大胸廓产生负压使空气吸入肺泡；薄壁肺泡周围缠绕密集毛细血管，O₂ 与 CO₂ 顺分压梯度双向扩散完成血液氧合。',
      '横隔膜の収縮で胸腔が広がり空気が流入します。薄い肺胞壁と毛細血管の間で O₂ と CO₂ が分圧差により拡散します。',
      '횡격막 수축으로 흉강이 넓어져 공기가 들어오고, 얇은 폐포벽과 모세혈관 사이에서 분압 차로 O₂와 CO₂가 교환됩니다.',
      'L’abaissement du diaphragme aspire l’air ; les alvéoles échangent O₂ et CO₂ par diffusion.'
    ],
    params: [
      { label: ['Nhịp thở (lần/phút)', 'Breathing rate', '呼吸频率', '呼吸数', '호흡수', 'Fréquence respiratoire'], min: 10, max: 32, step: 1, value: 16, unit: 'lần/phút', digits: 0 },
      { label: ['Độ sâu hít vào', 'Tidal depth', '潮气深度', '1回換気深さ', '호흡 깊이', 'Amplitude'], min: 40, max: 100, step: 5, value: 70, unit: '%', digits: 0 },
      { label: ['Tỷ lệ Oxy khí hít vào', 'Inspired O₂ (%)', '吸入氧浓度', '吸入酸素濃度', '흡입 산소 농도', 'O₂ inspiré'], min: 15, max: 35, step: 1, value: 21, unit: '%', digits: 0 }
    ],
    metrics: [
      { label: ['Thông khí phổi / phút', 'Minute ventilation', '每分通气量', '分時換気量', '분당 환기량', 'Ventilation minute'], unit: 'L/phút', digits: 1, calc: (p, v) => v[0] * (0.3 + 0.0045 * v[1]) },
      { label: ['Khí lưu thông (Vt)', 'Tidal volume (Vt)', '潮气量 (Vt)', '1回換気量 (Vt)', '1회 호흡량', 'Volume courant'], unit: 'mL', digits: 0, calc: (p, v) => 300 + 4.5 * v[1] },
      { label: ['Bão hòa Oxy máu (SpO₂)', 'Blood SpO₂', '血氧饱和度', '血中酸素飽和度', '혈중 산소 포화도', 'Saturation SpO₂'], unit: '%', digits: 1, calc: (p, v) => Math.min(99.8, 86 + 0.08 * v[1] + 0.35 * (v[2] || 21)) }
    ],
    quiz: [
      {
        question: [
          'Khi hít vào bình thường, cơ hoành và áp suất trong phế nang biến đổi như thế nào?',
          'During normal inhalation, how do diaphragm position and alveolar air pressure change?'
        ],
        options: [
          ['Cơ hoành hạ xuống, thể tích lồng ngực tăng lên nên áp suất trong phổi giảm thấp hơn khí quyển', 'Diaphragm moves down, chest expands, and alveolar pressure drops below atmospheric pressure'],
          ['Cơ hoành đẩy lên trên, ép khí vào phổi', 'Diaphragm pushes upward'],
          ['Áp suất phổi tăng cao hơn áp suất khí quyển', 'Lung pressure increases above atmosphere']
        ],
        answer: 0,
        explanation: [
          'Theo định luật Boyle, khi cơ hoành hạ làm thể tích lồng ngực giãn rộng thì áp suất trong phổi giảm, hút không khí bên ngoài vào.',
          'Thoracic expansion lowers intra-alveolar pressure so air flows into the lungs down a pressure gradient.'
        ]
      },
      {
        question: [
          'Đặc điểm cấu tạo nào của phế nang giúp quá trình trao đổi khí diễn ra với hiệu quả tối ưu?',
          'Which alveolar features maximize gas exchange efficiency?'
        ],
        options: [
          ['Thành phế nang rất dày có lớp sừng', 'Thick keratinized wall'],
          ['Số lượng rất lớn tạo diện tích rộng, thành cực mỏng và có mạng mao mạch bao dày đặc', 'Huge surface area, one-cell-thick moist wall, and dense capillary network'],
          ['Không có mạch máu đi qua', 'Absence of blood vessels']
        ],
        answer: 1,
        explanation: [
          'Bề mặt trao đổi khí rộng (tới hàng chục m²), mỏng (chỉ 1 lớp tế bào biểu mô), ẩm ướt và giàu mao mạch cho phép O₂ và CO₂ khuếch tán tức thì.',
          'Vast surface area, thin wet membranes, and rich blood perfusion ensure rapid diffusion.'
        ]
      }
    ]
  },
  {
    id: 'reflex-arc-synapse',
    kind: 'reflex-arc',
    duration: 9500,
    title: [
      'Cung phản xạ & truyền xung qua Synapse',
      'Reflex arc & synaptic transmission',
      '反射弧与突触神经冲动传递',
      '反射弓とシナプス伝達',
      '반사궁과 시냅스 신경 전달',
      'Arc réflexe et transmission synaptique'
    ],
    summary: [
      'Theo dõi lát cắt chất xám tủy sống, cung phản xạ 5 khâu và mô hình phóng đại khe Synapse hóa học.',
      'Explore spinal cord gray-matter cross-section, 5-part reflex arc, and magnified chemical synapse cleft.',
      '观察脊髓灰质蝴蝶形横截面、五环节反射弧动作电位以及放大的化学突触递质传递机制。',
      '脊髄灰白質断面、5要素反射弓、および拡大された化学シナプスの神経伝達を観察します。',
      '척수 회색질 단면, 5단계 반사궁 경로 및 확대된 화학 시냅스 신경전달물질 전달을 봅니다.',
      'Explorez la moelle épinière, les 5 maillons du réflexe et la fente synaptique.'
    ],
    explanation: [
      'Cung phản xạ gồm 5 bộ phận nối tiếp nhau: thụ thể cảm giác → neuron hướng tâm → trung ương thần kinh (tủy sống xử lý nhanh qua neuron trung gian) → neuron vận động ly tâm → cơ quan đáp ứng (co cơ). Tại khớp synapse hóa học giữa hai tế bào thần kinh, bọc synapse giải phóng chất dẫn truyền (acetylcholine) khuếch tán qua khe sang thụ thể màng sau đảm bảo xung truyền một chiều.',
      'A spinal reflex arc connects sensory receptor → afferent neuron → spinal cord interneuron → efferent motor neuron → muscle effector. At each chemical synapse, vesicles release neurotransmitters across the cleft to postsynaptic receptors, guaranteeing one-way propagation.',
      '完整反射弧包含感受器、传入神经、脊髓中枢、传出神经和效应器肌肉；化学突触前膜释放神经递质跨越间隙作用于后膜受体，确保信号单向传递。',
      '反射弓は受容器から脊髄中枢を経て筋肉へ届きます。シナプスでは前膜から放出される伝達物質が一方向の信号伝達を保ちます。',
      '반사궁은 수용기→감각뉴런→척수→운동뉴런→근육으로 이어지며 화학 시냅스는 신경전달물질로 신호를 한 방향으로만 전달합니다.',
      'L’arc réflexe médullaire protège rapidement le corps ; la synapse chimique impose une transmission unidirectionnelle.'
    ],
    params: [
      { label: ['Cường độ kích thích', 'Stimulus intensity', '刺激强度', '刺激の強さ', '자극 세기', 'Intensité stimulus'], min: 10, max: 100, step: 5, value: 70, unit: '%', digits: 0 },
      { label: ['Mức chất dẫn truyền', 'Neurotransmitter level', '神经递质水平', '伝達物質量', '신경전달물질', 'Neurotransmetteur'], min: 20, max: 100, step: 5, value: 80, unit: '%', digits: 0 },
      { label: ['Độ bọc bao Myelin', 'Myelination speed', '髓鞘包被程度', 'ミエリン髄鞘率', '수초 형성 정도', 'Myélinisation'], min: 20, max: 100, step: 5, value: 85, unit: '%', digits: 0 }
    ],
    metrics: [
      { label: ['Tốc độ dẫn truyền xung', 'Conduction speed', '冲动传导速率', '伝導速度', '전도 속도', 'Vitesse conduction'], unit: 'm/s', digits: 0, calc: (p, v) => 20 + 0.85 * (v[2] || 85) },
      { label: ['Tần số xung thần kinh', 'Impulse frequency', '冲动频率', '発火頻度', '흥분 빈도', 'Fréquence influx'], unit: 'Hz', digits: 0, calc: (p, v) => (v[0] < 20 ? 0 : 12 + (v[0] - 20) * 1.1) },
      { label: ['Độ đáp ứng co cơ', 'Muscle response', '肌肉收缩反应', '筋収縮応答', '근육 반응', 'Réponse musculaire'], unit: '%', digits: 0, calc: (p, v) => (v[0] < 20 ? 0 : Math.min(100, (v[0] * v[1]) / 85)) }
    ],
    quiz: [
      {
        question: [
          'Tại sao xung thần kinh chỉ truyền đi theo một chiều qua khớp synapse hóa học (từ chùy synapse sang màng sau)?',
          'Why do nerve impulses cross a chemical synapse in only one direction?'
        ],
        options: [
          ['Chỉ chùy synapse (màng trước) có túi chứa chất dẫn truyền và chỉ màng sau mới có thụ thể tiếp nhận đặc hiệu', 'Only the presynaptic terminal stores neurotransmitter vesicles and only the postsynaptic membrane holds matching receptors'],
          ['Sợi trục dẫn điện theo một chiều như điốt', 'Axons act as electrical diodes'],
          ['Tủy sống chặn tín hiệu quay lại', 'The spinal cord blocks return currents']
        ],
        answer: 0,
        explanation: [
          'Cấu trúc bất đối xứng của khớp synapse (túi chất dẫn truyền ở màng trước, thụ thể đặc hiệu ở màng sau) buộc tín hiệu đi một chiều.',
          'Asymmetric vesicle storage (presynaptic) and receptor localization (postsynaptic) enforce one-way signaling.'
        ]
      },
      {
        question: [
          'Nếu kích thích nhẹ dưới ngưỡng (< 20%) tác động lên thụ thể, phản ứng của neuron và cơ sẽ ra sao theo quy luật "tất cả hoặc không có gì"?',
          'Under the all-or-none law, what occurs if a stimulus stays below the threshold (< 20%)?'
        ],
        options: [
          ['Không hình thành điện thế hoạt động lan truyền và cơ không co', 'No action potential fires and the muscle stays relaxed'],
          ['Cơ co nhẹ một phần nhỏ', 'The muscle contracts proportionally slightly'],
          ['Xung chạy chậm gấp đôi', 'Impulses travel twice as slow']
        ],
        answer: 0,
        explanation: [
          'Kích thích phải đạt giá trị ngưỡng mới mở hàng loạt kênh Na⁺ làm khử cực màng và phát xung thần kinh.',
          'Sub-threshold stimuli fail to trigger voltage-gated sodium depolarization.'
        ]
      }
    ]
  },
  {
    id: 'mendel-natural-selection',
    kind: 'genetics-selection',
    duration: 10500,
    title: [
      'Di truyền Mendel & chọn lọc tự nhiên',
      'Mendelian genetics & natural selection',
      '孟德尔遗传与自然选择',
      'メンデル遺伝と自然選択',
      '멘델 유전과 자연 선택',
      'Génétique mendélienne et sélection naturelle'
    ],
    summary: [
      'Theo dõi quần thể kiểu gen AA, Aa, aa (Hardy-Weinberg) và sự dịch chuyển tần số alen qua n thế hệ chọn lọc tự nhiên.',
      'Track AA, Aa, aa organisms (Hardy-Weinberg) and multi-generation allele evolution under natural selection.',
      '追踪群体表型分布与 AA、Aa、aa 柱状图在多世代自然选择压力下的等位基因频率演变。',
      '集団内の AA・Aa・aa 個体群と自然選択による複数世代の対立遺伝子頻度変化を追います。',
      '집단 내 유전자형 AA·Aa·aa 분포와 자연 선택이 n세대에 걸쳐 대립유전자 빈도를 바꾸는 모습을 봅니다.',
      'Suivez phénotypes AA, Aa, aa et dérive des fréquences alléliques sur n générations.'
    ],
    explanation: [
      'Trong quần thể ngẫu phối không chịu tác động của các nhân tố tiến hóa, tần số alen (p + q = 1) và thành phần kiểu gen p²AA + 2pqAa + q²aa duy trì cân bằng không đổi qua các thế hệ (định luật Hardy-Weinberg). Khi chọn lọc tự nhiên đào thải kiểu hình lặn (aa) với hệ số chọn lọc s qua nhiều thế hệ, alen thích nghi tăng dần tần số.',
      'In a randomly mating population without evolutionary pressures, allele and genotype ratios stay steady at Hardy-Weinberg equilibrium (p²AA + 2pqAa + q²aa = 1). Multi-generation selection s against recessive aa gradually enriches adaptive allele frequency p.',
      '无进化压力时随机交配群体维持哈代-温伯格平衡；当自然选择持续淘汰不利隐性表型 aa 时，适应性等位基因频率 p 随世代逐步上升。',
      '選択圧がなければハーディ・ワインベルク平衡が保たれますが、aa への淘汰圧 s が続くと有利な対立遺伝子 p が世代ごとに増加します。',
      '진화 요인이 없으면 하디-바인베르크 평형이 유지되지만 열성 형질(aa)에 대한 선택압 s가 지속되면 p가 증가합니다.',
      'L’équilibre de Hardy-Weinberg p² + 2pq + q² = 1 est rompu par la sélection s, qui accroît p au fil des générations.'
    ],
    params: [
      { label: ['Tần số alen trội p₀', 'Initial allele p₀', '初始显性频率 p₀', '初期優性頻度 p₀', '초기 우성 빈도 p₀', 'Allèle initial p₀'], min: 0.1, max: 0.9, step: 0.05, value: 0.5, unit: '1', digits: 2 },
      { label: ['Áp lực chọn lọc s', 'Selection pressure s', '选择压 s', '選択圧 s', '선택압 s', 'Sélection s'], min: 0, max: 0.8, step: 0.05, value: 0.3, unit: '1', digits: 2 },
      { label: ['Số thế hệ khảo sát n', 'Generations n', '考察世代数 n', '調査世代数 n', '조사 세대 수 n', 'Générations n'], min: 1, max: 15, step: 1, value: 4, unit: 'thế hệ', digits: 0 }
    ],
    metrics: [
      {
        label: ['Tần số p sau chọn lọc', 'Post-selection pₙ', '选择后频率 pₙ', '選択後の頻度 pₙ', '선택 후 빈도 pₙ', 'Fréquence pₙ'],
        unit: '1',
        digits: 3,
        calc: (p, v) => {
          let pCur = v[0];
          const s = v[1];
          const gens = Math.max(1, Math.round(v[2] || 1));
          for (let g = 0; g < gens; g++) {
            const q = 1 - pCur;
            const wBar = Math.max(0.05, 1 - s * q * q);
            pCur = (pCur * pCur + pCur * q) / wBar;
          }
          return pCur;
        }
      },
      {
        label: ['Kiểu hình trội (A_)', 'Dominant phenotype', '显性表型比例', '優性表現型割合', '우성 표현형', 'Phénotype dominant'],
        unit: '%',
        digits: 1,
        calc: (p, v) => {
          let pCur = v[0];
          const s = v[1];
          const gens = Math.max(1, Math.round(v[2] || 1));
          for (let g = 0; g < gens; g++) {
            const q = 1 - pCur;
            const wBar = Math.max(0.05, 1 - s * q * q);
            pCur = (pCur * pCur + pCur * q) / wBar;
          }
          return (1 - (1 - pCur) * (1 - pCur)) * 100;
        }
      },
      {
        label: ['Tỷ lệ dị hợp (Aa)', 'Heterozygotes (Aa)', '杂合子比例 (Aa)', 'ヘテロ接合体', '이형접합 (Aa)', 'Hétérozygotes (Aa)'],
        unit: '%',
        digits: 1,
        calc: (p, v) => {
          let pCur = v[0];
          const s = v[1];
          const gens = Math.max(1, Math.round(v[2] || 1));
          for (let g = 0; g < gens; g++) {
            const q = 1 - pCur;
            const wBar = Math.max(0.05, 1 - s * q * q);
            pCur = (pCur * pCur + pCur * q) / wBar;
          }
          return 2 * pCur * (1 - pCur) * 100;
        }
      }
    ],
    quiz: [
      {
        question: [
          'Trong một quần thể cân bằng Hardy-Weinberg có tần số alen lặn a là q = 0,4, tỷ lệ cá thể mang kiểu gen đồng hợp lặn (aa) và dị hợp (Aa) lần lượt là bao nhiêu?',
          'In a Hardy-Weinberg population with q = 0.4, what are the aa and Aa genotype proportions?'
        ],
        options: [
          ['aa = 16% và Aa = 48%', 'aa = 16% and Aa = 48%'],
          ['aa = 40% và Aa = 60%', 'aa = 40% and Aa = 60%'],
          ['aa = 36% và Aa = 16%', 'aa = 36% and Aa = 16%']
        ],
        answer: 0,
        explanation: [
          'Vì p = 1 - q = 0,6 nên tần số aa = q² = 0,16 (16%), Aa = 2pq = 2·0,6·0,4 = 0,48 (48%) và AA = p² = 36%.',
          'Since p = 0.6 and q = 0.4, aa = q² = 16% and Aa = 2pq = 48%.'
        ]
      },
      {
        question: [
          'Vì sao chọn lọc tự nhiên không thể loại bỏ hoàn toàn một alen lặn gây hại khỏi quần thể lưỡng bội chỉ sau vài thế hệ?',
          'Why can natural selection not eliminate a deleterious recessive allele in just a few generations?'
        ],
        options: [
          ['Alen lặn luôn tồn tại ẩn trong các cá thể dị hợp tử (Aa) biểu hiện kiểu hình trội nên không bị đào thải trực tiếp', 'Recessive alleles persist hidden inside healthy-phenotype heterozygotes (Aa)'],
          ['Vì cá thể AA đột biến lại mỗi thế hệ 100%', 'AA individuals mutate 100% each generation'],
          ['Chọn lọc tự nhiên chỉ tác động lên vi khuẩn', 'Selection acts only on bacteria']
        ],
        answer: 0,
        explanation: [
          'Khi tần số alen lặn giảm rất thấp, phần lớn alen lặn nằm ở thể dị hợp Aa bình thường nên thoát khỏi áp lực đào thải trực tiếp.',
          'At low allele frequency, recessive alleles reside predominantly in protected Aa heterozygotes.'
        ]
      }
    ]
  }
];

const BIOLOGY_DETAILS = {
  'cell-structure': [
    'Hệ thống nội màng và bào quan là đặc trưng phân biệt tế bào nhân thực với tế bào nhân sơ (vi khuẩn). Kích thước trung bình 10-50 μm đòi hỏi có lưới nội chất, bộ máy Golgi, lysosome và nhiều ti thể (có mào cristae tăng diện tích) để vận chuyển nội bào và cung cấp năng lượng ATP hiệu quả.',
    'Internal membrane compartmentalization distinguishes eukaryotic cells (10–50 μm) from prokaryotes: rough ER, stacked Golgi cisternae, lysosomes, and folded-cristae mitochondria coordinate transport and ATP generation.',
    '完善的内膜系统将真核细胞划分为明确的功能微区，是其显著区别于原核细胞的核心特征。',
    '発達した内膜系による区画化が真核細胞の特徴であり、効率的な物質合成・輸送・ATP 供給を支えます。',
    '잘 발달한 내막계 구획화는 진핵세포와 원핵세포를 구분 짓는 핵심 구조입니다.',
    'La compartimentation membranaire distingue les eucaryotes et optimise transport intracellulaire et production d’ATP.'
  ],
  'membrane-osmosis': [
    'Hiện tượng co nguyên sinh (màng tách khỏi thành tế bào ở dung dịch ưu trương) và phản co nguyên sinh (khi đưa vào nước cất/nhược trương) là thí nghiệm thực hành kinh điển của Sinh học THPT chứng minh tính sống có chọn lọc của màng sinh chất.',
    'Plasmolysis in hypertonic brine followed by deplasmolysis in fresh water is the classic high-school microscopy experiment proving membrane semi-permeability and cell viability.',
    '质壁分离与复原实验直观证明了成熟植物细胞原生质层的选择透过性与渗透失水/吸水规律。',
    '原形質分離とその回復は生体膜の半透性と生細胞の生理活性を示す古典的実験です。',
    '원형질 분리와 복귀 실험은 살아 있는 세포막의 선택적 투과성을 증명하는 고전 실험입니다.',
    'Plasmolyse et turgescence prouvent expérimentalement la perméabilité sélective de la membrane vivante.'
  ],
  'enzyme-activity': [
    'Mỗi enzyme có cấu hình không gian đặc hiệu cao (như chìa khóa với ổ khóa và mô hình khớp cảm ứng). Ngoài nhiệt độ và pH, các chất ức chế cạnh tranh có cấu trúc tương tự cơ chất cũng làm giảm tốc độ xúc tác khi nồng độ cơ chất [S] còn thấp.',
    'Enzymes operate by induced-fit active-site geometry. Beyond optimal temperature and pH, substrate saturation follows Michaelis-Menten kinetics approaching V_max at high [S].',
    '酶的催化遵循米氏饱和动力学曲线，底物浓度达到一定水平后酶活性中心全部被占据而进入速率平台。',
    '酵素反応は温度・pH の最適値だけでなく基質飽和（ミカエリス・メンテン型）にも従います。',
    '효소 반응은 최적 온도·pH 외에도 기질 농도가 높아지면 활성 부위가 포화되어 반응 속도가 수렴합니다.',
    'La catalyse enzymatique suit une saturation en substrat et dépend fortement des valeurs optimales de T et pH.'
  ],
  'photosynthesis-light': [
    'Quang hợp là mắt xích mở đầu của hầu hết lưới thức ăn trên Trái Đất: 6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O. Khi nhiệt độ quá cao (> 40 °C), khí khổng đóng bớt tránh mất nước đồng thời enzyme Rubisco suy giảm hoạt tính làm giảm sản lượng đường.',
    'Photosynthesis converts solar energy into biomass: 6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O. Beyond optimal leaf temperature (~25–32 °C), stomatal closure and enzyme stress limit CO₂ fixation.',
    '光合总反应 6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O 是生物圈物质和能量转换的基础；高温会导致气孔关闭和暗反应酶活性下降。',
    '光合成反応は地球生態系の一次生産を支え、光・CO₂・適温の3条件が揃うと糖合成が最大化します。',
    '광합성은 지구 생태계 에너지 유입의 출발점이며 빛, CO₂, 적정 온도가 맞을 때 생산량이 최대가 됩니다.',
    'La photosynthèse fonde la production primaire terrestre, modulée conjointement par lumière, CO₂ et température.'
  ],
  'cellular-respiration': [
    'Khi mô cơ vận động quá sức không kịp cung cấp đủ O₂, tế bào phải lên men kị khí tạo acid lactic và chỉ thu được 2 ATP/glucose (gây mỏi cơ) thay vì ~30-32 ATP khi chuỗi chuyền electron trên màng trong ti thể hoạt động hết công suất.',
    'During intense exercise when oxygen lags demand, muscle cells temporarily switch to anaerobic lactic fermentation (yielding only 2 ATP/glucose instead of ~30–32 ATP aerobically).',
    '剧烈运动供氧不足时肌细胞转向无氧酵解生成乳酸并仅产 2 个 ATP；充分供氧下氧化磷酸化效率提升十余倍。',
    '激しい運動で酸素が不足すると乳酸発酵（2 ATP）に切り替わり、好気呼吸とのエネルギー効率差が現れます。',
    '격렬한 운동으로 산소가 부족하면 젖산 발효(2 ATP)가 일어나며 유산소 호흡(약 32 ATP)과 큰 효율 차이를 보입니다.',
    'En manque d’O₂, la fermentation lactique ne produit que 2 ATP contre ~32 en respiration mitochondriale.'
  ],
  'mitosis-division': [
    'Trong chu kỳ tế bào, các điểm kiểm soát G1, G2 và điểm kiểm soát thoi phân bào (M) đảm bảo chỉ những tế bào đã nhân đôi DNA chính xác và gắn hết NST vào sợi tơ vô sắc mới bước vào kì sau để ngăn ngừa đột biến số lượng NST hoặc phân bào mất kiểm soát (ung thư).',
    'Cell-cycle checkpoints (G1, G2, spindle assembly) verify complete DNA replication and kinetochore attachment before anaphase segregation, preventing aneuploidy and uncontrolled proliferation.',
    '细胞周期检验点严密监控 DNA 复制完整性和纺锤体连接正确性，防止非整倍体与细胞异常增殖。',
    '細胞周期チェックポイントは複製完了と紡錘糸結合を確認してから後期へ進め、染色体異常を防ぎます。',
    '세포 주기 체크포인트는 DNA 복제와 방추사 부착을 검증해 염색체 수 이상을 방지합니다.',
    'Les points de contrôle du cycle cellulaire vérifient réplication et attachement au fuseau avant l’anaphase.'
  ],
  'meiosis-gametes': [
    'Nhờ trao đổi chéo giữa các chromatid không chị em ở kì đầu I (tạo hoán vị gene) cùng sự sắp xếp ngẫu nhiên ở mặt phẳng xích đạo kì giữa I và quá trình thụ tinh ngẫu nhiên, giảm phân là động lực cốt lõi tạo nên sự đa dạng di truyền khổng lồ ở loài sinh sản hữu tính.',
    'Prophase I chiasma crossing-over, metaphase I random orientation (2ⁿ combinations), and random fertilization together drive immense heritable variation in sexually reproducing organisms.',
    '减数分裂前期的交叉互换、中期的自由组合（2ⁿ 种）与受精作用共同保证了物种的染色体恒定和遗传多样性。',
    '減数分裂の乗換え・独立分配と受精の組み合わせが有性生殖生物の膨大な遺伝的多様性を生み出します。',
    '감수 분열의 교차·무작위 배열(2ⁿ)과 수정이 유성 생식 생물의 엄청난 유전적 다양성을 만듭니다.',
    'Crossing-over, assortiment indépendant (2ⁿ) et fécondation expliquent la diversité génétique du vivant.'
  ],
  'dna-structure-replication': [
    'Thí nghiệm Meselson - Stahl với đồng vị nặng N¹⁵ đã chứng minh trực tiếp tái bản bán bảo toàn: hai phân tử DNA con tạo ra đều gồm 1 mạch cũ (từ DNA mẹ) làm khuôn và 1 mạch mới được tổng hợp nhờ enzyme DNA polymerase, helicase, primase và ligase.',
    'Meselson and Stahl’s ¹⁵N isotope experiment confirmed semiconservative DNA replication: every daughter duplex preserves one parental template strand paired with one newly synthesized strand.',
    '梅塞尔森-斯塔尔同位素实验直接证明了 DNA 半保留复制：每条子代双链均保留一条亲代模板链并配对一条新合成链。',
    'メセルソンとスタールの同位体実験により、各娘 DNA が親鎖と新鎖を1本ずつ持つ半保存的複製が実証されました。',
    '메셀슨과 스탈의 동위원소 실험으로 모든 딸 DNA가 모가닥 하나와 새 가닥 하나로 구성됨이 증명되었습니다.',
    'L’expérience de Meselson et Stahl a prouvé que chaque double hélice fille conserve un brin parental.'
  ],
  'transcription-rna': [
    'Thông tin di truyền đi theo học thuyết trung tâm (Central Dogma): DNA → (Phiên mã) → mRNA → (Dịch mã) → Protein. Ở sinh vật nhân thực, cơ chế ghép nối thay thế exon (alternative splicing) từ một gene có thể tạo nhiều loại mRNA trưởng thành và protein khác nhau.',
    'Following the Central Dogma (DNA → RNA → Protein), transcription in eukaryotes includes alternative splicing of exons to generate diverse protein isoforms from a single gene.',
    '中心法则描述遗传信息由 DNA 转录为 RNA 再翻译为蛋白质；真核生物的可变剪接使同一基因可产生多种成熟 mRNA。',
    'セントラルドグマ（DNA→RNA→タンパク質）において、真核生物では選択的スプライシングにより多様な成熟 mRNA が作られます。',
    '중심 원리(DNA→RNA→단백질)에서 진핵생물은 선택적 스플라이싱으로 하나의 유전자에서 다양한 mRNA를 만듭니다.',
    'Selon le dogme central (ADN → ARN → Protéine), l’épissage alternatif diversifie les ARNm matures eucaryotes.'
  ],
  'translation-ribosome': [
    'Với 4 loại ribonucleotide (A, U, G, C), có 4³ = 64 bộ ba mã sao: gồm 1 mã mở đầu AUG (Methionine), 60 mã khác mã hóa 20 loại amino acid (tính thoái hóa) và 3 bộ ba kết thúc UAA, UAG, UGA không mã hóa amino acid nào mà gắn yếu tố giải phóng chuỗi polypeptide.',
    'The 64 triplet codons (4³) comprise 61 sense codons (AUG start plus degenerate coding of 20 amino acids) and 3 stop codons (UAA, UAG, UGA) signaling polypeptide termination.',
    '64 种三联体密码子中包括 1 个起始密码子 AUG、60 个编码 20 种氨基酸的密码子及 3 个不编码氨基酸的终止密码子。',
    '4種類の塩基からなる64通りのコドンは、開始コドン AUG と20種のアミノ酸を指定し、UAA・UAG・UGA で終了します。',
    '64개의 3염기 코돈은 개시 코돈 AUG, 20종 아미노산 지정 코돈, 그리고 3개의 종결 코돈(UAA, UAG, UGA)으로 구성됩니다.',
    'Les 64 codons triplets incluent AUG (initiation), 20 acides aminés redondants et 3 codons stop.'
  ],
  'operon-lac': [
    'Khám phá Operon Lac của François Jacob và Jacques Monod (Nobel Y sinh 1965) là cột mốc mở ra ngành sinh học phân tử điều hòa gene: tế bào kiểm soát bật/tắt phiên mã ở cấp độ promoter và operator tùy theo tín hiệu đường dinh dưỡng từ môi trường.',
    'Jacob and Monod’s 1965 Nobel discovery of the Lac operon revealed transcriptional gene regulation: bacteria switch lacZ, lacY, and lacA expression on/off in response to lactose and glucose availability.',
    '雅各布和莫诺发现的乳糖操纵子模型奠定了基因转录调控理论，揭示生物体如何随环境营养信号精细开关基因表达。',
    'ジャコブとモノーが発見したラクトースオペロンは環境栄養に応じた遺伝子発現スイッチの代表例です。',
    '자코브와 모노의 젖당 오페론 모델은 환경 영양 신호에 따라 유전자 발현을 켜고 끄는 전사 조절의 대표적 원리입니다.',
    'La découverte de l’opéron Lac par Jacob et Monod révéla comment la bactérie active ses gènes selon les nutriments.'
  ],
  'cardiac-circulation': [
    'Hệ dẫn truyền tự động của tim (nút xoang nhĩ → nút nhĩ thất → bó His → mạng Purkinje) phát nhịp co bóp đều đặn không phụ thuộc ý muốn. Huyết áp đo được ở cánh tay (ví dụ 120/80 mmHg) phản ánh sức co bóp của tâm thất trái và sức cản thành mạch.',
    'The intrinsic cardiac pacemaker conduction system (SA node → AV node → Purkinje fibers) coordinates rhythmic beats, generating measurable arterial blood pressure such as 120/80 mmHg.',
    '心脏自带传导系统（窦房结→房室结→浦肯野纤维）自主节律起搏，血压反映心室泵血与血管阻力的平衡。',
    '心臓の刺激伝導系（洞房結節→房室結節→プルキンエ線維）が規則正しい拍動と血圧を生み出します。',
    '심장 자극 전도계(동방결절→방실결절→푸르키녜 섬유)가 자율 박동을 유지해 혈압을 형성합니다.',
    'Le tissu nodal cardiaque rythme automatiquement les battements générant la pression artérielle.'
  ],
  'lung-gas-exchange': [
    'Khí O₂ và CO₂ trao đổi tại phế nang hoàn toàn theo cơ chế khuếch tán thụ động: phân áp O₂ trong phế nang (~104 mmHg) cao hơn máu tĩnh mạch (~40 mmHg) nên O₂ đi vào hồng cầu kết hợp với hemoglobin, còn CO₂ (45 mmHg → 40 mmHg) thoát ra để thở ra ngoài.',
    'Alveolar gas exchange relies purely on partial-pressure gradients: alveolar pO₂ (~104 mmHg) drives O₂ onto red-cell hemoglobin (40 mmHg), while blood CO₂ (~45 mmHg) diffuses into alveolar air (40 mmHg).',
    '肺泡气体交换完全依靠分压差被动扩散：O₂ 从高分压肺泡进入血液结合血红蛋白，CO₂ 反向扩散排出体外。',
    '肺胞では O₂（104→40 mmHg）と CO₂（45→40 mmHg）が分圧勾配に従って受動拡散しガス交換します。',
    '폐포 기체 교환은 분압 기울기(O₂ 104→40 mmHg, CO₂ 45→40 mmHg)에 따른 수동 확산으로 일어납니다.',
    'Les échanges gazeux suivent passivement les gradients de pression partielle d’O₂ et de CO₂.'
  ],
  'reflex-arc-synapse': [
    'Trên sợi thần kinh có bao myelin (bao Schwann cách điện), xung điện thế hoạt động nhảy cóc qua các eo Ranvier nên đạt tốc độ rất cao (lên tới 80-120 m/s), giúp cung phản xạ rụt tay hoặc giật đầu gối xảy ra chỉ trong vài phần trăm giây.',
    'Myelinated axons conduct saltatory action potentials leaping from node to node of Ranvier up to ~100 m/s, making spinal protective reflexes execute within milliseconds.',
    '有髓神经纤维上的郎飞氏结跳跃式传导可使神经冲动速度达到约 100 米/秒，保护性脊髓反射得以瞬时完成。',
    '有髄神経ではランビエ絞輪を跳躍伝導することで時速数百 km 相当の高速伝達と瞬時の脊髄反射が実現します。',
    '말이집(수초) 신경 섬유에서는 랑비에 결절을 통한 도약 전도로 매우 빠른 반사 반응이 일어납니다.',
    'La conduction saltatoire le long des nœuds de Ranvier myélinisés permet des réflexes protecteurs en quelques millisecondes.'
  ],
  'mendel-natural-selection': [
    'Quy luật phân li và phân li độc lập của Gregor Mendel giải thích cơ chế di truyền nguyên vẹn của alen, trong khi học thuyết chọn lọc tự nhiên của Charles Darwin giải thích cách áp lực môi trường làm thay đổi dần tần số các alen và kiểu gen ấy để hình thành đặc điểm thích nghi.',
    'Gregor Mendel’s laws explain discrete allele inheritance across generations, while Charles Darwin’s natural selection explains how environmental fitness shifts those allele frequencies toward adaptation.',
    '孟德尔遗传定律阐明了基因分离与组合规律，与达尔文自然选择学说结合形成现代综合进化论的核心。',
    'メンデルの遺伝法則とダーウィンの自然選択説の統合により、集団遺伝学的な適応進化の仕組みが説明されます。',
    '멘델의 유전 법칙과 다윈의 자연 선택설이 통합되어 집단 내 대립유전자 빈도 변화와 진화를 설명합니다.',
    'L’hérédité mendélienne et la sélection darwinienne expliquent ensemble l’évolution adaptative des fréquences alléliques.'
  ]
};

const bioComp = (key, label, detail, anchor, hit, sceneKey = '', zoom = 0.72) => ({ key, label, detail, anchor, hit, sceneKey, zoom });

const BIOLOGY_COMPONENTS = {
  'cell-structure': [
    bioComp('nucleus', ['Nhân & Nhân con DNA', 'Nucleus & Nucleolus', '细胞核与核仁', '細胞核と核小体', '세포핵과 인', 'Noyau et nucléole'], ['Bao bọc bởi màng nhân có lỗ nhân, lưu giữ DNA và điều khiển toàn bộ hoạt động phiên mã, phân chia.', 'Bounded by a porous nuclear envelope, storing genomic DNA and coordinating transcription.', '由带核孔的双层核膜包围，储存遗传物质并调控基因表达。', '核膜孔を備え、DNA の保持と転写制御を担う中枢です。', '핵공이 있는 핵막에 둘러싸여 DNA 저장과 전사를 총괄합니다.', 'Enveloppe nucléaire à pores abritant l’ADN et le nucléole.'], [.5, .48], [.36, .34, .28, .28]),
    bioComp('er', ['Lưới nội chất hạt (RER)', 'Rough ER & Ribosomes', '粗面内质网与核糖体', '粗面小胞体', '거친면 소포체', 'Réticulum rugueux'], ['Hệ thống màng gấp nếp nối liền màng nhân, gắn dày đặc ribosome tổng hợp chuỗi polypeptide.', 'Folded membrane cisternae studded with ribosomes for polypeptide synthesis.', '紧邻细胞核折叠的膜囊，附着核糖体专门合成蛋白质。', '核膜に連なる折り畳み膜にリボソームが付着しタンパク質を合成します。', '핵막에 이어진 막 구조로 리보솜이 붙어 단백질을 합성합니다.', 'Citernes repliées parsemées de ribosomes synthétisant les protéines.'], [.3, .44], [.18, .28, .24, .34]),
    bioComp('golgi', ['Bộ máy Golgi & túi tiết', 'Golgi stacks & vesicles', '高尔基体与分泌囊泡', 'ゴルジ体と分泌小胞', '골지체와 분비 소포', 'Appareil de Golgi'], ['Các túi dẹp xếp chồng nhận protein từ lưới nội chất để hoàn thiện, đóng gói và vận chuyển.', 'Stacked crescent cisternae sorting, glycosylating, and budding secretory vesicles.', '层叠扁平囊泡对蛋白质进行加工、分选与囊泡分泌。', '扁平な層構造でタンパク質を修飾・選別し小胞で運びます。', '납작한 주머니가 층을 이루어 단백질을 가공·포장해 분비합니다.', 'Sacs aplatis triant et emballant les cargaisons en vésicules.'], [.74, .44], [.62, .28, .24, .32]),
    bioComp('mitochondria', ['Ti thể (mào tạo ATP)', 'Cristae Mitochondria (ATP)', '线粒体与 ATP 生成', 'ミトコンドリア', '미토콘드리아 (ATP)', 'Mitochondries (ATP)'], ['Chứa màng trong gấp nếp tạo mào thực hiện hô hấp hiếu khí sản xuất phần lớn ATP.', 'Double-membrane organelles with folded inner cristae generating ATP.', '具有折叠内膜嵴，通过有氧呼吸提供细胞活动所需的 ATP。', '二重膜とひだ状のクリステで大量の ATP を産生します。', '내막 주름(크리스타)에서 산소 호흡으로 ATP를 대량 생산합니다.', 'Membranes à crêtes produisant l’énergie ATP aérobie.'], [.68, .66], [.54, .52, .26, .24]),
    bioComp('membrane', ['Màng sinh chất chọn lọc', 'Cutaway plasma membrane', '半透性细胞质膜', '細胞膜', '선택적 세포막', 'Membrane plasmique'], ['Bao bọc toàn bộ tế bào chất và kiểm soát chặt chẽ trao đổi chất với môi trường ngoài.', 'Encloses cytoplasm and regulates selective nutrient/waste exchange.', '包裹细胞质并选择性控制内外物质交换。', '細胞を包み外界との物質交換を選択的に制御します。', '세포질을 감싸고 물질 출입을 선택적으로 조절합니다.', 'Délimite la cellule et contrôle les échanges sélectifs.'], [.26, .68], [.14, .52, .28, .32])
  ],
  'membrane-osmosis': [
    bioComp('bilayer', ['Lớp kép Phospholipid', 'Phospholipid bilayer', '磷脂双分子层', 'リン脂質二重層', '인지질 이중층', 'Bicouche lipidique'], ['Đầu phosphate ưa nước quay ra ngoài, đuôi axit béo kị nước hướng vào lõi màng tạo lớp khảm động.', 'Outward hydrophilic heads and inward hydrophobic tails form a flexible barrier.', '亲水头部朝外、疏水尾部朝内构成半透流动膜骨架。', '親水性頭部を外に、疎水性尾部を内に向けた流動モザイク膜です。', '친수성 머리가 바깥, 소수성 꼬리가 안쪽을 향하는 유동 모자이크 이중층입니다.', 'Têtes hydrophiles externes et queues hydrophobes internes.'], [.36, .48], [.16, .34, .38, .32]),
    bioComp('channel', ['Kênh Protein Aquaporin', 'Aquaporin water channel', '水通道蛋白', 'アクアポリンチャネル', '아쿠아포린 수송 통로', 'Canal aquaporine'], ['Protein xuyên màng cho phép các phân tử nước khuếch tán nhanh theo chênh lệch thế nước.', 'Transmembrane pore enabling rapid osmotic water passage down the water-potential gradient.', '跨膜蛋白通道使水分子得以高速顺渗透压梯度通过。', '水分子が浸透圧勾配に沿って素早く通過できる膜タンパク質孔です。', '삼투압 기울기를 따라 물 분자가 빠르게 통과하는 막단백질 통로입니다.', 'Pore transmembranaire accélérant la diffusion osmotique de l’eau.'], [.52, .48], [.4, .32, .22, .34]),
    bioComp('glycoprotein', ['Thụ thể Glycoprotein & Cholesterol', 'Glycoproteins & Cholesterol', '糖蛋白与胆固醇', '糖タンパク質とコレステロール', '당단백질과 콜레스테롤', 'Glycoprotéines et cholestérol'], ['Chuỗi carbohydrate nhận diện tế bào còn phân tử cholesterol ổn định tính lỏng của màng.', 'Carbohydrate antennae handle cell recognition while cholesterol stabilizes membrane fluidity.', '糖链负责信号识别，胆固醇分子调节细胞膜流动性。', '糖鎖が細胞認識を担い、コレステロールが膜の流動性を安定化します。', '당 사슬은 세포 인식, 콜레스테롤은 막의 유동성 안정화에 기여합니다.', 'Assurent reconnaissance cellulaire et fluidité membranaire.'], [.22, .34], [.1, .2, .24, .26]),
    bioComp('plantcell', ['Tế bào thực vật co nguyên sinh', 'Plant vacuole & plasmolysis', '植物细胞质壁分离模型', '植物細胞と原形質分離', '식물 세포 원형질 분리', 'Cellule végétale (plasmolyse)'], ['Không bào trương căng trong môi trường nhược trương và co rút tách khỏi thành cellulose khi gặp ưu trương.', 'Vacuole swells in hypotonic solution or pulls the plasma membrane inward during hypertonic plasmolysis.', '直观展示低渗膨胀与高渗条件下原生质层与细胞壁的分离。', '低張で膨らみ、高張で細胞壁から膜が離れる原形質分離を示します。', '저장액에서 팽창하고 고장액에서 세포벽과 분리되는 원형질 분리를 보여줍니다.', 'Montre la turgescence et la plasmolyse selon la concentration.'], [.78, .54], [.64, .3, .26, .46])
  ],
  'enzyme-activity': [
    bioComp('enzyme', ['Phân tử Enzyme & trung tâm hoạt động', 'Enzyme & active cleft', '酶分子与活性中心', '酵素と活性部位', '효소와 활성 부위', 'Enzyme et site actif'], ['Vùng lõm cấu hình bậc ba khớp đặc hiệu cơ chất; biến dạng đỏ gắt khi bị biến tính bởi nhiệt hoặc pH.', 'Sculpted active pocket matches the substrate and denatures crimson under high heat or extreme pH.', '具有特定空间构象的催化口袋，高温或极端 pH 时结构破坏变红失活。', '基質に適合する立体構造を持ち、高温・極端 pH で変性します。', '기질과 결합하는 입체 구조를 가지며 고온이나 극단적 pH에서 변성됩니다.', 'Site actif tridimensionnel vulnérable à la dénaturation.'], [.36, .5], [.2, .3, .32, .42]),
    bioComp('substrate', ['Cơ chất [S] gắn khớp cảm ứng', 'Substrate [S] binding', '底物 [S] 诱导契合', '基質 [S] の結合', '기질 [S] 결합 복합체', 'Substrat [S]'], ['Liên kết vào trung tâm hoạt động hình thành phức hệ Enzyme-Cơ chất tạm thời.', 'Docks cleanly inside the catalytic pocket to form an enzyme-substrate complex.', '紧密嵌入活性中心形成酶-底物过渡复合物。', '活性部位にぴったりはまり酵素-基質複合体を作ります。', '활성 부위에 결합해 일시적인 효소-기질 복합체를 형성합니다.', 'S’ajuste au site actif pour former le complexe transitoire.'], [.54, .44], [.44, .32, .2, .26]),
    bioComp('products', ['Hai phân tử sản phẩm tạo thành', 'Catalyzed products', '催化裂解产物', '反応生成物', '촉매 분해 생성물', 'Produits libérés'], ['Tách khỏi enzyme sau phản ứng trong khi enzyme giữ nguyên vẹn để tiếp tục xúc tác chu kỳ mới.', 'Release after catalysis while the enzyme returns unaltered for the next cycle.', '反应后脱离活性中心，酶恢复原状继续催化下一个底物。', '反応後に生成物として離れ、酵素自体は何度でも再利用されます。', '반응 후 방출되며 효소는 원래 모습으로 돌아가 재사용됩니다.', 'Se détachent après réaction tandis que l’enzyme reste intacte.'], [.76, .48], [.64, .28, .24, .36]),
    bioComp('curve', ['Đường cong hoạt tính theo T & pH', '3D T/pH activity curve', '温度与 pH 活性曲线', '活性ベル曲線', '온도·pH 활성 곡선', 'Courbe d’activité T/pH'], ['Hiển thị điểm hoạt động hiện tại trên đường cong hình chuông với đỉnh tối ưu ở 37 °C và pH 7.', 'Tracks current catalysis rate along the bell-shaped optimum curve (peak near 37 °C, pH 7).', '指示当前温度与 pH 条件在钟形活性曲线上的实时位置。', '最適値（37°C・pH 7付近）を頂点とする活性曲線上の現在位置を示します。', '최적 조건(37°C, pH 7)을 정점으로 하는 종 모양 곡선의 현재 위치를 나타냅니다.', 'Indique le taux actuel sur la courbe en cloche optimale.'], [.5, .24], [.26, .12, .48, .2])
  ],
  'photosynthesis-light': [
    bioComp('stroma', ['Màng kép Lục lạp & Stroma', 'Chloroplast & Stroma', '叶绿体基质 Stroma', '葉緑体ストロマ', '엽록체 스트로마', 'Enveloppe et stroma'], ['Chất nền giàu enzyme của chu trình Calvin sử dụng ATP và NADPH cố định CO₂ thành đường.', 'Matrix hosting Calvin cycle enzymes converting CO₂ using ATP and NADPH.', '富含卡尔文循环酶系的基质，利用光反应产物固定 CO₂ 生成糖类。', 'カルビン回路の酵素群を含み CO₂ を糖へ固定する場です。', '캘빈 회로 효소가 있어 ATP·NADPH로 CO₂를 포도당으로 고정합니다.', 'Matrice hébergeant le cycle de Calvin.'], [.68, .54], [.52, .32, .3, .4]),
    bioComp('thylakoid', ['Các chồng hạt Grana Thylakoid', 'Thylakoid grana stacks', '类囊体基粒柱', 'チラコイドグラナ', '틸라코이드 그라나', 'Empilements thylakoïdes'], ['Màng thylakoid gắn sắc tố diệp lục xếp chồng giúp hấp thụ tối đa ánh sáng cho pha sáng.', 'Chlorophyll-rich coin stacks capturing photons to power light reactions.', '富含叶绿素的类囊体片层叠堆，大幅增加光能吸收面积。', 'クロロフィルを多く含み光化学反応を行う円盤の積み重ねです。', '엽록소가 풍부해 빛에너지를 효율적으로 흡수하는 원반 쌓임 구조입니다.', 'Disques riches en chlorophylle captant les photons.'], [.36, .5], [.2, .32, .32, .36]),
    bioComp('photons', ['Quang phân li nước & thải O₂', 'Light photons & O₂ bubbles', '光解水与 O₂ 气泡', '光量子と O₂ 気泡', '빛 광자와 산소 방출', 'Photolyse et rejet O₂'], ['Năng lượng photon tách H₂O giải phóng khí O₂ thoát ra và cung cấp electron tải năng lượng.', 'Light energy splits water to release O₂ bubbles and energize electron carriers.', '光能裂解水分子释放氧气泡并驱动 ATP 与 NADPH 生成。', '光エネルギーで水を分解し O₂ の泡を発生させます。', '빛에너지로 물을 분해해 O₂ 기포를 방출하고 ATP를 합성합니다.', 'L’énergie lumineuse dissocie H₂O et libère O₂.'], [.36, .26], [.2, .12, .3, .26]),
    bioComp('glucose', ['Sản phẩm đường Glucose (C₆H₁₂O₆)', 'Synthesized Glucose rings', '合成的葡萄糖分子', '合成グルコース分子', '합성된 포도당 육각 고리', 'Molécules de glucose'], ['Hình thành từ pha tối chu trình Calvin nhờ nguồn carbon lấy từ CO₂.', 'Hexose carbohydrate rings assembled in the stroma from fixed CO₂ carbon.', '暗反应固定 CO₂ 后缩合形成的六碳葡萄糖分子。', 'カルビン回路で CO₂ から合成された六炭糖分子です。', '스트로마의 탄소 고정 회로에서 합성된 6탄당 포도당 분자입니다.', 'Sucres hexoses produits par le cycle de Calvin.'], [.74, .34], [.62, .18, .24, .26])
  ],
  'cellular-respiration': [
    bioComp('glycolysis', ['Chất nền & Chu trình Krebs', 'Matrix & Krebs cycle ring', '基质与三羧酸循环', 'マトリックス・クエン酸回路', '기질 및 TCA 회로', 'Matrice et cycle de Krebs'], ['Oxy hóa hoàn toàn pyruvate tạo CO₂ và nạp electron năng lượng cao cho NADH, FADH₂.', 'Oxidizes pyruvate in the mitochondrial matrix, releasing CO₂ and charging NADH/FADH₂.', '在线粒体基质中分解丙酮酸释放 CO₂ 并生成还原氢载体。', 'ミトコンドリア基質で CO₂ を放出し NADH・FADH₂ を作ります。', '미토콘드리아 기질에서 CO₂를 방출하며 NADH·FADH₂를 생성합니다.', 'Oxyde le pyruvate en CO₂ tout en chargeant NADH et FADH₂.'], [.3, .46], [.14, .3, .3, .36]),
    bioComp('cristae', ['Màng trong gấp nếp & chuỗi chuyền e⁻', 'Cristae fold & ETC chain', '内膜嵴与电子传递链', 'クリステと電子伝達系', '크리스타와 전자전달계', 'Crêtes et chaîne respiratoire'], ['Gấp nếp sâu làm tăng diện tích chứa các phức hệ I–IV bơm H⁺ vào xoang gian màng.', 'Deep inner-membrane folds packed with Complexes I–IV pumping protons H⁺.', '深皱褶大幅扩增呼吸酶复合体面积，泵出 H⁺ 建立电化学梯度。', '折り畳まれた内膜に複合体 I〜IV が並び H⁺ 勾配を形成します。', '주름진 내막에 전자전달계 복합체 I~IV가 배열되어 H⁺ 기울기를 만듭니다.', 'Replis internes abritant les complexes I–IV pompant H⁺.'], [.48, .54], [.3, .34, .34, .38]),
    bioComp('synthase', ['Tua-bin xoay ATP Synthase', 'ATP Synthase rotor', 'ATP 合成酶旋转马达', 'ATP 合成酵素モーター', '회전하는 ATP 합성효소', 'Turbine ATP synthase'], ['Dòng proton H⁺ quay ngược qua kênh làm rotor quay tổng hợp hàng loạt ATP từ ADP + Pi.', 'Proton flow spins the catalytic F₀F₁ rotor to phosphorylate ADP + Pi into ATP.', '质子流驱动酶转子高速旋转，源源不断催化生成 ATP。', 'プロトン流が回転モーターを回し ADP から ATP を大量合成します。', '수소 이온 흐름으로 회전자를 돌려 ADP와 인산으로부터 ATP를 합성합니다.', 'Le flux de protons entraîne le rotor produisant l’ATP.'], [.72, .52], [.58, .32, .26, .38]),
    bioComp('atp', ['Bùng nổ phân tử ATP & thải CO₂', 'ATP energy & CO₂ output', '生成的 ATP 与 CO₂', 'ATP と排出 CO₂', '생성된 ATP와 방출 CO₂', 'Flux d’ATP et CO₂'], ['Năng lượng sẵn sàng cho tế bào (~30-32 ATP/glucose) khi đủ O₂ làm chất nhận cuối.', 'Supplies ~30–32 ATP per glucose molecule when O₂ sustains electron transport.', '有氧条件高效生成约 30-32 个 ATP 供生命活动使用。', '酸素充足時に 1 分子のグルコースから約30〜32 ATP を供給します。', '산소가 충분할 때 포도당당 약 30~32개의 ATP를 공급합니다.', 'Fournit ~30–32 ATP par glucose en aérobie.'], [.74, .28], [.62, .14, .24, .24])
  ],
  'mitosis-division': [
    bioComp('membrane', ['Màng nhân & eo thắt tế bào', 'Cell wall/furrow & nuclei', '核膜解体与胞质缢裂', '核膜と細胞質分裂', '핵막 소실과 세포질 분열', 'Enveloppe et sillon de division'], ['Tiêu biến ở kì đầu để lộ NST, rồi thắt lại ở xích đạo thành 2 tế bào con ở kì cuối.', 'Dissolves in prophase then pinches inward during cytokinesis to separate two 2n cells.', '前期核膜解体，末期细胞膜向内缢裂并重建两个子核。', '前期で核膜が消え、終期でくびれて2つの娘細胞に分かれます。', '전기에 핵막이 사라지고 말기에 세포질이 잘록해지며 2개로 나뉩니다.', 'Disparaît en prophase puis étrangle la cellule en télophase.'], [.28, .64], [.14, .46, .28, .34]),
    bioComp('centrosomes', ['Cặp Trung thể hai cực', 'Twin Centrosome poles', '两极中心体星体', '両極の中心体', '양극의 중심체', 'Centrosomes polaires'], ['Nhân đôi và di chuyển về hai cực đối diện làm điểm neo cho hệ thoi vô sắc.', 'Migrate to opposite cell poles to anchor radiating spindle microtubules.', '复制后移向两极，发出星射线组建纺锤体。', '複製後両極へ移動し、紡錘体の起点となります。', '복제 후 양극으로 이동해 방추사 미세소관을 뻗어 냅니다.', 'Migrent aux pôles opposés pour ancrer le fuseau.'], [.18, .48], [.1, .34, .18, .28]),
    bioComp('spindle', ['Thoi phân bào vi ống', 'Mitotic spindle fibers', '有丝分裂纺锤丝', '紡錘糸マイクロチューブ', '방추사 미세소관', 'Fuseau mitotique'], ['Các sợi tơ vô sắc bám vào tâm động kéo chính xác mỗi nhiễm sắc tử về từng cực.', 'Microtubule filaments attach to kinetochores and pull sister chromatids apart evenly.', '附着于着丝粒并在后期精确拉开姐妹染色单体。', '動原体に結合し、後期に姉妹染色分体を均等に引き離します。', '동원체에 붙어 후기에 염색분체를 양극으로 고르게 끌어당깁니다.', 'Microtubules tirant les chromatides sœurs vers chaque pôle.'], [.5, .3], [.28, .18, .44, .24]),
    bioComp('chromosomes', ['Nhiễm sắc thể kép & tâm động', 'Sister chromatids & centromere', '染色体与着丝粒', '染色体と動原体', '염색분체와 동원체', 'Chromosomes et centromère'], ['Xếp thẳng hàng ở mặt phẳng xích đạo tại kì giữa rồi tách đôi thành NST đơn ở kì sau.', 'X-shaped duplicated chromosomes align at metaphase equator and split at anaphase.', '中期排列于赤道面，后期着丝粒分裂各自移向两极。', '中期に赤道面に並び、後期に着糸点で分かれて移動します。', '중기에 적도판에 나란히 배열하고 후기에 두 극으로 분리됩니다.', 'Alignés à l’équateur puis séparés au centromère en anaphase.'], [.5, .52], [.34, .36, .32, .32])
  ],
  'meiosis-gametes': [
    bioComp('tetrad', ['Cặp NST tương đồng (Thể tứ nhiễm)', 'Homologous tetrad pair', '同源染色体四分体', '相同染色体四分子', '상동염색체 2가 염색체', 'Tétrade homologue'], ['Hai NST kép nguồn gốc từ bố (lam) và mẹ (hồng) áp sát nhau ở kì đầu I.', 'Paternal (cyan) and maternal (pink) homologous chromosomes pair during Prophase I.', '来自父母双方的同源染色体在减 I 前期精确配对联会。', '父方・母方の相同染色体が減数第一分裂前期に対合します。', '부계(파랑)와 모계(분홍) 상동염색체가 감수 1분열 전기에 접합합니다.', 'Chromosomes paternel et maternel appariés en prophase I.'], [.26, .48], [.14, .24, .26, .5]),
    bioComp('chiasma', ['Điểm bắt chéo trao đổi đoạn', 'Crossing-over chiasma', '交叉互换重组片段', '乗換えキアズマ', '교차(키아즈마) 부위', 'Chiasma de crossing-over'], ['Hai chromatid khác nguồn trao đổi đoạn tương ứng, tạo tái tổ hợp gen hoàn toàn mới.', 'Non-sister chromatids swap genetic segments, generating recombinant chromosomes.', '非姐妹染色单体交换对应区段形成新的等位基因组合。', '非姉妹染色分体間で一部が交換され遺伝的組換えが起こります。', '비자매 염색분체끼리 일부 구간을 교환해 유전자 재조합이 일어납니다.', 'Échange de segments créant des chromatides recombinées.'], [.3, .62], [.18, .5, .24, .26]),
    bioComp('spindle', ['Chuyển tiếp Giảm phân I → II', 'Meiosis I → II flow', '两次连续分裂桥梁', '減数 I→II 分裂経過', '감수 1→2분열 경로', 'Transition Méiose I → II'], ['Giảm một nửa số lượng NST kép ở lần I rồi tách nhiễm sắc tử ở lần II.', 'Halves chromosome ploidy in Division I then separates chromatids in Division II.', '一次复制后连续分裂两次，使染色体数目减半为 n。', '1回の複製後2回連続して分裂し染色体数が n に半減します。', '1회 복제 후 2회 연속 분열로 염색체 수가 2n에서 n으로 줄어듭니다.', 'Réduit de moitié la ploïdie avant séparation des chromatides.'], [.5, .48], [.38, .36, .24, .26]),
    bioComp('gametes', ['4 Giao tử đơn bội (n) khác nhau', 'Four recombinant gametes (n)', '4 个重组单倍体配子 (n)', '4つの多様な配偶子 (n)', '4개의 재조합 생식세포 (n)', 'Quatre gamètes haploïdes (n)'], ['Mỗi tế bào chỉ mang bộ n NST với sự pha trộn đoạn gene bố - mẹ khác biệt nhau.', 'Four haploid cells carrying distinct combinations of parental and recombinant chromosomes.', '每个配子仅含 n 条染色体，且基因组合彼此各异。', 'それぞれ異なる組換え染色体セット（n）を持つ4つの配偶子です。', '각각 다른 재조합 염색체(n) 조합을 지닌 4개의 생식세포입니다.', 'Quatre cellules à n chromosomes aux allèles brassés.'], [.74, .5], [.58, .22, .3, .56])
  ],
  'dna-structure-replication': [
    bioComp('helix', ['Xoắn kép DNA gốc (3\'-5\' / 5\'-3\')', 'Antiparallel parent DNA helix', '反向平行亲代 DNA 双螺旋', '親 DNA 二重らせん', '모 DNA 이중나선', 'Double hélice mère'], ['Khung đường-phosphate bền vững nối các cặp A=T (2 liên kết H) và G≡C (3 liên kết H).', 'Sugar-phosphate backbones joined by A=T (2 H-bonds) and G≡C (3 H-bonds).', '磷酸-脱氧核糖骨架通过 A=T 与 G≡C 互补氢键维系。', '糖-リン酸骨格が A=T（2重）と G≡C（3重）の水素結合で結ばれます。', '당-인산 골격이 A=T(2중) 및 G≡C(3중) 수소결합으로 연결되어 있습니다.', 'Montants sucre-phosphate liés par paires A=T et G≡C.'], [.22, .5], [.1, .24, .28, .52]),
    bioComp('helicase', ['Enzyme Helicase & chạc ba chữ Y', 'Helicase & Y-shaped fork', '解旋酶与 Y 形复制叉', 'ヘリカーゼと複製フォーク', '헬리케이스와 복제 분기점', 'Hélicase et fourche en Y'], ['Tháo xoắn và bẻ gãy liên kết hydro tách hai mạch khuôn cho quá trình tái bản.', 'Unzips hydrogen bonds at the fork, exposing single-stranded templates.', '打开双链间氢键并推进 Y 形复制叉向前移动。', '水素結合を切り離して2本の鋳型鎖を露出させます。', '이중나선 사이의 수소결합을 끊어 Y자 복제 분기점을 엽니다.', 'Coupe les liaisons H pour exposer les deux matrices.'], [.46, .5], [.36, .34, .2, .32]),
    bioComp('leading', ['Mạch dẫn tổng hợp liên tục 5\'→3\'', 'Leading strand DNA Pol', '前导链连续合成酶', 'リーディング鎖連続合成', '선도 가닥 연속 합성', 'Brin précoce continu'], ['DNA polymerase trượt cùng chiều tháo xoắn tổng hợp liên tục mạch con mới.', 'DNA polymerase follows the fork smoothly along the 3\'→5\' template.', '沿解旋方向连续不断合成完整的前导新链。', 'フォークの進行方向に沿って連続的に新生鎖を合成します。', '복제 분기점 진행 방향과 같은 쪽으로 연속 합성됩니다.', 'Synthétisé en continu dans le sens d’ouverture.'], [.64, .32], [.5, .18, .28, .24]),
    bioComp('lagging', ['Mạch ra chậm & đoạn Okazaki', 'Lagging Okazaki fragments', '后随链与冈崎片段', 'ラギング鎖と岡崎フラグメント', '지연 가닥과 오카자키 절편', 'Brin retardé (Okazaki)'], ['Tổng hợp gián đoạn ngược chiều chạc ba thành từng đoạn Okazaki rồi nối bằng DNA ligase.', 'Synthesized in short discontinuous Okazaki segments away from the fork and sealed by ligase.', '反向分段合成多个短小的冈崎片段，再由 DNA 连接酶连接成完整链。', '逆向きに不連続な岡崎フラグメントを合成しリガーゼで連結します。', '반대 방향으로 오카자키 절편들을 불연속 합성한 뒤 리가아제로 연결합니다.', 'Synthèse discontinue par courts fragments d’Okazaki reliés ensuite.'], [.64, .68], [.5, .56, .28, .24]),
    bioComp('daughter', ['Hai phân tử DNA con bán bảo toàn', 'Two daughter DNA duplexes', '两条半保留子代 DNA', '半保存的娘 DNA 2本', '반보존적 딸 DNA 2분자', 'Deux hélices filles'], ['Mỗi phân tử DNA mới giữ nguyên một mạch cũ của mẹ và mang một mạch mới tổng hợp.', 'Each daughter molecule pairs one original template strand with one new strand.', '两条子代 DNA 分子均保留一条母链、拥有一条新生链且序列完全相同。', '親鎖1本と新生鎖1本の組合せからなる同一配列の2分子が完成します。', '각 딸 DNA는 모가닥 1개와 새로 합성된 가닥 1개로 이루어집니다.', 'Chaque hélice conserve un brin parental et un brin néoformé.'], [.82, .5], [.7, .24, .22, .52])
  ],
  'transcription-rna': [
    bioComp('dnaFork', ['Bóng phiên mã DNA khuôn 3\'→5\'', 'DNA Transcription bubble', 'DNA 局部转录泡', '転写バブル DNA', 'DNA 전사 거품', 'Bulle de transcription'], ['Hai mạch DNA tách cục bộ để lộ mạch khuôn mang bộ ba mã gốc cho RNA polymerase đọc.', 'Locally separated DNA duplex exposing the 3\'→5\' template strand.', '在基因起始处局部解旋暴露出 3\'→5\' 模板链供转录读取。', '局所的にほどけた DNA が 3\'→5\' 鋳型鎖を露出させます。', 'DNA가 부분적으로 열려 3\'→5\' 주형 가닥이 드러납니다.', 'Double hélice ouverte localement exposant le brin matrice.'], [.28, .48], [.12, .32, .3, .34]),
    bioComp('polymerase', ['Enzyme RNA Polymerase', 'RNA Polymerase enzyme', 'RNA 聚合酶全酶', 'RNA ポリメラーゼ', 'RNA 중합효소 복합체', 'ARN Polymérase'], ['Thực hiện cả tháo xoắn lẫn nối dài ribonucleotide tạo phân tử tiền mRNA mà không cần mồi.', 'Unwinds DNA locally and catalyzes 5\'→3\' phosphodiester bonds without a primer.', '自主解旋并逐一催化连接核糖核苷酸合成单链 RNA。', 'プライマー不要で DNA をほどきつつ RNA を 5\'→3\' に伸長します。', '프라이머 없이 DNA를 풀고 5\'→3\' 방향으로 RNA를 합성합니다.', 'Ouvre l’ADN et polymérise l’ARN 5\'→3\' sans amorce.'], [.5, .48], [.38, .3, .24, .34]),
    bioComp('pairs', ['Khớp bổ sung A→U, T→A, G↔C', 'A→U / T→A base pairing', '碱基配对 A→U 与 T→A', '相補対合 A→U・T→A', '상보적 결합 A→U, T→A', 'Appariement A→U, T→A'], ['Trong phiên mã không có Thymine (T); Adenine trên DNA khuôn bắt cặp với Uracil (U).', 'Uracil pairs opposite template Adenine instead of Thymine during RNA synthesis.', 'RNA 链中使用尿嘧啶 (U) 与 DNA 模板链的腺嘌呤 (A) 互补配对。', 'DNA 鋳型の A に対して RNA では T の代わりに U が対合します。', '주형 DNA의 A에 대해 RNA에서는 T 대신 우라실(U)이 결합합니다.', 'L’uracile U s’apparie à l’adénine A du brin matrice.'], [.5, .64], [.36, .52, .26, .24]),
    bioComp('mrna', ['Chuỗi đơn mRNA rời khuôn', 'Emerging mRNA transcript', '新生单链 mRNA', '新生一本鎖 mRNA', '합성된 단일 가닥 mRNA', 'Brin ARNm émergent'], ['Mang thông tin di truyền hoàn chỉnh rời khỏi nhân tế bào hướng tới ribosome.', 'Leaves the DNA template intact to deliver genetic codons to ribosomes.', '脱离 DNA 模板链后经核孔进入细胞质指导蛋白质翻译。', '鋳型を離れて核膜孔から細胞質のリボソームへ向かいます。', 'DNA 주형에서 떨어져 나와 세포질의 리보솜으로 이동합니다.', 'Quitte la matrice ADN pour rejoindre les ribosomes.'], [.74, .68], [.56, .52, .3, .28])
  ],
  'translation-ribosome': [
    bioComp('mrnaTrack', ['Sợi mRNA mang các codon 5\'→3\'', 'mRNA codon track', 'mRNA 密码子链', 'mRNA コドン鎖', 'mRNA 코돈 가닥', 'Piste ARNm à codons'], ['Chứa chuỗi các bộ ba mã sao kế tiếp bắt đầu từ AUG và kết thúc ở UAA/UAG/UGA.', 'Linear transcript carrying triplet codons read sequentially 5\'→3\'.', '携带从 AUG 到终止密码子的连续三联体遗传密码。', '5\'→3\' に並ぶコドン列が翻訳の設計図となります。', '5\'→3\' 방향의 코돈 서열을 담은 설계도 가닥입니다.', 'Porte la séquence de codons lue de 5\' vers 3\'.'], [.5, .68], [.16, .56, .68, .22]),
    bioComp('ribosome', ['Ribosome (tiểu phần 60S & 40S)', 'Ribosome (60S & 40S)', '核糖体大小亚基', 'リボソーム大小亜基', '리보솜 대·소단위체', 'Ribosome 60S / 40S'], ['Tạo các khoang A, P, E giữ đúng vị trí codon - anticodon và xúc tác hình thành liên kết peptide.', 'Large and small subunits clamp mRNA and catalyze peptide bonds across A/P/E sites.', '大小亚基夹紧 mRNA，并在 A、P、E 位点有序推进催化肽键连接。', '大・小サブユニットが mRNA を挟みペプチド結合を触媒します。', '대·소단위체가 mRNA를 감싸고 펩타이드 결합을 촉매합니다.', 'Sous-unités 60S/40S catalysant les liaisons peptidiques.'], [.5, .52], [.34, .34, .32, .34]),
    bioComp('trna', ['tRNA mang Anticodon & Amino acid', 'tRNA shuttle & amino acid', 'tRNA 运载氨基酸', 'tRNA とアミノ酸', 'tRNA와 아미노산 운반', 'ARNt et acide aminé'], ['Nhận diện đặc hiệu codon trên mRNA để đưa đúng amino acid vào vị trí tổng hợp.', 'Matches mRNA codon via complementary anticodon to deliver the specific amino acid.', '一端反密码子配对识别，另一端准确携带对应氨基酸。', 'アンチコドンがコドンと合致した時だけアミノ酸を引き渡します。', '안티코돈 상보 결합으로 알맞은 아미노산을 정확히 전달합니다.', 'Livre l’acide aminé correspondant grâce à son anticodon.'], [.74, .46], [.6, .3, .24, .32]),
    bioComp('polypeptide', ['Chuỗi xoắn Polypeptide đang dài ra', 'Growing Polypeptide helix', '伸长的多肽链', '伸長・折りたたみポリペプチド', '신장 중인 폴리펩타이드', 'Chaîne polypeptidique'], ['Chuỗi amino acid nối dài ra khỏi rãnh thoát rồi cuộn xoắn tạo cấu trúc không gian của protein.', 'Elongating chain of color-coded amino acids coiling as it leaves the ribosome tunnel.', '从核糖体出口通道延伸并折叠形成具生物活性的立体构象。', 'リボソームのトンネルから出たアミノ酸鎖が立体構造へ折りたたまれます。', '리보솜 통로에서 나온 아미노산 사슬이 접혀 기능성 단백질이 됩니다.', 'Chaîne d’acides aminés se repliant à la sortie du ribosome.'], [.52, .24], [.36, .1, .32, .26])
  ],
  'operon-lac': [
    bioComp('regulatory', ['Gene điều hòa lacI & Allolactose', 'lacI & Allolactose inducer', '调节基因与诱导物乳糖', '調節遺伝子と誘導物質', '조절 유전자와 유도물질', 'Gène lacI & Inducteur'], ['Gene lacI tạo protein ức chế; khi có lactose, chất cảm ứng gắn làm biến đổi cấu hình protein này.', 'Allolactose inducer binds the lacI repressor, detaching it from the operator.', '有乳糖时诱导物结合阻遏蛋白使其变构失活并从操纵区脱落。', 'ラクトースが結合するとリプレッサーの立体構造が変わり離脱します。', '젖당이 결합하면 억제 단백질의 입체 구조가 바뀌어 작동부위에서 떨어집니다.', 'L’inducteur déforme le répresseur pour libérer l’opérateur.'], [.22, .4], [.1, .22, .26, .42]),
    bioComp('operator', ['Vùng P - O (Khởi động & Vận hành)', 'Promoter (P) & Operator (O)', '启动子 P 与操纵子 O', 'プロモーター P・オペレーター O', '프로모터 P·작동부위 O', 'Promoteur P et Opérateur O'], ['Công tắc bật/tắt phiên mã của cả cụm operon tùy thuộc protein ức chế có bám vào vùng O hay không.', 'Molecular switch governing whether RNA polymerase can pass across the DNA track.', '控制 RNA 聚合酶能否顺利通行进行转录的分子开关。', 'RNA ポリメラーゼが通過できるかどうかを制御するスイッチ部位です。', 'RNA 중합효소의 진행 여부를 결정하는 분자 스위치 부위입니다.', 'Interrupteur génétique bloqué ou libre selon le répresseur.'], [.42, .56], [.28, .4, .26, .3]),
    bioComp('genes', ['Cụm gene cấu trúc lacZ - lacY - lacA', 'Structural genes Z - Y - A', '结构基因 Z-Y-A', '構造遺伝子 Z・Y・A', '구조 유전자 Z·Y·A', 'Gènes Z, Y, A et ARN Pol'], ['Được RNA polymerase phiên mã đồng thời tạo ra một mRNA chung mang thông tin của cả 3 gene.', 'Co-transcribed together into polycistronic mRNA whenever operator O is open.', '操纵区解锁后由 RNA 聚合酶一次性协同转录三个酶基因。', 'スイッチが開くと3つの構造遺伝子が一斉に転写されます。', '작동부위가 열리면 RNA 중합효소가 세 유전자를 한꺼번에 전사합니다.', 'Transcrits ensemble en un seul ARNm polycistronique.'], [.68, .56], [.52, .4, .32, .3]),
    bioComp('enzymes', ['Enzyme phân giải Lactose tạo ra', 'Synthesized Lactase enzymes', '表达产生的乳糖分解酶', '合成された分解酵素', '합성된 젖당 분해 효소', 'Enzymes lactases produites'], ['Các phân tử enzyme β-galactosidase, permease cắt nhỏ đường lactose cung cấp năng lượng cho E. coli.', 'Expressed enzyme spheres breaking down lactose when glucose is low.', '翻译产生的酶群迅速催化水解体内的乳糖分子。', '生成された酵素が菌体内のラクトースを効率よく分解します。', '합성된 효소들이 세포 내 젖당을 빠르게 분해합니다.', 'Enzymes découpant le lactose en sucres simples.'], [.78, .28], [.62, .12, .26, .26])
  ],
  'cardiac-circulation': [
    bioComp('heart', ['Trái tim 4 ngăn & Hệ van tim', '4-Chamber Heart & Valves', '四腔心脏与瓣膜', '4部屋の心臓と弁', '4심방·심실 심장과 판막', 'Cœur à 4 cavités'], ['Tâm nhĩ thu rồi tâm thất thu nhịp nhàng theo tần số tim, giữ máu chảy một chiều.', 'Rhythmic atrial and ventricular contraction pumping blood unidirectionally through four chambers.', '左右心房心室及瓣膜协同搏动，维持血液严格单向流动。', '4つの部屋と弁が協調して血液を一方向へ送り出します。', '심방과 심실, 판막이 박동하며 혈액을 한 방향으로만 흐르게 합니다.', 'Contraction rythmique propulsant le sang à sens unique.'], [.5, .5], [.36, .34, .28, .32]),
    bioComp('pulmonary', ['Vòng tuần hoàn phổi (Tiểu tuần hoàn)', 'Pulmonary capillary loop', '肺循环与氧合毛细血管', '肺循環ループ', '폐순환 (소순환)', 'Boucle pulmonaire'], ['Máu xanh nghèo O₂ từ thất phải lên mao mạch phổi nhả CO₂, nhận O₂ trở thành máu đỏ tươi.', 'Right ventricle routes deoxygenated blood through lungs to re-oxygenate.', '右心室将缺氧静脉血泵入肺泡毛细血管换气变为富氧动脉血。', '右心室からの静脈血が肺毛細血管で酸素化されて左心房へ戻ります。', '우심실에서 나온 정맥혈이 폐 모세혈관에서 산소를 받아 좌심방으로 돌아옵니다.', 'Oxygène le sang veineux au niveau des poumons.'], [.5, .24], [.28, .1, .44, .24]),
    bioComp('systemic', ['Vòng tuần hoàn cơ thể (Đại tuần hoàn)', 'Systemic arterial-venous loop', '体循环毛细血管网', '体循環ループ', '체순환 (대순환)', 'Boucle systémique'], ['Động mạch chủ đưa máu đỏ giàu O₂ từ thất trái đi nuôi toàn bộ mô cơ quan rồi thu máu tĩnh mạch về nhĩ phải.', 'Left ventricle propels oxygenated blood via the aorta to all body capillary beds.', '左心室泵出的富氧血经主动脉流遍全身组织交换后回流右心房。', '左心室から大動脈を通じて全身組織へ酸素と栄養を届けます。', '좌심실에서 나온 동맥혈이 온몸 모세혈관에 산소를 공급한 뒤 우심방으로 돌아옵니다.', 'Distribue le sang oxygéné à tout l’organisme via l’aorte.'], [.5, .76], [.26, .62, .48, .26]),
    bioComp('ecg', ['Đồ thị điện tâm đồ ECG (P-QRS-T)', 'Live 3D ECG waveform', '实时心电图波群', 'リアルタイム心電図', '실시간 심전도 ECG', 'Tracé ECG en direct'], ['Hiển thị xung điện khử cực tâm nhĩ (sóng P), tâm thất (phức bộ QRS) và tái cực (sóng T) theo nhịp bpm.', 'Real-time electrical trace synchronized with atrial and ventricular contraction beats.', '随心跳频率同步跳动的心电波形，反映心肌电活动周期。', '心拍数と同期して心房・心室の電気興奮波形を表示します。', '심박수와 동기화된 심전도 P-QRS-T 파형을 표시합니다.', 'Courbe électrique synchronisée avec chaque battement cardiaque.'], [.8, .48], [.66, .34, .24, .28])
  ],
  'lung-gas-exchange': [
    bioComp('airways', ['Khí quản sụn vòng & Phế quản', 'Trachea rings & bronchi', '软骨环气管与支气管', '気管軟骨輪と気管支', '연골 고리 기관과 기관지', 'Trachée et bronches'], ['Các vòng sụn chữ C giữ đường dẫn khí luôn mở rộng khi không khí ra vào nhanh.', 'C-shaped cartilage rings reinforce airway patency during deep inhalation.', '软骨环支撑气管防止塌陷，分支进入左右肺叶。', 'C字型軟骨輪が呼吸中の気道閉塞を防ぎます。', '연골 고리가 공기가 드나들 때 기도가 찌그러지지 않게 지탱합니다.', 'Anneaux cartilagineux maintenant les voies aériennes ouvertes.'], [.42, .26], [.3, .12, .24, .28]),
    bioComp('lungs', ['Hai lá phổi giãn nở đàn hồi', 'Elastic lungs & lobes', '左右肺叶扩张收缩', '伸縮する左右の肺葉', '탄성 확장하는 좌우 폐', 'Poumons élastiques'], ['Thay đổi thể tích nhịp nhàng theo áp suất âm lồng ngực và độ sâu hít thở.', 'Expand and recoil passively with thoracic pressure changes set by breathing depth.', '随胸腔负压周期舒缩，吸入新鲜空气并排出二氧化碳。', '胸腔圧の変化に合わせて膨張・収縮を繰り返します。', '흉강 압력 변화에 따라 탄성적으로 팽창과 수축을 반복합니다.', 'Se dilatent et se rétractent au rythme ventilatoire.'], [.36, .48], [.18, .3, .36, .38]),
    bioComp('diaphragm', ['Cơ hoành co hạ lồng ngực', 'Muscular diaphragm dome', '膈肌穹顶升降', '横隔膜ドーム', '횡격막 근육', 'Diaphragme musculaire'], ['Co làm hạ vòm hoành khi hít vào để hút khí, dãn đẩy lên khi thở ra.', 'Flattens downward to draw air in on inhalation and rises to exhale.', '吸气时收缩下移增大胸腔容积，呼气时回弹上升。', '吸気時に下がって空気を引き込み、呼気時に押し上げます。', '들숨 시 아래로 내려가 공기를 들이마시고 날숨 시 올라갑니다.', 'S’abaisse à l’inspiration et remonte à l’expiration.'], [.36, .74], [.18, .64, .36, .2]),
    bioComp('alveoli', ['Cụm Phế nang & Mao mạch cắt lớp', 'Magnified Alveolus & Capillary', '放大肺泡与毛细血管换气', '拡大肺胞・毛細血管', '확대 폐포와 모세혈관', 'Alvéole agrandie & capillaire'], ['Quan sát phân tử O₂ xanh ngọc khuếch tán vào hồng cầu và CO₂ xanh lam thoát ra phế nang.', 'Magnified gas-exchange sac showing O₂ entering erythrocytes and CO₂ exiting.', '清晰展现肺泡壁处氧气入血与二氧化碳排出的双向气体扩散。', '肺胞壁を介して O₂ が赤血球へ、CO₂ が肺胞へ拡散する様子を見せます。', '폐포벽에서 O₂가 혈액으로, CO₂가 폐포로 확산하는 모습을 보여줍니다.', 'Montre la diffusion d’O₂ vers les hématies et le rejet de CO₂.'], [.78, .5], [.64, .28, .26, .42])
  ],
  'reflex-arc-synapse': [
    bioComp('receptor', ['Thụ thể cảm giác & Sợi hướng tâm', 'Sensory receptor & afferent', '感受器与传入神经纤维', '受容器と感覚神経', '감각 수용기와 구심성 뉴런', 'Récepteur et voie sensitive'], ['Tiếp nhận kích thích (vượt ngưỡng ≥ 20%) phát xung điện truyền vào sừng sau tủy sống.', 'Detects supra-threshold stimuli and conducts sensory action potentials toward the spinal cord.', '感受外部刺激并在达到阈值后向脊髓传入神经冲动。', '閾値以上の刺激を受けると脊髄へ向けて活動電位を発生させます。', '역치 이상의 자극을 감지해 척수로 활동 전위를 보냅니다.', 'Génère l’influx dès que le stimulus dépasse le seuil.'], [.2, .64], [.1, .46, .26, .32]),
    bioComp('spinal', ['Tủy sống (Chất xám chữ H)', 'Spinal Cord H-gray matter', '脊髓蝴蝶形灰质中枢', '脊髄灰白質（H型）', '척수 H형 회색질 중추', 'Moelle épinière (corne H)'], ['Neuron trung gian xử lý nhanh tín hiệu phản xạ không điều kiện để cơ thể phản ứng kịp thời.', 'Dorsal and ventral horns route rapid spinal interneuron reflexes before conscious cortex awareness.', '脊髓灰质中间神经元快速整合信号并触发保护性运动反射。', '脊髄の介在ニューロンが痛みの自覚より先に迅速な防御反射を処理します。', '척수 회색질의 연합 뉴런이 자극을 신속히 처리해 반사를 일으킵니다.', 'La substance grise coordonne le réflexe médullaire instantané.'], [.44, .32], [.3, .16, .28, .3]),
    bioComp('synapse', ['Khe Synapse hóa học phóng đại', 'Magnified chemical synapse', '放大化学突触间隙', '拡大化学シナプス', '확대 화학 시냅스', 'Synapse chimique agrandie'], ['Túi synapse giải phóng chất dẫn truyền khuếch tán một chiều qua khe gắn vào thụ thể màng sau.', 'Vesicles exocytose neurotransmitter spheres across the synaptic cleft to postsynaptic receptors.', '囊泡释放化学递质跨越突触间隙激活后膜受体，确保单向传递。', '前膜から神経伝達物質が放出され一方向伝達が保証されます。', '시냅스 소포에서 방출된 신경전달물질이 한 방향으로 신호를 전달합니다.', 'Les vésicules libèrent les neurotransmetteurs à travers la fente.'], [.78, .3], [.64, .14, .26, .3]),
    bioComp('effector', ['Neuron vận động & Cơ bắp co rút', 'Motor neuron & muscle', '传出神经与效应器肌肉', '運動ニューロンと筋肉', '원심성 뉴런과 근육 반응', 'Motoneurone et muscle'], ['Nhận xung li tâm làm sợi cơ co giật đáp ứng theo mức độ kích thích và chất dẫn truyền.', 'Receives motor action potentials and contracts muscle fibers in proportion to synaptic gain.', '接收传出神经冲动产生相应强度的肌肉收缩反应。', '運動ニューロンの指令を受けて筋線維が収縮します。', '운동 뉴런의 신호를 받아 근육 섬유가 수축 반응을 일으킵니다.', 'Contracte la fibre musculaire à réception de l’influx moteur.'], [.76, .66], [.62, .48, .26, .34])
  ],
  'mendel-natural-selection': [
    bioComp('population', ['Quần thể kiểu gen (AA, Aa, aa)', 'Population phenotypes (25)', '25个体表型矩阵 (AA/Aa/aa)', '集団の表現型分布', '집단 표현형 개체군', 'Population phénotypique'], ['Các cá thể mang kiểu gen đồng hợp trội (lục), dị hợp (lam) và đồng hợp lặn (vàng) phân bố ngẫu nhiên.', 'Organism cluster color-coded by AA (emerald), Aa (cyan), and aa (amber) genotypes.', '以绿（AA）、蓝（Aa）、黄（aa）直观展示群体基因型组成动态。', 'AA（緑）・Aa（青）・aa（黄）の個体割合を群体で可視化します。', 'AA(초록), Aa(파랑), aa(주황) 유전자형 개체 비율을 입체로 보여줍니다.', 'Individus codés par génotype AA, Aa et aa.'], [.36, .48], [.16, .24, .38, .5]),
    bioComp('predator', ['Áp lực chọn lọc tự nhiên s', 'Natural selection filter s', '自然选择压力场 s', '自然選択圧フィルター s', '자연 선택압 필터 s', 'Pression sélective s'], ['Đào thải dần các cá thể aa kém thích nghi khi hệ số s tăng, làm biến đổi cấu trúc di truyền.', 'Applies fitness penalty s against aa phenotypes, driving directional allele evolution.', '选择压 s 增大时优先淘汰不适应的 aa 个体，定向改变基因频率。', '選択圧 s が高いほど不利な aa 個体が淘汰されやすくなります。', '선택압 s가 높을수록 불리한 aa 개체가 도태되어 빈도가 바뀝니다.', 'Réduit la survie des individus aa au profit de l’allèle A.'], [.36, .76], [.16, .64, .38, .18]),
    bioComp('alleles', ['Cột tần số p²AA : 2pqAa : q²aa', 'Genotype histogram bars', '基因型比例柱状图', '遺伝子型割合バー', '유전자형 빈도 막대', 'Histogramme génotypique'], ['Cập nhật tự động theo định luật Hardy-Weinberg sau n thế hệ chọn lọc.', 'Live 3D bars showing exact p²AA, 2pqAa, and q²aa percentages after n generations.', '实时计算并对比经历 n 代选择后的基因型比例分布。', 'n 世代の自然選択後に達成される各遺伝子型割合を3D棒グラフで示します。', 'n세대 선택 후의 정확한 p²AA, 2pqAa, q²aa 비율을 막대로 표시합니다.', 'Barres 3D indiquant AA, Aa et aa après n générations.'], [.74, .46], [.6, .24, .26, .46]),
    bioComp('trend', ['Đồ thị biến thiên alen p qua n thế hệ', 'Allele curve across n gens', '多代基因频率曲线', '世代間の頻度推移グラフ', '세대별 대립유전자 추이 곡선', 'Évolution de p sur n générations'], ['Biểu diễn tốc độ tiến hóa làm alen trội A tăng nhanh lúc đầu rồi chậm dần khi alen a lặn ẩn trong Aa.', 'Plots allele frequency p rising rapidly then tapering as rare recessive a hides inside Aa carriers.', '显示等位基因 p 随世代增长曲线及隐性基因藏身杂合子引起的拖尾效应。', '世代を重ねるにつれて p が上昇し、希少な a が Aa 内に残存する様子を描きます。', '세대를 거치며 p가 증가하다가 이형접합체 Aa 속에 숨은 a 때문에 완만해지는 곡선입니다.', 'Courbe illustrant la montée de p puis la persistance de a chez Aa.'], [.74, .76], [.58, .66, .28, .2])
  ]
};
