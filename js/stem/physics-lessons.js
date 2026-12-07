'use strict';

/*
 * 15 Interactive Physics Simulations (THCS KHTN 6-9 & THPT Vat li 10-12, GDPT 2018)
 * Curated from PhysicsHub (physicshub.github.io/simulations) and SimuPhysics (simuphysics.com).
 */
const PHYSICS_PREVIEW = {
  title: 'Vật lý',
  summary: 'Thực hành cơ học, dao động sóng, quang học, điện từ và lượng tử chuẩn THCS - THPT.'
};

const PHYSICS_LESSONS = [
  {
    id: 'free-fall-gravity',
    kind: 'free-fall',
    duration: 10000,
    title: [
      'Rơi tự do và va chạm nảy',
      'Free fall and elastic bounce',
      '自由落体与弹性碰撞',
      '自由落下と弾性バウンド',
      '자유 낙하와 탄성 충돌',
      'Chute libre et rebond élastique'
    ],
    summary: [
      'Khảo sát chuyển động rơi dưới trọng lực g, va chạm nảy theo hệ số e và biến thiên cơ năng Wđ - Wt.',
      'Explore falling under gravity g, elastic bounce restitution e, and kinetic-potential energy conversion.',
      '研究重力加速度 g 下的自由落体运动、恢复系数 e 决定的反弹以及动能与势能转化。',
      '重力加速度 g による自由落下、反発係数 e のバウンド、エネルギー変換を調べます。',
      '중력가속도 g에서의 자유 낙하, 반발 계수 e에 따른 충돌과 에너지 전환을 탐구합니다.',
      'Explorez la chute sous gravité g, le rebond selon e et l’échange d’énergie cinétique-potentielle.'
    ],
    explanation: [
      'Khi bỏ qua sức cản không khí, vật rơi tự do chuyển động thẳng nhanh dần đều theo phương thẳng đứng với gia tốc trọng trường g (g ≈ 9,8 m/s² trên Trái Đất): v = g·t và h = ½g·t². Trong quá trình rơi, thế năng trọng trường chuyển hóa thành động năng; khi chạm sàn với hệ số đàn hồi e, vận tốc bật lên giảm còn e·v nên độ cao cực đại lần nảy kế tiếp là h₁ = h·e².',
      'Neglecting air drag, a freely falling object accelerates downward at g (9.8 m/s² on Earth) with v = g·t and s = ½g·t². Potential energy converts cleanly to kinetic energy until impact, where restitution e scales rebound speed to e·v and peak height to h₁ = h·e².',
      '忽略空气阻力时，自由落体以重力加速度 g 做初速为零的匀加速直线运动：v = g·t、h = ½g·t²。下落中重力势能转化为动能，触地后受恢复系数 e 影响反弹高度为 h₁ = h·e²。',
      '空気抵抗を無視すると自由落下は v = g·t、h = ½g·t² の等加速度運動となり、位置エネルギーが運動エネルギーへ変換されます。反発係数 e により次の高さは h₁ = h·e² となります。',
      '공기 저항이 없으면 자유 낙하는 v = g·t, h = ½g·t²의 등가속도 운동이며 위치 에너지가 운동 에너지로 바뀝니다. 충돌 후 반발 높이는 h₁ = h·e²입니다.',
      'Sans traînée, la chute libre suit v = g·t et h = ½g·t². L’énergie potentielle devient cinétique puis le rebond atteint h₁ = h·e².'
    ],
    params: [
      { label: ['Độ cao ban đầu h', 'Initial height h', '初始高度 h', '初期高さ h', '초기 높이 h', 'Hauteur initiale h'], min: 2, max: 50, step: 1, value: 20, unit: 'm', digits: 0 },
      { label: ['Hệ số đàn hồi e', 'Restitution coefficient e', '恢复系数 e', '反発係数 e', '반발 계수 e', 'Coefficient e'], min: 0.2, max: 0.95, step: 0.05, value: 0.8, unit: '1', digits: 2 },
      { label: ['Gia tốc trọng trường g', 'Gravity g', '重力加速度 g', '重力加速度 g', '중력가속도 g', 'Gravité g'], min: 1.6, max: 25.0, step: 0.2, value: 9.8, unit: 'm/s²', digits: 1 }
    ],
    metrics: [
      { label: ['Thời gian chạm đất', 'Fall time t', '落地时间 t', '落下時間 t', '낙하 시간 t', 'Temps de chute t'], unit: 's', digits: 2, calc: (p, v) => Math.sqrt((2 * v[0]) / Math.max(0.1, v[2] || 9.8)) },
      { label: ['Vận tốc chạm đất', 'Impact speed v', '落地速度 v', '衝突速度 v', '충돌 속력 v', 'Vitesse d’impact v'], unit: 'm/s', digits: 1, calc: (p, v) => Math.sqrt(2 * (v[2] || 9.8) * v[0]) },
      { label: ['Độ cao nảy lần 1', 'First rebound height', '首次反弹高度', '初回跳ね返り高さ', '첫 반발 높이', 'Hauteur 1er rebond'], unit: 'm', digits: 2, calc: (p, v) => v[0] * v[1] * v[1] }
    ],
    quiz: [
      {
        question: [
          'Nếu tăng độ cao thả rơi tự do lên 4 lần (giữ nguyên g), thời gian rơi chạm đất thay đổi như thế nào?',
          'If free-fall drop height increases 4× at constant g, how does fall time change?'
        ],
        options: [
          ['Tăng 2 lần', 'Increases 2×'],
          ['Tăng 4 lần', 'Increases 4×'],
          ['Giảm 2 lần', 'Decreases 2×']
        ],
        answer: 0,
        explanation: [
          'Từ công thức h = ½gt² ⇒ t = √(2h/g), thời gian rơi tỉ lệ thuận với căn bậc hai của độ cao nên h tăng 4 lần thì t tăng 2 lần.',
          'From t = √(2h/g), fall time scales with the square root of height, so 4× height gives 2× fall time.'
        ]
      },
      {
        question: [
          'Với hệ số đàn hồi e = 0,8, phần cơ năng còn lại sau lần nảy đầu tiên xấp xỉ bao nhiêu phần trăm?',
          'With restitution e = 0.8, roughly what percentage of mechanical energy remains after the first bounce?'
        ],
        options: [
          ['80%', '80%'],
          ['64%', '64%'],
          ['36%', '36%']
        ],
        answer: 1,
        explanation: [
          'Thế năng cực đại tỉ lệ với độ cao: h₁ = h·e² = 0,8²·h = 0,64·h, tức còn 64% cơ năng (36% chuyển thành nhiệt và âm thanh).',
          'Peak height scales as e² = 0.64, keeping 64% of mechanical energy.'
        ]
      }
    ]
  },
  {
    id: 'projectile-motion',
    kind: 'projectile',
    duration: 10000,
    title: [
      'Chuyển động ném xiên',
      'Projectile parabolic motion',
      '斜抛运动轨迹',
      '斜方投射と放物運動',
      '포물선 투사 운동',
      'Mouvement parabolique d’un projectile'
    ],
    summary: [
      'Phân tích hai chuyển động thành phần ngang - dọc từ độ cao h₀ và tìm tầm xa, độ cao cực đại.',
      'Decompose horizontal and vertical motion from launch height h₀ to inspect range and peak height.',
      '从发射高度 h₀ 分解水平与竖直分运动，分析射程、飞行时间与最大高度。',
      '発射高さ h₀ から水平・鉛直成分を分解し、射程と最高点を調べます。',
      '발사 높이 h₀에서 수평·수직 성분을 분해해 사거리와 최고 높이를 탐구합니다.',
      'Décomposez le mouvement depuis h₀ pour étudier portée, flèche et temps de vol.'
    ],
    explanation: [
      'Chuyển động ném xiên là sự tổng hợp hai chuyển động độc lập: chuyển động thẳng đều theo phương ngang với vₓ = v₀cosα và chuyển động thẳng biến đổi đều theo phương đứng dưới gia tốc g (vᵧ = v₀sinα - gt). Quỹ đạo có dạng đường parabol; khi ném từ mặt đất (h₀ = 0), góc 45° cho tầm xa lớn nhất.',
      'Projectile motion superposes uniform horizontal velocity vₓ = v₀cosα with gravity-accelerated vertical velocity vᵧ = v₀sinα - gt along a parabola. From flat ground (h₀ = 0), 45° yields maximum range.',
      '斜抛运动由水平匀速运动（vₓ = v₀cosα）和竖直匀变速运动（vᵧ = v₀sinα - gt）叠加而成，轨迹为抛物线；从平地发射时 45° 射程最大。',
      '斜方投射は水平等速（vₓ = v₀cosα）と鉛直加速度運動（vᵧ = v₀sinα - gt）の合成であり、軌道は放物線を描きます。',
      '포물선 운동은 수평 등속 운동과 수직 등가속도 운동이 합쳐진 것으로, 지면(h₀=0)에서는 45°일 때 사거리가 최대입니다.',
      'La trajectoire parabolique associe vₓ = v₀cosα constant et vᵧ = v₀sinα - gt soumis à la pesanteur.'
    ],
    params: [
      { label: ['Vận tốc đầu v₀', 'Launch speed v₀', '初速度 v₀', '初速度 v₀', '초기 속력 v₀', 'Vitesse initiale v₀'], min: 5, max: 40, step: 1, value: 20, unit: 'm/s', digits: 0 },
      { label: ['Góc ném α', 'Launch angle α', '抛射角 α', '投射角 α', '발사각 α', 'Angle α'], min: 15, max: 75, step: 1, value: 45, unit: '°', digits: 0 },
      { label: ['Độ cao bệ phóng h₀', 'Launch height h₀', '发射高度 h₀', '発射台高さ h₀', '발사대 높이 h₀', 'Hauteur départ h₀'], min: 0, max: 20, step: 1, value: 2, unit: 'm', digits: 0 }
    ],
    metrics: [
      {
        label: ['Tầm xa L', 'Horizontal range L', '水平射程 L', '水平到達距離 L', '수평 도달 거리 L', 'Portée L'],
        unit: 'm',
        digits: 1,
        calc: (p, v) => {
          const a = (v[1] * Math.PI) / 180;
          const vx = v[0] * Math.cos(a);
          const vy = v[0] * Math.sin(a);
          const h0 = v[2] || 0;
          const t = (vy + Math.sqrt(vy * vy + 2 * 9.81 * h0)) / 9.81;
          return vx * t;
        }
      },
      {
        label: ['Độ cao cực đại H', 'Max height H', '最大高度 H', '最高点 H', '최고 높이 H', 'Flèche H'],
        unit: 'm',
        digits: 1,
        calc: (p, v) => (v[2] || 0) + Math.pow(v[0] * Math.sin((v[1] * Math.PI) / 180), 2) / (2 * 9.81)
      },
      {
        label: ['Thời gian bay T', 'Flight time T', '飞行时间 T', '飛行時間 T', '비행 시간 T', 'Temps de vol T'],
        unit: 's',
        digits: 2,
        calc: (p, v) => {
          const a = (v[1] * Math.PI) / 180;
          const vy = v[0] * Math.sin(a);
          const h0 = v[2] || 0;
          return (vy + Math.sqrt(vy * vy + 2 * 9.81 * h0)) / 9.81;
        }
      }
    ],
    quiz: [
      {
        question: [
          'Tại đỉnh cao nhất của quỹ đạo ném xiên, đại lượng nào có giá trị bằng 0?',
          'At the apex of a projectile trajectory, which quantity equals zero?'
        ],
        options: [
          ['Vận tốc theo phương ngang vₓ', 'Horizontal velocity vₓ'],
          ['Vận tốc theo phương thẳng đứng vᵧ', 'Vertical velocity vᵧ'],
          ['Gia tốc trọng trường g', 'Gravitational acceleration g']
        ],
        answer: 1,
        explanation: [
          'Tại điểm cao nhất vật ngừng đi lên nên vᵧ = 0, trong khi vₓ = v₀cosα và gia tốc trọng trường g vẫn giữ nguyên không đổi.',
          'At the apex upward motion pauses so vᵧ = 0, while horizontal speed vₓ and gravity g continue unchanged.'
        ]
      },
      {
        question: [
          'Khi bỏ qua sức cản không khí và ném từ mặt đất (h₀ = 0), cặp góc ném nào dưới đây cho cùng tầm xa?',
          'Without air drag from flat ground (h₀ = 0), which pair of launch angles gives the exact same range?'
        ],
        options: [
          ['30° và 60°', '30° and 60°'],
          ['20° và 50°', '20° and 50°'],
          ['45° và 60°', '45° and 60°']
        ],
        answer: 0,
        explanation: [
          'Từ L = v₀²sin(2α)/g, hai góc phụ nhau (α₁ + α₂ = 90°) có sin(2α₁) = sin(2α₂) nên cho cùng tầm xa.',
          'Complementary angles summing to 90° yield equal sin(2α) values and identical range.'
        ]
      }
    ]
  },
  {
    id: 'inclined-plane-forces',
    kind: 'incline',
    duration: 10000,
    title: [
      'Mặt phẳng nghiêng và ma sát',
      'Inclined plane and friction',
      '斜面受力与摩擦',
      '斜面上の力のつり合いと摩擦',
      '빗면에서의 힘과 마찰',
      'Plan incliné et frottement'
    ],
    summary: [
      'Phân tích trọng lực P thành thành phần kéo trượt Pₓ và nén mặt N cùng lực ma sát Fₘₛ trên dốc nghiêng.',
      'Resolve weight P into parallel Pₓ and normal N components alongside kinetic friction Ff.',
      '将重力分解为沿斜面分力 Pₓ 与法向分力 N，探究倾角、质量与摩擦系数对滑动加速度的影响。',
      '重力を斜面平行成分 Pₓ と垂直成分 N に分解し、摩擦と加速度の関係を調べます。',
      '중력을 빗면 평행 성분 Pₓ와 수직 성분 N으로 분해해 마찰과 가속도를 분석합니다.',
      'Décomposez le poids en composantes parallèle et normale pour étudier le frottement.'
    ],
    explanation: [
      'Đặt vật khối lượng m trên mặt phẳng nghiêng góc α: trọng lực P = mg phân tích thành lực kéo dọc dốc Pₓ = mg·sinα và lực nén vuông góc mặt nghiêng N = mg·cosα. Vật bắt đầu trượt xuống khi tanα > μ, khi đó gia tốc trượt a = g(sinα - μ·cosα) không phụ thuộc vào khối lượng m.',
      'On a ramp tilted at angle α, weight mg splits into downslope pull Pₓ = mg·sinα and normal force N = mg·cosα. Sliding occurs when tanα > μ with acceleration a = g(sinα - μ·cosα), independent of mass m.',
      '倾角为 α 的斜面上，重力分解为下滑力 Pₓ = mg·sinα 和正压力 mg·cosα。当 tanα > μ 时物块以 a = g(sinα - μ·cosα) 下滑，加速度与质量无关。',
      '傾斜角 α の斜面では下滑力 Pₓ = mg·sinα と垂直抗力 N = mg·cosα が働き、tanα > μ のとき質量に依らず a = g(sinα - μ·cosα) で滑ります。',
      '경사각 α 빗면에서 Pₓ = mg·sinα, N = mg·cosα가 작용하며 tanα > μ일 때 질량과 무관하게 a = g(sinα - μ·cosα)로 가속합니다.',
      'Sur un plan incliné d’angle α, le bloc glisse dès que tanα > μ avec a = g(sinα - μ·cosα), indépendamment de la masse.'
    ],
    params: [
      { label: ['Góc nghiêng α', 'Incline angle α', '斜面倾角 α', '傾斜角 α', '경사각 α', 'Angle α'], min: 10, max: 60, step: 1, value: 30, unit: '°', digits: 0 },
      { label: ['Hệ số ma sát μ', 'Friction coefficient μ', '摩擦系数 μ', '摩擦係数 μ', '마찰 계수 μ', 'Frottement μ'], min: 0, max: 0.6, step: 0.02, value: 0.15, unit: '1', digits: 2 },
      { label: ['Khối lượng vật m', 'Block mass m', '物块质量 m', '物体の質量 m', '물체 질량 m', 'Masse m'], min: 1, max: 10, step: 0.5, value: 2, unit: 'kg', digits: 1 }
    ],
    metrics: [
      { label: ['Thành phần kéo Pₓ', 'Downslope pull Pₓ', '下滑分力 Pₓ', '斜面方向力 Pₓ', '빗면 방향 힘 Pₓ', 'Composante Pₓ'], unit: 'N', digits: 2, calc: (p, v) => (v[2] || 2) * 9.81 * Math.sin((v[0] * Math.PI) / 180) },
      { label: ['Lực ma sát Fₘₛ', 'Friction force Ff', '摩擦力 Ff', '摩擦力 Ff', '마찰력 Ff', 'Frottement Ff'], unit: 'N', digits: 2, calc: (p, v) => v[1] * (v[2] || 2) * 9.81 * Math.cos((v[0] * Math.PI) / 180) },
      { label: ['Gia tốc trượt a', 'Sliding accel. a', '滑动加速度 a', '滑り加速度 a', '미끄럼 가속도 a', 'Accélération a'], unit: 'm/s²', digits: 2, calc: (p, v) => Math.max(0, 9.81 * (Math.sin((v[0] * Math.PI) / 180) - v[1] * Math.cos((v[0] * Math.PI) / 180))) }
    ],
    quiz: [
      {
        question: [
          'Điều kiện để vật bắt đầu tự trượt xuống mặt phẳng nghiêng góc α có hệ số ma sát μ là gì?',
          'What is the threshold condition for a block to slide down an incline of angle α and friction μ?'
        ],
        options: [
          ['tan(α) > μ', 'tan(α) > μ'],
          ['sin(α) > μ·tan(α)', 'sin(α) > μ·tan(α)'],
          ['Khối lượng m càng lớn vật càng trượt nhanh hơn', 'Heavier mass accelerates faster down the slope']
        ],
        answer: 0,
        explanation: [
          'Vật trượt khi mg·sinα > μ·mg·cosα, rút gọn mg hai vế thu được sinα/cosα = tanα > μ.',
          'Sliding starts when mg·sinα > μ·mg·cosα, which simplifies directly to tanα > μ.'
        ]
      },
      {
        question: [
          'Khi góc nghiêng α tăng lên nhưng ma sát vẫn giữ μ = 0,2, áp lực vuông góc N lên mặt nghiêng thay đổi ra sao?',
          'As incline angle α increases at constant μ = 0.2, what happens to normal force N?'
        ],
        options: [
          ['Tăng lên theo sinα', 'Increases with sinα'],
          ['Giảm xuống theo cosα', 'Decreases with cosα'],
          ['Không đổi', 'Remains constant']
        ],
        answer: 1,
        explanation: [
          'Vì N = mg·cosα và cosα giảm dần khi α tăng từ 0° đến 90°, phản lực pháp tuyến N giảm xuống.',
          'Since N = mg·cosα and cosα decreases between 0° and 90°, normal force N decreases.'
        ]
      }
    ]
  },
  {
    id: 'circular-centripetal',
    kind: 'circular',
    duration: 10000,
    title: [
      'Chuyển động tròn đều & lực hướng tâm',
      'Circular motion & centripetal force',
      '匀速圆周运动与向心力',
      '等速円運動と向心力',
      '등속 원운동과 구심력',
      'Mouvement circulaire et force centripète'
    ],
    summary: [
      'Quan sát vectơ vận tốc tiếp tuyến, gia tốc hướng tâm và lực kế đo lực hướng tâm Fₕₜ = mω²r.',
      'Observe tangential velocity, centripetal acceleration, and tension gauge measuring Fc = mω²r.',
      '观察切线速度矢量、向心加速度与测量向心力 F_c = mω²r 的弹簧测力计。',
      '接線速度、向心加速度、および向心力 F_c = mω²r を測るばね張力計を観察します。',
      '접선 속도 벡터, 구심 가속도 및 구심력 F_c = mω²r의 변화를 실시간 관찰합니다.',
      'Observez vitesse tangentielle, accélération centripète et tension mesurant Fc = mω²r.'
    ],
    explanation: [
      'Trong chuyển động tròn đều bán kính r với tốc độ góc ω, tốc độ dài v = ωr không đổi về độ lớn nhưng luôn hướng theo tiếp tuyến đường tròn. Gia tốc hướng tâm aₕₜ = ω²r = v²/r và lực hướng tâm Fₕₜ = mω²r luôn hướng vào tâm quay để giữ vật trên quỹ đạo.',
      'In uniform circular motion of radius r and angular speed ω, speed v = ωr stays tangent to the circle while inward centripetal acceleration a_c = ω²r and centripetal force Fc = mω²r pull toward the center.',
      '匀速圆周运动中线速度 v = ωr 沿切线方向，指向圆心的向心加速度 a_c = ω²r 与向心力 F_c = mω²r 不断改变速度方向。',
      '等速円運動では速さ v = ωr が接線方向を向き、向心加速度 a_c = ω²r と向心力 F_c = mω²r が常に中心へ向かいます。',
      '등속 원운동에서 선속도 v = ωr는 접선 방향이며 구심 가속도 a_c = ω²r와 구심력 F_c = mω²r는 항상 회전 중심을 향합니다.',
      'En mouvement circulaire uniforme, v = ωr est tangentiel et la force centripète Fc = mω²r pointe vers le centre.'
    ],
    params: [
      { label: ['Bán kính r', 'Orbit radius r', '轨道半径 r', '軌道半径 r', '궤도 반지름 r', 'Rayon r'], min: 0.5, max: 5, step: 0.1, value: 2, unit: 'm', digits: 1 },
      { label: ['Tốc độ góc ω', 'Angular speed ω', '角速度 ω', '角速度 ω', '각속도 ω', 'Vitesse ω'], min: 0.5, max: 6, step: 0.1, value: 2.5, unit: 'rad/s', digits: 1 },
      { label: ['Khối lượng m', 'Mass m', '质量 m', '質量 m', '질량 m', 'Masse m'], min: 0.5, max: 5, step: 0.5, value: 1.5, unit: 'kg', digits: 1 }
    ],
    metrics: [
      { label: ['Tốc độ dài v', 'Linear speed v', '线速度 v', '速さ v', '선속력 v', 'Vitesse v'], unit: 'm/s', digits: 2, calc: (p, v) => v[0] * v[1] },
      { label: ['Gia tốc hướng tâm aₕₜ', 'Centripetal a_c', '向心加速度 a_c', '向心加速度 a_c', '구심 가속도 a_c', 'Accélération a_c'], unit: 'm/s²', digits: 2, calc: (p, v) => v[1] * v[1] * v[0] },
      { label: ['Lực hướng tâm Fₕₜ', 'Centripetal force Fc', '向心力 Fc', '向心力 Fc', '구심력 Fc', 'Force Fc'], unit: 'N', digits: 2, calc: (p, v) => (v[2] || 1.5) * v[1] * v[1] * v[0] }
    ],
    quiz: [
      {
        question: [
          'Nếu giữ nguyên bán kính r nhưng tăng tốc độ góc ω lên 2 lần, lực hướng tâm Fₕₜ thay đổi ra sao?',
          'If radius r stays fixed and angular speed ω doubles, how does centripetal force Fc change?'
        ],
        options: [
          ['Tăng 2 lần', 'Doubles (2×)'],
          ['Tăng 4 lần', 'Quadruples (4×)'],
          ['Giảm 2 lần', 'Halves (0.5×)']
        ],
        answer: 1,
        explanation: [
          'Từ Fₕₜ = mω²r, lực hướng tâm tỉ lệ thuận với bình phương tốc độ góc ω², nên ω tăng 2 lần thì Fₕₜ tăng 4 lần.',
          'Because Fc = mω²r depends on ω squared, doubling ω multiplies Fc by 4.'
        ]
      },
      {
        question: [
          'Nếu dây nối vật quay bị đứt đột ngột, ngay khoảnh khắc đó vật sẽ bay theo hướng nào?',
          'If the tether suddenly snaps during rotation, which direction does the object immediately travel?'
        ],
        options: [
          ['Dọc theo phương bán kính hướng ra ngoài', 'Radially outward from center'],
          ['Dọc theo phương tiếp tuyến tại điểm đứt', 'Along the tangent at that point'],
          ['Rơi thẳng đứng xuống ngay lập tức', 'Straight downward without horizontal motion']
        ],
        answer: 1,
        explanation: [
          'Do quán tính, khi lực hướng tâm biến mất, vật giữ nguyên vectơ vận tốc tức thời đang nằm dọc theo tiếp tuyến quỹ đạo.',
          'By inertia, removing centripetal force lets the mass continue along its instantaneous tangential velocity.'
        ]
      }
    ]
  },
  {
    id: 'momentum-collisions',
    kind: 'collision',
    duration: 10000,
    title: [
      'Va chạm và bảo toàn động lượng',
      'Collisions and momentum conservation',
      '碰撞与动量守恒',
      '衝突と運動量保存則',
      '충돌과 운동량 보존',
      'Collisions et conservation de la quantité de mouvement'
    ],
    summary: [
      'So sánh va chạm đàn hồi (e = 1) và va chạm mềm (e = 0) trên đệm khí với khối lượng và vận tốc tùy chỉnh.',
      'Compare elastic (e = 1) and inelastic (e = 0) collisions on an air track across mass and velocity.',
      '在气垫导轨上调节质量 m₁、初速度 v₁ 和恢复系数 e，对比弹性与非弹性碰撞的动量及动能变化。',
      'エアトラック上で質量 m₁・初速度 v₁・反発係数 e を変え、弾性衝突と非弾性衝突を比較します。',
      '에어 트랙에서 질량 m₁·초기 속력 v₁·반발 계수 e를 바꾸며 탄성·비탄성 충돌을 비교합니다.',
      'Comparez chocs élastiques (e = 1) et inélastiques (e = 0) sur banc à coussin d’air.'
    ],
    explanation: [
      'Trên hệ đệm khí ít ma sát (hệ cô lập), tổng động lượng p = m₁v₁ + m₂v₂ luôn bảo toàn trước và sau va chạm. Với e = 1 (va chạm hoàn toàn đàn hồi), cả động lượng và động năng đều bảo toàn; khi e = 0 (va chạm mềm), hai xe dính làm một và chuyển phần năng lượng mất đi thành nhiệt.',
      'On a low-friction air track, total momentum p = m₁v₁ + m₂v₂ stays strictly conserved. At e = 1 (elastic), kinetic energy is also conserved; at e = 0 (inelastic), the carts stick together and convert lost kinetic energy to heat.',
      '在近似孤立的导轨上，碰撞前后总动量 m₁v₁ + m₂v₂ 保持守恒。e = 1 时动能同样守恒；e = 0 时两车合为一体，部分动能转化为内能。',
      '摩擦の少ない系では運動量 m₁v₁ + m₂v₂ が常に保存されます。e = 1 では運動エネルギーも保存され、e = 0 では合体して熱に変わります。',
      '마찰이 거의 없는 계에서 충돌 전후 총 운동량 m₁v₁ + m₂v₂는 보존됩니다. e=1이면 운동 에너지도 보존되고 e=0이면 붙어 이동합니다.',
      'Sur un rail isolé, la quantité de mouvement m₁v₁ + m₂v₂ est toujours conservée ; l’énergie cinétique ne l’est qu’à e = 1.'
    ],
    params: [
      { label: ['Khối lượng xe 1 (m₂=2kg)', 'Cart 1 mass m₁ (m₂=2kg)', '1号车质量 m₁', '台車1の質量 m₁', '수레 1 질량 m₁', 'Masse chariot 1 m₁'], min: 1, max: 8, step: 0.2, value: 2, unit: 'kg', digits: 1 },
      { label: ['Hệ số đàn hồi e', 'Restitution e', '恢复系数 e', '反発係数 e', '반발 계수 e', 'Restitution e'], min: 0, max: 1, step: 0.05, value: 1, unit: '1', digits: 2 },
      { label: ['Vận tốc đầu xe 1 v₁', 'Initial velocity v₁', '1号车初速度 v₁', '台車1の初速度 v₁', '수레 1 초기 속도 v₁', 'Vitesse initiale v₁'], min: 1, max: 8, step: 0.5, value: 4, unit: 'm/s', digits: 1 }
    ],
    metrics: [
      { label: ['Vận tốc xe 1 sau va chạm', 'Cart 1 final velocity', '碰后1号车速度', '衝突後の台車1速度', '충돌 후 수레 1 속도', 'Vitesse finale 1'], unit: 'm/s', digits: 2, calc: (p, v) => ((v[0] - v[1] * 2) / (v[0] + 2)) * (v[2] || 4) },
      { label: ['Vận tốc xe 2 sau va chạm', 'Cart 2 final velocity', '碰后2号车速度', '衝突後の台車2速度', '충돌 후 수레 2 속도', 'Vitesse finale 2'], unit: 'm/s', digits: 2, calc: (p, v) => (((1 + v[1]) * v[0]) / (v[0] + 2)) * (v[2] || 4) },
      {
        label: ['Động năng còn lại', 'Kinetic energy retained', '保留的动能比例', '残存運動エネルギー', '남은 운동 에너지', 'Énergie conservée'],
        unit: '%',
        digits: 1,
        calc: (p, v) => {
          const v1i = v[2] || 4;
          const v1p = ((v[0] - v[1] * 2) / (v[0] + 2)) * v1i;
          const v2p = (((1 + v[1]) * v[0]) / (v[0] + 2)) * v1i;
          return ((v[0] * v1p * v1p + 2 * v2p * v2p) / (v[0] * v1i * v1i)) * 100;
        }
      }
    ],
    quiz: [
      {
        question: [
          'Hai xe có khối lượng bằng nhau (m₁ = m₂ = 2 kg), xe 2 đứng yên, va chạm hoàn toàn đàn hồi (e = 1). Sau va chạm điều gì xảy ra?',
          'Two equal-mass carts (m₁ = m₂ = 2 kg, cart 2 at rest) collide completely elastically (e = 1). What occurs?'
        ],
        options: [
          ['Xe 1 dừng lại hoàn toàn, truyền toàn bộ vận tốc cho xe 2', 'Cart 1 stops completely and transfers its entire velocity to cart 2'],
          ['Hai xe dính vào nhau chạy với vận tốc v₁/2', 'Both carts stick together at speed v₁/2'],
          ['Xe 1 nảy ngược lại với vận tốc -v₁', 'Cart 1 bounces backward at -v₁']
        ],
        answer: 0,
        explanation: [
          'Khi m₁ = m₂ và e = 1, từ bảo toàn động lượng và động năng ta có v₁\' = 0 và v₂\' = v₁.',
          'With equal masses and e = 1, momentum and energy conservation give v₁\' = 0 and v₂\' = v₁.'
        ]
      },
      {
        question: [
          'Đại lượng vật lý nào luôn bảo toàn trong cả va chạm đàn hồi lẫn va chạm mềm (hệ cô lập)?',
          'Which physical quantity is conserved in both elastic and inelastic collisions (isolated system)?'
        ],
        options: [
          ['Tổng động năng của hệ', 'Total kinetic energy'],
          ['Tổng động lượng của hệ', 'Total linear momentum'],
          ['Vận tốc tương đối của hai vật', 'Relative speed between carts']
        ],
        answer: 1,
        explanation: [
          'Nội lực va chạm trực đối cân bằng theo định luật III Newton nên tổng động lượng p = m₁v₁ + m₂v₂ luôn bảo toàn.',
          'Internal impact forces cancel pairwise, keeping total momentum conserved in all collisions.'
        ]
      }
    ]
  },
  {
    id: 'hydrostatic-pressure',
    kind: 'hydrostatic',
    duration: 9500,
    title: [
      'Áp suất chất lỏng & bình thông nhau',
      'Hydrostatic pressure & connected vessels',
      '液体压强与连通器',
      '水圧と連通管の原理',
      '유체 압력과 연통관',
      'Pression hydrostatique et vases communicants'
    ],
    summary: [
      'Đo trực tiếp áp suất p = p₀ + ρgh theo độ sâu h và mật độ chất lỏng ρ bằng áp kế trong bình thông nhau 3 nhánh.',
      'Measure gauge and total fluid pressure p = p₀ + ρgh inside a 3-arm connected vessel apparatus.',
      '在三支连通器中调节深度 h 与液体密度 ρ，观测静水压强计指针偏转。',
      '3枝連通管で深さ h と液体密度 ρ による圧力計の変化を測定します。',
      '세 갈래 연통관에서 깊이 h와 밀도 ρ에 따른 압력계 바늘 변화를 관찰합니다.',
      'Mesurez la pression p = p₀ + ρgh au manomètre dans un vase communicant à 3 branches.'
    ],
    explanation: [
      'Theo định luật Pascal và công thức áp suất chất lỏng, áp suất thủy tĩnh ở độ sâu h là p_tĩnh = ρgh, cộng thêm áp suất khí quyển p₀ trên mặt thoáng cho áp suất toàn phần p = p₀ + ρgh. Áp suất chỉ phụ thuộc độ sâu h và khối lượng riêng ρ, hoàn toàn độc lập với tiết diện hay hình dạng nhánh bình.',
      'Hydrostatic gauge pressure at depth h equals ρgh, and total pressure adds atmospheric pressure p₀. Pressure depends solely on depth h and density ρ regardless of vessel shape or width.',
      '静止液体内部压强 p = p₀ + ρgh 只取决于深度 h 和液体密度 ρ，与容器截面积及倾斜形状无关。',
      '静水圧 p = p₀ + ρgh は深さ h と密度 ρ だけで決まり、容器の太さや傾きに依存しません。',
      '유체 압력 p = p₀ + ρgh는 깊이 h와 밀도 ρ에만 의존하며 용기 굵기나 기울기와 무관합니다.',
      'La pression hydrostatique p = p₀ + ρgh dépend uniquement de la profondeur h et de la densité ρ.'
    ],
    params: [
      { label: ['Độ sâu h', 'Depth h', '深度 h', '深さ h', '깊이 h', 'Profondeur h'], min: 0.2, max: 10, step: 0.2, value: 4, unit: 'm', digits: 1 },
      { label: ['Khối lượng riêng ρ', 'Fluid density ρ', '液体密度 ρ', '液体密度 ρ', '유체 밀도 ρ', 'Densité ρ'], min: 700, max: 1400, step: 20, value: 1000, unit: 'kg/m³', digits: 0 },
      { label: ['Áp suất khí quyển p₀', 'Atmospheric p₀', '大气压强 p₀', '大気圧 p₀', '대기압 p₀', 'Pression atm. p₀'], min: 90, max: 110, step: 1, value: 101, unit: 'kPa', digits: 0 }
    ],
    metrics: [
      { label: ['Áp suất chất lỏng p', 'Gauge pressure p', '液体压强 p', '静水圧 p', '유체 압력 p', 'Pression relative p'], unit: 'kPa', digits: 2, calc: (p, v) => (v[1] * 9.81 * v[0]) / 1000 },
      { label: ['Áp suất toàn phần', 'Absolute pressure', '总压强', '絶対圧', '절대 압력', 'Pression absolue'], unit: 'kPa', digits: 1, calc: (p, v) => (v[2] || 101) + (v[1] * 9.81 * v[0]) / 1000 },
      { label: ['Áp lực / 10 cm² màng đo', 'Force on 10 cm² sensor', '10cm²传感器受力', '10cm²膜への力', '10cm² 센서 힘', 'Force sur 10 cm²'], unit: 'N', digits: 1, calc: (p, v) => (v[1] * 9.81 * v[0]) * 0.001 }
    ],
    quiz: [
      {
        question: [
          'Tại cùng một độ sâu h = 4 m trong bình thông nhau có 3 nhánh tiết diện lớn, vừa và hẹp, nhánh nào chịu áp suất chất lỏng lớn nhất?',
          'At equal depth h = 4 m across wide, medium, and narrow vessel arms, which experiences the highest pressure?'
        ],
        options: [
          ['Nhánh rộng nhất vì chứa nhiều nước nhất', 'The widest arm because it holds more water'],
          ['Cả ba nhánh có áp suất bằng nhau (p = ρgh)', 'All three arms have equal pressure (p = ρgh)'],
          ['Nhánh hẹp nhất', 'The narrowest arm']
        ],
        answer: 1,
        explanation: [
          'Áp suất thủy tĩnh p = ρgh chỉ phụ thuộc khối lượng riêng và độ sâu h từ mặt thoáng, không phụ thuộc diện tích đáy hay lượng nước.',
          'Hydrostatic pressure p = ρgh depends only on fluid density and depth, not container volume or shape.'
        ]
      },
      {
        question: [
          'Nếu thay nước (1000 kg/m³) bằng dung dịch muối đậm đặc hơn (1200 kg/m³) ở cùng độ sâu h, áp suất chất lỏng thay đổi thế nào?',
          'Replacing water (1000 kg/m³) with brine (1200 kg/m³) at the same depth does what to gauge pressure?'
        ],
        options: [
          ['Tăng thêm 20%', 'Increases by 20%'],
          ['Giảm đi 20%', 'Decreases by 20%'],
          ['Không đổi', 'Stays the same']
        ],
        answer: 0,
        explanation: [
          'Vì p tỉ lệ thuận với ρ nên tăng khối lượng riêng từ 1000 lên 1200 làm áp suất tăng thêm 20%.',
          'Since p scales directly with density ρ, raising ρ by 20% raises pressure by 20%.'
        ]
      }
    ]
  },
  {
    id: 'harmonic-spring',
    kind: 'spring',
    duration: 10000,
    title: [
      'Con lắc lò xo & định luật Hooke',
      'Spring-mass harmonic oscillator',
      '弹簧振子与胡克定律',
      'ばね振り子とフックの法則',
      '용수철 진자와 훅의 법칙',
      'Oscillateur masse-ressort et loi de Hooke'
    ],
    summary: [
      'Khảo sát dao động điều hòa thẳng đứng, vòng tròn pha quay đồng bộ và cơ năng W = ½kA².',
      'Observe vertical SHM, synchronized phase-circle phasor, and total mechanical energy W = ½kA².',
      '观察竖直简谐振动、同步旋转矢量相位圆与机械能 W = ½kA²。',
      '鉛直単振動、同期回転する位相円、力学的エネルギー W = ½kA² を調べます。',
      '수직 단진동, 동기화된 위상 원 회전 및 역학적 에너지 W = ½kA²를 탐구합니다.',
      'Étudiez l’oscillation verticale, le phaseur circulaire et l’énergie W = ½kA².'
    ],
    explanation: [
      'Trong giới hạn đàn hồi, lực phục hồi luôn hướng về vị trí cân bằng với độ lớn F = -k·x (định luật Hooke). Dao động điều hòa có phương trình x = A·cos(ωt + φ) với tần số góc ω = √(k/m), chu kỳ T = 2π√(m/k) và cơ năng bảo toàn W = ½kA².',
      'Within Hooke’s law (F = -k·x), the mass oscillates harmonically as x = A·cos(ωt) with angular frequency ω = √(k/m), period T = 2π√(m/k), and total mechanical energy W = ½kA².',
      '弹性限度内恢复力满足 F = -kx，振子以角频率 ω = √(k/m)、周期 T = 2π√(m/k) 做简谐振动，机械能 W = ½kA² 守恒。',
      'フックの法則 F = -kx に従う単振動は ω = √(k/m)、周期 T = 2π√(m/k)、エネルギー W = ½kA² を持ちます。',
      '훅의 법칙 F = -kx에 의한 단진동은 ω = √(k/m), 주기 T = 2π√(m/k), 역학적 에너지 W = ½kA²를 가집니다.',
      'Sous l’effet de F = -kx, la masse oscille avec ω = √(k/m), période T = 2π√(m/k) et énergie W = ½kA².'
    ],
    params: [
      { label: ['Độ cứng lò xo k', 'Spring constant k', '劲度系数 k', 'ばね定数 k', '용수철 상수 k', 'Raideur k'], min: 10, max: 120, step: 5, value: 40, unit: 'N/m', digits: 0 },
      { label: ['Khối lượng vật m', 'Attached mass m', '振子质量 m', 'おもりの質量 m', '추 질량 m', 'Masse m'], min: 0.2, max: 4, step: 0.1, value: 1, unit: 'kg', digits: 1 },
      { label: ['Biên độ dao động A', 'Amplitude A', '振幅 A', '振幅 A', '진폭 A', 'Amplitude A'], min: 2, max: 15, step: 1, value: 8, unit: 'cm', digits: 0 }
    ],
    metrics: [
      { label: ['Chu kỳ dao động T', 'Period T', '振动周期 T', '周期 T', '진동 주기 T', 'Période T'], unit: 's', digits: 2, calc: (p, v) => 2 * Math.PI * Math.sqrt(v[1] / v[0]) },
      { label: ['Tốc độ cực đại v_max', 'Peak speed v_max', '最大速率 v_max', '最大速さ v_max', '최대 속력 v_max', 'Vitesse max'], unit: 'cm/s', digits: 1, calc: (p, v) => Math.sqrt(v[0] / v[1]) * (v[2] || 8) },
      { label: ['Cơ năng toàn phần W', 'Total energy W', '总机械能 W', '全エネルギー W', '총 에너지 W', 'Énergie totale W'], unit: 'mJ', digits: 1, calc: (p, v) => 0.5 * v[0] * Math.pow((v[2] || 8) * 0.01, 2) * 1000 }
    ],
    quiz: [
      {
        question: [
          'Khi tăng biên độ dao động A lên gấp đôi (giữ nguyên k và m), chu kỳ T và cơ năng W của con lắc lò xo thay đổi thế nào?',
          'If amplitude A doubles (keeping k and m constant), how do period T and energy W change?'
        ],
        options: [
          ['Chu kỳ T không đổi, cơ năng W tăng 4 lần', 'Period T stays constant while energy W increases 4×'],
          ['Cả T và W đều tăng gấp đôi', 'Both T and W double'],
          ['T giảm một nửa, W không đổi', 'T halves and W stays constant']
        ],
        answer: 0,
        explanation: [
          'Chu kỳ T = 2π√(m/k) không phụ thuộc biên độ A, còn cơ năng W = ½kA² tỉ lệ bình phương biên độ nên tăng 4 lần.',
          'Period T = 2π√(m/k) is independent of amplitude, whereas energy W = ½kA² quadruples.'
        ]
      },
      {
        question: [
          'Ở vị trí nào lực kéo về F = -kx đạt độ lớn cực đại?',
          'Where does restoring force F = -kx reach its maximum magnitude?'
        ],
        options: [
          ['Tại vị trí cân bằng x = 0', 'At equilibrium x = 0'],
          ['Tại hai vị trí biên x = ±A', 'At the turning points x = ±A'],
          ['Tại vị trí x = A/2', 'At x = A/2']
        ],
        answer: 1,
        explanation: [
          'Độ lớn |F| = k|x| lớn nhất khi li độ đạt biên độ |x| = A và đổi chiều tại đó.',
          'Restoring force magnitude k|x| peaks at extreme displacement x = ±A.'
        ]
      }
    ]
  },
  {
    id: 'simple-pendulum',
    kind: 'pendulum',
    duration: 10000,
    title: [
      'Con lắc đơn & bảo toàn cơ năng',
      'Simple pendulum & energy exchange',
      '单摆与机械能守恒',
      '単振り子と力学的エネルギー保存',
      '단진자와 역학적 에너지 보존',
      'Pendule simple et conservation de l’énergie'
    ],
    summary: [
      'Theo dõi cung dao động, phân tích lực căng T và trọng lực P cùng chuyển hóa thế năng - động năng.',
      'Track swing arc, tension T and gravity P vectors, and gravitational-kinetic energy exchange.',
      '观察摆动圆弧、拉力与重力分解以及重力势能与动能的周期性互换。',
      '揺れの円弧、張力と重力の分解、位置・運動エネルギーの変換を調べます。',
      '진동 호, 장력·중력 벡터 분해 및 위치-운동 에너지 전환을 실시간 탐구합니다.',
      'Suivez l’arc d’oscillation, la tension T et l’échange énergie potentielle-cinétique.'
    ],
    explanation: [
      'Với góc lệch nhỏ (α₀ ≤ 10°), con lắc đơn dao động điều hòa với chu kỳ T = 2π√(l/g), không phụ thuộc vào khối lượng quả cầu hay biên độ góc (tính đẳng thời). Tại vị trí thấp nhất động năng đạt cực đại v_max = √(2gl(1 - cosα₀)) và lực căng dây đạt giá trị lớn nhất.',
      'For small angles, a simple pendulum oscillates with period T = 2π√(l/g), independent of bob mass. Speed and tension peak at the bottom while gravitational potential energy peaks at both turning points.',
      '小角度下单摆周期 T = 2π√(l/g) 仅取决于摆长 l 和重力加速度 g（等时性）。在最低点速度与绳张力均达到最大。',
      '微小角の単振り子は周期 T = 2π√(l/g) を持ち、最下点で速さと張力が最大になります。',
      '작은 진폭에서 단진자의 주기 T = 2π√(l/g)는 질량과 무관하며, 최하점에서 속력과 실의 장력이 최대가 됩니다.',
      'Aux petits angles, la période T = 2π√(l/g) est indépendante de la masse ; vitesse et tension culminent au point bas.'
    ],
    params: [
      { label: ['Chiều dài dây l', 'String length l', '摆长 l', '糸の長さ l', '실의 길이 l', 'Longueur l'], min: 0.4, max: 4, step: 0.1, value: 1.5, unit: 'm', digits: 1 },
      { label: ['Biên độ góc α₀', 'Angular amplitude α₀', '摆角振幅 α₀', '振れ角 α₀', '진폭 각 α₀', 'Amplitude α₀'], min: 4, max: 24, step: 1, value: 12, unit: '°', digits: 0 },
      { label: ['Gia tốc trọng trường g', 'Gravity g', '重力加速度 g', '重力加速度 g', '중력가속도 g', 'Gravité g'], min: 1.6, max: 15.0, step: 0.2, value: 9.8, unit: 'm/s²', digits: 1 }
    ],
    metrics: [
      { label: ['Chu kỳ T', 'Period T', '周期 T', '周期 T', '주기 T', 'Période T'], unit: 's', digits: 2, calc: (p, v) => 2 * Math.PI * Math.sqrt(v[0] / (v[2] || 9.81)) },
      { label: ['Tần số f', 'Frequency f', '频率 f', '振動数 f', '진동수 f', 'Fréquence f'], unit: 'Hz', digits: 2, calc: (p, v) => 1 / (2 * Math.PI * Math.sqrt(v[0] / (v[2] || 9.81))) },
      { label: ['Tốc độ cực đại vₘₐₓ', 'Peak speed v_max', '最大速率 v_max', '最大速さ v_max', '최대 속력 v_max', 'Vitesse max'], unit: 'm/s', digits: 2, calc: (p, v) => Math.sqrt(2 * (v[2] || 9.81) * v[0] * (1 - Math.cos((v[1] * Math.PI) / 180))) }
    ],
    quiz: [
      {
        question: [
          'Nếu thay quả nặng con lắc đơn bằng quả nặng khác có khối lượng gấp đôi (giữ nguyên chiều dài l và g), chu kỳ T thay đổi thế nào?',
          'Doubling the mass of a simple pendulum bob (keeping length l and g fixed) does what to its period T?'
        ],
        options: [
          ['Không đổi', 'Remains unchanged'],
          ['Tăng √2 lần', 'Increases by √2'],
          ['Giảm một nửa', 'Halves']
        ],
        answer: 0,
        explanation: [
          'Biểu thức T = 2π√(l/g) không chứa khối lượng m nên chu kỳ dao động không đổi.',
          'Because T = 2π√(l/g) contains no mass term, period stays identical.'
        ]
      },
      {
        question: [
          'Muốn đồng hồ quả lắc chạy nhanh hơn khi bị chậm giờ, ta cần điều chỉnh chiều dài dây treo như thế nào?',
          'If a pendulum clock runs too slow, how must you adjust the pendulum length l?'
        ],
        options: [
          ['Kéo dài dây treo thêm', 'Lengthen the pendulum'],
          ['Rút ngắn chiều dài con lắc lại', 'Shorten the pendulum slightly'],
          ['Tăng khối lượng quả lắc', 'Increase bob mass']
        ],
        answer: 1,
        explanation: [
          'Chu kỳ tỉ lệ với √l; rút ngắn l làm chu kỳ T nhỏ lại, con lắc đếm nhanh hơn.',
          'Since T ∝ √l, shortening the pendulum decreases period T so the clock ticks faster.'
        ]
      }
    ]
  },
  {
    id: 'wave-interference',
    kind: 'interference',
    duration: 10000,
    title: [
      'Giao thoa hai nguồn sóng kết hợp',
      'Two-source wave interference',
      '双波源干涉条纹',
      '2波源による波の干渉',
      '두 파원의 파동 간섭',
      'Interférences à deux sources cohérentes'
    ],
    summary: [
      'Khảo sát bể sóng giao thoa 3D với đường cực đại hypebol, phao thử biên độ và tần số f, vận tốc v.',
      'Inspect a 3D ripple tank with hyperbolic antinodal guides, floating test buoy, and wave speed v.',
      '在三维水波槽中观察双相干波源产生的双曲线极强纹、浮标振动及波速波长变化。',
      '3D 波動水槽で双曲線状の腹線、浮標の振動、周波数と波速の関係を観察します。',
      '3D 수면파 수조에서 쌍곡선 보강 간섭선, 부표 진동, 파장과 속력을 관찰합니다.',
      'Observez une cuve à ondes 3D avec hyperboles constructives et bouée oscillante.'
    ],
    explanation: [
      'Hai nguồn kết hợp S₁, S₂ dao động cùng tần số f và hiệu pha không đổi tạo nên miền giao thoa ổn định trên mặt nước với bước sóng λ = v/f. Những điểm có hiệu khoảng cách d₂ - d₁ = kλ dao động với biên độ cực đại; những điểm d₂ - d₁ = (k + 0,5)λ đứng yên tạo thành các vân cực tiểu hình hypebol.',
      'Coherent sources S₁ and S₂ emit circular waves of wavelength λ = v/f. Path differences Δd = kλ create strong constructive antinodes while Δd = (k + 0.5)λ form stationary destructive nodal hyperbolas.',
      '同频率相干波源 S₁、S₂ 在水面激发波长 λ = v/f 的波形。波程差 Δd = kλ 处加强形成波腹线，Δd = (k + 0.5)λ 处减弱形成静止波节线。',
      '波源 S₁、S₂ から出た波（λ = v/f）は経路差 kλ で強め合い、(k + 0.5)λ で打ち消し合って双曲線の干渉縞を作ります。',
      '두 결맞은 파원 S₁, S₂의 파동(λ=v/f)은 경로차 kλ에서 보강 간섭, (k+0.5)λ에서 상쇄 간섭을 만듭니다.',
      'Deux sources cohérentes (λ = v/f) créent des ventres constructifs pour Δd = kλ et des nœuds pour Δd = (k + 0,5)λ.'
    ],
    params: [
      { label: ['Tần số nguồn f', 'Source frequency f', '波源频率 f', '波源周波数 f', '파원 진동수 f', 'Fréquence f'], min: 1, max: 8, step: 0.2, value: 3, unit: 'Hz', digits: 1 },
      { label: ['Khoảng cách hai nguồn d', 'Source spacing d', '波源间距 d', '波源間隔 d', '파원 간격 d', 'Écart d'], min: 20, max: 80, step: 2, value: 40, unit: 'cm', digits: 0 },
      { label: ['Tốc độ truyền sóng v', 'Wave speed v', '波速 v', '波速 v', '파동 속력 v', 'Vitesse onde v'], min: 30, max: 100, step: 5, value: 60, unit: 'cm/s', digits: 0 }
    ],
    metrics: [
      { label: ['Bước sóng λ = v/f', 'Wavelength λ', '波长 λ', '波長 λ', '파장 λ', 'Longueur λ'], unit: 'cm', digits: 1, calc: (p, v) => (v[2] || 60) / v[0] },
      { label: ['Số dãy cực đại', 'Antinodal lines', '极大条纹数', '腹線の本数', '보강 간섭선 수', 'Franges max'], unit: '1', digits: 0, calc: (p, v) => 2 * Math.floor((v[1] - 0.001) / ((v[2] || 60) / v[0])) + 1 },
      { label: ['Tần số góc ω', 'Angular freq. ω', '角频率 ω', '角振動数 ω', '각진동수 ω', 'Pulsation ω'], unit: 'rad/s', digits: 1, calc: (p, v) => 2 * Math.PI * v[0] }
    ],
    quiz: [
      {
        question: [
          'Tại một điểm trên mặt nước cách hai nguồn đồng pha S₁, S₂ các khoảng d₁ và d₂, điều kiện để điểm đó có cực đại giao thoa là gì?',
          'What path-difference condition makes a point between two in-phase sources vibrate with maximum amplitude?'
        ],
        options: [
          ['d₂ - d₁ = kλ (với k ∈ Z)', 'd₂ - d₁ = kλ (k integer)'],
          ['d₂ - d₁ = (k + 0,5)λ', 'd₂ - d₁ = (k + 0.5)λ'],
          ['d₁ + d₂ = λ/2', 'd₁ + d₂ = λ/2']
        ],
        answer: 0,
        explanation: [
          'Khi hiệu đường đi bằng một số nguyên lần bước sóng kλ, hai sóng truyền tới cùng pha nên tăng cường lẫn nhau cực đại.',
          'Integer-wavelength path difference aligns both waves in phase for constructive interference.'
        ]
      },
      {
        question: [
          'Nếu tăng tần số f của cả hai nguồn lên gấp đôi (tốc độ truyền sóng v không đổi), bước sóng λ và số vân cực đại thay đổi ra sao?',
          'If source frequency f doubles at fixed wave speed v, what happens to wavelength λ and fringe count?'
        ],
        options: [
          ['Bước sóng λ tăng đôi, số vân cực đại giảm', 'λ doubles, fewer fringes fit'],
          ['Bước sóng λ giảm một nửa, số vân cực đại tăng lên gần gấp đôi', 'λ halves, roughly twice as many fringes appear'],
          ['Cả bước sóng và số vân đều giữ nguyên', 'Both remain unchanged']
        ],
        answer: 1,
        explanation: [
          'Từ λ = v/f, tăng f lên 2 lần làm λ giảm một nửa nên trong khoảng d giữa hai nguồn có thêm nhiều vân cực đại hơn.',
          'Since λ = v/f halves, twice as many half-wavelength intervals fit across source separation d.'
        ]
      }
    ]
  },
  {
    id: 'sound-doppler-waves',
    kind: 'sound-wave',
    duration: 10000,
    title: [
      'Sóng âm & hiệu ứng Doppler',
      'Sound waves and the Doppler effect',
      '声波与多普勒效应',
      '音波とドップラー効果',
      '음파와 도플러 효과',
      'Ondes sonores et effet Doppler'
    ],
    summary: [
      'Quan sát mặt sóng bị nén phía trước, giãn phía sau cùng máy thu cảm biến tần số đặt ở hai phía.',
      'Observe wavefront compression ahead and stretching behind a source between front/rear receivers.',
      '对比运动声源前后两侧接收器测得的频移变化：前方波长压缩音调升高，后方拉伸音调降低。',
      '移動する音源の前後に配置した受信機で、圧縮と伸長による周波数シフトを比較します。',
      '이동하는 음원 앞뒤에 놓인 수신기에서 관측되는 파면 압축과 진동수 편이를 봅니다.',
      'Comparez les fréquences mesurées par les récepteurs avant et arrière autour d’une source mobile.'
    ],
    explanation: [
      'Âm thanh truyền trong không khí là sóng dọc cơ học với tốc độ phụ thuộc nhiệt độ môi trường (c ≈ 340 m/s ở 15 °C). Khi nguồn phát âm di chuyển với vận tốc vₛ về phía người quan sát phía trước, các đỉnh sóng bị dồn khít khiến tần số nghe được tăng lên f\' = f₀·c/(c - vₛ); ngược lại người phía sau nghe âm trầm hơn với f" = f₀·c/(c + vₛ).',
      'Sound travels as longitudinal pressure waves at c ≈ 340 m/s. Motion of the source compresses wavefronts ahead to frequency f\' = f₀·c/(c - vₛ) and stretches them behind to f" = f₀·c/(c + vₛ).',
      '声源移动时前方波面被压缩导致接收频率升高至 f\' = f₀·c/(c - vₛ)，后方波面拉长使频率降至 f" = f₀·c/(c + vₛ)。',
      '音源が速さ vₛ で移動すると前方は f\' = f₀·c/(c - vₛ) と高く、後方は f" = f₀·c/(c + vₛ) と低く観測されます。',
      '음원이 vₛ로 이동하면 앞쪽 수신기에는 f\' = f₀·c/(c - vₛ)로 높게, 뒤쪽에는 f" = f₀·c/(c + vₛ)로 낮게 들립니다.',
      'Le mouvement de la source élève la fréquence à l’avant f\' = f₀·c/(c - vₛ) et l’abaisse à l’arrière f" = f₀·c/(c + vₛ).'
    ],
    params: [
      { label: ['Tần số phát f₀', 'Emitted freq. f₀', '发射频率 f₀', '発生振動数 f₀', '발생 진동수 f₀', 'Fréquence émise f₀'], min: 200, max: 1000, step: 20, value: 440, unit: 'Hz', digits: 0 },
      { label: ['Tốc độ nguồn vₛ', 'Source speed vₛ', '声源速度 vₛ', '音源の速さ vₛ', '음원 속력 vₛ', 'Vitesse source vₛ'], min: 0, max: 150, step: 5, value: 60, unit: 'm/s', digits: 0 },
      { label: ['Tốc độ truyền âm c', 'Sound speed c', '声速 c', '音速 c', '음속 c', 'Vitesse du son c'], min: 330, max: 360, step: 2, value: 340, unit: 'm/s', digits: 0 }
    ],
    metrics: [
      { label: ['Tần số phía trước f\'', 'Ahead frequency f\'', '前方接收频率 f\'', '前方の振動数 f\'', '앞쪽 관측 진동수 f\'', 'Fréquence avant f\''], unit: 'Hz', digits: 1, calc: (p, v) => (v[0] * (v[2] || 340)) / Math.max(10, (v[2] || 340) - v[1]) },
      { label: ['Tần số phía sau f"', 'Behind frequency f"', '后方接收频率 f"', '後方の振動数 f"', '뒤쪽 관측 진동수 f"', 'Fréquence arrière f"'], unit: 'Hz', digits: 1, calc: (p, v) => (v[0] * (v[2] || 340)) / ((v[2] || 340) + v[1]) },
      { label: ['Bước sóng tĩnh λ₀', 'Rest wavelength λ₀', '静止波长 λ₀', '静止波長 λ₀', '정지 파장 λ₀', 'Longueur λ₀'], unit: 'm', digits: 2, calc: (p, v) => (v[2] || 340) / v[0] }
    ],
    quiz: [
      {
        question: [
          'Khi xe cứu thương bật còi lao nhanh lại gần người đứng yên bên đường, người đó nghe thấy âm thanh như thế nào so với lúc xe đứng yên?',
          'As a siren-blowing ambulance speeds toward a stationary listener, how does the heard pitch compare?'
        ],
        options: [
          ['Âm bổng hơn (tần số nghe f\' > f₀)', 'Higher pitch (f\' > f₀)'],
          ['Âm trầm hơn (tần số nghe f\' < f₀)', 'Lower pitch (f\' < f₀)'],
          ['Bước sóng phía trước dãn dài ra', 'Wavelength ahead stretches']
        ],
        answer: 0,
        explanation: [
          'Các mặt sóng bị nén ngắn ở phía trước nguồn đang lao tới nên nhiều dao động đập tới tai hơn trong 1 giây, làm f\' > f₀.',
          'Compressed wavefronts reach the listener more frequently per second, elevating perceived pitch.'
        ]
      },
      {
        question: [
          'Tốc độ truyền âm trong chân không bằng bao nhiêu?',
          'What is the speed of mechanical sound waves in a vacuum?'
        ],
        options: [
          ['340 m/s', '340 m/s'],
          ['0 m/s (sóng âm không truyền được trong chân không)', '0 m/s (sound cannot propagate through vacuum)'],
          ['300.000 km/s', '300,000 km/s']
        ],
        answer: 1,
        explanation: [
          'Sóng âm là sóng cơ học cần môi trường đàn hồi (rắn, lỏng, khí) để truyền dao động, không truyền qua chân không.',
          'Sound is a mechanical wave requiring an elastic medium and cannot travel in vacuum.'
        ]
      }
    ]
  },
  {
    id: 'ideal-gas-heat',
    kind: 'ideal-gas',
    duration: 10000,
    title: [
      'Động học phân tử khí lí tưởng',
      'Ideal gas kinetic theory',
      '理想气体分子动理论',
      '理想気体の分子運動論',
      '이상 기체 분자 운동론',
      'Théorie cinétique des gaz parfaits'
    ],
    summary: [
      'Khảo sát phương trình trạng thái pV = nRT với bếp gia nhiệt, pít-tông nén và đồng hồ áp kế khí.',
      'Investigate the ideal gas equation pV = nRT with thermal heater, movable piston, and pressure dial.',
      '通过底部加热器、可移动活塞与压力表探究理想气体状态方程 pV = nRT。',
      '加熱器、ピストン、圧力計で理想気体の状態方程式 pV = nRT を視覚的に探ります。',
      '가열 장치, 피스톤, 압력 게이지로 이상 기체 상태 방정식 pV = nRT를 탐구합니다.',
      'Explorez pV = nRT avec élément chauffant, piston mobile et manomètre.'
    ],
    explanation: [
      'Theo thuyết động học phân tử, áp suất chất khí sinh ra bởi lực va chạm đàn hồi liên tục của vô số phân tử lên thành bình chứa. Nhiệt độ tuyệt đối T (Kelvin) tỉ lệ trực tiếp với động năng tịnh tiến trung bình E_đ = (3/2)k_B T, còn định luật Boyle - Charles - Gay-Lussac hợp nhất thành phương trình trạng thái pV = nRT.',
      'Gas pressure results from elastic molecular impacts on chamber walls. Absolute temperature T sets average molecular kinetic energy (3/2)k_B T, uniting the gas laws into pV = nRT.',
      '气体压强由大量分子对器壁的弹性碰撞形成。热力学温度 T 决定分子平均平动动能 (3/2)k_B T，状态方程为 pV = nRT。',
      '気体の圧力は分子の壁への衝突によって生じ、絶対温度 T は平均運動エネルギー (3/2)k_B T に比例し、pV = nRT が成り立ちます。',
      '기체 압력은 분자 충돌로 생기며 절대 온도 T는 평균 운동 에너지 (3/2)k_B T에 비례해 상태 방정식 pV = nRT를 따릅니다.',
      'La pression provient des chocs moléculaires sur les parois ; la température T régit l’énergie cinétique selon pV = nRT.'
    ],
    params: [
      { label: ['Nhiệt độ khí T', 'Gas temperature T', '气体温度 T', '気体温度 T', '기체 온도 T', 'Température T'], min: 200, max: 600, step: 10, value: 300, unit: 'K', digits: 0 },
      { label: ['Thể tích bình V', 'Chamber volume V', '体积 V', '体積 V', '부피 V', 'Volume V'], min: 5, max: 25, step: 1, value: 12, unit: 'L', digits: 0 },
      { label: ['Số mol khí n', 'Amount of gas n', '摩尔数 n', '物質量 n', '기체 몰수 n', 'Quantité n'], min: 0.2, max: 2.0, step: 0.1, value: 0.5, unit: 'mol', digits: 1 }
    ],
    metrics: [
      { label: ['Áp suất khí p', 'Gas pressure p', '气体压强 p', '気体圧力 p', '기체 압력 p', 'Pression p'], unit: 'kPa', digits: 1, calc: (p, v) => ((v[2] || 0.5) * 8.314 * v[0]) / v[1] },
      { label: ['Động năng TB (×10⁻²¹ J)', 'Mean KE (×10⁻²¹ J)', '平均动能 (×10⁻²¹ J)', '平均運動エネルギー', '평균 운동 에너지', 'Énergie cinétique'], unit: 'zJ', digits: 2, calc: (p, v) => 1.5 * 1.3806 * 0.01 * v[0] },
      { label: ['Tốc độ v_rms (N₂)', 'RMS speed (N₂)', '方均根速率', '二乗平均平方根速度', '제곱평균제곱근 속력', 'Vitesse RMS'], unit: 'm/s', digits: 0, calc: (p, v) => Math.sqrt((3 * 8.314 * v[0]) / 0.028) }
    ],
    quiz: [
      {
        question: [
          'Trong quá trình đẳng nhiệt (giữ nhiệt độ T không đổi), nếu nén thể tích khí V giảm đi 2 lần thì áp suất p thay đổi như thế nào?',
          'During an isothermal compression (constant T) that halves volume V, how does gas pressure p respond?'
        ],
        options: [
          ['Giảm đi 2 lần', 'Halves'],
          ['Tăng lên gấp 2 lần (định luật Boyle)', 'Doubles (Boyle’s law)'],
          ['Không đổi', 'Stays constant']
        ],
        answer: 1,
        explanation: [
          'Theo định luật Boyle p₁V₁ = p₂V₂, khi nhiệt độ không đổi áp suất tỉ lệ nghịch với thể tích.',
          'By Boyle’s law (pV = constant at fixed T), halving volume doubles pressure.'
        ]
      },
      {
        question: [
          'Đại lượng nào đo trực tiếp động năng tịnh tiến trung bình của các phân tử khí lí tưởng?',
          'Which quantity directly measures average translational kinetic energy of ideal gas molecules?'
        ],
        options: [
          ['Nhiệt độ tuyệt đối T (Kelvin)', 'Absolute temperature T (Kelvin)'],
          ['Thể tích bình chứa V', 'Container volume V'],
          ['Diện tích pít-tông', 'Piston area']
        ],
        answer: 0,
        explanation: [
          'Vì E_đ = (3/2)k_B T, động năng trung bình của phân tử chỉ phụ thuộc bậc nhất vào nhiệt độ tuyệt đối T.',
          'Because mean kinetic energy equals (3/2)k_B T, it depends strictly on absolute Kelvin temperature.'
        ]
      }
    ]
  },
  {
    id: 'optics-refraction',
    kind: 'refraction',
    duration: 9500,
    title: [
      'Khúc xạ ánh sáng & phản xạ toàn phần',
      'Light refraction & total internal reflection',
      '光的折射与全反射',
      '光の屈折と全反射',
      '빛의 굴절과 전반사',
      'Réfraction et réflexion totale interne'
    ],
    summary: [
      'Thí nghiệm vòng chia độ quang học kiểm chứng định luật Snell n₁sin(i) = n₂sin(r) và góc giới hạn phản xạ toàn phần.',
      'Use an optical protractor disc to test Snell’s law n₁sin(i) = n₂sin(r) across any two indices n₁ and n₂.',
      '利用光学刻度盘调节折射率 n₁、n₂ 与入射角 i，验证斯涅尔定律及全反射临界角条件。',
      '光学分度盤で屈折率 n₁・n₂ と入射角 i を変え、スネルの法則と全反射臨界角を確認します。',
      '광학 각도판에서 굴절률 n₁, n₂와 입사각 i를 조절해 스넬의 법칙과 전반사 임계각을 확인합니다.',
      'Testez la loi de Snell n₁sin(i) = n₂sin(r) et l’angle critique entre deux milieux d’indices n₁ et n₂.'
    ],
    explanation: [
      'Khi tia sáng đi qua mặt phân cách giữa hai môi trường trong suốt chiết suất n₁ và n₂, tia khúc xạ tuân theo định luật Snell: n₁sin(i) = n₂sin(r). Nếu truyền từ môi trường chiết quang hơn sang kém chiết quang hơn (n₁ > n₂) và góc tới đạt i ≥ i_gh với sin(i_gh) = n₂/n₁, tia khúc xạ biến mất và toàn bộ ánh sáng bị phản xạ toàn phần.',
      'Across a boundary between media of indices n₁ and n₂, rays follow Snell’s law n₁sin(i) = n₂sin(r). When n₁ > n₂ and i ≥ arcsin(n₂/n₁), 100% total internal reflection occurs.',
      '光跨越 n₁、n₂ 两介质界面时满足斯涅尔定律 n₁sin(i) = n₂sin(r)。当 n₁ > n₂ 且入射角达到临界角 sin(i_c) = n₂/n₁ 时发生全反射。',
      '屈折率 n₁、n₂ の境界面では n₁sin(i) = n₂sin(r) が成り立ち、n₁ > n₂ で sin(i) ≥ n₂/n₁ となると全反射が起こります。',
      '굴절률 n₁, n₂ 경계에서는 n₁sin(i) = n₂sin(r)가 성립하며 n₁ > n₂이고 sin(i) ≥ n₂/n₁이면 전반사가 일어납니다.',
      'La loi de Snell n₁sin(i) = n₂sin(r) gouverne la réfraction ; si n₁ > n₂ et i ≥ arcsin(n₂/n₁), la réflexion devient totale.'
    ],
    params: [
      { label: ['Góc tới i', 'Incident angle i', '入射角 i', '入射角 i', '입사각 i', 'Incidence i'], min: 5, max: 80, step: 1, value: 35, unit: '°', digits: 0 },
      { label: ['Chiết suất dưới n₁', 'Lower index n₁', '下层折射率 n₁', '下側屈折率 n₁', '아래 매질 n₁', 'Indice bas n₁'], min: 1.0, max: 2.0, step: 0.05, value: 1.5, unit: '1', digits: 2 },
      { label: ['Chiết suất trên n₂', 'Upper index n₂', '上层折射率 n₂', '上側屈折率 n₂', '위 매질 n₂', 'Indice haut n₂'], min: 1.0, max: 1.8, step: 0.05, value: 1.0, unit: '1', digits: 2 }
    ],
    metrics: [
      { label: ['Góc giới hạn i_gh', 'Critical angle i_c', '临界角 i_c', '臨界角 i_c', '임계각 i_c', 'Angle critique i_c'], unit: '°', digits: 1, calc: (p, v) => (v[1] > (v[2] || 1) ? Math.asin((v[2] || 1) / v[1]) * 180 / Math.PI : 90) },
      { label: ['Góc khúc xạ / phản xạ', 'Refracted / reflected', '折射或反射角', '屈折／反射角', '굴절 또는 반사각', 'Angle résultant'], unit: '°', digits: 1, calc: (p, v) => { const n2 = v[2] || 1; const s = (v[1] / n2) * Math.sin((v[0] * Math.PI) / 180); return s >= 1 ? v[0] : Math.asin(Math.min(1, s)) * 180 / Math.PI; } },
      { label: ['Tỷ lệ phản xạ', 'Reflectance', '反射率', '反射率', '반사율', 'Réflectance'], unit: '%', digits: 0, calc: (p, v) => { const rad = (v[0] * Math.PI) / 180; const n2 = v[2] || 1; return (v[1] / n2) * Math.sin(rad) >= 1 ? 100 : 6 + 94 * Math.pow(1 - Math.cos(rad), 4); } }
    ],
    quiz: [
      {
        question: [
          'Điều kiện cần thiết đầu tiên để có thể xảy ra hiện tượng phản xạ toàn phần là gì?',
          'Which refractive condition is strictly required for total internal reflection to be possible?'
        ],
        options: [
          ['Ánh sáng truyền từ môi trường chiết suất nhỏ sang chiết suất lớn (n₁ < n₂)', 'Light travels from lower index to higher index (n₁ < n₂)'],
          ['Ánh sáng truyền từ môi trường chiết suất lớn sang chiết suất nhỏ hơn (n₁ > n₂) và i ≥ i_gh', 'Light travels from higher index to lower index (n₁ > n₂) with i ≥ i_c'],
          ['Chiết suất hai môi trường bằng nhau (n₁ = n₂)', 'Equal refractive indices (n₁ = n₂)']
        ],
        answer: 1,
        explanation: [
          'Phản xạ toàn phần chỉ xảy ra khi tia sáng đi từ môi trường chiết quang hơn sang kém chiết quang hơn (n₁ > n₂) với góc tới i ≥ arcsin(n₂/n₁).',
          'Total internal reflection requires n₁ > n₂ and incident angle i ≥ arcsin(n₂/n₁).'
        ]
      },
      {
        question: [
          'Hiện tượng phản xạ toàn phần được ứng dụng trực tiếp để truyền tín hiệu internet tốc độ cao trong thiết bị nào?',
          'Which modern technology relies directly on total internal reflection for high-speed data transmission?'
        ],
        options: [
          ['Sợi cáp quang học', 'Optical fiber cables'],
          ['Máy biến áp lõi thép', 'Iron-core transformers'],
          ['Ắc quy chì', 'Lead-acid batteries']
        ],
        answer: 0,
        explanation: [
          'Lõi sợi quang có chiết suất n₁ lớn hơn lớp vỏ bọc n₂ giúp tia sáng phản xạ toàn phần liên tiếp dọc theo dây.',
          'Optical fibers trap light pulses inside a high-index core via repeated total internal reflection.'
        ]
      }
    ]
  },
  {
    id: 'electric-field-coulomb',
    kind: 'coulomb',
    duration: 9500,
    title: [
      'Định luật Coulomb & đường sức điện',
      'Coulomb’s law & electric field lines',
      '库仑定律与电场线',
      'クーロンの法則と電気力線',
      '쿨롱의 법칙과 전기력선',
      'Loi de Coulomb et lignes de champ'
    ],
    summary: [
      'Khảo sát tương tác tĩnh điện F = k|q₁q₂|/(εr²) trong môi trường điện môi ε và phổ đường sức 3D.',
      'Examine inverse-square Coulomb force F = k|q₁q₂|/(εr²) in dielectric ε and 3D dipole field lines.',
      '研究电介质常数 ε 对库仑静电力 F = k|q₁q₂|/(εr²) 及三维电场线分布的影响。',
      '誘電率 ε 中でのクーロン力 F = k|q₁q₂|/(εr²) と3D電気力線分布を調べます。',
      '유전율 ε 매질에서의 쿨롱 힘 F = k|q₁q₂|/(εr²)과 3D 전기력선을 확인합니다.',
      'Étudiez la force de Coulomb F = k|q₁q₂|/(εr²) et le spectre 3D des lignes de champ.'
    ],
    explanation: [
      'Trong môi trường điện môi đồng nhất có hằng số điện môi ε, lực tương tác tĩnh điện giữa hai điện tích điểm tỉ lệ nghịch với ε và bình phương khoảng cách: F = k|q₁q₂|/(εr²). Điện trường xung quanh cặp điện tích trái dấu được biểu diễn bằng các đường sức cong đi ra từ điện tích dương (+q₁) và hướng về điện tích âm (-q₂).',
      'In a uniform dielectric of relative permittivity ε, electrostatic force obeys F = k|q₁q₂|/(εr²). Three-dimensional field tubes emerge radially from positive charge +q₁ and converge onto negative charge -q₂.',
      '在相对介电常数为 ε 的均匀电介质中，静电力满足 F = k|q₁q₂|/(εr²)。电场线从正电荷出发并汇聚于负电荷。',
      '比誘電率 ε の媒質中ではクーロン力は F = k|q₁q₂|/(εr²) となり、電気力線は正電荷から出て負電荷へ集まります。',
      '유전 상수 ε인 매질에서 정전기력은 F = k|q₁q₂|/(εr²)이며 전기력선은 양전하에서 음전하로 이어집니다.',
      'Dans un diélectrique de permittivité ε, la force vaut F = k|q₁q₂|/(εr²) et les lignes de champ relient +q₁ à -q₂.'
    ],
    params: [
      { label: ['Điện tích q₁ (q₂ = -2 μC)', 'Charge q₁ (q₂ = -2 μC)', '电荷 q₁', '電荷 q₁', '전하량 q₁', 'Charge q₁'], min: 1, max: 10, step: 0.5, value: 4, unit: 'μC', digits: 1 },
      { label: ['Khoảng cách r', 'Separation r', '间距 r', '距離 r', '거리 r', 'Distance r'], min: 5, max: 40, step: 1, value: 15, unit: 'cm', digits: 0 },
      { label: ['Hằng số điện môi ε', 'Permittivity ε', '相对介电常数 ε', '比誘電率 ε', '유전율 ε', 'Permittivité ε'], min: 1, max: 6, step: 0.5, value: 1, unit: '1', digits: 1 }
    ],
    metrics: [
      { label: ['Lực tĩnh điện F', 'Electrostatic force F', '静电力 F', '静電気力 F', '정전기력 F', 'Force F'], unit: 'N', digits: 2, calc: (p, v) => (8.988e9 * v[0] * 1e-6 * 2e-6) / ((v[2] || 1) * Math.pow(v[1] * 0.01, 2)) },
      { label: ['Cường độ điện trường E₁', 'Field strength E₁', '电场强度 E₁', '電場 E₁', '전기장 E₁', 'Champ E₁'], unit: 'kV/m', digits: 0, calc: (p, v) => (8.988e9 * v[0] * 1e-6) / ((v[2] || 1) * Math.pow(v[1] * 0.01, 2)) / 1000 },
      { label: ['Độ lớn thế năng |W|', 'Interaction energy |U|', '电势能 |U|', '静電エネルギー |U|', '전기 위치에너지 |U|', 'Énergie |U|'], unit: 'J', digits: 3, calc: (p, v) => (8.988e9 * v[0] * 1e-6 * 2e-6) / ((v[2] || 1) * v[1] * 0.01) }
    ],
    quiz: [
      {
        question: [
          'Nếu giữ nguyên hai điện tích nhưng nhúng chúng vào dầu cách điện có hằng số điện môi ε = 2,5, lực tương tác Coulomb thay đổi ra sao?',
          'Submerging two fixed charges into oil of relative permittivity ε = 2.5 does what to the Coulomb force?'
        ],
        options: [
          ['Giảm đi 2,5 lần so với trong chân không', 'Decreases by 2.5× compared to vacuum'],
          ['Tăng lên 2,5 lần', 'Increases by 2.5×'],
          ['Không đổi', 'Stays unchanged']
        ],
        answer: 0,
        explanation: [
          'Theo định luật Coulomb trong điện môi F = k|q₁q₂|/(εr²), lực tương tác giảm đi ε lần.',
          'In a dielectric of permittivity ε, Coulomb force decreases by a factor of ε.'
        ]
      },
      {
        question: [
          'Nếu khoảng cách r giữa hai điện tích điểm tăng gấp 3 lần trong chân không, lực tương tác giảm bao nhiêu lần?',
          'If distance r between two charges triples in vacuum, by what factor does Coulomb force drop?'
        ],
        options: [
          ['Giảm 3 lần', 'Factor of 3'],
          ['Giảm 6 lần', 'Factor of 6'],
          ['Giảm 9 lần', 'Factor of 9']
        ],
        answer: 2,
        explanation: [
          'Lực tỉ lệ nghịch với bình phương khoảng cách r², nên r tăng 3 lần làm F giảm 3² = 9 lần.',
          'Force scales as 1/r², so tripling r decreases force by 3² = 9.'
        ]
      }
    ]
  },
  {
    id: 'faraday-induction-circuit',
    kind: 'faraday',
    duration: 10000,
    title: [
      'Cảm ứng điện từ Faraday & máy phát điện',
      'Faraday induction & AC generator',
      '法拉第电磁感应与发电机',
      'ファラデーの電磁誘導と交流発電',
      '패러데이 전자기 유도와 발전기',
      'Induction de Faraday et alternateur'
    ],
    summary: [
      'Quan sát máy phát điện xoay chiều gồm rô-to nam châm, cuộn dây N vòng, điện kế kim dao động và bóng đèn tải.',
      'Observe an AC generator with spinning magnet rotor, N-turn solenoid, galvanometer needle, and filament load lamp.',
      '观察旋转磁铁、N 匝线圈、中央零刻度交流检流计与负载灯泡组成的发电机实验模型。',
      '回転磁石、N 巻きコイル、検流計の針、負荷電球による交流発電実験を観察します。',
      '회전 자석, N회 코일, 검류계 바늘 및 전구 부하로 교류 발전 원리를 실험합니다.',
      'Observez l’alternateur avec aimant rotatif, bobine N spires, galvanomètre et lampe.'
    ],
    explanation: [
      'Khi nam châm quay đều với tốc độ góc ω trong từ trường B trước cuộn dây N vòng tiết diện S, từ thông Φ = N·B·S·cos(ωt) biến thiên điều hòa theo thời gian. Theo định luật Faraday e = -dΦ/dt, trong mạch kín xuất hiện suất điện động xoay chiều E₀ = N·B·S·ω làm kim điện kế lắc nhịp và thắp sáng bóng đèn.',
      'As a magnet spins at ω near an N-turn coil (area S) in field B, magnetic flux Φ = N·B·S·cos(ωt) oscillates, inducing alternating EMF with amplitude E₀ = N·B·S·ω that drives the galvanometer and lamp.',
      '磁铁在磁场 B 中以角速度 ω 旋转使 N 匝线圈磁通量周期变化，依电磁感应定律产生峰值 E₀ = N·B·S·ω 的交变电动势并使检流计摆动、灯泡发亮。',
      '磁石が角速度 ω で回転すると磁束 Φ = N·B·S·cos(ωt) が変化し、誘導起電力 E₀ = N·B·S·ω の交流が生じて検流計と電球を動かします。',
      '자석이 각속도 ω로 회전하면 자기선속이 주기적으로 변해 E₀ = N·B·S·ω의 교류 기전력이 유도되어 검류계 바늘이 흔들리고 전구가 켜집니다.',
      'La rotation de l’aimant fait varier le flux Φ = N·B·S·cos(ωt), générant une f.é.m. alternative d’amplitude E₀ = N·B·S·ω.'
    ],
    params: [
      { label: ['Tốc độ quay ω', 'Rotation speed ω', '角速度 ω', '回転角速度 ω', '회전 각속도 ω', 'Vitesse ω'], min: 2, max: 20, step: 0.5, value: 8, unit: 'rad/s', digits: 1 },
      { label: ['Số vòng dây N', 'Coil turns N', '线圈匝数 N', 'コイル巻数 N', '코일 감은 수 N', 'Nombre spires N'], min: 50, max: 400, step: 10, value: 200, unit: '1', digits: 0 },
      { label: ['Cảm ứng từ B', 'Magnetic field B', '磁感应强度 B', '磁束密度 B', '자기장 B', 'Champ B'], min: 0.1, max: 0.8, step: 0.05, value: 0.25, unit: 'T', digits: 2 }
    ],
    metrics: [
      { label: ['Suất điện động E₀', 'Peak EMF E₀', '峰值电动势 E₀', '最大起電力 E₀', '최대 기전력 E₀', 'F.é.m. crête E₀'], unit: 'V', digits: 2, calc: (p, v) => v[1] * (v[2] || 0.25) * 0.01 * v[0] },
      { label: ['Cường độ hiệu dụng I', 'RMS current I', '有效电流 I', '実効電流 I', '실효 전류 I', 'Courant efficace I'], unit: 'A', digits: 2, calc: (p, v) => (v[1] * (v[2] || 0.25) * 0.01 * v[0]) / (Math.SQRT2 * 12) },
      { label: ['Công suất đèn (R=12Ω)', 'Lamp power P', '灯泡功率 P', '電球消費電力 P', '전구 소비 전력 P', 'Puissance P'], unit: 'W', digits: 2, calc: (p, v) => { const e0 = v[1] * (v[2] || 0.25) * 0.01 * v[0]; const i = e0 / (Math.SQRT2 * 12); return i * i * 12; } }
    ],
    quiz: [
      {
        question: [
          'Điều kiện xuất hiện dòng điện cảm ứng trong một cuộn dây dẫn kín là gì?',
          'When does an induced electric current appear inside a closed conducting coil?'
        ],
        options: [
          ['Từ thông xuyên qua tiết diện cuộn dây biến thiên theo thời gian', 'Magnetic flux passing through the coil changes with time'],
          ['Nam châm đứng yên hoàn toàn ở gần cuộn dây', 'Magnet stays completely stationary near the coil'],
          ['Cuộn dây đặt song song đường sức từ đứng yên', 'Static coil aligned parallel to steady flux']
        ],
        answer: 0,
        explanation: [
          'Chỉ khi từ thông Φ qua cuộn dây kín biến thiên (tăng hoặc giảm, hoặc đổi hướng khi quay), mới sinh ra suất điện động cảm ứng.',
          'Induced EMF requires time-varying magnetic flux Φ through the closed loop.'
        ]
      },
      {
        question: [
          'Nếu giữ nguyên tốc độ quay ω và tăng số vòng dây N từ 200 lên 400 vòng, suất điện động cực đại E₀ thay đổi thế nào?',
          'Doubling coil turns N from 200 to 400 at constant rotation speed ω does what to peak EMF E₀?'
        ],
        options: [
          ['Giảm đi một nửa', 'Halves'],
          ['Tăng gấp đôi', 'Doubles'],
          ['Không đổi', 'Stays constant']
        ],
        answer: 1,
        explanation: [
          'Từ E₀ = N·B·S·ω, suất điện động tỉ lệ thuận với số vòng dây N nên N tăng 2 lần thì E₀ tăng 2 lần.',
          'Because E₀ = N·B·S·ω, doubling coil turns N doubles peak induced EMF.'
        ]
      }
    ]
  },
  {
    id: 'photoelectric-bohr',
    kind: 'photoelectric',
    duration: 10000,
    title: [
      'Hiện tượng quang điện ngoài & photon',
      'Photoelectric effect & photon energy',
      '光电效应与光子能量',
      '光電効果と光子エネルギー',
      '광전 효과와 광자 에너지',
      'Effet photoélectrique et photons'
    ],
    summary: [
      'Chiếu chùm photon (bước sóng λ, cường độ I) vào tế bào quang điện chân không để tách biệt vai trò ngưỡng λ₀ và dòng quang điện.',
      'Shine photons (wavelength λ, intensity I) inside a vacuum phototube to separate cutoff λ₀ from photocurrent.',
      '在真空光电管中调节光波长 λ、金属逸出功 A 与光强 I，验证截止波长 λ₀ 与光电流变化规律。',
      '真空光電管で波長 λ・仕事関数 A・光強度 I を調整し、限界波長 λ₀ と光電流の法則を確認します。',
      '진공 광전관에서 파장 λ, 일함수 A, 빛의 세기 I를 조절해 한계 파장 λ₀와 광전류 법칙을 확인합니다.',
      'Variez longueur d’onde λ, travail d’extraction A et intensité I dans une cellule photoélectrique sous vide.'
    ],
    explanation: [
      'Theo thuyết lượng tử ánh sáng của Einstein, mỗi photon mang năng lượng ε = hc/λ. Hiện tượng quang điện chỉ xảy ra khi λ ≤ λ₀ = hc/A. Lúc này tăng cường độ sáng I sẽ giải phóng nhiều electron hơn (dòng quang điện I_qh tăng), nhưng động năng ban đầu cực đại K_max = ε - A chỉ phụ thuộc bước sóng λ và bản chất kim loại.',
      'By Einstein’s photon theory, each photon delivers energy ε = hc/λ. Emission happens only if λ ≤ λ₀ = hc/A: raising beam intensity I increases photoelectron count (photocurrent), whereas max kinetic energy K_max = hc/λ - A depends strictly on λ and work function A.',
      '爱因斯坦光子理论指出只有 λ ≤ λ₀ = hc/A 时才会发生光电效应；增大光强只增加单位时间逸出的光电子数（光电流），不改变最大初动能 K_max = hc/λ - A。',
      '光電効果は λ ≤ λ₀ = hc/A のときのみ起こり、光の強さを増やすと光電子数（光電流）は増えますが最大運動エネルギーは λ と A のみで決まります。',
      '광전 효과는 λ ≤ λ₀ = hc/A일 때만 일어나며, 빛의 세기가 커지면 방출 전자 수(광전류)가 늘지만 최대 운동 에너지는 λ와 A로만 결정됩니다.',
      'L’émission n’a lieu que pour λ ≤ λ₀ = hc/A : l’intensité I augmente le courant photoélectrique mais seule λ fixe K_max = hc/λ - A.'
    ],
    params: [
      { label: ['Bước sóng λ', 'Wavelength λ', '光波长 λ', '波長 λ', '파장 λ', 'Longueur d’onde λ'], min: 180, max: 700, step: 10, value: 300, unit: 'nm', digits: 0 },
      { label: ['Công thoát kim loại A', 'Work function A', '逸出功 A', '仕事関数 A', '일함수 A', 'Travail extraction A'], min: 1.8, max: 5.0, step: 0.1, value: 2.3, unit: 'eV', digits: 1 },
      { label: ['Cường độ chùm sáng I', 'Beam intensity I', '光束强度 I', '光強度 I', '빛의 세기 I', 'Intensité faisceau I'], min: 20, max: 100, step: 10, value: 70, unit: '%', digits: 0 }
    ],
    metrics: [
      { label: ['Năng lượng photon ε', 'Photon energy ε', '光子能量 ε', '光子エネルギー ε', '광자 에너지 ε', 'Énergie photon ε'], unit: 'eV', digits: 2, calc: (p, v) => 1240 / v[0] },
      { label: ['Động năng cực đại K_max', 'Max electron KE', '最大初动能 K_max', '最大運動エネルギー', '최대 운동 에너지', 'Énergie cinétique max'], unit: 'eV', digits: 2, calc: (p, v) => Math.max(0, 1240 / v[0] - v[1]) },
      { label: ['Giới hạn quang điện λ₀', 'Threshold λ₀', '截止波长 λ₀', '限界波長 λ₀', '한계 파장 λ₀', 'Seuil λ₀'], unit: 'nm', digits: 0, calc: (p, v) => 1240 / v[1] }
    ],
    quiz: [
      {
        question: [
          'Điều kiện để ánh sáng kích thích gây ra hiện tượng quang điện ngoài là gì?',
          'What condition must incident light satisfy to trigger external photoelectric emission?'
        ],
        options: [
          ['Bước sóng λ ≤ λ₀ (năng lượng photon ε ≥ công thoát A)', 'Wavelength λ ≤ λ₀ (photon energy ε ≥ work function A)'],
          ['Cường độ chùm sáng thật lớn dù λ rất dài', 'High beam intensity regardless of long wavelength'],
          ['Bước sóng λ phải lớn hơn nhiều lần λ₀', 'Wavelength much longer than λ₀']
        ],
        answer: 0,
        explanation: [
          'Chỉ khi năng lượng từng photon ε = hc/λ ≥ A (tức λ ≤ λ₀) mới đủ bứt electron khỏi bề mặt kim loại.',
          'Each individual photon must supply ε = hc/λ ≥ A (λ ≤ λ₀) to liberate an electron.'
        ]
      },
      {
        question: [
          'Khi đang xảy ra quang điện (λ < λ₀), nếu tăng cường độ chùm sáng lên gấp đôi (giữ nguyên λ) thì đại lượng nào tăng?',
          'While photoelectric emission occurs (λ < λ₀), doubling beam intensity I at fixed λ increases which quantity?'
        ],
        options: [
          ['Động năng ban đầu cực đại của electron', 'Maximum kinetic energy of electrons'],
          ['Cường độ dòng quang điện bão hòa (số electron bật ra trong 1 giây)', 'Saturation photocurrent (electrons emitted per second)'],
          ['Giới hạn quang điện λ₀ của kim loại', 'Metal threshold wavelength λ₀']
        ],
        answer: 1,
        explanation: [
          'Tăng cường độ chùm sáng làm tăng số lượng photon đập vào catôt mỗi giây ⇒ số quang electron thoát ra và dòng quang điện tăng tỉ lệ thuận, còn K_max không đổi.',
          'Higher intensity delivers more photons per second, increasing emitted electron count and photocurrent while K_max stays unchanged.'
        ]
      }
    ]
  }
];

const PHYSICS_DETAILS = {
  'free-fall-gravity': [
    'Trong chân không, mọi vật rơi tại cùng một nơi đều có gia tốc trọng trường g giống nhau (Trái Đất ≈ 9,81 m/s², Mặt Trăng ≈ 1,62 m/s², Sao Mộc ≈ 24,8 m/s²). Khoảng cách rơi được giữa các khoảng thời gian bằng nhau tăng theo dãy số lẻ 1 : 3 : 5 : 7, thể hiện rõ qua các dấu lưu ảnh (strobe) trên trục thẳng đứng.',
    'In vacuum, falling objects share the exact gravitational acceleration g at a given body (Earth ~9.81 m/s², Moon ~1.62 m/s²). Distances covered in equal intervals grow in odd ratios 1:3:5, visible in strobe markers along the drop tower.',
    '真空中同一天体表面自由落体加速度相等。等时间间隔内的下落位移呈奇数比增长，竖直频闪标记清晰展现这一规律。',
    '真空中では同じ重力場での落下加速度は質量に依らず一定で、等時間ごとの落下距離比は 1:3:5 と増大します。',
    '진공에서는 질량과 무관하게 중력가속도 g가 같으며, 같은 시간 간격당 낙하 거리는 1:3:5 비율로 커집니다.',
    'Dans le vide, tous les corps tombent avec la même accélération g ; les distances sur des intervalles égaux croissent selon 1:3:5.'
  ],
  'projectile-motion': [
    'Phương trình quỹ đạo parabol có dạng y = h₀ + (tanα)·x - g·x² / (2v₀²cos²α). Hai thành phần vận tốc ngang vₓ = v₀cosα (không đổi) và đứng vᵧ = v₀sinα - gt hoàn toàn độc lập với nhau; tại đỉnh quỹ đạo vᵧ = 0 và độ cao cực đại đạt h₀ + v₀²sin²α/(2g).',
    'The trajectory follows y = h₀ + x·tanα - g·x²/(2v₀²cos²α). Horizontal velocity vₓ stays constant while vertical vᵧ vanishes cleanly at apex H = h₀ + v₀²sin²α/(2g).',
    '抛体轨迹方程为 y = h₀ + x·tanα - g·x²/(2v₀²cos²α)，水平分速度恒定而竖直分速度在最高点变为零。',
    '放物線の式 y = h₀ + x·tanα - g·x²/(2v₀²cos²α) の通り、水平速度は一定で頂点では鉛直速度のみゼロになります。',
    '포물선 궤적 y = h₀ + x·tanα - g·x²/(2v₀²cos²α)에서 수평 속력은 일정하고 최고점에서는 수직 속도만 0이 됩니다.',
    'L’équation parabolique montre l’indépendance entre vₓ constant et vᵧ nul au sommet H.'
  ],
  'inclined-plane-forces': [
    'Phân tích lực trên mặt phẳng nghiêng là bài toán nền tảng của Cơ học lớp 10: chiếu lên phương vuông góc cho N = mg·cosα, chiếu lên phương trượt xuống cho P·sinα - Fₘₛ = ma. Ứng dụng thực tế giúp thiết kế đường dốc đèo núi, cầu thang, băng tải và hệ thống phanh an toàn.',
    'Inclined-plane force resolution underpins classical mechanics: normal equilibrium N = mg·cosα and downslope equation mg·sinα - μN = ma govern ramps, mountain roads, and conveyor belts.',
    '斜面受力分解是经典力学基础，决定公路盘山道坡度设计、输送带摩擦与制动安全性。',
    '斜面上の力の分解は力学の基本であり、道路勾配やコンベヤベルト・ブレーキ設計に応用されます。',
    '빗면의 힘 분해는 고전 역학의 기초로 도로 경사면, 컨베이어 벨트 및 제동 설계에 활용됩니다.',
    'La décomposition des forces sur plan incliné fonde la conception des rampes, convoyeurs et systèmes de freinage.'
  ],
  'circular-centripetal': [
    'Lực hướng tâm không phải lực mới mà là hợp lực hướng về tâm quay: Fₕₜ = mv²/r = mω²r. Trên thực tế, lực ma sát nghỉ giữ ô tô không bị trượt văng khi vào cua đường vòng, còn lực hấp dẫn đóng vai trò lực hướng tâm giữ vệ tinh chuyển động quanh Trái Đất.',
    'Centripetal force is the inward resultant Fc = mv²/r = mω²r: static tire friction holds cars on curved roads, and gravity provides centripetal pull for orbiting satellites.',
    '向心力是使物体维持圆周运动的指向圆心合力：车辆转弯依赖静摩擦力，卫星绕地依赖万有引力提供向心力。',
    '向心力は円軌道を保つ合力で、車のカーブでは静止摩擦力、衛星軌道では万有引力がこの役割を担います。',
    '구심력은 원운동을 유지하는 중심 방향 알짜힘으로, 자동차 회전 시에는 정지 마찰력이, 위성에는 중력이 구심력 역할을 합니다.',
    'La force centripète est assurée par le frottement des pneus en virage et par la gravitation pour les satellites en orbite.'
  ],
  'momentum-collisions': [
    'Xung lượng của lực trong thời gian va chạm Δt bằng độ biến thiên động lượng F·Δt = Δp. Việc kéo dài thời gian va chạm (qua túi khí ô tô, đệm hơi bảo hộ, cản giảm chấn lò xo) giúp giảm mạnh lực va đập cực đại tác dụng lên vật và con người.',
    'Collision impulse F·Δt equals momentum change Δp. Extending impact duration with air tracks, springs, or automotive airbags drastically cuts peak impact force.',
    '冲量定理 F·Δt = Δp 说明延长碰撞缓冲时间（如安全气囊、弹簧缓冲器）可显著减小峰值冲击力。',
    '力積 F·Δt = Δp により、衝突時間をエアバッグやばねで延ばすと最大衝撃力を大幅に下げられます。',
    '충격량 F·Δt = Δp 원리에 따라 에어백이나 용수철로 충돌 시간을 늘리면 최대 충격력을 크게 줄일 수 있습니다.',
    'L’impulsion F·Δt = Δp explique comment allonger la durée d’impact (airbags, ressorts) réduit la force maximale.'
  ],
  'hydrostatic-pressure': [
    'Định luật cơ bản thủy tĩnh học p = p₀ + ρgh giải thích vì sao đập thủy điện phải xây chân đập dày hơn đỉnh đập, vì sao thợ lặn chịu áp suất tăng thêm 1 atm sau mỗi ~10 m độ sâu và cách hệ thống tháp nước, khóa âu tàu thủy vận hành.',
    'Hydrostatic pressure p = p₀ + ρgh explains why dams widen near their base, why divers gain 1 atm per ~10 m depth, and how water towers equalize supply.',
    '流体静压公式解释了为何大坝底部必须比顶部厚实、每下潜约 10 米水压增加 1 个大气压以及水塔供水原理。',
    '静水圧の法則はダムの底が厚い理由、水深 10 m ごとに約 1 気圧増える現象、給水塔の仕組みを説明します。',
    '유체 정역학 원리는 댐 하단이 두꺼운 이유, 수심 10m마다 약 1기압씩 증가하는 현상 및 급수탑 원리를 설명합니다.',
    'La loi hydrostatique explique les barrages plus épais à la base, la pression des plongeurs et les châteaux d’eau.'
  ],
  'harmonic-spring': [
    'Chuyển động con lắc lò xo có mối liên hệ hình chiếu trực tiếp với chuyển động tròn đều trên vòng tròn pha: tại biên x = ±A, vận tốc bằng 0 và thế năng cực đại; khi đi qua vị trí cân bằng x = 0, tốc độ đạt v_max = ωA và động năng cực đại.',
    'Simple harmonic motion maps directly onto uniform circular motion projection (phasor circle): speed is zero at ±A extremes and peaks at v_max = ωA through equilibrium.',
    '简谐振动与相位圆上的匀速圆周投影一一对应：端点速度为零且势能最大，平衡位置速度达最大 v_max = ωA。',
    '単振動は位相円上の等速円運動の正射影に対応し、両端で速度ゼロ、中央で最大速さ v_max = ωA となります。',
    '단진동은 위상 원 등속 원운동의 정사영과 일치하며 양 끝에서 속력이 0, 평형점에서 v_max = ωA가 됩니다.',
    'Le mouvement harmonique correspond à la projection d’un vecteur tournant : nul aux extrêmes et v_max = ωA à l’équilibre.'
  ],
  'simple-pendulum': [
    'Con lắc đơn biến đổi qua lại giữa thế năng hấp dẫn Wₜ = mgl(1 - cosα) và động năng Wđ = ½mv². Do định luật bảo toàn cơ năng khi bỏ qua lực cản, độ cao cực đại ở hai bên luôn bằng nhau và công thức T = 2π√(l/g) được dùng đo chính xác gia tốc g tại từng địa phương.',
    'The simple pendulum cycles between potential energy mgl(1 - cosα) and kinetic energy ½mv². Measuring period T = 2π√(l/g) provides a classic precision method to determine local gravity g.',
    '单摆在重力势能与动能间无损耗转换，利用周期公式 T = 2π√(l/g) 可精密测定当地重力加速度 g。',
    '単振り子は位置エネルギーと運動エネルギーを往復し、周期の測定から各地の重力加速度 g を精密に求められます。',
    '단진자는 위치 에너지와 운동 에너지를 교대로 전환하며 주기 T = 2π√(l/g) 측정으로 지역 중력가속도를 구할 수 있습니다.',
    'L’échange périodique entre énergie potentielle et cinétique permet de mesurer localement g grâce à T = 2π√(l/g).'
  ],
  'wave-interference': [
    'Trên mặt chất lỏng, số dãy cực đại giữa hai nguồn đồng pha bằng 2·[d/λ] + 1 (luôn là số lẻ với dãy trung trực là cực đại bậc k = 0). Hiện tượng giao thoa cũng là bằng chứng then chốt của bản chất sóng ở ánh sáng và sóng vô tuyến ăng-ten.',
    'Between two in-phase sources separated by d, antinodal fringes number 2·floor(d/λ) + 1 around the central k = 0 line. Interference underlies both acoustic wave shaping and phased-array antennas.',
    '两同相波源之间极强条纹数恒为奇数（含中央 k = 0 线）。干涉规律也广泛应用于光学测量与相控阵雷达天线。',
    '同位相の2波源間では中央 k = 0 を含む奇数本の腹線が生じ、光学計測やフェーズドアレイアンテナに応用されます。',
    '동위상 두 파원 사이에는 중앙 k=0을 포함해 홀수 개의 보강 간섭선이 생기며 광학 측정과 안테나 기술에 쓰입니다.',
    'Entre deux sources en phase se forment un nombre impair de franges constructives autour de k = 0, base des antennes phasées.'
  ],
  'sound-doppler-waves': [
    'Hiệu ứng Doppler không chỉ đúng cho sóng âm mà còn đúng cho sóng điện từ (ánh sáng và radar). Trong y học, siêu âm Doppler đo tốc độ dòng máu chảy qua van tim; trong giao thông và thiên văn học, radar Doppler xác định tốc độ xe và chuyển động giãn nở của các thiên hà.',
    'Doppler shifts apply to both acoustic and electromagnetic waves: medical Doppler ultrasound measures blood flow speeds, while police radar and astronomy measure vehicle and galaxy motion.',
    '多普勒效应既适用于声波也适用于光波与电磁波，广泛应用于医学血流超声多普勒、交通测速雷达与天体红移观测。',
    'ドップラー効果は音波にも電磁波にも成り立ち、医療の血流エコーや速度測定レーダー、天体の赤方偏移観測に活用されます。',
    '도플러 효과는 음파와 전자기파 모두에 적용되어 의료용 혈류 초음파, 속도 측정 레이더, 천문 적색편이 관측에 쓰입니다.',
    'L’effet Doppler sert aussi bien à l’échographie cardiaque du flux sanguin qu’aux radars routiers et à l’astrophysique.'
  ],
  'ideal-gas-heat': [
    'Phương trình Clapeyron - Mendeleev pV = nRT là xương sống của Nhiệt động lực học THPT: liên kết các thông số trạng thái vĩ mô (áp suất p, thể tích V, nhiệt độ T) với thế giới vi mô qua công thức tốc độ toàn phương trung bình v_rms = √(3RT/M) và động năng phân tử.',
    'The ideal gas law pV = nRT bridges macroscopic state variables (p, V, T) with microscopic molecular motion via v_rms = √(3RT/M) and mean kinetic energy (3/2)k_B T.',
    '理想气体状态方程 pV = nRT 把宏观压体积温与微观分子均方根速率 v_rms = √(3RT/M) 紧密统一起来。',
    '状態方程式 pV = nRT は巨視的な圧力・体積・温度と微視的な分子の二乗平均平方根速度 v_rms = √(3RT/M) を結び付けます。',
    '상태 방정식 pV = nRT는 거시적 상태 변수(p, V, T)와 미시적 기체 분자의 평균 속력 v_rms = √(3RT/M)를 연결합니다.',
    'La loi pV = nRT relie les grandeurs macroscopiques à la vitesse quadratique moyenne v_rms = √(3RT/M).'
  ],
  'optics-refraction': [
    'Khúc xạ xảy ra do vận tốc truyền ánh sáng trong môi trường chiết suất n giảm còn v = c/n. Chiết suất khác nhau cho từng bước sóng gây tán sắc qua lăng kính, còn phản xạ toàn phần trong lõi thủy tinh tinh khiết dẫn ánh sáng đi xa hàng nghìn kilômét trong mạng cáp quang biển.',
    'Light slows to v = c/n inside transparent media, bending across interfaces per Snell’s law. Total internal reflection traps light inside optical fibers spanning submarine internet cables.',
    '光在折射率为 n 的介质中速度降为 c/n 引发折射；纯玻璃纤芯利用多次全反射实现跨洋高速光通信。',
    '媒質中の光速 v = c/n の変化が屈折を引き起こし、光ファイバーは全反射により海底ケーブルで長距離伝送を実現します。',
    '매질 속 빛의 속력 v = c/n 차이로 굴절이 일어나며, 광섬유는 반복된 전반사로 해저 초고속 통신을 구현합니다.',
    'La vitesse c/n explique la réfraction ; les câbles optiques sous-marins exploitent la réflexion totale interne.'
  ],
  'electric-field-coulomb': [
    'Định luật Coulomb F = k|q₁q₂|/(εr²) cho thấy điện trường quanh điện tích điểm mang tính đối xứng cầu, còn cặp điện tích trái dấu (+q, -q) tạo nên lưỡng cực điện với các đường sức uốn cong kín mật độ dày đặc hơn ở vùng có cường độ điện trường E mạnh.',
    'Coulomb’s law governs spherical point-charge fields, while opposite-sign pairs form dipole flux lines denser where electric field strength E is strongest.',
    '库仑定律说明点电荷电场呈球对称，而异号电荷形成偶极电场，场强越强处电场线分布越密集。',
    'クーロンの法則は点電荷の電場を記述し、異符号の対は電場が強い領域ほど密な双極子電気力線をつくります。',
    '쿨롱 법칙은 점전하의 대칭 전기장을 나타내며 이종 전하 쌍은 전기장이 강한 곳에 촘촘한 쌍극자 전기력선을 만듭니다.',
    'La loi de Coulomb régit les champs ponctuels, tandis qu’un dipôle concentre ses lignes là où E est le plus intense.'
  ],
  'faraday-induction-circuit': [
    'Hiện tượng cảm ứng điện từ (Michael Faraday, 1831) chứng minh từ trường biến thiên sinh ra điện trường xoáy và dòng điện xoay chiều. Hầu hết máy phát điện tại nhà máy thủy điện, nhiệt điện, tua-bin gió và sạc không dây đều hoạt động dựa trên nguyên lý e = -N·dΦ/dt.',
    'Faraday’s 1831 discovery showed changing magnetic flux generates alternating EMF. Hydro, thermal, and wind turbines plus wireless chargers all rely on e = -N·dΦ/dt.',
    '1831 年法拉第发现变化的磁通量产生感应电动势。水电、风电、火电涡轮机以及无线充电器均依据 e = -N·dΦ/dt 工作。',
    '1831年のファラデーの発見は水力・風力・火力発電タービンからワイヤレス充電に至るまで現代電力技術の根幹です。',
    '1831년 패러데이의 발견은 수력·풍력·화력 발전기 터빈부터 무선 충전에 이르는 현대 전력 기술의 토대입니다.',
    'Découverte par Faraday en 1831, l’induction alimente les alternateurs hydrauliques, éoliens, thermiques et la charge sans fil.'
  ],
  'photoelectric-bohr': [
    'Thí nghiệm tế bào quang điện của Hertz - Lenard và giải thích bằng hạt photon của Albert Einstein (giải Nobel 1921) xác lập lưỡng tính sóng - hạt của ánh sáng. Các ngưỡng công thoát điển hình: Cs (~2,14 eV), Na (~2,28 eV), Zn (~4,3 eV), Cu (~4,7 eV).',
    'Einstein’s 1905 photon explanation of photoelectric thresholds established light’s wave-particle duality (e.g., Cs ~2.14 eV, Na ~2.28 eV, Zn ~4.3 eV), enabling solar photovoltaics and digital sensors.',
    '爱因斯坦 1905 年光子学说阐明了光电截止阈值并确立光的波粒二象性，促成太阳能电池和数码光电传感器。',
    'アインシュタインの光量子仮説は光の波動と粒子の二重性を確立し、太陽電池や光センサーへ発展しました。',
    '아인슈타인의 광양자설은 빛의 파동-입자 이중성을 확립해 태양전지와 광센서 기술의 토대가 되었습니다.',
    'L’hypothèse du photon par Einstein fonda la dualité onde-corpuscule et permit les cellules photovoltaïques et capteurs optiques.'
  ]
};

const physComp = (key, label, detail, anchor, hit, sceneKey = '', zoom = 0.72) => ({ key, label, detail, anchor, hit, sceneKey, zoom });

const PHYSICS_COMPONENTS = {
  'free-fall-gravity': [
    physComp('ball', ['Quả cầu rơi & vectơ v', 'Falling sphere & v', '下落小球与速度', '落下球と速度ベクトル', '낙하 공과 속도 벡터', 'Bille et vitesse v'], ['Vật chịu trọng lực P = mg hướng thẳng xuống, tốc độ v = gt tăng đều và nảy lên với vận tốc e·v.', 'Accelerates downward under P = mg and rebounds at velocity e·v.', '受恒定重力加速度 g 下落，触地后以 e·v 反弹。', '重力 P = mg で加速し、反発係数 e に応じて跳ね返ります。', '중력 P = mg로 가속하며 반발 계수 e에 따라 튕겨 오릅니다.', 'Chute sous P = mg et rebond selon e.'], [.5, .36], [.4, .22, .2, .3]),
    physComp('tower', ['Thước đo độ cao & cổng quang', 'Height tower & gates', '高度标尺与光电门', '高さ塔と光ゲート', '높이 기둥과 광센서', 'Tour et capteurs'], ['Trục chia độ đo chiều cao h và 2 cổng quang ghi thời gian rơi cùng các vị trí nảy lại.', 'Graduated tower with optical timer gates recording drop height and rebound peaks.', '带高度刻度与光电计时门，测量落体时间和弹跳高度。', '高さ目盛りと光ゲートにより落下時間と跳ね返り高さを計測します。', '높이 눈금과 광센서 게이트로 낙하 시간과 반발 높이를 기록합니다.', 'Règle graduée et barrières optiques mesurant temps et hauteur.'], [.28, .48], [.16, .2, .22, .56]),
    physComp('ground', ['Bệ cảm biến va chạm', 'Impact force plate', '底部冲击测力台', '衝突フォースプレート', '바닥 충격 센서판', 'Plateau d’impact'], ['Ghi nhận xung lực va chạm tức thời và tạo sóng rung đàn hồi mỗi lần quả cầu chạm đất.', 'Detects brief impact impulse and triggers an elastic shockwave ring on bounce.', '检测碰撞瞬时冲量并在触地瞬间激发冲击波纹。', '着地時の瞬間力積を検知し衝撃リングを表示します。', '충돌 순간 충격량을 감지하고 바닥 충격 파동을 표시합니다.', 'Enregistre l’impulsion du choc et l’onde de rebond.'], [.5, .8], [.28, .72, .44, .16]),
    physComp('energy', ['Cột Thế năng Wₜ & Động năng Wđ', 'PE & KE energy meters', '势能与动能柱状表', '位置・運動エネルギー計', '위치·운동 에너지 막대', 'Jauges Wₜ et Wđ'], ['Hiển thị quá trình thế năng giảm dần và động năng tăng bù trừ nhau khi rơi, rồi hao hụt qua mỗi va chạm.', 'Shows potential energy converting to kinetic energy during fall and dissipating at bounce.', '动态对比势能向动能的转化及每次碰撞的能量损耗。', '落下に伴う位置エネルギーから運動エネルギーへの変換を示します。', '낙하 중 위치 에너지와 운동 에너지 전환 및 충돌 손실을 표시합니다.', 'Compare en direct énergie potentielle et cinétique.'], [.74, .54], [.64, .34, .22, .4])
  ],
  'projectile-motion': [
    physComp('launcher', ['Khẩu phóng & vòng đo góc α', 'Launcher & protractor α', '发射炮台与角度尺', '発射砲と角度目盛り', '발사대와 각도기 α', 'Lanceur et rapporteur α'], ['Cố định trên bệ cao h₀, điều chỉnh góc phóng α (15°–75°) và tốc độ đầu v₀.', 'Mounted on height platform h₀, setting launch elevation α and muzzle speed v₀.', '位于高台 h₀ 上，精确设定仰角 α 与初速度 v₀。', '高さ h₀ の台上で投射角 α と初速度 v₀ を調整します。', '높이 h₀ 발사대에서 발사각 α와 초기 속력 v₀를 정합니다.', 'Réglé à la hauteur h₀ selon l’angle α et v₀.'], [.22, .7], [.12, .56, .22, .26]),
    physComp('trajectory', ['Đường parabol & đỉnh H', 'Parabolic arc & apex H', '抛物线轨迹与最高点', '放物線と最高点 H', '포물선 궤적과 최고점 H', 'Parabole et sommet H'], ['Quỹ đạo hình parabol đánh dấu điểm cao nhất H nơi thành phần đứng vᵧ triệt tiêu.', 'Parabolic curve marking apex height H where vertical speed vᵧ momentarily hits zero.', '标记抛物线轨迹与竖直分速度为零的最高点 H。', '鉛直速度がゼロになる最高点 H を含む放物線を描きます。', '수직 속도가 0이 되는 최고점 H를 포함한 포물선 궤적입니다.', 'Trace la parabole et son sommet H où vᵧ = 0.'], [.5, .3], [.28, .18, .44, .28]),
    physComp('projectile', ['Vật ném & bộ vectơ vₓ, vᵧ', 'Projectile & vectors vₓ, vᵧ', '抛体与分速度矢量', '投射体と速度成分', '투사체와 속도 분력 vₓ, vᵧ', 'Projectile et vecteurs'], ['Hiển thị vectơ vₓ không đổi màu xanh lục và vᵧ biến thiên do trọng lực màu hồng.', 'Shows constant green vₓ alongside gravity-varying pink vertical velocity vᵧ.', '实时分解绿色恒定水平速度 vₓ 与粉色变化竖直速度 vᵧ。', '一定の水平速度 vₓ と重力で変わる鉛直速度 vᵧ を表示します。', '일정한 수평 vₓ와 중력으로 변하는 수직 vᵧ 벡터를 표시합니다.', 'Affiche vₓ constant et vᵧ variable sous gravité.'], [.54, .46], [.4, .32, .26, .26]),
    physComp('target', ['Bia đích & thước tầm xa L', 'Target pad & range ruler L', '落点靶标与射程尺', '着弾的と射程スケール', '과녁판과 사거리 눈금 L', 'Cible et règle de portée L'], ['Đánh dấu chính xác điểm chạm đất theo tầm xa L tính từ chân bệ phóng.', 'Marks theoretical impact distance L along the ground measuring track.', '标出地面理论落点位置并显示水平射程 L。', '地面の計算到達距離 L に着弾目標を示します。', '지면에 계산된 수평 도달 거리 L 지점을 표시합니다.', 'Indique la portée théorique L au sol.'], [.78, .76], [.64, .66, .26, .2])
  ],
  'inclined-plane-forces': [
    physComp('ramp', ['Mặt phẳng nghiêng & thước đo góc α', 'Inclined ramp & protractor', '斜面台与角度弧', '斜面台と分度器', '빗면대와 각도기 α', 'Plan incliné et angle α'], ['Góc nâng α quyết định lực kéo trượt mg·sinα và lực ép pháp tuyến mg·cosα.', 'Tilt angle α controls downslope gravity component mg·sinα vs. normal support mg·cosα.', '斜面倾角 α 决定下滑分力与正压力分配。', '傾斜角 α が斜面方向と垂直方向の重力分力を決めます。', '경사각 α가 미끄럼 힘과 수직항력 비율을 결정합니다.', 'L’angle α règle la décomposition du poids.'], [.46, .58], [.22, .38, .54, .36]),
    physComp('block', ['Khối vật trượt m', 'Sliding mass block m', '滑动质量块 m', '滑るおもり m', '미끄러지는 물체 m', 'Bloc glissant m'], ['Thay đổi kích thước theo khối lượng m và trượt xuống khi thành phần kéo vượt qua ma sát nghỉ.', 'Scales visually with mass m and slides whenever tanα exceeds friction μ.', '随质量 m 缩放，当下滑力大于最大静摩擦时开始下滑。', '質量 m に応じて大きさが変わり、tanα > μ で滑り出します。', '질량 m에 따라 크기가 변하며 tanα > μ일 때 아래로 미끄러집니다.', 'Se dimensionne selon m et glisse si tanα > μ.'], [.48, .44], [.36, .3, .22, .24]),
    physComp('vectors', ['Bộ 4 vectơ lực (P, N, Pₓ, Fₘₛ)', '4-force vector diagram', '四力矢量图 (P, N, Pₓ, Ff)', '4つの力ベクトル', '4개 힘 벡터 분해', 'Diagramme des 4 forces'], ['Trọng lực đỏ P được chiếu thành lực kéo trượt vàng Pₓ, phản lực lam N và lực ma sát xanh Fₘₛ.', 'Weight P resolves into downslope force Pₓ, normal reaction N, and opposing friction Ff.', '直观呈现重力、支持力、下滑分力与滑动摩擦力的矢量平衡关系。', '重力 P とその分力 Pₓ、垂直抗力 N、摩擦力 Ff を表示します。', '중력 P, 미끄럼 분력 Pₓ, 수직항력 N, 마찰력 Ff 벡터를 나타냅니다.', 'Décompose le poids P en Pₓ, réaction N et frottement Ff.'], [.54, .34], [.38, .2, .3, .32]),
    physComp('sensor', ['Chân dốc & chốt chặn giảm chấn', 'Bumper & slope stopper', '斜坡底端缓冲档块', '斜面下端ストッパー', '빗면 하단 멈춤 센서', 'Butée bas de pente'], ['Đánh dấu vị trí cuối quãng đường trượt và đo gia tốc thực tế a = g(sinα - μcosα).', 'End-of-ramp stop pad marking downslope acceleration a = g(sinα - μcosα).', '标注斜面底端终点位置并反映实际加速度大小。', '斜面下端で加速度 a = g(sinα - μcosα) を可視化します。', '빗면 아래 끝에서 실제 가속도 a = g(sinα - μcosα)를 확인합니다.', 'Indique l’arrivée en bas du plan incliné.'], [.76, .76], [.64, .64, .22, .2])
  ],
  'circular-centripetal': [
    physComp('center', ['Trục quay & lực kế hướng tâm', 'Axis hub & spring gauge', '中心转轴与向心测力计', '回転軸と張力計', '회전축과 구심 장력계', 'Pivot et dynamomètre'], ['Cung cấp lực căng hướng tâm Fₕₜ = mω²r giữ vật không văng ra theo tiếp tuyến.', 'Supplies radial tension Fc = mω²r preventing tangential fly-off.', '提供维持圆周运动所需的径向拉力 F_c = mω²r。', '物体が接線へ飛び出さないよう向心張力 F_c = mω²r を供給します。', '물체가 접선으로 날아가지 않게 구심 장력 F_c = mω²r를 가합니다.', 'Fournit la tension centripète Fc = mω²r.'], [.5, .5], [.4, .38, .2, .24]),
    physComp('orbit', ['Đường tròn quỹ đạo bán kính r', 'Circular track (radius r)', '半径 r 圆形轨道', '半径 r の円軌道', '반지름 r 원형 궤도', 'Orbite de rayon r'], ['Mặt phẳng quỹ đạo chia độ góc pha giúp quan sát chu kỳ T = 2π/ω.', 'Graduated orbital plane marking angular rotation and period T = 2π/ω.', '带角度刻度的圆周轨道平面，直观读取旋转周期 T。', '周期 T = 2π/ω を観察できる角度目盛り付き円軌道です。', '주기 T = 2π/ω를 가늠하는 각도 눈금 원형 궤도입니다.', 'Trajectoire graduée indiquant la période T = 2π/ω.'], [.3, .56], [.18, .36, .48, .4]),
    physComp('mass', ['Vật quay khối lượng m', 'Orbiting mass m', '旋转质点 m', '回転するおもり m', '회전하는 추 m', 'Masse en rotation m'], ['Chuyển động với tốc độ dài không đổi v = ωr nhưng vận tốc luôn đổi hướng liên tục.', 'Moves at constant speed v = ωr while continuously turning inward.', '保持线速率 v = ωr 不变但速度方向时刻垂直于半径旋转。', '速さ v = ωr 一定で常に向きを変えながら回転します。', '속력 v = ωr는 일정하지만 방향이 매 순간 변하며 회전합니다.', 'Se déplace à vitesse v = ωr constante en direction variable.'], [.72, .48], [.56, .32, .24, .28]),
    physComp('vectors', ['Cặp vectơ vuông góc v ⊥ Fₕₜ', 'Orthogonal v & Fc vectors', '正交速度与向心力矢量', '直交する速度・向心力ベクトル', '수직 속도·구심력 벡터', 'Vecteurs orthogonaux v et Fc'], ['Vectơ vận tốc tiếp tuyến xanh lục luôn vuông góc vectơ lực hướng tâm đỏ hướng về trục quay.', 'Green tangential velocity always stands perpendicular to inward red centripetal force.', '绿色切线速度矢量始终垂直于指向圆心的红色向心力矢量。', '緑の接線速度と中心向きの赤い向心力が常に直交します。', '초록색 접선 속도와 빨간색 중심 방향 구심력이 항상 수직을 이룹니다.', 'Vitesse tangentielle verte toujours perpendiculaire à la force rouge.'], [.62, .36], [.48, .22, .3, .3])
  ],
  'momentum-collisions': [
    physComp('track', ['Đệm khí ít ma sát & vạch chia', 'Low-friction air track', '气垫导轨与刻度', '低摩擦エアトラック', '무마찰 에어 트랙과 눈금', 'Banc à coussin d’air'], ['Giảm ma sát tiếp xúc giúp hệ hai xe gần với hệ cô lập bảo toàn động lượng.', 'Minimizes track drag so the two carts behave as an isolated system.', '极大减小摩擦阻力，使两车构成近似孤立系统验证动量守恒。', '摩擦を抑えて2台の台車を孤立系に近づけます。', '마찰을 최소화해 두 수레가 고립계처럼 움직이게 합니다.', 'Réduit les frottements pour conserver la quantité de mouvement.'], [.5, .64], [.18, .54, .64, .22]),
    physComp('cart1', ['Xe 1 & các quả nặng m₁', 'Cart 1 & mass plates m₁', '1号车与配重块 m₁', '台車1と追加おもり m₁', '수레 1과 질량 추 m₁', 'Chariot 1 et masses m₁'], ['Số tấm gia trọng trên nóc tăng tương ứng khi kéo thanh khối lượng m₁ (1 đến 8 kg).', 'Added stacked mass plates visibly represent cart mass m₁ (1 to 8 kg).', '上方堆叠配重片数量随质量 m₁ 增加而变化。', '質量 m₁ に応じて積み重なるおもりの枚数が増えます。', '질량 m₁에 따라 수레 위에 얹힌 추 개수가 달라집니다.', 'Empile des plaques proportionnellement à la masse m₁.'], [.32, .48], [.16, .34, .28, .28]),
    physComp('cart2', ['Xe 2 & bộ đệm lò xo (m₂=2kg)', 'Cart 2 & bumper spring', '2号车与弹簧缓冲器', '台車2とばねバンパー', '수레 2와 완충 스프링', 'Chariot 2 à ressort'], ['Biến đổi trạng thái nảy xa (e = 1) hoặc dính chặt cùng xe 1 (e = 0) sau va chạm.', 'Rebounds briskly (e = 1) or locks to cart 1 (e = 0) after impact.', '根据恢复系数 e 在碰撞后弹开或与1号车粘合共同运动。', '反発係数 e に応じて跳ね返るか合体して進みます。', '반발 계수 e에 따라 튕겨 나가거나 수레 1과 붙어 이동합니다.', 'Rebondit (e = 1) ou s’accouple (e = 0) après l’impact.'], [.64, .48], [.48, .34, .28, .28]),
    physComp('momentum', ['Biểu đồ động lượng p₁, p₂', 'Momentum bar gauges p₁, p₂', '动量柱状指示器', '運動量ゲージ p₁・p₂', '운동량 막대 p₁, p₂', 'Barres de quantité p₁, p₂'], ['Hiển thị phân bố động lượng giữa hai xe trước và sau khi trao đổi xung lực.', 'Tracks momentum split between both carts before and after collision.', '实时对比碰撞前后两车各自的动量占比变化。', '衝突前後の各台車の運動量分配を比較表示します。', '충돌 전후 두 수레의 운동량 배분 변화를 막대로 나타냅니다.', 'Suit la répartition de la quantité de mouvement avant/après choc.'], [.5, .28], [.3, .14, .4, .22])
  ],
  'hydrostatic-pressure': [
    physComp('vessels', ['Hệ bình thông nhau 3 nhánh', '3-arm connected vessels', '三支形状连通器', '3枝連通管装置', '3갈래 연통관 장치', 'Vases communicants à 3 branches'], ['Nhánh trụ rộng, nhánh nghiêng và ống hẹp có hình dạng khác nhau nhưng mực chất lỏng cân bằng luôn bằng nhau.', 'Wide, tilted, and narrow arms differ in shape yet share an identical resting fluid surface height.', '宽管、斜管与细管形状不同，但静止时液面高度始终处于同一水平线。', '太さ・傾きが異なる3つの管でも静止液面の高さは常に一致します。', '모양이 다른 3개 관에서도 정지 액체의 수면 높이는 항상 같습니다.', 'Trois branches de formes distinctes maintenant exactement le même niveau libre.'], [.48, .48], [.2, .24, .52, .54]),
    physComp('fluid', ['Cột chất lỏng tỷ trọng ρ', 'Liquid column (density ρ)', '密度 ρ 液柱', '密度 ρ の液体柱', '밀도 ρ 액체 기둥', 'Colonne liquide (ρ)'], ['Màu sắc dịch chuyển theo mật độ ρ (từ xăng/dầu nhẹ tới nước và dung dịch đậm đặc hơn).', 'Fluid tint and hydrostatic pressure scale linearly with liquid density ρ.', '液体颜色随密度 ρ 变化，深度 h 越大压强线性增大。', '液体密度 ρ に応じて色が変わり、圧力は ρ と h に比例します。', '유체 밀도 ρ에 따라 색상이 달라지며 압력은 ρ와 h에 비례합니다.', 'Teinte et pression variant proportionnellement à ρ.'], [.28, .6], [.18, .46, .24, .32]),
    physComp('probe', ['Đầu dò màng áp suất sâu h', 'Depth diaphragm probe', '深度压强探头', '深さ水圧プローブ', '수심 압력 센서', 'Sonde à membrane'], ['Hạ xuống độ sâu h để cảm nhận áp suất thủy tĩnh truyền đẳng hướng trong chất lỏng.', 'Lowers to depth h inside the wide arm to sample fluid pressure p = ρgh.', '深入至液面下深度 h 处感受各向同性的液体压强。', '深さ h に沈めて等方的な静水圧 p = ρgh を検出します。', '깊이 h로 내려가 모든 방향의 정유체 압력 p = ρgh를 감지합니다.', 'Mesure p = ρgh à la profondeur h.'], [.28, .42], [.18, .28, .2, .26]),
    physComp('gauge', ['Đồng hồ áp kế thủy tĩnh', 'Bourdon pressure dial', '指针式压强表', 'ブルドン管圧力計', '부르동관 압력 게이지', 'Manomètre à cadran'], ['Kim đồng hồ xoay tỉ lệ thuận với áp suất đo được tại độ sâu h.', 'Dial needle rotates smoothly in proportion to fluid pressure at probe depth h.', '表盘指针根据探头处实测压强大小实时偏转。', 'プローブが受ける圧力に比例して針が振れます。', '센서 깊이에서 측정된 압력에 비례해 눈금 바늘이 회전합니다.', 'L’aiguille indique directement la pression mesurée.'], [.78, .32], [.64, .16, .24, .32])
  ],
  'harmonic-spring': [
    physComp('spring', ['Lò xo độ cứng k', 'Helical spring (stiffness k)', '螺旋弹簧 (劲度 k)', 'コイルばね (定数 k)', '나선 용수철 (상수 k)', 'Ressort hélicoïdal (k)'], ['Lực kéo về F = -kx tỉ lệ thuận với độ cứng k và độ biến dạng so với vị trí cân bằng.', 'Produces Hooke restoring force F = -kx proportional to stiffness k and displacement x.', '弹性形变产生与偏离平衡位置位移成正比的胡克恢复力 F = -kx。', 'つり合いからの変位に比例した復元力 F = -kx を生みます。', '평형 위치에서의 변위에 비례하는 복원력 F = -kx를 만듭니다.', 'Sa déformation génère la force de rappel F = -kx.'], [.46, .34], [.34, .18, .24, .3]),
    physComp('mass', ['Quả nặng m & vectơ lực F', 'Mass m & force arrow F', '振子质量 m 与恢复力', 'おもり m と復元力', '질량 m과 복원력 벡터', 'Masse m et vecteur F'], ['Dao động điều hòa với chu kỳ T = 2π√(m/k), chịu lực kéo về luôn hướng về cân bằng.', 'Oscillates harmonically with period T = 2π√(m/k) under restoring force arrow F.', '以周期 T = 2π√(m/k) 振动，恢复力矢量始终指向平衡位置。', '周期 T = 2π√(m/k) で振動し、力の矢印は常につり合い位置を向きます。', '주기 T = 2π√(m/k)로 진동하며 복원력 화살표가 항상 평형점을 향합니다.', 'Oscille à période T = 2π√(m/k) sous la force de rappel.'], [.46, .66], [.34, .52, .26, .26]),
    physComp('ruler', ['Thước đo biên độ ±A', 'Amplitude ruler ±A', '振幅刻度尺 ±A', '振幅スケール ±A', '진폭 눈금자 ±A', 'Règle d’amplitude ±A'], ['Đánh dấu vị trí cân bằng x = 0 và hai mốc biên trên dưới theo biên độ A.', 'Marks equilibrium x = 0 and upper/lower turning points set by amplitude A.', '标记平衡位置 x = 0 与上下最大振幅位置 ±A。', 'つり合い位置 x = 0 と最大振幅位置 ±A を目盛りで示します。', '평형점 x = 0과 양 끝 진폭 ±A 눈금을 표시합니다.', 'Graduations marquant x = 0 et les extrêmes ±A.'], [.24, .5], [.12, .24, .2, .52]),
    physComp('phasor', ['Vòng tròn pha quay đồng bộ', 'Synchronized phasor circle', '同步旋转相位圆', '同期位相円フェーザ', '동기 위상 원(페이저)', 'Cercle de phase synchronisé'], ['Hình chiếu thẳng đứng của điểm quay tròn đều trùng khớp hoàn toàn với li độ x(t) của con lắc.', 'Rotating phasor radius projects horizontally to match instantaneous SHM displacement.', '匀速圆周矢量半径的投影与弹簧振子的简谐位移完全同步。', '回転ベクトルの高さがばねの変位と完全に一致して動きます。', '회전하는 위상 벡터의 수직 투영이 용수철의 실시간 변위와 일치합니다.', 'La projection du vecteur tournant suit exactement x(t).'] , [.76, .5], [.62, .26, .28, .48])
  ],
  'simple-pendulum': [
    physComp('pivot', ['Giá treo & cung chia độ góc', 'Gantry & angle protractor', '悬挂支架与角度刻度弧', '支柱と角度分度器', '받침대와 각도 분도기', 'Potence et rapporteur'], ['Hiển thị rõ biên độ góc ±α₀ ở hai phía vị trí cân bằng.', 'Graduated protractor arc displays swing limits ±α₀ cleanly.', '刻度弧直观标示摆动过程中的实时偏角与最大振幅 ±α₀。', '角度目盛り弧により左右の最大振れ角 ±α₀ が読み取れます。', '각도기 눈금 호로 좌우 최대 진폭 각 ±α₀를 확인합니다.', 'L’arc gradué indique clairement l’angle ±α₀.'], [.5, .24], [.32, .12, .36, .22]),
    physComp('wire', ['Dây treo mảnh không giãn l', 'Inextensible string (l)', '不可伸长摆线 l', '長さ l の糸', '길이 l의 팽팽한 실', 'Fil inextensible (l)'], ['Chiều dài l quyết định chu kỳ T = 2π√(l/g) của con lắc đơn.', 'Length l sets the pendulum period T = 2π√(l/g).', '摆长 l 直接决定单摆在重力场中的周期 T = 2π√(l/g)。', '糸の長さ l が周期 T = 2π√(l/g) を決めます。', '실의 길이 l이 단진자의 주기 T = 2π√(l/g)를 결정합니다.', 'La longueur l détermine la période T = 2π√(l/g).'], [.5, .44], [.42, .28, .16, .3]),
    physComp('bob', ['Quả nặng & vectơ lực P, T', 'Pendulum bob & vectors P, T', '摆球与重力张力矢量', 'おもりと重力・張力', '진자 추와 중력·장력', 'Masse et vecteurs P, T'], ['Trọng lực P hướng thẳng xuống còn lực căng T hướng dọc theo dây về điểm treo.', 'Shows downward weight vector P and wire tension vector T along the string.', '同时展示竖直向下的重力 P 与沿悬线方向的拉力 T。', '下向きの重力 P と糸に沿う張力 T を矢印で表示します。', '아래 방향 중력 P와 실 방향 장력 T 벡터를 함께 표시합니다.', 'Affiche le poids P vertical et la tension T le long du fil.'], [.5, .68], [.36, .54, .28, .26]),
    physComp('energy', ['Đường quỹ đạo & cột cơ năng', 'Swing arc & energy bars', '摆动轨迹与能量柱', '軌道弧とエネルギー表示', '진동 궤적과 에너지 막대', 'Arc et jauges d’énergie'], ['Động năng xanh lục đạt cực đại tại đáy còn thế năng vàng đạt cực đại ở hai biên.', 'Green kinetic bar peaks at bottom while amber potential energy peaks at extremes.', '最低点绿色动能最大，两侧最高点黄色重力势能最大。', '最下点で運動エネルギー、両端で位置エネルギーが最大になる様子を比較します。', '최하점에서 운동 에너지가, 양 끝에서 위치 에너지가 최대임을 비교합니다.', 'Compare énergie potentielle aux bords et cinétique au centre.'], [.78, .54], [.64, .32, .24, .42])
  ],
  'wave-interference': [
    physComp('sources', ['Cặp nguồn kết hợp S₁, S₂', 'Coherent dippers S₁, S₂', '双相干波源振子 S₁, S₂', '2つのコヒーレント波源', '두 결맞은 진동 파원 S₁, S₂', 'Deux sources cohérentes'], ['Hai cần rung đồng pha cách nhau khoảng d phát ra hai hệ sóng tròn giống hệt nhau.', 'Synchronized vertical oscillators separated by distance d emit identical circular waves.', '以相同频率和初相上下振动，激发向四周传播的相干水波。', '距離 d だけ離れた2点が同位相で振動し、円形波を放射します。', '간격 d로 떨어진 두 진동자가 동위상으로 진동해 원형파를 내보냅니다.', 'Vibreurs synchronisés distants de d émettant des ondes identiques.'], [.34, .4], [.22, .24, .48, .24]),
    physComp('surface', ['Mặt nước bể sóng 3D', '3D interference water surface', '三维干涉水面场', '3D干渉水面フィールド', '3D 수면파 간섭 수조', 'Surface de cuve à ondes 3D'], ['Chồng chập hai sóng tạo đỉnh sáng cực đại và rãnh tối cực tiểu đổi màu theo biên độ.', 'Height-colored wavefield distinguishes bright constructive peaks from calm nodal troughs.', '通过高度着色直观区分振动加强的高波峰与抵消平静区。', '波高に応じた着色で強め合う山と弱め合う谷を際立たせます。', '높이별 색상으로 보강 간섭 마루와 상쇄 간섭 마디를 구분합니다.', 'Surface colorée selon l’amplitude de superposition.'], [.5, .58], [.2, .42, .6, .34]),
    physComp('antinodes', ['Các đường hypebol cực đại', 'Constructive hyperbolas', '双曲线极强干涉条纹', '強め合いの双曲線', '보강 간섭 쌍곡선', 'Hyperboles constructives'], ['Quỹ tích các điểm có hiệu đường đi d₂ - d₁ = kλ (k = 0, ±1, ±2...).', 'Locus of points satisfying Δd = kλ around the central symmetric k = 0 axis.', '满足波程差 d₂ - d₁ = kλ 的振动加强点轨迹。', '経路差 d₂ - d₁ = kλ を満たす強め合いの軌跡です。', '경로차 d₂ - d₁ = kλ를 만족하는 보강 간섭선 궤적입니다.', 'Lieu des points d’amplitude maximale (Δd = kλ).'], [.52, .74], [.32, .6, .36, .2]),
    physComp('buoy', ['Phao thử biên độ sóng', 'Amplitude test buoy', '波幅测试浮标', '振幅テスト浮標', '진폭 측정 부표', 'Bouée témoin d’amplitude'], ['Nổi trên đường cực đại cho thấy rõ sự nhấp nhô mạnh theo pha giao thoa.', 'Floats along an antinode to reveal strong vertical wave oscillation.', '随极强线上的水面剧烈上下起伏，对比节点处的静止。', '腹線上で大きく上下に揺れ、節との違いを示します。', '보강 간섭선 위에서 크게 상하 진동하며 마디선과 차이를 보여줍니다.', 'Oscille fortement sur un ventre d’interférence.'], [.74, .54], [.6, .38, .24, .26])
  ],
  'sound-doppler-waves': [
    physComp('emitter', ['Nguồn phát âm đang di chuyển', 'Moving siren source', '移动声源发射体', '移動する音源', '이동하는 음원 장치', 'Source sonore mobile'], ['Dao động qua lại với vận tốc vₛ phát sóng âm tần số thực f₀.', 'Moves at speed vₛ while emitting sound pulses at true frequency f₀.', '以速度 vₛ 往返运动并按固有频率 f₀ 发射球面声波。', '固有振動数 f₀ の音波を出しながら速さ vₛ で移動します。', '고유 진동수 f₀의 음파를 내며 속력 vₛ로 이동합니다.', 'Émet à fréquence f₀ tout en se déplaçant à vitesse vₛ.'], [.5, .5], [.38, .38, .24, .24]),
    physComp('wavefronts', ['Các mặt sóng nén - giãn', 'Compressed & stretched fronts', '前后疏密波前环', '前後の圧縮・伸長波面', '앞뒤 압축·팽창 파면', 'Fronts comprimés / étirés'], ['Vòng tròn đồng tâm dồn khít phía trước chuyển động (tần số tăng) và thưa ra ở phía sau.', 'Concentric rings crowd tightly ahead of motion and spread apart behind.', '波源前方波环挤密、波长变短；后方波环稀疏、波长拉长。', '進行方向の前方では波の間隔が狭まり、後方では広がります。', '진행 방향 앞쪽은 파면이 촘촘해지고 뒤쪽은 성겨집니다.', 'Les anneaux se resserrent vers l’avant et s’écartent à l’arrière.'], [.5, .36], [.24, .2, .52, .56]),
    physComp('observerFront', ['Máy thu âm phía trước (f\')', 'Front microphone dish', '前方频移接收器', '前方マイクロホン', '앞쪽 주파수 수신기', 'Récepteur avant (f\')'], ['Đo tần số nghe tăng cao hơn tần số phát khi nguồn lao tới.', 'Measures elevated apparent frequency f\' as the source approaches.', '检测声源靠近时升高后的接收频率 f\'。', '音源が近づくときに高くなる受信振動数 f\' を観測します。', '음원이 접근할 때 높아진 관측 진동수 f\'를 측정합니다.', 'Mesure la fréquence accrue f\' à l’approche.'], [.82, .54], [.68, .38, .22, .3]),
    physComp('observerBack', ['Máy thu âm phía sau (f")', 'Rear microphone dish', '后方频移接收器', '後方マイクロホン', '뒤쪽 주파수 수신기', 'Récepteur arrière (f")'], ['Đo tần số hạ trầm xuống f" = f₀·c/(c + vₛ) khi nguồn đi ra xa.', 'Measures lowered apparent frequency f" as the source recedes.', '检测声源远离时降低后的接收频率 f"。', '音源が遠ざかるときに低くなる f" を観測します。', '음원이 멀어질 때 낮아지는 관측 진동수 f"를 측정합니다.', 'Mesure la fréquence abaissée f" à l’éloignement.'], [.18, .54], [.1, .38, .22, .3])
  ],
  'ideal-gas-heat': [
    physComp('chamber', ['Xi lanh borosilicate & vạch V', 'Graduated glass cylinder', '耐压玻璃气缸', '耐熱ガラスシリンダー', '내열 유리 실린더', 'Cylindre gradué en verre'], ['Chứa lượng khí n mol cô lập có thể tích thay đổi qua hành trình pít-tông.', 'Holds n moles of ideal gas within a calibrated volume chamber.', '封闭一定摩尔数 n 的理想气体并标注体积刻度 V。', 'n mol の気体を封入する目盛り付きシリンダーです。', 'n 몰의 이상 기체를 가둔 눈금 실린더입니다.', 'Enceinte étanche graduée renfermant n moles de gaz.'], [.46, .52], [.24, .28, .44, .44]),
    physComp('piston', ['Pít-tông nén & áp kế đo p', 'Piston & pressure dial', '活塞与压力表', 'ピストンと圧力計', '피스톤과 압력 게이지', 'Piston et manomètre p'], ['Dịch chuyển theo thể tích V; đồng hồ áp kế cho thấy p tăng tỉ lệ thuận với T·n/V.', 'Moves to set volume V while its connected manometer displays pressure p = nRT/V.', '上下调节体积 V，联动压力表指针实时显示压强变化。', '体積 V に応じて上下し、圧力計が p = nRT/V を指します。', '부피 V에 따라 움직이며 압력 게이지가 p = nRT/V를 표시합니다.', 'Règle le volume V et affiche la pression p = nRT/V.'], [.54, .24], [.32, .12, .4, .24]),
    physComp('molecules', ['Các phân tử khí chuyển động', 'Gas molecules (v_rms)', '热运动气体分子', '熱運動気体分子', '열운동 기체 분자', 'Molécules de gaz'], ['Chuyển động hỗn loạn va chạm thành bình với tốc độ tỉ lệ √T và đổi màu từ lam sang cam nóng.', 'Bounce elastically with RMS speed ∝ √T, shifting hue from cool blue to hot orange.', '随温度升高加速碰撞器壁，颜色由冷蓝渐变为炽橙。', '温度が上がると速く激しく壁に衝突し、色が青から橙へ変化します。', '온도가 높을수록 빠르게 벽과 충돌하며 파랑에서 주황색으로 변합니다.', 'Collisionnent plus vite et deviennent orangées lorsque T monte.'], [.46, .56], [.3, .4, .32, .3]),
    physComp('heater', ['Cuộn gia nhiệt đáy bình', 'Bottom thermal heater', '底部加热炉盘', '底部ヒーター', '하단 가열 코일', 'Élément chauffant'], ['Cung cấp nhiệt lượng làm tăng nhiệt độ tuyệt đối T và động năng phân tử khí.', 'Supplies thermal energy raising gas Kelvin temperature T and wall impact pressure.', '通过底盘发热提高气体热力学温度 T 与内能。', '底面から熱を供給して絶対温度 T を上げます。', '실린더 바닥에서 열을 가해 절대 온도 T를 높입니다.', 'Fournit la chaleur augmentant la température T.'], [.46, .8], [.28, .7, .36, .18])
  ],
  'optics-refraction': [
    physComp('laser', ['Nguồn laser chiếu tia tới', 'Rotatable laser emitter', '可转激光发射器', '可動レーザー光源', '회전 레이저 광원', 'Émetteur laser orientable'], ['Xoay quanh tâm chia độ theo góc tới i từ 5° đến 80°.', 'Pivots around the optical disc to sweep incident angle i from 5° to 80°.', '围绕圆盘中心旋转调节入射角 i。', '入射角 i（5°〜80°）に合わせて回転するレーザー光源です。', '입사각 i(5°~80°)에 맞추어 회전하는 레이저 광원입니다.', 'Pivote selon l’angle d’incidence i de 5° à 80°.'], [.26, .74], [.12, .56, .26, .26]),
    physComp('protractor', ['Vòng chia độ & pháp tuyến', 'Optical protractor & normal', '光学分度盘与法线', '分度盤と法線', '광학 각도판과 법선', 'Rapporteur et normale'], ['Đo trực tiếp góc tới i, góc khúc xạ r và góc phản xạ i\' đối xứng qua pháp tuyến.', 'Calibrated circular dial showing angles i and r relative to the normal.', '精确测读入射角 i、折射角 r 与法线位置。', '法線に対する入射角 i と屈折角 r を直接読み取れます。', '법선에 대한 입사각 i와 굴절각 r을 읽는 원형 눈금판입니다.', 'Mesure i et r par rapport à la normale.'], [.5, .5], [.28, .28, .44, .44]),
    physComp('medium', ['Hai lớp môi trường n₁ và n₂', 'Refractive layers n₁ & n₂', '双介质块 n₁ 与 n₂', '上下2層媒質 n₁・n₂', '두 굴절 매질 n₁, n₂', 'Milieux n₁ et n₂'], ['Khối dưới chiết suất n₁ và khối trên chiết suất n₂ tạo mặt phân cách quang học ở chính giữa.', 'Lower slab n₁ meets upper medium n₂ at the central horizontal optical interface.', '下层 n₁ 与上层 n₂ 构成水平光学折射界面。', '下層 n₁ と上層 n₂ の境界で光が屈折・反射します。', '아래 매질 n₁과 위 매질 n₂가 만나는 중앙 경계면입니다.', 'Interface horizontale entre n₁ (bas) et n₂ (haut).'], [.26, .48], [.14, .34, .28, .3]),
    physComp('rays', ['Tia tới, tia khúc xạ & phản xạ toàn phần', 'Incident, refracted & TIR rays', '入射、折射与全反射光线', '入射・屈折・全反射光線', '입사·굴절·전반사 광선', 'Rayons incident, réfracté et réfléchi'], ['Tia khúc xạ xanh lục biến mất hoàn toàn và tia phản xạ đỏ rực lên 100% khi vượt góc giới hạn.', 'Green refracted beam vanishes as red beam reaches 100% reflection past i_c.', '当入射角超过临界角时折射光消失，发生 100% 全反射。', '臨界角を超えると屈折光が消え、反射光が 100% になります。', '임계각을 넘으면 굴절 광선이 사라지고 100% 전반사됩니다.', 'Le rayon réfracté disparaît dès l’angle critique pour laisser place à 100% de réflexion.'], [.7, .42], [.5, .24, .36, .44])
  ],
  'electric-field-coulomb': [
    physComp('chargePos', ['Điện tích điểm +q₁', 'Positive point charge +q₁', '正点电荷 +q₁', '正の点電荷 +q₁', '양(+) 점전하 +q₁', 'Charge positive +q₁'], ['Nguồn phát ra các đường sức điện trường tỷ lệ thuận với độ lớn +q₁.', 'Emits radial electric field lines outward in proportion to +q₁.', '发出三维电场线，电荷量越大周围场线与球体尺寸越大。', '正電荷 +q₁ から周囲へ向かって電気力線が放射されます。', '양전하 +q₁에서 사방으로 전기력선이 뻗어 나갑니다.', 'Émet des lignes de champ sortantes selon +q₁.'], [.28, .52], [.14, .34, .26, .34]),
    physComp('chargeNeg', ['Điện tích điểm -q₂ (-2 μC)', 'Negative point charge -q₂', '负点电荷 -q₂', '負の点電荷 -q₂', '음(-) 점전하 -q₂', 'Charge négative -q₂'], ['Nơi hội tụ của các đường sức điện trường do mang điện tích âm.', 'Attracts and terminates dipole electric field curves arriving from +q₁.', '吸引正电荷发出的电场线并在表面汇聚终止。', '+q₁ から伸びる電気力線を引き寄せて終端します。', '+q₁에서 나온 전기력선이 모여 끝나는 음전하입니다.', 'Reçoit et termine les lignes de champ issues de +q₁.'], [.72, .52], [.6, .34, .26, .34]),
    physComp('field', ['Phổ đường sức điện 3D & hạt thử', '3D field tubes & test pulses', '三维电场线与脉冲', '3D電気力線と電荷パルス', '3D 전기력선과 시험 전하', 'Tubes de champ 3D'], ['Các hạt sáng di chuyển dọc theo ống đường sức thể hiện chiều từ dương sang âm.', 'Animated glowing beads trace vector direction from +q₁ toward -q₂ across 8 azimuth planes.', '光点沿 8 条立体电场线弧流动，清晰指示电场方向。', '立体的な電気力線に沿って光点が + から - へ流れます。', '8개 입체 전기력선을 따라 빛 알갱이가 +에서 -로 흐릅니다.', 'Des particules tracent l’orientation du champ de +q₁ vers -q₂.'], [.5, .32], [.3, .16, .4, .3]),
    physComp('forceVec', ['Cặp vectơ lực hút tĩnh điện F', 'Attractive Coulomb vectors F', '静电引力矢量对 F', '静電気力ベクトル対 F', '쿨롱 인력 벡터 F', 'Vecteurs force F'], ['Hai vectơ lực trực đối bằng nhau hướng vào nhau với độ dài tỉ lệ F = k|q₁q₂|/(εr²).', 'Equal and opposite inward arrows scaling inversely with ε·r².', '等大反向的静电引力矢量，长度随 ε·r² 减小而迅速拉长。', '等大逆向きの静電気力ベクトルが ε·r² に反比例して伸び縮みします。', '크기가 같고 반대 방향인 정전기력 벡터가 ε·r²에 반비례해 변합니다.', 'Flèches égales et opposées variant comme 1/(εr²).'], [.5, .62], [.32, .52, .36, .2])
  ],
  'faraday-induction-circuit': [
    physComp('magnet', ['Rô-to nam châm N-S & từ thông Φ', 'Spinning N-S magnet & flux', '旋转 N-S 磁极与磁通', '回転磁石と磁束ループ', '회전 N-S 자석과 자기선속', 'Aimant rotatif N-S'], ['Quay đều với tốc độ ω tạo từ thông biến thiên xuyên qua tiết diện cuộn dây.', 'Spins at angular speed ω, sweeping magnetic flux Φ periodically through the solenoid.', '随角速度 ω 旋转使穿入线圈的磁感线数量周期改变。', '角速度 ω で回転しコイルを貫く磁束密度を周期変化させます。', '각속도 ω로 회전해 코일을 지나는 자기선속을 주기적으로 바꿉니다.', 'Fait osciller le flux Φ à travers le solénoïde à la fréquence ω.'], [.22, .5], [.1, .3, .24, .4]),
    physComp('coil', ['Cuộn dây N vòng lõi sắt non', 'N-turn coil & iron core', 'N 匝铜线圈与铁芯', '鉄心入り N 巻きコイル', '철심 N회 구리 코일', 'Bobine N spires à noyau'], ['Số vòng dây hiển thị và suất điện động cảm ứng tỉ lệ thuận với N, B và ω.', 'Copper windings around a core generating EMF proportional to turns N, field B, and ω.', '密集铜线圈绕在铁芯上，直接增大磁通变化带来的感应电动势。', '鉄心入り銅線コイルが磁束変化を効率よく誘導起電力に変えます。', '철심 주위 구리 코일이 자기선속 변화에 비례해 유도 기전력을 만듭니다.', 'Spires de cuivre produisant une f.é.m. proportionnelle à N·B·ω.'], [.48, .5], [.34, .3, .28, .4]),
    physComp('galvanometer', ['Điện kế xoay chiều (số 0 giữa)', 'Center-zero AC galvanometer', '交流检流计', '交流検流計', '교류 검류계 (영점 중앙)', 'Galvanomètre zéro central'], ['Kim điện kế lắc qua trái - phải chứng tỏ dòng điện cảm ứng đổi chiều liên tục theo hàm sin.', 'Needle oscillates symmetrically left and right as induced AC polarity reverses each half turn.', '指针左右对称摆动，直观证明感应电流的方向周期性交替变化。', '指針が左右に振れ、誘導電流の向きが半回転ごとに反転する様子を示します。', '바늘이 좌우로 흔들려 유도 전류 방향이 반주기마다 교번함을 보여줍니다.', 'L’aiguille oscille de part et d’autre du zéro au rythme du courant alternatif.'], [.62, .26], [.5, .12, .24, .26]),
    physComp('lamp', ['Bóng đèn dây tóc tải tiêu thụ', 'Filament load bulb', '白炽灯负载', '白熱負荷電球', '백열전구 부하', 'Lampe à filament'], ['Dây tóc vonfram trong bầu thủy tinh phát sáng tỉ lệ công suất điện P = I²R.', 'Glowing tungsten coil inside glass envelope brightening with induced power P = I²R.', '玻璃泡内钨丝亮度随感应电流功率 P = I²R 动态增强。', '誘導電力 P = I²R に応じてフィラメントの明るさが変化します。', '유도 전력 P = I²R에 따라 유리관 속 필라멘트 밝기가 변합니다.', 'Le filament brille proportionnellement à la puissance P = I²R.'], [.82, .52], [.7, .32, .22, .38])
  ],
  'photoelectric-bohr': [
    physComp('photons', ['Chùm photon (bước sóng λ, cường độ I)', 'Photon beam (λ & I)', '单色光子束 (λ 与 I)', '光子ビーム (λ・I)', '단색 광자 빔 (λ, I)', 'Faisceau de photons (λ, I)'], ['Số lượng hạt photon tương ứng cường độ I, màu sắc chuyển theo bước sóng λ.', 'Photon count scales with intensity I while color shifts from red to violet/UV with λ.', '光子数目由光强 I 决定，颜色和单光子能量由波长 λ 决定。', '光子の数は強度 I、色とエネルギーは波長 λ で決まります。', '광자 수는 세기 I에 비례하고 색과 에너지는 파장 λ에 따라 바뀝니다.', 'Flux de photons croissant avec I et énergie inverse à λ.'], [.24, .36], [.1, .16, .28, .42]),
    physComp('cathode', ['Tấm Catôt kim loại (công thoát A)', 'Metal cathode (work A)', '金属阴极板 (逸出功 A)', '金属陰極板 (仕事関数 A)', '금속 음극판 (일함수 A)', 'Cathode métallique (A)'], ['Đổi sắc thái kim loại theo công thoát A; chỉ bứt electron khi ε = hc/λ ≥ A.', 'Metallic hue reflects work function A; electrons escape only if photon energy ε ≥ A.', '依据逸出功 A 改变金属质感；只有光子能量 ε ≥ A 时才会打出光电子。', '仕事関数 A に応じた金属板で、ε ≥ A のときのみ電子を放出します。', '일함수 A에 따라 금속 특성이 바뀌며 ε ≥ A일 때만 전자가 방출됩니다.', 'Libère des électrons uniquement lorsque l’énergie ε ≥ A.'], [.42, .54], [.3, .34, .22, .42]),
    physComp('electrons', ['Dòng quang electron trong ống chân không', 'Photoelectrons in tube', '真空管内光电子流', '真空管内の光電子流', '진공관 광전자 흐름', 'Photoélectrons émis'], ['Bay nhanh hơn khi K_max = hc/λ - A lớn và dày đặc hơn khi cường độ I cao.', 'Speed grows with K_max = hc/λ - A while particle density tracks beam intensity I.', '速度大小由 K_max = hc/λ - A 决定，数量密度随光强 I 增大而增加。', '速度は K_max = hc/λ - A に、密度は光強度 I に依存します。', '속력은 K_max = hc/λ - A에 비례하고 개수는 빛의 세기 I에 비례합니다.', 'Vitesse gouvernée par K_max et densité par l’intensité I.'], [.58, .5], [.46, .34, .24, .32]),
    physComp('anode', ['Cực Anôt & microampe kế I_qh', 'Collector anode & ammeter', '阳极板与微安表', '陽極と光電流計', '양극판과 광전류계', 'Anode et microampèremètre'], ['Thu nhận dòng quang electron và làm quay kim đồng hồ microampe kế khi có quang điện.', 'Collects photoelectrons and drives the external photocurrent ammeter dial.', '收集光电子并使外电路微安表指针偏转显示光电流大小。', '光電子を集めて外部の光電流計の針を振らせます。', '광전자를 모아 외부 전류계 바늘을 움직여 광전류를 표시합니다.', 'Collecte les électrons et anime l’aiguille du microampèremètre.'], [.8, .54], [.68, .3, .22, .44])
  ]
};
