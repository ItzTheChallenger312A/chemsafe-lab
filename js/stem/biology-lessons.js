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
      'Quan sát nhân tế bào, ti thể, lưới nội chất, bộ máy Golgi và màng sinh chất trong không gian 3D.',
      'Inspect nucleus, mitochondria, ER, Golgi apparatus, and plasma membrane in 3D.',
      '三维观察细胞核、线粒体、内质网、高尔基体与细胞膜的分工协作。',
      '細胞核、ミトコンドリア、小胞体、ゴルジ体、細胞膜の働きを3Dで観察します。',
      '세포핵, 미토콘드리아, 소포체, 골지체, 세포막의 구조와 기능을 3D로 살펴봅니다.',
      'Observez le noyau, les mitochondries, le réticulum, l’appareil de Golgi et la membrane en 3D.'
    ],
    explanation: [
      'Tế bào là đơn vị cấu trúc và chức năng cơ bản của mọi sinh vật. Tế bào nhân thực có nhân chứa vật chất di truyền DNA có màng nhân bao bọc cùng các bào quan có màng như ti thể (tạo ATP), lưới nội chất và bộ máy Golgi.',
      'The cell is the fundamental structural and functional unit of life. Eukaryotic cells organize DNA inside a membrane-bound nucleus alongside specialized organelles like mitochondria, ER, and Golgi.',
      '细胞是生物体结构和功能的基本单位。真核细胞具有核膜包被的细胞核以及线粒体、内质网、高尔基体等膜性细胞器。',
      '細胞は生命の基本単位です。真核細胞には核膜に包まれた核と、ミトコンドリア・小胞体・ゴルジ体などの細胞小器官があります。',
      '세포는 생물의 기본 단위입니다. 진핵세포는 핵막으로 둘러싸인 핵과 미토콘드리아·소포체·골지체 같은 막성 소기관을 가집니다.',
      'La cellule est l’unité de base du vivant. La cellule eucaryote possède un noyau délimité par une enveloppe et des organites spécialisés.'
    ],
    params: [
      { label: ['Độ phóng đại quan sát', 'Microscope zoom', '观察放大倍率', '観察倍率', '관찰 배율', 'Grossissement'], min: 100, max: 1000, step: 50, value: 400, unit: '×', digits: 0 },
      { label: ['Hoạt tính trao đổi chất', 'Metabolic activity', '代谢活性', '代謝活性', '대사 활성도', 'Activité métabolique'], min: 0.2, max: 1.5, step: 0.05, value: 1.0, unit: '1', digits: 2 }
    ],
    metrics: [
      { label: ['Đường kính tế bào TB', 'Cell diameter', '细胞直径', '細胞直径', '세포 지름', 'Diamètre cellulaire'], unit: 'μm', digits: 1, calc: (p, v) => 22 + 4 * v[1] },
      { label: ['Nhịp tổng hợp ATP', 'ATP synthesis rate', 'ATP 合成速率', 'ATP 合成速度', 'ATP 합성률', 'Taux de synthèse ATP'], unit: '%', digits: 0, calc: (p, v) => v[1] * 68 },
      { label: ['Độ phân giải hiển thị', 'Detail resolved', '可见分辨率', '解像度指標', '해상도 지표', 'Détail résolu'], unit: '%', digits: 0, calc: (p, v) => Math.min(100, 20 + (v[0] / 1000) * 80) }
    ],
    quiz: [
      {
        question: [
          'Bào quan nào được ví như "nhà máy năng lượng" chuyên tổng hợp ATP cho tế bào nhân thực?',
          'Which organelle acts as the ATP-producing "powerhouse" of a eukaryotic cell?'
        ],
        options: [
          ['Ti thể', 'Mitochondrion'],
          ['Bộ máy Golgi', 'Golgi apparatus'],
          ['Trung thể', 'Centrosome']
        ],
        answer: 0,
        explanation: [
          'Ti thể thực hiện hô hấp tế bào hiếu khí, chuyển hóa năng lượng trong chất hữu cơ thành phần lớn ATP cung cấp cho tế bào.',
          'Mitochondria carry out aerobic cellular respiration to generate the majority of cellular ATP.'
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
      'Thay đổi nồng độ dung dịch ngoài để quan sát thẩm thấu nước qua lớp kép phospholipid và kênh protein.',
      'Adjust external solute concentration to observe water osmosis, turgor, and plasmolysis.',
      '调节胞外溶质浓度，观察水分子经磷脂双分子层与通道蛋白的渗透及质壁分离。',
      '細胞外の溶質濃度を変え、水の浸透、膨圧、原形質分離を観察します。',
      '세포 밖 용질 농도를 조절해 물의 삼투, 팽압, 원형질 분리를 관찰합니다.',
      'Modifiez la concentration externe pour observer osmose, turgescence et plasmolyse.'
    ],
    explanation: [
      'Nước khuếch tán thụ động (thẩm thấu) qua màng bán thấm từ nơi có thế nước cao (nhược trương) sang nơi có nồng độ chất tan cao hơn (ưu trương). Trong môi trường ưu trương, tế bào thực vật mất nước làm màng sinh chất co tách khỏi thành tế bào (co nguyên sinh).',
      'Water diffuses passively by osmosis from lower to higher solute concentration. In hypertonic solutions, plant cells lose water and the membrane pulls away from the cell wall (plasmolysis).',
      '水分子顺水势梯度经半透膜被动渗透至高渗区。在强高渗溶液中，植物细胞失水导致原生质层与细胞壁分离（质壁分离）。',
      '水は溶質濃度の低い方から高い方へ浸透します。高張液では植物細胞が水を失い、原形質分離が起こります。',
      '물은 용질 농도가 낮은 곳에서 높은 곳으로 삼투 이동합니다. 고장액에서 식물 세포는 물을 잃어 원형질 분리가 일어납니다.',
      'L’eau diffuse par osmose vers le milieu le plus concentré : en milieu hypertonique, la cellule végétale subit la plasmolyse.'
    ],
    params: [
      { label: ['Nồng độ chất tan ngoài', 'External solute conc.', '胞外溶质浓度', '外液濃度', '외부 용질 농도', 'Concentration externe'], min: 0.1, max: 2.0, step: 0.05, value: 0.9, unit: '%', digits: 2 },
      { label: ['Mật độ kênh aquaporin', 'Aquaporin channels', '水通道蛋白密度', 'アクアポリン密度', '아쿠아포린 밀도', 'Densité aquaporines'], min: 0.4, max: 1.6, step: 0.1, value: 1.0, unit: '1', digits: 1 }
    ],
    metrics: [
      { label: ['Áp suất thẩm thấu ngoài', 'Osmotic pressure', '渗透压', '浸透圧', '삼투압', 'Pression osmotique'], unit: 'kPa', digits: 0, calc: (p, v) => v[0] * 420 },
      { label: ['Thể tích không bào', 'Vacuole volume', '液泡体积', '液胞体積', '액포 부피', 'Volume vacuolaire'], unit: '%', digits: 0, calc: (p, v) => Math.max(38, Math.min(128, 100 - (v[0] - 0.9) * 52)) },
      { label: ['Tốc độ trao đổi nước', 'Water flux rate', '水通量速率', '水透過速度', '물 이동 속도', 'Flux hydrique'], unit: '1', digits: 2, calc: (p, v) => Math.abs(v[0] - 0.9) * v[1] * 1.4 }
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
      'Quan sát cơ chất gắn vào trung tâm hoạt động của enzyme và hiện tượng biến tính khi quá nóng hoặc sai pH.',
      'Observe substrate lock-and-key binding and enzyme denaturation under extreme temperature or pH.',
      '观察底物与酶活性中心结合过程，以及高温或极端 pH 引起的酶变性失活。',
      '基質と酵素の活性部位の結合、高温や極端な pH による変性を観察します。',
      '기질과 효소 활성 부위의 결합 및 고온·극단적 pH에서의 변성을 관찰합니다.',
      'Observez la liaison substrat-site actif et la dénaturation thermique ou acido-basique.'
    ],
    explanation: [
      'Enzyme là chất xúc tác sinh học có bản chất chủ yếu là protein, giúp giảm năng lượng hoạt hóa của phản ứng. Mỗi enzyme có nhiệt độ tối ưu (khoảng 35-40 °C ở người) và pH tối ưu; vượt quá ngưỡng này cấu trúc không gian bị biến tính làm mất hoạt tính.',
      'Enzymes are protein biocatalysts that lower activation energy. Activity peaks near an optimum temperature and pH; beyond those limits, thermal or pH denaturation unfolds the active site.',
      '酶是能降低反应活化能的生物催化剂。酶在最适温度和最适 pH 下活性最高，超出范围会导致空间结构变性而失活。',
      '酵素は活性化エネルギーを下げる生体触媒です。最適温度と最適 pH で活性が最大となり、それを超えると立体構造が変性します。',
      '효소는 활성화 에너지를 낮추는 생체 촉매입니다. 최적 온도와 pH에서 활성이 가장 높으며 이를 벗어나면 입체 구조가 변성됩니다.',
      'Les enzymes abaissent l’énergie d’activation. Leur activité culmine à température et pH optimaux avant dénaturation.'
    ],
    params: [
      { label: ['Nhiệt độ môi trường T', 'Temperature T', '环境温度 T', '温度 T', '환경 온도 T', 'Température T'], min: 10, max: 75, step: 1, value: 37, unit: '°C', digits: 0 },
      { label: ['Độ pH dung dịch', 'Solution pH', '溶液 pH', '溶液の pH', '용액 pH', 'pH du milieu'], min: 2.0, max: 11.0, step: 0.2, value: 7.0, unit: 'pH', digits: 1 }
    ],
    metrics: [
      { label: ['Hoạt tính enzyme', 'Enzyme activity', '酶活性', '酵素活性', '효소 활성도', 'Activité enzymatique'], unit: '%', digits: 0, calc: (p, v) => { const tFactor = v[0] <= 40 ? Math.exp(-Math.pow((v[0] - 38) / 17, 2)) : Math.exp(-Math.pow((v[0] - 40) / 10, 2)); const pFactor = Math.exp(-Math.pow((v[1] - 7.0) / 2.2, 2)); return Math.max(2, 100 * tFactor * pFactor); } },
      { label: ['Tỷ lệ biến tính', 'Denatured fraction', '变性比例', '変性率', '변성 비율', 'Fraction dénaturée'], unit: '%', digits: 0, calc: (p, v) => { const heat = v[0] > 42 ? Math.min(100, (v[0] - 42) * 3.1) : 0; const pDev = Math.abs(v[1] - 7) > 2 ? Math.min(95, (Math.abs(v[1] - 7) - 2) * 26) : 0; return Math.min(100, Math.max(heat, pDev)); } },
      { label: ['Tốc độ tạo sản phẩm', 'Product formation', '产物生成速率', '生成物速度', '생성물 속도', 'Vitesse de catalyse'], unit: 'μM/s', digits: 1, calc: (p, v) => { const tFactor = v[0] <= 40 ? Math.exp(-Math.pow((v[0] - 38) / 17, 2)) : Math.exp(-Math.pow((v[0] - 40) / 10, 2)); const pFactor = Math.exp(-Math.pow((v[1] - 7.0) / 2.2, 2)); return 18 * tFactor * pFactor; } }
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
      'Theo dõi pha sáng trên màng thylakoid và pha tối cố định CO₂ tạo đường glucose trong chất nền.',
      'Follow light reactions on thylakoids and CO₂ fixation into glucose in the stroma.',
      '观察类囊体膜上的光反应放氧及基质中固定 CO₂ 合成葡萄糖的暗反应过程。',
      'チラコイド膜の光化学反応とストロマでの二酸化炭素固定（カルビン回路）を観察します。',
      '틸라코이드 막의 명반응 산소 발생과 스트로마의 탄소 고정 과정을 살펴봅니다.',
      'Suivez la phase claire sur les thylakoïdes et la fixation du CO₂ dans le stroma.'
    ],
    explanation: [
      'Tại lục lạp, sắc tố diệp lục hấp thụ năng lượng ánh sáng để quang phân li nước, giải phóng O₂ và tạo ATP, NADPH (pha sáng). Sau đó trong chất nền stroma, chu trình Calvin sử dụng ATP và NADPH để khử CO₂ thành carbohydrate.',
      'Chlorophyll captures light energy to split water, releasing O₂ and generating ATP and NADPH (light reactions). The Calvin cycle in the stroma then fixes CO₂ into sugars.',
      '叶绿素吸收光能光解水释放 O₂ 并产生 ATP 和 NADPH（光反应），随后在基质中通过卡尔文循环将 CO₂ 固定为糖类。',
      '葉緑素が光エネルギーを吸収して水を分解し O₂・ATP・NADPH をつくり、ストロマで CO₂ を糖へ固定します。',
      '엽록소가 빛에너지를 흡수해 물을 분해하며 O₂와 ATP·NADPH를 만들고, 스트로마에서 CO₂를 포도당으로 고정합니다.',
      'La chlorophylle capte la lumière pour dissocier l’eau (O₂, ATP, NADPH), puis le cycle de Calvin fixe le CO₂ en glucides.'
    ],
    params: [
      { label: ['Cường độ ánh sáng', 'Light intensity', '光照强度', '光の強さ', '빛의 세기', 'Intensité lumineuse'], min: 10, max: 100, step: 5, value: 70, unit: '%', digits: 0 },
      { label: ['Nồng độ CO₂', 'CO₂ concentration', 'CO₂ 浓度', 'CO₂ 濃度', 'CO₂ 농도', 'Concentration CO₂'], min: 10, max: 100, step: 5, value: 60, unit: '%', digits: 0 }
    ],
    metrics: [
      { label: ['Tốc độ thải O₂', 'O₂ release rate', 'O₂ 释放速率', 'O₂ 発生速度', 'O₂ 방출 속도', 'Libération d’O₂'], unit: '%', digits: 0, calc: (p, v) => Math.min(100, Math.min(v[0], v[1] * 1.1) * 0.96) },
      { label: ['Tổng hợp ATP/NADPH', 'ATP/NADPH yield', 'ATP/NADPH 产量', 'ATP/NADPH 生成量', 'ATP/NADPH 생성량', 'Production ATP/NADPH'], unit: '%', digits: 0, calc: (p, v) => v[0] * 0.92 },
      { label: ['Tích lũy Glucose', 'Glucose synthesis', '葡萄糖合成量', 'グルコース合成', '포도당 합성량', 'Synthèse de glucose'], unit: 'mg/h', digits: 1, calc: (p, v) => 0.42 * Math.min(v[0], v[1]) }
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
      'Quan sát quá trình phân giải glucose trong ti thể kết hợp tiêu thụ O₂ để tạo ra nguồn năng lượng ATP.',
      'Watch glucose oxidation inside mitochondria consume O₂ to power ATP synthesis.',
      '观察线粒体内葡萄糖氧化分解并消耗 O₂，驱动 ATP 合成酶大量生成 ATP 的过程。',
      'ミトコンドリア内でグルコースが酸化され O₂ を消費して ATP を合成する過程を見ます。',
      '미토콘드리아에서 포도당이 산화되고 O₂를 소모하며 ATP를 대량 생산하는 과정을 봅니다.',
      'Observez l’oxydation du glucose et la consommation d’O₂ générant l’ATP mitochondrial.'
    ],
    explanation: [
      'Hô hấp hiếu khí gồm đường phân, chu trình Krebs và chuỗi chuyền electron trên màng trong ti thể (mào). Khi có đủ O₂ làm chất nhận electron cuối cùng, mỗi phân tử glucose tạo khoảng 30-32 ATP cùng sản phẩm CO₂ và H₂O.',
      'Aerobic respiration spans glycolysis, the Krebs cycle, and the mitochondrial electron transport chain. With O₂ as final electron acceptor, one glucose yields roughly 30–32 ATP plus CO₂ and H₂O.',
      '有氧呼吸包括糖酵解、三羧酸循环与线粒体内膜上的电子传递链。在 O₂ 充足时，一分子葡萄糖可净生成约 30-32 个 ATP。',
      '好気呼吸は解糖系・クエン酸回路・電子伝達系から成り、O₂ の存在下で1分子のグルコースから約30〜32 ATP が合成されます。',
      '산소 호흡은 해당과정, TCA 회로, 전자전달계를 거쳐 포도당 1분자당 약 30~32 ATP와 CO₂, H₂O를 생성합니다.',
      'La respiration aérobie enchaîne glycolyse, cycle de Krebs et chaîne respiratoire pour produire ~30–32 ATP par glucose.'
    ],
    params: [
      { label: ['Nguồn Glucose', 'Glucose supply', '葡萄糖供应', 'グルコース量', '포도당 공급', 'Apport de glucose'], min: 10, max: 100, step: 5, value: 75, unit: '%', digits: 0 },
      { label: ['Nồng độ Oxy (O₂)', 'Oxygen level (O₂)', '氧气水平 (O₂)', '酸素濃度 (O₂)', '산소 농도 (O₂)', 'Taux d’oxygène (O₂)'], min: 10, max: 100, step: 5, value: 80, unit: '%', digits: 0 }
    ],
    metrics: [
      { label: ['Sản lượng ATP / Glucose', 'ATP per glucose', '每分子葡萄糖 ATP', 'ATP 収量', '포도당당 ATP', 'ATP par glucose'], unit: 'ATP', digits: 1, calc: (p, v) => 2 + (v[1] / 100) * 30 },
      { label: ['Tốc độ thải CO₂', 'CO₂ release rate', 'CO₂ 释放速率', 'CO₂ 排出速度', 'CO₂ 방출률', 'Rejet de CO₂'], unit: '%', digits: 0, calc: (p, v) => Math.min(v[0], v[1]) * 0.95 },
      { label: ['Nhiệt năng giải phóng', 'Heat dissipation', '释放热量比例', '発熱割合', '열 방출 비율', 'Dissipation thermique'], unit: '%', digits: 0, calc: (p, v) => 35 + 0.3 * v[0] }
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
      'Theo dõi 4 kì phân chia nhân: kì đầu, kì giữa xếp hàng xích đạo, kì sau phân li và tạo 2 tế bào con 2n.',
      'Track prophase, metaphase alignment, anaphase chromatid separation, and cytokinesis into two 2n cells.',
      '观察前期染色体凝缩、中期赤道板排列、后期姐妹染色单体分离并形成两个 2n 子细胞。',
      '前期・中期・後期・終期を経て遺伝的に同一な2つの 2n 娘細胞ができる過程を追います。',
      '전기·중기·후기·말기를 거쳐 유전적으로 동일한 2n 딸세포 2개가 만들어지는 과정을 봅니다.',
      'Suivez prophase, métaphase, anaphase et cytocinèse formant deux cellules filles 2n.'
    ],
    explanation: [
      'Nguyên phân giúp cơ thể đa bào lớn lên và thay thế tế bào già chết. Sau khi DNA nhân đôi ở kì trung gian, thoi phân bào kéo các nhiễm sắc tử chị em tách đều về hai cực ở kì sau, tạo ra 2 tế bào con có bộ NST 2n giống hệt tế bào mẹ.',
      'Mitosis enables growth and tissue repair. After interphase DNA replication, spindle fibers pull sister chromatids to opposite poles in anaphase, producing two genetically identical 2n daughter cells.',
      '有丝分裂保证多细胞生物生长和组织更新。间期复制后，纺锤丝在后期将姐妹染色单体均分至两极，形成两个遗传物质相同的 2n 子细胞。',
      '体細胞分裂では複製された姉妹染色分体が紡錘糸によって両極へ均等に分配され、同じ 2n の娘細胞が2個生じます。',
      '체세포 분열은 방추사가 복제된 염색분체를 양극으로 분리해 모세포와 동일한 2n 딸세포 2개를 만듭니다.',
      'La mitose assure croissance et renouvellement en répartissant les chromatides sœurs en deux cellules filles 2n identiques.'
    ],
    params: [
      { label: ['Tiến trình phân bào', 'Division phase', '分裂进程', '分裂進行度', '분열 진행도', 'Progression mitotique'], min: 0, max: 100, step: 2, value: 45, unit: '%', digits: 0 },
      { label: ['Bộ NST lưỡng bội 2n', 'Diploid count 2n', '二倍体染色体 2n', '二倍体数 2n', '이배체 수 2n', 'Nombre diploïde 2n'], min: 4, max: 12, step: 2, value: 6, unit: 'NST', digits: 0 }
    ],
    metrics: [
      { label: ['NST mỗi tế bào mới', 'Chromosomes / cell', '子细胞染色体数', '娘細胞の染色体数', '딸세포 염색체 수', 'Chromosomes / cellule'], unit: 'NST', digits: 0, calc: (p, v) => v[1] },
      { label: ['Hàm lượng DNA tương đối', 'Relative DNA per cell', '单细胞相对 DNA 量', '相対 DNA 量', '상대 DNA 함량', 'ADN relatif / cellule'], unit: 'C', digits: 1, calc: (p, v) => (v[0] >= 80 ? 2.0 : 4.0) },
      { label: ['Số tế bào tạo thành', 'Resulting cells', '形成细胞数', '生成細胞数', '생성 세포 수', 'Cellules formées'], unit: '1', digits: 0, calc: (p, v) => (v[0] >= 85 ? 2 : 1) }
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
      'Quan sát bắt cặp, trao đổi chéo ở kì đầu I và hai lần phân bào liên tiếp tạo 4 giao tử đơn bội n.',
      'Observe homologous pairing, crossing-over in prophase I, and two divisions yielding four n gametes.',
      '观察减数第一次分裂前期同源染色体联会与交叉互换，以及两次分裂形成 4 个单倍体配子。',
      '相同染色体の対合と乗換え、2回の連続分裂で4つの半数体配偶子 n が生じる過程を見ます。',
      '상동염색체의 접합과 교차, 두 번의 연속 분열로 4개의 반수체 생식세포(n)가 생기는 과정을 봅니다.',
      'Observez l’appariement, le crossing-over et les deux divisions formant quatre gamètes haploïdes n.'
    ],
    explanation: [
      'Giảm phân diễn ra ở tế bào sinh dục chín gồm 1 lần nhân đôi DNA và 2 lần phân bào. Trao đổi chéo giữa các chromatid không chị em ở kì đầu I cùng sự phân li độc lập của các cặp NST tương đồng tạo nên 4 tế bào con đơn bội (n) đa dạng về di truyền.',
      'Meiosis pairs one DNA replication with two divisions. Crossing-over in prophase I and independent assortment generate four genetically diverse haploid (n) gametes.',
      '减数分裂包括一次复制和两次分裂。减I前期的交叉互换和后期的自由组合产生了 4 个遗传多样的单倍体（n）配子。',
      '減数分裂は1回の複製と2回の分裂から成り、乗換えと独立分配によって遺伝的に多様な4個の半数体（n）配偶子を生みます。',
      '감수 분열은 1회 복제와 2회 분열로 교차와 독립적 분리를 거쳐 유전적으로 다양한 4개의 생식세포(n)를 만듭니다.',
      'La méiose associe une réplication et deux divisions, brassant les allèles pour produire quatre gamètes haploïdes n.'
    ],
    params: [
      { label: ['Tần suất trao đổi chéo', 'Crossing-over rate', '交叉互换频率', '乗換え頻度', '교차 빈도', 'Taux de crossing-over'], min: 0, max: 100, step: 5, value: 60, unit: '%', digits: 0 },
      { label: ['Cặp NST tương đồng n', 'Haploid pairs n', '同源染色体对数 n', '半数体数 n', '상동염색체 쌍 n', 'Paires haploïdes n'], min: 2, max: 8, step: 1, value: 3, unit: 'cặp', digits: 0 }
    ],
    metrics: [
      { label: ['Số giao tử tạo thành', 'Gametes produced', '产生配子数', '生成配偶子数', '생성 생식세포 수', 'Gamètes produits'], unit: '1', digits: 0, calc: () => 4 },
      { label: ['NST trong mỗi giao tử', 'Chromosomes / gamete', '单配子染色体数', '配偶子の染色体数', '생식세포 염색체 수', 'Chromosomes / gamète'], unit: 'NST', digits: 0, calc: (p, v) => v[1] },
      { label: ['Tổ hợp giao tử (2ⁿ)', 'Assortment combos', '自由组合种类', '独立組合せ数', '조합 가짓수', 'Combinaisons (2ⁿ)'], unit: '1', digits: 0, calc: (p, v) => Math.pow(2, v[1]) }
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
      'Quan sát nguyên tắc bổ sung A-T, G-C và chạc ba chữ Y tháo xoắn tổng hợp 2 DNA con giống hệt nhau.',
      'Explore A-T / G-C base pairing and helicase-driven semiconservative replication at the fork.',
      '观察 A-T、G-C 碱基互补配对以及解旋酶打开复制叉进行半保留复制的过程。',
      'A-T・G-C の相補的塩基対とヘリカーゼによる半保存的複製フォークを観察します。',
      'A-T, G-C 상보적 염기쌍과 헬리케이스에 의한 반보존적 DNA 복제를 관찰합니다.',
      'Observez l’appariement A-T, G-C et la réplication semi-conservative à la fourche.'
    ],
    explanation: [
      'DNA cấu tạo theo nguyên tắc đa phân gồm 2 mạch xoắn song song ngược chiều nhau, liên kết qua các cặp bazơ nitơ A=T và G≡C. Khi tái bản, enzyme tháo xoắn tách hai mạch để DNA polymerase tổng hợp mạch mới theo chiều 5\'→3\', tạo ra hai phân tử DNA con đều giữ một mạch gốc ban đầu.',
      'DNA forms an antiparallel double helix joined by A=T and G≡C pairs. During replication, helicase unwinds the strands and DNA polymerase synthesizes 5\'→3\' daughter strands semiconservatively.',
      'DNA 由两条反向平行的链通过 A=T、G≡C 配对形成双螺旋。复制时解旋酶解开双链，DNA 聚合酶沿 5\'→3\' 方向半保留合成两条子代 DNA。',
      'DNA は A=T・G≡C で結合した逆平行の二重らせんです。複製ではヘリカーゼがほどき、DNA ポリメラーゼが 5\'→3\' 方向に半保存的合成を行います。',
      'DNA는 A=T, G≡C 결합으로 연결된 역평행 이중나선입니다. 복제 시 헬리케이스가 풀고 DNA 중합효소가 5\'→3\' 방향으로 반보존적 합성을 합니다.',
      'L’ADN forme une double hélice antiparallèle (A=T, G≡C). Lors de la réplication, l’hélicase ouvre l’hélice pour une synthèse semi-conservative 5\'→3\'.'
    ],
    params: [
      { label: ['Tốc độ tháo xoắn Helicase', 'Helicase unwinding rate', '解旋酶速率', 'ヘリカーゼ速度', '헬리케이스 속도', 'Vitesse hélicase'], min: 0.4, max: 2.0, step: 0.1, value: 1.0, unit: '1', digits: 1 },
      { label: ['Tỷ lệ cặp G-C (%)', 'G-C pair content (%)', 'G-C 碱基对比例', 'G-C 含量 (%)', 'G-C 염기쌍 비율', 'Taux de paires G-C'], min: 20, max: 80, step: 5, value: 50, unit: '%', digits: 0 }
    ],
    metrics: [
      { label: ['Tỷ lệ cặp A-T', 'A-T pair share', 'A-T 碱基对比例', 'A-T 含量', 'A-T 염기쌍 비율', 'Part de paires A-T'], unit: '%', digits: 0, calc: (p, v) => 100 - v[1] },
      { label: ['Liên kết Hydro / 100 cặp', 'H-bonds / 100 bp', '每100bp氢键数', '100bpあたり水素結合', '100bp당 수소 결합', 'Liaisons H / 100 pb'], unit: '1', digits: 0, calc: (p, v) => 2 * (100 - v[1]) + 3 * v[1] },
      { label: ['Số DNA con tạo thành', 'Daughter helices', '生成子代 DNA 数', '生成 DNA 分子数', '생성 DNA 분자 수', 'Hélices filles'], unit: '1', digits: 0, calc: () => 2 }
    ],
    quiz: [
      {
        question: [
          'Trong phân tử DNA, cặp bazơ nitơ bổ sung nào liên kết với nhau bằng 3 liên kết hydro?',
          'Which complementary base pair in DNA is joined by three hydrogen bonds?'
        ],
        options: [
          ['Adenine (A) và Thymine (T)', 'Adenine (A) and Thymine (T)'],
          ['Guanine (G) và Cytosine (C)', 'Guanine (G) and Cytosine (C)'],
          ['Adenine (A) và Uracil (U)', 'Adenine (A) and Uracil (U)']
        ],
        answer: 1,
        explanation: [
          'Cặp G-C liên kết bằng 3 liên kết hydro bền vững hơn cặp A-T (2 liên kết hydro), còn Uracil (U) chỉ có ở RNA.',
          'G-C pairs form 3 hydrogen bonds (stronger than A-T’s 2 bonds), whereas Uracil belongs to RNA.'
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
      'Quan sát RNA polymerase bám vào mạch khuôn DNA 3\'→5\' tổng hợp mạch đơn mRNA có Uracil (U).',
      'Watch RNA polymerase read the 3\'→5\' DNA template to assemble single-stranded mRNA with Uracil (U).',
      '观察 RNA 聚合酶沿 3\'→5\' DNA 模板链合成含有尿嘧啶 (U) 的单链 mRNA。',
      'RNA ポリメラーゼが 3\'→5\' 鋳型鎖を読み取り、ウラシル (U) を含む一本鎖 mRNA を合成する様子を見ます。',
      'RNA 중합효소가 3\'→5\' 주형 가닥을 읽어 우라실(U)을 포함한 단일 가닥 mRNA를 합성하는 과정을 봅니다.',
      'Observez l’ARN polymérase lire le brin matrice 3\'→5\' pour synthétiser l’ARNm.'
    ],
    explanation: [
      'Phiên mã chuyển thông tin di truyền từ DNA sang mRNA. Enzyme RNA polymerase tách cục bộ hai mạch DNA và lắp ghép các ribonucleotide tự do theo nguyên tắc bổ sung: A gốc bắt cặp U, T gốc bắt cặp A, G bắt cặp C và C bắt cặp G.',
      'Transcription copies genetic information from a DNA template strand into mRNA. RNA polymerase pairs A→U, T→A, G→C, and C→G to build a 5\'→3\' single strand.',
      '转录将遗传信息从 DNA 模板链复制到 mRNA。RNA 聚合酶按 A-U、T-A、G-C、C-G 配对合成 5\'→3\' 单链 RNA。',
      '転写では RNA ポリメラーゼが DNA 鋳型鎖から A→U、T→A、G→C、C→G の相補則で mRNA を合成します。',
      '전사는 RNA 중합효소가 DNA 주형 가닥에서 A→U, T→A, G→C, C→G 상보성으로 mRNA를 합성하는 과정입니다.',
      'La transcription copie un gène d’ADN en ARNm simple brin selon l’appariement A→U, T→A, G→C, C→G.'
    ],
    params: [
      { label: ['Hoạt tính RNA Polymerase', 'RNA Pol activity', 'RNA 聚合酶活性', 'RNA ポリメラーゼ活性', 'RNA 중합효소 활성', 'Activité ARN Pol'], min: 0.4, max: 2.0, step: 0.1, value: 1.0, unit: '1', digits: 1 },
      { label: ['Độ dài đoạn gene (nu)', 'Gene length (nt)', '基因片段长度', '遺伝子長 (nt)', '유전자 길이 (nt)', 'Longueur du gène (nt)'], min: 60, max: 300, step: 30, value: 150, unit: 'nu', digits: 0 }
    ],
    metrics: [
      { label: ['Số ribonucleotide mRNA', 'mRNA nucleotides', 'mRNA 核苷酸数', 'mRNA 塩基数', 'mRNA 뉴클레오타이드 수', 'Nucléotides ARNm'], unit: 'nu', digits: 0, calc: (p, v) => v[1] },
      { label: ['Số bộ ba mã sao (codon)', 'Codons formed', '密码子数量', 'コドン数', '코돈 수', 'Nombre de codons'], unit: 'codon', digits: 0, calc: (p, v) => Math.floor(v[1] / 3) },
      { label: ['Tốc độ tổng hợp', 'Synthesis speed', '合成速率', '合成速度', '합성 속도', 'Vitesse de synthèse'], unit: 'nu/s', digits: 1, calc: (p, v) => 45 * v[0] }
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
      'Theo dõi ribosome trượt qua từng bộ ba codon trên mRNA và tRNA mang amino acid nối dài chuỗi protein.',
      'Track a ribosome decoding mRNA codons as tRNAs deliver amino acids into a growing polypeptide.',
      '观察核糖体沿 mRNA 移动读取密码子，tRNA 携带氨基酸依次连接形成多肽链。',
      'リボソームが mRNA のコドンを読み取り、tRNA が運ぶアミノ酸を連結する様子を見ます。',
      '리보솜이 mRNA 코돈을 따라 이동하며 tRNA가 운반한 아미노산을 연결하는 과정을 봅니다.',
      'Suivez le ribosome décodant l’ARNm tandis que les ARNt allongent la chaîne peptidique.'
    ],
    explanation: [
      'Dịch mã diễn ra ở tế bào chất gồm tiểu phần lớn và tiểu phần nhỏ của ribosome kẹp trên mRNA. Mỗi bộ ba mã sao (codon) trên mRNA khớp bổ sung với bộ ba đối mã (anticodon) trên tRNA để gắn đúng amino acid, kéo dài chuỗi polypeptide cho đến codon kết thúc.',
      'Translation occurs in the cytoplasm as ribosome subunits scan mRNA codons. Complementary tRNA anticodons deliver specific amino acids to elongate the polypeptide until a stop codon.',
      '翻译在细胞质中进行。核糖体沿 mRNA 逐个读取密码子，tRNA 通过反密码子配对运送特定氨基酸，直至遇到终止密码子。',
      '翻訳は細胞質で進み、mRNA のコドンに対応する tRNA のアンチコドンが結合してアミノ酸を鎖につなげます。',
      '번역은 세포질에서 일어나며 리보솜이 mRNA 코돈에 맞는 tRNA를 결합시켜 아미노산 사슬을 길게 만듭니다.',
      'La traduction assemble les acides aminés apportés par les ARNt selon les codons de l’ARNm jusqu’au codon stop.'
    ],
    params: [
      { label: ['Tốc độ trượt Ribosome', 'Ribosome scan rate', '核糖体移动速率', 'リボソーム速度', '리보솜 이동 속도', 'Vitesse du ribosome'], min: 0.4, max: 2.0, step: 0.1, value: 1.0, unit: '1', digits: 1 },
      { label: ['Nguồn tRNA - Amino acid', 'tRNA / amino pool', 'tRNA 与氨基酸储备', 'tRNA 供給量', 'tRNA·아미노산 풀', 'Réserve ARNt'], min: 30, max: 100, step: 5, value: 85, unit: '%', digits: 0 }
    ],
    metrics: [
      { label: ['Số acid amin đã nối', 'Amino acids linked', '已连接氨基酸数', '連結アミノ酸数', '연결된 아미노산 수', 'Acides aminés liés'], unit: 'aa', digits: 0, calc: (p, v) => Math.round((0.15 + 0.85 * (Number.isFinite(p) ? p : 0.5)) * 18 * (v[1] / 100)) },
      { label: ['Tốc độ dịch mã', 'Translation rate', '翻译速率', '翻訳速度', '번역 속도', 'Taux de traduction'], unit: 'aa/s', digits: 1, calc: (p, v) => 12 * v[0] * (v[1] / 100) },
      { label: ['Liên kết peptide hình thành', 'Peptide bonds', '形成肽键数', 'ペプチド結合数', '펩타이드 결합 수', 'Liaisons peptidiques'], unit: '1', digits: 0, calc: (p, v) => Math.max(0, Math.round((0.15 + 0.85 * (Number.isFinite(p) ? p : 0.5)) * 18 * (v[1] / 100)) - 1) }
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
      'Kiểm tra vai trò chất cảm ứng Lactose làm bất hoạt protein ức chế để mở phiên mã nhóm gene Z, Y, A.',
      'See how lactose inactivates the repressor protein so RNA polymerase transcribes lacZ, lacY, and lacA.',
      '观察乳糖作为诱导物使阻遏蛋白失活，从而开启结构基因 Z、Y、A 转录的调控机制。',
      'ラクトースがリプレッサーを不活化し、構造遺伝子 Z・Y・A の転写をオンにする仕組みを見ます。',
      '젖당이 억제 단백질을 비활성화해 구조 유전자 Z, Y, A의 전사를 켜는 조절 원리를 봅니다.',
      'Observez comment le lactose inactive le répresseur pour activer la transcription de lacZ, Y, A.'
    ],
    explanation: [
      'Ở vi khuẩn E. coli, khi không có lactose, protein ức chế do gene điều hòa (lacI) tạo ra bám vào vùng vận hành (O), chặn RNA polymerase. Khi có lactose, đồng phân allolactose gắn vào protein ức chế làm đổi cấu hình, giải phóng vùng O để phiên mã các enzyme phân giải lactose.',
      'In E. coli without lactose, the repressor binds the operator (O) and blocks RNA polymerase. When lactose is present, it alters the repressor’s shape so RNA polymerase transcribes the lac genes.',
      '当大肠杆菌环境中无乳糖时，阻遏蛋白结合操纵基因 O 阻断转录；有乳糖时，乳糖诱导阻遏蛋白变构脱落，使结构基因得以表达。',
      '大腸菌ではラクトースがないときリプレッサーがオペレーター O に結合して転写を止め、ラクトースがあると構造変化で離れて転写が進みます。',
      '대장균에서 젖당이 없으면 억제 단백질이 작동 부위(O)에 결합해 전사를 막고, 젖당이 있으면 억제 단백질이 떨어져 전사가 일어납니다.',
      'Sans lactose, le répresseur bloque l’opérateur O ; en présence de lactose, il se détache et libère la transcription.'
    ],
    params: [
      { label: ['Nồng độ Lactose', 'Lactose level', '乳糖浓度', 'ラクトース濃度', '젖당 농도', 'Taux de lactose'], min: 0, max: 100, step: 5, value: 65, unit: '%', digits: 0 },
      { label: ['Lượng protein ức chế', 'Repressor level', '阻遏蛋白水平', 'リプレッサー量', '억제 단백질 수준', 'Niveau de répresseur'], min: 20, max: 100, step: 5, value: 70, unit: '%', digits: 0 }
    ],
    metrics: [
      { label: ['Độ mở vùng vận hành O', 'Operator O openness', '操纵区 O 开放度', 'オペレーター開放率', '작동 부위 O 개방률', 'Ouverture opérateur O'], unit: '%', digits: 0, calc: (p, v) => Math.max(0, Math.min(100, v[0] * 1.15 - v[1] * 0.15)) },
      { label: ['Mức phiên mã Z-Y-A', 'lacZ/Y/A transcription', 'Z-Y-A 转录水平', 'Z-Y-A 転写レベル', 'Z-Y-A 전사 수준', 'Transcription Z-Y-A'], unit: '%', digits: 0, calc: (p, v) => Math.max(2, Math.min(100, v[0] * 1.1 - v[1] * 0.1)) },
      { label: ['Enzyme phân giải tạo ra', 'Lactase enzyme rate', '乳糖分解酶活性', '分解酵素生成量', '젖당 분해 효소량', 'Production d’enzyme'], unit: '%', digits: 0, calc: (p, v) => Math.max(2, Math.min(100, v[0] * 0.95)) }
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
      'Quan sát nhịp co bóp tâm nhĩ - tâm thất bơm máu giàu O₂ (đỏ) và nghèo O₂ (xanh) qua phổi và cơ thể.',
      'Observe rhythmic heart contraction pumping oxygenated (red) and deoxygenated (blue) blood through both loops.',
      '观察心房心室节律性收缩，推动动脉血与静脉血完成肺循环和体循环。',
      '心房と心室の拍動が肺循環と体循環で酸素化血と静脈血を送り出す様子を観察します。',
      '심방·심실 수축이 폐순환과 체순환으로 동맥혈과 정맥혈을 순환시키는 모습을 봅니다.',
      'Observez les battements cardiaques propulsant le sang oxygéné et désoxygéné.'
    ],
    explanation: [
      'Hệ tuần hoàn kép ở người gồm vòng tuần hoàn nhỏ đưa máu nghèo O₂ từ tâm thất phải lên phổi trao đổi khí, và vòng tuần hoàn lớn đưa máu giàu O₂ từ tâm thất trái đi nuôi cơ thể. Cung lượng tim Q bằng nhịp tim nhân thể tích tâm thu.',
      'Human double circulation sends deoxygenated blood from the right ventricle to the lungs and oxygenated blood from the left ventricle to the body. Cardiac output equals heart rate times stroke volume.',
      '人体双循环中，右心室将缺氧血泵入肺部换气，左心室将富氧血泵往全身。心输出量等于心率乘以每搏输出量。',
      '二重循環では右心室が肺へ静脈血を送り、左心室が全身へ動脈血を送り出します。心拍出量は心拍数と1回拍出量の積です。',
      '이중 순환에서 우심실은 폐로 정맥혈을, 좌심실은 온몸으로 동맥혈을 보냅니다. 심박출량은 심박수와 1회 박출량의 곱입니다.',
      'La double circulation envoie le sang veineux aux poumons (ventricule droit) et le sang oxygéné à l’organisme (ventricule gauche).'
    ],
    params: [
      { label: ['Nhịp tim (bpm)', 'Heart rate (bpm)', '心率 (bpm)', '心拍数 (bpm)', '심박수 (bpm)', 'Fréquence cardiaque'], min: 50, max: 160, step: 5, value: 75, unit: 'bpm', digits: 0 },
      { label: ['Sức cản mạch ngoại biên', 'Vascular resistance', '外周血管阻力', '末梢血管抵抗', '말초 혈관 저항', 'Résistance vasculaire'], min: 0.6, max: 1.8, step: 0.05, value: 1.0, unit: '1', digits: 2 }
    ],
    metrics: [
      { label: ['Cung lượng tim', 'Cardiac output', '心输出量', '心拍出量', '심박출량', 'Débit cardiaque'], unit: 'L/phút', digits: 1, calc: (p, v) => (v[0] * (0.072 / Math.sqrt(v[1]))) },
      { label: ['Huyết áp tâm thu', 'Systolic pressure', '收缩压', '収縮期血圧', '수축기 혈압', 'Pression systolique'], unit: 'mmHg', digits: 0, calc: (p, v) => 85 + v[0] * 0.25 * v[1] + 22 * v[1] },
      { label: ['Thời gian một chu kỳ tim', 'Cardiac cycle time', '心动周期', '心周期', '심장 주기', 'Durée d’un cycle'], unit: 's', digits: 2, calc: (p, v) => 60 / v[0] }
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
      'Theo dõi cơ hoành nâng hạ làm phồng xẹp phổi cùng sự khuếch tán O₂ và CO₂ qua thành phế nang.',
      'Track diaphragm motion inflating the lungs and O₂/CO₂ diffusion across the alveolar capillary.',
      '观察膈肌升降改变胸腔容积完成呼吸，以及 O₂ 与 CO₂ 在肺泡与毛细血管间的扩散交换。',
      '横隔膜の上下による肺の換気と、肺胞での O₂・CO₂ ガス拡散を観察します。',
      '횡격막의 상하 운동에 의한 폐 환기와 폐포 모세혈관의 O₂·CO₂ 기체 교환을 관찰합니다.',
      'Suivez le mouvement du diaphragme et la diffusion d’O₂ et CO₂ dans l’alvéole.'
    ],
    explanation: [
      'Khi hít vào, cơ hoành hạ xuống và xương sườn nâng lên làm tăng thể tích lồng ngực, hạ áp suất trong phổi dưới áp suất khí quyển nên không khí tràn vào. Tại phế nang, O₂ khuếch tán vào máu còn CO₂ khuếch tán ra phế nang theo chênh lệch phân áp.',
      'During inhalation, the diaphragm flattens and rib cage expands, lowering alveolar pressure below atmospheric pressure so air flows in. Gases diffuse across alveoli down their partial-pressure gradients.',
      '吸气时膈肌收缩下降、胸廓扩大，肺内压低于大气压使空气进入。在肺泡处，O₂ 与 CO₂ 顺分压差跨越呼吸膜进行双向扩散。',
      '吸気では横隔膜が下がって胸腔が広がり肺内圧が下がることで空気が入ります。肺胞では分圧差に従って O₂ と CO₂ が拡散します。',
      '들숨 시 횡격막이 내려가 흉강 부피가 커지고 폐 압력이 낮아져 공기가 들어옵니다. 폐포에서는 분압 차에 따라 O₂와 CO₂가 확산합니다.',
      'À l’inspiration, le diaphragme s’abaisse, faisant baisser la pression pulmonaire. Les gaz diffusent ensuite selon leurs pressions partielles.'
    ],
    params: [
      { label: ['Nhịp thở (lần/phút)', 'Breathing rate', '呼吸频率', '呼吸数', '호흡수', 'Fréquence respiratoire'], min: 10, max: 32, step: 1, value: 16, unit: 'lần/phút', digits: 0 },
      { label: ['Độ sâu hít vào', 'Tidal depth', '潮气深度', '1回換気深さ', '호흡 깊이', 'Amplitude respiratoire'], min: 40, max: 100, step: 5, value: 70, unit: '%', digits: 0 }
    ],
    metrics: [
      { label: ['Thông khí phổi / phút', 'Minute ventilation', '每分通气量', '分時換気量', '분당 환기량', 'Ventilation minute'], unit: 'L/phút', digits: 1, calc: (p, v) => v[0] * (0.3 + 0.0045 * v[1]) },
      { label: ['Khí lưu thông (Vt)', 'Tidal volume (Vt)', '潮气量 (Vt)', '1回換気量 (Vt)', '1회 호흡량 (Vt)', 'Volume courant (Vt)'], unit: 'mL', digits: 0, calc: (p, v) => 300 + 4.5 * v[1] },
      { label: ['Bão hòa Oxy máu (SpO₂)', 'Blood O₂ saturation', '血氧饱和度', '血中酸素飽和度', '혈중 산소 포화도', 'Saturation en O₂'], unit: '%', digits: 1, calc: (p, v) => Math.min(99.5, 91 + 0.08 * v[1]) }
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
      'Theo dõi xung thần kinh chạy từ thụ thể cảm giác qua tủy sống đến cơ quan đáp ứng và khe synapse.',
      'Follow an action potential from sensory receptor through spinal cord and synapse to muscle contraction.',
      '追踪神经冲动从感受器经脊髓中枢与突触化学递质传递至效应器的全过程。',
      '感覚受容器から脊髄、シナプス伝達を経て効果器へ届く活動電位を追います。',
      '감각 수용기에서 척수와 시냅스를 거쳐 반응기(근육)까지 전달되는 활동 전위를 봅니다.',
      'Suivez l’influx nerveux du récepteur sensoriel à travers la moelle et la synapse jusqu’au muscle.'
    ],
    explanation: [
      'Cung phản xạ gồm 5 khâu: thụ thể tiếp nhận kích thích → neuron cảm giác → trung ương thần kinh (tủy sống/não) → neuron vận động → cơ quan phản ứng. Tại synapse hóa học, xung thần kinh giải phóng chất dẫn truyền thần kinh truyền tín hiệu một chiều sang tế bào tiếp theo.',
      'A reflex arc connects receptor → sensory neuron → CNS → motor neuron → effector. At a chemical synapse, neurotransmitters cross the synaptic cleft to propagate the signal in one direction.',
      '反射弧由感受器→传入神经→神经中枢→传出神经→效应器五部分组成。在突触处，神经递质单向跨越突触间隙传递信号。',
      '反射弓は受容器→感覚ニューロン→中枢→運動ニューロン→効果器の5要素から成り、シナプスでは伝達物質が一方向に信号を渡します。',
      '반사궁은 수용기→감각 뉴런→중추 신경→운동 뉴런→반응기로 이루어지며 시냅스에서는 신경전달물질이 한 방향으로 신호를 전달합니다.',
      'L’arc réflexe relie récepteur → neurone sensitif → centre nerveux → motoneurone → effecteur via les neurotransmetteurs synaptiques.'
    ],
    params: [
      { label: ['Cường độ kích thích', 'Stimulus intensity', '刺激强度', '刺激の強さ', '자극 세기', 'Intensité du stimulus'], min: 10, max: 100, step: 5, value: 70, unit: '%', digits: 0 },
      { label: ['Mức chất dẫn truyền', 'Neurotransmitter level', '神经递质水平', '神経伝達物質量', '신경전달물질 수준', 'Niveau neurotransmetteur'], min: 20, max: 100, step: 5, value: 80, unit: '%', digits: 0 }
    ],
    metrics: [
      { label: ['Tốc độ xung trên sợi myelin', 'Conduction speed', '传导速度', '伝導速度', '전도 속도', 'Vitesse de conduction'], unit: 'm/s', digits: 0, calc: (p, v) => 45 + 0.55 * v[1] },
      { label: ['Tần số xung thần kinh', 'Impulse frequency', '冲动发放频率', 'インパルス頻度', '신경 흥분 빈도', 'Fréquence d’influx'], unit: 'Hz', digits: 0, calc: (p, v) => v[0] < 20 ? 0 : 12 + (v[0] - 20) * 1.1 },
      { label: ['Độ đáp ứng cơ', 'Muscle response', '肌肉收缩反应', '筋収縮応答', '근육 반응도', 'Réponse musculaire'], unit: '%', digits: 0, calc: (p, v) => v[0] < 20 ? 0 : Math.min(100, (v[0] * v[1]) / 85) }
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
      'Khảo sát tỉ lệ kiểu gen AA - Aa - aa (Hardy-Weinberg) và sự dịch chuyển tần số alen dưới áp lực chọn lọc.',
      'Track AA, Aa, aa genotype ratios and allele frequency shifts across generations under selection.',
      '分析群体中 AA、Aa、aa 基因型比例（哈代-温伯格平衡）及自然选择压力下的等位基因频率变化。',
      '集団内の遺伝子型 AA・Aa・aa の割合と自然選択圧による対立遺伝子頻度の変化を追います。',
      '집단 내 유전자형 AA·Aa·aa 비율과 자연 선택압에 따른 대립유전자 빈도 변화를 봅니다.',
      'Suivez les proportions AA, Aa, aa et l’évolution de la fréquence allélique sous sélection.'
    ],
    explanation: [
      'Khi không có nhân tố tiến hóa, tần số alen p + q = 1 và cấu trúc di truyền p²AA + 2pqAa + q²aa giữ ổn định qua các thế hệ (định luật Hardy-Weinberg). Dưới tác động của chọn lọc tự nhiên, alen quy định kiểu hình thích nghi tốt hơn sẽ tăng dần tần số trong quần thể.',
      'Without evolutionary forces, allele frequencies p + q = 1 and genotype ratios p²AA + 2pqAa + q²aa remain at Hardy-Weinberg equilibrium. Natural selection favors adaptive phenotypes, shifting allele frequencies over generations.',
      '无进化因素干扰时，群体符合哈代-温伯格平衡 p²AA + 2pqAa + q²aa = 1。在自然选择作用下，有利性状对应的等位基因频率将逐代上升。',
      '進化要因が働かない集団ではハーディ・ワインベルクの法則 p² + 2pq + q² = 1 が成り立ちますが、自然選択が働くと適応的な対立遺伝子の頻度が増します。',
      '진화 요인이 없으면 하디-바인베르크 평형이 유지되지만, 자연 선택이 작용하면 적응에 유리한 대립유전자 빈도가 증가합니다.',
      'À l’équilibre de Hardy-Weinberg, p² + 2pq + q² = 1 reste stable, tandis que la sélection naturelle augmente la fréquence de l’allèle avantageux.'
    ],
    params: [
      { label: ['Tần số alen trội p₀', 'Initial dominant allele p₀', '初始显性基因频率 p₀', '初期優性遺伝子頻度 p₀', '초기 우성 대립유전자 p₀', 'Fréquence allèle p₀'], min: 0.1, max: 0.9, step: 0.05, value: 0.5, unit: '1', digits: 2 },
      { label: ['Áp lực chọn lọc s', 'Selection pressure s', '选择压 s', '選択圧 s', '선택압 s', 'Pression de sélection s'], min: 0, max: 0.8, step: 0.05, value: 0.3, unit: '1', digits: 2 }
    ],
    metrics: [
      { label: ['Tần số p sau chọn lọc', 'Post-selection p\'', '选择后频率 p\'', '選択後の頻度 p\'', '선택 후 빈도 p\'', 'Fréquence p\''], unit: '1', digits: 3, calc: (p, v) => { const p0 = v[0], q0 = 1 - p0, s = v[1]; const wBar = 1 - s * q0 * q0; return (p0 * p0 + p0 * q0) / wBar; } },
      { label: ['Tỷ lệ kiểu hình trội (A_)', 'Dominant phenotype', '显性表型比例', '優性表現型割合', '우성 표현형 비율', 'Phénotype dominant'], unit: '%', digits: 1, calc: (p, v) => { const p0 = v[0], q0 = 1 - p0, s = v[1]; const wBar = 1 - s * q0 * q0; const p1 = (p0 * p0 + p0 * q0) / wBar; return (1 - (1 - p1) * (1 - p1)) * 100; } },
      { label: ['Tỷ lệ dị hợp (Aa)', 'Heterozygotes (Aa)', '杂合子比例 (Aa)', 'ヘテロ接合体 (Aa)', '이형접합 비율 (Aa)', 'Hétérozygotes (Aa)'], unit: '%', digits: 1, calc: (p, v) => { const p0 = v[0], q0 = 1 - p0, s = v[1]; const wBar = 1 - s * q0 * q0; const p1 = (p0 * p0 + p0 * q0) / wBar; return 2 * p1 * (1 - p1) * 100; } }
    ],
    quiz: [
      {
        question: [
          'Trong quần thể cân bằng Hardy-Weinberg có tần số alen a là q = 0,4, tỷ lệ cá thể đồng hợp lặn (aa) là bao nhiêu?',
          'In a Hardy-Weinberg population with recessive allele frequency q = 0.4, what is the aa genotype proportion?'
        ],
        options: [
          ['40%', '40%'],
          ['16%', '16%'],
          ['48%', '48%']
        ],
        answer: 1,
        explanation: [
          'Tỷ lệ đồng hợp lặn là q² = 0,4² = 0,16 = 16% (trong đó AA chiếm 36% và Aa chiếm 48%).',
          'Homozygous recessive frequency equals q² = 0.4² = 0.16 (16%).'
        ]
      }
    ]
  }
];

const BIOLOGY_DETAILS = {
  'cell-structure': [
    'Tế bào nhân thực có hệ thống nội màng phân chia tế bào chất thành các bào quan chuyên biệt: nhân lưu giữ DNA và điều khiển hoạt động sống, ti thể hô hấp hiếu khí tạo ATP, lưới nội chất tổng hợp protein/lipid và bộ máy Golgi đóng gói, phân phối sản phẩm.',
    'Eukaryotic cells compartmentalize biochemistry via membrane-bound organelles: the nucleus houses DNA, mitochondria synthesize ATP, the ER produces proteins and lipids, and the Golgi apparatus packages cargo.',
    '真核细胞通过内膜系统形成功能分区：细胞核储存遗传物质，线粒体合成 ATP，内质网合成蛋白质和脂质，高尔基体负责加工分选。',
    '真核細胞は細胞核（遺伝情報）、ミトコンドリア（ATP産生）、小胞体（合成）、ゴルジ体（加工・輸送）などの小器官が分業します。',
    '진핵세포는 핵(유전 정보 저장), 미토콘드리아(ATP 생성), 소포체(합성), 골지체(포장·분비)가 역할을 분담합니다.',
    'La cellule eucaryote compartimente ses fonctions : noyau pour l’ADN, mitochondries pour l’ATP, réticulum et Golgi pour la synthèse.'
  ],
  'membrane-osmosis': [
    'Màng sinh chất có cấu trúc khảm động gồm lớp kép phospholipid kị nước ở giữa và các protein xuyên màng. Trong môi trường ưu trương tế bào thực vật bị co nguyên sinh; khi chuyển lại môi trường nhược trương sẽ xảy ra phản co nguyên sinh.',
    'The fluid-mosaic membrane combines a phospholipid bilayer with transmembrane channels. Plant cells plasmolyze in hypertonic solutions and recover turgor in hypotonic media.',
    '细胞膜具有流动镶嵌结构，由磷脂双分子层与膜蛋白组成。植物细胞在高渗环境中失水发生质壁分离，置于低渗环境中可复原。',
    '生体膜はリン脂質二重層と膜タンパク質からなる流動モザイク構造です。植物細胞は高張液で原形質分離し、低張液で元に戻ります。',
    '세포막은 인지질 이중층과 막단백질로 된 유동 모자이크 구조입니다. 식물 세포는 고장액에서 원형질 분리가 일어나고 저장액에서 회복됩니다.',
    'La membrane en mosaïque fluide associe bicouche lipidique et canaux protéiques, régulant turgescence et plasmolyse.'
  ],
  'enzyme-activity': [
    'Theo mô hình khóa - chìa và khớp cảm ứng, chỉ cơ chất phù hợp mới liên kết được vào trung tâm hoạt động của enzyme. Nhiệt độ quá cao làm đứt liên kết yếu giữ cấu hình bậc ba dẫn tới biến tính không thuận nghịch.',
    'Substrates fit the enzyme active site via induced fit. Excessive heat or extreme pH disrupts non-covalent bonds, denaturing the active pocket and halting catalysis.',
    '依据诱导契合学说，特定底物结合酶的活性中心完成催化。过高温度或极端 pH 破坏蛋白质三维构象，导致不可逆失活。',
    '基質は酵素の活性部位に特異的に結合します。高温や極端な pH では立体構造が壊れて変性し触媒能を失います。',
    '기질은 효소의 활성 부위에 특이적으로 결합합니다. 과도한 열이나 극단적 pH는 입체 구조를 파괴해 효소를 변성시킵니다.',
    'Le substrat s’ajuste au site actif ; une température excessive ou un pH extrême dénature la protéine et bloque la catalyse.'
  ],
  'photosynthesis-light': [
    'Quang hợp là nguồn cung cấp chất hữu cơ và O₂ chủ yếu cho sinh quyển: 6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O. Cường độ ánh sáng và nồng độ CO₂ là hai nhân tố giới hạn quan trọng trong nông nghiệp.',
    'Photosynthesis converts light energy into chemical bonds (6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O). Light intensity and CO₂ level jointly limit photosynthetic yield.',
    '光合作用将光能转化为化学能并释放氧气（6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O），光强和 CO₂ 浓度是关键限制因子。',
    '光合成は光エネルギーを糖の化学エネルギーへ変え O₂ を放出します。光の強さと CO₂ 濃度が速度を左右します。',
    '광합성은 빛에너지를 포도당의 화학 에너지로 전환하고 O₂를 방출하며 빛의 세기와 CO₂ 농도가 속도를 결정합니다.',
    'La photosynthèse stocke l’énergie solaire en glucides et libère O₂ ; lumière et CO₂ en sont les facteurs limitants.'
  ],
  'cellular-respiration': [
    'Nếu thiếu O₂, chuỗi chuyền electron bị tắc nghẽn và tế bào phải chuyển sang lên men (chỉ thu 2 ATP mỗi phân tử glucose kèm tích tụ acid lactic hoặc ethanol). Có O₂ giúp khai thác tối đa năng lượng qua chu trình Krebs và ATP synthase.',
    'Without O₂, the electron transport chain stalls and cells fall back on fermentation (2 ATP/glucose). Aerobic respiration leverages the Krebs cycle and ATP synthase for ~30–32 ATP.',
    '缺氧时电子传递链受阻，细胞只能通过发酵获取 2 个 ATP；有氧条件则通过三羧酸循环和 ATP 合成酶获得约 30-32 个 ATP。',
    '酸素が不足すると電子伝達系が止まり発酵で 2 ATP しか得られませんが、好気条件では約30〜32 ATP を効率よく産生します。',
    '산소가 부족하면 전자전달계가 멈춰 발효로 2 ATP만 얻지만, 산소 호흡에서는 약 30~32 ATP를 생성합니다.',
    'Sans O₂, la fermentation ne produit que 2 ATP par glucose ; en aérobie, l’ATP synthase en génère environ 30 à 32.'
  ],
  'mitosis-division': [
    'Trong chu kỳ tế bào, kì trung gian (G1, S, G2) chuẩn bị nhân đôi DNA và trung thể. Nguyên phân đảm bảo ổn định bộ NST đặc trưng của loài qua các thế hệ tế bào ở cơ thể đa bào.',
    'Interphase (G1, S, G2) duplicates DNA and centrosomes before mitosis. Equal chromatid separation preserves the species diploid chromosome count across somatic cell generations.',
    '间期完成 DNA 复制与中心体倍增，随后有丝分裂确保亲代细胞与子代细胞保持完全一致的染色体数目与遗传信息。',
    '間期で DNA と中心体が複製された後、体細胞分裂が姉妹染色分体を均等に分け、種固有の染色体数を維持します。',
    '간기에 DNA와 중심체가 복제된 뒤 체세포 분열을 통해 딸세포에 동일한 염색체 수(2n)가 유지됩니다.',
    'Après la réplication en interphase, la mitose garantit la stabilité du caryotype 2n dans les cellules somatiques.'
  ],
  'meiosis-gametes': [
    'Nhờ giảm phân tạo giao tử đơn bội (n) và thụ tinh kết hợp lại bộ lưỡng bội (2n), bộ NST đặc trưng của loài sinh sản hữu tính được duy trì ổn định qua các thế hệ đồng thời tạo vô số biến dị tổ hợp.',
    'Meiosis halves chromosomes to n gametes while fertilization restores 2n, maintaining species ploidy across generations and generating vast genetic recombination.',
    '减数分裂使染色体减半形成 n 配子，受精作用恢复 2n，既保持物种染色体恒定又产生丰富的基因重组变异。',
    '減数分裂で n の配偶子をつくり受精で 2n に戻すことで、種の染色体数を保ちつつ多様な遺伝的組換えを生みます。',
    '감수 분열로 n 생식세포를 만들고 수정으로 2n을 회복해 종의 염색체 수를 유지하면서 유전적 다양성을 만듭니다.',
    'La méiose réduit à n et la fécondation restaure 2n, conservant le caryotype tout en brassant le génome.'
  ],
  'dna-structure-replication': [
    'Do DNA polymerase chỉ tổng hợp theo chiều 5\'→3\', trên chạc chữ Y có một mạch dẫn tổng hợp liên tục và một mạch ra chậm tổng hợp gián đoạn thành các đoạn Okazaki rồi nối lại nhờ enzyme ligase.',
    'Because DNA polymerase works only 5\'→3\', one fork template forms a continuous leading strand while the opposite template forms discontinuous Okazaki fragments joined by ligase.',
    '由于 DNA 聚合酶只能沿 5\'→3\' 延伸，复制叉中一条为连续合成的前导链，另一条为不连续合成的冈崎片段并由连接酶连接。',
    'DNA ポリメラーゼは 5\'→3\' 方向にのみ伸長するため、リーディング鎖は連続的に、ラギング鎖は岡崎フラグメントとして不連続に合成されます。',
    'DNA 중합효소는 5\'→3\' 방향으로만 합성하므로 선도 가닥은 연속으로, 지연 가닥은 오카자키 절편으로 불연속 합성됩니다.',
    'L’ADN polymérase n’allongeant que de 5\' vers 3\', un brin est continu et le brin retardé forme des fragments d’Okazaki.'
  ],
  'transcription-rna': [
    'Ở sinh vật nhân sơ, mRNA sau phiên mã có thể dịch mã ngay; ở sinh vật nhân thực, tiền mRNA còn trải qua quá trình cắt bỏ đoạn không mã hóa (intron) và nối các đoạn mã hóa (exon) thành mRNA trưởng thành.',
    'Prokaryotes translate mRNA immediately, whereas eukaryotic pre-mRNA undergoes splicing to remove introns and join coding exons before leaving the nucleus.',
    '原核生物转录后的 mRNA 可直接翻译；真核生物的前体 mRNA 需剪切内含子并拼接外显子形成成熟 mRNA 后才能出核翻译。',
    '原核生物では転写直後に翻訳が始まりますが、真核生物ではイントロンを除去しエキソンをつなぐスプライシングが行われます。',
    '원핵생물은 전사된 mRNA가 바로 번역되지만 진핵생물은 인트론을 제거하고 엑손을 잇는 스플라이싱을 거칩니다.',
    'Chez les eucaryotes, le pré-ARNm subit l’épissage des introns avant d’être traduit hors du noyau.'
  ],
  'translation-ribosome': [
    'Mã di truyền là mã bộ ba, có tính phổ biến, đặc hiệu và thoái hóa (nhiều codon cùng mã hóa một amino acid). Quá trình dịch mã bắt đầu ở mã mở đầu AUG và dừng tại một trong ba bộ ba kết thúc UAA, UAG, UGA.',
    'The triplet genetic code is universal, specific, and degenerate. Ribosomes initiate translation at start codon AUG and terminate upon encountering stop codons UAA, UAG, or UGA.',
    '遗传密码具有三联体性、通用性、专一性和简并性。翻译从起始密码子 AUG 开始，遇到终止密码子 UAA、UAG 或 UGA 停止。',
    '遺伝暗号は3塩基（トリプレット）から成り、開始コドン AUG で始まり終止コドン UAA・UAG・UGA で終了します。',
    '유전 암호는 3염기 조합이며 개시 코돈 AUG에서 시작해 종결 코돈 UAA, UAG, UGA에서 멈춥니다.',
    'Le code génétique à codons triplets démarre à AUG et s’achève aux codons stop UAA, UAG ou UGA.'
  ],
  'operon-lac': [
    'Mô hình Operon Lac của Jacob và Monod giải thích cách tế bào tiết kiệm năng lượng: chỉ tổng hợp hệ enzyme phân giải đường lactose khi môi trường thực sự có lactose và cạn kiệt nguồn glucose ưu tiên.',
    'Jacob and Monod’s Lac operon shows how bacteria conserve energy by transcribing lactose-digesting enzymes only when lactose is available as an inducer.',
    '雅各布和莫诺提出的乳糖操纵子模型揭示了细菌如何节约能量：仅在有乳糖时才启动相关分解酶的合成。',
    'ラクトースオペロンは細菌がエネルギーを節約するため、ラクトースが存在するときだけ分解酵素を合成する調節機構です。',
    '젖당 오페론은 대장균이 에너지를 절약하기 위해 젖당이 있을 때만 분해 효소를 합성하는 조절 기작을 보여줍니다.',
    'L’opéron Lac illustre l’économie cellulaire : la bactérie ne synthétise les enzymes que lorsque le lactose est présent.'
  ],
  'cardiac-circulation': [
    'Hệ van tim (van nhĩ-thất và van động mạch) đảm bảo máu chảy một chiều qua 4 ngăn tim. Khi vận động mạnh, hệ thần kinh giao cảm làm tăng nhịp tim và cung lượng tim để đáp ứng nhu cầu oxy của cơ bắp.',
    'Heart valves enforce one-way blood flow through four chambers. Exercise triggers sympathetic stimulation, raising heart rate and cardiac output to deliver oxygen to muscles.',
    '心脏瓣膜确保血液在四个心腔间单向流动。剧烈运动时交感神经兴奋提高心率与心输出量，满足肌肉需氧。',
    '心臓の弁が4つの部屋での一方向血流を保ち、運動時には交感神経が心拍数と心拍出量を増やして酸素を届けます。',
    '심장 판막은 혈액이 한 방향으로 흐르게 하며 운동 시 교감 신경이 심박수와 심박출량을 높여 산소 공급을 늘립니다.',
    'Les valves cardiaques imposent un flux unidirectionnel ; à l’effort, le débit augmente pour oxygéner les muscles.'
  ],
  'lung-gas-exchange': [
    'Thành phế nang mỏng chỉ một lớp tế bào biểu mô và được bao quanh bởi mạng lưới mao mạch dày đặc, tạo diện tích trao đổi khí lên tới hàng chục mét vuông để O₂ gắn nhanh vào hemoglobin của hồng cầu.',
    'Thin one-cell-thick alveolar walls wrapped in dense capillaries create a vast gas-exchange surface where O₂ rapidly binds red-blood-cell hemoglobin.',
    '肺泡壁仅由单层上皮细胞构成且缠绕丰富毛细血管，巨大的表面积使氧气迅速进入血液并与血红蛋白结合。',
    '薄い単層上皮の肺胞壁と密集した毛細血管が広い表面積をつくり、O₂ が赤血球のヘモグロビンと速やかに結合します。',
    '단층 상피로 된 얇은 폐포벽과 촘촘한 모세혈관이 넓은 표면적을 이루어 O₂가 헤모글로빈과 빠르게 결합합니다.',
    'Les parois alvéolaires très fines entourées de capillaires offrent une vaste surface où l’O₂ se lie à l’hémoglobine.'
  ],
  'reflex-arc-synapse': [
    'Phản xạ không điều kiện (như rụt tay khi chạm vật nóng) được xử lý nhanh ngay tại tủy sống trước khi tín hiệu truyền lên vỏ não để nhận thức cảm giác đau, giúp bảo vệ cơ thể kịp thời.',
    'Unconditioned spinal reflexes (like pulling a hand from heat) route directly through spinal interneurons for rapid protection before pain reaches conscious cortex.',
    '非条件反射（如烫手缩回）在脊髓中枢迅速完成反射弧以保护机体，甚至早于大脑皮层产生痛觉意识。',
    '熱いものに触れて手を引っ込める脊髄反射は、大脳皮質で痛みを感じる前に脊髄で素早く処理され体を守ります。',
    '뜨거운 것에 닿아 손을 떼는 무조건 반사는 대뇌가 통증을 인지하기 전에 척수에서 빠르게 처리되어 몸을 보호합니다.',
    'Un réflexe médullaire protège rapidement l’organisme via la moelle épinière avant même la perception consciente.'
  ],
  'mendel-natural-selection': [
    'Chọn lọc tự nhiên không trực tiếp tạo ra biến dị mới mà sàng lọc các kiểu hình thích nghi từ vốn biến dị di truyền sẵn có (đột biến, giao phối ngẫu nhiên), làm biến đổi tần số alen theo hướng thích nghi với môi trường.',
    'Natural selection filters existing heritable phenotypes rather than creating new alleles directly, gradually shifting population allele frequencies toward higher environmental fitness.',
    '自然选择并不直接创造变异，而是对群体中已有的遗传表型进行筛选，使适应环境的等位基因频率逐代定向改变。',
    '自然選択は既存の遺伝的変異から環境に適応した表現型を選び出し、集団の対立遺伝子頻度を適応方向へ変化させます。',
    '자연 선택은 기존의 유전적 변이 중 환경에 유리한 표현형을 걸러내 집단의 대립유전자 빈도를 적응 방향으로 바꿉니다.',
    'La sélection naturelle trie les phénotypes existants, modifiant progressivement la fréquence des allèles les plus adaptés.'
  ]
};

const bioComp = (key, label, detail, anchor, hit, sceneKey = '', zoom = 0.72) => ({ key, label, detail, anchor, hit, sceneKey, zoom });

const BIOLOGY_COMPONENTS = {
  'cell-structure': [
    bioComp('nucleus', ['Nhân tế bào', 'Cell nucleus', '细胞核', '細胞核', '세포핵', 'Noyau cellulaire'], ['Chứa DNA và nhân con, đóng vai trò trung tâm điều khiển mọi hoạt động di truyền và trao đổi chất.', 'Houses genomic DNA and nucleolus, directing gene expression and cellular activities.', '储存 DNA 与核仁，是细胞遗传与代谢的控制中心。', 'DNA と核小体を含み、遺伝情報の発現と代謝を制御する中枢です。', 'DNA와 인을 포함하며 유전과 세포 대사를 총괄하는 중추입니다.', 'Contient l’ADN et le nucléole et coordonne l’activité cellulaire.'], [.5, .48], [.36, .34, .28, .28]),
    bioComp('mitochondria', ['Ti thể (tạo ATP)', 'Mitochondria (ATP)', '线粒体', 'ミトコンドリア', '미토콘드리아', 'Mitochondries'], ['Thực hiện hô hấp hiếu khí tạo nguồn năng lượng ATP chủ yếu cho các hoạt động sống của tế bào.', 'Performs aerobic respiration to generate cellular ATP energy.', '进行有氧呼吸生成 ATP，为细胞供能。', '好気呼吸によって細胞活動のエネルギー源となる ATP を産生します。', '산소 호흡으로 세포 생명 활동에 필요한 ATP를 생성합니다.', 'Assurent la respiration aérobie productrice d’ATP.'], [.68, .62], [.55, .48, .22, .24]),
    bioComp('membrane', ['Màng sinh chất', 'Plasma membrane', '细胞膜', '細胞膜', '세포막', 'Membrane plasmique'], ['Kiểm soát trao đổi chất chọn lọc giữa tế bào và môi trường ngoài.', 'Selectively regulates material exchange with the surrounding environment.', '选择性控制细胞与外界的物质交换。', '細胞内外の物質輸送を選択的に調節します。', '세포 안팎의 물질 출입을 선택적으로 조절합니다.', 'Contrôle sélectivement les échanges avec le milieu extérieur.'], [.5, .5], [.2, .2, .6, .6])
  ],
  'membrane-osmosis': [
    bioComp('bilayer', ['Lớp kép Phospholipid', 'Phospholipid bilayer', '磷脂双分子层', 'リン脂質二重層', '인지질 이중층', 'Bicouche phospholipidique'], ['Đầu ưa nước quay ra ngoài, đuôi kị nước hướng vào trong tạo hàng rào bán thấm.', 'Hydrophilic heads face outward and hydrophobic tails inward to form a semipermeable barrier.', '亲水头部朝外、疏水尾部朝内构成半透膜屏障。', '親水性頭部を外に、疎水性尾部を内に向けて半透性の膜をつくります。', '친수성 머리는 바깥쪽, 소수성 꼬리는 안쪽으로 배열해 반투과성 장벽을 이룹니다.', 'Les têtes hydrophiles à l’extérieur et queues hydrophobes au centre forment une barrière sélective.'], [.5, .5], [.2, .36, .6, .28]),
    bioComp('channel', ['Kênh Protein Aquaporin', 'Aquaporin channel', '水通道蛋白', 'アクアポリンチャネル', '아쿠아포린 통로', 'Canal aquaporine'], ['Cho phép các phân tử nước đi qua màng nhanh chóng theo chiều chênh lệch thế nước.', 'Enables rapid water transport across the membrane down the osmotic gradient.', '允许水分子顺渗透压梯度快速跨膜运输。', '浸透圧勾配に沿って水分子を素早く通過させます。', '삼투압 기울기에 따라 물 분자가 빠르게 이동하도록 돕습니다.', 'Permet le passage rapide de l’eau selon le gradient osmotique.'], [.5, .5], [.4, .34, .2, .32])
  ],
  'enzyme-activity': [
    bioComp('enzyme', ['Phân tử Enzyme & trung tâm hoạt động', 'Enzyme & active site', '酶与活性中心', '酵素と活性部位', '효소와 활성 부위', 'Enzyme et site actif'], ['Vùng lõm không gian đặc hiệu liên kết cơ chất; biến dạng khi quá nóng hoặc sai pH.', 'Specific catalytic pocket matching the substrate; unfolds under heat or extreme pH.', '具有特定空间构象的催化口袋，高温或极端 pH 下会变性。', '基質に適合する立体構造を持ち、高温や極端な pH で変性します。', '기질과 특이적으로 결합하는 부위로 고온이나 극단적 pH에서 변성됩니다.', 'Poche catalytique spécifique qui se dénature sous forte chaleur ou pH extrême.'], [.46, .52], [.3, .34, .32, .36]),
    bioComp('substrate', ['Cơ chất & sản phẩm', 'Substrate & products', '底物与产物', '基質と生成物', '기질과 생성물', 'Substrat et produits'], ['Liên kết vào trung tâm hoạt động rồi tách thành sản phẩm với tốc độ phụ thuộc hoạt tính enzyme.', 'Binds the active site and converts into products at a rate set by enzyme activity.', '结合活性中心后转化为产物释放。', '活性部位に結合して反応し、生成物として離れます。', '활성 부위에 결합해 반응한 뒤 생성물로 방출됩니다.', 'Se lie au site actif puis se sépare en produits.'], [.68, .48], [.54, .32, .26, .32])
  ],
  'photosynthesis-light': [
    bioComp('thylakoid', ['Màng Thylakoid (Pha sáng)', 'Thylakoid grana (Light)', '类囊体基粒（光反应）', 'チラコイド（明反応）', '틸라코이드 그라나 (명반응)', 'Thylakoïdes (Phase claire)'], ['Chứa diệp lục hấp thụ ánh sáng, quang phân li nước giải phóng O₂ và tạo ATP/NADPH.', 'Chlorophyll captures light to split water into O₂ and generate ATP/NADPH.', '含叶绿素吸收光能裂解水释放 O₂ 并生成 ATP/NADPH。', '光エネルギーを吸収し水を分解して O₂・ATP・NADPH をつくります。', '빛에너지를 흡수해 물을 분해하며 O₂와 ATP·NADPH를 생성합니다.', 'La chlorophylle capte la lumière pour libérer O₂ et produire ATP/NADPH.'], [.42, .5], [.24, .32, .34, .36]),
    bioComp('stroma', ['Chất nền Stroma (Chu trình Calvin)', 'Stroma (Calvin cycle)', '叶绿体基质（暗反应）', 'ストロマ（カルビン回路）', '스트로마 (캘빈 회로)', 'Stroma (Cycle de Calvin)'], ['Sử dụng ATP và NADPH để cố định khí CO₂ thành phân tử đường glucose.', 'Uses ATP and NADPH to fix CO₂ into glucose sugars.', '利用 ATP 和 NADPH 固定 CO₂ 合成葡萄糖。', 'ATP と NADPH を使って CO₂ を糖へ固定します。', 'ATP와 NADPH를 이용해 CO₂를 포도당으로 고정합니다.', 'Fixe le CO₂ en glucides grâce à l’ATP et au NADPH.'], [.68, .54], [.52, .36, .28, .32])
  ],
  'cellular-respiration': [
    bioComp('cristae', ['Màng trong gấp nếp (Mào ti thể)', 'Inner cristae membrane', '线粒体内膜嵴', 'クリステ（内膜）', '미토콘드리아 내막 크리스타', 'Crêtes mitochondriales'], ['Nơi đặt chuỗi chuyền electron và phức hệ ATP synthase tạo phần lớn năng lượng ATP.', 'Hosts the electron transport chain and ATP synthase turbines.', '分布有电子传递链与 ATP 合成酶，产生大量 ATP。', '電子伝達系と ATP 合成酵素が並び大量の ATP を作ります。', '전자전달계와 ATP 합성효소가 있어 대량의 ATP를 만듭니다.', 'Abrite la chaîne respiratoire et l’ATP synthase.'], [.48, .52], [.26, .34, .44, .34]),
    bioComp('atp', ['Cụm phân tử ATP giải phóng', 'Synthesized ATP burst', '生成的 ATP 能量分子', '合成された ATP', '합성된 ATP 분자', 'Molécules d’ATP produites'], ['Tích trữ năng lượng hóa học sẵn sàng cung cấp cho co cơ, vận chuyển chủ động và sinh tổng hợp.', 'Delivers ready chemical energy for active transport and cellular work.', '为细胞主动运输和生物合成提供直接能量。', '能動輸送や生合成のための化学エネルギーを供給します。', '능동 수송과 생합성에 쓰이는 화학 에너지를 공급합니다.', 'Fournissent l’énergie chimique directement utilisable par la cellule.'], [.7, .42], [.56, .26, .24, .32])
  ],
  'mitosis-division': [
    bioComp('chromosomes', ['Nhiễm sắc thể kép & nhiễm sắc tử', 'Chromosomes & chromatids', '染色体与染色单体', '染色体と染色分体', '염색체와 염색분체', 'Chromosomes et chromatides'], ['Tập trung trên mặt phẳng xích đạo ở kì giữa rồi tách đều về hai cực ở kì sau.', 'Align at the metaphase plate before sister chromatids separate at anaphase.', '中期排列于赤道板，后期姐妹染色单体分离移向两极。', '中期に赤道面に並び、後期に両極へ分かれます。', '중기에 적도판에 배열하고 후기에 양극으로 분리됩니다.', 'S’alignent à l’équateur puis migrent vers les pôles.'], [.5, .5], [.34, .34, .32, .32]),
    bioComp('spindle', ['Thoi phân bào & trung thể', 'Mitotic spindle & poles', '纺锤丝与两极中心体', '紡錘糸と両極', '방추사와 양극 중심체', 'Fuseau mitotique et pôles'], ['Các vi ống gắn vào tâm động kéo chính xác mỗi nhiễm sắc tử về từng tế bào con.', 'Microtubule fibers pull chromatids evenly to opposite poles.', '微管牵引染色单体均匀分配到两个子细胞中。', '微小管が染色分体を両極へ均等に引きます。', '미세소관이 염색분체를 양극으로 고르게 끌어당깁니다.', 'Les microtubules tirent les chromatides vers chaque pôle.'], [.5, .5], [.2, .3, .6, .4])
  ],
  'meiosis-gametes': [
    bioComp('tetrad', ['Cặp NST tương đồng trao đổi chéo', 'Homologous synapsis & crossover', '同源染色体联会与交叉', '相同染色体の乗換え', '상동염색체 접합과 교차', 'Tétrade et crossing-over'], ['Các đoạn chromatid trao đổi chéo ở kì đầu I giúp tái tổ hợp alen giữa NST bố và mẹ.', 'Crossing-over exchanges chromosome segments in prophase I, recombining alleles.', '减I前期同源染色体非姐妹染色单体交换片段，实现基因重组。', '減数第一分裂前期に相同染色体が一部を交換し組換えを起こします。', '감수 1분열 전기에 염색체 일부가 교환되어 유전자 재조합이 일어납니다.', 'Le crossing-over échange des segments entre chromosomes homologues.'], [.38, .48], [.2, .3, .32, .38]),
    bioComp('gametes', ['4 tế bào giao tử đơn bội (n)', 'Four haploid gametes (n)', '4 个单倍体配子 (n)', '4個の半数体配偶子 (n)', '4개의 생식세포 (n)', 'Quatre gamètes haploïdes (n)'], ['Mang một nửa số lượng NST (n) với các tổ hợp gen khác biệt nhau.', 'Carry half the chromosome count (n) with diverse allele combinations.', '携带减半的染色体数 (n) 及各异的遗传组合。', '半減した染色体数 (n) と多様な遺伝子組合せを持ちます。', '절반으로 줄어든 염색체(n)와 서로 다른 유전자 조합을 가집니다.', 'Contiennent n chromosomes avec des combinaisons alléliques variées.'], [.7, .52], [.54, .26, .3, .48])
  ],
  'dna-structure-replication': [
    bioComp('helix', ['Chuỗi xoắn kép DNA gốc', 'Parent DNA double helix', '亲代 DNA 双螺旋', '親 DNA 二重らせん', '모 DNA 이중나선', 'Double hélice mère'], ['Gồm 2 mạch polynucleotide ngược chiều 3\'→5\' và 5\'→3\' liên kết theo nguyên tắc bổ sung A-T, G-C.', 'Antiparallel sugar-phosphate strands joined by complementary A-T and G-C rungs.', '两条反向平行核苷酸链通过 A-T 与 G-C 碱基互补配对连接。', '逆平行の2本鎖が A-T・G-C の相補的塩基対で結ばれています。', '역평행 두 가닥이 A-T와 G-C 상보적 염기쌍으로 결합해 있습니다.', 'Deux brins antiparallèles liés par les paires A-T et G-C.'], [.32, .5], [.14, .22, .32, .56]),
    bioComp('helicase', ['Enzyme Helicase & chạc ba chữ Y', 'Helicase & replication fork', '解旋酶与复制叉', 'ヘリカーゼと複製フォーク', '헬리케이스와 복제 분기점', 'Hélicase et fourche'], ['Cắt đứt liên kết hydro giữa hai mạch đơn để lộ mạch khuôn cho DNA polymerase tổng hợp.', 'Unzips hydrogen bonds between strands to expose both templates.', '打开双链间氢键形成 Y 形复制叉供聚合酶合成新链。', '水素結合をほどき、複製のための鋳型鎖を露出させます。', '수소 결합을 풀어 두 가닥의 주형 가닥을 노출시킵니다.', 'Sépare les liaisons hydrogène pour exposer les brins matrices.'], [.52, .5], [.4, .34, .2, .32]),
    bioComp('daughter', ['Hai phân tử DNA con bán bảo toàn', 'Semiconservative daughter strands', '半保留子代 DNA 双链', '半保存的娘 DNA 鎖', '반보존적 딸 DNA 가닥', 'Brins fils semi-conservatifs'], ['Mỗi DNA con đều mang một mạch cũ của mẹ và một mạch mới tổng hợp.', 'Each new helix pairs one original template strand with one newly synthesized strand.', '每条子代 DNA 均包含一条亲代母链和一条新合成子链。', '各娘 DNA は親鎖1本と新生鎖1本から構成されます。', '각 딸 DNA는 기존 모가닥 1개와 새로 합성된 가닥 1개로 이루어집니다.', 'Chaque hélice fille conserve un brin parental et un brin néoformé.'], [.74, .5], [.56, .2, .3, .6])
  ],
  'transcription-rna': [
    bioComp('polymerase', ['Enzyme RNA Polymerase', 'RNA Polymerase', 'RNA 聚合酶', 'RNA ポリメラーゼ', 'RNA 중합효소', 'ARN Polymérase'], ['Tách cục bộ xoắn kép DNA và xúc tác gắn các ribonucleotide tự do theo nguyên tắc A-U, T-A, G-C.', 'Locally unwinds DNA and polymerizes ribonucleotides following A→U, T→A, G↔C.', '局部解开 DNA 双螺旋并按 A-U、T-A、G-C 配对合成 RNA。', 'DNA を局所的にほどき A→U、T→A、G↔C の規則で RNA を伸長します。', 'DNA를 부분적으로 풀고 A→U, T→A, G↔C 규칙으로 RNA를 합성합니다.', 'Ouvre localement l’ADN et polymérise l’ARN selon A→U, T→A, G↔C.'], [.48, .5], [.36, .34, .24, .32]),
    bioComp('mrna', ['Chuỗi đơn mRNA mới tổng hợp', 'Nascent mRNA strand', '新生单链 mRNA', '新生一本鎖 mRNA', '합성 중인 mRNA 가닥', 'Brin d’ARNm naissant'], ['Mang bản sao thông tin di truyền từ nhân ra tế bào chất làm khuôn cho dịch mã.', 'Carries the genetic transcript out to ribosomes for protein synthesis.', '携带遗传信息离开细胞核前往核糖体指导蛋白质合成。', '遺伝情報をリボソームへ運びタンパク質合成の鋳型となります。', '유전 정보를 세포질의 리보솜으로 전달해 단백질 합성의 주형이 됩니다.', 'Transfère le message génétique vers le ribosome.'], [.62, .68], [.44, .52, .36, .26])
  ],
  'translation-ribosome': [
    bioComp('ribosome', ['Ribosome đọc mã trên mRNA', 'Ribosome on mRNA', '核糖体与 mRNA', 'リボソームと mRNA', '리보솜과 mRNA', 'Ribosome sur ARNm'], ['Trượt từng bộ ba codon trên mRNA theo chiều 5\'→3\' để định vị đúng phân tử tRNA.', 'Scans mRNA codons 5\'→3\' and catalyzes peptide bond formation.', '沿 mRNA 从 5\'→3\' 移动读取密码子并催化肽键形成。', 'mRNA を 5\'→3\' 方向に読み取りペプチド結合を形成します。', 'mRNA를 5\'→3\' 방향으로 이동하며 펩타이드 결합을 촉매합니다.', 'Lit l’ARNm de 5\' vers 3\' et forme les liaisons peptidiques.'], [.48, .52], [.34, .34, .28, .34]),
    bioComp('polypeptide', ['Chuỗi Polypeptide đang dài ra', 'Growing polypeptide chain', '延伸中的多肽链', '伸長するポリペプチド鎖', '길어지는 폴리펩타이드 사슬', 'Chaîne polypeptidique'], ['Chuỗi các acid amin nối tiếp nhau, sau khi hoàn tất sẽ cuộn xoắn thành protein chức năng.', 'Sequence of linked amino acids that folds into a functional protein.', '氨基酸依次连接形成，完成后折叠为具有特定功能的蛋白质。', 'アミノ酸がつながった鎖で、折りたたみ後に機能性タンパク質になります。', '아미노산이 연결된 사슬로 완성 후 입체 구조를 이루어 단백질이 됩니다.', 'Chaîne d’acides aminés qui se repliera en protéine fonctionnelle.'], [.54, .26], [.38, .12, .32, .26])
  ],
  'operon-lac': [
    bioComp('operator', ['Vùng P - O & Protein ức chế', 'Promoter/Operator & Repressor', '启动/操纵区与阻遏蛋白', 'プロモーター・オペレーター', '프로모터·작동부위(O)와 억제 단백질', 'Promoteur/Opérateur et répresseur'], ['Khi vắng lactose, protein ức chế bám chặt vùng O ngăn RNA polymerase phiên mã.', 'Repressor binds operator O to block transcription whenever lactose is absent.', '无乳糖时阻遏蛋白占据操纵区 O 阻止转录。', 'ラクトースがないときリプレッサーが O に結合して転写を止めます。', '젖당이 없을 때 억제 단백질이 O에 결합해 전사를 차단합니다.', 'Le répresseur bloque l’opérateur O en absence de lactose.'], [.36, .48], [.2, .32, .3, .36]),
    bioComp('genes', ['Cụm gene cấu trúc lacZ - lacY - lacA', 'Structural genes Z, Y, A', '结构基因 Z、Y、A', '構造遺伝子 Z・Y・A', '구조 유전자 lacZ·Y·A', 'Gènes de structure Z, Y, A'], ['Được phiên mã đồng loạt khi có lactose để tạo enzyme phân giải đường lactose.', 'Co-transcribed when lactose is present to produce lactose-metabolizing enzymes.', '有乳糖诱导时协同转录并翻译出乳糖分解酶。', 'ラクトース存在下でまとめて転写され分解酵素を合成します。', '젖당이 있을 때 함께 전사되어 젖당 분해 효소를 만듭니다.', 'Transcrits ensemble en présence de lactose.'], [.68, .52], [.5, .36, .34, .3])
  ],
  'cardiac-circulation': [
    bioComp('heart', ['Bốn ngăn tim co bóp nhịp nhàng', 'Four-chamber pumping heart', '四腔心脏泵', '4部屋の心臓ポンプ', '4개 방의 심장 펌프', 'Cœur à quatre cavités'], ['Tâm nhĩ thu rồi tâm thất thu bơm máu đẩy vào động mạch phổi và động mạch chủ.', 'Atrial and ventricular systole pump blood into pulmonary and systemic arteries.', '心房与心室交替收缩，将血液泵入肺动脉和主动脉。', '心房と心室の収縮で血液を肺動脈と大動脈へ送り出します。', '심방과 심실의 박동으로 혈액을 폐동맥과 대동맥으로 내보냅니다.', 'La systole propulse le sang vers les poumons et l’organisme.'], [.5, .5], [.36, .34, .28, .32]),
    bioComp('loops', ['Vòng tuần hoàn phổi & cơ thể', 'Pulmonary & systemic loops', '肺循环与体循环回路', '肺循環と体循環ループ', '폐순환과 체순환 고리', 'Circulations pulmonaire et systémique'], ['Máu xanh nghèo O₂ lên phổi nhận oxy trở thành máu đỏ tươi giàu O₂ đi nuôi tế bào.', 'Blue deoxygenated blood oxygenates in the lungs and returns red to body tissues.', '静脉血经肺换气变为富氧动脉血再流向全身。', '静脈血が肺で酸素を取り込み動脈血となって全身をめぐります。', '정맥혈이 폐에서 산소를 받아 동맥혈이 되어 온몸으로 공급됩니다.', 'Le sang désoxygéné s’oxygène aux poumons puis irrigue les tissus.'], [.5, .5], [.18, .2, .64, .6])
  ],
  'lung-gas-exchange': [
    bioComp('alveoli', ['Phổi & chùm phế nang', 'Lungs & alveolar cluster', '肺叶与肺泡群', '肺葉と肺胞', '폐엽과 폐포 다발', 'Poumons et alvéoles'], ['Giãn nở khi cơ hoành hạ xuống, nơi O₂ đi vào máu và CO₂ khuếch tán ra ngoài.', 'Expands as the diaphragm lowers, exchanging O₂ and CO₂ with capillary blood.', '随膈肌下降扩张，是 O₂ 入血和 CO₂ 排出的场所。', '横隔膜の下降で膨らみ、O₂ と CO₂ を交換します。', '횡격막이 내려가면 확장되어 O₂와 CO₂를 교환합니다.', 'Se dilate lors de l’inspiration pour échanger O₂ et CO₂.'], [.5, .44], [.26, .22, .48, .44]),
    bioComp('diaphragm', ['Cơ hoành co giãn', 'Contracting diaphragm', '膈肌运动', '横隔膜', '횡격막 근육', 'Diaphragme'], ['Hạ xuống khi hít vào để tăng thể tích lồng ngực và nâng lên khi thở ra.', 'Flattens on inhalation to lower chest pressure and rises during exhalation.', '吸气时收缩下降增大胸腔容积，呼气时舒张回升。', '吸気時に下がって胸腔を広げ、呼気時に上がります。', '들숨 때 내려가 흉강을 넓히고 날숨 때 올라갑니다.', 'S’abaisse à l’inspiration et remonte à l’expiration.'], [.5, .74], [.28, .64, .44, .2])
  ],
  'reflex-arc-synapse': [
    bioComp('pathway', ['Đường dẫn truyền hướng tâm - ly tâm', 'Sensory & motor pathway', '传入与传出神经通路', '感覚・運動神経経路', '구심성·원심성 신경 경로', 'Voies sensitive et motrice'], ['Xung điện thế hoạt động truyền từ thụ thể qua tủy sống tới cơ quan đáp ứng.', 'Action potentials travel from sensory receptor through spinal cord to muscle.', '神经冲动由感受器经脊髓中枢迅速传至效应器肌肉。', '活動電位が受容器から脊髄を経て筋肉へ伝わります。', '활동 전위가 수용기에서 척수를 거쳐 근육으로 전달됩니다.', 'L’influx circule du récepteur à la moelle puis au muscle.'], [.5, .5], [.16, .24, .68, .52]),
    bioComp('synapse', ['Khe Synapse hóa học', 'Chemical synapse', '化学突触间隙', '化学シナプス', '화학 시냅스', 'Synapse chimique'], ['Giải phóng chất dẫn truyền thần kinh vào khe synapse đảm bảo xung truyền một chiều.', 'Releases neurotransmitters across the cleft, enforcing one-way signal transmission.', '释放神经递质跨越突触间隙，保证神经冲动单向传递。', '神経伝達物質を放出し、一方向だけの信号伝達を行います。', '신경전달물질을 분비해 신호가 한 방향으로만 전달되게 합니다.', 'Libère des neurotransmetteurs assurant une transmission unidirectionnelle.'], [.5, .36], [.38, .22, .24, .26])
  ],
  'mendel-natural-selection': [
    bioComp('population', ['Quần thể kiểu hình (AA, Aa, aa)', 'Population phenotypes', '群体表型分布', '集団の表現型分布', '집단의 표현형 분포', 'Phénotypes de la population'], ['Thay đổi tỉ lệ các cá thể thích nghi qua nhiều thế hệ dưới áp lực chọn lọc tự nhiên.', 'Shifts proportions of adaptive vs. non-adaptive phenotypes across generations.', '在自然选择压力下不同表型个体比例随世代更替而改变。', '自然選択のもとで世代ごとに適応的表現型の割合が変化します。', '자연 선택압 아래 세대를 거듭하며 적응형 표현형 비율이 변합니다.', 'Évolution des proportions phénotypiques au fil des générations.'], [.48, .52], [.22, .28, .56, .48]),
    bioComp('alleles', ['Cân bằng alen & kiểu gen', 'Allele frequency bars', '等位基因与基因型频率', '対立遺伝子頻度', '대립유전자 빈도 막대', 'Fréquences alléliques'], ['Biểu diễn p²AA, 2pqAa, q²aa biến thiên khi áp lực chọn lọc s tăng.', 'Displays p²AA, 2pqAa, and q²aa shifts as selection pressure s rises.', '直观显示选择压 s 增大时 p²AA、2pqAa 和 q²aa 的变化。', '選択圧 s に応じた p²AA・2pqAa・q²aa の変化を示します。', '선택압 s에 따른 p²AA, 2pqAa, q²aa 비율 변화를 나타냅니다.', 'Montre la variation de p²AA, 2pqAa et q²aa selon s.'], [.76, .48], [.64, .24, .24, .52])
  ]
};
