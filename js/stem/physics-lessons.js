'use strict';

/*
 * 15 Interactive Physics Simulations (THCS KHTN 6-9 & THPT Vat li 10-12)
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
      'Khảo sát chuyển động rơi dưới trọng lực và độ cao nảy lại theo hệ số đàn hồi.',
      'Explore falling motion under gravity and rebound height from the restitution coefficient.',
      '研究重力作用下的自由落体运动以及不同恢复系数下的反弹高度。',
      '重力による自由落下運動と反発係数による跳ね返りの高さを調べます。',
      '중력에 의한 자유 낙하 운동과 반발 계수에 따른 튀어 오름 높이를 탐구합니다.',
      'Explorez la chute sous gravité et la hauteur de rebond selon le coefficient de restitution.'
    ],
    explanation: [
      'Khi bỏ qua sức cản không khí, vật rơi tự do với gia tốc không đổi g = 9,81 m/s² nên vận tốc tăng tuyến tính và quãng đường tăng theo bình phương thời gian. Sau mỗi lần chạm đất, hệ số đàn hồi e quyết định phần cơ năng còn lại theo h₁ = h·e².',
      'Neglecting air drag, a freely falling object accelerates at constant g = 9.81 m/s², so velocity grows linearly and distance grows with time squared. At each bounce, the coefficient of restitution e sets the rebound height as h₁ = h·e².',
      '忽略空气阻力时，自由落体以恒定加速度 g = 9.81 m/s² 下落，速度随时间线性增加，位移随时间平方增长。每次触地后，恢复系数 e 决定反弹高度 h₁ = h·e²。',
      '空気抵抗を無視すると自由落下は一定の重力加速度 g = 9.81 m/s² で加速し、速度は時間に比例し距離は時間の2乗に比例します。跳ね返りの高さは反発係数 e により h₁ = h·e² となります。',
      '공기 저항을 무시하면 자유 낙하 물체는 일정한 중력가속도 g = 9.81 m/s²로 가속하며 속력은 시간에 비례하고 거리는 시간의 제곱에 비례합니다. 반발 계수 e가 h₁ = h·e²를 결정합니다.',
      'Sans résistance de l’air, un corps en chute libre accélère à g = 9,81 m/s² : sa vitesse croît linéairement et la distance avec le carré du temps. Le coefficient de restitution e donne h₁ = h·e².'
    ],
    params: [
      { label: ['Độ cao ban đầu', 'Initial drop height', '初始高度', '初期高さ', '초기 높이', 'Hauteur initiale'], min: 2, max: 50, step: 1, value: 20, unit: 'm', digits: 0 },
      { label: ['Hệ số đàn hồi e', 'Restitution coefficient e', '恢复系数 e', '反発係数 e', '반발 계수 e', 'Coefficient de restitution e'], min: 0.2, max: 0.95, step: 0.05, value: 0.8, unit: '1', digits: 2 }
    ],
    metrics: [
      { label: ['Thời gian chạm đất', 'Fall time', '落地时间', '落下時間', '낙하 시간', 'Temps de chute'], unit: 's', digits: 2, calc: (p, v) => Math.sqrt(2 * v[0] / 9.81) },
      { label: ['Vận tốc chạm đất', 'Impact speed', '落地速度', '衝突速度', '충돌 속력', 'Vitesse d’impact'], unit: 'm/s', digits: 1, calc: (p, v) => Math.sqrt(2 * 9.81 * v[0]) },
      { label: ['Độ cao nảy lần 1', 'First rebound height', '首次反弹高度', '初回跳ね返り高さ', '첫 반발 높이', 'Hauteur du 1er rebond'], unit: 'm', digits: 2, calc: (p, v) => v[0] * v[1] * v[1] }
    ],
    quiz: [
      {
        question: [
          'Nếu tăng độ cao thả lên 4 lần (bỏ qua sức cản), thời gian rơi chạm đất tăng bao nhiêu lần?',
          'If drop height increases 4× (neglecting drag), how does fall time change?'
        ],
        options: [
          ['Tăng 2 lần', 'Increases 2×'],
          ['Tăng 4 lần', 'Increases 4×'],
          ['Không đổi', 'Stays unchanged']
        ],
        answer: 0,
        explanation: [
          'Từ t = √(2h/g), thời gian rơi tỉ lệ với căn bậc hai của độ cao h, nên h tăng 4 lần thì t tăng 2 lần.',
          'Since t = √(2h/g), fall time scales with the square root of height, so 4× height gives 2× time.'
        ]
      },
      {
        question: [
          'Với hệ số đàn hồi e = 0,8, phần cơ năng giữ lại sau lần nảy đầu tiên xấp xỉ bao nhiêu?',
          'With restitution e = 0.8, roughly how much mechanical energy remains after the first bounce?'
        ],
        options: [
          ['80%', '80%'],
          ['64%', '64%'],
          ['40%', '40%']
        ],
        answer: 1,
        explanation: [
          'Thế năng tỉ lệ với độ cao h₁ = h·e² = 0,8²·h = 0,64·h, tức giữ lại 64% cơ năng.',
          'Potential energy scales with height h₁ = h·e² = 0.64·h, retaining 64% of mechanical energy.'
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
      'Phân tích hai chuyển động thành phần ngang - dọc và tìm góc ném cho tầm xa cực đại.',
      'Analyze horizontal and vertical motion components and find the angle for maximum range.',
      '分解水平与竖直分运动，观察抛射角与初速度对射程和最大高度的影响。',
      '水平方向と鉛直方向の成分を分解し、最大到達距離を与える投射角を調べます。',
      '수평·수직 성분 운동을 분해하고 최대 사거리를 만드는 발사각을 찾습니다.',
      'Analysez les composantes horizontale et verticale et trouvez l’angle de portée maximale.'
    ],
    explanation: [
      'Chuyển động ném xiên là tổng hợp của chuyển động thẳng đều theo phương ngang (vₓ = v₀cosα) và chuyển động thẳng biến đổi đều theo phương thẳng đứng dưới trọng lực. Khi bỏ qua ma sát không khí, góc α = 45° cho tầm xa lớn nhất.',
      'Projectile motion combines uniform horizontal motion (vₓ = v₀cosα) with uniformly accelerated vertical motion under gravity. Without air drag, α = 45° maximizes horizontal range.',
      '斜抛运动是水平方向匀速直线运动（vₓ = v₀cosα）与竖直方向匀变速运动の合成。忽略空气阻力时，45°角射程最大。',
      '斜方投射は水平方向の等速直線運動（vₓ = v₀cosα）と鉛直方向の等加速度運動の組み合わせです。空気抵抗がなければ45°で水平到達距離が最大になります。',
      '포물선 운동은 수평 등속 운동(vₓ = v₀cosα)과 수직 등가속도 운동의 합성입니다. 공기 저항이 없으면 45°에서 수평 도달 거리가 최대입니다.',
      'Le mouvement parabolique combine un mouvement horizontal uniforme (vₓ = v₀cosα) et une accélération verticale due à la gravité. Sans traînée, α = 45° donne la portée maximale.'
    ],
    params: [
      { label: ['Vận tốc đầu v₀', 'Launch speed v₀', '初速度 v₀', '初速度 v₀', '초기 속력 v₀', 'Vitesse initiale v₀'], min: 5, max: 40, step: 1, value: 20, unit: 'm/s', digits: 0 },
      { label: ['Góc ném α', 'Launch angle α', '抛射角 α', '投射角 α', '발사각 α', 'Angle de tir α'], min: 15, max: 75, step: 1, value: 45, unit: '°', digits: 0 }
    ],
    metrics: [
      { label: ['Tầm xa L', 'Horizontal range L', '水平射程 L', '水平到達距離 L', '수평 도달 거리 L', 'Portée horizontale L'], unit: 'm', digits: 1, calc: (p, v) => (v[0] * v[0] * Math.sin(2 * v[1] * Math.PI / 180)) / 9.81 },
      { label: ['Độ cao cực đại H', 'Maximum height H', '最大高度 H', '最高点 H', '최고 높이 H', 'Hauteur maximale H'], unit: 'm', digits: 1, calc: (p, v) => Math.pow(v[0] * Math.sin(v[1] * Math.PI / 180), 2) / (2 * 9.81) },
      { label: ['Thời gian bay T', 'Time of flight T', '飞行时间 T', '飛行時間 T', '비행 시간 T', 'Temps de vol T'], unit: 's', digits: 2, calc: (p, v) => (2 * v[0] * Math.sin(v[1] * Math.PI / 180)) / 9.81 }
    ],
    quiz: [
      {
        question: [
          'Tại điểm cao nhất trên quỹ đạo ném xiên, đại lượng nào bằng 0?',
          'At the highest point of a projectile trajectory, which quantity is zero?'
        ],
        options: [
          ['Vận tốc theo phương ngang vₓ', 'Horizontal velocity vₓ'],
          ['Vận tốc theo phương thẳng đứng vᵧ', 'Vertical velocity vᵧ'],
          ['Gia tốc trọng trường g', 'Gravitational acceleration g']
        ],
        answer: 1,
        explanation: [
          'Tại đỉnh quỹ đạo vật đổi chiều đi xuống nên thành phần vận tốc đứng vᵧ = 0, trong khi vₓ vẫn giữ nguyên không đổi.',
          'At the apex the projectile stops rising so vᵧ = 0, while horizontal velocity vₓ remains constant.'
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
      'Phân tích trọng lực thành hai thành phần song song và vuông góc mặt nghiêng để tính gia tốc.',
      'Resolve weight into parallel and normal components to analyze sliding with friction.',
      '将重力分解为沿斜面和垂直斜面两个分力，观察倾角与摩擦系数对加速度的影响。',
      '重力を斜面に平行・垂直な成分に分解し、傾斜角と摩擦係数による加速度を調べます。',
      '중력을 빗면에 평행·수직인 성분으로 분해해 경사각과 마찰계수에 따른 가속도를 봅니다.',
      'Décomposez le poids en composantes parallèle et normale pour analyser le glissement avec frottement.'
    ],
    explanation: [
      'Trên mặt phẳng nghiêng góc α, trọng lực P được phân tích thành thành phần kéo trượt Pₓ = P·sinα và thành phần nén mặt N = P·cosα. Vật chỉ trượt xuống khi Pₓ vượt quá lực ma sát nghỉ cực đại, với gia tốc a = g(sinα - μcosα).',
      'On an incline of angle α, weight splits into downslope Pₓ = P·sinα and normal N = P·cosα. The block accelerates downward when sinα > μcosα with a = g(sinα - μcosα).',
      '在倾角为 α 的斜面上，重力分解为下滑分力 Pₓ = P·sinα 与支持力 N = P·cosα。当 sinα > μcosα 时物体沿斜面加速下滑。',
      '傾斜角 α の斜面上では重力は斜面方向の Pₓ = P·sinα と垂直抗力 N = P·cosα に分解され、sinα > μcosα のとき a = g(sinα - μcosα) で滑り落ちます。',
      '경사각 α인 빗면에서 중력은 빗면 방향 Pₓ = P·sinα와 수직항력 N = P·cosα로 나뉘며 sinα > μcosα일 때 가속도 a = g(sinα - μcosα)로 내려갑니다.',
      'Sur un plan incliné d’angle α, le poids se décompose en Pₓ = P·sinα et N = P·cosα. Le bloc glisse si sinα > μcosα avec a = g(sinα - μcosα).'
    ],
    params: [
      { label: ['Góc nghiêng α', 'Incline angle α', '斜面倾角 α', '傾斜角 α', '경사각 α', 'Angle du plan α'], min: 10, max: 60, step: 1, value: 30, unit: '°', digits: 0 },
      { label: ['Hệ số ma sát μ', 'Friction coefficient μ', '摩擦系数 μ', '摩擦係数 μ', '마찰 계수 μ', 'Coefficient de frottement μ'], min: 0, max: 0.6, step: 0.02, value: 0.15, unit: '1', digits: 2 }
    ],
    metrics: [
      { label: ['Thành phần kéo Pₓ (m=2kg)', 'Downslope force Pₓ', '下滑分力 Pₓ', '斜面方向の分力 Pₓ', '빗면 방향 힘 Pₓ', 'Force motrice Pₓ'], unit: 'N', digits: 2, calc: (p, v) => 2 * 9.81 * Math.sin(v[0] * Math.PI / 180) },
      { label: ['Lực ma sát trượt Fₘₛ', 'Friction force Ff', '滑动摩擦力 Ff', '動摩擦力 Ff', '운동 마찰력 Ff', 'Force de frottement Ff'], unit: 'N', digits: 2, calc: (p, v) => v[1] * 2 * 9.81 * Math.cos(v[0] * Math.PI / 180) },
      { label: ['Gia tốc trượt a', 'Sliding acceleration a', '滑动加速度 a', '滑り加速度 a', '미끄럼 가속도 a', 'Accélération de glissement a'], unit: 'm/s²', digits: 2, calc: (p, v) => Math.max(0, 9.81 * (Math.sin(v[0] * Math.PI / 180) - v[1] * Math.cos(v[0] * Math.PI / 180))) }
    ]
  },
  {
    id: 'circular-centripetal',
    kind: 'circular',
    duration: 10000,
    title: [
      'Chuyển động tròn đều & lực hướng tâm',
      'Circular motion and centripetal force',
      '匀速圆周运动与向心力',
      '等速円運動と向心力',
      '등속 원운동과 구심력',
      'Mouvement circulaire et force centripète'
    ],
    summary: [
      'Quan sát vectơ vận tốc tiếp tuyến và gia tốc hướng tâm luôn hướng vào tâm quỹ đạo.',
      'Observe the tangential velocity vector and inward centripetal acceleration on a circular path.',
      '观察匀速圆周运动中始终沿切线方向的速度矢量与指向圆心的向心加速度。',
      '円軌道上で常に接線方向を向く速度と中心へ向かう向心加速度を観察します。',
      '원궤도에서 접선 방향 속도와 중심을 향하는 구심 가속도 벡터를 관찰합니다.',
      'Observez le vecteur vitesse tangentielle et l’accélération centripète dirigée vers le centre.'
    ],
    explanation: [
      'Dù tốc độ dài v = ωr không đổi, hướng vận tốc liên tục đổi chiều nên vật luôn chịu gia tốc hướng tâm aₕₜ = ω²r = v²/r hướng vào tâm quay. Lực hướng tâm giữ vật không văng ra theo tiếp tuyến.',
      'Although speed v = ωr is constant, velocity direction continuously turns toward the center, requiring centripetal acceleration a_c = ω²r = v²/r.',
      '尽管速率 v = ωr 恒定，速度方向不断改变，因此物体始终受指向圆心的向心加速度 a_c = ω²r = v²/r 作用。',
      '速さ v = ωr が一定でも速度の向きが絶えず変わるため、中心向きの向心加速度 a_c = ω²r = v²/r が働きます。',
      '속력 v = ωr가 일정해도 속도 방향이 계속 바뀌므로 항상 중심을 향하는 구심 가속도 a_c = ω²r = v²/r가 작용합니다.',
      'Bien que la vitesse v = ωr soit constante, sa direction change sans cesse, nécessitant une accélération centripète a_c = ω²r = v²/r.'
    ],
    params: [
      { label: ['Bán kính r', 'Orbit radius r', '轨道半径 r', '軌道半径 r', '궤도 반지름 r', 'Rayon r'], min: 0.5, max: 5, step: 0.1, value: 2, unit: 'm', digits: 1 },
      { label: ['Tốc độ góc ω', 'Angular speed ω', '角速度 ω', '角速度 ω', '각속도 ω', 'Vitesse angulaire ω'], min: 0.5, max: 6, step: 0.1, value: 2.5, unit: 'rad/s', digits: 1 }
    ],
    metrics: [
      { label: ['Tốc độ dài v', 'Linear speed v', '线速度 v', '速さ v', '선속력 v', 'Vitesse linéaire v'], unit: 'm/s', digits: 2, calc: (p, v) => v[0] * v[1] },
      { label: ['Gia tốc hướng tâm aₕₜ', 'Centripetal accel. a_c', '向心加速度 a_c', '向心加速度 a_c', '구심 가속도 a_c', 'Accélération centripète a_c'], unit: 'm/s²', digits: 2, calc: (p, v) => v[1] * v[1] * v[0] },
      { label: ['Chu kỳ quay T', 'Period T', '周期 T', '周期 T', '주기 T', 'Période T'], unit: 's', digits: 2, calc: (p, v) => (2 * Math.PI) / v[1] }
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
      'So sánh va chạm đàn hồi (e = 1) và va chạm mềm (e = 0) với tỷ số khối lượng thay đổi.',
      'Compare elastic (e = 1) and perfectly inelastic (e = 0) collisions across mass ratios.',
      '改变物体质量比与恢复系数，对比完全弹性碰撞（e = 1）与完全非弹性碰撞（e = 0）。',
      '質量比と反発係数を変えて、弾性衝突（e = 1）と完全非弾性衝突（e = 0）を比較します。',
      '질량비와 반발 계수를 바꾸며 탄성 충돌(e = 1)과 완전 비탄성 충돌(e = 0)을 비교합니다.',
      'Comparez chocs élastiques (e = 1) et inélastiques (e = 0) selon le rapport de masse.'
    ],
    explanation: [
      'Trong hệ cô lập, tổng động lượng p = m₁v₁ + m₂v₂ luôn được bảo toàn bất kể va chạm đàn hồi hay mềm. Tuy nhiên, động năng chỉ bảo toàn khi e = 1; khi e = 0, hai xe dính vào nhau và một phần động năng chuyển thành nhiệt.',
      'In an isolated system, total momentum m₁v₁ + m₂v₂ is conserved for every collision. Kinetic energy is conserved only when e = 1; at e = 0 the carts stick together and lose kinetic energy as heat.',
      '在孤立系统中，无论弹性还是非弹性碰撞，总动量 m₁v₁ + m₂v₂ 始终守恒；但动能仅在 e = 1 时守恒，e = 0 时两车粘合，部分动能转化为内能。',
      '孤立系では弾性・非弾性を問わず全運動量 m₁v₁ + m₂v₂ が保存されますが、運動エネルギーが保存されるのは e = 1 のときだけです。',
      '고립계에서는 충돌 종류와 무관하게 총 운동량 m₁v₁ + m₂v₂가 보존되지만, 운동 에너지는 e = 1일 때만 보존됩니다.',
      'Dans un système isolé, la quantité de mouvement totale m₁v₁ + m₂v₂ est toujours conservée ; l’énergie cinétique ne l’est que pour e = 1.'
    ],
    params: [
      { label: ['Khối lượng xe 1 (m₂=2kg)', 'Cart 1 mass m₁ (m₂=2kg)', '1号车质量 m₁', '台車1の質量 m₁', '수레 1 질량 m₁', 'Masse chariot 1 m₁'], min: 1, max: 8, step: 0.2, value: 2, unit: 'kg', digits: 1 },
      { label: ['Hệ số đàn hồi e', 'Restitution e', '恢复系数 e', '反発係数 e', '반발 계수 e', 'Restitution e'], min: 0, max: 1, step: 0.05, value: 1, unit: '1', digits: 2 }
    ],
    metrics: [
      { label: ['Vận tốc xe 1 sau va chạm', 'Cart 1 final velocity', '碰后1号车速度', '衝突後の台車1速度', '충돌 후 수레 1 속도', 'Vitesse finale chariot 1'], unit: 'm/s', digits: 2, calc: (p, v) => ((v[0] - v[1] * 2) / (v[0] + 2)) * 4 },
      { label: ['Vận tốc xe 2 sau va chạm', 'Cart 2 final velocity', '碰后2号车速度', '衝突後の台車2速度', '충돌 후 수레 2 속도', 'Vitesse finale chariot 2'], unit: 'm/s', digits: 2, calc: (p, v) => (((1 + v[1]) * v[0]) / (v[0] + 2)) * 4 },
      { label: ['Động năng còn lại', 'Kinetic energy retained', '保留的动能比例', '残存運動エネルギー', '남은 운동 에너지', 'Énergie cinétique conservée'], unit: '%', digits: 1, calc: (p, v) => { const v1p = ((v[0] - v[1] * 2) / (v[0] + 2)) * 4; const v2p = (((1 + v[1]) * v[0]) / (v[0] + 2)) * 4; return ((v[0] * v1p * v1p + 2 * v2p * v2p) / (v[0] * 16)) * 100; } }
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
      'Đo áp suất p = ρgh theo độ sâu và khối lượng riêng chất lỏng trong ống chữ U.',
      'Measure fluid pressure p = ρgh with depth and density across connected vessels.',
      '测量不同深度和液体密度下的静水压强 p = ρgh 与连通器液面特征。',
      '連通管内で深さと液体密度による静水圧 p = ρgh の変化を観察します。',
      '연통관에서 깊이와 액체 밀도에 따른 유체 압력 p = ρgh 변화를 관찰합니다.',
      'Mesurez la pression p = ρgh selon la profondeur et la masse volumique dans des vases communicants.'
    ],
    explanation: [
      'Áp suất chất lỏng tĩnh chỉ phụ thuộc vào khối lượng riêng ρ và độ sâu h từ mặt thoáng (p = ρgh), không phụ thuộc vào hình dạng hay tiết diện bình chứa. Trong bình thông nhau chứa cùng một chất lỏng đứng yên, các mặt thoáng luôn ở cùng độ cao.',
      'Hydrostatic pressure depends only on fluid density ρ and depth h (p = ρgh), independent of container shape. In connected vessels holding one resting liquid, all open surfaces sit at equal height.',
      '静止液体内部压强只与液体密度 ρ 和深度 h 有关（p = ρgh），与容器形状无关。连通器内同种静止液体各液面总保持相平。',
      '静止液体の圧力は密度 ρ と深さ h のみに依存し（p = ρgh）、容器の形に依りません。同じ液体が入った連通管では液面の高さが一致します。',
      '정지한 유체의 압력은 밀도 ρ와 깊이 h에만 의존하며(p = ρgh) 용기 모양과 무관합니다. 연통관의 같은 액체는 수면 높이가 같습니다.',
      'La pression hydrostatique ne dépend que de la masse volumique ρ et de la profondeur h (p = ρgh), quelle que soit la forme du récipient.'
    ],
    params: [
      { label: ['Độ sâu h', 'Depth h', '深度 h', '深さ h', '깊이 h', 'Profondeur h'], min: 0.2, max: 10, step: 0.2, value: 4, unit: 'm', digits: 1 },
      { label: ['Khối lượng riêng ρ', 'Fluid density ρ', '液体密度 ρ', '液体密度 ρ', '유체 밀도 ρ', 'Masse volumique ρ'], min: 700, max: 1400, step: 20, value: 1000, unit: 'kg/m³', digits: 0 }
    ],
    metrics: [
      { label: ['Áp suất chất lỏng p', 'Gauge pressure p', '液体压强 p', '静水圧 p', '유체 압력 p', 'Pression relative p'], unit: 'kPa', digits: 2, calc: (p, v) => (v[1] * 9.81 * v[0]) / 1000 },
      { label: ['Áp suất toàn phần', 'Absolute pressure', '总压强', '絶対圧', '절대 압력', 'Pression absolue'], unit: 'kPa', digits: 1, calc: (p, v) => 101.3 + (v[1] * 9.81 * v[0]) / 1000 },
      { label: ['Độ cao tương đương nước', 'Water-head equiv.', '等效水柱高度', '水柱換算高さ', '물기둥 환산 높이', 'Équivalent colonne d’eau'], unit: 'm', digits: 2, calc: (p, v) => (v[1] * v[0]) / 1000 }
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
      'Khảo sát lực đàn hồi hồi phục F = -kx và chu kỳ dao động điều hòa theo độ cứng k và khối lượng m.',
      'Observe Hooke restoring force F = -kx and harmonic period versus stiffness k and mass m.',
      '观察胡克恢复力 F = -kx 以及劲度系数 k 和质量 m 对简谐振动周期的影响。',
      'フックの復元力 F = -kx とばね定数 k・質量 m による単振動の周期を調べます。',
      '훅의 복원력 F = -kx와 용수철 상수 k, 질량 m에 따른 단진동 주기를 탐구합니다.',
      'Explorez la force de rappel F = -kx et la période harmonique selon k et m.'
    ],
    explanation: [
      'Trong giới hạn đàn hồi, lực kéo về tỉ lệ thuận và ngược dấu với độ biến dạng (F = -kx), khiến vật dao động điều hòa với tần số góc ω = √(k/m) và chu kỳ T = 2π√(m/k). Lò xo càng cứng thì dao động càng nhanh.',
      'Within the elastic limit, restoring force obeys F = -kx, creating simple harmonic motion with angular frequency ω = √(k/m) and period T = 2π√(m/k).',
      '在弹性限度内，恢复力满足 F = -kx，产生角频率为 ω = √(k/m)、周期为 T = 2π√(m/k) 的简谐振动。',
      '弾性限界内では復元力が F = -kx に従い、角振動数 ω = √(k/m)、周期 T = 2π√(m/k) の単振動が生じます。',
      '탄성 한계 내에서 복원력은 F = -kx를 따르며 각진동수 ω = √(k/m), 주기 T = 2π√(m/k)의 단진동을 합니다.',
      'Dans la limite élastique, la force F = -kx engendre un mouvement harmonique de pulsation ω = √(k/m) et période T = 2π√(m/k).'
    ],
    params: [
      { label: ['Độ cứng lò xo k', 'Spring constant k', '劲度系数 k', 'ばね定数 k', '용수철 상수 k', 'Raideur k'], min: 10, max: 120, step: 5, value: 40, unit: 'N/m', digits: 0 },
      { label: ['Khối lượng vật m', 'Attached mass m', '振子质量 m', 'おもりの質量 m', '추 질량 m', 'Masse m'], min: 0.2, max: 4, step: 0.1, value: 1, unit: 'kg', digits: 1 }
    ],
    metrics: [
      { label: ['Tần số góc ω', 'Angular frequency ω', '角频率 ω', '角振動数 ω', '각진동수 ω', 'Pulsation ω'], unit: 'rad/s', digits: 2, calc: (p, v) => Math.sqrt(v[0] / v[1]) },
      { label: ['Chu kỳ dao động T', 'Period T', '振动周期 T', '周期 T', '진동 주기 T', 'Période T'], unit: 's', digits: 2, calc: (p, v) => 2 * Math.PI * Math.sqrt(v[1] / v[0]) },
      { label: ['Độ dãn cân bằng Δl₀', 'Static extension Δl₀', '平衡伸长量 Δl₀', 'つり合い伸び Δl₀', '평형 늘어난 길이 Δl₀', 'Allongement statique Δl₀'], unit: 'cm', digits: 1, calc: (p, v) => (v[1] * 9.81 / v[0]) * 100 }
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
      'Theo dõi sự chuyển hóa qua lại giữa thế năng và động năng cùng chu kỳ T = 2π√(l/g).',
      'Track potential-kinetic energy exchange and verify T = 2π√(l/g) at small angles.',
      '观察动能与重力势能的相互转化，并验证小角度下的周期公式 T = 2π√(l/g)。',
      '位置エネルギーと運動エネルギーの入れ替わりおよび周期 T = 2π√(l/g) を確認します。',
      '위치 에너지와 운동 에너지의 전환 및 주기 공식 T = 2π√(l/g)를 확인합니다.',
      'Suivez l’échange énergie potentielle-cinétique et vérifiez T = 2π√(l/g).'
    ],
    explanation: [
      'Ở biên độ góc nhỏ, chu kỳ con lắc đơn T = 2π√(l/g) chỉ phụ thuộc vào chiều dài dây treo và gia tốc trọng trường, không phụ thuộc vào khối lượng quả nặng. Khi bỏ qua ma sát, động năng đạt cực đại tại vị trí cân bằng.',
      'For small angles, pendulum period T = 2π√(l/g) depends only on length and gravity, not mass. Without friction, kinetic energy peaks at the lowest point.',
      '在小摆角下，单摆周期 T = 2π√(l/g) 只与摆长和重力加速度有关，与摆球质量无关。无摩擦时，最低点动能最大。',
      '微小角では単振り子の周期 T = 2π√(l/g) は糸の長さと重力加速度のみに依存し、おもりの質量には依りません。',
      '작은 각도에서 단진자의 주기 T = 2π√(l/g)는 실의 길이와 중력가속도에만 의존하며 추의 질량과 무관합니다.',
      'Aux petits angles, la période T = 2π√(l/g) ne dépend que de la longueur et de g, pas de la masse.'
    ],
    params: [
      { label: ['Chiều dài dây l', 'String length l', '摆长 l', '糸の長さ l', '실의 길이 l', 'Longueur l'], min: 0.4, max: 4, step: 0.1, value: 1.5, unit: 'm', digits: 1 },
      { label: ['Biên độ góc α₀', 'Angular amplitude α₀', '摆角振幅 α₀', '振れ角 α₀', '진폭 각 α₀', 'Amplitude angulaire α₀'], min: 4, max: 24, step: 1, value: 12, unit: '°', digits: 0 }
    ],
    metrics: [
      { label: ['Chu kỳ T', 'Period T', '周期 T', '周期 T', '주기 T', 'Période T'], unit: 's', digits: 2, calc: (p, v) => 2 * Math.PI * Math.sqrt(v[0] / 9.81) },
      { label: ['Tần số f', 'Frequency f', '频率 f', '振動数 f', '진동수 f', 'Fréquence f'], unit: 'Hz', digits: 2, calc: (p, v) => 1 / (2 * Math.PI * Math.sqrt(v[0] / 9.81)) },
      { label: ['Tốc độ cực đại vₘₐₓ', 'Peak speed v_max', '最大速率 v_max', '最大速さ v_max', '최대 속력 v_max', 'Vitesse maximale v_max'], unit: 'm/s', digits: 2, calc: (p, v) => Math.sqrt(2 * 9.81 * v[0] * (1 - Math.cos(v[1] * Math.PI / 180))) }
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
      'Quan sát các dãy cực đại và cực tiểu giao thoa tạo bởi hai nguồn sóng đồng pha.',
      'Visualize constructive and destructive interference hyperbolas from two coherent sources.',
      '观察两个同相相干波源产生的加强与减弱干涉条纹。',
      '同位相の2つの波源がつくる強め合いと弱め合いの干渉模様を観察します。',
      '동위상 두 파원이 만드는 보강·상쇄 간섭 무늬를 3D 수면파로 관찰합니다.',
      'Visualisez les franges d’interférence constructives et destructives de deux sources cohérentes.'
    ],
    explanation: [
      'Khi hai sóng kết hợp gặp nhau, tại các điểm có hiệu đường đi d₂ - d₁ = kλ hai sóng tăng cường lẫn nhau tạo cực đại; tại d₂ - d₁ = (k + 0,5)λ chúng triệt tiêu nhau tạo cực tiểu đứng yên.',
      'Where two coherent waves meet, path differences Δd = kλ reinforce into maxima, while Δd = (k + 0.5)λ cancel into nodal lines.',
      '两列相干波叠加时，波程差为 kλ 处振动加强形成波腹，波程差为 (k + 0.5)λ 处振动减弱形成波节线。',
      '2つのコヒーレント波が重なるとき、経路差が kλ の位置で強め合い、(k + 0.5)λ の位置で弱め合います。',
      '결맞은 두 파동이 겹칠 때 경로차가 kλ인 곳은 보강 간섭, (k + 0.5)λ인 곳은 상쇄 간섭이 일어납니다.',
      'Là où deux ondes cohérentes se croisent, Δd = kλ donne des maxima et Δd = (k + 0,5)λ des nœuds.'
    ],
    params: [
      { label: ['Tần số nguồn f', 'Source frequency f', '波源频率 f', '波源周波数 f', '파원 진동수 f', 'Fréquence f'], min: 1, max: 8, step: 0.2, value: 3, unit: 'Hz', digits: 1 },
      { label: ['Khoảng cách hai nguồn d', 'Source spacing d', '波源间距 d', '波源間隔 d', '파원 간격 d', 'Écartement d'], min: 20, max: 80, step: 2, value: 40, unit: 'cm', digits: 0 }
    ],
    metrics: [
      { label: ['Bước sóng λ (v=60 cm/s)', 'Wavelength λ', '波长 λ', '波長 λ', '파장 λ', 'Longueur d’onde λ'], unit: 'cm', digits: 1, calc: (p, v) => 60 / v[0] },
      { label: ['Số dãy cực đại', 'Maximal fringes', '极大条纹数', '強め合いの線数', '보강 간섭선 수', 'Franges constructives'], unit: '1', digits: 0, calc: (p, v) => 2 * Math.floor((v[1] - 0.001) / (60 / v[0])) + 1 },
      { label: ['Tần số góc ω', 'Angular freq. ω', '角频率 ω', '角振動数 ω', '각진동수 ω', 'Pulsation ω'], unit: 'rad/s', digits: 1, calc: (p, v) => 2 * Math.PI * v[0] }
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
      'Quan sát mặt sóng bị nén phía trước và giãn phía sau khi nguồn âm chuyển động.',
      'See wavefronts compress ahead of and stretch behind a moving sound source.',
      '观察声源移动时前方波面被压缩、后方波面被拉长引起的频率变化。',
      '音源が移動すると前方の波面が詰まり後方が伸びて振動数が変わる様子を観察します。',
      '음원이 이동할 때 앞쪽 파면은 좁아지고 뒤쪽은 넓어지며 진동수가 변하는 모습을 봅니다.',
      'Observez la compression des fronts d’onde à l’avant et leur étirement à l’arrière d’une source mobile.'
    ],
    explanation: [
      'Sóng âm là sóng dọc truyền qua không khí với tốc độ khoảng 340 m/s. Khi nguồn phát chuyển động với tốc độ vₛ về phía người nghe, bước sóng phía trước ngắn lại khiến tần số nghe được f\' = f₀·v/(v - vₛ) cao hơn tần số phát.',
      'Sound travels as longitudinal pressure waves near 340 m/s in air. When a source approaches at speed vₛ, wavefronts bunch up and the observed frequency rises to f\' = f₀·v/(v - vₛ).',
      '声波在空气中以约 340 m/s 传播。当声源以速度 vₛ 靠近观察者时，前方波长变短，接收频率升高为 f\' = f₀·v/(v - vₛ)。',
      '音波は空気中を約 340 m/s で伝わる縦波です。音源が速さ vₛ で近づくと前方の波長が縮み、観測される振動数が f\' = f₀·v/(v - vₛ) に上がります。',
      '음파는 공기 중에서 약 340 m/s로 전파되는 종파입니다. 음원이 vₛ로 다가오면 앞쪽 파장이 짧아져 관측 진동수가 f\' = f₀·v/(v - vₛ)로 높아집니다.',
      'Le son est une onde longitudinale (~340 m/s). Quand la source s’approche à vₛ, les fronts se resserrent et la fréquence perçue monte à f\' = f₀·v/(v - vₛ).'
    ],
    params: [
      { label: ['Tần số phát f₀', 'Emitted freq. f₀', '发射频率 f₀', '発生振動数 f₀', '발생 진동수 f₀', 'Fréquence émise f₀'], min: 200, max: 1000, step: 20, value: 440, unit: 'Hz', digits: 0 },
      { label: ['Tốc độ nguồn vₛ', 'Source speed vₛ', '声源速度 vₛ', '音源の速さ vₛ', '음원 속력 vₛ', 'Vitesse source vₛ'], min: 0, max: 150, step: 5, value: 60, unit: 'm/s', digits: 0 }
    ],
    metrics: [
      { label: ['Tần số phía trước f\'', 'Ahead frequency f\'', '前方接收频率 f\'', '前方の振動数 f\'', '앞쪽 관측 진동수 f\'', 'Fréquence à l’avant f\''], unit: 'Hz', digits: 1, calc: (p, v) => v[0] * 340 / (340 - v[1]) },
      { label: ['Tần số phía sau f"', 'Behind frequency f"', '后方接收频率 f"', '後方の振動数 f"', '뒤쪽 관측 진동수 f"', 'Fréquence à l’arrière f"'], unit: 'Hz', digits: 1, calc: (p, v) => v[0] * 340 / (340 + v[1]) },
      { label: ['Bước sóng tĩnh λ₀', 'Rest wavelength λ₀', '静止波长 λ₀', '静止波長 λ₀', '정지 파장 λ₀', 'Longueur d’onde λ₀'], unit: 'm', digits: 2, calc: (p, v) => 340 / v[0] }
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
      'Liên hệ nhiệt độ và thể tích bình chứa với chuyển động nhiệt hỗn loạn và áp suất khí.',
      'Connect temperature and container volume to molecular speeds and gas pressure.',
      '将温度、容器体积与分子热运动速率及气体压强 pV = nRT 联系起来。',
      '温度と体積から気体分子の熱運動の速さと圧力 pV = nRT の関係を観察します。',
      '온도와 부피 변화가 기체 분자의 열운동 속력과 압력 pV = nRT에 미치는 영향을 봅니다.',
      'Reliez température et volume à l’agitation moléculaire et à la pression du gaz.'
    ],
    explanation: [
      'Theo thuyết động học phân tử, áp suất khí sinh ra do vô số phân tử va chạm đàn hồi lên thành bình. Tăng nhiệt độ T làm tăng động năng trung bình của phân tử (pV = nRT), còn thu nhỏ thể tích V làm tăng tần suất va chạm.',
      'Gas pressure arises from countless elastic molecular collisions with container walls. Raising temperature T boosts mean kinetic energy while shrinking volume V increases collision rate (pV = nRT).',
      '气体压强源自大量分子对器壁的弹性碰撞。升高温度 T 提高分子平均动能，减小体积 V 增加碰撞频率（pV = nRT）。',
      '気体の圧力は分子が容器壁に弾性衝突することで生じます。温度上昇で平均運動エネルギーが増し、体積減少で衝突頻度が増えます。',
      '기체 압력은 분자들이 용기 벽과 탄성 충돌해 발생합니다. 온도가 오르면 평균 운동 에너지가 커지고 부피가 줄면 충돌 빈도가 증가합니다.',
      'La pression provient des chocs élastiques des molécules sur les parois : T augmente leur énergie cinétique et réduire V accroît les collisions.'
    ],
    params: [
      { label: ['Nhiệt độ khí T', 'Gas temperature T', '气体温度 T', '気体温度 T', '기체 온도 T', 'Température T'], min: 200, max: 600, step: 10, value: 300, unit: 'K', digits: 0 },
      { label: ['Thể tích bình V (n=0,5 mol)', 'Volume V (n=0.5 mol)', '体积 V', '体積 V', '부피 V', 'Volume V'], min: 5, max: 25, step: 1, value: 12, unit: 'L', digits: 0 }
    ],
    metrics: [
      { label: ['Áp suất khí p', 'Gas pressure p', '气体压强 p', '気体圧力 p', '기체 압력 p', 'Pression p'], unit: 'kPa', digits: 1, calc: (p, v) => (0.5 * 8.314 * v[0]) / v[1] },
      { label: ['Động năng TB (×10⁻²¹ J)', 'Mean KE (×10⁻²¹ J)', '平均动能 (×10⁻²¹ J)', '平均運動エネルギー', '평균 운동 에너지', 'Énergie cinétique moy.'], unit: 'zJ', digits: 2, calc: (p, v) => 1.5 * 1.3806 * 0.01 * v[0] },
      { label: ['Tốc độ v_rms (N₂)', 'RMS speed (N₂)', '方均根速率', '二乗平均平方根速度', '제곱평균제곱근 속력', 'Vitesse quadratique'], unit: 'm/s', digits: 0, calc: (p, v) => Math.sqrt((3 * 8.314 * v[0]) / 0.028) }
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
      'Kiểm chứng định luật Snell n₁sin(i) = n₂sin(r) và ngưỡng góc giới hạn phản xạ toàn phần.',
      'Verify Snell’s law n₁sin(i) = n₂sin(r) and cross the critical angle for total reflection.',
      '验证斯涅尔折射定律 n₁sin(i) = n₂sin(r)，观察入射角超过临界角时的全反射现象。',
      'スネルの法則 n₁sin(i) = n₂sin(r) と臨界角を超えたときの全反射を観察します。',
      '스넬의 법칙 n₁sin(i) = n₂sin(r)과 임계각을 넘었을 때의 전반사 현상을 확인합니다.',
      'Vérifiez la loi de Snell-Descartes et observez la réflexion totale au-delà de l’angle critique.'
    ],
    explanation: [
      'Khi tia sáng truyền từ môi trường chiết suất lớn (n₁) sang không khí (n₂ = 1), tia khúc xạ lệch xa pháp tuyến hơn tia tới. Khi góc tới vượt quá góc giới hạn sin(i_gh) = 1/n₁, toàn bộ ánh sáng bị phản xạ trở lại.',
      'When light travels from a denser medium (n₁) into air (n₂ = 1), it bends away from the normal. Beyond the critical angle sin(i_c) = 1/n₁, 100% of the ray undergoes total internal reflection.',
      '当光从高折射率介质（n₁）射向空气（n₂ = 1）时，折射角大于入射角。当入射角大于临界角 sin(i_c) = 1/n₁ 时发生全反射。',
      '屈折率の大きい媒質 n₁ から空気 n₂ = 1 へ進むと屈折角が大きくなり、臨界角 sin(i_c) = 1/n₁ を超えると全反射します。',
      '굴절률이 큰 매질 n₁에서 공기 n₂ = 1로 빛이 진행할 때 임계각 sin(i_c) = 1/n₁보다 큰 각도에서는 전반사가 일어납니다.',
      'En passant d’un milieu d’indice n₁ vers l’air (n₂ = 1), le rayon s’écarte de la normale jusqu’à la réflexion totale pour sin(i_c) = 1/n₁.'
    ],
    params: [
      { label: ['Góc tới i', 'Incident angle i', '入射角 i', '入射角 i', '입사각 i', 'Angle d’incidence i'], min: 5, max: 80, step: 1, value: 35, unit: '°', digits: 0 },
      { label: ['Chiết suất n₁ (sang không khí)', 'Medium index n₁', '介质折射率 n₁', '媒質屈折率 n₁', '매질 굴절률 n₁', 'Indice n₁'], min: 1.05, max: 2.0, step: 0.05, value: 1.5, unit: '1', digits: 2 }
    ],
    metrics: [
      { label: ['Góc giới hạn i_gh', 'Critical angle i_c', '临界角 i_c', '臨界角 i_c', '임계각 i_c', 'Angle critique i_c'], unit: '°', digits: 1, calc: (p, v) => Math.asin(1 / v[1]) * 180 / Math.PI },
      { label: ['Góc khúc xạ / phản xạ', 'Refracted / reflected angle', '折射或反射角', '屈折角／反射角', '굴절 또는 반사각', 'Angle réfracté / réfléchi'], unit: '°', digits: 1, calc: (p, v) => { const s = v[1] * Math.sin(v[0] * Math.PI / 180); return s >= 1 ? v[0] : Math.asin(s) * 180 / Math.PI; } },
      { label: ['Tỷ lệ phản xạ', 'Reflectance', '反射率', '反射率', '반사율', 'Réflectance'], unit: '%', digits: 0, calc: (p, v) => { const rad = v[0] * Math.PI / 180; return v[1] * Math.sin(rad) >= 1 ? 100 : 6 + 94 * Math.pow(1 - Math.cos(rad), 4); } }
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
      'Khảo sát lực tương tác tĩnh điện tỉ lệ nghịch bình phương khoảng cách và phổ đường sức lưỡng cực.',
      'Inspect inverse-square electrostatic force and 3D dipole electric field lines.',
      '研究静电力与距离平方成反比的规律以及正负电荷间的三维电场线分布。',
      '距離の2乗に反比例する静電気力と双極子まわりの3D電気力線を観察します。',
      '거리 제곱에 반비례하는 정전기력과 쌍극자 주위의 3D 전기력선을 확인합니다.',
      'Observez la force électrostatique en 1/r² et les lignes de champ d’un dipôle.'
    ],
    explanation: [
      'Lực tương tác giữa hai điện tích điểm tỉ lệ thuận với tích độ lớn hai điện tích và tỉ lệ nghịch với bình phương khoảng cách: F = k|q₁q₂|/r². Đường sức điện xuất phát từ điện tích dương và kết thúc ở điện tích âm.',
      'Electrostatic force between two point charges scales with |q₁q₂|/r². Electric field lines emerge from positive charge and terminate on negative charge.',
      '两点电荷间的静电力满足 F = k|q₁q₂|/r²。电场线从正电荷出发，终止于负电荷。',
      '2つの点電荷間の静電気力は F = k|q₁q₂|/r² に従い、電気力線は正電荷から出て負電荷に入ります。',
      '두 점전하 사이의 정전기력은 F = k|q₁q₂|/r²를 따르며 전기력선은 양전하에서 나와 음전하로 들어갑니다.',
      'La force entre deux charges ponctuelles suit F = k|q₁q₂|/r² ; les lignes partent du positif vers le négatif.'
    ],
    params: [
      { label: ['Điện tích q₁ (q₂ = -2 μC)', 'Charge q₁ (q₂ = -2 μC)', '电荷 q₁', '電荷 q₁', '전하량 q₁', 'Charge q₁'], min: 1, max: 10, step: 0.5, value: 4, unit: 'μC', digits: 1 },
      { label: ['Khoảng cách r', 'Separation r', '间距 r', '距離 r', '거리 r', 'Distance r'], min: 5, max: 40, step: 1, value: 15, unit: 'cm', digits: 0 }
    ],
    metrics: [
      { label: ['Lực tĩnh điện F', 'Electrostatic force F', '静电力 F', '静電気力 F', '정전기력 F', 'Force électrostatique F'], unit: 'N', digits: 2, calc: (p, v) => (8.988e9 * v[0] * 1e-6 * 2e-6) / Math.pow(v[1] * 0.01, 2) },
      { label: ['Cường độ điện trường E₁', 'Field strength E₁', '电场强度 E₁', '電場 E₁', '전기장 세기 E₁', 'Champ électrique E₁'], unit: 'kV/m', digits: 0, calc: (p, v) => (8.988e9 * v[0] * 1e-6) / Math.pow(v[1] * 0.01, 2) / 1000 },
      { label: ['Độ lớn thế năng |W|', 'Interaction energy |U|', '电势能大小 |U|', '静電エネルギー |U|', '전기 위치 에너지 |U|', 'Énergie potentielle |U|'], unit: 'J', digits: 3, calc: (p, v) => (8.988e9 * v[0] * 1e-6 * 2e-6) / (v[1] * 0.01) }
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
      'Quan sát từ thông biến thiên qua cuộn dây sinh ra suất điện động xoay chiều thắp sáng bóng đèn.',
      'Watch changing magnetic flux induce alternating EMF that lights a lamp in an AC coil.',
      '观察磁通量变化在线圈中产生交变感应电动势并点亮负载灯泡的过程。',
      'コイルを通る磁束の時間変化が誘導起電力を生み、電球を点灯させる様子を観察します。',
      '코일을 지나는 자기선속 변화가 교류 유도 기전력을 만들어 전구를 켜는 과정을 봅니다.',
      'Observez comment un flux magnétique variable induit une f.é.m. alternative alimentant une lampe.'
    ],
    explanation: [
      'Theo định luật Faraday, độ lớn suất điện động cảm ứng tỉ lệ với tốc độ biến thiên từ thông qua mạch kín: e = -N·dΦ/dt. Khi nam châm quay đều trước cuộn dây N vòng, trong mạch xuất hiện dòng điện xoay chiều có biên độ tăng theo N và ω.',
      'Faraday’s law states induced EMF equals -N·dΦ/dt. Rotating a magnet near an N-turn coil generates alternating current whose amplitude grows with both N and ω.',
      '法拉第定律指出感应电动势与磁通量变化率成正比：e = -N·dΦ/dt。磁体匀速旋转使 N 匝线圈产生随 N 和 ω 增大的交变电流。',
      'ファラデーの法則 e = -N·dΦ/dt により、磁石の回転が N 巻きコイルに N と ω に比例した交流電流を誘導します。',
      '패러데이 법칙 e = -N·dΦ/dt에 따라 자석의 회전 속력 ω와 감은 수 N이 클수록 더 큰 교류 유도 전류가 흐릅니다.',
      'La loi de Faraday e = -N·dΦ/dt montre que la rotation de l’aimant génère un courant alternatif croissant avec N et ω.'
    ],
    params: [
      { label: ['Tốc độ quay ω', 'Rotation speed ω', '角速度 ω', '回転角速度 ω', '회전 각속도 ω', 'Vitesse angulaire ω'], min: 2, max: 20, step: 0.5, value: 8, unit: 'rad/s', digits: 1 },
      { label: ['Số vòng dây N', 'Coil turns N', '线圈匝数 N', 'コイル巻数 N', '코일 감은 수 N', 'Nombre de spires N'], min: 50, max: 400, step: 10, value: 200, unit: '1', digits: 0 }
    ],
    metrics: [
      { label: ['Suất điện động E₀', 'Peak EMF E₀', '峰值电动势 E₀', '最大起電力 E₀', '최대 기전력 E₀', 'F.é.m. crête E₀'], unit: 'V', digits: 2, calc: (p, v) => v[1] * 0.25 * 0.01 * v[0] },
      { label: ['Cường độ hiệu dụng I', 'RMS current I', '有效电流 I', '実効電流 I', '실효 전류 I', 'Courant efficace I'], unit: 'A', digits: 2, calc: (p, v) => (v[1] * 0.25 * 0.01 * v[0]) / (Math.SQRT2 * 12) },
      { label: ['Công suất đèn (R=12Ω)', 'Lamp power P', '灯泡功率 P', '電球消費電力 P', '전구 소비 전력 P', 'Puissance lampe P'], unit: 'W', digits: 2, calc: (p, v) => { const e0 = v[1] * 0.25 * 0.01 * v[0]; const i = e0 / (Math.SQRT2 * 12); return i * i * 12; } }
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
      'Chiếu chùm photon bước sóng λ vào tấm kim loại và kiểm tra điều kiện bứt electron.',
      'Illuminate a metal cathode with wavelength λ and test the emission threshold.',
      '用波长为 λ 的光子照射金属阴极，验证逸出电子的阈值条件 hf ≥ A。',
      '波長 λ の光子を金属板に当て、電子が飛び出すしきい値条件 hf ≥ A を確かめます。',
      '파장 λ의 광자를 금속판에 비추어 광전자가 방출되는 문턱 조건 hf ≥ A를 검증합니다.',
      'Éclairez une cathode métallique à la longueur d’onde λ et testez le seuil d’émission.'
    ],
    explanation: [
      'Mỗi photon mang năng lượng ε = hc/λ. Hiện tượng quang điện ngoài chỉ xảy ra khi ε ≥ A (tức bước sóng λ ≤ λ₀ = hc/A), giải phóng quang electron với động năng cực đại K_max = ε - A theo phương trình Einstein.',
      'Each photon carries energy ε = hc/λ. Photoelectrons escape only if ε ≥ work function A (λ ≤ λ₀), with maximum kinetic energy K_max = ε - A.',
      '每个光子能量为 ε = hc/λ。只有当 ε ≥ 逸出功 A（λ ≤ λ₀）时才能打出光电子，其最大初动能为 K_max = ε - A。',
      '光子のエネルギーは ε = hc/λ です。仕事関数 A に対し ε ≥ A（λ ≤ λ₀）のときのみ光電子が放出され、最大運動エネルギーは ε - A になります。',
      '광자 에너지는 ε = hc/λ이며 일함수 A 이상(ε ≥ A, λ ≤ λ₀)일 때만 광전자가 최대 운동 에너지 ε - A로 방출됩니다.',
      'Chaque photon porte ε = hc/λ. L’émission exige ε ≥ A (λ ≤ λ₀), donnant l’énergie cinétique maximale K_max = ε - A.'
    ],
    params: [
      { label: ['Bước sóng λ', 'Wavelength λ', '光波长 λ', '波長 λ', '파장 λ', 'Longueur d’onde λ'], min: 180, max: 700, step: 10, value: 300, unit: 'nm', digits: 0 },
      { label: ['Công thoát kim loại A', 'Work function A', '金属逸出功 A', '仕事関数 A', '금속 일함수 A', 'Travail d’extraction A'], min: 1.8, max: 5.0, step: 0.1, value: 2.3, unit: 'eV', digits: 1 }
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
          'What condition must incident light satisfy to trigger the photoelectric effect?'
        ],
        options: [
          ['Bước sóng λ ≤ λ₀ (tức năng lượng photon ε ≥ công thoát A)', 'Wavelength λ ≤ λ₀ (photon energy ε ≥ work function A)'],
          ['Cường độ chùm sáng thật lớn dù λ rất dài', 'High beam intensity regardless of long wavelength'],
          ['Bước sóng λ phải lớn hơn nhiều lần λ₀', 'Wavelength much longer than λ₀']
        ],
        answer: 0,
        explanation: [
          'Chỉ cần một photon có năng lượng ε = hc/λ ≥ A mới đủ bứt electron khỏi kim loại; nếu λ > λ₀ thì tăng cường độ sáng cũng không có electron thoát ra.',
          'A single photon needs ε = hc/λ ≥ A to eject an electron; if λ > λ₀, higher intensity alone will not emit electrons.'
        ]
      }
    ]
  }
];

const PHYSICS_DETAILS = {
  'free-fall-gravity': [
    'Trong chân không, mọi vật rơi tại cùng một nơi đều có gia tốc trọng trường g ≈ 9,81 m/s² không phụ thuộc khối lượng. Khi chạm đất với hệ số đàn hồi e, vận tốc bật lên giảm còn e·v nên cơ năng sau mỗi lần nảy giảm theo tỉ lệ e².',
    'In vacuum, all falling objects share the same gravitational acceleration g ≈ 9.81 m/s² regardless of mass. Rebounding with restitution e reduces speed to e·v and bounce height by e².',
    '在真空中，所有物体以相同的重力加速度 g ≈ 9.81 m/s² 下落，与质量无关。触地反弹后速度变为 e·v，高度按 e² 衰减。',
    '真空中では質量に関わらず同じ重力加速度 g ≈ 9.81 m/s² で落下します。反発係数 e で跳ね返ると高さは e² 倍になります。',
    '진공에서는 질량과 무관하게 모든 물체가 g ≈ 9.81 m/s²로 낙하하며 반발 계수 e에 의해 튕긴 높이는 e²배로 줄어듭니다.',
    'Dans le vide, tous les corps tombent avec g ≈ 9,81 m/s². Chaque rebond de restitution e réduit la hauteur d’un facteur e².'
  ],
  'projectile-motion': [
    'Chuyển động ném xiên tách thành chuyển động thẳng đều theo trục x (x = v₀cosα·t) và chuyển động dưới trọng lực theo trục y (y = v₀sinα·t - ½gt²). Hai góc phụ nhau (ví dụ 30° và 60°) cho cùng tầm xa khi bỏ qua lực cản.',
    'Projectile motion decomposes into uniform horizontal x(t) = v₀cosα·t and vertical y(t) = v₀sinα·t - ½gt². Complementary angles such as 30° and 60° share the same range without drag.',
    '斜抛运动可分解为水平匀速 x = v₀cosα·t 与竖直匀变速 y = v₀sinα·t - ½gt²。忽略阻力时，互余的发射角具有相同射程。',
    '斜方投射は水平の等速運動と鉛直の重力運動に分解でき、抵抗がなければ30°と60°のように和が90°の角度で射程が等しくなります。',
    '포물선 운동은 수평 등속 운동과 수직 중력 운동으로 나뉘며, 공기 저항이 없으면 30°와 60°처럼 합이 90°인 각도의 사거리가 같습니다.',
    'La trajectoire se décompose en x(t) = v₀cosα·t et y(t) = v₀sinα·t - ½gt² ; sans traînée, des angles complémentaires donnent la même portée.'
  ],
  'inclined-plane-forces': [
    'Mặt phẳng nghiêng giúp giảm lực kéo cần thiết để nâng vật so với kéo thẳng đứng nhưng phải đi quãng đường dài hơn. Nếu có ma sát trượt Fₘₛ = μN, một phần công bị chuyển hóa thành nhiệt.',
    'An inclined plane lowers the force needed to raise a load compared with vertical lifting over a longer distance. Kinetic friction Ff = μN converts part of the work into heat.',
    '斜面可减小提升重物所需的力但增加移动距离。存在滑动摩擦 Ff = μN 时，部分机械功转化为内能。',
    '斜面は垂直に持ち上げるより小さな力で荷物を上げられますが移動距離が長くなります。動摩擦 Ff = μN があると一部が熱になります。',
    '빗면은 물체를 들어 올리는 데 필요한 힘을 줄여주지만 이동 거리가 늘어납니다. 마찰력 Ff = μN이 있으면 일부 에너지가 열로 전환됩니다.',
    'Le plan incliné réduit l’effort au prix d’une distance plus longue ; le frottement Ff = μN dissipe une part d’énergie en chaleur.'
  ],
  'circular-centripetal': [
    'Lực hướng tâm không phải một loại lực riêng mà là hợp lực hướng vào tâm giữ vật chuyển động theo quỹ đạo tròn: Fₕₜ = mω²r = mv²/r. Nếu lực hướng tâm đột ngột mất đi, vật sẽ bay thẳng theo phương tiếp tuyến.',
    'Centripetal force is the net inward force keeping an object on a circle: Fc = mω²r = mv²/r. If it suddenly vanishes, the object flies off along the tangent.',
    '向心力是使物体维持圆周运动的指向圆心的合力 Fc = mω²r = mv²/r。若向心力突然消失，物体将沿切线方向飞出。',
    '向心力は円運動を保つために中心へ働く合力 Fc = mω²r = mv²/r であり、これが消えると物体は接線方向へ飛び出します。',
    '구심력은 원운동을 유지시키는 중심 방향 알짜힘 Fc = mω²r = mv²/r이며, 사라지면 물체는 접선 방향으로 날아갑니다.',
    'La force centripète Fc = mω²r = mv²/r maintient la trajectoire circulaire ; si elle disparaît, le corps part selon la tangente.'
  ],
  'momentum-collisions': [
    'Khi va chạm, hai xe tác dụng lực trực đối bằng nhau về độ lớn trong cùng khoảng thời gian nên tổng xung lực nội bằng không và động lượng bảo toàn. Hệ số đàn hồi e quyết định mức độ biến dạng vĩnh viễn hay bật nảy trở lại.',
    'During impact, internal forces are equal and opposite over the same duration, keeping total momentum conserved. Restitution e governs whether kinetic energy is preserved or lost to deformation.',
    '碰撞过程中内力等大反向且作用时间相同，总动量守恒。恢复系数 e 决定了动能是否因形变而耗散。',
    '衝突中の内力は等大逆向きで同じ時間働くため全運動量が保存されます。反発係数 e によって運動エネルギーの保存度合いが決まります。',
    '충돌 시 작용·반작용 내력이 같은 시간 동안 작용해 총 운동량이 보존되며, 반발 계수 e가 에너지 손실을 결정합니다.',
    'Pendant le choc, les forces internes s’annulent par paires et conservent la quantité de mouvement ; e mesure la conservation d’énergie cinétique.'
  ],
  'hydrostatic-pressure': [
    'Chất lỏng truyền áp suất theo mọi phương và tăng tuyến tính theo độ sâu h: p = p₀ + ρgh. Nguyên lý bình thông nhau là cơ sở cho ống dẫn nước, khóa mực thủy lực và máy nén thủy lực Pascal.',
    'Fluids exert pressure equally in all directions, rising linearly with depth as p = p₀ + ρgh. Connected vessels underpin water towers and Pascal hydraulic systems.',
    '液体向各个方向传递压强，且随深度线性增加 p = p₀ + ρgh。连通器原理广泛应用于供水系统与液压装置。',
    '液体はあらゆる方向に圧力を伝え、深さに比例して p = p₀ + ρgh と増加します。連通管は給水や油圧装置の基礎です。',
    '유체는 모든 방향으로 압력을 전달하며 깊이에 비례해 p = p₀ + ρgh로 커집니다. 연통관 원리는 수로와 유압 장치에 쓰입니다.',
    'La pression d’un fluide croît linéairement avec la profondeur (p = p₀ + ρgh) et équilibre les niveaux dans des vases communicants.'
  ],
  'harmonic-spring': [
    'Dao động điều hòa của con lắc lò xo có đồ thị li độ theo thời gian là hàm sin/cosin. Cơ năng toàn phần W = ½kA² tỉ lệ với bình phương biên độ và bảo toàn khi không có ma sát.',
    'A spring-mass oscillator traces sinusoidal displacement over time. Total mechanical energy W = ½kA² scales with amplitude squared and stays constant without damping.',
    '弹簧振子的位移随时间呈正弦变化，无阻尼时总机械能 W = ½kA² 保持守恒。',
    'ばね振り子の変位は正弦波を描き、減衰がなければ全エネルギー W = ½kA² が一定に保たれます。',
    '용수철 진자의 변위는 사인 곡선을 그리며 마찰이 없으면 역학적 에너지 W = ½kA²가 보존됩니다.',
    'L’oscillateur masse-ressort décrit une sinusoïde d’énergie totale constante W = ½kA² sans amortissement.'
  ],
  'simple-pendulum': [
    'Galileo phát hiện tính đẳng thời của con lắc đơn ở góc lệch nhỏ, đặt nền móng cho đồng hồ quả lắc và phép đo gia tốc trọng trường g tại địa phương.',
    'At small angles a pendulum’s period is independent of amplitude (isochronism), forming the basis of pendulum clocks and local gravity measurements.',
    '小角度单摆具有等时性，周期与振幅和质量无关，这一特性奠定了摆钟与当地重力加速度测量的基础。',
    '微小振れ角での単振り子の等時性は振り子時計や重力加速度測定の基礎となりました。',
    '작은 각도에서 단진자의 등시성은 진자 시계와 지역 중력가속도 측정의 원리가 되었습니다.',
    'L’isochronisme des petites oscillations d’un pendule a permis les horloges mécaniques et la mesure locale de g.'
  ],
  'wave-interference': [
    'Hiện tượng giao thoa khẳng định bản chất sóng: hai sóng cùng tần số và độ lệch pha không đổi gặp nhau tạo nên các vân cực đại và cực tiểu ổn định trong không gian.',
    'Interference is a hallmark of waves: coherent sources with constant phase difference form stationary constructive crests and destructive nodal hyperbolas.',
    '干涉是波特有的现象：频率相同、相位差恒定的两列相干波叠加会在空间形成稳定的加强区和减弱区。',
    '干渉は波に特有の現象で、振動数と位相差が一定の2波源が空間に安定した強め合い・弱め合いの模様をつくります。',
    '간섭은 파동의 고유한 성질로, 두 결맞은 파동이 만나 공간에 일정한 보강 및 상쇄 무늬를 만듭니다.',
    'L’interférence révèle la nature ondulatoire en créant des lignes stables de maxima et de nœuds.'
  ],
  'sound-doppler-waves': [
    'Hiệu ứng Doppler xuất hiện khi nguồn sóng và người quan sát chuyển động tương đối với nhau, giải thích vì sao tiếng còi xe cứu thương cao hơn khi lao tới và trầm xuống khi đi xa dần.',
    'The Doppler effect occurs during relative motion between source and observer, explaining why an approaching siren sounds higher pitched than a receding one.',
    '波源与观察者发生相对运动时会产生多普勒效应，解释了救护车鸣笛靠近时音调变高、远离时变低的现象。',
    '音源と観測者の相対運動によってドップラー効果が生じ、近づくサイレンが高く、遠ざかると低く聞こえます。',
    '음원과 관측자 사이의 상대 운동으로 도플러 효과가 나타나 사이렌 소리가 다가올 때 높고 멀어질 때 낮게 들립니다.',
    'L’effet Doppler explique pourquoi une sirène paraît plus aiguë à l’approche et plus grave en s’éloignant.'
  ],
  'ideal-gas-heat': [
    'Nhiệt độ tuyệt đối (Kelvin) là thước đo trực tiếp động năng tịnh tiến trung bình của phân tử khí. Các định luật Boyle, Charles và Gay-Lussac gộp chung thành phương trình trạng thái pV = nRT.',
    'Absolute Kelvin temperature directly measures average molecular translational kinetic energy, unifying Boyle’s, Charles’s, and Gay-Lussac’s laws into pV = nRT.',
    '热力学温度（开尔文）直接反映气体分子的平均平动动能，并将玻意耳、查理和盖-吕萨克定律统一为状态方程 pV = nRT。',
    '絶対温度（ケルビン）は気体分子の平均並進運動エネルギーを直接表し、状態方程式 pV = nRT へと統合されます。',
    '절대 온도(켈빈)는 기체 분자의 평균 병진 운동 에너지를 직접 나타내며 상태 방정식 pV = nRT로 통합됩니다.',
    'La température absolue mesure directement l’énergie cinétique moyenne des molécules, résumée par pV = nRT.'
  ],
  'optics-refraction': [
    'Sự đổi hướng tia sáng qua mặt phân cách do tốc độ ánh sáng trong hai môi trường khác nhau (v = c/n). Phản xạ toàn phần là nguyên lý truyền tín hiệu tốc độ cao trong sợi cáp quang.',
    'Refraction bends light because wave speed changes across media (v = c/n). Total internal reflection traps light inside optical fibers for high-speed data transmission.',
    '光在不同介质中传播速度不同（v = c/n）引起折射；当入射角超过临界角时发生全反射，这是光纤通信的核心原理。',
    '媒質による光速の違い（v = c/n）が屈折を生み、全反射は光ファイバー通信の基本原理として利用されています。',
    '매질에 따른 빛의 속력 차이(v = c/n)로 굴절이 일어나며, 전반사는 광섬유 통신의 핵심 원리입니다.',
    'La réfraction provient du changement de vitesse (v = c/n) ; la réflexion totale guide la lumière dans les fibres optiques.'
  ],
  'electric-field-coulomb': [
    'Định luật Coulomb mô tả lực tương tác tĩnh điện trong chân không có dạng đối xứng nghịch đảo bình phương tương tự định luật vạn vật hấp dẫn, nhưng có cả lực hút và lực đẩy tùy dấu điện tích.',
    'Coulomb’s law shares the inverse-square form of universal gravitation but produces both attraction and repulsion depending on charge signs.',
    '库仑定律与万有引力定律一样呈平方反比形式，但静电力可表现为同性相斥或异性相吸。',
    'クーロンの法則は万有引力と同じ逆二乗則に従いますが、電荷の符号により引力にも斥力にもなります。',
    '쿨롱 법칙은 만유인력과 같은 역제곱 형태이지만 전하의 부호에 따라 인력과 척력이 모두 작용합니다.',
    'La loi de Coulomb suit une loi en 1/r² comme la gravitation, mais peut être attractive ou répulsive selon le signe des charges.'
  ],
  'faraday-induction-circuit': [
    'Hiện tượng cảm ứng điện từ là nguyên lý cốt lõi tạo ra phần lớn điện năng trên Trái Đất thông qua tuabin quay trong nhà máy thủy điện, nhiệt điện và điện gió.',
    'Electromagnetic induction powers nearly all grid electricity today by spinning coils or magnets inside hydro, wind, and thermal turbines.',
    '电磁感应定律是水力、风力与火力发电站中旋转发电机向电网输送电能的物理基础。',
    '電磁誘導は水力・風力・火力発電所でタービンを回し電力を生み出す基本原理です。',
    '전자기 유도 현상은 수력·풍력·화력 발전소에서 터빈을 돌려 전기를 생산하는 핵심 원리입니다.',
    'L’induction électromagnétique est au cœur de presque toute la production électrique via les alternateurs.'
  ],
  'photoelectric-bohr': [
    'Hiện tượng quang điện ngoài chứng minh ánh sáng có tính chất hạt (lượng tử ánh sáng - photon), mở đường cho vật lý lượng tử và ứng dụng chế tạo pin mặt trời, cảm biến quang điện.',
    'The photoelectric effect demonstrated light’s particle nature as photons, launching quantum physics and enabling solar cells and photodetectors.',
    '光电效应证明了光具有粒子性（光子），推动了量子力学建立并催生了太阳能电池与光电传感器。',
    '光電効果は光の粒子性（光子）を実証し、量子物理学や太陽電池・光センサー技術を切り拓きました。',
    '광전 효과는 빛의 입자성(광자)을 입증해 양자 물리학의 길을 열었고 태양전지와 광센서 기술로 이어졌습니다.',
    'L’effet photoélectrique a prouvé la nature corpusculaire du photon, fondant la physique quantique et les cellules solaires.'
  ]
};

const physComp = (key, label, detail, anchor, hit, sceneKey = '', zoom = 0.72) => ({ key, label, detail, anchor, hit, sceneKey, zoom });

const PHYSICS_COMPONENTS = {
  'free-fall-gravity': [
    physComp('ball', ['Quả cầu rơi', 'Falling sphere', '下落小球', '落下する球', '낙하하는 공', 'Bille en chute'], ['Vật chịu trọng lực hướng xuống không đổi P = mg và bật lên với vận tốc giảm theo hệ số đàn hồi e.', 'Subject to constant downward gravity P = mg and rebounds at speed scaled by restitution e.', '受恒定重力作用，触地后以恢复系数 e 反弹。', '一定の重力を受け、反発係数 e に応じて跳ね返ります。', '일정한 중력을 받으며 반발 계수 e에 따라 튀어 오릅니다.', 'Soumise au poids P = mg, rebondit selon le coefficient e.'], [.46, .42], [.34, .22, .24, .4]),
    physComp('tower', ['Thước đo độ cao', 'Height scale', '高度标尺', '高さスケール', '높이 눈금', 'Échelle de hauteur'], ['Đánh dấu độ cao thả ban đầu và các mốc chiều cao nảy lại qua từng chu kỳ chạm đất.', 'Marks initial release height and successive rebound peaks.', '标记初始下落高度及每次反弹后的最高位置。', '初期落下高さと各バウンドの到達高さを示します。', '초기 낙하 높이와 각 충돌 후 반발 높이를 표시합니다.', 'Indique la hauteur initiale et les sommets successifs.'], [.28, .5], [.18, .25, .18, .5]),
    physComp('ground', ['Mặt sàn va chạm', 'Impact surface', '碰撞地面', '衝突面', '충돌 바닥', 'Surface d’impact'], ['Bề mặt trao đổi xung lực tức thời với quả cầu, làm biến dạng đàn hồi và đảo chiều vận tốc.', 'Exchanges brief impulse with the sphere, reversing velocity with energy loss set by e.', '与小球交换瞬时冲量并使速度反向。', '球と瞬間的な力積を交換し、速度の向きを反転させます。', '공과 순간 충격량을 교환해 속도 방향을 반전시킵니다.', 'Échange une impulsion brève qui inverse la vitesse de la bille.'], [.5, .82], [.3, .74, .4, .14])
  ],
  'projectile-motion': [
    physComp('launcher', ['Bệ phóng góc α', 'Angled launcher', '发射器', '発射台', '발사대', 'Lanceur orientable'], ['Điều chỉnh góc ném α và vận tốc đầu v₀ trước khi vật rời bệ.', 'Sets launch angle α and initial speed v₀.', '调整抛射角度 α 与初速度 v₀。', '投射角 α と初速度 v₀ を設定します。', '발사각 α와 초기 속력 v₀를 조절합니다.', 'Règle l’angle α et la vitesse initiale v₀.'], [.2, .72], [.1, .6, .2, .22]),
    physComp('trajectory', ['Quỹ đạo parabol', 'Parabolic arc', '抛物线轨迹', '放物線軌道', '포물선 궤적', 'Trajectoire parabolique'], ['Đường cong đối xứng khi bỏ qua ma sát, cho thấy tầm xa L và độ cao cực đại H.', 'Symmetric parabola showing range L and apex height H.', '无空气阻力时呈对称抛物线，反映射程与最大高度。', '抵抗がないときの対称な放物線で、射程と最高点を示します。', '저항이 없을 때 대칭 포물선을 그리며 사거리와 최고 높이를 보여줍니다.', 'Parabole symétrique montrant la portée L et la flèche H.'], [.5, .36], [.28, .22, .44, .32]),
    physComp('projectile', ['Vật ném & vectơ vận tốc', 'Projectile & velocity', '抛体与速度矢量', '投射体と速度', '투사체와 속도 벡터', 'Projectile et vitesse'], ['Thành phần ngang vₓ giữ nguyên không đổi, còn thành phần đứng vᵧ biến thiên đều do trọng lực.', 'Constant horizontal vₓ paired with gravity-driven vertical vᵧ.', '水平速度分量 vₓ 恒定，竖直分量 vᵧ 受重力匀变速变化。', '水平成分 vₓ は一定で、鉛直成分 vᵧ は重力により変化します。', '수평 성분 vₓ는 일정하고 수직 성분 vᵧ는 중력에 의해 변합니다.', 'Composante vₓ constante et composante vᵧ soumise à la gravité.'], [.55, .48], [.42, .32, .24, .26])
  ],
  'inclined-plane-forces': [
    physComp('ramp', ['Mặt phẳng nghiêng', 'Inclined ramp', '斜面轨道', '斜面台', '빗면 받침대', 'Plan incliné'], ['Góc nghiêng α càng lớn thì thành phần kéo trượt P·sinα càng tăng và áp lực N giảm.', 'Larger angle α raises downslope pull P·sinα while reducing normal force N.', '倾角 α 越大，下滑分力 P·sinα 越大，正压力 N 越小。', '傾斜角 α が大きいほど斜面下向きの分力が増し、垂直抗力が減ります。', '경사각 α가 클수록 미끄럼 힘 P·sinα가 커지고 수직항력 N은 줄어듭니다.', 'Un angle α plus grand accroît P·sinα et réduit la réaction normale N.'], [.48, .58], [.22, .36, .54, .38]),
    physComp('block', ['Vật trượt & lực tác dụng', 'Sliding block & forces', '滑块与受力矢量', '滑る物体と力', '미끄러지는 물체와 힘', 'Bloc et vecteurs force'], ['Trọng lực P, phản lực N và lực ma sát trượt Fₘₛ quyết định trạng thái đứng yên hay trượt nhanh dần.', 'Weight, normal force, and friction determine whether the block rests or accelerates.', '重力、支持力与摩擦力共同决定物体静止或加速下滑。', '重力・垂直抗力・摩擦力が静止か加速かを決めます。', '중력, 수직항력, 마찰력이 정지 또는 가속 운동을 결정합니다.', 'Poids, réaction normale et frottement déterminent l’accélération.'], [.48, .44], [.36, .3, .24, .26])
  ],
  'circular-centripetal': [
    physComp('orbit', ['Quỹ đạo tròn', 'Circular track', '圆形轨道', '円軌道', '원형 궤도', 'Trajectoire circulaire'], ['Đường tròn bán kính r giữ vật chuyển động tuần hoàn với chu kỳ T = 2π/ω.', 'Circular path of radius r traversed in period T = 2π/ω.', '半径为 r 的圆周路径，周期 T = 2π/ω。', '半径 r の円周経路で周期 T = 2π/ω の運動を行います。', '반지름 r인 원궤도로 주기 T = 2π/ω로 회전합니다.', 'Trajectoire circulaire de rayon r parcourue en période T = 2π/ω.'], [.5, .52], [.25, .28, .5, .48]),
    physComp('mass', ['Vật quay & vectơ', 'Orbiting mass & vectors', '转动质点与矢量', '回転体とベクトル', '회전 물체와 벡터', 'Masse et vecteurs'], ['Vectơ vận tốc luôn tiếp tuyến quỹ đạo, vuông góc với vectơ lực hướng tâm kéo về tâm.', 'Velocity vector stays tangent to the circle, perpendicular to inward centripetal force.', '速度矢量沿切线方向，始终垂直于指向圆心的向心力。', '速度は常に接線方向で、中心向きの向心力と直交します。', '속도는 항상 접선 방향이며 중심을 향하는 구심력과 수직입니다.', 'La vitesse reste tangente au cercle, perpendiculaire à la force centripète.'], [.68, .46], [.54, .32, .24, .28])
  ],
  'momentum-collisions': [
    physComp('cart1', ['Xe 1 (khối lượng m₁)', 'Cart 1 (mass m₁)', '1号小车', '台車1 (質量 m₁)', '수레 1 (질량 m₁)', 'Chariot 1 (masse m₁)'], ['Mang động lượng ban đầu p₁ = m₁v₁ lao tới va chạm với xe 2.', 'Carries initial momentum p₁ = m₁v₁ into the collision.', '携带初始动量 p₁ = m₁v₁ 撞向 2 号车。', '初期運動量 p₁ = m₁v₁ を持って台車2へ衝突します。', '초기 운동량 p₁ = m₁v₁를 가지고 수레 2와 충돌합니다.', 'Apporte la quantité de mouvement initiale p₁ = m₁v₁.'], [.34, .54], [.18, .4, .26, .26]),
    physComp('cart2', ['Xe 2 (khối lượng m₂)', 'Cart 2 (mass m₂)', '2号小车', '台車2 (質量 m₂)', '수레 2 (질량 m₂)', 'Chariot 2 (masse m₂)'], ['Nhận xung lực khi va chạm và chuyển động theo quy luật bảo toàn động lượng.', 'Receives collision impulse while total system momentum stays conserved.', '受撞击后按动量守恒规律获得速度。', '衝突で力積を受け、系全体の運動量保存則に従って動きます。', '충돌로 충격량을 받아 운동량 보존 법칙에 따라 움직입니다.', 'Reçoit l’impulsion du choc dans le respect de la conservation.'], [.66, .54], [.54, .4, .26, .26])
  ],
  'hydrostatic-pressure': [
    physComp('vessels', ['Bình thông nhau chữ U', 'U-tube vessels', 'U形连通器', 'U字連通管', 'U자형 연통관', 'Vases communicants'], ['Hai nhánh bình có tiết diện khác nhau nhưng mực chất lỏng cân bằng luôn ngang nhau.', 'Arms of different widths share the same equilibrium surface level.', '两臂粗细不同但静止液面始终相平。', '太さの異なる管でも静止液面の高さは等しくなります。', '굵기가 다른 두 관이라도 정지 액체 수면 높이는 같습니다.', 'Des branches de sections différentes gardent le même niveau libre.'], [.48, .5], [.22, .25, .56, .52]),
    physComp('probe', ['Cảm biến áp suất sâu h', 'Depth pressure probe', '深度压强探头', '水圧プローブ', '수압 측정 센서', 'Sonde de pression'], ['Đo trực tiếp áp suất tĩnh p = ρgh tăng tuyến tính khi đưa xuống sâu hơn.', 'Measures hydrostatic pressure p = ρgh increasing linearly with depth.', '直接测定随深度线性增长的静水压强 p = ρgh。', '深さに比例して増す静水圧 p = ρgh を測定します。', '깊이에 비례해 커지는 유체 압력 p = ρgh를 측정합니다.', 'Mesure la pression hydrostatique p = ρgh en fonction de la profondeur.'], [.35, .64], [.25, .48, .2, .24])
  ],
  'harmonic-spring': [
    physComp('spring', ['Lò xo độ cứng k', 'Helical spring (k)', '弹簧 (劲度 k)', 'ばね (定数 k)', '용수철 (상수 k)', 'Ressort (raideur k)'], ['Biến dạng dãn - nén tạo lực kéo về F = -kx tỉ lệ với độ lệch khỏi vị trí cân bằng.', 'Stretching and compression produce Hooke restoring force F = -kx.', '伸长或压缩产生胡克恢复力 F = -kx。', '伸縮によってフックの復元力 F = -kx を生み出します。', '늘어나거나 압축되며 훅의 복원력 F = -kx를 만듭니다.', 'Sa déformation crée la force de rappel F = -kx.'], [.5, .36], [.4, .18, .2, .34]),
    physComp('mass', ['Vật nặng m', 'Oscillating mass m', '振子质量 m', 'おもり m', '진자 추 m', 'Masse oscillante m'], ['Dao động điều hòa quanh vị trí cân bằng với chu kỳ T = 2π√(m/k).', 'Oscillates harmonically around equilibrium with period T = 2π√(m/k).', '围绕平衡位置做周期为 T = 2π√(m/k) 的简谐振动。', 'つり合い位置を中心に周期 T = 2π√(m/k) で単振動します。', '평형 위치 주위에서 주기 T = 2π√(m/k)로 단진동합니다.', 'Oscille autour de l’équilibre avec une période T = 2π√(m/k).'], [.5, .66], [.38, .52, .24, .24])
  ],
  'simple-pendulum': [
    physComp('pivot', ['Điểm treo & dây dài l', 'Pivot & string length l', '悬点与摆长 l', '支点と糸の長さ l', '고정점과 실 길이 l', 'Pivot et fil l'], ['Chiều dài l quyết định chu kỳ dao động T = 2π√(l/g) ở biên độ góc nhỏ.', 'String length l sets pendulum period T = 2π√(l/g).', '摆长 l 决定小角单摆的振动周期 T = 2π√(l/g)。', '糸の長さ l が単振り子の周期 T = 2π√(l/g) を決めます。', '실의 길이 l이 단진자의 주기 T = 2π√(l/g)를 결정합니다.', 'La longueur l détermine la période T = 2π√(l/g).'], [.5, .28], [.4, .14, .2, .32]),
    physComp('bob', ['Quả nặng con lắc', 'Pendulum bob', '摆球', '振り子のおもり', '진자 추', 'Masse du pendule'], ['Chuyển đổi liên tục giữa thế năng ở biên và động năng cực đại tại vị trí thấp nhất.', 'Continuously exchanges potential energy at extremes for kinetic energy at bottom.', '在最高点的势能与最低点的动能之间不断相互转化。', '両端の位置エネルギーと最下点の運動エネルギーを交互に変換します。', '양 끝의 위치 에너지와 최저점의 운동 에너지를 끊임없이 전환합니다.', 'Échange énergie potentielle aux extrêmes et cinétique au point bas.'], [.5, .68], [.36, .5, .28, .28])
  ],
  'wave-interference': [
    physComp('sources', ['Hai nguồn sóng kết hợp', 'Coherent wave sources', '双相干波源', '2つのコヒーレント波源', '두 결맞은 파원', 'Deux sources cohérentes'], ['Dao động cùng tần số và cùng pha, phát các vòng sóng tròn lan tỏa trên mặt nước.', 'Oscillate with equal frequency and synchronized phase across the tank.', '以相同频率与相位振动，在水面激发圆形波纹。', '同じ振動数・位相で水面を振動させ円形波を出します。', '같은 진동수와 위상으로 진동하며 수면파를 내보냅니다.', 'Vibrent à la même fréquence et en phase sur la cuve à ondes.'], [.4, .54], [.22, .42, .48, .24]),
    physComp('surface', ['Mặt sóng giao thoa', 'Interference wavefield', '干涉波面', '干渉水面', '간섭 파동면', 'Surface d’interférence'], ['Các dãy biên độ cực đại xen kẽ các đường đứng yên cực tiểu dọc theo các đường hypebol.', 'Alternating constructive crest bands and calm nodal hyperbolas.', '加强的波腹带与静止的波节线沿双曲线交替排列。', '強め合う腹線と弱め合う節線が双曲線状に交互に並びます。', '보강 간섭선과 상쇄 마디선이 쌍곡선을 따라 번갈아 나타납니다.', 'Bandes d’amplitude maximale alternant avec des lignes nodales hyperboliques.'], [.52, .48], [.22, .25, .56, .5])
  ],
  'sound-doppler-waves': [
    physComp('emitter', ['Nguồn phát âm di chuyển', 'Moving sound emitter', '运动声源', '移動する音源', '이동하는 음원', 'Émetteur sonore mobile'], ['Chuyển động với tốc độ vₛ làm bước sóng bị nén phía trước và giãn ra phía sau.', 'Moves at speed vₛ, bunching wavefronts ahead and stretching them behind.', '以速度 vₛ 移动，压缩前方波长并拉长后方波长。', '速さ vₛ で移動し、前方の波を詰め後方の波を伸ばします。', '속력 vₛ로 이동하며 앞쪽 파면은 좁히고 뒤쪽은 넓힙니다.', 'Se déplace à vₛ en comprimant les fronts d’onde à l’avant.'], [.5, .5], [.38, .38, .24, .24]),
    physComp('wavefronts', ['Các mặt sóng nén - giãn', 'Compressed wavefronts', '疏密波面', '圧縮・伸長波面', '압축·팽창 파면', 'Fronts d’onde décalés'], ['Khoảng cách giữa các vòng sóng thể hiện bước sóng biểu kiến ở hai phía nguồn âm.', 'Spacing between concentric wavefront rings shows shifted apparent wavelengths.', '同心波环间距直观显示前后两侧的表观波长变化。', '波面の輪の間隔が進行方向前後の見かけの波長を示します。', '동심원 파면 간격이 앞뒤 방향의 겉보기 파장 차이를 보여줍니다.', 'L’espacement des fronts montre le décalage de longueur d’onde.'], [.65, .5], [.2, .2, .6, .6])
  ],
  'ideal-gas-heat': [
    physComp('chamber', ['Xi lanh & pít-tông', 'Cylinder & piston', '气缸与活塞', 'シリンダーとピストン', '실린더와 피스톤', 'Cylindre et piston'], ['Thay đổi thể tích bình chứa V làm thay đổi mật độ phân tử và số lần va chạm lên thành bình.', 'Varying chamber volume V changes molecular density and wall collision rate.', '改变体积 V 会改变分子数密度及对器壁的碰撞频率。', '体積 V を変えると分子密度と壁への衝突頻度が変化します。', '부피 V를 바꾸면 분자 밀도와 벽 충돌 빈도가 변합니다.', 'Modifier le volume V change la densité moléculaire et les chocs aux parois.'], [.5, .48], [.22, .2, .56, .6]),
    physComp('molecules', ['Các phân tử khí chuyển động', 'Gas molecules', '气体热运动分子', '熱運動する気体分子', '열운동 기체 분자', 'Molécules de gaz'], ['Chuyển động hỗn loạn với tốc độ căn quân phương tỉ lệ căn bậc hai nhiệt độ tuyệt đối T.', 'Move chaotically with RMS speed proportional to √T.', '做无规则热运动，方均根速率与绝对温度 T 的平方根成正比。', '絶対温度 T の平方根に比例する速さで不規則な熱運動を行います。', '절대 온도 T의 제곱근에 비례하는 속력으로 무작위 운동합니다.', 'S’agitent avec une vitesse proportionnelle à √T.'], [.5, .56], [.3, .32, .4, .4])
  ],
  'optics-refraction': [
    physComp('medium', ['Khối môi trường chiết suất n₁', 'Refractive block n₁', '折射介质块 n₁', '屈折媒質ブロック n₁', '굴절 매질 블록 n₁', 'Milieu réfringent n₁'], ['Ánh sáng truyền từ khối chiết suất n₁ tới mặt phân cách với không khí (n₂ = 1).', 'Light exits medium n₁ toward the air interface (n₂ = 1).', '光线从折射率为 n₁ 的介质射向空气界面。', '屈折率 n₁ の媒質から空気との境界面へ光が進みます。', '굴절률 n₁ 매질에서 공기와의 경계면으로 빛이 진행합니다.', 'La lumière passe du milieu n₁ vers l’interface avec l’air.'], [.5, .64], [.22, .5, .56, .28]),
    physComp('rays', ['Tia tới, khúc xạ & phản xạ', 'Incident & refracted rays', '入射与折射/反射光线', '入射・屈折・反射光線', '입사·굴절·반사 광선', 'Rayons incident et réfracté'], ['Tuân theo định luật khúc xạ Snell và chuyển sang phản xạ toàn phần 100% khi i ≥ i_gh.', 'Obeys Snell’s law and switches completely to total internal reflection when i ≥ i_c.', '遵循斯涅尔定律，当 i ≥ 临界角时 100% 发生全反射。', 'スネルの法則に従い、臨界角以上で100%全反射します。', '스넬의 법칙을 따르며 임계각 이상에서는 100% 전반사됩니다.', 'Suit la loi de Snell puis passe en réflexion totale si i ≥ i_c.'], [.5, .42], [.22, .18, .56, .48])
  ],
  'electric-field-coulomb': [
    physComp('charges', ['Cặp điện tích điểm q₁, q₂', 'Point charges q₁ & q₂', '点电荷对 q₁、q₂', '点電荷 q₁ と q₂', '점전하 q₁, q₂', 'Charges ponctuelles q₁, q₂'], ['Hai điện tích trái dấu hút nhau với lực tĩnh điện F = k|q₁q₂|/r².', 'Opposite point charges attract with Coulomb force F = k|q₁q₂|/r².', '异种电荷间存在满足库仑定律的静电引力。', '異符号の点電荷間にクーロンの法則による引力が働きます。', '서로 다른 부호의 점전하가 쿨롱 힘 F = k|q₁q₂|/r²로 당깁니다.', 'Charges opposées s’attirant selon F = k|q₁q₂|/r².'], [.5, .5], [.24, .36, .52, .28]),
    physComp('field', ['Phổ đường sức điện trường', '3D electric field lines', '三维电场线', '3D電気力線', '3D 전기력선', 'Lignes de champ 3D'], ['Các đường cong hướng từ điện tích dương (+q₁) sang điện tích âm (-q₂).', 'Curves pointing radially out of +q₁ into -q₂.', '由正电荷发出并指向负电荷的三维电场线。', '正電荷から出て負電荷に入る電気力線を描きます。', '양전하에서 나와 음전하로 향하는 전기력선입니다.', 'Courbes orientées de +q₁ vers -q₂.'], [.5, .36], [.2, .18, .6, .58])
  ],
  'faraday-induction-circuit': [
    physComp('magnet', ['Nam châm quay tạo từ thông', 'Rotating magnet', '旋转磁体', '回転磁石', '회전 자석', 'Aimant rotatif'], ['Từ trường quay liên tục làm từ thông qua cuộn dây biến thiên điều hòa.', 'Spinning poles create sinusoidally varying magnetic flux through the coil.', '旋转磁极使穿过线圈的磁通量发生周期性变化。', '回転する磁極がコイルを貫く磁束を周期的に変化させます。', '회전하는 자석이 코일을 지나는 자기선속을 주기적으로 변화시킵니다.', 'Sa rotation fait varier le flux magnétique dans la bobine.'], [.3, .5], [.16, .34, .24, .34]),
    physComp('coil', ['Cuộn dây N vòng', 'N-turn copper coil', 'N 匝感应线圈', 'N 巻き誘導コイル', 'N회 감은 유도 코일', 'Bobine à N spires'], ['Xuất hiện suất điện động cảm ứng tỉ lệ thuận với số vòng dây N và tốc độ quay ω.', 'Induced EMF scales directly with coil turns N and angular speed ω.', '感应电动势与线圈匝数 N 和角速度 ω 成正比。', '誘導起電力は巻数 N と角速度 ω に比例して大きくなります。', '유도 기전력은 감은 수 N과 회전 각속도 ω에 비례합니다.', 'La f.é.m. induite est proportionnelle à N et ω.'], [.56, .5], [.42, .32, .24, .36]),
    physComp('lamp', ['Bóng đèn tải tiêu thụ', 'Load filament lamp', '负载灯泡', '負荷電球', '부하 전구', 'Lampe témoin'], ['Phát sáng tỉ lệ với công suất điện P = I²R sinh ra từ dòng cảm ứng.', 'Glows proportionally to electric power P = I²R from induced current.', '亮度随感应电流电功率 P = I²R 的增加而增强。', '誘導電流による電力 P = I²R に応じて明るく点灯します。', '유도 전류의 전력 P = I²R에 비례하여 밝게 빛납니다.', 'Brille proportionnellement à la puissance P = I²R.'], [.8, .44], [.68, .26, .22, .38])
  ],
  'photoelectric-bohr': [
    physComp('photons', ['Chùm photon bước sóng λ', 'Photon beam (λ)', '光子束 (λ)', '光子ビーム (λ)', '광자 빔 (λ)', 'Faisceau de photons (λ)'], ['Mỗi photon mang năng lượng ε = hc/λ, màu sắc chuyển từ đỏ sang tím rồi tử ngoại khi λ giảm.', 'Each photon carries energy ε = hc/λ, shifting toward violet/UV as λ shrinks.', '每个光子携带能量 ε = hc/λ，波长越短光子能量越高。', '各光子はエネルギー ε = hc/λ を持ち、波長が短いほど高エネルギーです。', '각 광자는 ε = hc/λ 에너지를 가지며 파장이 짧을수록 에너지가 큽니다.', 'Chaque photon porte ε = hc/λ ; l’énergie croît quand λ diminue.'], [.32, .4], [.14, .2, .36, .42]),
    physComp('cathode', ['Tấm kim loại công thoát A', 'Metal cathode plate', '金属阴极板', '金属陰極板', '금속 음극판', 'Cathode métallique'], ['Chỉ giải phóng electron khi năng lượng photon vượt quá công thoát A của kim loại.', 'Releases electrons only when photon energy meets or exceeds work function A.', '仅当光子能量大于等于金属逸出功 A 时才能逸出电子。', '光子エネルギーが仕事関数 A 以上のときのみ電子が飛び出します。', '광자 에너지가 일함수 A 이상일 때만 전자가 방출됩니다.', 'Libère des électrons uniquement si ε ≥ A.'], [.5, .58], [.34, .42, .28, .36]),
    physComp('electrons', ['Dòng quang electron', 'Photoelectrons', '光电子流', '光電子の流れ', '광전자 흐름', 'Photoélectrons émis'], ['Bay tới cực dương với động năng ban đầu cực đại K_max = hc/λ - A.', 'Travel toward the anode with peak kinetic energy K_max = hc/λ - A.', '以最大初动能 K_max = hc/λ - A 飞向阳极。', '最大運動エネルギー K_max = hc/λ - A で陽極へ向かいます。', '최대 운동 에너지 K_max = hc/λ - A로 양극으로 이동합니다.', 'Atteignent l’anode avec une énergie maximale K_max = hc/λ - A.'], [.72, .48], [.54, .32, .32, .34])
  ]
};
