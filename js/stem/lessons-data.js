'use strict';

  const SUBJECT_PREVIEWS = {
    astronomy: { title: 'Hệ thiên văn', summary: 'Theo dõi quá trình hydro kết hợp thành heli và năng lượng được giải phóng trong lõi sao.' },
    nuclear: { title: 'Hạt nhân', summary: 'Quan sát phản ứng phân hạch, điều khiển lò phản ứng và nhiệt hạch trên mô hình khái niệm.' },
    earth: { title: 'Trái Đất', summary: 'Quan sát các lớp Trái Đất và dòng đối lưu nhiệt di chuyển rất chậm trong lòng hành tinh.' },
    physics: typeof PHYSICS_PREVIEW !== 'undefined' ? PHYSICS_PREVIEW : { title: 'Vật lý', summary: 'Thực hành cơ học, dao động sóng, quang học, điện từ và lượng tử chuẩn THCS - THPT.' },
    biology: typeof BIOLOGY_PREVIEW !== 'undefined' ? BIOLOGY_PREVIEW : { title: 'Sinh học', summary: 'Quan sát tế bào, chuyển hóa năng lượng, phân bào, DNA - RNA - protein và tiến hóa chuẩn THCS - THPT.' }
  };

const SUBJECT_LESSONS = {
  nuclear: [
    {
      id: "chain-fast",
      kind: "chain",
      duration: 11000,
      title: ["Chuỗi phản ứng nhanh", "Rapid chain reaction", "快速链式反应", "急速な連鎖反応", "급속 연쇄반응", "Réaction en chaîne rapide"],
      summary: ["Mô hình hóa sự tăng sinh nơtron trong một chuỗi phản ứng trừu tượng.", "Visualize neutron multiplication in an abstract chain reaction.", "以抽象模型展示链式反应中的中子倍增。", "抽象モデルで連鎖反応の中子増殖を可視化します。", "추상 모델에서 연쇄반응의 중자 증식을 시각화합니다.", "Visualisez la multiplication des neutrons dans une réaction en chaîne abstraite."],
      explanation: ["Nếu mỗi sự kiện tạo ra trung bình hơn một nơtron mới, quần thể có thể tăng nhanh; ánh sáng chỉ là hiệu ứng minh họa, không biểu diễn hình học hay thiết bị thực tế.", "If each event produces more than one new neutron on average, the population can grow quickly; the flash is illustrative and represents no physical geometry or real device.", "如果每次事件平均产生一个以上的新中子，粒子群可能迅速增长；闪光仅为示意，不代表实际几何结构或装置。", "各事象が平均して一つ以上の新しい中性子を生むと、個数は急増します。閃光は説明用で、実際の形状や装置を表しません。", "각 사건이 평균 하나 이상의 새 중자를 만들면 입자 수가 빠르게 늘 수 있습니다. 섬광은 설명용이며 실제 구조나 장치를 나타내지 않습니다.", "Si chaque événement produit en moyenne plus d’un nouveau neutron, la population peut croître rapidement ; l’éclair est illustratif et ne représente ni géométrie ni dispositif réel."],
      params: [
        { label: ["Hệ số tái tạo nơtron", "Neutron reproduction factor", "中子再生系数", "中性子再生係数", "중자 재생 계수", "Facteur de reproduction des neutrons"], min: 0.8, max: 1.4, step: 0.01, value: 1.08, unit: "1", digits: 2 },
        { label: ["Phần năng lượng giữ lại", "Retained energy fraction", "能量保留比例", "保持されるエネルギー割合", "유지되는 에너지 비율", "Fraction d’énergie retenue"], min: 0.2, max: 1, step: 0.05, value: 0.65, unit: "1", digits: 2 }
      ],
      metrics: [
        { label: ["Quần thể nơtron tương đối", "Relative neutron population", "相对中子数量", "相対中性子数", "상대 중자 수", "Population neutronique relative"], unit: "1", digits: 2, calc: function(p,v){ return v[0]*Math.exp(3*(v[0]-1)*p); } },
        { label: ["Độ sáng minh họa", "Illustrative flash brightness", "示意闪光亮度", "説明用の閃光の明るさ", "설명용 섬광 밝기", "Luminosité illustrative de l’éclair"], unit: "1", digits: 2, calc: function(p,v){ return v[1]*(0.3+0.7*Math.exp(3*(v[0]-1)*p)); } },
        { label: ["Năng lượng trừu tượng", "Abstract energy", "抽象能量", "抽象エネルギー", "추상 에너지", "Énergie abstraite"], unit: "1", digits: 2, calc: function(p,v){ return v[0]*v[1]*(0.25+0.75*p); } }
      ],
      quiz: [
        {
          question: ["Điều gì xảy ra với quần thể nơtron khi hệ số tái tạo lớn hơn 1?", "What happens to the neutron population when the reproduction factor is greater than 1?"],
          options: [
            ["Quần thể suy giảm dần về 0", "It decays toward zero"],
            ["Quần thể giữ nguyên không đổi", "It stays constant"],
            ["Quần thể tăng nhanh theo cấp số nhân", "It grows rapidly (exponentially)"]
          ],
          answer: 2,
          explanation: ["Khi mỗi sự kiện tạo ra trung bình nhiều hơn 1 nơtron mới, số nơtron ở thế hệ sau lớn hơn thế hệ trước nên quần thể tăng nhanh.", "When each event produces more than one new neutron on average, each generation outnumbers the previous one and the population grows rapidly."]
        },
        {
          question: ["Khi hệ số tái tạo nhỏ hơn 1 (ví dụ 0,85), chuỗi phản ứng sẽ diễn biến thế nào?", "When the reproduction factor is below 1 (e.g., 0.85), how does the chain evolve?"],
          options: [
            ["Tắt dần theo thời gian", "It dies out over time"],
            ["Tăng vọt mất kiểm soát", "It surges uncontrollably"],
            ["Dao động tuần hoàn mãi mãi", "It oscillates forever"]
          ],
          answer: 0,
          explanation: ["Mỗi thế hệ sinh ra ít nơtron hơn thế hệ trước nên số sự kiện giảm dần.", "Each generation produces fewer neutrons than the last, so the activity gradually declines."]
        },
        {
          question: ["Ánh sáng lóe lên trong mô phỏng này biểu diễn điều gì?", "What does the flash in this simulation represent?"],
          options: [
            ["Hình học thực tế của lõi thiết bị", "The exact physical geometry of a device core"],
            ["Hiệu ứng minh họa cho mức năng lượng trừu tượng", "An illustrative effect for abstract energy release"],
            ["Nhiệt độ đo được ngoài thực tế", "A real-world measured temperature"]
          ],
          answer: 1,
          explanation: ["Đây là mô hình khái niệm; ánh sáng chỉ minh họa xu hướng năng lượng, không mô tả hình học hay thiết bị thực tế.", "This is a conceptual model; the flash illustrates energy trends and represents no real geometry or device."]
        }
      ]
    },
    {
      id: "reactor-control",
      kind: "reactor",
      duration: 12000,
      title: ["Điều khiển lò phản ứng", "Reactor control", "反应堆控制", "原子炉の制御", "원자로 제어", "Contrôle du réacteur"],
      summary: ["Xem thanh điều khiển và nước làm mát cùng tác động đến công suất, nhiệt độ và biên an toàn.", "See how control rods and coolant affect power, temperature, and safety margin.", "观察控制棒和冷却剂如何影响功率、温度与安全裕度。", "制御棒と冷却剤が出力、温度、安全余裕に与える影響を示します。", "제어봉과 냉각수가 출력, 온도, 안전 여유에 미치는 영향을 살펴봅니다.", "Observez l’effet des barres de contrôle et du refroidissement sur la puissance, la température et la marge de sécurité."],
      explanation: ["Thanh điều khiển hấp thụ nơtron còn nước làm mát thải nhiệt; mô hình đơn giản này chỉ minh họa phản hồi cơ bản, không thay thế hệ thống an toàn thực tế.", "Control rods absorb neutrons while coolant removes heat; this simplified model illustrates basic feedback and does not replace real safety systems.", "控制棒吸收中子，冷却剂带走热量；这个简化模型只展示基本反馈，不能替代实际安全系统。", "制御棒は中性子を吸収し、冷却剤は熱を除去します。この簡略モデルは基本フィードバックを示し、実際の安全システムの代わりではありません。", "제어봉은 중자를 흡수하고 냉각수는 열을 제거합니다. 이 단순 모델은 기본 피드백을 보여 주며 실제 안전 시스템을 대체하지 않습니다.", "Les barres absorbent les neutrons et le fluide évacue la chaleur ; ce modèle simplifié illustre les réactions de base sans remplacer les systèmes réels de sécurité."],
      params: [
        { label: ["Độ đưa thanh điều khiển", "Control rod insertion", "控制棒插入程度", "制御棒の挿入度", "제어봉 삽입 정도", "Insertion des barres de contrôle"], min: 0, max: 100, step: 1, value: 35, unit: "%", digits: 0 },
        { label: ["Lưu lượng nước làm mát", "Coolant flow", "冷却剂流量", "冷却材流量", "냉각수 유량", "Débit du fluide de refroidissement"], min: 0.3, max: 1.5, step: 0.05, value: 1, unit: "1", digits: 2 }
      ],
      metrics: [
        { label: ["Công suất chuẩn hóa", "Normalized power", "归一化功率", "正規化出力", "정규화 출력", "Puissance normalisée"], unit: "%", digits: 1, calc: function(p,v){ return 80/(1+v[0]/18)/(0.55+0.45*v[1]); } },
        { label: ["Nhiệt độ lõi xấp xỉ", "Approximate core temperature", "近似堆芯温度", "近似炉心温度", "근사 노심 온도", "Température approximative du cœur"], unit: "°C", digits: 0, calc: function(p,v){ return 260+1.8*(80/(1+v[0]/18)/(0.55+0.45*v[1]))/(0.6+0.7*v[1])+0.15*v[0]; } },
        { label: ["Biên an toàn tương đối", "Relative safety margin", "相对安全裕度", "相対安全余裕", "상대 안전 여유", "Marge de sécurité relative"], unit: "%", digits: 1, calc: function(p,v){ return 100/(1+v[0]/12)*(0.8+0.2*v[1]); } }
      ],
      quiz: [
        {
          question: ["Vai trò chính của thanh điều khiển trong lò phản ứng là gì?", "What is the primary role of control rods in a reactor?"],
          options: [
            ["Hấp thụ bớt nơtron để giảm tốc độ phân hạch", "Absorb neutrons to slow down fission"],
            ["Bơm thêm nhiên liệu vào vùng lõi", "Inject extra fuel into the core"],
            ["Tăng tốc độ nơtron nhanh", "Accelerate fast neutrons"]
          ],
          answer: 0,
          explanation: ["Đưa thanh điều khiển vào sâu hơn sẽ hấp thụ nhiều nơtron hơn, làm giảm công suất chuẩn hóa.", "Inserting control rods deeper absorbs more neutrons and lowers normalized power."]
        },
        {
          question: ["Nước làm mát giúp giảm nhiệt độ lõi bằng cách nào?", "How does coolant flow help lower core temperature?"],
          options: [
            ["Ngăn cản hoàn toàn mọi phân hạch", "By stopping all fission completely"],
            ["Thải nhiệt sinh ra từ vùng lõi ra ngoài", "By removing heat generated in the core"],
            ["Biến đổi nơtron thành proton", "By converting neutrons into protons"]
          ],
          answer: 1,
          explanation: ["Lưu lượng nước làm mát cao hơn mang nhiệt đi hiệu quả hơn, giúp hạ nhiệt độ lõi và tăng biên an toàn.", "Higher coolant flow removes heat more effectively, reducing core temperature and increasing safety margin."]
        },
        {
          question: ["Nếu giữ nguyên lưu lượng làm mát nhưng rút thanh điều khiển ra (độ đưa giảm về 0%), công suất sẽ thay đổi ra sao?", "If coolant flow stays constant and control rods are withdrawn toward 0%, how does power change?"],
          options: [
            ["Công suất tăng lên", "Power increases"],
            ["Công suất giảm về 0", "Power drops to zero"],
            ["Công suất không đổi", "Power stays unchanged"]
          ],
          answer: 0,
          explanation: ["Ít nơtron bị thanh điều khiển hấp thụ hơn nên tốc độ phản ứng và công suất tăng lên.", "Fewer neutrons are absorbed by the rods, so reaction rate and power rise."]
        }
      ]
    },
    {
      id: "critical-threshold",
      kind: "critical",
      duration: 10000,
      title: ["Ngưỡng tới hạn", "Critical threshold", "临界阈值", "臨界しきい値", "임계 임계값", "Seuil critique"],
      summary: ["Kiểm tra điều kiện k_eff bằng 1 và vai trò của neutron trễ trong lò phản ứng.", "Explore the condition k_eff = 1 and the role of delayed neutrons in a reactor.", "探索 k_eff = 1 的条件以及缓发中子在中子反应中的作用。", "k_eff = 1 の条件と、原子炉における遅発中性子の役割を調べます。", "k_eff = 1 조건과 원자로에서 지연 중자의 역할을 탐구합니다.", "Explorez la condition k_eff = 1 et le rôle des neutrons retardés dans un réacteur."],
      explanation: ["k_eff nhỏ hơn 1 làm quần thể nơtron suy giảm, bằng 1 thì duy trì ổn định còn lớn hơn 1 thì tăng; tỷ lệ nơtron trễ giúp kiểm soát tốc độ thay đổi.", "Below 1, the neutron population declines; at 1 it is sustained, and above 1 it grows, while the delayed-neutron fraction slows the response.", "k_eff 小于 1 时中子数量下降，等于 1 时维持，大于 1 时增长；缓发中子比例使响应更缓慢。", "k_eff が1未満では中性子数が減り、1では維持され、1を超えると増えます。遅発中性子の割合が応答を緩やかにします。", "k_eff가 1보다 작으면 중자 수가 감소하고, 1이면 유지되며, 1보다 크면 증가합니다. 지연 중자 비율은 반응 속도를 늦춥니다.", "Sous 1, la population neutronique diminue ; à 1, elle se maintient ; au-dessus, elle croît, tandis que la fraction de neutrons retardés ralentit la réponse."],
      params: [
        { label: ["Hệ số nhân hiệu dụng k_eff", "Effective multiplication factor k_eff", "有效增殖因子 k_eff", "実効増倍率 k_eff", "유효 증배 인자 k_eff", "Facteur de multiplication effectif k_eff"], min: 0.5, max: 1.2, step: 0.005, value: 0.98, unit: "1", digits: 3 },
        { label: ["Tỷ lệ nơtron trễ", "Delayed-neutron fraction", "缓发中子比例", "遅発中性子の割合", "지연 중자 비율", "Fraction de neutrons retardés"], min: 0.001, max: 0.02, step: 0.001, value: 0.0065, unit: "1", digits: 4 }
      ],
      metrics: [
        { label: ["Độ phản ứng", "Reactivity", "反应性", "反応度", "반응도", "Réactivité"], unit: "pcm", digits: 0, calc: function(p,v){ return (v[0]-1)*100000; } },
        { label: ["Biên nơtron trễ", "Delayed-neutron margin", "缓发中子裕度", "遅発中性子余裕", "지연 중자 여유", "Marge des neutrons retardés"], unit: "pcm", digits: 0, calc: function(p,v){ return (v[1]-(v[0]-1))*100000; } },
        { label: ["Quần thể nơtron minh họa", "Illustrative neutron population", "示意中子数量", "説明用の中性子数", "설명용 중자 수", "Population neutronique illustrative"], unit: "1", digits: 2, calc: function(p,v){ return Math.exp(5*(v[0]-1)*p); } }
      ]
    },
    {
      id: "neutron-density",
      kind: "density",
      duration: 10500,
      title: ["Mật độ nơtron", "Neutron density", "中子密度", "中性子密度", "중자 밀도", "Densité de neutrons"],
      summary: ["Cân bằng nguồn nơtron, sự hấp thụ và mật độ trong một môi trường đơn giản.", "Balance a neutron source, absorption, and density in a simple medium.", "在简单介质中平衡中子源、吸收与密度。", "簡単な媒体で中性子源、吸収、密度のつり合いを調べます。", "단순 매질에서 중자원, 흡수, 밀도의 균형을 조사합니다.", "Équilibrez une source de neutrons, l’absorption et la densité dans un milieu simple."],
      explanation: ["Ở trạng thái ổn định, mật độ tỷ lệ với tốc độ tạo nơtron và nghịch với tốc độ mất; tiến trình minh họa dao động tức thời quanh giá trị cân bằng.", "At steady state, density is proportional to the source rate and inversely related to losses; progress shows a transient oscillation around that balance.", "稳态下，密度与中子产生率成正比，与损失率成反比；进度展示围绕平衡值的瞬时振荡。", "定常状態では密度は中性子生成率に比例し、損失率に反比例します。進捗は平衡値周辺の過渡的振動を示します。", "정상 상태에서 밀도는 중자 생성률에 비례하고 손실률에 반비례합니다. 진행은 평형값 주변의 과도 진동을 보여 줍니다.", "À l’équilibre, la densité est proportionnelle au débit de la source et inversement liée aux pertes ; la progression montre une oscillation transitoire autour de cet équilibre."],
      params: [
        { label: ["Tốc độ nguồn nơtron", "Neutron source rate", "中子源速率", "中性子源の生成率", "중자원 생성률", "Débit de la source neutronique"], min: 0.1, max: 3, step: 0.1, value: 1, unit: "1", digits: 2 },
        { label: ["Tốc độ hấp thụ", "Absorption rate", "吸收率", "吸収率", "흡수율", "Taux d’absorption"], min: 0.1, max: 3, step: 0.1, value: 1.4, unit: "1", digits: 2 }
      ],
      metrics: [
        { label: ["Mật độ cân bằng", "Equilibrium density", "平衡密度", "平衡密度", "평형 밀도", "Densité d’équilibre"], unit: "1", digits: 3, calc: function(p,v){ return v[0]/(v[1]+0.3); } },
        { label: ["Xác suất bị hấp thụ", "Absorption probability", "被吸收概率", "吸収確率", "흡수 확률", "Probabilité d’absorption"], unit: "%", digits: 1, calc: function(p,v){ return 100*v[1]/(v[1]+0.3); } },
        { label: ["Mật độ tức thời", "Transient density", "瞬时密度", "過渡密度", "과도 밀도", "Densité transitoire"], unit: "1", digits: 3, calc: function(p,v){ return v[0]/(v[1]+0.3)*(0.6+0.4*Math.sin(Math.PI*p)); } }
      ]
    },
    {
      id: "alpha-beta-magnetic",
      kind: "radiation",
      duration: 12000,
      title: ["Tia alpha, beta và từ trường", "Alpha, beta and magnetic deflection", "α、β 射线与磁偏转", "α・β線と磁気偏向", "알파·베타선과 자기 편향", "Déviation magnétique alpha et bêta"],
      summary: ["So sánh độ cong của tia alpha và beta trong cùng một từ trường vuông góc với vận tốc.", "Compare the curvature of alpha and beta particles in the same magnetic field perpendicular to their velocity.", "比较 α 和 β 粒子在垂直于速度的同一磁场中的弯曲程度。", "速度に垂直な同じ磁場で、α線とβ線の曲がり方を比較します。", "속도에 수직인 같은 자기장에서 알파선과 베타선의 곡률을 비교합니다.", "Comparez la courbure des particules alpha et bêta dans le même champ magnétique perpendiculaire à leur vitesse."],
      explanation: ["Lực Lorentz làm hạt mang điện chuyển động cong tròn. Alpha mang điện dương và nặng hơn nên cong ít; beta mang điện âm và nhẹ hơn nên cong mạnh và lệch về phía ngược lại.", "The Lorentz force bends charged particles into circular paths. Alpha particles are positive and much heavier, so they bend less; beta particles are negative and light, so they bend more in the opposite direction.", "洛伦兹力使带电粒子做圆周运动。α 粒子带正电且质量大，偏转较小；β 粒子带负电且质量小，偏转更大且方向相反。", "ローレンツ力は荷電粒子を円運動に曲げます。α粒子は正電荷で重いため曲がりにくく、β粒子は負電荷で軽いため反対方向に大きく曲がります。", "로렌츠 힘은 하전 입자를 원 운동으로 휘게 합니다. 알파 입자는 양전하이고 무거워 덜 휘며, 베타 입자는 음전하이고 가벼워 반대 방향으로 더 많이 휘입니다.", "La force de Lorentz courbe les particules chargées. Les alpha, positives et lourdes, dévient peu ; les bêta, négatives et légères, dévient davantage dans le sens opposé."],
      params: [
        { label: ["Cường độ từ trường", "Magnetic field strength", "磁场强度", "磁場の強さ", "자기장 세기", "Intensité du champ magnétique"], min: 0.1, max: 2, step: 0.05, value: 0.8, unit: "T", digits: 2 },
        { label: ["Tốc độ hạt", "Particle speed", "粒子速度", "粒子の速度", "입자 속도", "Vitesse des particules"], min: 1, max: 20, step: 1, value: 6, unit: "10⁶ m/s", digits: 0 }
      ],
      metrics: [
        { label: ["Bán kính đường cong alpha", "Alpha path radius", "α 粒子轨迹半径", "α粒子の軌道半径", "알파 궤도 반지름", "Rayon de trajectoire alpha"], unit: "cm", digits: 2, calc: function(p,v){ var speed=v[1]*1e6; return 6.644657e-27*speed/(2*1.602176634e-19*v[0])*100; } },
        { label: ["Bán kính đường cong beta", "Beta path radius", "β 粒子轨迹半径", "β粒子の軌道半径", "베타 궤도 반지름", "Rayon de trajectoire bêta"], unit: "mm", digits: 3, calc: function(p,v){ var speed=v[1]*1e6; return 9.1093837e-31*speed/(1.602176634e-19*v[0])*1000; } },
        { label: ["Tỷ lệ bán kính alpha/beta", "Alpha/beta radius ratio", "α/β 半径比", "α/β 半径比", "알파/베타 반지름 비", "Rapport des rayons alpha/bêta"], unit: "1", digits: 1, calc: function(p,v){ return (6.644657e-27*2)/(9.1093837e-31); } }
      ]
    },
    {
      id: "gamma-shield",
      kind: "gamma",
      duration: 11500,
      title: ["Che chắn gamma", "Gamma shielding", "γ 射线屏蔽", "γ線の遮へい", "감마선 차폐", "Blindage gamma"],
      summary: ["Xem năng lượng tia gamma và độ dày vật liệu làm thay đổi truyền qua và liều xấp xỉ.", "See how gamma energy and material thickness change transmission and approximate dose.", "观察 γ 射线能量和材料厚度如何改变透过率与近似剂量。", "γ線のエネルギーと材料の厚さが透過率と近似線量を変える仕組みを示します。", "감마선 에너지와 재료 두께가 투과율과 근사 선량을 어떻게 바꾸는지 살펴봅니다.", "Observez comment l’énergie gamma et l’épaisseur du matériau modifient la transmission et la dose approximative."],
      explanation: ["Truyền qua giảm theo hàm mũ với độ dày; lớp bán giá trị là độ dày làm giảm cường độ một nửa và phụ thuộc vào năng lượng cùng vật liệu.", "Transmission decreases exponentially with thickness; the half-value layer halves the intensity and depends on both photon energy and material.", "透过率随厚度呈指数下降；半值层是使强度减半的厚度，取决于光子能量和材料。", "透過率は厚さとともに指数関数的に下がります。半値層は強度を半分にする厚さで、光子エネルギーと材料に依存します。", "투과율은 두께에 따라 지수적으로 감소합니다. 반값층은 강도를 절반으로 줄이는 두께이며 광자 에너지와 재료에 따라 달라집니다.", "La transmission décroît exponentiellement avec l’épaisseur ; la couche de demi-atténuation réduit l’intensité de moitié et dépend de l’énergie des photons et du matériau."],
      params: [
        { label: ["Năng lượng photon gamma", "Gamma photon energy", "γ 光子能量", "γ光子エネルギー", "감마 광자 에너지", "Énergie des photons gamma"], min: 100, max: 1500, step: 50, value: 500, unit: "keV", digits: 0 },
        { label: ["Độ dày lớp chì", "Lead thickness", "铅层厚度", "鉛の厚さ", "납 층 두께", "Épaisseur de plomb"], min: 0, max: 5, step: 0.1, value: 1.5, unit: "cm", digits: 1 }
      ],
      metrics: [
        { label: ["Lớp bán giá trị", "Half-value layer", "半值层", "半値層", "반값층", "Couche de demi-atténuation"], unit: "cm", digits: 2, calc: function(p,v){ return Math.pow(v[0]/500,0.75); } },
        { label: ["Tỷ lệ truyền qua", "Transmission", "透过率", "透過率", "투과율", "Transmission"], unit: "%", digits: 2, calc: function(p,v){ return 100*Math.exp(-Math.LN2*v[1]/Math.pow(v[0]/500,0.75)); } },
        { label: ["Liều xấp xỉ phía sau chắn", "Approximate dose behind shield", "屏蔽后近似剂量", "遮蔽後の近似線量", "차폐 뒤 근사 선량", "Dose approximative derrière l’écran"], unit: "µSv/h", digits: 2, calc: function(p,v){ return 20*Math.exp(-Math.LN2*v[1]/Math.pow(v[0]/500,0.75)); } }
      ]
    },
    {
      id: "half-life",
      kind: "decay",
      duration: 12500,
      title: ["Thời gian bán rã", "Half-life", "半衰期", "半減期", "반감기", "Demi-vie"],
      summary: ["Theo dõi số hạt nhân còn lại, số đã phân rã và hoạt độ trong một khoảng quan sát.", "Track remaining nuclei, decayed nuclei, and activity over an observation interval.", "跟踪观察窗口内剩余原子核、已衰变原子核和活度。", "観測時間内の残存原子核、崩壊した原子核、放射能を追います。", "관측 구간 동안 남은 핵, 붕괴한 핵, 방사능을 추적합니다.", "Suivez les noyaux restants, les noyaux désintégrés et l’activité pendant une fenêtre d’observation."],
      explanation: ["Sau mỗi chu kỳ bán rã, một nửa số hạt nhân chưa phân rã còn lại; hoạt độ tỷ lệ thuận với số hạt nhân chưa phân rã và tỷ lệ nghịch với chu kỳ bán rã.", "After each half-life, half of the remaining nuclei are left; activity is proportional to the undecayed population and inversely proportional to half-life.", "每经过一个半衰期，剩余原子核减少一半；活度与未衰变粒子数成正比，与半衰期成反比。", "半減期ごとに残存原子核が半分になります。放射能は未崩壊の原子核数に比例し、半減期に反比例します。", "반감기마다 남은 핵의 절반이 감소합니다. 방사능은 붕괴하지 않은 핵 수에 비례하고 반감기에 반비례합니다.", "Après chaque demi-vie, la moitié des noyaux restants subsiste ; l’activité est proportionnelle à la population non désintégrée et inversement proportionnelle à la demi-vie."],
      params: [
        { label: ["Thời gian bán rã", "Half-life", "半衰期", "半減期", "반감기", "Demi-vie"], min: 1, max: 100, step: 1, value: 12, unit: "h", digits: 0 },
        { label: ["Thời gian quan sát", "Observation time", "观察时间", "観測時間", "관측 시간", "Durée d’observation"], min: 1, max: 200, step: 1, value: 24, unit: "h", digits: 0 }
      ],
      metrics: [
        { label: ["Số hạt nhân còn lại", "Remaining nuclei", "剩余原子核", "残存原子核", "남은 핵 수", "Noyaux restants"], unit: "1", digits: 0, calc: function(p,v){ return 5000*Math.pow(0.5,p*v[1]/v[0]); } },
        { label: ["Số hạt nhân đã phân rã", "Decayed nuclei", "已衰变原子核", "崩壊した原子核", "붕괴한 핵 수", "Noyaux désintégrés"], unit: "1", digits: 0, calc: function(p,v){ return 5000-5000*Math.pow(0.5,p*v[1]/v[0]); } },
        { label: ["Hoạt độ", "Activity", "活度", "放射能", "방사능", "Activité"], unit: "Bq", digits: 2, calc: function(p,v){ return Math.LN2*5000*Math.pow(0.5,p*v[1]/v[0])/(v[0]*3600); } }
      ]
    },
    {
      id: "isotope-dating",
      kind: "dating",
      duration: 13000,
      title: ["Định tuổi đồng vị", "Isotope dating", "同位素测年", "同位体による年代測定", "동위원소 연대측정", "Datation isotopique"],
      summary: ["Suy ra niên đại mẫu từ tỷ lệ ¹⁴C còn lại và một hiệu chỉnh môi trường nhỏ.", "Infer a sample age from the remaining ¹⁴C fraction and a small environmental correction.", "根据剩余的 ¹⁴C 比例和较小的环境校正推断样品年代。", "残存する¹⁴Cの割合と小さな環境補正から試料の年代を推定します。", "남은 ¹⁴C 비율과 작은 환경 보정으로 시료의 연대를 추정합니다.", "Estimez l’âge d’un échantillon à partir de la fraction de ¹⁴C restante et d’une petite correction environnementale."],
      explanation: ["Với ¹⁴C có chu kỳ bán rã 5730 năm, tỷ lệ còn lại càng thấp thì mẫu càng cổ; hiệu chỉnh giúp xử lý sai lệch môi trường nhưng không thay thế kiểm chuẩn thực tế.", "For ¹⁴C with a 5730-year half-life, a lower remaining fraction means an older sample; calibration addresses environmental bias but does not replace real standards.", "对于半衰期 5730 年的 ¹⁴C，剩余比例越低表示样品越古老；校正可处理环境偏差，但不能替代真实标准。", "半減期5730年の¹⁴Cでは、残存割合が低いほど古い試料です。較正は環境差を扱いますが、実際の標準物質の代わりにはなりません。", "반감기가 5730년인 ¹⁴C에서는 남은 비율이 낮을수록 오래된 시료입니다. 보정은 환경 편차를 다루지만 실제 표준물질을 대체하지는 않습니다.", "Pour le ¹⁴C de demi-vie 5730 ans, une fraction résiduelle plus faible indique un échantillon plus ancien ; la calibration corrige certains biais environnementaux sans remplacer les étalons réels."],
      params: [
        { label: ["Tỷ lệ ¹⁴C đo được", "Measured ¹⁴C fraction", "测得的 ¹⁴C 比例", "測定した¹⁴C割合", "측정된 ¹⁴C 비율", "Fraction de ¹⁴C mesurée"], min: 10, max: 100, step: 1, value: 75, unit: "%", digits: 0 },
        { label: ["Hiệu chỉnh môi trường", "Environmental correction", "环境校正", "環境補正", "환경 보정", "Correction environnementale"], min: -20, max: 20, step: 1, value: 0, unit: "‰", digits: 0 }
      ],
      metrics: [
        { label: ["Niên đại đã hiệu chỉnh", "Calibrated age", "校正后的年代", "較正年代", "보정 연대", "Âge calibré"], unit: "a", digits: 0, calc: function(p,v){ var c=Math.min(1,Math.max(0,v[0]/100+v[1]/1000)); return -5730*Math.log(c)/Math.LN2; } },
        { label: ["Niên đại chưa hiệu chỉnh", "Uncalibrated age", "未校正年代", "未較正年代", "미보정 연대", "Âge non calibré"], unit: "a", digits: 0, calc: function(p,v){ return -5730*Math.log(v[0]/100)/Math.LN2; } },
        { label: ["Tỷ lệ ¹⁴C còn lại đã sửa", "Corrected remaining ¹⁴C", "校正后剩余的 ¹⁴C", "補正後の残存¹⁴C", "보정된 잔여 ¹⁴C", "¹⁴C résiduel corrigé"], unit: "%", digits: 1, calc: function(p,v){ return 100*Math.min(1,Math.max(0,v[0]/100+v[1]/1000)); } }
      ]
    },
    {
      id: "binding-energy",
      kind: "binding",
      duration: 12000,
      title: ["Năng lượng liên kết", "Binding energy", "结合能", "結合エネルギー", "결합 에너지", "Énergie de liaison"],
      summary: ["Ước lượng năng lượng liên kết riêng và độ hụt khối tương đương bằng công thức khối lượng xấp xỉ.", "Estimate binding energy per nucleon and the mass equivalent with a semi-empirical formula.", "用半经验质量公式估算每个核子的结合能与质量亏损。", "半経験的質量式で核子当たりの結合エネルギーと質量欠損を推定します。", "반경험적 질량 공식으로 핵자당 결합 에너지와 질량 결손을 추정합니다.", "Estimez l’énergie de liaison par nucléon et le défaut de masse avec une formule semi-empirique."],
      explanation: ["Lực hạt nhân giữ các nucleon liên kết với nhau; công thức xấp xỉ tính cân bằng các số hạng thể tích, bề mặt, Coulomb và bất đối xứng nên chỉ dùng tham khảo xu hướng.", "Nuclear forces bind nucleons; the approximate formula balances volume, surface, Coulomb, and asymmetry terms and does not replace precise nuclear data.", "核力将核子结合在一起；近似公式平衡体积、表面、库仑和不对称项，不能替代精确核数据。", "核力が核子を結び付けます。近似式は体積、表面、クーロン、非対称性の項を組み合わせますが、精密な核データの代わりではありません。", "핵력은 핵자를 결합합니다. 근사 공식은 부피, 표면, 쿨롱, 비대칭 항을 조합하지만 정확한 핵 데이터를 대체하지는 않습니다.", "Les forces nucléaires lient les nucléons ; la formule approchée équilibre les termes de volume, surface, Coulomb et asymétrie sans remplacer les données nucléaires précises."],
      params: [
        { label: ["Số khối A", "Mass number A", "质量数 A", "質量数 A", "질량수 A", "Nombre de masse A"], min: 12, max: 238, step: 1, value: 56, unit: "1", digits: 0 },
        { label: ["Tỷ lệ nơtron/proton", "Neutron-to-proton ratio", "中子与质子比", "中性子／陽子比", "중자 대 양성자 비율", "Rapport neutrons/protons"], min: 0.9, max: 1.6, step: 0.01, value: 1.14, unit: "1", digits: 2 }
      ],
      metrics: [
        { label: ["Liên kết trên mỗi nuclôn", "Binding energy per nucleon", "每个核子的结合能", "核子当たりの結合エネルギー", "핵자당 결합 에너지", "Énergie de liaison par nucléon"], unit: "MeV", digits: 2, calc: function(p,v){ var z=v[0]/(1+v[1]); var e=15.75*v[0]-17.8*Math.pow(v[0],2/3)-0.711*z*(z-1)/Math.pow(v[0],1/3)-23.7*Math.pow(v[0]-2*z,2)/v[0]; return e/v[0]; } },
        { label: ["Tổng năng lượng liên kết", "Total binding energy", "总结合能", "全結合エネルギー", "총 결합 에너지", "Énergie de liaison totale"], unit: "MeV", digits: 1, calc: function(p,v){ var z=v[0]/(1+v[1]); return Math.max(0,15.75*v[0]-17.8*Math.pow(v[0],2/3)-0.711*z*(z-1)/Math.pow(v[0],1/3)-23.7*Math.pow(v[0]-2*z,2)/v[0]); } },
        { label: ["Độ hụt khối", "Mass defect", "质量亏损", "質量欠損", "질량 결손", "Défaut de masse"], unit: "u", digits: 3, calc: function(p,v){ var z=v[0]/(1+v[1]); var e=Math.max(0,15.75*v[0]-17.8*Math.pow(v[0],2/3)-0.711*z*(z-1)/Math.pow(v[0],1/3)-23.7*Math.pow(v[0]-2*z,2)/v[0]); return e/931.494; } }
      ]
    },
    {
      id: "u235-fission",
      kind: "fission",
      duration: 11500,
      title: ["Phân hạch ²³⁵U", "Fission of ²³⁵U", "²³⁵U 裂变", "²³⁵U の核分裂", "²³⁵U 핵분열", "Fission de ²³⁵U"],
      summary: ["Mô hình khái niệm nơtron kích thích phân hạch, giải phóng năng lượng và tạo thêm nơtron.", "Model conceptually how an induced fission event releases energy and produces more neutrons.", "从概念上模型中子诱发裂变如何释放能量并产生更多中子。", "中性子誘発核分裂がエネルギーを放出し、より多くの中性子を生む様子を概念モデルで示します。", "중자 유발 핵분열이 에너지를 방출하고 더 많은 중자를 만드는 과정을 개념적으로 모델링합니다.", "Modélisez conceptuellement la fission induite qui libère de l’énergie et produit davantage de neutrons."],
      explanation: ["Một nơtron có thể kích thích phân hạch ở hạt nhân ²³⁵U; mô hình chuẩn hóa này không chứa khối lượng, bố trí, kích thích hay thông số vũ khí.", "A neutron can induce fission in a ²³⁵U nucleus; this normalized model contains no masses, assemblies, initiation details, or weapon parameters.", "中子可以诱发 ²³⁵U 核裂变；该归一化模型不包含质量、装配、起爆细节或武器参数。", "中性子は²³⁵U核の核分裂を誘発できます。この正規化モデルには質量、組み立て、起爆の詳細、兵器パラメータは含まれません。", "중자는 ²³⁵U 핵의 핵분열을 유발할 수 있습니다. 이 정규화 모델에는 질량, 조립, 기폭 세부 사항이나 무기 매개변수가 없습니다.", "Un neutron peut induire la fission d’un noyau de ²³⁵U ; ce modèle normalisé ne contient ni masses, ni assemblages, ni détails d’amorçage ou paramètres d’arme."],
      params: [
        { label: ["Năng lượng nơtron tới", "Incident neutron energy", "入射中子能量", "入射中性子エネルギー", "입사 중자 에너지", "Énergie du neutron incident"], min: 0.001, max: 5, step: 0.001, value: 0.025, unit: "MeV", digits: 3 },
        { label: ["Mật độ mục tiêu chuẩn hóa", "Normalized target density", "归一化靶密度", "正規化ターゲット密度", "정규화 표적 밀도", "Densité cible normalisée"], min: 0.2, max: 2, step: 0.05, value: 1, unit: "1", digits: 2 }
      ],
      metrics: [
        { label: ["Tốc độ phân hạch tương đối", "Relative fission rate", "相对裂变率", "相対核分裂率", "상대 핵분열률", "Taux de fission relatif"], unit: "1", digits: 3, calc: function(p,v){ return v[1]/(1+3*v[0]); } },
        { label: ["Số nơtron trừu tượng", "Abstract neutron count", "抽象中子数", "抽象中性子数", "추상 중자 수", "Nombre de neutrons abstrait"], unit: "1", digits: 3, calc: function(p,v){ return v[1]/(1+3*v[0])*Math.exp(2*p); } },
        { label: ["Nhiệt chuẩn hóa", "Normalized heat", "归一化热量", "正規化された熱", "정규화 열", "Chaleur normalisée"], unit: "1", digits: 3, calc: function(p,v){ return 20*v[1]/(1+3*v[0])*(0.5+p); } }
      ]
    },
    {
      id: "dt-fusion-lawson",
      kind: "fusion",
      duration: 14000,
      title: ["Điều kiện Lawson cho phản ứng D–T", "Lawson condition for D–T fusion", "D–T 聚变的劳森条件", "D–T 核融合のローソン条件", "D–T 융합의 로슨 조건", "Condition de Lawson pour la fusion D–T"],
      summary: ["Nhiệt độ, mật độ và thời gian giam giữ cùng quyết định khả năng duy trì phản ứng nhiệt hạch D–T.", "Temperature, density, and confinement time together govern the prospect of sustained D–T fusion.", "温度、密度和约束时间共同决定 D–T 聚变持续燃烧的可能性。", "温度、密度、閉じ込め時間がD–T核融合の持続可能性を左右します。", "온도, 밀도, 가둠 시간이 D–T 융합의 지속 가능성을 좌우합니다.", "La température, la densité et le temps de confinement déterminent ensemble la possibilité d’une fusion D–T durable."],
      explanation: ["Tích nτT phải đủ lớn để nhiệt tạo ra vượt qua nhiệt mất; tiêu chí này là điều kiện cần, không đảm bảo một lò phản ứng thực tế hoạt động.", "The nτT product must be large enough for fusion heating to exceed losses; it is a necessary criterion, not a guarantee of reactor operation.", "nτT 必须足够大，使聚变加热超过能量损失；这是必要条件，并不保证实际反应堆能够运行。", "nτTが十分大きく、核融合発熱が損失を上回る必要があります。これは必要条件であり、実際の炉の運転を保証しません。", "nτT가 충분히 커서 융합 가열이 손실을 넘어야 합니다. 이는 필요조건이며 실제 원자로 운전을 보장하지는 않습니다.", "Le produit nτT doit être assez grand pour que le chauffage de fusion dépasse les pertes ; c’est une condition nécessaire, pas une garantie de fonctionnement."],
      params: [
        { label: ["Nhiệt độ ion", "Ion temperature", "离子温度", "イオン温度", "이온 온도", "Température des ions"], min: 5, max: 50, step: 1, value: 20, unit: "keV", digits: 0 },
        { label: ["Thời gian giam giữ", "Confinement time", "约束时间", "閉じ込め時間", "가둠 시간", "Temps de confinement"], min: 0.1, max: 5, step: 0.1, value: 1, unit: "s", digits: 1 },
        { label: ["Mật độ chuẩn hóa", "Normalized density", "归一化密度", "正規化密度", "정규화 밀도", "Densité normalisée"], min: 0.2, max: 2, step: 0.05, value: 1, unit: "1", digits: 2 }
      ],
      metrics: [
        { label: ["Tích nτT xấp xỉ", "Approximate nτT product", "近似 nτT 乘积", "近似nτT積", "근사 nτT 곱", "Produit nτT approximatif"], unit: "keV·s", digits: 1, calc: function(p,v){ return v[0]*v[1]*v[2]; } },
        { label: ["Tốc độ nhiệt hạch tương đối", "Relative fusion rate", "相对聚变率", "相対核融合率", "상대 융합률", "Taux de fusion relatif"], unit: "1", digits: 2, calc: function(p,v){ return v[2]*Math.pow(v[0]/20,2)*v[1]; } },
        { label: ["Biên đánh thức tương đối", "Relative ignition margin", "相对点火裕度", "相対点火余裕", "상대 점화 여유", "Marge d’allumage relative"], unit: "1", digits: 2, calc: function(p,v){ return v[0]*v[1]*v[2]/150; } }
      ]
    },
    {
      id: "core-overheat",
      kind: "overheat",
      duration: 12000,
      title: ["Lõi quá nhiệt", "Core overheating", "堆芯过热", "炉心の過熱", "노심 과열", "Surchauffe du cœur"],
      summary: ["So sánh nhiệt phân rã còn lại với khả năng thải nhiệt của nước làm mát.", "Compare residual decay heat with the heat-removal capacity of coolant flow.", "比较剩余衰变热与冷却剂流量的排热能力。", "残留崩壊熱と冷却材流量による除熱能力を比較します。", "잔류 붕괴열과 냉각수 유량의 제열 능력을 비교합니다.", "Comparez la chaleur de décroissance résiduelle à la capacité d’évacuation du fluide de refroidissement."],
      explanation: ["Sau khi dừng phản ứng dây chuyền, nhiệt phân rã vẫn tiếp tục; nếu lưu lượng giảm mạnh, nhiệt độ có thể tăng dù công suất phân hạch đã ngừng.", "After a chain reaction stops, decay heat remains; if coolant flow falls sharply, temperature can rise even though fission power has ceased.", "链式反应停止后，衰变热仍然存在；即使裂变功率已停止，冷却剂流量大幅下降也会使温度升高。", "連鎖反応が止まっても崩壊熱は残ります。核分裂出力がゼロでも、冷却材流量が大きく減ると温度は上がります。", "연쇄반응이 멈춰도 붕괴열은 남습니다. 핵분열 출력이 멈춘 뒤에도 냉각수 유량이 크게 줄면 온도가 상승합니다.", "Après l’arrêt de la réaction en chaîne, la chaleur de décroissance persiste ; si le débit chute fortement, la température peut augmenter même sans puissance de fission."],
      params: [
        { label: ["Phần nhiệt phân rã", "Decay-heat fraction", "衰变热比例", "崩壊熱の割合", "붕괴열 비율", "Fraction de chaleur de décroissance"], min: 2, max: 15, step: 0.5, value: 7, unit: "%", digits: 1 },
        { label: ["Lưu lượng làm mát", "Coolant flow", "冷却剂流量", "冷却材流量", "냉각수 유량", "Débit du fluide"], min: 0.2, max: 1.5, step: 0.05, value: 0.8, unit: "1", digits: 2 }
      ],
      metrics: [
        { label: ["Tăng nhiệt độ xấp xỉ", "Approximate temperature rise", "近似温升", "近似温度上昇", "근사 온도 상승", "Élévation approximative de température"], unit: "°C", digits: 0, calc: function(p,v){ return 850*v[0]/(0.5+v[1])*(1-0.15*p); } },
        { label: ["Khả năng thải nhiệt", "Heat-removal capacity", "排热能力", "除熱能力", "제열 능력", "Capacité d’évacuation de chaleur"], unit: "%", digits: 1, calc: function(p,v){ return 100*v[1]/(0.5+v[0]/10); } },
        { label: ["Biên làm mát", "Cooling margin", "冷却裕度", "冷却余裕", "냉각 여유", "Marge de refroidissement"], unit: "%", digits: 1, calc: function(p,v){ return 100*(1-v[0]/(10*v[1])); } }
      ]
    },
    {
      id: "passive-safety",
      kind: "passive",
      duration: 12500,
      title: ["An toàn thụ động", "Passive safety", "被动安全", "受動安全", "피동 안전", "Sécurité passive"],
      summary: ["Xem cách tuần hoàn tự nhiên và trọng lực hỗ trợ thải nhiệt khi không cần bơm chủ động.", "Explore how natural circulation and gravity can support heat removal without active pumps.", "探索自然循环和重力如何在无需主动泵的情况下帮助排热。", "自然循環と重力が能動ポンプなしで除熱を支える仕組みを調べます。", "자연 순환과 중력이 능동 펌프 없이 제열을 돕는 방식을 탐구합니다.", "Explorez comment la convection naturelle et la gravité peuvent évacuer la chaleur sans pompes actives."],
      explanation: ["An toàn thụ động dựa vào hiệu ứng tự nhiên như đối lưu, khí nóng bay lên và trọng lực; thiết kế thực tế vẫn cần kiểm chứng và nhiều lớp bảo vệ.", "Passive safety relies on convection, buoyancy, and gravity; real designs still require verification and multiple protective layers.", "被动安全依靠对流、浮力和重力等自然效应；实际设计仍需验证和多层保护。", "受動安全は対流、浮力、重力などの自然効果を利用します。実際の設計には検証と複数の保護層が必要です。", "피동 안전은 대류, 부력, 중력 같은 자연 효과를 이용합니다. 실제 설계에는 검증과 여러 보호 계층이 필요합니다.", "La sécurité passive repose sur la convection, la poussée et la gravité ; les conceptions réelles exigent encore vérification et plusieurs couches de protection."],
      params: [
        { label: ["Tải nhiệt", "Heat load", "热负荷", "熱負荷", "열 부하", "Charge thermique"], min: 0.2, max: 2, step: 0.05, value: 1, unit: "1", digits: 2 },
        { label: ["Hệ số tuần hoàn tự nhiên", "Natural-circulation factor", "自然循环系数", "自然循環係数", "자연 순환 계수", "Facteur de convection naturelle"], min: 0.2, max: 1.5, step: 0.05, value: 0.8, unit: "1", digits: 2 }
      ],
      metrics: [
        { label: ["Nhiệt được thải", "Heat removed", "已排出的热量", "除去された熱", "제거된 열", "Chaleur évacuée"], unit: "%", digits: 1, calc: function(p,v){ return 100*v[1]/(0.5+v[0]); } },
        { label: ["Nhiệt độ đỉnh xấp xỉ", "Approximate peak temperature", "近似峰值温度", "近似最高温度", "근사 최고 온도", "Température maximale approximative"], unit: "°C", digits: 0, calc: function(p,v){ return 450*v[0]/(0.4+v[1])*(1-0.2*p); } },
        { label: ["Thời gian về trạng thái an toàn", "Time to safe state", "回到安全状态的时间", "安全状態までの時間", "안전 상태까지 시간", "Temps jusqu’à l’état sûr"], unit: "s", digits: 1, calc: function(p,v){ return 30*(0.4+v[0])/v[1]; } }
      ]
    },
    {
      id: "tokamak-cross-section",
      kind: "tokamak",
      duration: 13500,
      title: ["Mặt cắt tokamak", "Tokamak cross-section", "托卡马克截面", "トカマクの断面", "토카막 단면", "Coupe transversale d’un tokamak"],
      summary: ["Biểu diễn quan hệ giữa dòng plasma, từ trường, hệ số an toàn q và áp suất chuẩn hóa.", "Relate plasma current, magnetic field, safety factor q, and normalized pressure.", "联系等离子体电流、磁场、安全因子 q 和归一化压力。", "プラズマ電流、磁場、安全係数q、正規化圧力を関連付けます。", "플라스마 전류, 자기장, 안전 인자 q, 정규화 압력을 연결합니다.", "Reliez le courant plasma, le champ magnétique, le facteur de sécurité q et la pression normalisée."],
      explanation: ["Từ trường xoắn giữ nhiệt plasma trong tokamak; dòng plasma và từ trường cùng ảnh hưởng đến độ ổn định, còn hình học thực tế còn nhiều yếu tố khác.", "Twisted magnetic fields confine hot plasma in a tokamak; current and field affect stability, while real geometry adds many other constraints.", "扭曲的磁场在托卡马克中约束高温等离子体；电流和磁场影响稳定性，实际几何还带来许多其他限制。", "ねじれた磁場がトカマク内の高温プラズマを閉じ込めます。電流と磁場は安定性に関係し、実際の形状には他の制約もあります。", "꼬인 자기장은 토카막에서 고온 플라스마를 가둡니다. 전류와 자기장은 안정성에 영향을 주며 실제 형상에는 다른 제약도 있습니다.", "Des champs magnétiques tordus confinent le plasma chaud ; le courant et le champ influencent la stabilité, tandis que la géométrie réelle ajoute d’autres contraintes."],
      params: [
        { label: ["Dòng plasma", "Plasma current", "等离子体电流", "プラズマ電流", "플라스마 전류", "Courant plasma"], min: 1, max: 15, step: 0.1, value: 5, unit: "MA", digits: 1 },
        { label: ["Từ trường xoắn", "Toroidal field", "环向磁场", "トロイダル磁場", "토로이달 자기장", "Champ toroïdal"], min: 2, max: 8, step: 0.1, value: 5, unit: "T", digits: 1 }
      ],
      metrics: [
        { label: ["Hệ số an toàn q", "Safety factor q", "安全因子 q", "安全係数 q", "안전 인자 q", "Facteur de sécurité q"], unit: "1", digits: 2, calc: function(p,v){ return 5*v[0]/v[1]; } },
        { label: ["Năng lượng từ trường tương đối", "Relative magnetic energy", "相对磁场能量", "相対磁気エネルギー", "상대 자기 에너지", "Énergie magnétique relative"], unit: "1", digits: 2, calc: function(p,v){ return Math.pow(v[0]*v[1],2)/100; } },
        { label: ["Áp suất beta chuẩn hóa", "Normalized beta", "归一化 beta", "正規化ベータ", "정규화 베타", "Bêta normalisé"], unit: "%", digits: 2, calc: function(p,v){ return 0.02*v[0]*v[0]/(v[1]*v[1]); } }
      ]
    },
    {
      id: "neutron-moderation",
      kind: "moderator",
      duration: 11000,
      title: ["Làm chậm nơtron", "Neutron moderation", "中子慢化", "中性子の減速", "중자 감속", "Modération des neutrons"],
      summary: ["So sánh khả năng làm chậm nơtron của các hạt nhân có số khối khác nhau.", "Compare how nuclei with different mass numbers slow neutrons.", "比较不同质量数的原子核对中子的慢化能力。", "異なる質量数の中性子核が中性子を減速する能力を比較します。", "서로 다른 질량수의 핵이 중자를 얼마나 감속시키는지 비교합니다.", "Comparez le ralentissement des neutrons par des noyaux de nombres de masse différents."],
      explanation: ["Va chạm với hạt nhân nhẹ làm mất nhiều động năng hơn mỗi lần; số lần va chạm ước lượng theo logarit mức giảm năng lượng trung bình.", "Collisions with light nuclei usually remove more kinetic energy per event; the collision estimate uses the average logarithmic energy decrement.", "与轻原子核碰撞通常每次损失更多动能；碰撞次数估算基于平均对数能量衰减。", "軽い核との衝突では一度に失われる運動エネルギーが大きくなります。衝突回数は平均対数エネルギー減分から推定します。", "가벼운 핵과의 충돌은 보통 한 번에 더 많은 운동 에너지를 잃게 합니다. 충돌 횟수는 평균 로그 에너지 감소로 추정합니다.", "Les collisions avec des noyaux légers retirent généralement plus d’énergie cinétique par événement ; l’estimation utilise le décrément logarithmique moyen."],
      params: [
        { label: ["Năng lượng nơtron ban đầu", "Initial neutron energy", "初始中子能量", "初期中性子エネルギー", "초기 중자 에너지", "Énergie initiale du neutron"], min: 0.001, max: 10, step: 0.001, value: 2, unit: "MeV", digits: 3 },
        { label: ["Số khối hạt nhân làm chậm", "Moderator mass number", "慢化剂原子核质量数", "減速材の質量数", "감속재 질량수", "Nombre de masse du modérateur"], min: 2, max: 12, step: 1, value: 2, unit: "1", digits: 0 }
      ],
      metrics: [
        { label: ["Số va chạm để nhiệt hóa", "Collisions to thermalize", "热化所需碰撞次数", "熱化に必要な衝突回数", "열화에 필요한 충돌 횟수", "Collisions pour thermaliser"], unit: "1", digits: 1, calc: function(p,v){ var a=v[1]; var xi=1+(a-1)*(a-1)/(2*a)*Math.log((a-1)/(a+1)); return Math.log(v[0]/2.5e-8)/xi; } },
        { label: ["Năng lượng sau 20 va chạm", "Energy after 20 collisions", "20 次碰撞后的能量", "20回衝突後のエネルギー", "20회 충돌 후 에너지", "Énergie après 20 collisions"], unit: "MeV", digits: 5, calc: function(p,v){ var a=v[1]; var xi=1+(a-1)*(a-1)/(2*a)*Math.log((a-1)/(a+1)); return v[0]*Math.exp(-20*xi); } },
        { label: ["Hiệu quả giảm năng lượng", "Energy-reduction efficiency", "能量降低效率", "エネルギー低減効率", "에너지 감소 효율", "Efficacité de réduction d’énergie"], unit: "%", digits: 2, calc: function(p,v){ var a=v[1]; var xi=1+(a-1)*(a-1)/(2*a)*Math.log((a-1)/(a+1)); return 100*Math.exp(-20*xi); } }
      ]
    }
  ],
  astronomy: [
    {
      id: "proton-proton",
      kind: "star-fusion",
      duration: 14000,
      title: ["Chuỗi proton–proton", "Proton–proton chain", "质子–质子链", "陽子–陽子チェーン", "양성자–양성자 사슬", "Chaîne proton–proton"],
      summary: ["Xem nhiệt độ và khối lượng sao chi phối tốc độ chuỗi proton–proton và thời gian sống.", "See how stellar mass and temperature govern proton–proton rates and lifetime.", "观察恒星质量和温度如何控制质子–质子链反应速率与寿命。", "恒星の質量と温度が陽子–陽子チェーンの速度と寿命を左右する様子を示します。", "항성 질량과 온도가 양성자–양성자 사슬 속도와 수명을 좌우하는 것을 살펴봅니다.", "Observez comment la masse et la température stellaires gouvernent le taux proton–proton et la durée de vie."],
      explanation: ["Ở lõi các sao như Mặt Trời, chuỗi p–p hợp nhất hydro thành helium; tốc độ rất nhạy với nhiệt độ nên sao lớn hơn thường tiêu hao nhiên liệu nhanh hơn.", "In cores like the Sun’s, the p–p chain fuses hydrogen into helium; its strong temperature sensitivity makes massive stars consume fuel faster.", "在太阳这样的恒星核心，p–p 链把氢聚变为氦；速率对温度非常敏感，因此大质量恒星通常更快消耗燃料。", "太陽のような星の核ではp–pチェーンが水素をヘリウムに融合します。温度依存性が強いため、大質量星は一般に燃料を速く消費します。", "태양 같은 별의 핵에서 p–p 사슬은 수소를 헬륨으로 융합합니다. 온도 의존성이 커서 질량이 큰 별은 보통 연료를 더 빨리 소모합니다.", "Dans les cœurs comme celui du Soleil, la chaîne p–p fusionne l’hydrogène en hélium ; sa forte sensibilité à la température fait consommer le carburant plus vite aux étoiles massives."],
      params: [
        { label: ["Khối lượng sao", "Stellar mass", "恒星质量", "恒星質量", "항성 질량", "Masse stellaire"], min: 0.5, max: 3, step: 0.05, value: 1, unit: "M☉", digits: 2 },
        { label: ["Nhiệt độ lõi", "Core temperature", "核心温度", "核の温度", "핵 온도", "Température du cœur"], min: 8, max: 50, step: 1, value: 15, unit: "MK", digits: 0 }
      ],
      metrics: [
        { label: ["Tốc độ phản ứng tương đối", "Relative reaction rate", "相对反应速率", "相対反応速度", "상대 반응률", "Taux de réaction relatif"], unit: "1", digits: 2, calc: function(p,v){ return Math.pow(v[1]/15,4)*Math.pow(v[0],3.5); } },
        { label: ["Thời gian sống dự kiến", "Estimated lifetime", "预计寿命", "推定寿命", "추정 수명", "Durée de vie estimée"], unit: "Ga", digits: 2, calc: function(p,v){ return 10/(Math.pow(v[0],3.5)*Math.pow(v[1]/15,4)); } },
        { label: ["Nhiên liệu còn lại xấp xỉ", "Approximate fuel remaining", "近似剩余燃料", "近似残存燃料", "근사 잔여 연료", "Carburant restant approximatif"], unit: "%", digits: 1, calc: function(p,v){ return 100*Math.max(0,1-p*Math.pow(v[0],2.5)*Math.pow(15/v[1],2)); } }
      ],
      quiz: [
        {
          question: ["Trong lõi các sao như Mặt Trời, chuỗi proton–proton chuyển hóa nguyên tố nào thành nguyên tố nào?", "In cores like the Sun’s, what does the proton–proton chain convert?"],
          options: [
            ["Hydro thành heli", "Hydrogen into helium"],
            ["Sắt thành carbon", "Iron into carbon"],
            ["Heli thành urani", "Helium into uranium"]
          ],
          answer: 0,
          explanation: ["Chuỗi p–p hợp nhất các hạt nhân hydro (proton) thành hạt nhân heli và giải phóng năng lượng.", "The p–p chain fuses hydrogen nuclei (protons) into helium nuclei, releasing energy."]
        },
        {
          question: ["Vì sao sao có khối lượng lớn hơn thường có thời gian sống ngắn hơn?", "Why do more massive stars generally have shorter lifetimes?"],
          options: [
            ["Vì chúng không có hydro", "Because they contain no hydrogen"],
            ["Vì tốc độ phản ứng nhiệt hạch tăng rất mạnh theo khối lượng và nhiệt độ lõi", "Because fusion rate increases steeply with stellar mass and core temperature"],
            ["Vì lực hấp dẫn đẩy nhiên liệu ra ngoài", "Because gravity pushes fuel outward"]
          ],
          answer: 1,
          explanation: ["Dù có nhiều nhiên liệu hơn, sao khối lượng lớn đốt nhiên liệu nhanh hơn gấp bội nên cạn nhiên liệu sớm hơn.", "Although massive stars have more fuel, they burn through it far faster, shortening their lifetime."]
        },
        {
          question: ["Thông số nhiệt độ lõi (MK) ảnh hưởng thế nào đến tốc độ phản ứng tương đối?", "How does core temperature (MK) affect the relative reaction rate?"],
          options: [
            ["Nhiệt độ tăng làm tốc độ tăng rất nhanh", "Higher temperature increases the rate steeply"],
            ["Nhiệt độ tăng làm phản ứng dừng lại", "Higher temperature stops the reaction"],
            ["Nhiệt độ không ảnh hưởng đến tốc độ", "Temperature has no effect on the rate"]
          ],
          answer: 0,
          explanation: ["Tốc độ chuỗi p–p rất nhạy với nhiệt độ (tỉ lệ lũy thừa bậc cao theo nhiệt độ lõi).", "The p–p reaction rate is strongly temperature-sensitive (scaling with a high power of core temperature)."]
        }
      ]
    },
    {
      id: "cno-cycle",
      kind: "cno",
      duration: 13000,
      title: ["Chu trình CNO", "CNO cycle", "CNO 循环", "CNOサイクル", "CNO 순환", "Cycle CNO"],
      summary: ["So sánh đóng góp của chu trình CNO ở các sao nóng, nặng hơn.", "Compare the CNO cycle’s contribution in hotter, more massive stars.", "比较 CNO 循环在更热、更大质量恒星中的贡献。", "高温で大質量な星におけるCNOサイクルの寄与を比較します。", "더 뜨겁고 무거운 별에서 CNO 순환의 기여를 비교합니다.", "Comparez la contribution du cycle CNO dans les étoiles plus chaudes et massives."],
      explanation: ["Chu trình CNO dùng carbon, nitrogen và oxygen làm xúc tác để hợp nhất hydro thành helium; nó thường trội hơn ở nhiệt độ lõi cao.", "The CNO cycle uses carbon, nitrogen, and oxygen as catalysts to fuse hydrogen into helium; it generally dominates at higher core temperatures.", "CNO 循环以碳、氮和氧为催化剂把氢聚变为氦；通常在较高核心温度下占主导。", "CNOサイクルは炭素、窒素、酸素を触媒として水素をヘリウムに融合します。一般に高い核温度で優位になります。", "CNO 순환은 탄소, 질소, 산소를 촉매로 사용해 수소를 헬륨으로 융합합니다. 일반적으로 높은 핵 온도에서 우세합니다.", "Le cycle CNO utilise carbone, azote et oxygène comme catalyseurs pour fusionner l’hydrogène en hélium ; il domine généralement aux températures centrales élevées."],
      params: [
        { label: ["Khối lượng sao", "Stellar mass", "恒星质量", "恒星質量", "항성 질량", "Masse stellaire"], min: 1, max: 20, step: 0.5, value: 2.5, unit: "M☉", digits: 1 },
        { label: ["Nhiệt độ lõi", "Core temperature", "核心温度", "核の温度", "핵 온도", "Température du cœur"], min: 10, max: 50, step: 1, value: 25, unit: "MK", digits: 0 }
      ],
      metrics: [
        { label: ["Phần năng lượng từ CNO", "CNO energy share", "CNO 能量占比", "CNOによるエネルギー割合", "CNO 에너지 비율", "Part d’énergie du cycle CNO"], unit: "%", digits: 1, calc: function(p,v){ var x=0.5*v[0]*Math.pow(v[1]/20,3); return 100*x/(1+x); } },
        { label: ["Độ sáng tương đối", "Relative luminosity", "相对光度", "相対光度", "상대 광도", "Luminosité relative"], unit: "1", digits: 2, calc: function(p,v){ return Math.pow(v[0],3.5)*Math.pow(v[1]/20,0.5); } },
        { label: ["Thời gian sống xấp xỉ", "Approximate lifetime", "近似寿命", "近似寿命", "근사 수명", "Durée de vie approximative"], unit: "Ga", digits: 2, calc: function(p,v){ return 10/(Math.pow(v[0],2.5)*Math.pow(v[1]/20,2)); } }
      ]
    },
    {
      id: "red-dwarf-life",
      kind: "red-dwarf",
      duration: 15000,
      title: ["Vòng đời sao lùn đỏ", "Red-dwarf lifetime", "红矮星寿命", "赤色矮星の寿命", "적색 왜성의 수명", "Durée de vie des naines rouges"],
      summary: ["Tìm hiểu vì sao sao lùn đỏ nhỏ có thể tiêu hao hydro chậm và sống rất lâu.", "Discover why small red dwarfs can burn hydrogen slowly and live for extremely long times.", "了解小红矮星为何能缓慢燃烧氢并拥有极长寿命。", "小さな赤色矮星が水素をゆっくり燃やし、非常に長く生きられる理由を学びます。", "작은 적색 왜성이 수소를 천천히 연소하며 매우 오래 사는 이유를 알아봅니다.", "Découvrez pourquoi les petites naines rouges brûlent lentement l’hydrogène et vivent très longtemps."],
      explanation: ["Lõi sao lùn đỏ thường đối lưu mạnh và đưa nhiên liệu mới vào tâm; độ sáng thấp giúp chúng duy trì phản ứng trong hàng nghìn tỷ năm.", "Red-dwarf cores are often strongly convective, supplying fresh fuel, while low luminosity lets them shine for hundreds of billions of years.", "红矮星核心通常有强对流并补充新燃料；低光度使它们能够持续发光数千亿年。", "赤色矮星の核は強い対流で新しい燃料を供給し、低光度のため数千億年にわたって輝きます。", "적색 왜성의 핵은 강한 대류로 새 연료를 공급하며 낮은 광도 때문에 수천억 년 동안 빛날 수 있습니다.", "Leurs cœurs fortement convectifs renouvellent le carburant et leur faible luminosité leur permet de briller pendant des centaines de milliards d’années."],
      params: [
        { label: ["Khối lượng sao", "Stellar mass", "恒星质量", "恒星質量", "항성 질량", "Masse stellaire"], min: 0.08, max: 0.6, step: 0.01, value: 0.2, unit: "M☉", digits: 2 },
        { label: ["Độ giàu kim loại", "Metallicity", "金属丰度", "金属量", "금속함량", "Métallicité"], min: 0.1, max: 4, step: 0.1, value: 2, unit: "%", digits: 1 }
      ],
      metrics: [
        { label: ["Thời gian sống dự kiến", "Estimated lifetime", "预计寿命", "推定寿命", "추정 수명", "Durée de vie estimée"], unit: "Ga", digits: 1, calc: function(p,v){ return 100/(Math.pow(v[0],2.5)*(1+0.04*(v[1]-2))); } },
        { label: ["Độ sáng tương đối", "Relative luminosity", "相对光度", "相対光度", "상대 광도", "Luminosité relative"], unit: "1", digits: 4, calc: function(p,v){ return 0.02*v[0]*v[0]/(1+0.1*(v[1]-2)); } },
        { label: ["Bán kính vùng có thể sống", "Habitable-zone distance", "宜居带距离", "ハビタブルゾーン距離", "거주 가능 영역 거리", "Distance de la zone habitable"], unit: "AU", digits: 3, calc: function(p,v){ return Math.sqrt(0.02*v[0]*v[0]/(1+0.1*(v[1]-2))); } }
      ]
    },
    {
      id: "sun-life",
      kind: "sun-life",
      duration: 13000,
      title: ["Vòng đời Mặt Trời", "Lifetime of the Sun", "太阳寿命", "太陽の寿命", "태양의 수명", "Durée de vie du Soleil"],
      summary: ["Theo dõi nhiên liệu và độ sáng của Mặt Trời trong giai đoạn dải chính.", "Track the Sun’s fuel and luminosity during its main-sequence phase.", "跟踪太阳在主序阶段的燃料与光度。", "太陽が主系列段階で使う燃料と光度を追います。", "태양이 주계열 단계에서 사용하는 연료와 광도를 추적합니다.", "Suivez le carburant et la luminosité du Soleil pendant sa séquence principale."],
      explanation: ["Mặt Trời đang hợp nhất hydro thành helium ở lõi; khi hydro cạn kiệt, nó sẽ rời dải chính và phát triển thành sao khổng lồ đỏ.", "The Sun fuses hydrogen into helium in its core; when core hydrogen runs out, it will leave the main sequence and become a red giant.", "太阳在核心把氢聚变为氦；核心氢耗尽后，它将离开主序并演化为红巨星。", "太陽は核で水素をヘリウムに融合します。核の水素が尽きると主系列を離れ、赤色巨星へ進化します。", "태양은 핵에서 수소를 헬륨으로 융합합니다. 핵의 수소가 고갈되면 주계열을 떠나 적색거성으로 진화합니다.", "Le Soleil fusionne l’hydrogène en hélium dans son cœur ; lorsque le hydrogène central s’épuise, il quittera la séquence principale et deviendra une géante rouge."],
      params: [
        { label: ["Khối lượng sao", "Stellar mass", "恒星质量", "恒星質量", "항성 질량", "Masse stellaire"], min: 0.8, max: 1.2, step: 0.01, value: 1, unit: "M☉", digits: 2 },
        { label: ["Độ giàu kim loại", "Metallicity", "金属丰度", "金属量", "금속함량", "Métallicité"], min: 0.5, max: 4, step: 0.1, value: 2, unit: "%", digits: 1 }
      ],
      metrics: [
        { label: ["Độ sáng hiện tại", "Current luminosity", "当前光度", "現在の光度", "현재 광도", "Luminosité actuelle"], unit: "1", digits: 2, calc: function(p,v){ return Math.pow(v[0],3.5)*(1-0.1*(v[1]-2)); } },
        { label: ["Thời gian dải chính", "Main-sequence lifetime", "主序寿命", "主系列の寿命", "주계열 수명", "Durée de la séquence principale"], unit: "Ga", digits: 2, calc: function(p,v){ return 10/(Math.pow(v[0],2.5)*(1-0.1*(v[1]-2))); } },
        { label: ["Thời gian còn lại xấp xỉ", "Approximate time remaining", "近似剩余时间", "近似残り時間", "근사 남은 시간", "Temps restant approximatif"], unit: "Ga", digits: 2, calc: function(p,v){ return 10*(1-p)/(Math.pow(v[0],2.5)*(1-0.1*(v[1]-2))); } }
      ]
    },
    {
      id: "supergiant-life",
      kind: "supergiant",
      duration: 14000,
      title: ["Vòng đời siêu khổng lồ", "Supergiant lifetime", "超巨星寿命", "超巨星の寿命", "초거성의 수명", "Durée de vie d’une supergéante"],
      summary: ["Xem lý do sao khối lượng lớn đốt nhiên liệu nhanh và có thể kết thúc bằng siêu tân tinh.", "Explore why massive stars consume fuel quickly and may end as supernovae.", "探索大质量恒星为何快速消耗燃料并可能以超新星结束。", "大質量星が燃料を速く消費し、超新星で終わる可能性がある理由を調べます。", "질량이 큰 별이 연료를 빨리 소모하며 초신성으로 끝날 수 있는 이유를 탐구합니다.", "Explorez pourquoi les étoiles massives consomment vite leur carburant et peuvent finir en supernova."],
      explanation: ["Khối lượng lớn làm độ sáng tăng vọt và rút ngắn tuổi thọ sao; mất khối lượng qua gió sao làm thay đổi thiên thể tàn dư cuối cùng nhưng không đảo ngược xu hướng chung.", "High mass greatly raises luminosity and shortens life; stellar winds alter the final remnant without removing the overall trend.", "大质量使光度急剧增加并缩短寿命；星风改变最终遗骸，但不改变总体趋势。", "大質量では光度が大きく増し、寿命が短くなります。恒星風は最終残骸を変えますが、全体の傾向は変わりません。", "큰 질량은 광도를 크게 높이고 수명을 줄입니다. 항성풍은 최종 잔해를 바꾸지만 전반적 경향은 유지합니다.", "Une masse élevée accroît fortement la luminosité et raccourcit la vie ; les vents stellaires modifient le reste final sans inverser la tendance générale."],
      params: [
        { label: ["Khối lượng ban đầu", "Initial mass", "初始质量", "初期質量", "초기 질량", "Masse initiale"], min: 8, max: 40, step: 0.5, value: 20, unit: "M☉", digits: 1 },
        { label: ["Tốc độ mất khối lượng", "Mass-loss rate", "质量损失率", "質量損失率", "질량 손실률", "Taux de perte de masse"], min: 1, max: 15, step: 0.5, value: 3, unit: "10⁻⁷ M☉/a", digits: 1 }
      ],
      metrics: [
        { label: ["Thời gian sống xấp xỉ", "Approximate lifetime", "近似寿命", "近似寿命", "근사 수명", "Durée de vie approximative"], unit: "Ma", digits: 1, calc: function(p,v){ return v[0]/(0.5+0.25*v[1]); } },
        { label: ["Độ sáng tương đối", "Relative luminosity", "相对光度", "相対光度", "상대 광도", "Luminosité relative"], unit: "1", digits: 2, calc: function(p,v){ return Math.pow(v[0]/20,3)*Math.pow(3/v[1],0.2); } },
        { label: ["Khối lượng cuối xấp xỉ", "Approximate final mass", "近似最终质量", "近似最終質量", "근사 최종 질량", "Masse finale approximative"], unit: "M☉", digits: 1, calc: function(p,v){ return Math.max(0,v[0]-0.1*v[1]*v[0]/(0.5+0.25*v[1])); } }
      ]
    },
    {
      id: "planetary-orbit",
      kind: "orbit",
      duration: 12000,
      title: ["Quỹ đạo hành tinh", "Planetary orbit", "行星轨道", "惑星の軌道", "행성 궤도", "Orbite planétaire"],
      summary: ["Tính chu kỳ, tốc độ quỹ đạo và tốc độ góc từ bán trục lớn cùng khối lượng ngôi sao.", "Derive orbital period, speed, and angular speed from semi-major axis and stellar mass.", "根据半长轴和恒星质量计算轨道周期、速度与角速度。", "軌道長半径と恒星質量から周期、速度、角速度を求めます。", "반장축과 항성 질량으로 궤도 주기, 속도, 각속도를 계산합니다.", "Déduisez période, vitesse orbitale et vitesse angulaire à partir du demi-grand axe et de la masse stellaire."],
      explanation: ["Định luật Kepler cho thấy quỹ đạo xa hơn có chu kỳ dài hơn và chuyển động chậm hơn; mô hình này giả định quỹ đạo tròn quanh một ngôi sao.", "Kepler’s law shows that more distant orbits take longer and move more slowly; this model assumes a circular orbit around one star.", "开普勒定律表明更远的轨道周期更长、运动更慢；该模型假设围绕单颗恒星的圆轨道。", "ケプラーの法則では、遠い軌道ほど周期が長く動きが遅くなります。このモデルは一つの恒星を回る円軌道を仮定します。", "케플러 법칙에 따르면 먼 궤도는 주기가 길고 움직임이 느립니다. 이 모델은 한 별 주위의 원 궤도를 가정합니다.", "La loi de Kepler montre que les orbites plus lointes ont une période plus longue et une vitesse plus faible ; le modèle suppose une orbite circulaire autour d’une étoile."],
      params: [
        { label: ["Bán trục lớn", "Semi-major axis", "半长轴", "軌道長半径", "반장축", "Demi-grand axe"], min: 0.2, max: 5, step: 0.05, value: 1, unit: "AU", digits: 2 },
        { label: ["Khối lượng ngôi sao", "Stellar mass", "恒星质量", "恒星質量", "항성 질량", "Masse stellaire"], min: 0.5, max: 2, step: 0.05, value: 1, unit: "M☉", digits: 2 }
      ],
      metrics: [
        { label: ["Chu kỳ quỹ đạo", "Orbital period", "轨道周期", "軌道周期", "궤도 주기", "Période orbitale"], unit: "a", digits: 2, calc: function(p,v){ return Math.sqrt(v[0]*v[0]*v[0]/v[1]); } },
        { label: ["Tốc độ quỹ đạo", "Orbital speed", "轨道速度", "軌道速度", "궤도 속도", "Vitesse orbitale"], unit: "km/s", digits: 2, calc: function(p,v){ return 29.78*Math.sqrt(v[1]/v[0]); } },
        { label: ["Tốc độ góc", "Angular speed", "角速度", "角速度", "각속도", "Vitesse angulaire"], unit: "°/a", digits: 2, calc: function(p,v){ return 360/Math.sqrt(v[0]*v[0]*v[0]/v[1]); } }
      ]
    },
    {
      id: "kepler-laws",
      kind: "kepler",
      duration: 12000,
      title: ["Các định luật Kepler", "Kepler’s laws", "开普勒定律", "ケプラーの法則", "케플러 법칙", "Lois de Kepler"],
      summary: ["Biến đổi độ lệch tâm để thấy điểm gần và xa Mặt Trời cùng chu kỳ quỹ đạo.", "Change eccentricity to see perihelion, aphelion, and orbital period.", "改变偏心率以观察近日点、远日点和轨道周期。", "離心率を変えて近日点、遠日点、軌道周期を観察します。", "이심률을 바꾸며 근일점, 원일점, 궤도 주기를 살펴봅니다.", "Faites varier l’excentricité pour observer le périhélie, l’aphélie et la période orbitale."],
      explanation: ["Quỹ đạo elip có Mặt Trời nằm ở một tiêu điểm; bán kính vectơ quét các diện tích bằng nhau trong những khoảng thời gian bằng nhau, nên hành tinh đi nhanh hơn khi ở gần Mặt Trời.", "An elliptical orbit has the Sun at one focus; equal areas are swept in equal times, so a planet moves faster near the Sun.", "椭圆轨道的一个焦点是太阳；相同时间扫过相同面积，因此行星在靠近太阳时运动更快。", "楕円軌道の一つの焦点が太陽です。同じ時間で掃く面積は等しく、惑星は太陽に近いほど速く動きます。", "타원 궤도의 한 초점은 태양입니다. 같은 시간에 훑는 면적은 같으므로 행성은 태양에 가까울수록 빠르게 움직입니다.", "Une orbite elliptique place le Soleil à un foyer ; des aires égales sont balayées en des temps égaux, donc la planète va plus vite près du Soleil."],
      params: [
        { label: ["Bán trục lớn", "Semi-major axis", "半长轴", "軌道長半径", "반장축", "Demi-grand axe"], min: 0.2, max: 5, step: 0.05, value: 1, unit: "AU", digits: 2 },
        { label: ["Độ lệch tâm", "Eccentricity", "偏心率", "離心率", "이심률", "Excentricité"], min: 0, max: 0.8, step: 0.01, value: 0.2, unit: "1", digits: 2 }
      ],
      metrics: [
        { label: ["Chu kỳ quỹ đạo", "Orbital period", "轨道周期", "軌道周期", "궤도 주기", "Période orbitale"], unit: "a", digits: 2, calc: function(p,v){ return Math.sqrt(Math.pow(v[0],3)); } },
        { label: ["Khoảng cách cận nhật", "Perihelion distance", "近日点距离", "近日点距離", "근일점 거리", "Distance au périhélie"], unit: "AU", digits: 2, calc: function(p,v){ return v[0]*(1-v[1]); } },
        { label: ["Khoảng cách xa nhất", "Aphelion distance", "远日点距离", "遠日点距離", "원일점 거리", "Distance à l’aphélie"], unit: "AU", digits: 2, calc: function(p,v){ return v[0]*(1+v[1]); } }
      ]
    },
    {
      id: "cosmic-velocities",
      kind: "cosmic",
      duration: 11000,
      title: ["Vận tốc thoát và các vận tốc vũ trụ", "Escape velocity and cosmic velocities", "逃逸速度与宇宙速度", "脱出速度と宇宙速度", "탈출 속도와 우주 속도", "Vitesse de libération et vitesses cosmiques"],
      summary: ["So sánh vận tốc vào quỹ đạo, vận tốc thoát khỏi hành tinh và vận tốc thoát khỏi Mặt Trời từ bề mặt Trái Đất.", "Compare orbital, planetary escape, and solar-system escape speeds from Earth’s surface.", "比较从地球表面进入轨道、逃离行星和逃离太阳系所需的速度。", "地球表面から軌道に入る速度、惑星から脱出する速度、太陽系から脱出する速度を比較します。", "지구 표면에서 궤도 진입, 행성 탈출, 태양계 탈출에 필요한 속도를 비교합니다.", "Comparez les vitesses de mise en orbite, de libération planétaire et d’évasion du Système solaire depuis la surface terrestre."],
      explanation: ["Bình phương vận tốc thoát tỉ lệ thuận với khối lượng và tỉ lệ nghịch với bán kính. Vận tốc vũ trụ I ứng với quỹ đạo tròn thấp, II để thoát khỏi hành tinh và III để rời Hệ Mặt Trời khi bỏ qua lực cản khí quyển cùng trợ lực hấp dẫn.", "Escape speed squared scales with mass and inversely with radius. Cosmic velocity I reaches low orbit, II escapes the planet, and III escapes the Sun, ignoring atmospheric drag and gravity assists.", "逃逸速度的平方与质量成正比、与半径成反比。第一宇宙速度进入低轨道，第二宇宙速度逃离行星，第三宇宙速度逃离太阳，均忽略大气阻力和引力助推。", "脱出速度の二乗は質量に比例し、半径に反比例します。第一宇宙速度は低軌道、第二は惑星からの脱出、第三は太陽からの脱出に対応し、大気抵抗や重力アシストは無視します。", "탈출 속도의 제곱은 질량에 비례하고 반지름에 반비례합니다. 제1 우주 속도는 저궤도, 제2는 행성 탈출, 제3은 태양 탈출에 해당하며 대기 저항과 중력 도움은 무시합니다.", "Le carré de la vitesse de libération est proportionnel à la masse et inversement proportionnel au rayon. La première vitesse cosmique atteint l’orbite basse, la deuxième libère la planète et la troisième échappe au Soleil, sans traînée ni assistance gravitationnelle."],
      params: [
        { label: ["Khối lượng hành tinh", "Planet mass", "行星质量", "惑星質量", "행성 질량", "Masse de la planète"], min: 0.1, max: 10, step: 0.05, value: 1, unit: "M⊕", digits: 2 },
        { label: ["Bán kính hành tinh", "Planet radius", "行星半径", "惑星半径", "행성 반지름", "Rayon de la planète"], min: 0.5, max: 2, step: 0.05, value: 1, unit: "R⊕", digits: 2 }
      ],
      metrics: [
        { label: ["Vận tốc vũ trụ thứ nhất", "First cosmic velocity", "第一宇宙速度", "第一宇宙速度", "제1 우주 속도", "Première vitesse cosmique"], unit: "km/s", digits: 2, calc: function(p,v){ return 7.91*Math.sqrt(v[0]/v[1]); } },
        { label: ["Vận tốc thoát · vũ trụ II", "Escape speed · cosmic II", "逃逸速度 · 第二宇宙速度", "脱出速度 · 第二宇宙速度", "탈출 속도 · 제2 우주 속도", "Vitesse de libération · cosmique II"], unit: "km/s", digits: 2, calc: function(p,v){ return 11.19*Math.sqrt(v[0]/v[1]); } },
        { label: ["Vận tốc vũ trụ thứ ba", "Third cosmic velocity", "第三宇宙速度", "第三宇宙速度", "제3 우주 속도", "Troisième vitesse cosmique"], unit: "km/s", digits: 2, calc: function(p,v){ var e=11.19*Math.sqrt(v[0]/v[1]); return Math.sqrt(e*e+42.1*42.1); } }
      ]
    },
    {
      id: "tides",
      kind: "tides",
      duration: 12000,
      title: ["Thủy triều", "Tides", "潮汐", "潮汐", "조석", "Marées"],
      summary: ["Xem khối lượng và khoảng cách vệ tinh tác động đến lực thủy triều và biên độ nước lên.", "See how satellite mass and distance affect tidal force and tidal range.", "观察卫星质量和距离如何影响潮汐力与潮差。", "衛星の質量と距離が潮汐力と潮差に与える影響を示します。", "위성 질량과 거리가 조석력과 조차에 미치는 영향을 살펴봅니다.", "Observez comment la masse et la distance du satellite influencent la force et l’amplitude des marées."],
      explanation: ["Lực thủy triều thay đổi theo khoảng cách lũy thừa ba; Mặt Trăng gây triều mạnh hơn Mặt Trời vì tuy nhỏ hơn nhưng ở gần Trái Đất hơn nhiều.", "Tidal force varies with inverse distance cubed; the Moon dominates over the Sun because it is much closer despite its smaller mass.", "潮汐力随距离的三次方反比变化；月球虽小，但因离地球近得多，潮汐作用强于太阳。", "潮汐力は距離の三乗に反比例します。月は質量が小さくても地球に近いため、太陽より強く潮汐を起こします。", "조석력은 거리의 세제곱에 반비례합니다. 달은 질량이 작지만 지구에 훨씬 가까워 태양보다 조석을 강하게 일으킵니다.", "La force de marée varie comme l’inverse du cube de la distance ; la Lune domine le Soleil car elle est beaucoup plus proche malgré sa faible masse."],
      params: [
        { label: ["Khối lượng vệ tinh", "Satellite mass", "卫星质量", "衛星質量", "위성 질량", "Masse du satellite"], min: 0.005, max: 0.05, step: 0.001, value: 0.0123, unit: "M⊕", digits: 4 },
        { label: ["Khoảng cách vệ tinh", "Satellite distance", "卫星距离", "衛星距離", "위성 거리", "Distance du satellite"], min: 20, max: 80, step: 0.5, value: 60.3, unit: "R⊕", digits: 1 }
      ],
      metrics: [
        { label: ["Biên độ thủy triều xấp xỉ", "Approximate tidal range", "近似潮差", "近似潮差", "근사 조차", "Amplitude approximative des marées"], unit: "m", digits: 2, calc: function(p,v){ return 0.55*(v[0]/0.0123)*Math.pow(60.3/v[1],3); } },
        { label: ["Lực thủy triều so với Mặt Trăng", "Tidal force relative to Moon", "相对于月球的潮汐力", "月に対する潮汐力", "달 대비 조석력", "Force de marée relative à la Lune"], unit: "1", digits: 2, calc: function(p,v){ return (v[0]/0.0123)*Math.pow(60.3/v[1],3); } },
        { label: ["Mực nước trong chu kỳ", "Water level in cycle", "周期内水位", "周期内の水位", "주기 내 수위", "Niveau d’eau dans le cycle"], unit: "m", digits: 2, calc: function(p,v){ return 0.55*(v[0]/0.0123)*Math.pow(60.3/v[1],3)*Math.sin(2*Math.PI*p); } }
      ]
    },
    {
      id: "eclipses",
      kind: "eclipses",
      duration: 12000,
      title: ["Nhật thực và nguyệt thực", "Solar and lunar eclipses", "日食与月食", "日食と月食", "일식과 월식", "Éclipses solaires et lunaires"],
      summary: ["Dùng mô hình đĩa tròn để thấy sự chồng lấn tạo nhật thực Mặt Trời.", "Use a circular-disc model to explore the overlap that produces a solar eclipse.", "用圆盘模型展示形成日食的遮挡重叠。", "円盤モデルで日食を生む重なりを調べます。", "원반 모델로 일식을 만드는 겹침을 살펴봅니다.", "Utilisez un modèle de disques circulaires pour explorer le recouvrement produisant une éclipse solaire."],
      explanation: ["Khi Mặt Trăng che một phần Mặt Trời sẽ xảy ra nhật thực; nguyệt thực xảy ra khi Trái Đất che bóng lên Mặt Trăng và cần hình học khác.", "A solar eclipse occurs when the Moon covers part of the Sun; a lunar eclipse uses different geometry as Earth’s shadow falls on the Moon.", "月球遮住太阳的一部分时发生日食；月食时地球影子落在月球上，需要不同的几何模型。", "月が太陽の一部を隠すと日食になります。月食は地球の影が月に落びるため、別の幾何モデルが必要です。", "달이 태양의 일부를 가리면 일식이 발생합니다. 월식은 지구의 그림자가 달에 떨어지므로 다른 기하 모델이 필요합니다.", "Une éclipse solaire se produit lorsque la Lune couvre une partie du Soleil ; une éclipse lunaire suit une autre géométrie, avec l’ombre de la Terre sur la Lune."],
      params: [
        { label: ["Đường kính góc Mặt Trời", "Solar angular diameter", "太阳角直径", "太陽の角直径", "태양 각지름", "Diamètre angulaire du Soleil"], min: 28, max: 34, step: 0.1, value: 32, unit: "′", digits: 1 },
        { label: ["Độ lệch tâm góc", "Angular center separation", "角中心间距", "中心の角距離", "중심 각거리", "Séparation angulaire des centres"], min: 0, max: 65, step: 0.5, value: 4, unit: "′", digits: 1 }
      ],
      metrics: [
        { label: ["Diện tích Mặt Trời bị che", "Solar area obscured", "被遮挡的太阳面积", "隠れた太陽の面積", "가려진 태양 면적", "Surface solaire occultée"], unit: "%", digits: 1, calc: function(p,v){ var r=v[0]/2,s=15.5,d=v[1],a; if(d>=r+s){a=0;}else if(d<=Math.abs(r-s)){a=Math.PI*Math.min(r,s)*Math.min(r,s);}else{a=r*r*Math.acos((d*d+r*r-s*s)/(2*d*r))+s*s*Math.acos((d*d+s*s-r*r)/(2*d*s))-0.5*Math.sqrt((-d+r+s)*(d+r-s)*(d-r+s)*(d+r+s));} return 100*a/(Math.PI*r*r); } },
        { label: ["Ánh sáng Mặt Trời còn lại", "Remaining sunlight", "剩余太阳光", "残存する太陽光", "남은 햇빛", "Lumière solaire restante"], unit: "%", digits: 1, calc: function(p,v){ var r=v[0]/2,s=15.5,d=v[1],a; if(d>=r+s){a=0;}else if(d<=Math.abs(r-s)){a=Math.PI*Math.min(r,s)*Math.min(r,s);}else{a=r*r*Math.acos((d*d+r*r-s*s)/(2*d*r))+s*s*Math.acos((d*d+s*s-r*r)/(2*d*s))-0.5*Math.sqrt((-d+r+s)*(d+r-s)*(d-r+s)*(d+r+s));} return 100*(1-a/(Math.PI*r*r)); } },
        { label: ["Thời lượng pha cực đại", "Central eclipse duration", "中心食持续时间", "中心食の持続時間", "중심 일식 지속 시간", "Durée de l’éclipse centrale"], unit: "min", digits: 1, calc: function(p,v){ var r=v[0]/2,s=15.5,d=v[1]; if(d>=r+s){return 0;} if(d===0){return 8*s;} var off=(d*d+s*s-r*r)/(2*d); if(Math.abs(off)>=s){return 0;} return 8*Math.sqrt(s*s-off*off); } }
      ]
    },
    {
      id: "spectral-class",
      kind: "spectrum",
      duration: 11000,
      title: ["Phân loại quang phổ", "Spectral classification", "光谱分类", "スペクトル分類", "스펙트럼 분류", "Classification spectrale"],
      summary: ["Liên hệ nhiệt độ bề mặt, độ sáng và bán kính với các lớp quang phổ O B A F G K M.", "Relate surface temperature, luminosity, and radius to the O B A F G K M spectral classes.", "联系表面温度、光度和半径与 O B A F G K M 光谱类型。", "表面温度、光度、半径をO B A F G K Mのスペクトル型と関連付けます。", "표면 온도, 광도, 반지름을 O B A F G K M 분광형과 연결합니다.", "Reliez température de surface, luminosité et rayon aux classes spectrales O B A F G K M."],
      explanation: ["Nhiệt độ bề mặt quyết định kiểu vạch quang phổ chính, còn độ sáng cùng nhiệt độ cho phép suy ra bán kính; lớp M bao gồm nhiều sao lùn.", "Surface temperature mainly sets spectral features, while luminosity and temperature together constrain radius; class M includes many dwarf stars.", "表面温度主要决定光谱特征，而光度与温度共同约束半径；M 型包含许多矮星。", "表面温度が主にスペクトル特徴を決め、光度と温度から半径を推定します。M型には多くの矮星が含まれます。", "표면 온도가 주로 스펙트럼 특징을 정하고 광도와 온도로 반지름을 추정합니다. M형에는 많은 왜성이 포함됩니다.", "La température de surface détermine surtout les caractéristiques spectrales ; luminosité et température contraignent le rayon, et la classe M comprend de nombreuses naines."],
      params: [
        { label: ["Nhiệt độ bề mặt", "Surface temperature", "表面温度", "表面温度", "표면 온도", "Température de surface"], min: 2500, max: 40000, step: 100, value: 5772, unit: "K", digits: 0 },
        { label: ["Log độ sáng so với Mặt Trời", "Log luminosity relative to Sun", "相对太阳的光度对数", "太陽に対する光度の対数", "태양 대비 광도 로그", "Logarithme de luminosité solaire"], min: -3, max: 6, step: 0.1, value: 0, unit: "lg", digits: 1 }
      ],
      metrics: [
        { label: ["Chỉ số lớp quang phổ", "Spectral-class index", "光谱类型指数", "スペクトル型指数", "스펙트럼형 지수", "Indice de classe spectrale"], unit: "1", digits: 0, calc: function(p,v){ if(v[0]>=30000){return 0;} if(v[0]>=10000){return 1;} if(v[0]>=7500){return 2;} if(v[0]>=6000){return 3;} if(v[0]>=5200){return 4;} if(v[0]>=3700){return 5;} return 6; } },
        { label: ["Độ sáng tuyệt đối", "Absolute magnitude", "绝对星等", "絶対等級", "절대 등급", "Magnitude absolue"], unit: "mag", digits: 2, calc: function(p,v){ return 4.83-2.5*v[1]; } },
        { label: ["Bán kính sao", "Stellar radius", "恒星半径", "恒星半径", "항성 반지름", "Rayon stellaire"], unit: "R☉", digits: 2, calc: function(p,v){ return Math.pow(10,v[1]/2)*Math.pow(5772/v[0],2); } }
      ]
    },
    {
      id: "hertzsprung-russell",
      kind: "hr",
      duration: 12000,
      title: ["Sơ đồ Hertzsprung–Russell", "Hertzsprung–Russell diagram", "赫罗图", "ハートッズプルング–ラッセル図", "헤르츠스프룽–러셀 도표", "Diagramme de Hertzsprung–Russell"],
      summary: ["Đặt sao theo nhiệt độ và độ sáng để nhận diện dải chính, khổng lồ và sao lùn.", "Place stars by temperature and luminosity to identify main-sequence, giant, and dwarf regions.", "按温度和光度放置恒星，以识别主序、巨星和矮星区域。", "温度と光度で星を配置し、主系列、巨星、矮星の領域を識別します。", "온도와 광도로 별을 배치해 주계열, 거성, 왜성 영역을 구분합니다.", "Placez les étoiles selon température et luminosité pour repérer la séquence principale, les géantes et les naines."],
      explanation: ["Trục nhiệt độ thường đảo từ nóng sang lạnh; vị trí trên sơ đồ cho thấy bán kính và giai đoạn tiến hóa tương đối của sao.", "The temperature axis usually runs from hot to cold; position on the diagram reveals relative radius and evolutionary state.", "温度轴通常从热到冷排列；星在图上的位置揭示相对半径和演化阶段。", "温度軸は通常、高温から低温へ並びます。図上の位置から相対半径と進化段階が分かります。", "온도축은 보통 뜨거운 별에서 차가운 별 순서입니다. 도표상 위치에서 상대 반지름과 진화 단계를 알 수 있습니다.", "L’axe des températures va généralement du chaud au froid ; la position révèle le rayon relatif et l’état évolutif."],
      params: [
        { label: ["Nhiệt độ hiệu dụng", "Effective temperature", "有效温度", "有効温度", "유효 온도", "Température effective"], min: 2500, max: 40000, step: 100, value: 5772, unit: "K", digits: 0 },
        { label: ["Log độ sáng so với Mặt Trời", "Log luminosity relative to Sun", "相对太阳的光度对数", "太陽に対する光度の対数", "태양 대비 광도 로그", "Logarithme de luminosité solaire"], min: -3, max: 6, step: 0.1, value: 0, unit: "lg", digits: 1 }
      ],
      metrics: [
        { label: ["Độ sáng tuyệt đối", "Absolute magnitude", "绝对星等", "絶対等級", "절대 등급", "Magnitude absolue"], unit: "mag", digits: 2, calc:function(p,v){ return 4.83-2.5*v[1]; } },
        { label: ["Bán kính sao", "Stellar radius", "恒星半径", "恒星半径", "항성 반지름", "Rayon stellaire"], unit: "R☉", digits: 2, calc:function(p,v){ return Math.pow(10,v[1]/2)*Math.pow(5772/v[0],2); } },
        { label: ["Tỷ lệ so với dải chính", "Ratio to main sequence", "相对于主序的比值", "主系列に対する比", "주계열 대비 비율", "Rapport à la séquence principale"], unit: "1", digits: 2, calc:function(p,v){ return Math.pow(10,v[1])/Math.pow(v[0]/5772,5.5); } }
      ]
    },
    {
      id: "doppler-shift",
      kind: "doppler",
      duration: 11000,
      title: ["Dịch Doppler", "Doppler shift", "多普勒频移", "ドップラー偏移", "도플러 이동", "Décalage Doppler"],
      summary: ["Quan sát bước sóng dịch chuyển khi nguồn ánh sáng tiến về hoặc ra xa.", "Observe wavelength shifts as a light source moves toward or away from the observer.", "观察光源靠近或远离时波长的变化。", "光源が観測者に近づく、遠ざかる際の波長変化を観察します。", "광원이 관측자에게 가까워지거나 멀어질 때 파장 이동을 살펴봅니다.", "Observez le décalage de longueur d’onde lorsqu’une source lumineuse s’approche ou s’éloigne."],
      explanation: ["Nguồn tiến về tạo dịch xanh với bước sóng ngắn hơn, nguồn ra xa tạo dịch đỏ; hệ số v/c liên hệ chuyển động tương đối theo mô hình không tương đối hẹp.", "Approaching motion produces a blue shift and shorter wavelength, while recession produces a red shift; v/c expresses relative motion in the low-speed model.", "靠近产生蓝移和更短波长，远离产生红移；v/c 在低速模型中表示相对运动。", "近づく運動は青方偏移と短い波長を生み、遠ざかる運動は赤方偏移を生みます。v/cは低速モデルの相対運動を表します。", "접근 운동은 청색 이동과 짧은 파장을 만들고 후퇴 운동은 적색 이동을 만듭니다. v/c는 저속 모델의 상대 운동을 나타냅니다.", "L’approche produit un décalage vers le bleu et une longueur d’onde plus courte, l’éloignement un décalage vers le rouge ; v/c exprime le mouvement relatif dans le modèle non relativiste."],
      params: [
        { label: ["Vận tốc xuyên tâm", "Radial velocity", "径向速度", "視線速度", "시선 속도", "Vitesse radiale"], min: -300, max: 300, step: 1, value: 50, unit: "km/s", digits: 0 },
        { label: ["Bước sóng lúc nghỉ", "Rest wavelength", "静止波长", "静止波長", "정지 파장", "Longueur d’onde au repos"], min: 300, max: 1000, step: 1, value: 500, unit: "nm", digits: 0 }
      ],
      metrics: [
        { label: ["Bước sóng quan sát", "Observed wavelength", "观测波长", "観測波長", "관측 파장", "Longueur d’onde observée"], unit: "nm", digits: 2, calc:function(p,v){ return v[1]*(1+v[0]/299792.458); } },
        { label: ["Hệ số dịch z", "Redshift z", "红移 z", "赤方偏移 z", "적색편이 z", "Décalage z"], unit: "1", digits: 6, calc:function(p,v){ return v[0]/299792.458; } },
        { label: ["Độ dịch bước sóng", "Wavelength shift", "波长位移", "波長のずれ", "파장 이동", "Décalage de longueur d’onde"], unit: "nm", digits: 3, calc:function(p,v){ return v[1]*v[0]/299792.458; } }
      ]
    },
    {
      id: "exoplanet-transit",
      kind: "transit",
      duration: 12000,
      title: ["Quá cảnh ngoại hành tinh", "Exoplanet transit", "系外行星凌星", "系外惑星のトランジット", "외계 행성 통과", "Transit d’une exoplanète"],
      summary: ["Ước tính độ sâu, thời gian và tốc độ quá cảnh từ kích thước sao, hành tinh và chu kỳ.", "Estimate transit depth, duration, and speed from stellar size, planet size, and period.", "根据恒星大小、行星大小和周期估算凌星深度、时长和速度。", "恒星と惑星の大きさ、周期からトランジットの深さ、持続時間、速度を推定します。", "별과 행성의 크기, 주기로 통과 깊이, 지속 시간, 속도를 추정합니다.", "Estimez profondeur, durée et vitesse du transit à partir des tailles de l’étoile, de la planète et de la période."],
      explanation: ["Khi hành tinh đi qua phía trước sao, một phần ánh sáng bị chặn; độ sâu tỷ lệ với tỷ lệ diện tích bán kính và thời gian phụ thuộc quỹ đạo.", "A planet crossing in front of a star blocks some light; depth scales with squared radius ratio and duration depends on the orbit.", "行星经过恒星前方时遮挡部分光线；深度与半径比的平方成正比，时长取决于轨道。", "惑星が星の前を横切ると光の一部が遮られます。深さは半径比の二乗に比例し、持続時間は軌道に依存します。", "행성이 별 앞을 지나면 일부 빛을 가립니다. 깊이는 반지름 비의 제곱에 비례하고 지속 시간은 궤도에 따라 달라집니다.", "Une planète passant devant une étoile bloque une partie de sa lumière ; la profondeur suit le carré du rapport des rayons et la durée dépend de l’orbite."],
      params: [
        { label: ["Bán kính sao", "Stellar radius", "恒星半径", "恒星半径", "항성 반지름", "Rayon de l’étoile"], min: 0.5, max: 2, step: 0.05, value: 1, unit: "R☉", digits: 2 },
        { label: ["Bán kính hành tinh", "Planet radius", "行星半径", "惑星半径", "행성 반지름", "Rayon de la planète"], min: 0.1, max: 2, step: 0.05, value: 1, unit: "R_J", digits: 2 },
        { label: ["Chu kỳ quỹ đạo", "Orbital period", "轨道周期", "軌道周期", "궤도 주기", "Période orbitale"], min: 1, max: 500, step: 1, value: 10, unit: "d", digits: 0 }
      ],
      metrics: [
        { label: ["Độ sâu quá cảnh", "Transit depth", "凌星深度", "トランジットの深さ", "통과 깊이", "Profondeur du transit"], unit: "ppm", digits: 0, calc:function(p,v){ return 1e6*Math.pow(0.10045*v[1]/v[0],2); } },
        { label: ["Thời gian quá cảnh", "Transit duration", "凌星时长", "トランジットの持続時間", "통과 지속 시간", "Durée du transit"], unit: "h", digits: 2, calc:function(p,v){ var au=Math.pow(v[2]/365.25,2/3); var ar=au/0.00465047; var ratio=(v[0]+0.10045*v[1])/ar; return v[2]*24/Math.PI*Math.asin(Math.min(0.999,ratio)); } },
        { label: ["Tốc độ quỹ đạo", "Orbital speed", "轨道速度", "軌道速度", "궤도 속도", "Vitesse orbitale"], unit: "km/s", digits: 2, calc:function(p,v){ var au=Math.pow(v[2]/365.25,2/3); return 2*Math.PI*au*149597870.7/(v[2]*86400); } }
      ]
    },
    {
      id: "black-hole-lensing",
      kind: "blackhole",
      duration: 13000,
      title: ["Thấu kính hấp dẫn lỗ đen", "Black-hole gravitational lensing", "黑洞引力透镜", "ブラックホールの重力レンズ", "블랙홀 중력 렌즈", "Lentille gravitationnelle d’un trou noir"],
      summary: ["Biểu diễn góc Einstein, độ phóng đại và khoảng cách ảnh khi ánh sáng đi qua gần lỗ đen.", "Illustrate Einstein angle, magnification, and image separation as light passes near a black hole.", "展示光线经过黑洞附近时的爱因斯坦角、放大率和像间距。", "ブラックホール近くを通過する光のアインシュタイン角、倍率、像の間隔を示します。", "블랙홀 근처를 지나는 빛의 아인슈타인 각, 배율, 상 간격을 보여 줍니다.", "Illustrez l’angle d’Einstein, le grossissement et la séparation des images lorsque la lumière passe près d’un trou noir."],
      explanation: ["Khối lượng làm cong không–thời gian và lệch ánh sáng; mô hình thấu kính điểm giả định nguồn, thấu kính và quan sát viên thẳng hàng gần đúng.", "Mass curves spacetime and deflects light; the point-lens model assumes nearly perfect source, lens, and observer alignment.", "质量使时空弯曲并偏折光线；点透镜模型假设光源、透镜和观测者近乎完全对齐。", "質量は時空を曲げ、光を偏向させます。点レンズモデルは光源、レンズ、観測者がほぼ一直線に並ぶと仮定します。", "질량은 시공간을 휘게 하고 빛을 굽힙니다. 점 렌즈 모델은 광원, 렌즈, 관측자가 거의 일직선에 있다고 가정합니다.", "La masse courbe l’espace-temps et dévie la lumière ; le modèle ponctuel suppose un alignement presque parfait entre source, lentille et observateur."],
      params: [
        { label: ["Khối lượng lỗ đen", "Black-hole mass", "黑洞质量", "ブラックホール質量", "블랙홀 질량", "Masse du trou noir"], min: 1, max: 100, step: 1, value: 10, unit: "M☉", digits: 0 },
        { label: ["Khoảng cách đến nguồn", "Distance to source", "到光源的距离", "光源までの距離", "광원까지 거리", "Distance à la source"], min: 1, max: 100, step: 1, value: 10, unit: "kpc", digits: 0 },
        { label: ["Độ lệch tâm tính theo θE", "Impact parameter in θE", "以 θE 为单位的碰撞参数", "θE単位の衝突係数", "θE 단위 충돌 매개변수", "Paramètre d’impact en θE"], min: 0.1, max: 2.5, step: 0.05, value: 0.5, unit: "θE", digits: 2 }
      ],
      metrics: [
        { label: ["Góc Einstein", "Einstein angle", "爱因斯坦角", "アインシュタイン角", "아인슈타인 각", "Angle d’Einstein"], unit: "mas", digits: 3, calc:function(p,v){ var m=v[0]*1.98847e30; var d=v[1]*3.085677581e19; return Math.sqrt(4*6.6743e-11*m/(299792458*299792458*d))*206264806.247; } },
        { label: ["Độ phóng đại", "Magnification", "放大率", "倍率", "배율", "Grossissement"], unit: "1", digits: 2, calc:function(p,v){ var u=v[2]; return (u*u+2)/(u*Math.sqrt(u*u+4)); } },
        { label: ["Khoảng cách giữa hai ảnh", "Image separation", "两像间距", "二つの像の間隔", "두 상 간격", "Séparation des images"], unit: "mas", digits: 3, calc:function(p,v){ var m=v[0]*1.98847e30; var d=v[1]*3.085677581e19; var te=Math.sqrt(4*6.6743e-11*m/(299792458*299792458*d))*206264806.247; return te*Math.sqrt(v[2]*v[2]+4); } }
      ]
    }
  ],
  earth: [
    {
      id: "earth-layers",
      kind: "layers",
      duration: 12000,
      title: ["Các lớp của Trái Đất", "Earth’s layers", "地球圈层", "地球の層", "지구의 층", "Couches de la Terre"],
      summary: ["Khoan từ bề mặt vào tâm Trái Đất và theo dõi nhiệt độ, áp suất cùng mật độ thay đổi theo độ sâu.", "Drill from the surface to Earth’s center and track temperature, pressure, and density with depth.", "从地表钻到地心，观察温度、压力和密度随深度的变化。", "地表から地中へ進み、深さに応じた温度・圧力・密度の変化を調べます。", "지표에서 지구 중심까지 탐구하며 깊이에 따른 온도, 압력, 밀도 변화를 관찰합니다.", "Descendez de la surface au centre de la Terre et observez les variations de température, pression et densité."],
      explanation: ["Vỏ, manti, lõi ngoài và lõi trong có thành phần và trạng thái vật chất khác nhau. Áp suất, nhiệt độ và mật độ tăng theo độ sâu; các giá trị trong mô hình là xấp xỉ để so sánh xu hướng.", "The crust, mantle, outer core, and inner core differ in composition and physical state. Pressure, temperature, and density increase with depth; modeled values are approximate and intended for comparing trends.", "地壳、地幔、外核和内核的成分与物态不同。压力、温度和密度随深度增加；模型数值为近似值，用于比较趋势。", "地殻、マントル、外核、内核は組成と物質状態が異なります。圧力、温度、密度は深さとともに増し、モデルの値は傾向比較用の近似値です。", "지각, 맨틀, 외핵, 내핵은 조성과 물리적 상태가 다릅니다. 압력, 온도, 밀도는 깊이에 따라 증가하며 모델 값은 경향 비교용 근사값입니다.", "La croûte, le manteau, le noyau externe et le noyau interne diffèrent par leur composition et leur état. Pression, température et densité augmentent avec la profondeur ; les valeurs du modèle sont approximatives."],
      params: [
        { label: ["Khoan sâu vào lòng đất", "Drill depth", "钻入地球深度", "掘削深度", "굴착 깊이", "Profondeur de forage"], min: 0, max: 6371, step: 1, value: 100, unit: "km", digits: 0 },
        { label: ["Gradient địa nhiệt", "Geothermal gradient", "地温梯度", "地温勾配", "지온 구배", "Gradient géothermique"], min: 10, max: 40, step: 1, value: 25, unit: "°C/km", digits: 0 }
      ],
      metrics: [
        { label: ["Áp suất xấp xỉ", "Approximate pressure", "近似压力", "近似圧力", "근사 압력", "Pression approximative"], unit: "GPa", digits: 1, calc:function(p,v){ return earthProfileAt(v[0], v[1]).pressure; } },
        { label: ["Nhiệt độ xấp xỉ", "Approximate temperature", "近似温度", "近似温度", "근사 온도", "Température approximative"], unit: "°C", digits: 0, calc:function(p,v){ return earthProfileAt(v[0], v[1]).temperature; } },
        { label: ["Mật độ xấp xỉ", "Approximate density", "近似密度", "近似密度", "근사 밀도", "Densité approximative"], unit: "g/cm³", digits: 2, calc:function(p,v){ return earthProfileAt(v[0], v[1]).density; } }
      ]
    },
    {
      id: "mantle-convection",
      kind: "convection",
      duration: 13000,
      title: ["Đối lưu manti", "Mantle convection", "地幔对流", "マントル対流", "맨틀 대류", "Convection du manteau"],
      summary: ["Xem chênh lệch nhiệt độ và độ nhớt chi phối số Rayleigh cùng tốc độ đối lưu.", "See how temperature contrast and viscosity govern Rayleigh number and convection speed.", "观察温差和黏度如何控制瑞利数与对流速度。", "温度差と粘性がレイリー数と対流速度を左右する様子を示します。", "온도 차와 점도가 레일리 수와 대류 속도를 좌우하는 것을 살펴봅니다.", "Observez comment le contraste thermique et la viscosité gouvernent le nombre de Rayleigh et la vitesse de convection."],
      explanation: ["Manti nóng ở dưới và mát hơn ở trên có thể chuyển động rất chậm; độ nhớt cao cản đối lưu còn chênh lệch nhiệt độ lớn thúc đẩy nó.", "Hotter mantle beneath cooler material can flow very slowly; high viscosity resists convection while large temperature contrast promotes it.", "下方较热的地幔可以非常缓慢地流动；高黏度阻碍对流，大温差则促进对流。", "下の熱いマントルは非常にゆっくり流れます。高い粘性は対流を抑え、大きな温度差は促します。", "아래의 뜨거운 맨틀은 매우 천천히 흐릅니다. 높은 점도는 대류를 억제하고 큰 온도 차는 촉진합니다.", "Le manteau chaud sous une matière plus froide peut s’écouler très lentement ; une viscosité élevée freine la convection, tandis qu’un grand contraste thermique la favorise."],
      params: [
        { label: ["Chênh lệch nhiệt độ", "Temperature contrast", "温差", "温度差", "온도 차", "Contraste de température"], min: 500, max: 2500, step: 50, value: 1500, unit: "K", digits: 0 },
        { label: ["Log độ nhớt", "Log viscosity", "黏度对数", "粘性の対数", "점도 로그", "Logarithme de viscosité"], min: 19, max: 22, step: 0.05, value: 21, unit: "lg", digits: 2 }
      ],
      metrics: [
        { label: ["Số Rayleigh", "Rayleigh number", "瑞利数", "レイリー数", "레일리 수", "Nombre de Rayleigh"], unit: "1", digits: 2, calc:function(p,v){ return 3300*9.81*3e-5*v[0]*Math.pow(900000,3)/(1e-6*Math.pow(10,v[1])); } },
        { label: ["Số Nusselt xấp xỉ", "Approximate Nusselt number", "近似努塞尔数", "近似ヌッセルト数", "근사 누셀 수", "Nombre de Nusselt approximatif"], unit: "1", digits: 2, calc:function(p,v){ var ra=3300*9.81*3e-5*v[0]*Math.pow(900000,3)/(1e-6*Math.pow(10,v[1])); return 1+0.15*Math.pow(ra,0.3); } },
        { label: ["Tốc độ đối lưu xấp xỉ", "Approximate convection speed", "近似对流速度", "近似対流速度", "근사 대류 속도", "Vitesse approximative de convection"], unit: "cm/a", digits: 2, calc:function(p,v){ var ra=3300*9.81*3e-5*v[0]*Math.pow(900000,3)/(1e-6*Math.pow(10,v[1])); return 3*Math.pow(ra/1e6,0.25); } }
      ]
    },
    {
      id: "convergent-plates",
      kind: "convergent",
      duration: 12000,
      title: ["Mảng hội tụ", "Convergent plates", "汇聚板块", "収束プレート", "수렴 판", "Plaques convergentes"],
      summary: ["Biểu diễn tốc độ hội tụ và góc lặn của một mảng dưới mảng khác.", "Illustrate convergence speed and the dip of one plate beneath another.", "展示板块汇聚速度以及一个板块向另一个板块下方俯冲的角度。", "プレートが互いに近づく速度と、一方が他方の下に沈む角度を示します。", "판이 서로 가까워지는 속도와 한 판이 다른 판 아래로 가라앉는 각도를 보여 줍니다.", "Illustrez la vitesse de convergence et l’inclinaison d’une plaque sous une autre."],
      explanation: ["Ở ranh giới hội tụ, một mảng có thể bị kéo xuống manti; góc lặn ảnh hưởng đến vùng va chạm và hình dạng đứt gãy.", "At a convergent boundary, one plate may descend into the mantle; dip angle affects the collision zone and fault geometry.", "在汇聚边界，一个板块可能被拖入地幔；俯冲角影响碰撞带和断层几何。", "収束境界では一方のプレートがマントルへ沈むことがあります。沈み込む角度は衝突帯と断層形状に影響します。", "수렴 경계에서는 한 판이 맨틀로 내려갈 수 있습니다. 침강 각도는 충돌대와 단층 형태에 영향을 줍니다.", "À une limite convergente, une plaque peut descendre dans le manteau ; l’angle de plongement influence la zone de collision et la géométrie des failles."],
      params: [
        { label: ["Tốc độ hội tụ", "Convergence speed", "汇聚速度", "収束速度", "수렴 속도", "Vitesse de convergence"], min: 1, max: 10, step: 0.1, value: 5, unit: "cm/a", digits: 1 },
        { label: ["Góc lặn", "Subduction dip", "俯冲角", "沈み込み角", "침강 각도", "Angle de subduction"], min: 10, max: 70, step: 1, value: 30, unit: "°", digits: 0 }
      ],
      metrics: [
        { label: ["Tốc độ tiếp cận", "Closing speed", "接近速度", "近接速度", "접근 속도", "Vitesse de rapprochement"], unit: "mm/a", digits: 1, calc:function(p,v){ return 10*v[0]; } },
        { label: ["Góc mảng lặn", "Plate dip angle", "板块俯冲角", "プレートの沈み込み角", "판 침강 각도", "Angle de plongement"], unit: "°", digits: 0, calc:function(p,v){ return v[1]; } },
        { label: ["Tốc độ theo hướng lặn", "Down-dip speed", "沿俯冲方向速度", "沈み込み方向の速度", "침강 방향 속도", "Vitesse le long de la pente"], unit: "mm/a", digits: 1, calc:function(p,v){ return 10*v[0]*Math.sin(v[1]*Math.PI/180); } }
      ]
    },
    {
      id: "divergent-plates",
      kind: "divergent",
      duration: 12000,
      title: ["Mảng phân kỳ", "Divergent plates", "离散板块", "発散プレート", "발산 판", "Plaques divergentes"],
      summary: ["Tính tốc độ tách mảng, diện tích vỏ đại dương mới và nhiệt tại dãy núi giữa biển.", "Calculate spreading rate, new ocean-crust area, and ridge heat output.", "计算扩张速率、新洋壳面积和海岭热量输出。", "広がる速度、新しい海洋地殻の面積、海嶺の熱出力を計算します。", "확산 속도, 새 해양 지각 면적, 해령 열 출력을 계산합니다.", "Calculez le taux d’expansion, la nouvelle surface de croûte océanique et la chaleur des dorsales."],
      explanation: ["Khi hai mảng tách ra, magma nổi lên tạo vỏ mới; tốc độ tách và chiều dài dãy núi cùng quyết định khối lượng vật chất được tạo ra mỗi năm.", "As plates separate, magma rises to form new crust; spreading rate and ridge length together determine annual crust production.", "板块分离时岩浆上升形成新地壳；扩张速率和海岭长度共同决定每年生成的地壳量。", "プレートが離れるとマグマが上昇して新しい地殻を作ります。拡散速度と海嶺の長さが年間の地殻生成量を決めます。", "판이 멀어지면 마그마가 올라와 새 지각을 만듭니다. 확산 속도와 해령 길이가 연간 지각 생성량을 결정합니다.", "Lorsque les plaques se séparent, le magma forme une nouvelle croûte ; la vitesse d’expansion et la longueur de la dorsale déterminent la production annuelle."],
      params: [
        { label: ["Tốc độ tách từng bên", "Half-spreading rate", "单侧扩张速率", "片側の拡散速度", "한쪽 확산 속도", "Taux d’expansion unilatéral"], min: 0.5, max: 10, step: 0.1, value: 3, unit: "cm/a", digits: 1 },
        { label: ["Chiều dài dãy núi", "Ridge length", "海岭长度", "海嶺の長さ", "해령 길이", "Longueur de la dorsale"], min: 100, max: 5000, step: 50, value: 1000, unit: "km", digits: 0 }
      ],
      metrics: [
        { label: ["Tốc độ tách toàn phần", "Full spreading rate", "总扩张速率", "全拡散速度", "전체 확산 속도", "Taux d’expansion total"], unit: "mm/a", digits: 1, calc:function(p,v){ return 20*v[0]; } },
        { label: ["Diện tích vỏ mới mỗi năm", "New crust area per year", "每年新地壳面积", "年間の新地殻面積", "연간 새 지각 면적", "Surface de nouvelle croûte par an"], unit: "km²/a", digits: 3, calc:function(p,v){ return 2*v[0]*1e-5*v[1]; } },
        { label: ["Nhiệt thủy nhiệt tương đối", "Relative hydrothermal heat", "相对热液热量", "相対熱液熱", "상대 열수열", "Chaleur hydrothermale relative"], unit: "GW", digits: 1, calc:function(p,v){ return 0.02*v[1]*Math.sqrt(v[0]); } }
      ]
    },
    {
      id: "transform-fault",
      kind: "transform",
      duration: 11500,
      title: ["Đứt gãy chuyển dịch", "Transform fault", "转换断层", "トランスフォーム断層", "변환 단층", "Faille transformante"],
      summary: ["Mô hình hóa trượt bị khóa, mômen địa chấn và chu kỳ tái phát trên một đứt gãy.", "Model locked slip, seismic moment, and recurrence along a fault.", "模拟断层上的锁定滑动、地震矩和复发周期。", "断層上の固着滑り、地震モーメント、再発周期をモデル化します。", "단층의 잠긴 활동, 지진 모멘트, 재발 주기를 모델링합니다.", "Modélisez le glissement bloqué, le moment sismique et la récurrence le long d’une faille."],
      explanation: ["Hai mảng trượt ngang và có thể bị khóa do ma sát; ứng suất tích lũy đến khi trượt đột ngột gây động đất, còn chu kỳ phụ thuộc tốc độ nạp và độ khóa.", "Plates slide past each other and may lock through friction; stress builds until sudden slip causes an earthquake, while recurrence depends on loading and locking.", "板块相互侧向滑动并可能因摩擦而锁定；应力积累到突然滑动时引发地震，复发取决于加载速率和锁定程度。", "プレートは横にずれ、摩擦で固着することがあります。応力が蓄積して急に滑ると地震となり、再発周期は負荷速度と固着度に依存します。", "판은 옆으로 미끄르다 마찰로 잠길 수 있습니다. 응력이 쌓여 갑자기 미끄르면 지진이 발생하며 재발 주기는 하중 속도와 잠김 정도에 달려 있습니다.", "Les plaques glissent latéralement et peuvent se bloquer par frottement ; la contrainte s’accumule jusqu’à un glissement sismique, et la récurrence dépend de la charge et du blocage."],
      params: [
        { label: ["Tốc độ trượt", "Slip rate", "滑动速率", "すべり速度", "활동 속도", "Taux de glissement"], min: 1, max: 50, step: 1, value: 20, unit: "mm/a", digits: 0 },
        { label: ["Chiều dài đoạn khóa", "Locked fault length", "锁定段长度", "固着区間の長さ", "잠긴 단층 길이", "Longueur bloquée de la faille"], min: 10, max: 500, step: 10, value: 100, unit: "km", digits: 0 },
        { label: ["Hệ số khóa", "Coupling factor", "锁定系数", "固着係数", "잠김 계수", "Facteur de blocage"], min: 0.1, max: 1, step: 0.05, value: 0.7, unit: "1", digits: 2 }
      ],
      metrics: [
        { label: ["Mômen địa chấn mỗi năm", "Annual seismic moment", "每年地震矩", "年間の地震モーメント", "연간 지진 모멘트", "Moment sismique annuel"], unit: "N·m/a", digits: 2, calc:function(p,v){ return 3.2e10*(v[1]*1000)*15000*(v[0]/1000)*v[2]; } },
        { label: ["Chu kỳ cho trượt 3 m", "Recurrence for 3 m slip", "3 米滑动复发周期", "3 m滑りの再発周期", "3 m 활동 재발 주기", "Récurrence pour 3 m de glissement"], unit: "a", digits: 1, calc:function(p,v){ return 3/((v[0]/1000)*v[2]); } },
        { label: ["Năng lượng đàn hồi tích lũy", "Accumulated elastic energy", "积累的弹性能", "蓄積された弾性エネルギー", "축적된 탄성 에너지", "Énergie élastique accumulée"], unit: "J", digits: 2, calc:function(p,v){ return 0.5*3.2e10*(v[1]*1000)*15000*9*v[2]; } }
      ]
    },
    {
      id: "seismic-waves",
      kind: "seismic",
      duration: 11000,
      title: ["Sóng địa chấn", "Seismic waves", "地震波", "地震波", "지진파", "Ondes sismiques"],
      summary: ["Theo dõi thời gian sóng P tới và ước lượng rung lắc cùng năng lượng theo độ lớn.", "Track P-wave arrival and estimate shaking and energy from magnitude.", "跟踪 P 波到达时间，并按震级估算震动和能量。", "P波の到達時刻を追い、マグニチュードから揺れとエネルギーを推定します。", "P파 도착 시간을 추적하고 규모로 흔들림과 에너지를 추정합니다.", "Suivez l’arrivée des ondes P et estimez secousses et énergie à partir de la magnitude."],
      explanation: ["Sóng P nhanh hơn sóng S nên thường tới trước; mô hình dùng vận tốc P 8 km/s, khoảng cách làm giảm rung lắc và năng lượng bức xạ tăng theo 10^1,5(M−6).", "P waves arrive before slower S waves; the model uses 8 km/s for P speed, distance-reduced shaking, and radiated energy proportional to 10^1.5(M−6).", "P 波比 S 波快，通常先到达；模型采用 8 km/s 的 P 波速度，距离会减弱震动，辐射能量按 10^1.5(M−6) 增长。", "P波は遅いS波より先に届きます。モデルはP波速度8 km/s、距離による揺れの減衰、輻射エネルギー10^1.5(M−6)を使います。", "P파는 느린 S파보다 먼저 도착합니다. 모델은 P파 속도 8 km/s, 거리에 따른 흔들림 감쇠, 10^1.5(M−6) 비례 방사 에너지를 사용합니다.", "Les ondes P arrivent avant les ondes S plus lentes ; le modèle utilise 8 km/s, une secousse réduite par la distance et une énergie proportionnelle à 10^1.5(M−6)."],
      params: [
        { label: ["Độ lớn Mw", "Magnitude Mw", "矩震级 Mw", "モーメントマグニチュード Mw", "모멘트 규모 Mw", "Magnitude Mw"], min: 2, max: 9, step: 0.1, value: 6, unit: "1", digits: 1 },
        { label: ["Khoảng cách tâm", "Epicentral distance", "震中距", "震央距離", "진앙 거리", "Distance épicentrale"], min: 10, max: 1000, step: 10, value: 100, unit: "km", digits: 0 }
      ],
      metrics: [
        { label: ["Thời gian sóng P tới", "P-wave arrival time", "P 波到达时间", "P波の到達時間", "P파 도착 시간", "Temps d’arrivée de l’onde P"], unit: "s", digits: 1, calc:function(p,v){ return v[1]/8; } },
        { label: ["Chỉ số rung lắc", "Shaking index", "震动指数", "揺れの指数", "흔들림 지수", "Indice de secousse"], unit: "1", digits: 1, calc:function(p,v){ return 1.5*v[0]+3-2*Math.log10(v[1]/10); } },
        { label: ["Năng lượng bức xạ tương đối", "Relative radiated energy", "相对辐射能量", "相対輻射エネルギー", "상대 방사 에너지", "Énergie rayonnée relative"], unit: "1", digits: 1, calc:function(p,v){ return Math.pow(10,1.5*(v[0]-6)); } }
      ]
    },
    {
      id: "volcano-viscosity",
      kind: "volcano",
      duration: 12000,
      title: ["Độ nhớt của dung nham", "Lava viscosity", "熔岩黏度", "溶岩の粘性", "용암 점도", "Viscosité de la lave"],
      summary: ["Thay đổi độ nhớt và khí hòa tan để xem dòng dung nham, tầm xa và mức độ phun nổ khác nhau thế nào.", "Explore how viscosity and dissolved gas alter flow, runout, and fragmentation.", "探索黏度和溶解气体如何改变流动、流动距离和破碎程度。", "粘性と溶存ガスが流動、到達距離、破砕に与える影響を調べます。", "점도와 용존 가스가 흐름, 이동 거리, 파쇄에 미치는 영향을 탐구합니다.", "Explorez comment la viscosité et le gaz dissous modifient l’écoulement, la distance parcourue et la fragmentation."],
      explanation: ["Dung nham nhớt thường chảy chậm và tích tụ gần miệng núi lửa; khí tạo bọt khí có thể làm tăng áp suất, nhưng kiểu phun trào còn phụ thuộc nhiều yếu tố khác.", "Viscous lava often flows slowly and builds near the vent; gas bubbles can raise pressure, but eruption style also depends on many other factors.", "黏稠熔岩通常流动缓慢并在火山口附近堆积；气泡可提高压力，但喷发方式还取决于许多其他因素。", "粘性の高い溶岩はゆっくり流れ、火口付近に溜まります。気泡は圧力を高めますが、噴火様式には他の要因も関与します。", "점도가 높은 용암은 천천히 흐르며 분화구 가까이 쌓입니다. 기포는 압력을 높이지만 분화 양식에는 다른 요인도 작용합니다.", "La lave visqueuse s’écoule lentement et s’accumule près de la bouche ; les bulles de gaz peuvent augmenter la pression, mais le style éruptif dépend aussi d’autres facteurs."],
      params: [
        { label: ["Log độ nhớt", "Log viscosity", "黏度对数", "粘性の対数", "점도 로그", "Logarithme de viscosité"], min: 2, max: 12, step: 0.2, value: 7, unit: "lg", digits: 1 },
        { label: ["Hàm lượng khí hòa tan", "Dissolved gas content", "溶解气体含量", "溶存ガス量", "용존 가스 함량", "Teneur en gaz dissous"], min: 0, max: 6, step: 0.1, value: 2, unit: "%", digits: 1 }
      ],
      metrics: [
        { label: ["Lưu lượng phun trào xấp xỉ", "Approximate effusion rate", "近似溢流速率", "近似噴出率", "근사 분출률", "Taux d’effusion approximatif"], unit: "m³/s", digits: 2, calc:function(p,v){ return 50/(1+Math.pow(10,(v[0]-7)/3)); } },
        { label: ["Tầm chảy xấp xỉ", "Approximate runout distance", "近似流动距离", "近似到達距離", "근사 이동 거리", "Distance approximative parcourue"], unit: "km", digits: 2, calc:function(p,v){ var e=50/(1+Math.pow(10,(v[0]-7)/3)); return 8*Math.sqrt(e)/(1+Math.pow(10,(v[0]-7)/4)); } },
        { label: ["Chỉ số phân mạt", "Fragmentation index", "破碎指数", "破砕指数", "파쇄 지수", "Indice de fragmentation"], unit: "%", digits: 1, calc:function(p,v){ return 100*(v[1]/(v[1]+2))*(1/(1+Math.exp(-(v[0]-8))))*(0.7+0.3*p); } }
      ]
    },
    {
      id: "greenhouse-balance",
      kind: "greenhouse",
      duration: 13000,
      title: ["Cân bằng hiệu ứng nhà kính", "Greenhouse balance", "温室效应平衡", "温室効果の収支", "온실 효과 균형", "Bilan de l’effet de serre"],
      summary: ["Cân bằng năng lượng Mặt Trời hấp thụ với tác động CO₂ và mất cân bằng bức xạ.", "Balance absorbed sunlight against CO₂ forcing and radiative imbalance.", "平衡吸收的太阳能量与 CO₂ 强迫及辐射失衡。", "吸収された太陽エネルギーをCO₂強制と放射収支で比較します。", "흡수된 태양 에너지를 CO₂ 강제와 복사 불균형으로 비교합니다.", "Équilibrez l’énergie solaire absorbée avec le forçage du CO₂ et le déséquilibre radiatif."],
      explanation: ["Albedo phản xạ một phần ánh sáng, CO₂ làm giảm bức xạ hồng ngoại thoát ra; mô hình dùng quan hệ logarit đơn giản và không phải dự báo khí hậu đầy đủ.", "Albedo reflects some sunlight while CO₂ reduces outgoing infrared radiation; the simple logarithmic forcing model is not a full climate projection.", "反照率反射部分阳光，CO₂ 减少向外散发的红外辐射；简单对数强迫模型不是完整的气候预测。", "アルベドは太陽光の一部を反射し、CO₂は赤外線の放出を減らします。簡単な対数強制モデルは完全な気候予測ではありません。", "알베도는 햇빛 일부를 반사하고 CO₂는 적외선 방출을 줄입니다. 단순 로그 강제 모델은 완전한 기후 예측이 아닙니다.", "L’albédo réfléchit une partie du Soleil et le CO₂ réduit le rayonnement infrarouge sortant ; le modèle logarithmique simple n’est pas une projection climatique complète."],
      params: [
        { label: ["Nồng độ CO₂", "CO₂ concentration", "CO₂ 浓度", "CO₂濃度", "CO₂ 농도", "Concentration de CO₂"], min: 200, max: 1200, step: 10, value: 420, unit: "ppm", digits: 0 },
        { label: ["Albedo", "Albedo", "反照率", "アルベド", "알베도", "Albédo"], min: 0.2, max: 0.6, step: 0.01, value: 0.3, unit: "1", digits: 2 }
      ],
      metrics: [
        { label: ["Năng lượng Mặt Trời hấp thụ", "Absorbed solar energy", "吸收的太阳能量", "吸収太陽エネルギー", "흡수된 태양 에너지", "Énergie solaire absorbée"], unit: "W/m²", digits: 1, calc:function(p,v){ return (1-v[1])*1361/4; } },
        { label: ["Tác động CO₂", "CO₂ forcing", "CO₂ 强迫", "CO₂強制", "CO₂ 강제", "Forçage du CO₂"], unit: "W/m²", digits: 2, calc:function(p,v){ return 5.35*Math.log(v[0]/280); } },
        { label: ["Mất cân bằng bức xạ", "Radiative imbalance", "辐射失衡", "放射収支の不均衡", "복사 불균형", "Déséquilibre radiatif"], unit: "W/m²", digits: 2, calc:function(p,v){ var absorbed=(1-v[1])*1361/4; return 5.35*Math.log(v[0]/280)-2*(absorbed-240); } }
      ],
      quiz: [
        {
          question: ["Trong mô hình này, việc tăng albedo (độ phản xạ) của Trái Đất có tác dụng gì?", "In this model, what is the effect of increasing Earth’s albedo?"],
          options: [
            ["Tăng lượng năng lượng Mặt Trời hấp thụ", "Increases absorbed solar energy"],
            ["Giảm lượng năng lượng Mặt Trời hấp thụ vì nhiều ánh sáng bị phản xạ hơn", "Reduces absorbed solar energy because more sunlight is reflected"],
            ["Làm tăng nồng độ CO₂ trong khí quyển", "Increases atmospheric CO₂ concentration"]
          ],
          answer: 1,
          explanation: ["Năng lượng hấp thụ tỉ lệ với (1 − albedo); albedo cao hơn nghĩa là hành tinh phản xạ nhiều ánh sáng hơn.", "Absorbed solar energy scales with (1 − albedo); higher albedo means more sunlight is reflected back to space."]
        },
        {
          question: ["Khí CO₂ ảnh hưởng đến cân bằng bức xạ chủ yếu bằng cách nào?", "How does CO₂ mainly affect the radiative balance?"],
          options: [
            ["Chặn toàn bộ ánh sáng nhìn thấy từ Mặt Trời", "By blocking all visible sunlight"],
            ["Làm giảm lượng bức xạ hồng ngoại thoát ra không gian", "By reducing outgoing infrared radiation to space"],
            ["Tăng tốc độ quay của Trái Đất", "By speeding up Earth’s rotation"]
          ],
          answer: 1,
          explanation: ["Khí nhà kính hấp thụ và phát xạ lại bức xạ hồng ngoại, làm giảm nhiệt thoát ra ngoài không gian.", "Greenhouse gases absorb and re-emit outgoing infrared radiation, reducing heat loss to space."]
        },
        {
          question: ["Tại sao mô hình trong bài dùng hàm logarit cho tác động CO₂?", "Why does this lesson’s model use a logarithmic relation for CO₂ forcing?"],
          options: [
            ["Vì mỗi lần tăng gấp đôi CO₂ tạo ra mức tăng tác động bức xạ xấp xỉ nhau", "Because each doubling of CO₂ produces a roughly similar forcing increment"],
            ["Vì CO₂ không hấp thụ bức xạ hồng ngoại", "Because CO₂ does not absorb infrared radiation"],
            ["Vì hàm logarit là dự báo thời tiết theo ngày", "Because a logarithm is a daily weather forecast"]
          ],
          answer: 0,
          explanation: ["Các dải hấp thụ của CO₂ bão hòa dần nên tác động bức xạ tăng xấp xỉ theo logarit của tỉ số nồng độ.", "CO₂ absorption bands partially saturate, so radiative forcing scales approximately logarithmically with concentration."]
        }
      ]
    },
    {
      id: "carbon-cycle",
      kind: "carbon",
      duration: 13000,
      title: ["Chu trình carbon", "Carbon cycle", "碳循环", "炭素循環", "탄소 순환", "Cycle du carbone"],
      summary: ["Phân bổ carbon phát thải giữa khí quyển, đất và đại dương trong mô hình đơn giản.", "Partition emitted carbon among atmosphere, land, and ocean in a simple model.", "在简单模型中将排放的碳分配到大气、陆地和海洋。", "簡単なモデルで排出された炭素を大気、陸地、海洋に配分します。", "단순 모델에서 배출된 탄소를 대기, 육지, 바다로 나눕니다.", "Répartissez le carbone émis entre atmosphère, terres et océan dans un modèle simple."],
      explanation: ["Thực vật và đất hấp thụ một phần carbon còn đại dương hòa tan thêm; hệ số hấp thụ thay đổi theo thời gian và thật phức tạp hơn mô hình này.", "Plants and soils absorb some carbon while the ocean dissolves more; real uptake varies through time and is more complex than this model.", "植物和土壤吸收部分碳，海洋还会溶解一部分；真实吸收随时间变化，比该模型更复杂。", "植物と土壌は炭素の一部を吸収し、海洋はさらに溶かします。実際の吸収は時間とともに変わり、このモデルより複雑です。", "식물과 토양은 탄소 일부를 흡수하고 바다는 더 많은 양을 용해합니다. 실제 흡수는 시간에 따라 변하며 이 모델보다 복잡합니다.", "Les plantes et les sols absorbent une partie du carbone et l’océan en dissout davantage ; l’absorption réelle varie dans le temps et est plus complexe."],
      params: [
        { label: ["Phát thải hóa thạch", "Fossil emissions", "化石燃料排放", "化石燃料排出", "화석 연료 배출", "Émissions fossiles"], min: 0.5, max: 20, step: 0.5, value: 10, unit: "GtC/a", digits: 1 },
        { label: ["Hệ số hấp thụ trên cạn", "Land-uptake factor", "陆地吸收系数", "陸上の吸収係数", "육지 흡수 계수", "Facteur d’absorption terrestre"], min: 0.5, max: 1.5, step: 0.05, value: 1, unit: "1", digits: 2 }
      ],
      metrics: [
        { label: ["Carbon tăng trong khí quyển", "Atmospheric carbon growth", "大气碳增长", "大気中の炭素増加", "대기 탄소 증가", "Croissance du carbone atmosphérique"], unit: "GtC/a", digits: 2, calc:function(p,v){ return v[0]-2.8*v[1]-(2.4+0.08*v[0]); } },
        { label: ["Hấp thụ của đại dương", "Ocean uptake", "海洋吸收", "海洋の吸収", "해양 흡수", "Absorption par l’océan"], unit: "GtC/a", digits: 2, calc:function(p,v){ return 2.4+0.08*v[0]; } },
        { label: ["Tỷ lệ carbon ở lại", "Airborne fraction", "大气滞留比例", "大気中に残る割合", "대기 잔류 비율", "Fraction restant dans l’atmosphère"], unit: "%", digits: 1, calc:function(p,v){ return 100*(v[0]-2.8*v[1]-(2.4+0.08*v[0]))/v[0]; } }
      ]
    },
    {
      id: "surface-currents",
      kind: "surface-current",
      duration: 12000,
      title: ["Dòng chảy bề mặt", "Surface currents", "表层流", "表層流", "표층 해류", "Courants de surface"],
      summary: ["Xem gió và vĩ độ chi phối dòng chảy địa cân bằng, vận chuyển Ekman và góc lệch.", "See how wind and latitude govern geostrophic flow, Ekman transport, and deflection.", "观察风和纬度如何控制地转流、埃克曼输运和偏转。", "風と緯度が地衡流、エクマン輸送、偏向に与える影響を示します。", "바람과 위도가 지형류, 에크만 수송, 편향에 미치는 영향을 살펴봅니다.", "Observez comment le vent et la latitude gouvernent le courant géostrophique, le transport d’Ekman et la déviation."],
      explanation: ["Gió thổi trên mặt biển truyền động lượng xuống lớp nước mặt; lực Coriolis làm lệch hướng dòng chảy để dần cân bằng với gradient áp suất.", "Wind stress transfers momentum into surface water; the Coriolis force deflects flow and helps balance pressure gradients.", "风应力把动量传入表层海水；科里奥利力使水流偏转，并与压力梯度形成平衡。", "風の応力が表層水へ運動量を伝えます。コリオリの力が流れを偏向させ、圧力勾配との平衡を生みます。", "풍 응력은 표층 바다로 운동량을 전달합니다. 코리올리 힘은 흐름을 휘게 하고 압력 경사와 균형을 이룹니다.", "La contrainte du vent transfère de la quantité de mouvement à l’eau ; la force de Coriolis dévie le courant et équilibre les gradients de pression."],
      params: [
        { label: ["Ứng suất gió", "Wind stress", "风应力", "風の応力", "풍 응력", "Contrainte du vent"], min: 0.02, max: 0.4, step: 0.01, value: 0.1, unit: "N/m²", digits: 2 },
        { label: ["Vĩ độ", "Latitude", "纬度", "緯度", "위도", "Latitude"], min: 5, max: 75, step: 1, value: 30, unit: "°", digits: 0 }
      ],
      metrics: [
        { label: ["Dòng địa cân bằng", "Geostrophic current", "地转流", "地衡流", "지형류", "Courant géostrophique"], unit: "m/s", digits: 3, calc:function(p,v){ var f=2*7.292115e-5*Math.sin(v[1]*Math.PI/180); return v[0]/(1025*f*100); } },
        { label: ["Vận chuyển Ekman", "Ekman transport", "埃克曼输运", "エクマン輸送", "에크만 수송", "Transport d’Ekman"], unit: "m²/s", digits: 3, calc:function(p,v){ var f=2*7.292115e-5*Math.sin(v[1]*Math.PI/180); return v[0]/(1025*f); } },
        { label: ["Góc lệch xấp xỉ", "Approximate deflection angle", "近似偏转角", "近似偏向角", "근사 편향 각도", "Angle de déviation approximatif"], unit: "°", digits: 1, calc:function(p,v){ return 45/(1+0.5*Math.sin(v[1]*Math.PI/180)); } }
      ]
    },
    {
      id: "thermohaline-circulation",
      kind: "thermohaline",
      duration: 12500,
      title: ["Tuần hoàn nhiệt–muối", "Thermohaline circulation", "热盐环流", "熱塩循環", "열염 순환", "Circulation thermohaline"],
      summary: ["Liên hệ chênh lệch nhiệt độ và độ muối với mật độ, tốc độ và vận chuyển hải dương.", "Relate temperature and salinity contrasts to density, speed, and ocean transport.", "联系温差和盐度差与密度、速度及海洋输运。", "温度差と塩分差を密度、速度、海洋輸送に関連付けます。", "온도 차와 염분 차를 밀도, 속도, 해양 수송과 연결합니다.", "Reliez les contrastes de température et de salinité à la densité, la vitesse et le transport océanique."],
      explanation: ["Nước lạnh và mặn thường đặc hơn và có thể chìm; tuần hoàn toàn cầu kết nối các lưu vực nhưng còn chịu ảnh hưởng của gió và địa hình.", "Cold, salty water is denser and can sink; global overturning links ocean basins but is also shaped by wind and topography.", "冷而咸的水通常密度更大并可能下沉；全球翻转环流连接海洋盆地，但也受风和地形影响。", "冷たく塩分の高い水は密度が高く沈みます。全球の環流は海盆を結びますが、風と地形にも影響されます。", "차갑고 짠 물은 밀도가 높아 가라앉을 수 있습니다. 전 지구 순환은 해역을 연결하지만 바람과 지형의 영향도 받습니다.", "L’eau froide et salée est plus dense et peut couler ; la circulation globale relie les bassins mais dépend aussi du vent et de la topographie."],
      params: [
        { label: ["Chênh lệch nhiệt độ", "Temperature contrast", "温差", "温度差", "온도 차", "Contraste de température"], min: 5, max: 30, step: 1, value: 15, unit: "°C", digits: 0 },
        { label: ["Chênh lệch độ muối", "Salinity contrast", "盐度差", "塩分差", "염분 차", "Contraste de salinité"], min: 0, max: 5, step: 0.1, value: 1, unit: "PSU", digits: 1 }
      ],
      metrics: [
        { label: ["Chênh lệch mật độ", "Density contrast", "密度差", "密度差", "밀도 차", "Contraste de densité"], unit: "kg/m³", digits: 2, calc:function(p,v){ return Math.abs(0.8*v[1]-0.2*v[0]); } },
        { label: ["Tốc độ đảo chiều", "Overturning speed", "翻转速度", "反転速度", "반전 속도", "Vitesse de renversement"], unit: "cm/s", digits: 2, calc:function(p,v){ return 0.7*Math.sqrt(Math.abs(0.8*v[1]-0.2*v[0])); } },
        { label: ["Vận chuyển nước", "Water transport", "水体输运", "水の輸送", "물 수송", "Transport d’eau"], unit: "Sv", digits: 2, calc:function(p,v){ var s=0.7*Math.sqrt(Math.abs(0.8*v[1]-0.2*v[0])); return 20*(s/1)*(1027/1025); } }
      ]
    },
    {
      id: "enso",
      kind: "enso",
      duration: 12500,
      title: ["ENSO", "ENSO", "厄尔尼诺–南方涛动", "エルニーニョ・南方振動", "엘니뇨–남방 진동", "ENSO"],
      summary: ["Biểu diễn liên hệ giữa nhiệt độ mặt biển, gió mậu dịch, tầng nhiệt chuyển tiếp và lượng mưa trong ENSO.", "Illustrate links among sea-surface temperature, trade winds, thermocline depth, and rainfall in ENSO.", "展示 ENSO 中海表温度、信风、温跃层深度和降雨的联系。", "ENSOにおける海面温度、貿易風、温度躍層の深さ、降雨のつながりを示します。", "ENSO에서 해수면 온도, 무역풍, 수온약층 깊이, 강수량의 관계를 보여 줍니다.", "Illustrez les liens entre température de surface, alizés, profondeur de la thermocline et précipitations dans l’ENSO."],
      explanation: ["El Niño thường đi kèm nước biển ấm hơn ở Thái Bình Dương xích đạo, gió mậu dịch suy yếu và tầng nhiệt chuyển tiếp (thermocline) nâng nông hơn; La Niña có xu hướng ngược lại.", "El Niño often brings warmer equatorial Pacific water, weaker trade winds, and a shallower thermocline; La Niña tends toward the opposite pattern.", "厄尔尼诺常伴随赤道太平洋海水变暖、信风减弱和温跃层变浅；拉尼娜通常呈相反趋势。", "エルニーニョでは赤道太平洋の海水が暖まり、貿易風が弱まり、温度躍層が浅くなります。ラニーニャは一般に逆の傾向です。", "엘니뇨는 적도 태평양 해수가 따뜻해지고 무역풍이 약해지며 수온약층이 얕아집니다. 라니냐는 보통 반대 경향입니다.", "El Niño réchauffe souvent le Pacifique équatorial, affaiblit les alizés et remonte la thermocline ; La Niña tend vers le schéma inverse."],
      params: [
        { label: ["Dị thường nhiệt độ bề mặt", "Sea-surface temperature anomaly", "海表温度异常", "海面温度異常", "해수면 온도 이상", "Anomalie de température de surface"], min: -2, max: 2, step: 0.1, value: 1, unit: "°C", digits: 1 },
        { label: ["Dị thường gió mậu dịch", "Trade-wind anomaly", "信风异常", "貿易風の異常", "무역풍 이상", "Anomalie des alizés"], min: -4, max: 4, step: 0.1, value: -1, unit: "m/s", digits: 1 }
      ],
      metrics: [
        { label: ["Chỉ số El Niño", "El Niño index", "厄尔尼诺指数", "エルニーニョ指数", "엘니뇨 지수", "Indice El Niño"], unit: "1", digits: 1, calc:function(p,v){ return v[0]; } },
        { label: ["Độ sâu tầng nhiệt (thermocline)", "Thermocline depth", "温跃层深度", "温度躍層の深さ", "수온약층 깊이", "Profondeur de la thermocline"], unit: "m", digits: 0, calc:function(p,v){ return 150-20*v[0]+10*v[1]; } },
        { label: ["Dị thường lượng mưa", "Rainfall anomaly", "降雨异常", "降水量の異常", "강수량 이상", "Anomalie de précipitations"], unit: "%", digits: 1, calc:function(p,v){ return 5*v[0]-0.8*v[1]; } }
      ]
    },
    {
      id: "ozone-uv",
      kind: "ozone",
      duration: 11000,
      title: ["Ozone và tia UV", "Ozone and UV radiation", "臭氧与紫外线", "オゾンと紫外線", "오존과 자외선", "Ozone et rayonnement UV"],
      summary: ["Xem cột ozone và góc Mặt Trời ảnh hưởng đến chỉ số UV và tỷ lệ UVB truyền qua.", "See how ozone column and solar zenith angle affect UV index and UVB transmission.", "观察臭氧柱总量和太阳天顶角如何影响 UV 指数与 UVB 透过率。", "オゾン全量と太陽天頂角がUV指数とUVB透過率に与える影響を示します。", "오존 총량과 태양 천정각이 UV 지수와 UVB 투과율에 미치는 영향을 살펴봅니다.", "Observez comment la colonne d’ozone et l’angle zénithal influencent l’indice UV et la transmission UVB."],
      explanation: ["Ozone hấp thụ mạnh UVB; khi Mặt Trời thấp, ánh sáng đi qua khí quyển dày hơn nên thường giảm UV tới bề mặt, nhưng mây và bụi cũng quan trọng.", "Ozone strongly absorbs UVB; a low Sun sends light through more atmosphere and usually reduces surface UV, though clouds and aerosols also matter.", "臭氧强烈吸收 UVB；太阳位置低时光线穿过更厚的大气，通常使地表 UV 减少，但云和气溶胶也很重要。", "オゾンはUVBを強く吸収します。太陽が低いと光は厚い大気を通るため地表UVは減りますが、雲やエアロゾルも重要です。", "오존은 UVB를 강하게 흡수합니다. 태양이 낮으면 빛이 더 두꺼운 대기를 통과해 지표 UV가 줄지만 구름과 에어로졸도 중요합니다.", "L’ozone absorbe fortement les UVB ; un Soleil bas traverse une atmosphère plus épaisse et réduit généralement les UV en surface, mais nuages et aérosols comptent aussi."],
      params: [
        { label: ["Cột ozone", "Ozone column", "臭氧柱总量", "オゾン全量", "오존 총량", "Colonne d’ozone"], min: 150, max: 500, step: 5, value: 300, unit: "DU", digits: 0 },
        { label: ["Góc Mặt Trời", "Solar zenith angle", "太阳天顶角", "太陽天頂角", "태양 천정각", "Angle zénithal solaire"], min: 0, max: 75, step: 1, value: 30, unit: "°", digits: 0 }
      ],
      metrics: [
        { label: ["Chỉ số UV", "UV index", "UV 指数", "UV指数", "UV 지수", "Indice UV"], unit: "1", digits: 1, calc:function(p,v){ var c=Math.max(0,Math.cos(v[1]*Math.PI/180)); var path=1/Math.max(0.15,c); return 10*Math.exp(-0.0025*v[0]*path)*Math.pow(c,0.6); } },
        { label: ["Tỷ lệ UVB truyền qua", "UVB transmission", "UVB 透过率", "UVB透過率", "UVB 투과율", "Transmission UVB"], unit: "%", digits: 1, calc:function(p,v){ var c=Math.max(0,Math.cos(v[1]*Math.PI/180)); var path=1/Math.max(0.15,c); return 100*Math.exp(-0.004*v[0]*path); } },
        { label: ["Tốc độ liều đỏ da", "Erythemal dose rate", "红斑剂量率", "紅斑線量率", "홍반 선량률", "Débit de dose érythémale"], unit: "W/m²", digits: 2, calc:function(p,v){ var c=Math.max(0,Math.cos(v[1]*Math.PI/180)); var path=1/Math.max(0.15,c); return 0.25*10*Math.exp(-0.0025*v[0]*path)*Math.pow(c,0.6); } }
      ]
    },
    {
      id: "water-cycle",
      kind: "water",
      duration: 11500,
      title: ["Chu trình nước", "Water cycle", "水循环", "水循環", "물순환", "Cycle de l’eau"],
      summary: ["So sánh lượng mưa, bốc hơi, dòng chảy và ẩm đất theo nhiệt độ.", "Compare precipitation, evaporation, runoff, and soil moisture with temperature.", "根据温度比较降水、蒸发、径流和土壤湿度。", "温度に応じて降水、蒸発、流出、土壌水分を比較します。", "온도에 따라 강수, 증발, 유출, 토양 습기를 비교합니다.", "Comparez précipitations, évaporation, ruissellement et humidité du sol selon la température."],
      explanation: ["Nhiệt độ ảnh hưởng đến khả năng bốc hơi; khi mưa vượt quá bốc hơi, phần dư có thể tạo dòng chảy, còn thiếu hụt làm đất khô hơn.", "Temperature affects potential evaporation; rainfall exceeding evaporation can create runoff, while a deficit tends to dry the soil.", "温度影响潜在蒸发；降雨超过蒸发时可产生径流，而水分亏缺会使土壤变干。", "温度は潜在蒸発に影響します。降水が蒸発を上回ると流出が生じ、不足すると土壌が乾きます。", "온도는 잠재 증발에 영향을 줍니다. 강수가 증발을 넘으면 유출이 생기고 부족하면 토양이 마릅니다.", "La température influence l’évaporation potentielle ; des précipitations supérieures peuvent créer du ruissellement, tandis qu’un déficit assèche le sol."],
      params: [
        { label: ["Lượng mưa", "Precipitation", "降水量", "降水量", "강수량", "Précipitations"], min: 0, max: 20, step: 0.5, value: 5, unit: "mm/d", digits: 1 },
        { label: ["Nhiệt độ không khí", "Air temperature", "气温", "気温", "기온", "Température de l’air"], min: -5, max: 35, step: 1, value: 20, unit: "°C", digits: 0 }
      ],
      metrics: [
        { label: ["Bốc hơi thực tế xấp xỉ", "Approximate actual evaporation", "近似实际蒸发", "近似実際蒸発", "근사 실제 증발", "Évaporation réelle approximative"], unit: "mm/d", digits: 2, calc:function(p,v){ var pet=Math.max(0,1.5+0.18*v[1])*(0.6+0.8*p); return Math.min(v[0],pet); } },
        { label: ["Dòng chảy bề mặt", "Surface runoff", "地表径流", "地表流出", "표면 유출", "Ruissellement de surface"], unit: "mm/d", digits: 2, calc:function(p,v){ var pet=Math.max(0,1.5+0.18*v[1])*(0.6+0.8*p); return Math.max(0,v[0]-pet); } },
        { label: ["Chỉ số ẩm đất", "Soil moisture index", "土壤湿度指数", "土壌水分指数", "토양 습기 지수", "Indice d’humidité du sol"], unit: "%", digits: 1, calc:function(p,v){ var pet=Math.max(0,1.5+0.18*v[1])*(0.6+0.8*p); return 50+50*Math.tanh((v[0]-pet)/8); } }
      ]
    },
    {
      id: "magnetic-field",
      kind: "magnetic",
      duration: 12000,
      title: ["Từ trường Trái Đất", "Earth’s magnetic field", "地球磁场", "地球の磁場", "지구 자기장", "Champ magnétique terrestre"],
      summary: ["Tính độ lớn từ trường và góc nghiêng từ theo mômen lưỡng cực và vĩ độ.", "Explore field strength and inclination with dipole moment and latitude.", "根据偶极矩和纬度探索磁场强度与倾角。", "双極子モーメントと緯度から磁場の強さと伏角を調べます。", "쌍극자 모멘트와 위도로 자기장 세기와 복각을 탐구합니다.", "Explorez l’intensité et l’inclinaison du champ selon le moment dipolaire et la latitude."],
      explanation: ["Từ trường gần bề mặt Trái Đất có thể xấp xỉ bằng lưỡng cực; kim la bàn nghiêng xuống ở bán cầu bắc và ngược lại ở bán cầu nam.", "Earth’s near-surface field can be approximated by a dipole; a compass needle dips downward in the north and upward in the south.", "地球近地表磁场可近似为偶极场；指南针在北半球向下倾，在南半球向上倾。", "地球の地表付近の磁場は双極子で近似できます。方位磁針は北半球で下向き、南半球で上向きに傾きます。", "지구 표면 부근 자기장은 쌍극자로 근사할 수 있습니다. 나침반 바늘은 북반구에서 아래로, 남반구에서 위로 기웁니다.", "Le champ proche de la surface terrestre peut être approché par un dipôle ; l’aiguille d’une boussole s’incline vers le bas au nord et vers le haut au sud."],
      params: [
        { label: ["Mômen lưỡng cực tương đối", "Relative dipole moment", "相对偶极矩", "相対双極子モーメント", "상대 쌍극자 모멘트", "Moment dipolaire relatif"], min: 0.5, max: 1.5, step: 0.05, value: 1, unit: "1", digits: 2 },
        { label: ["Vĩ độ từ", "Magnetic latitude", "磁纬度", "磁気緯度", "자기 위도", "Latitude magnétique"], min: 0, max: 90, step: 1, value: 45, unit: "°", digits: 0 }
      ],
      metrics: [
        { label: ["Độ lớn từ trường bề mặt", "Surface field strength", "地表磁场强度", "地表磁場の強さ", "표면 자기장 세기", "Intensité du champ en surface"], unit: "nT", digits: 0, calc:function(p,v){ return 31000*v[0]/Math.sqrt(1+3*Math.pow(Math.sin(v[1]*Math.PI/180),2)); } },
        { label: ["Độ nghiêng từ", "Magnetic inclination", "磁倾角", "伏角", "자기 복각", "Inclinaison magnétique"], unit: "°", digits: 1, calc:function(p,v){ return Math.atan2(2*Math.sin(v[1]*Math.PI/180),Math.cos(v[1]*Math.PI/180))*180/Math.PI; } },
        { label: ["Từ trường tại xích đạo", "Equatorial field", "赤道磁场", "赤道磁場", "적도 자기장", "Champ à l’équateur"], unit: "nT", digits: 0, calc:function(p,v){ return 31000*v[0]; } }
      ]
    }
  ],
  physics: typeof PHYSICS_LESSONS !== 'undefined' ? PHYSICS_LESSONS : [],
  biology: typeof BIOLOGY_LESSONS !== 'undefined' ? BIOLOGY_LESSONS : []
};


  const SUBJECT_ORDER = ['nuclear', 'astronomy', 'earth', 'physics', 'biology'];
  const STEM_UI = {
    choose: ['Chọn bài mô phỏng', 'Choose a simulation', '选择模拟实验', 'シミュレーションを選択', '시뮬레이션 선택', 'Choisir une simulation'],
    parameters: ['Thông số tương tác', 'Interactive parameters', '交互参数', 'インタラクティブパラメータ', '상호작용 매개변수', 'Paramètres interactifs'],
    start: ['Bắt đầu', 'Start', '开始', '開始', '시작', 'Démarrer'],
    pause: ['Tạm dừng', 'Pause', '暂停', '一時停止', '일시정지', 'Pause'],
    resume: ['Tiếp tục', 'Resume', '继续', '再開', '계속', 'Reprendre'],
    again: ['Chạy lại', 'Run again', '重新运行', 'もう一度実行', '다시 실행', 'Relancer'],
    running: ['Đang chạy', 'Running', '运行中', '実行中', '실행 중', 'En cours'],
    ready: ['Sẵn sàng', 'Ready', '就绪', '準備完了', '준비됨', 'Prêt'],
    paused: ['Đã tạm dừng', 'Paused', '已暂停', '一時停止中', '일시정지됨', 'En pause'],
    done: ['Hoàn tất', 'Complete', '完成', '完了', '완료', 'Terminé'],
    status: ['Trạng thái', 'Status', '状态', '状態', '상태', 'État'],
    progress: ['Tiến trình', 'Progress', '进度', '進捗', '진행률', 'Progression'],
    canvas: ['Mô phỏng tương tác', 'Interactive simulation', '交互式模拟', 'インタラクティブシミュレーション', '상호작용 시뮬레이션', 'Simulation interactive'],
    narration: ['Hướng dẫn học tập', 'Study guide', '学习指导', '学習ガイド', '학습 안내', 'Guide d’étude'],
    lessonGoal: ['Mục tiêu:', 'Goal:', '目标：', '目標：', '목표:', 'Objectif :'],
    narrationReady: ['Nhấn Bắt đầu để chạy mô hình. Trong lúc chạy, thay đổi thông số sẽ cập nhật kết quả ngay.', 'Press Start to see the model in motion. You can change parameters while it runs and watch the result immediately.', '点击开始观察模型运动。运行过程中仍可调整参数并立即查看结果。', '開始を押してモデルの動きを見ましょう。実行中でもパラメータを変え、結果をすぐに確認できます。', '시작을 눌러 모델의 움직임을 보세요. 실행 중에도 매개변수를 바꾸고 결과를 바로 확인할 수 있습니다.', 'Appuyez sur Démarrer pour voir le modèle en mouvement. Vous pouvez modifier les paramètres pendant la simulation et observer le résultat immédiatement.'],
    stageObserve: ['Giai đoạn 1 · Nhìn mô hình', 'Stage 1 · Watch the model', '第1阶段 · 观察模型', '段階1 · モデルを見る', '1단계 · 모델 관찰', 'Étape 1 · Observer le modèle'],
    stageFollow: ['Giai đoạn 2 · Thử và so sánh', 'Stage 2 · Test and compare', '第2阶段 · 试验与比较', '段階2 · 試して比較', '2단계 · 시험하고 비교', 'Étape 2 · Tester et comparer'],
    stageExplain: ['Giai đoạn 3 · Hiểu nguyên nhân', 'Stage 3 · Understand why', '第3阶段 · 理解原因', '段階3 · 原因を理解する', '3단계 · 원리 이해', 'Étape 3 · Comprendre pourquoi'],
    watchPrefix: ['Cách nhìn:', 'What to watch:', '观察要点：', '観察ポイント：', '관찰 포인트:', 'À observer :'],
    tryPrefix: ['Thử đổi lần lượt:', 'Try changing these one at a time:', '请依次尝试调整：', '次の値を一つずつ変えてみましょう：', '다음 값을 하나씩 바꾸어 보세요:', 'Essayez de modifier ces valeurs une par une :'],
    watchMetricsPrefix: ['Sau mỗi lần, xem', 'After each change, watch', '每次调整后观察', '変更するたびに確認するのは', '각 변경 후 관찰할 값은', 'Après chaque changement, observez'],
    oneAtATime: ['Đổi mỗi lần một thông số để thấy rõ yếu tố nào làm kết quả thay đổi.', 'Change only one parameter at a time so you can tell exactly which factor causes the result.', '一次只改变一个参数，才能准确判断是哪个因素造成结果。', '一度に一つだけ変えると、どの要因が結果を生んだか分かりやすくなります。', '한 번에 하나씩만 바꾸어 어떤 요인이 결과를 만드는지 정확히 알 수 있습니다.', 'Ne modifiez qu’un paramètre à la fois pour identifier précisément le facteur qui produit le résultat.'],
    explainCheck: ['Đối chiếu phần giải thích này với các chỉ số bên dưới: số liệu đổi trực tiếp theo thông số vừa chọn.', 'Compare this explanation with the values below. An increase or decrease shows the effect of the parameters you selected.', '请把这段解释与下面的数值对照。数值的增减反映了你选择参数后的结果。', 'この説明を下の数値と照らし合わせましょう。数値の増減が、選んだパラメータの結果です。', '이 설명을 아래 수치와 비교하세요. 수치의 증감은 선택한 매개변수의 결과입니다.', 'Comparez cette explication aux valeurs ci-dessous. Leur augmentation ou leur diminution montre l’effet des paramètres choisis.'],
    completeHint: ['Đã chạy xong một lượt. Thử chỉnh lại một thông số rồi so sánh với lần trước.', 'You have completed the simulation. Try another parameter combination and compare the before-and-after results.', '你已完成模拟。请尝试另一组参数，并比较调整前后的结果。', 'シミュレーションが完了しました。別の組み合わせを試し、変更前後の結果を比較しましょう。', '시뮬레이션을 완료했습니다. 다른 매개변수 조합을 시도하고 변경 전후의 결과를 비교하세요.', 'Vous avez terminé la simulation. Essayez une autre combinaison de paramètres et comparez les résultats avant et après.'],
    nuclearProcess: ['Quá trình đang diễn ra. Hãy xem hạt tăng hay giảm, có phản ứng hay phân rã không, và đường đi của chúng thay đổi ra sao.', 'The process is unfolding. Watch whether particles increase or decrease, react or decay, and how their paths change.', '过程正在发生。请观察粒子是增加还是减少、是否反应或衰变，以及运动路径如何变化。', '過程が進んでいます。粒子が増えるか減るか、反応や崩壊が起きるか、軌道がどう変わるかを観察しましょう。', '과정이 진행되고 있습니다. 입자가 늘거나 줄는지, 반응이나 붕괴가 일어나는지, 경로가 어떻게 변하는지 관찰하세요.', 'Le processus se déroule. Observez si les particules augmentent ou diminuent, réagissent ou se désintègrent, et comment leurs trajectoires changent.'],
    astronomyProcess: ['Thiên thể đang chuyển động hoặc phát sáng. Hãy xem quỹ đạo, nhiệt độ và độ sáng thay đổi thế nào theo thời gian.', 'Celestial objects are moving or shining. Watch how their orbits, temperature, and brightness change over time.', '天体正在运动或发光。请观察它们的轨道、温度和亮度如何随时间变化。', '天体が動いたり光ったりしています。軌道、温度、明るさが時間とともにどう変わるかを観察しましょう。', '천체가 움직이거나 빛을 내고 있습니다. 궤도, 온도, 밝기가 시간에 따라 어떻게 변하는지 관찰하세요.', 'Les objets célestes se déplacent ou brillent. Observez comment leur orbite, leur température et leur luminosité évoluent dans le temps.'],
    earthProcess: ['Các lớp, mảng hoặc dòng chảy đang thay đổi. Hãy xem chúng dịch chuyển về đâu, nhanh hay chậm và tạo ra kết quả gì.', 'Layers, plates, or flows are changing. Watch where they move, how fast they move, and what result follows.', '地层、板块或流动正在变化。请观察它们向哪里移动、快慢如何，以及产生什么结果。', '地層、プレート、流れが変化しています。どこへ、どの速さで動き、どんな結果が生じるかを観察しましょう。', '지층, 판 또는 흐름이 변화하고 있습니다. 어디로 얼마나 빨리 움직이고 어떤 결과가 생기는지 관찰하세요.', 'Les couches, plaques ou écoulements changent. Observez où ils vont, à quelle vitesse et quel résultat en découle.'],
    nuclearObserve: ['Chú ý màu sắc, số lượng và đường đi của hạt. Màu khác nhau biểu diễn loại hạt khác nhau; chuyển động được phóng to để dễ quan sát.', 'Watch the particles’ colors, number, and paths. Different colors represent different particle types; motion is enlarged for clarity.', '注意粒子的颜色、数量和运动路径。不同颜色代表不同粒子；运动已放大以便观察。', '粒子の色、数、軌道に注目しましょう。色は粒子の種類、動きは見やすくするため拡大されています。', '입자의 색, 수, 경로를 살펴보세요. 색은 입자 종류를 나타내며 움직임은 관찰하기 쉽게 확대했습니다.', 'Observez la couleur, le nombre et les trajectoires des particules. Les couleurs distinguent les types de particules ; les mouvements sont agrandis pour plus de clarté.'],
    astronomyObserve: ['Chú ý vị trí, quỹ đạo, kích thước và màu sắc. Màu thường biểu thị nhiệt độ; khoảng cách và thời gian đã được rút gọn.', 'Watch position, orbit, size, and color. Color often represents temperature; distances and time are compressed.', '注意位置、轨道、大小和颜色。颜色通常表示温度；距离和时间已经压缩。', '位置、軌道、大きさ、色に注目しましょう。色は温度を示し、距離と時間は短縮されています。', '위치, 궤도, 크기, 색을 살펴보세요. 색은 보통 온도를 나타내며 거리와 시간은 압축했습니다.', 'Observez la position, l’orbite, la taille et la couleur. La couleur représente souvent la température ; les distances et le temps sont compressés.'],
    earthObserve: ['Chú ý các lớp, mảng và mũi tên dòng chảy. Mũi tên cho biết chiều chuyển động; tốc độ và quy mô đã được phóng đại.', 'Watch the layers, plates, and flow arrows. Arrows show direction; speed and scale are enlarged.', '注意地层、板块和流动箭头。箭头表示运动方向；速度和比例已经放大。', '地層、プレート、流れの矢印に注目しましょう。矢印は方向を示し、速さと規模は拡大されています。', '지층, 판, 흐름 화살표를 살펴보세요. 화살표는 방향을 나타내며 속도와 규모는 확대했습니다.', 'Observez les couches, plaques et flèches des écoulements. Les flèches indiquent le sens ; la vitesse et l’échelle sont agrandies.'],
    currentMetrics: ['Chỉ số hiện tại', 'Current metrics', '当前指标', '現在の指標', '현재 지표', 'Indicateurs actuels'],
    nuclearCaption: ['Mô hình khái niệm, không theo tỷ lệ và không mô tả thiết kế vũ khí.', 'Conceptual model, not to scale; it does not describe weapon design.', '概念模型，不按比例绘制，也不描述武器设计。', '概念モデルであり、縮尺ではなく、兵器の設計は示していません。', '축척이 아닌 개념 모델이며 무기 설계를 설명하지 않습니다.', 'Modèle conceptuel, hors échelle ; il ne décrit pas la conception d’armes.'],
    astroCaption: ['Mô hình 2.5D giáo dục, các khoảng cách và thời gian được rút gọn để dễ quan sát.', 'Educational 2.5D model; distances and time are compressed for clarity.', '教育用 2.5D 模型，距离和时间经过压缩以便观察。', '教育用の2.5Dモデルです。距離と時間を短縮して観察しやすくしています。', '교육용 2.5D 모델이며 관찰을 쉽게 하기 위해 거리와 시간을 압축했습니다.', 'Modèle éducatif 2.5D ; distances et temps sont compressés pour faciliter l’observation.'],
    earthCaption: ['Mô hình 2.5D giáo dục, tốc độ và quy mô được điều chỉnh để dễ quan sát.', 'Educational 2.5D model; speed and scale are adjusted for clarity.', '教育用 2.5D 模型，速度和比例经过调整以便观察。', '教育用の2.5Dモデルです。速度と規模を調整して観察しやすくしています。', '교육용 2.5D 모델이며 관찰을 쉽게 하기 위해 속도와 규모를 조정했습니다.', 'Modèle éducatif 2.5D ; vitesse et échelle sont ajustées pour faciliter l’observation.']
  };











// SUBJECT_EXTENSION_ENGINE:START
  const SUBJECT_DETAILS = {
    "chain-fast": [
      "Mỗi hạt nhân phân hạch có thể tạo ra các nơtron mới; các nơtron này lại có thể gây ra phân hạch tiếp theo. Hệ số tái tạo k cho biết trung bình mỗi thế hệ tiếp theo có bao nhiêu nơtron so với thế hệ trước: k nhỏ hơn 1 làm chuỗi tắt dần, k bằng 1 giữ ổn định và k lớn hơn 1 làm số phản ứng tăng theo cấp số nhân. Phần năng lượng giữ lại chủ yếu ảnh hưởng đến độ sáng và sóng năng lượng, không phải là một đại lượng đo bằng năng lượng thật.",
      "A fission event can release neutrons that trigger further fissions. The reproduction factor k is the average number of next-generation neutrons per previous-generation neutron: below 1 the chain dies out, at 1 it remains steady, and above 1 it grows exponentially. Retained energy mainly changes the visual brightness and energy-wave intensity; it is not a measurement of real explosive yield.",
      "一次裂变释放的中子可能触发后续裂变。再生系数 k 表示每一代中子相对于上一代的平均数量：k 小于 1 时链式反应衰减，等于 1 时保持稳定，大于 1 时按指数增长。能量保留比例主要改变视觉亮度和能量波强度，并不代表真实爆炸当量。",
      "核分裂で放出された中性子が次の分裂を引き起こします。再生係数 k は前の世代に対する次の世代の中性子数の平均です。k が 1 未満なら減衰、1 なら定常、1 を超えると指数関数的に増えます。保持されるエネルギー割合は主に明るさとエネルギー波の強さを変え、実際の爆発エネルギーを表すものではありません。",
      "핵분열로 방출된 중자가 추가 핵분열을 일으킬 수 있습니다. 재생 계수 k는 이전 세대 중자당 다음 세대 중자의 평균 수입니다. k가 1보다 작으면 감쇠하고, 1이면 안정적이며, 1보다 크면 지수적으로 증가합니다. 유지되는 에너지 비율은 주로 시각적 밝기와 에너지 파동을 바꾸며 실제 폭발 에너지를 나타내지 않습니다.",
      "Une fission peut libérer des neutrons qui déclenchent d’autres fissions. Le facteur k compare le nombre de neutrons d’une génération à celui de la précédente : inférieur à 1, la chaîne s’éteint ; égal à 1, elle reste stable ; supérieur à 1, elle croît exponentiellement. L’énergie retenue modifie surtout l’éclat visuel et les ondes, sans représenter un rendement réel."
    ],
    "reactor-control": [
      "Trong lò phản ứng được mô hình hóa, thanh điều khiển hấp thụ bớt nơtron để điều chỉnh tốc độ duy trì chuỗi phản ứng. Khi công suất tăng, hệ số phản hồi nhiệt có thể làm giảm khả năng phân hạch hoặc làm tăng hấp thụ; khi công suất giảm, lò có thể tự ổn định nếu các hệ số được chọn phù hợp. Mô hình chỉ minh họa nguyên lý điều khiển tương đối và không mô tả cấu tạo hay vận hành một thiết bị thực tế.",
      "In the modeled reactor, control rods absorb neutrons and regulate the sustained chain reaction. As power rises, thermal feedback can reduce reactivity or increase absorption; as power falls, a suitably chosen set of feedback coefficients can stabilize the system. The model illustrates relative control principles and does not describe the construction or operation of a real device.",
      "在反应堆模型中，控制棒吸收中子，从而调节持续进行的链式反应。功率升高时，热反馈可以降低反应性；功率降低时，合适的反馈系数可以使系统稳定。该模型只说明相对的控制原理，不描述真实装置的结构或运行。",
      "モデルでは、制御棒が中性子を吸収して連鎖反応を調節します。出力が上がると熱反応によって反応性が下がり、適切なフィードバック係数なら出力が下がっても安定します。実在装置の構造や運転方法ではなく、制御原理を相対的に示すものです。",
      "모델에서 제어봉은 중자를 흡수하여 연쇄반응을 조절합니다. 출력이 증가하면 열 피드백이 반응성을 낮추고, 적절한 피드백 계수는 출력이 감소해도 시스템을 안정시킵니다. 실제 장치의 구조나 운용이 아니라 상대적인 제어 원리를 보여줍니다.",
      "Dans le modèle, les barres de contrôle absorbent des neutrons et régulent la réaction en chaîne. Lorsque la puissance augmente, la rétroaction thermique peut réduire la réactivité ; des coefficients adaptés peuvent aussi stabiliser une baisse de puissance. Le modèle explique des principes relatifs, sans décrire la construction ni l’exploitation d’un appareil réel."
    ],
    "critical-threshold": [
      "Điều kiện tới hạn được mô tả bằng sự cân bằng giữa nơtron sinh ra và nơtron bị hấp thụ hoặc thoát ra ngoài. Ở trạng thái dưới tới hạn, quần thể nơtron suy giảm; ở trạng thái tới hạn, nó có thể duy trì ổn định; ở trạng thái siêu tới hạn, nó tăng lên. Biên độ chuyển tiếp và độ trễ phản hồi trong mô hình là để quan sát khái niệm, không phải các giá trị vận hành.",
      "Criticality is represented by a balance between neutron production and neutron absorption or leakage. Below critical, the neutron population declines; at critical it can remain steady; above critical it grows. The transition rates and feedback delays are illustrative conceptual values, not operating specifications.",
      "临界状态用产生的中子与被吸收或泄漏的中子之间的平衡来表示。低于临界时中子数减少，临界时可以维持稳定，超过临界时中子数增加。模型中的过渡速率和反馈延迟仅用于说明概念，并非运行参数。",
      "臨界状態は、生成された中性子と吸収・漏れ出る中性子の釣り合いで表されます。未臨界では減り、臨界では保たれ、超臨界では増えます。遷移速度やフィードバックの遅れは概念を示す値であり、運転仕様ではありません。",
      "임계 상태는 생성된 중자와 흡수되거나 누출된 중자의 균형으로 표현됩니다. 아임계에서는 중자가 줄고, 임계에서는 유지되며, 초임계에서는 증가합니다. 모델의 전환 속도와 피드백 지연은 개념 설명용이며 운전 사양이 아닙니다.",
      "La criticité repose sur l’équilibre entre les neutrons produits et ceux absorbés ou perdus. Sous le seuil, la population diminue ; au seuil, elle peut rester stable ; au-dessus, elle croît. Les vitesses de transition et les délais de rétroaction sont illustratifs, et non des spécifications d’exploitation."
    ],
    "neutron-density": [
      "Mật độ nơtron phản ánh số hạt trong một đơn vị thể tích. Nơtron khuếch tán, va chạm, bị hấp thụ và có thể thoát khỏi vùng quan sát; vì vậy mật độ không chỉ phụ thuộc vào tốc độ sinh mà còn phụ thuộc vào thời gian tồn tại trung bình. Tăng mật độ ban đầu thường làm tăng tần suất va chạm, trong khi hệ số hấp thụ cao làm quần thể suy giảm nhanh hơn.",
      "Neutron density is the number of particles per unit volume. Neutrons diffuse, collide, are absorbed, and may escape the observation region, so density depends on both production and mean lifetime. A higher initial density usually raises collision frequency, while stronger absorption makes the population decay faster.",
      "中子密度是单位体积内的粒子数。中子会扩散、碰撞、被吸收，也可能离开观察区域，因此密度同时取决于产生速率和平均寿命。较高的初始密度通常增加碰撞频率，而较强的吸收会使中子数更快衰减。",
      "中性子密度は単位体積あたりの粒子数です。中性子は拡散、衝突、吸収を受け、観察領域から出ることもあるため、生成率と平均寿命の両方に依存します。初期密度が高いと衝突頻度が増え、吸収が強いと速やかに減衰します。",
      "중자 밀도는 단위 부피의 입자 수입니다. 중자는 확산하고 충돌하며 흡수되고 관찰 영역을 벗어날 수 있으므로 생성률과 평균 수명에 모두 영향을 받습니다. 초기 밀도가 높으면 충돌 빈도가 늘고, 흡수가 강하면 더 빨리 감쇠합니다.",
      "La densité de neutrons est le nombre de particules par unité de volume. Ils diffusent, entrent en collision, sont absorbés et peuvent quitter la région observée ; elle dépend donc de la production et de la durée de vie moyenne. Une densité initiale élevée augmente les collisions, tandis qu’une absorption forte accélère la décroissance."
    ],
    "alpha-beta-magnetic": [
      "Hạt mang điện tích chuyển động trong từ trường chịu lực Lorentz vuông góc với cả vận tốc và từ trường. Lực này làm quỹ đạo cong mà không làm thay đổi độ lớn vận tốc trong trường tĩnh. Bán kính cong tỉ lệ với động lượng và tỉ lệ nghịch với điện tích cùng cường độ từ trường; vì vậy hạt alpha nặng thường ít bị bẻ hơn beta trong cùng điều kiện.",
      "A charged particle in a magnetic field experiences a Lorentz force perpendicular to both its velocity and the field. This bends its path without changing its speed in a static field. Curvature depends on momentum divided by charge and field strength, so a heavier alpha particle is generally deflected less than a beta particle under comparable conditions.",
      "带电粒子在磁场中受到洛伦兹力，方向同时垂直于速度和磁场。该力使轨迹弯曲，但在静磁场中不改变速率。弯曲程度取决于动量、电荷量和磁场强度，因此在相近条件下，较重的 alpha 粒子通常比 beta 粒子偏转更小。",
      "荷電粒子は磁場中でローレンツ力を受けます。これは速度と磁場の両方に垂直で、静磁場では速さを変えずに軌道を曲げます。曲がり方は運動量、電荷、磁場強度に依存するため、同程度の条件では重いアルファ粒子の方がベータ粒子より偏向しにくくなります。",
      "대전 입자는 자기장에서 속도와 자기장에 모두 수직인 로렌츠 힘을 받습니다. 정자기장에서는 속도 크기를 바꾸지 않고 궤도를 구부립니다. 곡률은 운동량과 전하 및 자기장 세기에 의존하므로 비슷한 조건에서 무거운 알파 입자가 베타 입자보다 덜 휘어집니다.",
      "Une particule chargée subit dans un champ magnétique une force de Lorentz perpendiculaire à sa vitesse et au champ. Elle courbe la trajectoire sans modifier la vitesse dans un champ statique. La courbure dépend de la quantité de mouvement, de la charge et du champ ; une particule alpha, plus lourde, est donc généralement moins déviée qu’une particule bêta."
    ],
    "gamma-shield": [
      "Tia gamma là bức xạ điện từ không mang điện tích nên không bị từ trường làm lệch như hạt alpha hay beta. Khi đi qua vật liệu, cường độ tia giảm theo hàm mũ xấp xỉ I = I₀e⁻μˣ, trong đó μ phụ thuộc vào năng lượng photon và vật liệu. Chì chắn tia gamma tốt nhờ khối lượng riêng và số hiệu nguyên tử cao, nhưng hiệu quả thực tế còn phụ thuộc vào năng lượng, độ dày và cấu hình.",
      "Gamma rays are uncharged electromagnetic radiation, so a magnetic field does not bend them like alpha or beta particles. In matter their intensity decreases approximately as I = I₀e⁻μˣ, where μ depends on photon energy and material. Lead attenuates gamma effectively because of its density, but real protection also depends on energy, thickness, and geometry.",
      "伽马射线是不带电的电磁辐射，因此不会像 alpha 或 beta 粒子那样被磁场偏转。穿过物质时，其强度近似按 I = I₀e⁻μˣ 衰减，其中 μ 取决于光子能量和材料。铅密度高，因此减弱伽马射线效果较好，但实际防护还取决于能量、厚度和几何结构。",
      "ガンマ線は電荷を持たない電磁放射線なので、磁場によってアルファ線やベータ線のように曲がりません。物質中では強度がおよそ I = I₀e⁻μˣ で減衰し、μ は光子エネルギーと物質に依存します。鉛は密度が高く遮蔽に有効ですが、実際にはエネルギー、厚さ、配置も影響します。",
      "감마선은 전하가 없는 전자기 복사이므로 자기장에서 알파선이나 베타선처럼 휘어지지 않습니다. 물질을 통과하면 강도가 대략 I = I₀e⁻μˣ로 감쇠하며 μ는 광자 에너지와 재료에 따라 달라집니다. 납은 밀도가 높아 차폐에 효과적이지만 실제 효율은 에너지, 두께, 배치에도 영향을 받습니다.",
      "Les rayons gamma sont un rayonnement électromagnétique non chargé : un champ magnétique ne les courbe pas comme les particules alpha ou bêta. Dans la matière, leur intensité décroît approximativement selon I = I₀e⁻μˣ, où μ dépend de l’énergie et du matériau. Le plomb atténue bien les gamma grâce à sa densité, mais l’efficacité réelle dépend aussi de l’énergie, de l’épaisseur et de la géométrie."
    ],
    "half-life": [
      "Phân rã của mỗi hạt nhân là quá trình ngẫu nhiên với xác suất không đổi theo thời gian. Vì vậy số hạt nhân chưa phân rã giảm theo hàm mũ: N = N₀·2⁻ᵗ⁄ᵀ. Chu kỳ bán rã là khoảng thời gian trung bình để một nửa số hạt nhân ban đầu phân rã, chứ không phải mọi hạt nhân biến mất cùng lúc.",
      "Decay of each nucleus is random with a constant probability per unit time. The number of undecayed nuclei therefore falls exponentially: N = N₀·2⁻ᵗ⁄ᵀ. A half-life is the time for half of the remaining population to decay on average, not a synchronized event for every nucleus.",
      "每个原子核的衰变都是随机的，并且单位时间内的衰变概率保持不变。因此未衰变原子核数按指数规律减少：N = N₀·2⁻ᵗ⁄ᵀ。半衰期是平均剩余原子核中有一半发生衰变所需的时间，而不是所有原子核同时衰变。",
      "各原子核の崩壊はランダムで、単位時間あたりの確率は一定です。したがって未崩壊の原子核数は N = N₀·2⁻ᵗ⁄ᵀ と指数関数的に減ります。半減期は残りの集団の平均半分が崩壊する時間であり、すべてが同時に崩壊する時間ではありません。",
      "각 원자핵의 붕괴는 무작위이며 단위 시간당 확률은 일정합니다. 따라서 미붕괴 원자핵 수는 N = N₀·2⁻ᵗ⁄ᵀ로 지수 감소합니다. 반감기는 남은 집단의 평균 절반이 붕괴하는 시간이며 모든 원자핵이 동시에 붕괴하는 시간이 아닙니다.",
      "La décroissance de chaque noyau est aléatoire, avec une probabilité constante par unité de temps. Le nombre de noyaux non désintégrés diminue donc exponentiellement : N = N₀·2⁻ᵗ⁄ᵀ. La demi-vie est le temps nécessaire pour que la moitié de la population restante se désintègre en moyenne, et non pour que tous les noyaux disparaissent ensemble."
    ],
    "isotope-dating": [
      "Định tuổi đồng vị dựa trên tỷ lệ giữa đồng vị mẹ đã biết chu kỳ bán rã và đồng vị con tích lũy. Nếu mẫu là một hệ kín và tốc độ phân rã không đổi, thời gian có thể suy ra từ mức độ phân rã. Kết quả chịu ảnh hưởng của nhiễm bẩn, thất thoát đồng vị con và giả định thành phần ban đầu, nên thực tế cần hiệu chỉnh.",
      "Isotope dating uses the ratio between a parent isotope with a known half-life and its accumulated daughter product. If the sample is closed and decay is constant, elapsed time can be inferred from the decay fraction. Contamination, daughter loss, and assumptions about the initial composition can affect the result and require correction in practice.",
      "同位素测年利用已知半衰期的母体同位素与累积子体产物之间的比例。如果样品保持封闭且衰变恒定，就可以根据衰变比例推算时间。污染、子体丢失以及初始成分假设都会影响结果，实际应用中需要校正。",
      "同位体年代測定は、既知の半減期を持つ親同位体と蓄積した娘同位体の比を用います。試料が閉鎖系で崩壊が一定なら、崩壊の割合から経過時間を推定できます。汚染、娘同位体の損失、初期組成の仮定などが結果に影響するため、実際には補正が必要です。",
      "동위원소 연대 측정은 알려진 반감기를 가진 모체 동위원소와 축적된 자손 생성물의 비율을 이용합니다. 시료가 폐쇄계이고 붕괴가 일정하면 붕괴 비율로 경과 시간을 추정할 수 있습니다. 오염, 자손 생성물 손실, 초기 조성 가정이 결과에 영향을 주어 실제로는 보정이 필요합니다.",
      "La datation isotopique utilise le rapport entre un isotope parent de demi-vie connue et le produit fille accumulé. Si l’échantillon est fermé et la décroissance constante, le temps écoulé peut être déduit de la fraction désintégrée. La contamination, la perte de produits filles et les hypothèses sur la composition initiale peuvent nécessiter des corrections."
    ],
    "binding-energy": [
      "Khối lượng của một hạt nhân thường nhỏ hơn tổng khối lượng các nuclon riêng lẻ; chênh lệch này gọi là độ hụt khối. Năng lượng liên kết tương ứng là Δmc², còn năng lượng liên kết trên mỗi nuclon cho biết mức độ gắn bó trung bình. Đường cong này đạt gần đỉnh ở vùng sắt-niken, giải thích vì sao phân hạch hạt nhân nặng và nhiệt hạch hạt nhân nhẹ đều có thể giải phóng năng lượng.",
      "A nucleus usually has less mass than the sum of its separate nucleons; the difference is the mass defect. Its binding energy is Δmc², and binding energy per nucleon describes average cohesion. The curve peaks near iron-nickel, explaining why both fission of heavy nuclei and fusion of light nuclei can release energy.",
      "原子核的质量通常小于各核子质量之和，这个差值称为质量亏损。对应的结合能为 Δmc²，而每个核子的平均结合能表示平均束缚程度。结合能曲线在铁镍附近接近峰值，因此重核裂变和轻核聚变都能释放能量。",
      "原子核の質量は通常、個々の核子の質量の合計より小さく、その差を質量欠損と呼びます。対応する結合エネルギーは Δmc²、核子当たりの結合エネルギーは平均の結びつきを示します。鉄ニッケル付近で最大になるため、重い核の分裂と軽い核の融合の両方がエネルギーを放出できます。",
      "원자핵의 질량은 보통 개별 핵자 질량의 합보다 작으며 이 차이를 질량 결손이라고 합니다. 해당 결합 에너지는 Δmc²이고, 핵자당 결합 에너지는 평균 결합 정도를 나타냅니다. 곡선은 철-니켈 부근에서 최대가 되므로 무거운 핵의 핵분열과 가벼운 핵의 핵융합 모두 에너지를 방출할 수 있습니다.",
      "Un noyau possède généralement une masse inférieure à la somme de ses nucléons séparés : c’est le défaut de masse. L’énergie de liaison correspondante est Δmc², et l’énergie par nucléon mesure la cohésion moyenne. La courbe atteint son maximum vers le fer-nickel, ce qui explique que la fission des noyaux lourds et la fusion des noyaux légers peuvent toutes deux libérer de l’énergie."
    ],
    "u235-fission": [
      "Khi một hạt nhân U-235 hấp thụ nơtron, nó có thể chuyển sang trạng thái kích thích và phân hạch thành các mảnh nhẹ hơn, đồng thời giải phóng năng lượng và thường tạo ra thêm nơtron. Năng lượng chủ yếu nằm ở động năng của mảnh hạt nhân và được chuyển thành nhiệt khi va chạm với vật liệu xung quanh. Mô hình chỉ thể hiện quá trình khái niệm, không cung cấp khối lượng, kích thước, bố trí hay năng lượng thực tế của thiết bị.",
      "After absorbing a neutron, a U-235 nucleus can become excited and split into lighter fragments, releasing energy and usually additional neutrons. Much of the energy initially appears as fragment kinetic energy and becomes heat through interactions with surrounding material. This conceptual model does not provide masses, dimensions, arrangements, or real device yields.",
      "U-235 原子核吸收中子后可能进入激发态并分裂成较轻的碎片，同时释放能量并通常产生更多中子。能量起初主要存在于碎片的动能中，并通过与周围物质相互作用转化为热。该概念模型不提供质量、尺寸、排列或真实装置的当量。",
      "U-235 原子核が中性子を吸収すると励起され、より軽い核分裂片に分かれ、エネルギーと通常は追加の中性子を放出します。エネルギーの多くは最初、分裂片の運動エネルギーとして現れ、周囲の物質との相互作用で熱になります。この概念モデルは質量、寸法、配置、実装置のエネルギー量を示しません。",
      "U-235 원자핵은 중자를 흡수하면 들뜬 상태가 되어 더 가벼운 핵분열 조각으로 나뉘며 에너지와 대체로 추가 중자를 방출합니다. 에너지는 처음에 주로 조각의 운동 에너지로 나타나고 주변 물질과의 상호작용으로 열이 됩니다. 이 개념 모델은 질량, 크기, 배열 또는 실제 장치의 에너지량을 제공하지 않습니다.",
      "Après absorption d’un neutron, un noyau d’U-235 peut s’exciter et se scinder en fragments plus légers, en libérant de l’énergie et généralement des neutrons supplémentaires. L’énergie apparaît d’abord surtout comme énergie cinétique des fragments, puis se transforme en chaleur dans la matière environnante. Ce modèle conceptuel ne fournit ni masses, dimensions, agencement, ni rendement d’un dispositif réel."
    ],
    "dt-fusion-lawson": [
      "Nhiệt hạch deuteri–triti kết hợp hai hạt nhân nhẹ thành helium và một nơtron, giải phóng năng lượng. Để đạt mức tự duy trì đáng kể, plasma cần có đồng thời mật độ, nhiệt độ và thời gian giam giữ đủ lớn; tích nτT thường được dùng để so sánh các điều kiện. Mô hình minh họa cân bằng giữa tốc độ phản ứng và mất năng lượng, không mô tả thiết kế lò hay cách chế tạo vũ khí.",
      "Deuterium–tritium fusion combines two light nuclei into helium and a neutron, releasing energy. Significant self-sustaining conditions require sufficient density, temperature, and confinement time together; the product nτT is commonly used to compare them. The model illustrates reaction–loss balance without describing reactor construction or weapon manufacture.",
      "氘氚聚变把两个轻原子核结合成氦和一个中子并释放能量。要实现显著的自持条件，等离子体需要同时具有足够的密度、温度和约束时间，常用乘积 nτT 进行比较。该模型说明反应与能量损失之间的平衡，不描述反应堆建造或武器制造。",
      "重水素・三重水素の融合では、二つの軽い原子核がヘリウムと一個の中性子になり、エネルギーを放出します。顕著な自己持続には密度、温度、閉じ込め時間が同時に必要で、その比較に nτT が使われます。モデルは反応と損失の釣り合いを示し、炉の建設や兵器の製造方法は示しません。",
      "중수소-삼중수소 핵융합은 두 가벼운 원자핵이 헬륨과 중자로 결합하며 에너지를 방출합니다. 의미 있는 자급 조건에는 밀도, 온도, 가둠 시간이 함께 충분해야 하며 비교에 nτT를 사용합니다. 모델은 반응과 손실의 균형을 보여주며 원자로 건설이나 무기 제조 방법을 설명하지 않습니다.",
      "La fusion deutérium-tritium réunit deux noyaux légers pour former de l’hélium et un neutron, en libérant de l’énergie. Des conditions de maintien significatives exigent simultanément une densité, une température et un temps de confinement suffisants ; le produit nτT sert à les comparer. Le modèle montre l’équilibre réaction–pertes, sans décrire la construction d’un réacteur ni la fabrication d’armes."
    ],
    "core-overheat": [
      "Sau khi phản ứng dây chuyền dừng, các sản phẩm phân hạch vẫn tiếp tục phân rã và sinh nhiệt phân rã. Nếu tốc độ sinh nhiệt vượt quá khả năng tải nhiệt, nhiệt độ vùng hoạt tăng lên và làm giảm độ bền vật liệu. Các mô hình an toàn phải xét cả phản hồi nhiệt lẫn khả năng tản nhiệt, chứ không chỉ nhìn công suất tức thời.",
      "After the chain reaction stops, fission products continue decaying and producing decay heat. If heat generation exceeds heat removal, core temperature rises and material reliability can decline. Safety models consider thermal feedback and heat-transfer capability, not just instantaneous power.",
      "链式反应停止后，裂变产物仍会衰变并产生衰变热。如果产热超过排热，堆芯温度就会上升，材料可靠性可能下降。安全模型同时考虑热反馈和排热能力，而不只是瞬时功率。",
      "連鎖反応が止まっても核分裂生成物は崩壊を続け、崩壊熱を発生します。発生熱が除熱を上回ると炉心温度が上がり、材料の信頼性が低下する可能性があります。安全モデルは瞬時出力だけでなく、熱反応と除熱能力も考慮します。",
      "연쇄반응이 멈춘 뒤에도 핵분열 생성물은 붕괴를 계속하며 붕괴열을 발생합니다. 발생 열이 제거 열보다 크면 노심 온도가 올라가고 재료 신뢰성이 떨어질 수 있습니다. 안전 모델은 순간 출력뿐 아니라 열 피드백과 제열 능력도 고려합니다.",
      "Après l’arrêt de la réaction en chaîne, les produits de fission continuent à se désintégrer et produisent de la chaleur de décroissance. Si la production dépasse l’évacuation, la température du cœur augmente et la fiabilité des matériaux peut diminuer. Les modèles de sûreté considèrent la rétroaction thermique et la capacité d’évacuation, pas seulement la puissance instantanée."
    ],
    "passive-safety": [
      "An toàn thụ động sử dụng các cơ chế tự nhiên như trọng lực, đối lưu, dẫn nhiệt và giãn nở nhiệt để duy trì hoặc điều chỉnh trạng thái an toàn mà không phụ thuộc vào nguồn điện bên ngoài. Hiệu quả phụ thuộc vào hình học, vật liệu và điều kiện nhiệt; mô hình này chỉ cho thấy xu hướng truyền nhiệt và phản hồi, không phải thiết kế một hệ thống cụ thể.",
      "Passive safety uses natural mechanisms such as gravity, convection, conduction, and thermal expansion to maintain or reach a safe state without external electrical power. Effectiveness depends on geometry, materials, and thermal conditions; this model only shows heat-transfer and feedback trends, not a specific system design.",
      "被动安全利用重力、对流、传导和热膨胀等自然机制，在不依赖外部电源的情况下维持或达到安全状态。其效果取决于几何结构、材料和热条件；该模型只展示传热与反馈趋势，不代表具体系统设计。",
      "受動安全は、重力、対流、伝導、熱膨張などの自然な仕組みを用い、外部電源に頼らず安全状態を維持または到達させます。効果は形状、材料、熱条件に依存し、このモデルは伝熱と反応の傾向だけを示すもので、特定システムの設計ではありません。",
      "피동 안전은 중력, 대류, 전도, 열팽창 같은 자연 메커니즘을 이용해 외부 전원 없이 안전 상태를 유지하거나 도달합니다. 효과는 형상, 재료, 열 조건에 따라 달라지며 이 모델은 특정 시스템 설계가 아니라 열전달과 피드백 경향만 보여줍니다.",
      "La sûreté passive utilise des mécanismes naturels comme la gravité, la convection, la conduction et la dilatation thermique pour maintenir ou atteindre un état sûr sans alimentation électrique externe. Son efficacité dépend de la géométrie, des matériaux et des conditions thermiques ; le modèle montre seulement des tendances de transfert et de rétroaction, pas la conception d’un système précis."
    ],
    "tokamak-cross-section": [
      "Tokamak dùng từ trường xoắn để giam giữ plasma trong buồng chân không hình xuyến. Thành phần xoắn quanh trục dài kết hợp với thành phần quanh tiết diện tạo ra các đường cảm từ xoắn, giúp hạt tích điện chuyển động theo quỹ đạo bao quanh lõi. Chế độ mặt cắt làm mờ vỏ ngoài để thấy plasma; đây là mô hình giáo dục về cấu trúc và nguyên lý, không phải bản vẽ kỹ thuật.",
      "A tokamak uses a twisted magnetic field to confine plasma inside a toroidal vacuum chamber. The toroidal and poloidal field components combine into helical field lines, guiding charged particles around the core. Cutaway mode fades the outer shell to reveal the plasma; this is an educational structure-and-principle model, not an engineering drawing.",
      "托卡马克利用扭转磁场将等离子体约束在环形真空室内。环向和极向磁场分量组合成螺旋磁场线，引导带电粒子绕核心运动。剖面模式会淡化外壳以显示等离子体；这是关于结构和原理的教育模型，不是工程图纸。",
      "トカマクはねじれた磁場で、環状真空室内のプラズマを閉じ込めます。トロイダル成分とポロイダル成分が組み合わさってらせん状の磁力線を作り、荷電粒子を芯の周りに導きます。断面モードは外殻を薄くしてプラズマを見せます。教育用の構造・原理モデルであり、設計図ではありません。",
      "토카마크는 꼬인 자기장으로 환형 진공 챔버 안의 플라즈마를 가둡니다. 토로이달 성분과 폴로이달 성분이 결합해 나선형 자기력선을 만들고 대전 입자를 중심 주변으로 안내합니다. 단면 모드는 외벽을 흐리게 해 플라즈마를 보여줍니다. 교육용 구조와 원리 모델이며 설계도면이 아닙니다.",
      "Un tokamak confine le plasma dans une chambre toroïdale à l’aide d’un champ magnétique torsadé. Les composantes toroïdale et poloïdale forment des lignes hélicoïdales qui guident les particules chargées autour du cœur. Le mode coupe atténue la paroi pour révéler le plasma ; il s’agit d’un modèle éducatif de structure et de principe, non d’un plan technique."
    ],
    "neutron-moderation": [
      "Neutron nhanh chậm lại qua các lần va chạm với hạt nhân nhẹ trong chất làm chậm, truyền một phần động năng sang hạt nhân đích. Một chất làm chậm hiệu quả cần làm chậm tốt mà ít hấp thụ neutron; mô hình không mô phỏng kích thước hay cấu hình lắp ghép thực tế.",
      "Fast neutrons can be slowed by collisions with light nuclei in a moderator. These collisions transfer some neutron kinetic energy to the target nuclei and reshape the energy distribution. An effective moderator balances strong slowing with low absorption; the model does not provide assembly geometry or dimensions.",
      "快中子可以通过与慢化材料中的轻原子核碰撞而减速。碰撞把部分中子动能传递给靶核，并改变能量分布。有效的慢化材料需要在良好的减速能力和低吸收之间取得平衡；该模型不提供装配几何或尺寸。",
      "高速中性子は減速材中の軽い原子核との衝突で減速されます。衝突によって中性子の運動エネルギーの一部が標的核に移り、エネルギー分布も変わります。良い減速材は十分な減速と低い吸収を両立する必要があり、モデルは組み立ての形状や寸法を示しません。",
      "고속 중자는 감속재의 가벼운 원자핵과 충돌하여 느려질 수 있습니다. 충돌은 중자 운동 에너지의 일부를 표적 핵으로 옮기고 에너지 분포를 바꿉니다. 효과적인 감속재는 충분한 감속과 낮은 흡수를 균형시켜야 하며 모델은 조립 형상이나 치수를 제공하지 않습니다.",
      "Les neutrons rapides peuvent être ralentis par des collisions avec des noyaux légers d’un modérateur. Les collisions transfèrent une partie de leur énergie cinétique aux noyaux cibles et modifient la distribution énergétique. Un bon modérateur concilie ralentissement efficace et faible absorption ; le modèle ne fournit ni géométrie ni dimensions d’assemblage."
    ],
    "proton-proton": [
      "Chuỗi proton-proton là con đường nhiệt hạch chính trong các ngôi sao có nhiệt độ lõi như Mặt Trời. Qua nhiều bước, bốn proton hợp nhất thành một hạt nhân helium, đồng thời giải phóng positron, neutrino và năng lượng. Bước tương tác yếu chuyển proton thành neutron diễn ra chậm, góp phần giữ cho sao tiêu hao nhiên liệu trong hàng tỷ năm.",
      "The proton–proton chain is the main fusion path in stars with core temperatures like the Sun. Through several steps, four protons form a helium nucleus while releasing positrons, neutrinos, and energy. The weak-interaction step that changes a proton into a neutron is slow and helps set the star’s fuel-consumption rate.",
      "质子—质子链是核心温度类似太阳的恒星中的主要聚变路径。经过多个步骤，四个质子形成氦核，同时释放正电子、中微子和能量。涉及质子转变为中子的弱相互作用步骤很慢，有助于决定恒星消耗燃料的速度。",
      "陽子–陽子連鎖は、太陽のような中心温度を持つ恒星の主な融合経路です。いくつかの段階を経て四つの陽子がヘリウム核になり、陽電子、ニュートリノ、エネルギーを放出します。陽子が中性子に変わる弱い相互作用の段階が遅く、燃料消費速度を左右します。",
      "양성자-양성자 사슬은 태양과 같은 중심 온도를 가진 별의 주요 핵융합 경로입니다. 여러 단계를 거쳐 네 양성자가 헬륨 핵이 되며 양전자, 중성미자, 에너지를 방출합니다. 양성자가 중자로 바뀌는 약한 상호작용 단계가 느려 별의 연료 소모 속도를 좌우합니다.",
      "La chaîne proton–proton est la principale voie de fusion dans les étoiles dont la température centrale est comparable à celle du Soleil. Plusieurs étapes transforment quatre protons en noyau d’hélium en libérant positrons, neutrinos et énergie. L’étape faible, qui transforme un proton en neutron, est lente et contribue à fixer la vitesse de consommation du carburant."
    ],
    "cno-cycle": [
      "Chu trình CNO dùng carbon, nitrogen và oxygen làm chất xúc tác để chuyển bốn proton thành helium. Các hạt nhân nặng không bị tiêu thụ ròng trong chu trình đóng, nhưng tồn tại ở trạng thái cân bằng phong phú. Chu trình này nhạy với nhiệt độ hơn chuỗi proton–proton nên đóng góp quan trọng trong các ngôi sao lớn hơn và nóng hơn.",
      "The CNO cycle uses carbon, nitrogen, and oxygen as catalysts to convert four protons into helium. The heavy nuclei are not consumed net in the closed cycle but exist in a changing equilibrium abundance. Because the cycle is more temperature-sensitive than the proton–proton chain, it is important in larger, hotter stars.",
      "CNO 循环以碳、氮和氧为催化剂，把四个质子转化为氦。在闭合循环中，重核不会被净消耗，而是处于不断变化的平衡丰度中。该循环对温度比质子—质子链更敏感，因此对较大、较热的恒星很重要。",
      "CNO サイクルは、炭素、窒素、酸素を触媒として四つの陽子をヘリウムに変えます。閉じたサイクルでは重い核は正味で消費されず、平衡に近い存在量で循環します。陽子–陽子連鎖より温度に敏感なため、大きく熱い恒星で重要になります。",
      "CNO 순환은 탄소, 질소, 산소를 촉매로 사용해 네 양성자를 헬륨으로 바꿉니다. 닫힌 순환에서는 무거운 핵이 순소모되지 않고 변화하는 평형 풍도로 존재합니다. 양성자-양성자 사슬보다 온도에 민감하여 더 크고 뜨거운 별에서 중요합니다.",
      "Le cycle CNO utilise carbone, azote et oxygène comme catalyseurs pour transformer quatre protons en hélium. Dans le cycle fermé, les noyaux lourds ne sont pas consommés globalement, mais restent dans un équilibre dynamique. Plus sensible à la température que la chaîne proton–proton, il est important dans les étoiles plus massives et plus chaudes."
    ],
    "red-dwarf-life": [
      "Sao lùn đỏ có khối lượng nhỏ nên nhiệt độ và áp suất lõi thấp, khiến nhiệt hạch diễn ra chậm. Nhiều sao lùn đỏ có lớp đối lưu khuấy trộn toàn bộ vùng chứa hydro, giúp sử dụng nhiên liệu lâu hơn. Tuổi thọ có thể vượt xa tuổi hiện tại của vũ trụ, nên chu kỳ cuối của chúng chưa được quan sát trực tiếp.",
      "Red dwarfs have low masses, so their cores are cooler and less pressurized and fusion proceeds slowly. Many are fully convective, mixing hydrogen throughout the fuel-bearing region and extending fuel life. Their lifetimes can exceed the current age of the universe, so their final stages have not yet been observed directly.",
      "红矮星质量较小，核心温度和压力较低，因此聚变进行得较慢。许多红矮星存在全对流，能够混合整个含氢燃料区，从而延长燃料使用时间。它们的寿命可能超过宇宙当前年龄，因此最终演化阶段尚未被直接观测到。",
      "赤色矮星は質量が小さく、中心の温度と圧力が低いため融合はゆっくり進みます。多くは全領域で対流が起こり、水素燃料をかき混べて長く利用します。寿命は宇宙の現在の年齢を超える可能性があり、最終段階はまだ直接観測されていません。",
      "적색 왜성은 질량이 작아 중심 온도와 압력이 낮고 핵융합이 느리게 진행됩니다. 많은 별은 전역 대류로 수소 연료 구역 전체를 섞어 오래 사용합니다. 수명은 우주 현재 나이보다 길 수 있어 최종 단계는 아직 직접 관찰되지 않았습니다.",
      "Les naines rouges ont une faible masse : leur cœur est plus froid et moins comprimé, donc la fusion est lente. Beaucoup sont entièrement convectives, ce qui mélange l’hydrogène et prolonge l’utilisation du carburant. Leur durée de vie peut dépasser l’âge actuel de l’univers ; leur stade final n’a donc pas encore été observé directement."
    ],
    "sun-life": [
      "Mặt Trời đang ở giai đoạn dãy chính, tổng hợp hydro thành helium trong lõi. Khi hydro ở lõi cạn kiệt, lõi co lại và nóng lên trong khi lớp vỏ ngoài giãn nở thành sao khổng lồ đỏ. Sau giai đoạn đốt helium, sao khối lượng nhỏ đẩy lớp vỏ ngoài ra ngoài, để lại lõi nóng là sao lùn trắng.",
      "The Sun is on the main sequence, converting core hydrogen into helium. When core hydrogen is exhausted, the core contracts and heats while the outer layers expand, producing a red giant. After helium burning, a low-mass star sheds its envelope and leaves a hot white-dwarf core.",
      "太阳目前处于主序阶段，在核心把氢转化为氦。核心氢耗尽后，核心收缩升温，外层膨胀，恒星成为红巨星。经历氦燃烧后，低质量恒星抛出外层，留下高温的白矮星核心。",
      "太陽は主系列段階にあり、中心で水素をヘリウムに変えています。中心の水素が尽きると核は収縮して熱くなり、外層は膨張して赤色巨星になります。ヘリウム燃焼の後、低質量星は外層を放出し、高温の白色矮星の核を残します。",
      "태양은 주계열 단계에서 중심의 수소를 헬륨으로 바꾸고 있습니다. 중심 수소가 고갈되면 핵이 수축·가열되고 외층이 팽창하여 적색 거성이 됩니다. 헬륨 연소 후 저질량 별은 외층을 방출하고 뜨거운 백색 왜성 핵을 남깁니다.",
      "Le Soleil est sur la séquence principale et transforme l’hydrogène du cœur en hélium. Lorsque l’hydrogène central s’épuise, le cœur se contracte et se réchauffe tandis que les couches externes se dilatent : l’étoile devient géante rouge. Après la combustion de l’hélium, une étoile de faible masse expulse son enveloppe et laisse un cœur de naine blanche."
    ],
    "supergiant-life": [
      "Sao siêu khổng lồ có khối lượng lớn nên lõi rất nóng, đi nhanh qua các giai đoạn tổng hợp hạt nhân nặng dần và tạo cấu trúc nhiều lớp như vỏ hành. Khi phản ứng tổng hợp ở lõi không còn tạo đủ áp suất chống đỡ lực hấp dẫn, lõi sụp đổ gây ra vụ nổ siêu tân tinh, để lại lõi đặc là sao neutron hoặc hố đen tùy khối lượng.",
      "Massive stars have hot cores and pass rapidly through successive burning stages of heavier nuclei, producing an onion-like structure. When the core can no longer support itself through energy-generating fusion, it may collapse and produce a supernova. The remnant may be a neutron star or black hole, depending on mass and conditions.",
      "大质量恒星的核心很热，会迅速经历逐级燃烧更重原子核的阶段，形成洋葱状结构。当核心无法再通过产能聚变支撑自身时，它可能坍缩并引发超新星爆发。残留物可能是中子星或黑洞，取决于质量和具体条件。",
      "大質量星は高温の核を持ち、より重い核の燃焼段階を速く進み、玉ねぎ状の層構造を作ります。エネルギーを生む融合で支えられなくなると核が崩壊し、超新星になることがあります。残った天体は質量や条件により中性子星またはブラックホールになります。",
      "대질량 별은 뜨거운 핵을 가지고 더 무거운 핵의 연소 단계를 빠르게 거치며 양파 같은 층 구조를 만듭니다. 에너지를 내는 핵융합으로 더 이상 지탱할 수 없으면 핵이 붕괴하고 초신성이 될 수 있습니다. 남은 천체는 질량과 조건에 따라 중성자별 또는 블랙홀이 됩니다.",
      "Les étoiles massives possèdent un cœur chaud et traversent rapidement des stades de combustion de noyaux de plus en plus lourds, formant une structure en couches concentriques. Lorsque les fusions productrices d’énergie ne peuvent plus soutenir le cœur, il peut s’effondrer et produire une supernova. Le reste peut être une étoile à neutrons ou un trou noir, selon la masse et les conditions."
    ],
    "planetary-orbit": [
      "Quỹ đạo hành tinh là kết quả của hấp dẫn và quán tính. Trong mô hình hai vật thể, lực hấp dẫn cung cấp lực hướng tâm còn vận tốc tiếp tuyến khiến hành tinh không rơi thẳng vào sao. Quỹ đạo có thể là elip, và tốc độ tăng khi hành tinh đến gần sao hơn; khối lượng sao và khoảng cách là hai yếu tố chính.",
      "A planetary orbit results from gravity and inertia. In a two-body model, gravity supplies the centripetal force while tangential velocity prevents the planet from falling directly into the star. Orbits are ellipses, and speed increases closer to the star; stellar mass and distance are the main controls.",
      "行星轨道由引力和惯性共同决定。在二体模型中，引力提供向心力，切向速度使行星不会直接落入恒星。轨道是椭圆，越靠近恒星速度越大；恒星质量和距离是主要控制因素。",
      "惑星の軌道は重力と慣性の結果です。二体モデルでは重力が向心力を提供し、接線速度によって惑星は恒星へ真っ直ぐ落ちません。軌道は楕円で、恒星に近いほど速くなります。恒星の質量と距離が主な要素です。",
      "행성 궤도는 중력과 관성의 결과입니다. 이체 모델에서 중력은 구심력을 제공하고 접선 속도는 행성이 별로 곧바로 떨어지지 않게 합니다. 궤도는 타원이며 별에 가까울수록 속도가 빨라집니다. 별의 질량과 거리가 주요 요인입니다.",
      "Une orbite planétaire résulte de la gravité et de l’inertie. Dans un modèle à deux corps, la gravité fournit la force centripète tandis que la vitesse tangentielle empêche la chute directe vers l’étoile. Les orbites sont elliptiques et la vitesse augmente près de l’étoile ; la masse stellaire et la distance sont les principaux paramètres."
    ],
    "kepler-laws": [
      "Ba định luật Kepler mô tả chuyển động gần hai vật thể trong trường hấp dẫn: quỹ đạo là elip với Mặt Trời ở một tiêu điểm; bán kính vectơ quét diện tích bằng nhau trong thời gian bằng nhau; bình phương chu kỳ tỉ lệ với lập phương bán trục lớn. Quy tắc cuối phụ thuộc khối lượng thiên thể trung tâm và là trường hợp đặc biệt của hấp dẫn Newton.",
      "Kepler’s three laws describe approximate two-body motion in gravity: an ellipse with the Sun at one focus; equal areas swept in equal times; and the square of the period proportional to the cube of the semimajor axis. The last relation depends on the central body’s mass and is a special case of Newtonian gravity.",
      "开普勒三定律描述二体近似下的引力运动：轨道是以太阳为焦点的椭圆；相等时间扫过相等面积；周期平方与半长轴立方成正比。第三条关系取决于中心天体质量，是牛顿引力的特例。",
      "ケプラーの三法則は二体近似での運動を表します。軌道は太陽を焦点の一つとする楕円、等時間で等面積を掃き、周期の二乗は軌道長半径の三乗に比例します。最後の関係は中心天体の質量に依存し、ニュートン重力の特別な場合です。",
      "케플러의 세 법칙은 이체 근사에서의 중력 운동을 설명합니다. 궤도는 태양을 초점 중 하나로 하는 타원이고, 같은 시간에 같은 면적을 쓸며, 주기의 제곱은 장반경의 세제곱에 비례합니다. 마지막 관계는 중심 천체 질량에 의존하며 뉴턴 중력의 특수한 경우입니다.",
      "Les trois lois de Kepler décrivent le mouvement approximativement à deux corps : une ellipse dont le Soleil occupe un foyer ; des aires égales balayées en des temps égaux ; et le carré de la période proportionnel au cube du demi-grand axe. La dernière relation dépend de la masse du corps central et constitue un cas particulier de la gravitation newtonienne."
    ],
    "cosmic-velocities": [
      "Tốc độ vũ trụ được suy ra từ cân bằng năng lượng và lực hấp dẫn. Vận tốc tròn quanh một thiên thể phụ thuộc vào khoảng cách tới tâm; vận tốc thoát là ngưỡng tối thiểu để đạt năng lượng quỹ đạo không còn bị ràng buộc trong mô hình bỏ qua lực cản. Tăng tốc độ vượt ngưỡng thoát làm quỹ đạo chuyển từ đóng sang mở.",
      "Cosmic velocities follow from gravitational force and energy balance. Circular speed depends on distance from the central body; escape speed is the minimum for an unbound orbit when drag is neglected. Increasing speed beyond escape changes a closed orbit into an open trajectory.",
      "宇宙速度由引力与能量平衡推导。圆轨道速度取决于到中心的距离；忽略阻力时，逃逸速度是进入无束缚轨道的最小速度。当速度超过逃逸阈值，闭合轨道会变成开放轨迹。",
      "宇宙速度は重力とエネルギーの釣り合いから求めます。円軌道速度は中心からの距離に依存し、抵抗力を無視した逃逸速度は束縛されない軌道に入る最小値です。逃逸速度を超えると閉じた軌道は開いた軌道になります。",
      "우주 속도는 중력과 에너지 균형에서 도출됩니다. 원궤도 속도는 중심까지의 거리에 의존하고, 저항을 무시한 탈출 속도는 비구속 궤도에 들어가는 최소값입니다. 탈출 속도를 넘으면 닫힌 궤도가 열린 궤도로 바뀝니다.",
      "Les vitesses cosmiques découlent de l’équilibre entre gravitation et énergie. La vitesse circulaire dépend de la distance au centre ; la vitesse de libération est le minimum pour une orbite non liée si l’on néglige la traînée. Au-delà de ce seuil, une orbite fermée devient une trajectoire ouverte."
    ],
    "tides": [
      "Thủy triều xuất hiện vì lực hấp dẫn của Mặt Trăng hoặc Mặt Trời không giống nhau ở các vị trí trên Trái Đất. Sự chênh lệch này tạo các bướu thủy triều và làm nước biển dịch chuyển tương đối so với lục địa. Ma sát làm Trái Đất quay chậm và có thể làm quỹ đạo Mặt Trăng thay đổi trong các điều kiện thực tế.",
      "Tides arise because lunar or solar gravity differs across locations on Earth. This differential force creates tidal bulges and moves seawater relative to land. Friction slows Earth’s rotation and can alter the Moon’s orbit under real conditions.",
      "潮汐是因为月球或太阳对地球不同位置的引力不同。这种差异形成潮汐隆起，并使海水相对陆地移动。在真实条件下，摩擦会使地球自转变慢，并可能改变月球轨道。",
      "潮汐は月や太陽の重力が地球の場所ごとに異なるために起こります。その差が潮汐の膨らみを作り、海水を陸地に対して動かします。実際の条件では摩擦が地球の自転を遅くし、月の軌道も変えることがあります。",
      "조석은 달이나 태양의 중력이 지구 위치마다 다르기 때문에 발생합니다. 이 차이가 조석 팽창을 만들고 바닷물을 육지에 대해 이동시킵니다. 실제 조건에서 마찰은 지구 자전을 늦추고 달 궤도도 바꿀 수 있습니다.",
      "Les marées naissent du fait que la gravité lunaire ou solaire diffère selon les points de la Terre. Cette force différentielle crée des renflements et déplace l’eau par rapport aux terres. Dans les conditions réelles, le frottement ralentit la rotation terrestre et peut modifier l’orbite de la Lune."
    ],
    "eclipses": [
      "Nhật thực xảy ra khi Mặt Trăng đi qua giữa Mặt Trời và Trái Đất, còn nguyệt thực xảy ra khi Trái Đất chắn sáng Mặt Trăng. Kích thước vùng bóng tối và bóng nửa tối tùy vào hình học tia sáng. Vì mặt phẳng quỹ đạo Mặt Trăng nghiêng nên ba thiên thể không sắp thẳng hàng mỗi tháng, và khoảng cách Trái Đất - Mặt Trăng quyết định nhật thực toàn phần hay hình khuyên.",
      "A solar eclipse occurs when the Moon lies between Sun and Earth; a lunar eclipse occurs when Earth lies between Sun and Moon. Umbra and penumbra depend on ray geometry. Because the Moon’s orbital plane is tilted, alignments do not happen every month, and apparent distances affect eclipse type.",
      "日食发生在月球位于太阳和地球之间；月食发生在地球位于太阳和月球之间。本影和半影取决于光线几何。由于月球轨道面倾斜，这种排列不会每月发生，而视距离会影响日食类型。",
      "日食は月が太陽と地球の間にあるとき、月食は地球が太陽と月の間にあるときに起こります。本影と半影は光線の幾何に依存します。月の軌道面が傾いているため毎月起こらず、見かけの距離は食の種類に影響します。",
      "일식은 달이 태양과 지구 사이에 있을 때, 월식은 지구가 태양과 달 사이에 있을 때 발생합니다. 전형부와 반영은 광선 기하에 따라 달라집니다. 달 궤도면이 기울어져 매월 발생하지 않으며 겉보기 거리는 식의 종류에 영향을 줍니다.",
      "Une éclipse solaire a lieu lorsque la Lune est entre le Soleil et la Terre ; une éclipse lunaire lorsque la Terre est entre le Soleil et la Lune. L’ombre et la pénombre dépendent de la géométrie des rayons. L’inclinaison du plan orbital lunaire empêche un alignement chaque mois, et les distances apparentes influencent le type d’éclipse."
    ],
    "spectral-class": [
      "Phân loại quang phổ O-M chủ yếu sắp xếp sao theo nhiệt độ bề mặt, từ O nóng nhất đến M mát nhất. Các vạch hấp thụ thay đổi theo nhiệt độ, áp suất và thành phần khí quyển, giúp suy ra nhiệt độ và đặc điểm hóa học. Quang phổ phản ánh màu sắc, lớp khí ngoài và hoạt động của sao.",
      "Spectral classes O through M mainly order stars by surface temperature, from hottest O to coolest M. Absorption lines vary with temperature, pressure, and atmospheric composition, allowing temperature and chemical properties to be inferred. A spectrum contains information beyond color, including gas layers and stellar activity.",
      "光谱型 O 到 M 主要按恒星表面温度排列，从最热的 O 到最冷的 M。吸收线随温度、压力和大气成分变化，可用于推断温度和化学特征。光谱不仅反映颜色，还包含气体层和恒星活动的信息。",
      "スペクトル型 O から M は、主に表面温度によって O が最も熱く M が最も冷たい順に並べます。吸収線は温度、圧力、大気組成によって変わるため、温度や化学的性質を推定できます。スペクトルは色だけでなく、ガス層や恒星活動の情報も含みます。",
      "분광형 O부터 M은 주로 표면 온도에 따라 가장 뜨거운 O부터 가장 차가운 M까지 배열합니다. 흡수선은 온도, 압력, 대기 조성에 따라 변하므로 온도와 화학적 성질을 추정할 수 있습니다. 스펙트럼은 색뿐 아니라 가스층과 별 활동의 정보도 담습니다.",
      "Les classes spectrales O à M classent surtout les étoiles par température de surface, du O le plus chaud au M le plus froid. Les raies d’absorption varient avec la température, la pression et la composition, ce qui permet d’estimer ces propriétés. Le spectre renseigne aussi sur les couches gazeuses et l’activité stellaire, au-delà de la couleur."
    ],
    "hertzsprung-russell": [
      "Sơ đồ Hertzsprung–Russell đối chiếu độ sáng hoặc quang độ với nhiệt độ bề mặt của các ngôi sao. Phần lớn sao nằm trên dãy chính, nơi chúng đốt hydro trong lõi; các sao khổng lồ và sao lùn trắng nằm ngoài dãy này. Vị trí trên sơ đồ phụ thuộc cả kích thước, khối lượng và giai đoạn tiến hóa, nên không phải một đường đời duy nhất cho mọi sao.",
      "The Hertzsprung–Russell diagram plots luminosity or magnitude against stellar surface temperature. Most stars lie on the main sequence, burning core hydrogen; giants and white dwarfs lie away from it. Position reflects size, mass, and evolutionary stage, so it is not one unique life track for every star.",
      "赫罗图把恒星的光度或星等与表面温度对应起来。大多数恒星位于主序，在核心燃烧氢；巨星和白矮星位于主序之外。图上的位置同时受大小、质量和演化阶段影响，因此并不是所有恒星都沿同一条生命轨迹。",
      "H–R 図は恒星の光度または等級を表面温度に対して示します。多くの星は主系列で中心の水素を燃やし、巨星や白色矮星はその外側にあります。位置には大きさ、質量、進化段階が反映されるため、すべての星に一つの進化経路があるわけではありません。",
      "H–R 도표는 별의 광도 또는 등급을 표면 온도와 비교합니다. 대부분의 별은 주계열에서 중심 수소를 태우고, 거성과 백색 왜성은 그 밖에 있습니다. 위치에는 크기, 질량, 진화 단계가 반영되므로 모든 별이 하나의 진화 경로를 따르는 것은 아닙니다.",
      "Le diagramme de Hertzsprung–Russell met en relation la luminosité ou la magnitude avec la température de surface. La plupart des étoiles sont sur la séquence principale, où elles brûlent l’hydrogène du cœur ; géantes et naines blanches s’en écartent. La position reflète taille, masse et stade évolutif, et ne constitue donc pas un trajet unique pour toutes les étoiles."
    ],
    "doppler-shift": [
      "Hiệu ứng Doppler làm bước sóng quan sát thay đổi khi nguồn phát sáng có thành phần vận tốc dọc theo tầm nhìn. Nguồn tiến lại gây dịch xanh, nguồn đi xa gây dịch đỏ. Ở tốc độ nhỏ so với ánh sáng, Δλ/λ xấp xỉ v/c; mô hình bỏ qua tương đối tính và các ảnh hưởng của áp suất, từ trường hay chuyển động ngang.",
      "The Doppler effect changes observed wavelength when a source has a line-of-sight velocity. Approach produces a blueshift and recession a redshift. At speeds small compared with light, Δλ/λ is approximately v/c; the model neglects relativity, pressure, magnetic effects, and transverse motion.",
      "当光源具有沿视线方向的速度分量时，多普勒效应会改变观测波长。接近产生蓝移，远离产生红移。在速度远小于光速时，Δλ/λ 约等于 v/c；该模型忽略相对论效应、压力、磁场和横向运动。",
      "ドップラー効果は、光源に視線方向の速度成分があると観測波長を変えます。近づくと青方偏移、遠ざかると赤方偏移になります。光速より小さい速度では Δλ/λ はほぼ v/c です。モデルは相対論、圧力、磁場、横方向の運動を無視しています。",
      "도플러 효과는 광원에 시선 방향 속도 성분이 있을 때 관측 파장을 바꿉니다. 접근하면 청색 편이, 후퇴하면 적색 편이가 발생합니다. 광속보다 작은 속도에서 Δλ/λ는 대략 v/c이며 모델은 상대론, 압력, 자기장, 횡방향 운동을 무시합니다.",
      "L’effet Doppler modifie la longueur d’onde observée lorsqu’une source possède une vitesse selon la ligne de visée. L’approche produit un décalage vers le bleu, l’éloignement vers le rouge. Aux vitesses faibles devant la lumière, Δλ/λ vaut environ v/c ; le modèle néglige la relativité, la pression, le champ magnétique et le mouvement transversal."
    ],
    "exoplanet-transit": [
      "Phương pháp quá cảnh đo sự giảm độ sáng khi hành tinh đi ngang qua đĩa sao. Trong mô hình đơn giản, độ sâu quá cảnh xấp xỉ bằng bình phương tỷ lệ bán kính hành tinh và bán kính sao. Thời gian quá cảnh phụ thuộc vào quỹ đạo và tốc độ tương đối; tối sáng mép, điểm đốm sao và tín hiệu nhiễu được bỏ qua hoặc rút gọn.",
      "The transit method measures the brightness dip when a planet crosses a stellar disk. In a simple model, transit depth is approximately the square of the planet-to-star radius ratio. Transit duration depends on orbit and relative speed; limb darkening, starspots, and noise are omitted or simplified.",
      "凌星法测量行星经过恒星盘面时亮度的下降。在简单模型中，凌星深度约等于行星与恒星半径之比的平方。凌星时间取决于轨道和相对速度；临边昏暗、星斑和噪声被忽略或简化。",
      "トランジット法は、惑星が恒星の円盤を横切るときの明るさの減少を測ります。簡単なモデルでは、トランジットの深さは惑星と恒星の半径比の二乗に近くなります。時間は軌道と相対速度に依存し、周辺減光、黒点、ノイズは省略または簡略化されています。",
      "트랜짓 방법은 행성이 별의 원반을 가로지를 때 밝기 감소를 측정합니다. 간단한 모델에서 트랜짓 깊이는 행성과 별의 반지름 비율의 제곱에 가깝습니다. 지속 시간은 궤도와 상대 속도에 의존하며 주변 감광, 별점, 잡음은 생략하거나 단순화했습니다.",
      "La méthode du transit mesure la baisse de luminosité lorsqu’une planète traverse le disque d’une étoile. Dans un modèle simple, la profondeur est environ le carré du rapport des rayons planète/étoile. La durée dépend de l’orbite et de la vitesse relative ; l’obscurcissement du limbe, les taches et le bruit sont omis ou simplifiés."
    ],
    "black-hole-lensing": [
      "Chân trời sự kiện là ranh giới mà ánh sáng từ bên trong không thể thoát ra, không phải một bề mặt vật chất. Đĩa bồi tụ quay khác tốc độ theo bán kính: vùng trong nóng và sáng hơn, vùng ngoài mát hơn. Từ trường mạnh bẻ cong quỹ đạo ánh sáng, tạo vòng sáng quanh hình bóng; hai luồng phun ở cực liên quan đến plasma và từ trường ngoài chân trời, không phải vật thể thoát ra từ bên trong. Hình ảnh 3D là minh họa khái niệm, không phải mô phỏng bước tia tương đối tính đầy đủ.",
      "The event horizon is a boundary beyond which light cannot escape, not a material surface. The accretion disk rotates differentially: inner regions are hotter and brighter than outer ones. Strong gravity bends light into a bright ring around the shadow. Polar jets involve plasma and magnetic fields outside the horizon, not matter escaping from inside. The 3D image is a conceptual illustration, not a full general-relativistic ray tracer.",
      "事件视界是光无法从内部逃逸的边界，不是物质表面。吸积盘差速旋转，内侧比外侧更热、更亮。强引力使光线弯曲，在阴影周围形成亮环。两极喷流与视界外的等离子体和磁场有关，并不是物质从视界内部逸出。该 3D 图像是概念示意，而不是完整的广义相对论光线追踪。",
      "事象の地平面は、内側からの光が脱出できない境界であり、物質の表面ではありません。降着円盤は差動回転し、内側ほど高温で明るくなります。強い重力が光を曲げ、影の周りに明るい輪を作ります。両極のジェットは地平面の外側のプラズマと磁場に関係し、内部から逃げ出す物質ではありません。3D 画像は概念図であり、完全な一般相対論の光線追跡ではありません。",
      "사건 지평선은 내부에서 빛이 빠져나갈 수 없는 경계이며 물질 표면이 아닙니다. 강착 원반은 차등 회전하며 안쪽이 바깥쪽보다 뜨겁고 밝습니다. 강한 중력이 빛을 휘게 해 그림자 주변에 밝은 고리를 만듭니다. 극 방향 제트는 지평선 바깥의 플라즈마와 자기장과 관련되며 내부에서 탈출하는 물질이 아닙니다. 3D 영상은 개념도이며 완전한 일반상대론 광선 추적이 아닙니다.",
      "L’horizon des événements est une frontière au-delà de laquelle la lumière ne peut s’échapper, pas une surface matérielle. Le disque d’accrétion tourne à des vitesses différentes : l’intérieur est plus chaud et lumineux. La gravité courbe la lumière en un anneau brillant autour de l’ombre. Les jets polaires impliquent plasma et champ magnétique hors de l’horizon, et non de la matière sortant de l’intérieur. L’image 3D est une illustration conceptuelle, pas un tracé de rayons relativiste complet."
    ],
    "earth-layers": [
      "Cấu trúc Trái Đất gồm vỏ, manti và lõi ngoài, lõi trong. Các ranh giới được suy ra chủ yếu từ thay đổi tốc độ và hướng của sóng địa chấn, cùng dữ liệu mật độ và trọng trường. Nhiệt độ và áp suất tăng theo độ sâu, làm trạng thái vật chất thay đổi; hình minh họa không theo tỷ lệ để các lớp có thể nhìn thấy rõ.",
      "Earth’s structure includes the crust, mantle, outer core, and inner core. Boundaries are inferred mainly from changes in seismic-wave speed and direction, together with density and gravity data. Temperature and pressure rise with depth and change material states; the illustration is not to scale so the layers remain visible.",
      "地球结构包括地壳、地幔、外核和内核。各边界主要根据地震波速度和方向的变化，并结合密度与重力数据推断。温度和压力随深度增加，使物质状态发生变化；示意图不按比例，以便清楚显示各层。",
      "地球の構造には地殻、マントル、外核、内核があります。境界は主に地震波の速度と向きの変化、密度や重力のデータから推定されます。深さとともに温度と圧力が上がり、物質の状態が変わります。層を見やすくするため図は縮尺どおりではありません。",
      "지구 구조는 지각, 맨틀, 외핵, 내핵으로 구성됩니다. 경계는 주로 지진파 속도와 방향의 변화, 밀도와 중력 데이터에서 추정합니다. 깊이에 따라 온도와 압력이 높아지고 물질 상태가 달라집니다. 층을 잘 보이게 하려고 그림은 축척대로 그리지 않았습니다.",
      "La Terre comprend la croûte, le manteau, le noyau externe et le noyau interne. Les limites sont déduites surtout des variations de vitesse et de direction des ondes sismiques, ainsi que des données de densité et de gravité. La température et la pression augmentent avec la profondeur et modifient l’état de la matière ; le schéma n’est pas à l’échelle pour rendre les couches visibles."
    ],
    "mantle-convection": [
      "Đối lưu manti truyền nhiệt từ sâu lên bề mặt. Vật liệu nóng hơn thường có khối lượng riêng nhỏ hơn nên có xu hướng nổi lên, còn vật liệu nguội hơn nặng hơn và có thể chìm xuống. Manti đặc nhưng chảy rất chậm trong thang thời gian địa chất; nhiệt độ, độ nhớt và nguồn nhiệt ảnh hưởng đến cấu trúc dòng chảy.",
      "Mantle convection transports heat from depth toward the surface. Hotter material is generally less dense and tends to rise, while cooler, denser material may sink. Though solid, mantle rock flows extremely slowly over geological time; temperature, viscosity, and heat sources shape the flow pattern.",
      "地幔对流把热量从深部输送到地表。较热物质通常密度较小，倾向于上升；较冷、密度较大的物质可能下沉。地幔虽然呈固态，却会在地质时间尺度上非常缓慢地流动。温度、黏度和热源共同影响流动结构。",
      "マントルの対流は深部から地表へ熱を運びます。熱い物質は一般に密度が小さく上昇し、冷たく密度の大きい物質は沈む傾向があります。マントルは固体でも地質時間で非常にゆっくり流れ、温度、粘度、熱源が流れの構造を決めます。",
      "맨틀 대류는 깊은 곳에서 표면으로 열을 운반합니다. 뜨거운 물질은 보통 밀도가 낮아 상승하고, 차갑고 밀도가 높은 물질은 가라앉는 경향이 있습니다. 맨틀은 고체이지만 지질 시간 동안 매우 느리게 흐르며 온도, 점도, 열원이 흐름 구조를 형성합니다.",
      "La convection du manteau transporte la chaleur des profondeurs vers la surface. La matière chaude, généralement moins dense, tend à monter ; la matière froide et plus dense peut descendre. Bien que solide, la roche du manteau s’écoule très lentement à l’échelle géologique ; température, viscosité et sources de chaleur structurent les courants."
    ],
    "convergent-plates": [
      "Tại biên hội tụ, các mảng tiến lại gần nhau. Khi một mảng mật độ cao hơn gặp mảng khác, nó có thể chìm xuống trong quá trình hút chìm; khi hai mảng lục địa va nhau, chúng có thể tạo ra núi và biến dạng dày. Các quá trình này gắn với động đất, hoạt động núi lửa và tạo lớp vỏ mới ở đới hút chìm.",
      "At convergent boundaries, plates move toward one another. A denser plate may sink beneath another in subduction; collision between continental plates can build mountains and thick deformation zones. These processes are associated with earthquakes, volcanism, and crustal generation at subduction zones.",
      "在汇聚边界，板块相互靠近。密度较高的板块可能俯冲到另一板块之下；两个大陆板块碰撞可形成山脉和加厚变形带。这些过程与地震、火山活动以及俯冲带的新地壳形成有关。",
      "収束境界ではプレートが互いに近づきます。密度の高いプレートは別のプレートの下に沈み、大陸プレート同士の衝突は山脈と厚い変形帯を作ります。これらの過程は地震、火山活動、沈み込み帯での新しい地殻形成と結び付きます。",
      "수렴 경계에서는 판이 서로 가까워집니다. 밀도가 높은 판은 다른 판 아래로 가라앉을 수 있고, 대륙판 충돌은 산맥과 두꺼운 변형대를 만듭니다. 이러한 과정은 지진, 화산 활동, 섭입대의 새로운 지각 형성과 관련됩니다.",
      "Aux limites convergentes, les plaques se rapprochent. Une plaque plus dense peut plonger sous une autre ; la collision de plaques continentales peut former des montagnes et des zones de déformation épaisses. Ces processus sont associés aux séismes, au volcanisme et à la création de croûte dans les zones de subduction."
    ],
    "divergent-plates": [
      "Tại biên phân kỳ, các mảng tách ra và vật liệu từ dưới lên bù đắp khoảng trống, tạo lớp vỏ mới. Ở giữa đại dương, quá trình này hình thành sườn núi giữa đại dương; trên lục địa, nó có thể tạo rift và biến dạng kéo giãn. Dòng nhiệt, độ nhớt và tốc độ tách mảng ảnh hưởng đến hình thái bề mặt.",
      "At divergent boundaries, plates separate and material rises to fill the gap, creating new crust. In oceans this forms mid-ocean ridges; on continents it can form rifts and extensional deformation. Heat flow, viscosity, and spreading rate influence the resulting topography.",
      "在离散边界，板块分离，下方物质上涌填补空隙并形成新地壳。在海洋中，这形成洋中脊；在大陆上，可形成裂谷和拉张变形。热流、黏度和扩张速率共同影响地表形态。",
      "発散境界ではプレートが離れ、下からマグマが上がって隙間を埋め、新しい地殻を作ります。海洋では海嶺、大陸ではリフトや伸長変形ができます。熱流、粘度、広がる速さが地形に影響します。",
      "발산 경계에서는 판이 갈라지고 아래에서 물질이 올라와 틈을 메우며 새로운 지각을 만듭니다. 바다에서는 해령, 대륙에서는 리프트와 신장 변형이 형성됩니다. 열류, 점도, 확장 속도가 지형에 영향을 줍니다.",
      "Aux limites divergentes, les plaques s’écartent et du matériau remonte pour combler l’espace, créant une nouvelle croûte. En océan, cela forme des dorsales ; sur les continents, des rifts et des déformations extensives. Flux de chaleur, viscosité et vitesse d’expansion influencent le relief."
    ],
    "transform-fault": [
      "Ở đứt gãy trượt bằng, hai mảng chủ yếu trượt ngang qua nhau. Khi ma sát giữ hai mặt còn bị khóa, đàn hồi tích lũy dần; khi ứng suất vượt quá độ bền, chuyển động đột ngột giải phóng năng lượng dưới dạng động đất. Mô hình cho thấy cơ chế tích lũy và giải phóng, không dự đoán thời điểm hay độ lớn địa chấn thực tế.",
      "At a transform fault, two plates mainly slide past each other. Friction can lock them while elastic strain accumulates; when stress exceeds strength, sudden slip releases energy as an earthquake. The model illustrates accumulation and release, not prediction of real earthquake timing or magnitude.",
      "在走滑断层上，两个板块主要相互水平错动。摩擦使断层面锁闭时，弹性应变逐渐积累；当应力超过强度时，突然滑动以地震形式释放能量。该模型说明积累和释放机制，不预测真实地震的时间或震级。",
      "横ずれ断層では、二つのプレートが主に横方向にすれ違います。摩擦で固定されると弾性歪みが蓄積し、応力が強度を超えると急激なすべりで地震としてエネルギーが放出されます。モデルは蓄積と解放の仕組みを示し、実際の地震の時期や規模を予測しません。",
      "주향 이동 단층에서는 두 판이 주로 옆으로 미끄러집니다. 마찰로 고정되면 탄성 변형이 쌓이고, 응력이 강도를 넘으면 갑작스러운 미끄러짐이 지진으로 에너지를 방출합니다. 모델은 축적과 방출 원리를 보여주며 실제 지진 시기나 규모를 예측하지 않습니다.",
      "Sur une faille transformante, deux plaques glissent surtout latéralement. Le frottement peut les bloquer tandis que la déformation élastique s’accumule ; lorsque la contrainte dépasse la résistance, un glissement soudain libère l’énergie sous forme de séisme. Le modèle illustre accumulation et libération, sans prédire la date ni la magnitude réelle."
    ],
    "seismic-waves": [
      "Sóng địa chấn P là sóng nén, truyền qua rắn, lỏng và khí với tốc độ thường lớn hơn sóng S. Sóng S chỉ truyền trong môi trường đàn hồi vì cần lực cắt; sóng bề mặt chủ yếu truyền dọc bề mặt và thường gây rung mạnh gần mặt đất. Mô hình rút gọn đường đi, độ suy giảm và cấu trúc ba chiều.",
      "P seismic waves are compressional and travel through solids, liquids, and gases, usually faster than S waves. S waves require shear elasticity and do not propagate through fluids. Surface waves travel mainly along the surface and often cause strong near-surface shaking. The model simplifies paths, attenuation, and 3D structure.",
      "地震 P 波是压缩波，可在固体、液体和气体中传播，通常比 S 波快。S 波需要剪切弹性，不能在流体中传播。面波主要沿地表传播，通常在地表附近造成较强振动。该模型简化了传播路径、衰减和三维结构。",
      "地震 P 波は圧縮波で、固体・液体・気体を進み、通常は S 波より速いです。S 波にはせん断弾性が必要で液体中は伝わりません。表面波は主に地表を進み、地表付近で強い揺れを起こすことが多いです。経路、減衰、三次元構造は簡略化されています。",
      "지진 P파는 압축파로 고체, 액체, 기체를 통과하며 보통 S파보다 빠릅니다. S파는 전단 탄성이 필요해 유체에서는 전파되지 않습니다. 표면파는 주로 지표를 따라 이동하고 지표 부근에서 강한 흔들림을 일으키는 경우가 많습니다. 경로, 감쇠, 3차원 구조는 단순화했습니다.",
      "Les ondes P sont compressives et traversent solides, liquides et gaz, généralement plus vite que les ondes S. Les ondes S exigent une élasticité de cisaillement et ne se propagent pas dans les fluides. Les ondes de surface suivent surtout la surface et provoquent souvent de fortes secousses près du sol. Le modèle simplifie trajets, atténuation et structure 3D."
    ],
    "volcano-viscosity": [
      "Độ nhớt của magma ảnh hưởng mạnh đến khả năng khí thoát ra và kiểu phun trào. Magma giàu silica thường nhớt hơn, giữ khí lâu hơn và có thể tạo áp suất dẫn đến phun mạnh; magma ít nhớt cho phép khí thoát dễ hơn và thường tạo dòng chảy. Nhiệt độ, thành phần, nồng độ khí hòa tan và thời gian đều tham gia, nên không thể chỉ dùng một hệ số để dự đoán mọi núi lửa.",
      "Magma viscosity strongly affects gas escape and eruption style. Silica-rich magma is usually more viscous, traps gas longer, and may build pressure for explosive eruptions; low-viscosity magma allows easier degassing and commonly forms flows. Temperature, composition, dissolved gas, and time all matter, so one coefficient cannot predict every volcano.",
      "岩浆黏度强烈影响气体逸出和喷发方式。富硅岩浆通常更黏，能更久地截留气体，并可能积累压力导致爆炸式喷发；低黏度岩浆更易脱气，常形成熔岩流。温度、成分、溶解气体和时间都起作用，因此不能仅用一个系数预测所有火山。",
      "マグマの粘度はガスの逃げ方と噴火様式に大きく影響します。シリカに富むマグマは粘り気が強くガスを長く閉じ込め、爆発的噴火につながることがあります。粘度が低いと脱ガスしやすく、溶岩流になりやすい傾向です。温度、組成、溶存ガス、時間も関係するため、一つの係数だけですべての火山を予測できません。",
      "마그마 점도는 가스 방출과 분화 양식에 큰 영향을 줍니다. 규소가 많은 마그마는 보다 점성이 커 가스를 오래 가두고 폭발적 분화로 이어질 수 있습니다. 점도가 낮으면 탈기하기 쉽고 용암류가 되기 쉽습니다. 온도, 조성, 용존 가스, 시간도 중요하므로 하나의 계수로 모든 화산을 예측할 수 없습니다.",
      "La viscosité du magma influence fortement le dégazage et le style éruptif. Un magma riche en silice est généralement plus visqueux, retient les gaz plus longtemps et peut accumuler une pression explosive ; un magma fluide dégaze plus facilement et forme souvent des coulées. Température, composition, gaz dissous et durée interviennent tous : un seul coefficient ne peut prédire chaque volcan."
    ],
    "greenhouse-balance": [
      "Nhiệt độ bề mặt Trái Đất phụ thuộc vào cân bằng giữa bức xạ Mặt Trời hấp thụ và bức xạ hồng ngoại phát ra. Khí quyển cho phần lớn ánh sáng nhìn thấy đi qua nhưng hấp thụ mạnh tia hồng ngoại, giữ cho bề mặt ấm hơn. Thay đổi hệ số phản xạ (albedo), mây và nồng độ khí nhà kính tạo ra nhiều phản hồi; mô hình ở đây chỉ minh họa phép cân bằng đơn giản.",
      "Surface temperature depends on balance between absorbed sunlight and emitted infrared radiation. The atmosphere is relatively transparent to much sunlight but absorbs infrared, warming the surface and lower air. Changes in albedo, clouds, and greenhouse gases can create feedbacks; this model shows only a simple balance.",
      "地表温度取决于吸收的太阳能与发出的红外辐射之间的平衡。大气对大部分太阳光较透明，却会吸收红外辐射，使地表和低层大气增温。反照率、云和温室气体变化会引起反馈；该模型只展示简单平衡。",
      "表面温度は吸収した太陽光と放出する赤外線の釣り合いで決まります。大気は太陽光の多くを通しますが赤外線を吸収し、地表と下層大気を暖めます。アルベド、雲、温室効果ガスの変化はフィードバックを生みます。このモデルは単純な釣り合いだけを示します。",
      "표면 온도는 흡수된 태양 에너지와 방출된 적외선의 균형으로 결정됩니다. 대기는 많은 햇빛을 통과시키지만 적외선을 흡수해 표면과 하층 대기를 따뜻하게 합니다. 알베도, 구름, 온실가스 변화는 피드백을 만들 수 있으며 모델은 단순한 균형만 보여줍니다.",
      "La température de surface dépend de l’équilibre entre le rayonnement solaire absorbé et l’infrarouge émis. L’atmosphère laisse passer une grande partie de la lumière solaire mais absorbe l’infrarouge, réchauffant la surface et l’air bas. Les variations d’albédo, de nuages et de gaz à effet de serre créent des rétroactions ; le modèle ne montre qu’un équilibre simple."
    ],
    "carbon-cycle": [
      "Carbon lưu chuyển giữa khí quyển, đại dương, sinh vật và đá. Quang hợp hấp thụ CO₂, hô hấp và phân hủy trả carbon trở lại; trao đổi khí quyển–đại dương và phong hóa cũng quan trọng. Đốt nhiên liệu hóa thạch chuyển carbon từ kho dự trữ lâu hạn sang khí quyển. Các dòng chảy có quy mô thời gian rất khác nhau và mô hình đã rút gọn chúng.",
      "Carbon moves among the atmosphere, ocean, organisms, and rocks. Photosynthesis removes CO₂; respiration and decomposition return it; air–sea exchange and weathering also matter. Fossil-fuel combustion transfers long-term stored carbon to the atmosphere. Fluxes operate on very different timescales, which the model compresses.",
      "碳在大气、海洋、生物和岩石之间循环。光合作用吸收二氧化碳，呼吸和分解释放碳；海气交换和风化也很重要。化石燃料燃烧把长期储存的碳转移到大气中。各通量的时间尺度差异很大，模型对其进行了压缩。",
      "炭素は大気、海洋、生物、岩石の間を移動します。光合成は CO₂ を吸収し、呼吸や分解で戻ります。海気交換や風化も重要で、化石燃料の燃焼は長期に蓄積した炭素を大気へ移します。各フラックスの時間尺度は大きく異なり、モデルでは圧縮されています。",
      "탄소는 대기, 바다, 생물, 암석 사이를 이동합니다. 광합성은 CO₂를 흡수하고 호흡과 분해는 탄소를 돌려보냅니다. 해기 교환과 풍화도 중요하며 화석연료 연소는 장기 저장 탄소를 대기로 이동시킵니다. 각 유량의 시간 규모는 매우 달라 모델에서 압축했습니다.",
      "Le carbone circule entre atmosphère, océan, organismes et roches. La photosynthèse absorbe le CO₂ ; respiration et décomposition le restituent. Les échanges air–mer et l’altération comptent aussi. La combustion des fossiles transfère du carbone stocké longtemps vers l’atmosphère. Les flux ont des échelles de temps très différentes, comprimées dans le modèle."
    ],
    "surface-currents": [
      "Hải lưu bề mặt chủ yếu do gió đẩy, đồng thời chịu tác động của hiệu ứng Coriolis, hình dạng bờ lục địa và phân bố mật độ nước biển. Ở Bắc bán cầu, các hoàn lưu lớn thường quay theo chiều kim đồng hồ và ngược lại ở Nam bán cầu. Mô hình chỉ minh họa quy luật chung, chưa mô phỏng địa hình từng vùng biển cụ thể.",
      "Surface currents are mainly driven by wind but shaped by Coriolis effects, continental geometry, and density patterns. Subtropical gyres tend to rotate clockwise in the Northern Hemisphere and counterclockwise in the Southern. The model shows broad patterns, not a complete simulation of every sea region.",
      "表层海流主要由风驱动，同时受科里奥利效应、大陆形状和密度分布影响。北半球副热带环流倾向于顺时针旋转，南半球则相反。该模型展示总体规律，而非每个海域的完整模拟。",
      "表層海流は主に風で駆動されますが、コリオリ効果、大陸の形、密度分布にも左右されます。北半球の亜熱帯環流は時計回り、南半球は反時計回りになる傾向があります。個々の海域の完全なシミュレーションではなく、大まかなパターンを示します。",
      "표면 해류는 주로 바람에 의해 움직이지만 코리올리 효과, 대륙 형태, 밀도 분포에도 영향을 받습니다. 북반구 부열대 소용돌이는 시계 방향, 남반구는 반시계 방향으로 회전하는 경향이 있습니다. 모델은 개별 해역의 완전한 시뮬레이션이 아니라 일반적 패턴을 보여줍니다.",
      "Les courants de surface sont surtout entraînés par le vent, mais modelés par Coriolis, la géométrie des continents et les densités. Les gyres subtropicaux tournent généralement dans le sens horaire dans l’hémisphère Nord et dans le sens inverse au Sud. Le modèle montre des tendances générales, pas une simulation complète de chaque région marine."
    ],
    "thermohaline-circulation": [
      "Băng chuyền hải lưu sâu hình thành từ khác biệt mật độ do nhiệt độ và độ mặn. Nước lạnh và mặn hơn có thể chìm xuống, tạo dòng sâu kết nối các đại dương; nước nóng và nhẹ hơn thường nổi lên ở nơi khác. Chu trình này vận chuyển nhiệt và carbon trong thang thời gian hàng trăm đến hàng nghìn năm, nên mô hình đã nén thời gian rất nhiều.",
      "Thermohaline circulation arises from density differences caused by temperature and salinity. Colder, saltier water can sink and form deep currents linking oceans; warmer, lighter water commonly rises elsewhere. It transports heat and carbon over centuries to millennia, so the model compresses time greatly.",
      "温盐环流由温度和盐度造成的密度差形成。较冷、较咸的水可能下沉，形成连接各大洋的深层流；较暖、较轻的水常在别处上升。它用数百年至数千年输送热量和碳，因此模型大幅压缩了时间。",
      "温塩循環は温度と塩分による密度差から生まれます。冷たく塩分の高い水は沈み、各大洋を結ぶ深層流を作ります。暖かく軽い水は別の場所で上がります。熱と炭素を数百年から数千年かけて運ぶため、モデルでは時間を大きく圧縮しています。",
      "열염순환은 온도와 염도에 따른 밀도 차이에서 발생합니다. 차갑고 짠 물은 가라앉아 대양을 연결하는 심층 흐름을 만들고, 따뜻하고 가벼운 물은 다른 곳에서 상승합니다. 수백 년에서 수천 년에 걸쳐 열과 탄소를 운반하므로 모델은 시간을 크게 압축했습니다.",
      "La circulation thermohaline naît des différences de densité liées à la température et à la salinité. Une eau plus froide et salée peut couler et former des courants profonds reliant les océans ; une eau plus chaude et légère remonte ailleurs. Elle transporte chaleur et carbone sur des siècles à des millénaires, d’où une forte compression du temps dans le modèle."
    ],
    "enso": [
      "El Niño và La Niña là hai pha của hệ khí quyển-đại dương nhiệt đới Thái Bình Dương. Trong pha El Niño, gió mậu dịch suy yếu khiến nước ấm dịch chuyển về trung và đông Thái Bình Dương; ở pha La Niña, gió mậu dịch mạnh hơn và chênh lệch nhiệt độ tăng lên. Sóng Kelvin, sóng Rossby cùng phản hồi gió-nhiệt quyết định thời điểm và cường độ của từng đợt biến động.",
      "El Niño and La Niña are phases of coupled tropical Pacific atmosphere–ocean variability. During El Niño, trade winds weaken and warm water shifts toward the central and eastern Pacific; during La Niña, the temperature gradient and trades are generally stronger. Kelvin and Rossby waves and wind–heat feedback influence timing and amplitude, making this a multi-interaction system.",
      "厄尔尼诺和拉尼娜是热带太平洋大气—海洋耦合变化的两个相位。厄尔尼诺期间，信风减弱，暖水向中、东太平洋移动；拉尼娜期间，温度梯度和信风通常更强。开尔文波、罗斯贝波以及风—热反馈影响变化的时间和幅度，因此这是一个多相互作用的系统。",
      "エルニーニョとラニーニャは、熱帯太平洋の大気・海洋結合変動の位相です。エルニーニョでは貿易風が弱まり、暖水が中部・東部太平洋へ移ります。ラニーニャでは温度勾配と貿易風が一般に強くなります。ケルビン波、ロスビー波、風と熱のフィードバックが時期と規模に影響する複雑な系です。",
      "엘니뇨와 라니냐는 열대 태평양의 대기–해양 결합 변동 단계입니다. 엘니뇨 때는 무역풍이 약해지고 온수가 중부 및 동부 태평양으로 이동하며, 라니냐 때는 온도 경도와 무역풍이 일반적으로 강해집니다. 켈빈파, 로스비파, 바람–열 피드백이 시기와 규모에 영향을 주는 다중 상호작용 체계입니다.",
      "El Niño et La Niña sont des phases de variabilité couplée atmosphère–océan du Pacifique tropical. Pendant El Niño, les alizés faiblissent et les eaux chaudes se déplacent vers le centre et l’est du Pacifique ; pendant La Niña, le gradient thermique et les alizés sont généralement plus forts. Ondes de Kelvin et de Rossby et rétroaction vent–chaleur influencent la chronologie et l’amplitude : c’est un système à interactions multiples."
    ],
    "ozone-uv": [
      "Ozon trong tầng khí quyển hấp thụ một phần bức xạ UV có hại, đặc biệt là UV-B. O₂ bị UV tách thành oxygen nguyên tử, sau đó có thể kết hợp với O₂ để tạo O₃; chu trình cũng có các phản ứng phá hủy. Ở điều kiện cực vào mùa lạnh, hóa học trên các hạt mây có thể thúc đẩy mất ozon nhanh. Mô hình rút gọn độ cao, mùa và hàng trăm phản ứng hóa học.",
      "Stratospheric ozone absorbs part of harmful ultraviolet radiation, especially UV-B. UV splits O₂ into oxygen atoms that can combine with O₂ to form O₃, while other reactions destroy ozone. Cold polar conditions and cloud-particle chemistry can accelerate depletion. The model compresses altitude, season, and many chemical reactions.",
      "平流层臭氧吸收部分有害紫外线，尤其是 UV-B。紫外线使 O₂ 分解为氧原子，氧原子再与 O₂ 结合形成 O₃，同时也有反应破坏臭氧。在寒冷极地条件下，云粒表面的化学过程可能加速臭氧损耗。该模型简化了高度、季节和大量化学反应。",
      "成層圏のオゾンは有害な紫外線、特に UV-B の一部を吸収します。紫外線が O₂ を酸素原子に分け、それが O₂ と結合して O₃ を作りますが、分解反応もあります。寒冷な極地条件や雲粒の化学反応はオゾン減少を促します。モデルは高度、季節、多数の化学反応を簡略化しています。",
      "성층권 오존은 유해한 자외선, 특히 UV-B의 일부를 흡수합니다. 자외선이 O₂를 산소 원자로 분리하고 이것이 O₂와 결합해 O₃를 만들며 다른 반응은 오존을 파괴합니다. 차가운 극지 조건과 구름 입자 화학은 오존 감소를 촉진할 수 있습니다. 모델은 고도, 계절, 많은 화학 반응을 단순화했습니다.",
      "L’ozone stratosphérique absorbe une partie des ultraviolets nocifs, surtout UV-B. Les UV dissocient O₂ en atomes d’oxygène qui peuvent former O₃, tandis que d’autres réactions détruisent l’ozone. Les conditions polaires froides et la chimie des particules nuageuses peuvent accélérer la dépletion. Le modèle simplifie altitude, saison et nombreuses réactions chimiques."
    ],
    "water-cycle": [
      "Vòng tuần hoàn nước luân chuyển nước qua bốc hơi, ngưng tụ, mưa, dòng chảy mặt, thấm và dòng chảy ngầm. Năng lượng Mặt Trời cung cấp nhiệt cho quá trình bay hơi; khi hơi nước ngưng tụ thành mây, ẩn nhiệt ngưng tụ được giải phóng. Thời gian lưu nước ở khí quyển, đất và đại dương chênh nhau rất lớn, còn thảm thực vật và địa hình chi phối phân bố dòng chảy.",
      "The water cycle moves water through evaporation, condensation, precipitation, runoff, infiltration, and groundwater flow. Solar energy drives evaporation, and condensation releases latent heat. Reservoirs and residence times differ greatly, while vegetation and terrain alter water distribution.",
      "水循环通过蒸发、凝结、降水、地表径流、下渗和地下径流输送水。太阳能为蒸发提供能量，水汽凝结时释放潜热。各储库和停留时间差异很大，植被和地形还会改变水的分布。",
      "水循環は蒸発、凝縮、降水、地表流出、浸透、地下水流を通じて水を運びます。太陽エネルギーが蒸発を促し、凝縮では潜熱が放出されます。貯蔵庫と滞留時間は大きく異なり、植生や地形も水の分布を変えます。",
      "수분 순환은 증발, 응결, 강수, 지표 유출, 침투, 지하 흐름을 통해 물을 이동시킵니다. 태양 에너지는 증발을 구동하고 응결 시 잠열이 방출됩니다. 저장소와 체류 시간은 매우 다르며 식생과 지형도 물 분포를 바꿉니다.",
      "Le cycle de l’eau déplace l’eau par évaporation, condensation, précipitations, ruissellement, infiltration et écoulement souterrain. L’énergie solaire alimente l’évaporation et la condensation libère de la chaleur latente. Les réservoirs et temps de séjour diffèrent fortement ; végétation et relief modifient aussi la répartition de l’eau."
    ],
    "magnetic-field": [
      "Từ trường Trái Đất chủ yếu do dòng chất lỏng dẫn điện trong lõi ngoài tạo ra theo cơ chế máy phát địa từ (geodynamo). Từ trường làm lệch nhiều hạt tích điện của gió Mặt Trời, giảm tác động trực tiếp đến bề mặt và khí quyển. Cực từ và cường độ trường thay đổi theo thời gian; mô hình chỉ minh họa sự che chắn và đường cảm từ, không dự đoán bão không gian.",
      "Earth’s magnetic field is mainly generated by electrically conducting fluid motion in the outer core, the geodynamo. It deflects many charged solar-wind particles, reducing direct effects on the surface and atmosphere. Magnetic poles and field strength change over time; the model illustrates shielding and field lines without predicting space weather.",
      "地球磁场主要由外核中导电流体的运动产生，称为地磁发电机。磁场使太阳风中的许多带电粒子偏转，减少其对地表和大气的直接影响。磁极和场强会随时间变化；该模型只说明屏蔽作用和磁场线，不预测空间天气。",
      "地球磁場は主に外核の導電性流体の動きで生成され、ダイナモ機構と呼ばれます。太陽風の多くの荷電粒子をそらし、地表や大気への直接的な影響を減らします。磁極や強度は時間とともに変化します。モデルは遮蔽と磁力線を示し、宇宙天気を予測しません。",
      "지구 자기장은 주로 외핵의 전도성 유체 운동으로 생성되며 지구 다이너모라고 합니다. 태양풍의 많은 대전 입자를 휘게 해 표면과 대기에 대한 직접 영향을 줄입니다. 자기극과 세기는 시간에 따라 변하며 모델은 차폐와 자기력선을 보여줄 뿐 우주 날씨를 예측하지 않습니다.",
      "Le champ magnétique terrestre est surtout produit par le mouvement du fluide conducteur du noyau externe : le géodynamo. Il dévie de nombreuses particules chargées du vent solaire et réduit leurs effets directs sur la surface et l’atmosphère. Pôles et intensité varient avec le temps ; le modèle illustre protection et lignes de champ sans prévoir la météo spatiale."
    ]
  };
  if (typeof PHYSICS_DETAILS !== 'undefined') Object.assign(SUBJECT_DETAILS, PHYSICS_DETAILS);
  if (typeof BIOLOGY_DETAILS !== 'undefined') Object.assign(SUBJECT_DETAILS, BIOLOGY_DETAILS);

  const SUBJECT_DETAIL_SCOPE = {
    nuclear: [
      "Đây là mô hình khái niệm giáo dục, không theo tỷ lệ và không mô phỏng đầy đủ cấu trúc ba chiều, vật liệu hay điều kiện vận hành thực tế. Các giá trị dùng để so sánh xu hướng; không dùng để thiết kế, chế tạo hoặc vận hành thiết bị.",
      "This is an educational conceptual model, not to scale and not a full simulation of real 3D structures, materials, or operating conditions. Values are for comparing trends, not for designing, manufacturing, or operating devices.",
      "这是教育用概念模型，不按比例，也不完整模拟真实三维结构、材料或运行条件。数值仅用于比较趋势，不用于设计、制造或操作设备。",
      "これは教育用の概念モデルであり、縮尺ではなく、実際の三次元構造、材料、運転条件を完全には再現しません。値は傾向の比較用で、装置の設計、製造、運転には使用しません。",
      "교육용 개념 모델이며 축척이 아니고 실제 3차원 구조, 재료, 운전 조건을 완전히 재현하지 않습니다. 값은 경향 비교용이며 장치의 설계, 제조, 운전에는 사용하지 않습니다.",
      "Il s’agit d’un modèle conceptuel éducatif, hors échelle, qui ne reproduit pas entièrement les structures 3D, les matériaux ou les conditions réelles. Les valeurs servent à comparer des tendances, pas à concevoir, fabriquer ou exploiter des dispositifs."
    ],
    astronomy: [
      "Mô hình rút gọn khoảng cách, kích thước, thời gian và nhiều hiệu ứng vật lý để nguyên lý có thể quan sát trên màn hình. Với hố đen, hình ảnh 3D thể hiện ý tưởng chân trời sự kiện, đĩa bồi tụ và thấu kính; nó không phải giải pháp đầy đủ của phương trình trọng trường Einstein.",
      "The model compresses distance, size, time, and many physical effects so principles can be observed on screen. For the black hole, 3D illustrates the event horizon, accretion disk, and lensing ideas rather than providing a full solution of Einstein’s field equations.",
      "模型压缩了距离、大小、时间和许多物理效应，以便在屏幕上观察原理。对于黑洞，3D 图像展示事件视界、吸积盘和引力透镜的概念，而不是爱因斯坦场方程的完整解。",
      "モデルは距離、大きさ、時間、多くの物理効果を圧縮し、画面上で原理を観察できるようにしています。ブラックホールの 3D は事象の地平面、降着円盤、レンズ効果の考え方を示すもので、アインシュタイン方程式の完全な解ではありません。",
      "모델은 화면에서 원리를 관찰할 수 있도록 거리, 크기, 시간과 많은 물리 효과를 압축합니다. 블랙홀의 3D는 사건 지평선, 강착 원반, 렌즈 효과를 보여주는 개념도이며 아인슈타인 방정식의 완전한 해가 아닙니다.",
      "Le modèle compresse distances, tailles, temps et de nombreux effets physiques afin de rendre les principes observables à l’écran. Pour le trou noir, la 3D illustre horizon, disque d’accrétion et lentille gravitationnelle, sans résoudre complètement les équations d’Einstein."
    ],
    earth: [
      "Mô hình giáo dục rút gọn hình học, tốc độ và thang thời gian; nhiều quá trình thực tế diễn ra trong hàng triệu đến hàng tỉ năm. Mũi tên, màu sắc và chuyển động giúp theo dõi dòng chảy hoặc năng lượng, không đại diện cho phép đo địa lý trực tiếp và không dùng để dự báo thiên tai.",
      "This educational model simplifies geometry, rates, and timescales; many real processes take millions to billions of years. Arrows, colors, and motion help track flows or energy and do not represent direct geographic measurements or disaster forecasts.",
      "该教育模型简化了几何、速率和时间尺度；许多真实过程需要数百万至数十亿年。箭头、颜色和运动用于帮助追踪流动或能量，不代表直接的地理测量，也不能用于灾害预测。",
      "教育用モデルは形状、速度、時間尺度を簡略化しています。実際の過程は数百万年から数十億年かかるものもあります。矢印、色、動きは流れやエネルギーを追うためのもので、直接の地理測定や災害予測には使用しません。",
      "교육용 모델은 형상, 속도, 시간 규모를 단순화하며 실제 과정은 수백만 년에서 수십억 년이 걸리기도 합니다. 화살표, 색, 움직임은 흐름이나 에너지를 추적하는 도구이며 직접적인 지리 측정이나 재해 예측에 사용하지 않습니다.",
      "Ce modèle éducatif simplifie géométrie, vitesses et échelles de temps ; de nombreux processus réels durent des millions à des milliards d’années. Flèches, couleurs et mouvements aident à suivre flux et énergie ; ils ne constituent ni des mesures géographiques directes ni des prévisions de catastrophes."
    ],
    physics: [
      "Mô hình bám sát kiến thức Khoa học tự nhiên THCS và Vật lí THPT, ưu tiên làm rõ các định luật và xu hướng biến thiên khi đổi thông số. Ma sát phụ, biến dạng nhỏ hoặc tổn hao thực tế được giản lược có chủ đích.",
      "This model follows middle- and high-school physics, highlighting clear laws and parameter trends while intentionally simplifying minor drag, deformation, or losses.",
      "该模型紧扣中学物理课程，突出核心规律与参数变化趋势，并有意识地简化了次要阻力与损耗。",
      "本モデルは中学・高校の物理単元に沿い、法則とパラメータ変化の傾向を分かりやすく示すため微小な抵抗や損失を簡略化しています。",
      "이 모델은 중·고등 물리 교과 과정에 맞추어 핵심 법칙과 매개변수 경향을 명확히 보여주기 위해 미세한 저항과 손실을 단순화했습니다.",
      "Ce modèle suit les programmes du secondaire et privilégie la clarté des lois physiques en simplifiant les pertes secondaires."
    ],
    biology: [
      "Mô hình minh họa các cấu trúc và cơ chế cốt lõi trong SGK Sinh học THCS - THPT; kích thước phân tử, tế bào và tốc độ sinh lý được phóng đại và rút gọn thời gian để dễ quan sát.",
      "This model illustrates core structures and mechanisms from secondary-school biology; molecular sizes and physiological timescales are scaled for clear visual study.",
      "该模型展示中学生物教材的核心结构与机制；分子尺寸与生理过程时间尺度均经过缩放以便直观学习。",
      "本モデルは中学・高校の生物教科書に基づく構造と仕組みを示し、分子サイズや時間尺度を観察しやすいよう調整しています。",
      "이 모델은 중·고등 생물 교과서의 핵심 구조와 기작을 보여주며, 분자 크기와 생리 시간 척도를 관찰하기 쉽게 조정했습니다.",
      "Ce modèle illustre les mécanismes essentiels des programmes de biologie du secondaire, avec échelles spatiales et temporelles adaptées."
    ]
  };

  const TOKAMAK_SCIENCE = {
    stats: [
      { value: ['~10⁸ °C', '~10⁸ °C', '~10⁸ °C', '~10⁸ °C', '~10⁸ °C', '~10⁸ °C'], label: ['Bậc độ lớn của nhiệt độ plasma trong điều kiện nhiệt hạch', 'Order of magnitude of plasma temperature in fusion conditions', '聚变条件下等离子体温度的数量级', '核融合条件でのプラズマ温度の目安', '핵융합 조건에서 플라즈마 온도의 규모', 'Ordre de grandeur de la température du plasma en fusion'] },
      { value: ['D + T → ⁴He + n', 'D + T → ⁴He + n', 'D + T → ⁴He + n', 'D + T → ⁴He + n', 'D + T → ⁴He + n', 'D + T → ⁴He + n'], label: ['Phương trình nhiệt hạch D–T được rút gọn', 'Simplified D–T fusion reaction', '简化的氘氚聚变反应', '簡略化したD–T融合反応', '단순화된 D–T 핵융합 반응', 'Réaction de fusion D–T simplifiée'] },
      { value: ['q ≈ rBₜ / RBₚ', 'q ≈ rBₜ / RBₚ', 'q ≈ rBₜ / RBₚ', 'q ≈ rBₜ / RBₚ', 'q ≈ rBₜ / RBₚ', 'q ≈ rBₜ / RBₚ'], label: ['Xấp xỉ hình học cho số vòng xoắn của đường cảm từ', 'Geometric approximation for magnetic-field-line winding', '磁场线缠绕圈数的几何近似', '磁力線の巻き数の幾何近似', '자기력선 감김 횟수의 기하학적 근사', 'Approximation géométrique du nombre d’enroulements'] }
    ],
    cards: [
      { title: ['Plasma và buồng chân không', 'Plasma and the vacuum chamber', '等离子体与真空室', 'プラズマと真空容器', '플라즈마와 진공 챔버', 'Plasma et chambre à vide'], text: ['Plasma là khí ion hóa mang tính dẫn điện. Buồng chân không giảm tạp chất trung tính và tải nhiệt va chạm, còn từ trường giữ plasma cách xa thành buồng.', 'Plasma is an ionized, electrically conducting gas. The vacuum chamber reduces neutral impurities and collisional heat load, while magnetic fields keep plasma away from the wall.', '等离子体是可导电的电离气体。真空室减少中性杂质和碰撞热负荷，磁场则使等离子体远离器壁。', 'プラズマは電気伝導性を持つ電離ガスです。真空容器は中性不純物と衝突による熱負荷を減らし、磁場がプラズマを壁から離します。', '플라즈마는 전기 전도성을 가진 이온화 기체입니다. 진공 챔버는 중성 불순물과 충돌 열부하를 줄이고 자기장은 플라즈마를 벽에서 떨어뜨립니다.', 'Le plasma est un gaz ionisé conducteur. Le vide réduit les impuretés neutres et la charge thermique de collision, tandis que le champ magnétique l’éloigne des parois.'] },
      { title: ['Chiếc lồng từ xoắn', 'The twisted magnetic cage', '扭转的磁场笼', 'ねじれた磁場のかご', '꼬인 자기장 울타리', 'La cage magnétique torsadée'], text: ['Cuộn TF tạo thành phần từ trường quanh trục xuyến. Dòng plasma cùng cuộn định hình tạo thành phần quanh tiết diện; hai thành phần kết hợp thành đường cảm từ xoắn.', 'TF coils create the field around the toroidal axis. Plasma current and shaping coils create the poloidal component; together they form helical field lines.', 'TF 线圈产生绕环轴的磁场。等离子体电流和整形线圈产生极向分量，两者结合形成螺旋磁场线。', 'TFコイルが環状軸まわりの磁場をつくり、プラズマ電流と整形コイルが極向成分をつくります。両者が合わさってらせん状の磁力線になります。', 'TF 코일이 환형 축 주변 자기장을 만들고 플라즈마 전류와 형상 코일이 폴로이달 성분을 만듭니다. 둘이 결합해 나선형 자기력선이 됩니다.', 'Les bobines TF créent le champ autour de l’axe toroïdal. Le courant du plasma et les bobines de façonnage créent la composante poloïdale ; ensemble, elles forment des lignes hélicoïdales.'] },
      { title: ['Nơi năng lượng được thu lại', 'Where the energy is recovered', '能量回收的位置', 'エネルギーを回収する場所', '에너지가 회수되는 곳', 'Où l’énergie est récupérée'], text: ['Nơtron D–T không mang điện nên không bị từ trường giam giữ trực tiếp. Lớp blanket hấp thụ năng lượng nơtron và có thể tái tạo triti; divertor xử lý dòng nhiệt và hạt thoát ra.', 'D–T neutrons are uncharged, so magnetic fields do not confine them directly. The blanket absorbs neutron energy and can breed tritium; the divertor handles escaping heat and particles.', '氘氚反应产生的中子不带电，磁场不能直接约束它。包层吸收中子能量并可增殖氚；偏滤器处理逸出的热量和粒子。', 'D–T中性子は無電荷なので磁場では直接閉じ込めません。ブランケットが中性子エネルギーを吸収しトリチウムを増殖でき、ダイバーターが逃げる熱と粒子を処理します。', 'D–T 중자는 무전하라 자기장으로 직접 가두지 않습니다. 블랭킷이 중자 에너지를 흡수하고 삼중수소를 증식할 수 있으며 디버터가 빠져나오는 열과 입자를 처리합니다.', 'Les neutrons D–T ne sont pas chargés : le champ ne les confine donc pas directement. La couverture absorbe leur énergie et peut produire du tritium ; le diverteur gère la chaleur et les particules évacuées.'] },
      { title: ['Hệ từ trường siêu lạnh', 'The cryogenic magnet system', '低温磁体系统', '極低温の磁石系', '극저온 자석 계통', 'Le système magnétique cryogénique'], text: ['Các cuộn siêu dẫn có thể mang dòng điện lớn với tổn trở rất nhỏ. Cryostat và hệ làm mát duy trì môi trường nhiệt độ thấp; thực tế cần nhiều lớp bảo vệ nhiệt, cơ khí và điện.', 'Superconducting coils can carry large currents with very low resistance. The cryostat and cooling system maintain a low-temperature environment; real machines need multiple thermal, mechanical, and electrical protections.', '超导线圈能以很低电阻承载大电流。低温恒温器和冷却系统维持低温环境；真实装置还需要多层热、机械和电气保护。', '超伝導コイルは非常に低い抵抗で大電流を流せます。クライオスタットと冷却系が低温を保ち、実機では熱・機械・電気の多層保護が必要です。', '초전도 코일은 매우 낮은 저항으로 큰 전류를 흐르게 합니다. 크라이오스탯과 냉각 계통이 저온을 유지하며 실제 장치에는 열·기계·전기 보호층이 필요합니다.', 'Les bobines supraconductrices transportent de forts courants avec très peu de résistance. Le cryostat et le refroidissement maintiennent le froid ; les machines réelles exigent plusieurs protections thermiques, mécaniques et électriques.'] }
    ],
    flow: [
      { title: ['Hình thành plasma', 'Form plasma', '形成等离子体', 'プラズマを形成', '플라즈마 형성', 'Former le plasma'], text: ['Khí nhiên liệu được ion hóa và gia nhiệt.', 'Fuel gas is ionized and heated.', '燃料气体被电离并加热。', '燃料ガスを電離し、加熱します。', '연료 기체를 이온화하고 가열합니다.', 'Le gaz combustible est ionisé et chauffé.'] },
      { title: ['Nhiệt hạch', 'Fusion', '聚变', '核融合', '핵융합', 'Fusion'], text: ['Hai hạt nhân nhẹ kết hợp, tạo helium và nơtron năng lượng cao.', 'Light nuclei combine into helium and a high-energy neutron.', '轻原子核结合，生成氦和高能中子。', '軽い核が融合し、ヘリウムと高エネルギー中性子ができます。', '가벼운 핵이 결합해 헬륨과 고에너지 중자를 만듭니다.', 'Deux noyaux légers fusionnent en hélium et un neutron énergétique.'] },
      { title: ['Thu nhiệt và thải hạt', 'Recover heat and exhaust particles', '回收热量并排出粒子', '熱を回収し粒子を排出', '열 회수 및 입자 배출', 'Récupérer la chaleur et évacuer les particules'], text: ['Blanket thu năng lượng; divertor dẫn nhiệt và hạt ra khỏi lõi.', 'The blanket recovers energy; the divertor removes heat and particles from the core.', '包层回收能量；偏滤器将热量和粒子带离核心。', 'ブランケットがエネルギーを回収し、ダイバーターが熱と粒子をコアから出します。', '블랭킷이 에너지를 회수하고 디버터가 열과 입자를 핵심부에서 배출합니다.', 'La couverture récupère l’énergie ; le diverteur évacue chaleur et particules du cœur.'] },
      { title: ['Vận chuyển nhiệt', 'Transport heat', '输送热量', '熱を輸送', '열 운반', 'Transporter la chaleur'], text: ['Chất làm mát mang nhiệt đến hệ chuyển đổi năng lượng.', 'Coolant carries heat to the energy-conversion system.', '冷却剂将热量输送到能量转换系统。', '冷却材が熱をエネルギー変換系へ運びます。', '냉각재가 열을 에너지 변환 계통으로 운반합니다.', 'Le caloporteur transporte la chaleur vers le système de conversion.'] }
    ],
    qLow: ['q thấp: đường cảm từ xoắn chặt trong xấp xỉ này. Khi q tiến gần 1, mô hình lý tưởng có thể gặp bất ổn kiểu kink; giới hạn thực tế còn phụ thuộc cấu hình và hồ sơ plasma.', 'Low q: field lines are tightly wound in this approximation. Near q = 1, an ideal model can encounter kink-type instability; real limits also depend on geometry and plasma profiles.', 'q 较低：在此近似中磁场线缠绕较紧。q 接近 1 时，理想模型可能出现扭曲型不稳定性；实际极限还取决于几何和等离子体剖面。', 'q が低い：この近似では磁力線の巻きが密です。q が 1 に近づくと理想モデルではキンク型不安定性が現れ、実際の限界は形状とプラズマ分布にも依存します。', 'q가 낮으면 이 근사에서 자기력선이 빡빈하게 감깁니다. q가 1에 가까워지면 이상 모델에서 킹크 불안정이 생길 수 있으며 실제 한계는 형상과 플라즈마 분포에도 달려 있습니다.', 'q faible : les lignes sont très enroulées dans cette approximation. Près de q = 1, un modèle idéal peut rencontrer une instabilité de type kink ; les limites réelles dépendent aussi de la géométrie et des profils.'],
    qMid: ['q trung bình: mô hình cho thấy mức xoắn vừa phải. Đây không phải một ngưỡng an toàn phổ quát; áp suất, dòng điện và hình hình học vẫn quyết định độ ổn định.', 'Moderate q: the model shows a moderate winding level. This is not a universal safety threshold; pressure, current, and geometry still determine stability.', 'q 中等：模型显示适度缠绕。这不是普遍的安全阈值；压力、电流和几何仍决定稳定性。', 'q が中程度：モデルは適度な巻きを示します。普遍的な安全閾値ではなく、圧力・電流・形状が安定性を決めます。', 'q가 중간 정도면 모델이 적절한 감김을 보입니다. 보편적 안전 임계값은 아니며 압력, 전류, 형상이 안정성을 결정합니다.', 'q modéré : le modèle indique un enroulement intermédiaire. Ce n’est pas un seuil de sécurité universel ; pression, courant et géométrie déterminent la stabilité.'],
    qHigh: ['q cao: đường cảm từ xoắn lỏng hơn trong xấp xỉ này. Độ ổn định vẫn phụ thuộc áp suất plasma, phân bố dòng và hình học thực tế.', 'High q: field lines are more loosely wound in this approximation. Stability still depends on plasma pressure, current profiles, and real geometry.', 'q 较高：在此近似中磁场线缠绕较松。稳定性仍取决于等离子体压力、电流分布和真实几何。', 'q が高い：この近似では磁力線の巻きが緩やかです。安定性はプラズマ圧力、電流分布、実際の形状に依存します。', 'q가 높으면 이 근사에서 자기력선이 느슨하게 감깁니다. 안정성은 플라즈마 압력, 전류 분포, 실제 형상에 달려 있습니다.', 'q élevé : les lignes sont moins enroulées dans cette approximation. La stabilité dépend encore de la pression, des profils de courant et de la géométrie réelle.'],
    betaLow: ['Beta thấp: áp suất plasma nhỏ so với áp suất từ trường. Trong mô hình lý tưởng, hệ thống thường còn biên độ rộng trước các giới hạn ổn định liên quan đến áp suất.', 'Low beta: plasma pressure is small relative to magnetic pressure. In an ideal model, this usually leaves a wider margin before pressure-related stability limits.', 'beta 较低：等离子体压力相对磁场压力较小。在理想模型中，这通常意味着距离压力相关稳定极限还有较宽余量。', 'ベータが低い：プラズマ圧力が磁場圧力より小さい状態です。理想モデルでは通常、圧力関連の安定限界まで余裕があります。', '베타가 낮으면 플라즈마 압력이 자기장 압력보다 작습니다. 이상 모델에서는 보통 압력 관련 안정 한계까지 여유가 큽니다.', 'Bêta faible : la pression du plasma reste petite devant la pression magnétique. Dans un modèle idéal, la marge avant les limites de stabilité liées à la pression est généralement plus large.'],
    betaMid: ['Beta tăng: plasma tận dụng từ trường hiệu quả hơn, nhưng cần quan tâm giới hạn ổn định. Con số mô hình không phải ngưỡng vận hành của một thiết bị thật.', 'Higher beta: plasma uses the magnetic field more efficiently, but stability limits deserve attention. The model value is not an operating threshold for a real device.', 'beta 升高：等离子体对磁场的利用更有效，但需关注稳定极限。模型数值不是真实装置的运行阈值。', 'ベータ上昇：プラズマが磁場をより有効に使いますが、安定限界への注意が必要です。モデル値は実機の運転閾値ではありません。', '베타가 높아지면 플라즈마가 자기장을 더 효율적으로 사용하지만 안정 한계에 주의해야 합니다. 모델 값은 실제 장치의 운전 임계값이 아닙니다.', 'Bêta plus élevé : le plasma utilise mieux le champ, mais les limites de stabilité demandent de l’attention. La valeur du modèle n’est pas un seuil d’exploitation réel.'],
    betaHigh: ['Beta cao: mô hình cảnh báo biên độ ổn định có thể hẹp. Thực tế cần phân tích MHD, kiểm soát dao động và nhiều hệ giám sát độc lập.', 'High beta: the model warns that the stability margin may narrow. Real systems require MHD analysis, disturbance control, and multiple independent monitoring layers.', 'beta 较高：模型提醒稳定余量可能变窄。真实系统需要磁流体力学分析、扰动控制和多层独立监测。', 'ベータが高い：安定余裕が狭まる可能性をモデルは示します。実機ではMHD解析、外乱制御、複数の独立した監視が必要です。', '베타가 높으면 모델이 안정 여유가 좁아질 수 있음을 경고합니다. 실제 시스템은 MHD 분석, 교란 제어, 여러 독립 감시 계층이 필요합니다.', 'Bêta élevé : le modèle signale une marge de stabilité potentiellement réduite. Les systèmes réels exigent une analyse MHD, un contrôle des perturbations et plusieurs surveillances indépendantes.']
  };

  const SUBJECT_3D_LESSONS = {
    nuclear: new Set(['chain-fast', 'reactor-control', 'critical-threshold', 'neutron-density', 'alpha-beta-magnetic', 'gamma-shield', 'half-life', 'isotope-dating', 'binding-energy', 'core-overheat', 'passive-safety', 'neutron-moderation', 'tokamak-cross-section', 'u235-fission', 'dt-fusion-lawson']),
    astronomy: new Set(['proton-proton', 'cno-cycle', 'red-dwarf-life', 'sun-life', 'supergiant-life', 'planetary-orbit', 'kepler-laws', 'cosmic-velocities', 'tides', 'eclipses', 'spectral-class', 'hertzsprung-russell', 'doppler-shift', 'exoplanet-transit', 'black-hole-lensing']),
    earth: new Set(['earth-layers', 'mantle-convection', 'convergent-plates', 'divergent-plates', 'transform-fault', 'seismic-waves', 'volcano-viscosity', 'greenhouse-balance', 'carbon-cycle', 'surface-currents', 'thermohaline-circulation', 'enso', 'ozone-uv', 'water-cycle', 'magnetic-field']),
    physics: new Set((typeof PHYSICS_LESSONS !== 'undefined' ? PHYSICS_LESSONS : []).map(item => item.id)),
    biology: new Set((typeof BIOLOGY_LESSONS !== 'undefined' ? BIOLOGY_LESSONS : []).map(item => item.id))
  };

  const subjectComponent = (key, label, detail, anchor, hit, sceneKey = '', zoom = .72) => ({ key, label, detail, anchor, hit, sceneKey, zoom });
  const EARTH_COMPONENT_KEYS = ['crust', 'mantle', 'outerCore', 'innerCore'];
  const tokamakComponentAnchor = (x, y, dx, dy) => sim => {
    const amount = clamp(srNum(sim?.tokamakExplode, 0), 0, 1);
    return [clamp(x + dx * amount, .06, .94), clamp(y + dy * amount, .06, .94)];
  };

  const SUBJECT_COMPONENTS = {
    'chain-fast': [
      subjectComponent('fuel', ['Lõi nhiên liệu', 'Fuel core', '燃料核心', '燃料コア', '연료 코어', 'Cœur du combustible'], ['Cụm hạt nhân tạo thành chuỗi phản ứng. Mỗi phân hạch có thể giải phóng nơtron để duy trì hoặc khuếch đại phản ứng dây chuyền.', 'The nucleon cluster sustains the chain reaction. Each fission can release neutrons that maintain or amplify the chain.', '核子团维持链式反应。每次裂变释放的中子可使反应链持续或增强。', '核子団が連鎖反応を維持します。核分裂で放出された中性子が反応を続けたり増幅したりします。', '핵자 군집이 연쇄반응을 유지합니다. 핵분열 때 나온 중성이 반응을 지속하거나 증폭합니다.', 'L’amas de nucléons entretient la réaction en chaîne ; les neutrons libérés peuvent la maintenir ou l’amplifier.'], [.44,.5],[.32,.36,.24,.28],'fuel'),
      subjectComponent('neutrons', ['Nơtron truyền phản ứng', 'Propagating neutrons', '传播中的中子', '連鎖を伝える中性子', '반응을 전달하는 중자', 'Neutrons propagateurs'], ['Nơtron di chuyển giữa các hạt nhân và xác suất gây phân hạch phụ thuộc vào mật độ cùng năng lượng của chúng.', 'Neutrons travel between nuclei; their probability of causing fission depends on density and energy.', '中子在原子核之间运动，其引发裂变的概率取决于密度与能量。', '中性子は原子核の間を移動し、分裂を起こす確率は密度とエネルギーに依存します。', '중자는 원자핵 사이를 이동하며 분열을 일으킬 확률은 밀도와 에너지에 달려 있습니다.', 'Les neutrons circulent entre les noyaux ; leur probabilité de fission dépend de la densité et de l’énergie.'], [.63,.4],[.54,.3,.2,.2],'neutrons'),
      subjectComponent('shockwave', ['Sóng xung kích', 'Shockwave', '冲击波', '衝撃波', '충격파', 'Onde de choc'], ['Biểu diễn năng lượng lan truyền nhanh ra môi trường xung quanh. Độ mạnh tăng khi tốc độ phản ứng và năng lượng giải phóng tăng.', 'Represents energy spreading rapidly into the surroundings. Its strength rises with reaction rate and released energy.', '表示能量快速向周围传播。反应速率和释放能量越高，冲击波越强。', '周囲へ素早く広がるエネルギーを表します。反応速度と放出エネルギーが大きいほど強くなります。', '주변으로 빠르게 퍼지는 에너지를 나타냅니다. 반응 속도와 방출 에너지가 클수록 강해집니다.', 'Représente l’énergie qui se propage rapidement ; l’intensité augmente avec la vitesse de réaction et l’énergie libérée.'], [.5,.72],[.38,.62,.24,.2],'shockwave')
    ],
    'reactor-control': [
      subjectComponent('core', ['Lõi phản ứng', 'Reactor core', '反应堆堆芯', '炉心', '반응로 노심', 'Cœur du réacteur'], ['Nơi diễn ra phân hạch có kiểm soát. Nhiệt sinh ra được chất làm mát thu giữ để duy trì vận hành ổn định.', 'Controlled fission occurs here. A coolant removes the generated heat to keep operation stable.', '受控裂变在此发生，冷却剂带走产生的热量以维持稳定运行。', '制御された核分裂がここで起き、冷却材が発生した熱を奪って安定運転を保ちます.', '제어된 핵분열이 일어나며 냉각재가 발생 열을 제거해 안정적인 운전을 유지합니다.', 'La fission contrôlée s’y produit et le caloporteur évacue la chaleur pour maintenir un fonctionnement stable.'], [.45,.52],[.34,.4,.22,.24],'core'),
      subjectComponent('rods', ['Thanh điều khiển', 'Control rods', '控制棒', '制御棒', '제어봉', 'Barres de contrôle'], ['Hấp thụ nơtron dư. Đưa thanh vào sâu làm giảm tốc độ phản ứng; rút ra làm tăng cường phản ứng.', 'Absorb excess neutrons. Inserting them deeper slows the reaction; withdrawing them increases it.', '吸收多余中子。插入更深会减慢反应，抽出则会增强反应。', '余分な中性子を吸収します。深く挿入すると反応が弱まり、引き抜くと強まります.', '여분의 중자를 흡수합니다. 깊이 삽입하면 반응이 약해지고 빼내면 강해집니다.', 'Elles absorbent les neutrons excédentaires : une insertion profonde ralentit la réaction, un retrait l’accélère.'], [.5,.44],[.44,.34,.12,.28],'rods'),
      subjectComponent('coolant', ['Vòng tuần hoàn làm mát', 'Coolant loop', '冷却回路', '冷却ループ', '냉각 회로', 'Circuit de refroidissement'], ['Tuần hoàn chất lỏnh để vận chuyển nhiệt ra khỏi lõi. Lưu lượng và nhiệt độ ảnh hưởng trực tiếp đến khả năng tản nhiệt.', 'Circulates fluid to carry heat away from the core. Flow rate and temperature directly affect heat removal.', '循环流体将热量带离堆芯。流量和温度직접散热能力。', '液体を循環させて炉心の熱を運び出します。流量と温度が放熱能力に直接影響します.', '액체를 순환시켜 노심의 열을 운반합니다. 유량과 온도가 방열 능력에 직접 영향을 줍니다.', 'Le fluide circulant évacue la chaleur du cœur ; le débit et la température déterminent directement le refroidissement.'], [.23,.56],[.12,.44,.2,.26],'coolant')
    ],
    'critical-threshold': [
      subjectComponent('neutrons', ['Quần thể nơtron', 'Neutron population', '中子群体', '中性子集団', '중자 집단', 'Population de neutrons'], ['Số nơtron trong mỗi thế hệ quyết định xu hướng phản ứng. Tăng, giảm hoặc ổn định phản ánh hiệu số nhân.', 'The number of neutrons per generation determines the trend. Growth, decline, or stability reflects the multiplication factor.', '每一代中子数决定反应趋势。增加、减少或稳定反映增殖因子。', '各世代の中性子数が傾向を決めます。増加・減少・安定は増倍率を反映します.', '세대별 중자 수가 반응 추세를 결정합니다. 증가, 감소, 안정은 증배계수를 반영합니다.', 'Le nombre de neutrons par génération détermine la tendance ; augmentation, baisse ou stabilité reflète le facteur de multiplication.'], [.42,.5],[.3,.38,.24,.24],'neutrons'),
      subjectComponent('critical', ['Trạng thái tới hạn', 'Critical state', '临界状态', '臨界状態', '임계 상태', 'État critique'], ['Ở mức tới hạn, mỗi thế hệ thay thế đủ nơtron để phản ứng duy trì ổn định, không tăng dần.', 'At criticality, each generation replaces enough neutrons for a steady self-sustaining reaction.', '在临界状态，每一代补充足够中子，使反应稳定自持。', '臨界では各世代が十分な中性子を補充し、反応が安定して持続します.', '임계 상태에서는 각 세대가 충분한 중자를 보충해 반응이 안정적으로 유지됩니다.', 'À criticité, chaque génération remplace assez de neutrons pour entretenir une réaction stationnaire.'], [.6,.5],[.5,.4,.2,.2],'critical'),
      subjectComponent('feedback', ['Phản hồi', 'Feedback', '反馈', 'フィードバック', '피드백', 'Rétroaction'], ['Nhiệt độ và các thay đổi vật lý tác động ngược lại tốc độ phản ứng, tạo xu hướng ổn định hoặc khuếch đại.', 'Temperature and physical changes feed back into the reaction rate, producing stabilizing or amplifying trends.', '温度和物理变化反过来影响反应速率，形成稳定或放大趋势。', '温度や物理的変化が反応速度にフィードバックし、安定化または増幅をもたらします.', '온도와 물리적 변화가 반응 속도에 되먹임되어 안정화하거나 증폭합니다.', 'La température et les changements physiques agissent en retour sur la vitesse, créant des tendances stabilisatrices ou amplificatrices.'], [.32,.62],[.22,.54,.2,.2],'feedback')
    ],
    'neutron-density': [
      subjectComponent('source', ['Nguồn nơtron', 'Neutron source', '中子源', '中性子源', '중자원', 'Source de neutrons'], ['Phát ra nơtron với tốc độ đặt trước. Tốc độ phát càng cao thì quần thể nơtron càng dễ tăng nhanh.', 'Emits neutrons at a set rate. A higher emission rate makes the neutron population grow more readily.', '以设定速率发射中子。发射率越高，中子群体越容易快速增长。', '設定した速度で中性子を放出します。放出率が高いほど集団は増えやすくなります.', '설정된 속도로 중자를 방출합니다. 방출률이 높을수록 중자 집단이 쉽게 증가합니다.', 'Émet des neutrons à un rythme fixé ; un débit plus élevé favorise la croissance de la population.'], [.18,.5],[.08,.4,.2,.2],'source'),
      subjectComponent('moderator', ['Chất làm chậm', 'Moderator', '慢化剂', '減速材', '감속재', 'Modérateur'], ['Va chạm giúp giảm năng lượng nơtron nhanh mà không nhất thiết hấp thụ chúng, làm tăng hiệu quả phản ứng ở nhiều nhiên liệu.', 'Collisions reduce fast-neutron energy without necessarily absorbing the neutrons, improving reaction efficiency for many fuels.', '碰撞降低快中子能量而不一定吸收中子，从而提高许多燃料的反应效率。', '衝突で高速中性子のエネルギーを下げ、必ずしも吸収せず反応効率を高めます.', '충돌로 고속 중자의 에너지를 낮추고 반드시 흡수하지 않아 많은 연료의 반응 효율을 높입니다.', 'Les collisions réduisent l’énergie des neutrons rapides sans nécessairement les absorber, améliorant l’efficacité de nombreux combustibles.'], [.5,.5],[.4,.4,.2,.2],'moderator'),
      subjectComponent('density', ['Mật độ nơtron', 'Neutron density', '中子密度', '中性子密度', '중자 밀도', 'Densité de neutrons'], ['Số nơtron trên một thể tích. Mật độ phụ thuộc cân bằng giữa phát sinh, hấp thụ và rò khỏi vùng quan sát.', 'Neutrons per unit volume. Density reflects the balance between production, absorption, and leakage.', '单位体积内的中子数。密度取决于产生、吸收和泄漏之间的平衡。', '単位体積あたりの中性子数で、生成・吸収・漏れの平衡を反映します.', '단위 부피당 중자 수이며 생성, 흡수, 누출의 균형을 반영합니다.', 'Nombre de neutrons par unité de volume, déterminé par l’équilibre entre production, absorption et fuite.'], [.76,.5],[.66,.4,.2,.2],'density')
    ],
    'alpha-beta-magnetic': [
      subjectComponent('source', ['Nguồn phóng xạ', 'Radioactive source', '放射源', '放射線源', '방사선원', 'Source radioactive'], ['Phát ra các hạt alpha và beta. Loại phát xạ và năng lượng quyết định khả năng xuyên sâu cùng mức nguy hiểm.', 'Emits alpha and beta particles. Emission type and energy determine penetration and hazard.', '发射α和β粒子。发射类型和能量决定穿透能力和危险程度。', 'α線とβ線を放出します。種類とエネルギーが透過性と危険性を決めます.', '알파와 베타 입자를 방출합니다. 종류와 에너지가 투과성과 위험도를 결정합니다.', 'Émet des particules alpha et bêta ; leur type et leur énergie déterminent pénétration et danger.'], [.12,.5],[.04,.4,.16,.2],'source'),
      subjectComponent('particles', ['Tia alpha và beta', 'Alpha and beta paths', 'α 和 β 径迹', 'α・β の経路', '알파·베타 경로', 'Trajectoires alpha et bêta'], ['Alpha là hạt nhân helium, beta là electron hoặc positron. Từ trường làm lệch quỹ đạo theo dấu và động lượng.', 'Alpha is a helium nucleus; beta is an electron or positron. A magnetic field bends paths according to charge and momentum.', 'α是氦核，β是电子或正电子。磁场根据电荷和动量使径迹偏转。', 'αはヘリウム核、βは電子または陽電子です。磁場が電荷と運動量に応じて経路を曲げます.', '알파는 헬륨 핵, 베타는 전자 또는 양전자입니다. 자기장이 전하와 운동량에 따라 경로를 휘게 합니다.', 'L’alpha est un noyau d’hélium, la bêta un électron ou positron ; le champ courbe les trajectoires selon charge et quantité de mouvement.'], [.48,.46],[.36,.34,.28,.26],'particles'),
      subjectComponent('magnet', ['Từ trường', 'Magnetic field', '磁场', '磁場', '자기장', 'Champ magnétique'], ['Tác dụng lực Lorentz vào hạt mang điện. Hạt có độ lớn động lượng càng lớn thường càng ít bị lệch.', 'Exerts the Lorentz force on charged particles. Higher-momentum particles generally bend less.', '对带电粒子施加洛伦兹力。动量越大的粒子通常偏转越小。', '荷電粒子にローレンツ力を及ぼします。運動量が大きいほど一般に曲がりにくくなります.', '대전 입자에 로렌츠 힘을 작용합니다. 운동량이 클수록 일반적으로 덜 휩니다.', 'Exerce la force de Lorentz sur les particules chargées ; plus la quantité de mouvement est grande, moins la trajectoire se courbe.'], [.7,.5],[.6,.4,.2,.2],'magnet')
    ],
    'gamma-shield': [
      subjectComponent('source', ['Nguồn gamma', 'Gamma source', 'γ 射线源', 'γ 線源', '감마선원', 'Source gamma'], ['Phát ra photon năng lượng cao. Gamma không mang điện nên không bị lệch bởi từ trường như hạt alpha hay beta.', 'Emits high-energy photons. Gamma is uncharged, so magnetic fields do not bend it like alpha or beta particles.', '发射高能光子。γ不带电，因此不会像α或β粒子那样被磁场偏转。', '高エネルギー光子を放出します。γは無電荷なので磁場ではαやβのように曲がりません.', '고에너지 광자를 방출합니다. 감마선은 무전하라 자기장에서 알파나 베타처럼 휘지 않습니다.', 'Émet des photons de haute énergie ; non chargés, les rayons gamma ne sont pas déviés comme les particules alpha ou bêta.'], [.13,.5],[.05,.4,.16,.2],'source'),
      subjectComponent('shield', ['Lớp chắn chì', 'Lead shield', '铅屏蔽层', '鉛遮蔽', '납 차폐', 'Écran de plomb'], ['Giảm cường độ gamma qua hấp thụ và tán xạ. Hiệu quả phụ thuộc vật liệu, độ dày và năng lượng photon.', 'Reduces gamma intensity through absorption and scattering. Effectiveness depends on material, thickness, and photon energy.', '通过吸收和散射降低γ强度。效果取决于材料、厚度和光子能量。', '吸収と散乱でγ線を弱めます。効果は材料、厚さ、光子エネルギーに依存します.', '흡수와 산란으로 감마선을 약화합니다. 효과는 재료, 두께, 광자 에너지에 달려 있습니다.', 'Réduit l’intensité gamma par absorption et diffusion ; l’efficacité dépend du matériau, de l’épaisseur et de l’énergie.'], [.45,.5],[.36,.38,.18,.24],'shield'),
      subjectComponent('detector', ['Đầu dò', 'Detector', '探测器', '検出器', '검출기', 'Détecteur'], ['Ghi nhận gamma sau khi qua lớp chắn. Tín hiệu giảm cho thấy lượng bức xạ tới đầu dò thấp hơn.', 'Detects gamma after the shield. A weaker signal indicates less radiation reaching the detector.', '记录通过屏蔽层后的γ信号。信号减弱说明到达探测器的辐射更少。', '遮蔽後のγ線を検出します。信号が弱いほど到達する放射線が少ないことを示します.', '차폐 후의 감마선을 검출합니다. 신호가 약할수록 검출기에 도달하는 방사선이 적습니다.', 'Détecte les gamma après l’écran ; un signal plus faible indique moins de rayonnement reçu.'], [.875,.5],[.79,.4,.16,.2],'detector')
    ],
    'half-life': [
      subjectComponent('parent', ['Hạt nhân mẹ', 'Parent nuclei', '母核', '親核種', '모핵', 'Noyaux parents'], ['Các hạt nhân chưa phân rã tạo thành quần thể ban đầu. Xác suất phân rã của mỗi hạt nhân không phụ thuộc tuổi của nó.', 'Undecayed nuclei form the initial population. Each nucleus has an age-independent decay probability.', '尚未衰变的原子核构成初始群体。每个原子核的衰变概率与自身年龄无关。', '未崩壊の核が初期集団をつくります。各核の崩壊確率はその年齢に依存しません.', '아직 붕괴하지 않은 핵이 초기 집단을 이룹니다. 각 핵의 붕괴 확률은 나이와 무관합니다.', 'Les noyaux non désintégrés forment la population initiale ; la probabilité de désintégration ne dépend pas de leur âge.'], [.42,.5],[.3,.38,.24,.24],'parent'),
      subjectComponent('decay', ['Sự kiện phân rã', 'Decay event', '衰变事件', '崩壊現象', '붕괴 사건', 'Événement de désintégration'], ['Một hạt nhân mẹ chuyển thành hạt nhân con và có thể phát bức xạ. Quá trình ngẫu nhiên được mô tả bằng xác suất.', 'A parent becomes a daughter nucleus and may emit radiation. The random process is described probabilistically.', '母核转变为子核并可能释放辐射。随机过程用概率描述。', '親核が娘核に変わり、放射線を出す場合があります。ランダムな過程は確率で表します.', '모핵이 딸핵으로 변하고 방사선을 낼 수 있습니다. 무작위 과정은 확률로 설명합니다.', 'Un noyau parent devient un noyau fils et peut émettre un rayonnement ; le processus aléatoire est probabiliste.'], [.61,.36],[.52,.26,.18,.2],'decay'),
      subjectComponent('daughter', ['Hạt nhân con', 'Daughter nuclei', '子核', '娘核種', '딸핵', 'Noyaux fils'], ['Sản phẩm ổn định hơn hoặc tiếp tục phân rã. Sau mỗi chu kỳ bán rã, một nửa quần thể mẹ còn lại đã biến đổi.', 'Products that are more stable or may decay again. After each half-life, half of the remaining parent population has transformed.', '产物更稳定或可能继续衰变。每经过一个半衰期，剩余母核的一半发生转变。', 'より安定な産物、またはさらに崩壊する核です。各半減期ごとに残りの親核の半分が変化します.', '더 안정한 생성물이거나 다시 붕괴할 수 있는 핵입니다. 각 반감기마다 남은 모핵의 절반이 변합니다.', 'Des produits plus stables ou susceptibles de décroître à nouveau ; après chaque demi-vie, la moitié des parents restants s’est transformée.'], [.38,.66],[.28,.58,.2,.2],'daughter')
    ],
    'isotope-dating': [
      subjectComponent('sample', ['Mẫu vật', 'Sample', '样品', '試料', '시료', 'Échantillon'], ['Vật liệu chứa đồng vị phân rã và sản phẩm con được niêm phong từ khi hình thành.', 'Material containing a decaying isotope and daughter products sealed since formation.', '含有自形成以来被封闭的衰变同位素及子体产物的材料。', '形成以降閉じ込められた崩壊同位体と娘核生成物を含む材料です.', '형성 이후 갇혀 있는 붕괴 동위원소와 딸핵 생성물을 포함하는 물질입니다.', 'Matériau contenant un isotope radioactif et ses produits fils, enfermé depuis sa formation.'], [.5,.5],[.38,.38,.24,.24],'sample',.7),
      subjectComponent('parent', ['Đồng vị mẹ', 'Parent isotope', '母同位素', '親同位体', '모 동위원소', 'Isotope parent'], ['Lượng đồng vị mẹ giảm theo thời gian với tốc độ đặc trưng của chu kỳ bán rã.', 'The parent isotope decreases over time at the characteristic rate of its half-life.', '母同位素含量按半衰期特征速率随时间减少。', '親同位体の量は半減期に固有の速さで時間とともに減ります.', '모 동위원소의 양은 반감기의 고유한 속도로 시간에 따라 감소합니다.', 'L’isotope parent diminue avec le temps à la vitesse caractéristique de sa demi-vie.'], [.35,.4],[.25,.3,.2,.2],'parent',.68),
      subjectComponent('daughter', ['Đồng vị con', 'Daughter isotope', '子同位素', '娘同位体', '딸 동위원소', 'Isotope fils'], ['Sản phẩm con tích lũy khi mẫu già đi. Tỉ lệ mẹ/con cho phép suy ra thời gian kể từ khi hệ bị đóng.', 'Daughter products accumulate as the sample ages. The parent-to-daughter ratio estimates time since the system closed.', '子体随样品老化而积累。母体与子体之比用于估算体系封闭以来的时间。', '試料が古くなるほど娘核生成物が蓄積します。親／娘比から閉鎖後の経過時間を推定します.', '시료가 오래될수록 딸핵이 축적됩니다. 모핵과 딸핵의 비율로 폐쇄 후 경과 시간을 추정합니다.', 'Les produits fils s’accumulent avec l’âge ; le rapport parent/fils estime le temps écoulé depuis la fermeture du système.'], [.65,.62],[.55,.54,.2,.2],'daughter',.68)
    ],
    'binding-energy': [
      subjectComponent('nucleus', ['Hạt nhân', 'Nucleus', '原子核', '原子核', '원자핵', 'Noyau'], ['Cấu trúc gồm proton và nơtron liên kết bằng lực hạt nhân mạnh. Số hạt và tỉ lệ nơtron/proton ảnh hưởng độ bền.', 'Protons and neutrons bound by the strong nuclear force. Particle counts and the neutron-to-proton ratio affect stability.', '质子和中子通过强核力结合。粒子数及中子质子比影响稳定性。', '陽子と中性子が強い核力で結び付いた構造です。粒子数と中性子／陽子比が安定性に影響します.', '양성자와 중자가 강한 핵력으로 결합한 구조입니다. 입자 수와 중성자 대 양성자 비가 안정성에 영향을 줍니다.', 'Protons et neutrons liés par l’interaction forte ; les nombres de particules et le rapport neutron/proton influencent la stabilité.'], [.46,.5],[.34,.38,.24,.24],'nucleus',.68),
      subjectComponent('defect', ['Độ hụt khối', 'Mass defect', '质量亏损', '質量欠損', '질량 결손', 'Défaut de masse'], ['Hiệu giữa khối lượng các hạt rời và khối lượng hạt nhân. Phần khối lượng này tương ứng năng lượng liên kết đã giải phóng.', 'The difference between separate-particle mass and nuclear mass. It corresponds to the binding energy released.', '自由粒子质量与原子核质量之差，对应释放的结合能。', 'ばらばらの粒子の質量と核の質量の差で、放出された結合エネルギーに対応します.', '분리된 입자의 질량과 원자핵 질량의 차이이며 방출된 결합 에너지에 해당합니다.', 'Différence entre la masse des particules séparées et celle du noyau ; elle correspond à l’énergie de liaison libérée.'], [.33,.36],[.23,.26,.2,.2],'defect',.68),
      subjectComponent('energy', ['Năng lượng liên kết', 'Binding energy', '结合能', '結合エネルギー', '결합 에너지', 'Énergie de liaison'], ['Năng lượng cần cung cấp để tách hạt nhân thành các nucleon rời. Biểu thị mức độ gắn kết của hạt nhân.', 'Energy required to separate a nucleus into free nucleons. It measures how tightly the nucleus is bound.', '将原子核分离成自由核子所需的能量，表示原子核结合的紧密程度。', '核を自由な核子に分離するために必要なエネルギーで、結び付きの強さを表します.', '원자핵을 자유 핵자로 분리하는 데 필요한 에너지이며 결합 강도를 나타냅니다.', 'Énergie nécessaire pour séparer le noyau en nucléons libres ; elle mesure la force de liaison.'], [.69,.64],[.59,.56,.2,.2],'energy',.68)
    ],
    'u235-fission': [
      subjectComponent('neutron', ['Nơtron đến', 'Incoming neutron', '入射中子', '入射中性子', '입사 중자', 'Neutron incident'], ['Nơtron có thể bị hạt nhân U-235 hấp thụ, tạo trạng thái kích thích dễ phân hạch. Đây là mô hình khái niệm giáo dục.', 'A neutron can be absorbed by U-235, creating an excited state prone to fission. This is an educational conceptual model.', '中子可被U-235吸收，形成易裂变的激发态。这是教育概念模型。', '中性子がU-235に吸収され、分裂しやすい励起状態をつくります。これは教育的な概念モデルです.', '중자가 U-235에 흡수되어 분열하기 쉬운 들뜬 상태를 만듭니다. 교육용 개념 모델입니다.', 'Un neutron peut être absorbé par l’U-235 et créer un état excité propice à la fission ; il s’agit d’un modèle éducatif.'], [.28,.52],[.18,.42,.2,.2],'ring'),
      subjectComponent('nucleus', ['Hạt nhân kích thích', 'Excited nucleus', '激发态原子核', '励起原子核', '들뜬 원자핵', 'Noyau excité'], ['Hạt nhân hấp thụ nơtron biến dạng và phân bổ năng lượng kích thích trước khi tách thành các mảnh.', 'The neutron-absorbing nucleus deforms and redistributes excitation energy before splitting into fragments.', '吸收中子的原子核发生形变并重新分配激发能，然后分裂成碎片。', '中性子を吸収した核が変形し、励起エネルギーを再分配してから破片に分かれます.', '중자를 흡수한 핵이 변형하고 들뜬 에너지를 재분배한 뒤 조각으로 나뉩니다.', 'Le noyau qui absorbe le neutron se déforme et redistribue l’énergie d’excitation avant de se fragmenter.'], [.5,.5],[.38,.38,.24,.24],'plasma'),
      subjectComponent('fragments', ['Mảnh phân hạch', 'Fission fragments', '裂变碎片', '核分裂片', '핵분열 조각', 'Fragments de fission'], ['Các hạt nhân con và nơtron bay ra với động lượng tổng phù hợp định luật bảo toàn. Năng lượng chủ yếu xuất hiện dưới dạng động năng.', 'Daughter nuclei and neutrons fly out with conserved total momentum. Energy appears mainly as kinetic energy.', '子核和中子飞出并遵守总动量守恒，能量主要以动能出现。', '娘核と中性子が飛び出し、全運動量は保存されます。エネルギーは主として運動エネルギーになります.', '딸핵과 중자가 튀어 나오며 총 운동량은 보존됩니다. 에너지는 주로 운동에너지로 나타납니다.', 'Les noyaux fils et neutrons s’échappent avec conservation de la quantité de mouvement ; l’énergie est surtout cinétique.'], [.5,.24],[.4,.14,.2,.2],'jets'),
      subjectComponent('energy', ['Năng lượng giải phóng', 'Released energy', '释放的能量', '放出エネルギー', '방출 에너지', 'Énergie libérée'], ['Chênh lệch năng lượng liên kết chuyển thành nhiệt, bức xạ và động năng sản phẩm. Mô hình không mô tả thiết bị thực tế.', 'The binding-energy difference becomes heat, radiation, and product kinetic energy. The model does not depict practical devices.', '结合能差转化为热、辐射和产物动能。模型不描述实际装置。', '結合エネルギーの差が熱、放射線、生成物の運動エネルギーに変わります。実装置は描いていません.', '결합 에너지 차가 열, 방사선, 생성물 운동에너지로 바뀝니다. 실제 장치는 표현하지 않습니다.', 'La différence d’énergie de liaison devient chaleur, rayonnement et énergie cinétique ; aucun dispositif réel n’est représenté.'], [.72,.62],[.62,.52,.2,.2],'energy')
    ],
    'dt-fusion-lawson': [
      subjectComponent('nuclei', ['Hai hạt nhân nhẹ', 'Two light nuclei', '两个轻原子核', '二つの軽い原子核', '두 가벼운 원자핵', 'Deux noyaux légers'], ['Hai hạt nhân phải đến đủ gần để lực hạt nhân mạnh có thể kết hợp. Nhiệt độ cao giúp vượt qua lực đẩy điện từ.', 'Two nuclei must approach closely enough for the strong force to fuse them. High temperature helps overcome electrostatic repulsion.', '两个原子核必须足够接近才能发生强核力聚变。高温有助于克服静电排斥。', '二つの核が強い核力で融合できるほど近づく必要があります。高温が電気的反発の克服を助けます.', '두 핵이 강한 핵력으로 융합할 만큼 가까워져야 합니다. 높은 온도가 전기적 반발을 극복하도록 돕습니다.', 'Deux noyaux doivent s’approcher assez pour fusionner ; une température élevée aide à vaincre la répulsion électrostatique.'], [.5,.5],[.38,.38,.24,.24],'plasma'),
      subjectComponent('collision', ['Va chạm nhiệt hạch', 'Fusion collision', '聚变碰撞', '融合衝突', '핵융합 충돌', 'Collision de fusion'], ['Xác suất va chạm hiệu quả phụ thuộc mật độ và thời gian giữ plasma. Tiêu chí Lawson tổng hợp các điều kiện này.', 'Effective collision probability depends on plasma density and confinement time. The Lawson criterion combines these conditions.', '有效碰撞概率取决于等离子体密度和约束时间。劳森判据综合这些条件。', '有効な衝突確率はプラズマ密度と閉じ込め時間に依存し、ローソン条件がそれらを組み合わせます.', '효과적인 충돌 확률은 플라즈마 밀도와 가둠 시간에 달려 있으며 로슨 조건이 이를 종합합니다.', 'La probabilité de collision efficace dépend de la densité et du temps de confinement ; le critère de Lawson les combine.'], [.28,.52],[.18,.42,.2,.2],'ring'),
      subjectComponent('products', ['Sản phẩm nhiệt hạch', 'Fusion products', '聚变产物', '融合生成物', '핵융합 생성물', 'Produits de fusion'], ['Các sản phẩm mang đi phần lớn năng lượng giải phóng. Trong plasma, chúng truyền năng lượng nhiệt trở lại hệ.', 'Products carry away much of the released energy. In plasma, they return energy as heat to the system.', '产物带走大部分释放能量。在等离子体中，它们以热的形式将能量返回系统。', '生成物が放出エネルギーの多くを運びます。プラズマ中では熱として系へ戻ります.', '생성물이 방출 에너지의 대부분을 운반합니다. 플라즈마에서는 열로 계에 되돌립니다.', 'Les produits emportent une grande partie de l’énergie libérée ; dans le plasma, ils la restituent sous forme de chaleur.'], [.5,.24],[.4,.14,.2,.2],'jets'),
      subjectComponent('energy', ['Năng lượng giải phóng', 'Released energy', '释放的能量', '放出エネルギー', '방출 에너지', 'Énergie libérée'], ['Năng lượng tỏa ra do sản phẩm có khối lượng nghỉ nhỏ hơn tổng hai hạt nhân đầu vào. Đây là năng lượng liên kết chuyển hóa.', 'Energy arises because product rest mass is lower than the combined input rest mass. It is converted binding energy.', '产物静质量小于两个输入核的总静质量，质量差对应释放的能量。', '生成物の静止質量が入力核の合計より小さいため、結合エネルギーが放出されます.', '생성물 정지 질량이 입력 핵의 합계보다 작아 결합 에너지가 방출됩니다.', 'L’énergie provient de la masse au repos totale plus faible des produits ; c’est de l’énergie de liaison convertie.'], [.72,.62],[.62,.52,.2,.2],'energy')
    ],
    'core-overheat': [
      subjectComponent('core', ['Lõi phát nhiệt', 'Heat-producing core', '产热堆芯', '発熱炉心', '발열 노심', 'Cœur générateur de chaleur'], ['Phân hạch tạo nhiệt liên tục. Nếu sinh nhiệt vượt khả năng tản nhiệt, nhiệt độ lõi sẽ tăng.', 'Fission generates heat continuously. Core temperature rises when heat production exceeds heat removal.', '裂变持续产热。当产热超过散热能力时，堆芯温度上升。', '核分裂が熱を継続的に発生させます。発熱が放熱を上回ると炉心温度が上がります.', '핵분열이 열을 지속적으로 생성합니다. 발열이 방열을 넘으면 노심 온도가 상승합니다.', 'La fission produit continuellement de la chaleur ; la température monte si la production dépasse l’évacuation.'], [.48,.5],[.36,.38,.24,.24],'core',.68),
      subjectComponent('coolant', ['Dòng làm mát', 'Coolant flow', '冷却流', '冷却流', '냉각 유량', 'Écoulement caloporteur'], ['Lưu lượng chất làm mát quyết định nhiệt độ nguyên liệu và hiệu quả truyền nhiệt ra ngoài lõi.', 'Coolant flow determines coolant temperature rise and how effectively heat leaves the core.', '冷却剂流量决定其温升以及热量离开堆芯的效率。', '冷却材の流量が温度上昇と炉心からの放熱効率を決めます.', '냉각재 유량이 온도 상승과 노심에서의 방열 효율을 결정합니다.', 'Le débit caloporteur détermine l’échauffement du fluide et l’efficacité de l’évacuation thermique.'], [.25,.56],[.14,.44,.2,.24],'coolant',.68),
      subjectComponent('heat', ['Nhiệt tỏa ra', 'Rejected heat', '排出的热量', '排出熱', '방출 열', 'Chaleur évacuée'], ['Nhiệt phải được vận chuyển đến hệ trao đổi và môi trường. Cân bằng nhiệt là điều kiện vận hành an toàn.', 'Heat must reach a heat exchanger and the environment. Thermal balance is essential for safe operation.', '热量必须传至换热器和环境。热平衡是安全运行的条件。', '熱を熱交換器と環境へ運ぶ必要があり、熱収支が安全運転の条件です.', '열을 열교환기와 환경으로 운반해야 하며 열균형이 안전 운전의 조건입니다.', 'La chaleur doit gagner l’échangeur et l’environnement ; l’équilibre thermique est indispensable à la sécurité.'], [.74,.56],[.64,.44,.2,.24],'heat',.68)
    ],
    'passive-safety': [
      subjectComponent('core', ['Nhiệt dư', 'Decay heat', '余热', '崩壊熱', '잔열', 'Chaleur de décroissance'], ['Nhiệt tiếp tục sinh sau khi phản ứng dừng do các sản phẩm phân rã. Hệ thống an toàn phải xử lý nguồn nhiệt này.', 'Heat continues after reaction shutdown because of radioactive decay products. Safety systems must manage this source.', '反应停止后，放射性衰变产物仍持续产生余热。安全系统必须处理这一热源。', '反応停止後も放射性崩壊生成物が熱を発生します。安全系はこの熱源を処理する必要があります.', '반응이 멈춘 뒤에도 방사성 붕괴 생성물이 열을 만듭니다. 안전계가 이 열원을 관리해야 합니다.', 'La chaleur persiste après l’arrêt à cause des produits de décroissance ; les systèmes de sécurité doivent la gérer.'], [.46,.5],[.34,.38,.24,.24],'core',.68),
      subjectComponent('cooling', ['Làm mát thụ động', 'Passive cooling', '非能动冷却', '自然冷却', '피동 냉각', 'Refroidissement passif'], ['Dòng chảy tự nhiên, trọng lực và dẫn nhiệt vận chuyển nhiệt mà không phụ thuộc bơm điện trong điều kiện thiết kế.', 'Natural circulation, gravity, and conduction move heat without powered pumps under design conditions.', '自然循环、重力和导热在设计条件下无需电动泵即可传递热量。', '設計条件では自然循環、重力、伝導によってポンプ電源なしで熱を運びます.', '설계 조건에서 자연순환, 중력, 전도로 전기 펌프 없이 열을 운반합니다.', 'La circulation naturelle, la gravité et la conduction évacuent la chaleur sans pompe électrique dans les conditions de conception.'], [.28,.63],[.18,.55,.2,.2],'cooling',.68),
      subjectComponent('containment', ['Hệ chứa', 'Containment', '安全壳', '格納容器', '격납용기', 'Enceinte de confinement'], ['Rào chắn kỹ thuật giới hạn phát tán vật liệu phóng xạ. Tính toàn vẹn phụ thuộc vật liệu, niêm phong và điều kiện tải.', 'Engineered barriers limit radioactive material release. Integrity depends on materials, seals, and loading conditions.', '工程屏障限制放射性物质释放。完整性取决于材料、密封和载荷条件。', '放射性物質の放出を制限する工学バリアです。健全性は材料、シール、荷重条件に依存します.', '방사성 물질 방출을 제한하는 공학 장벽입니다. 건전성은 재료, 밀봉, 하중 조건에 달려 있습니다.', 'Les barrières techniques limitent les rejets radioactifs ; leur intégrité dépend des matériaux, joints et conditions de charge.'], [.74,.6],[.64,.52,.2,.24],'containment',.68)
    ],
    'tokamak-cross-section': [
      subjectComponent('cryostat', ['Buồng lạnh / Cryostat', 'Cryostat vessel', '低温恒温器', 'クライオスタット', '크라이오스탯', 'Vase cryostatique'], ['Vỏ thép cao bao quanh toàn bộ máy và duy trì môi trường nhiệt độ siêu thấp cho các cuộn từ. Mặt trần mở cho phép quan sát cấu trúc bên trong.', 'The tall steel vessel surrounds the machine and maintains a cryogenic environment for the magnets. Its open top exposes the internal structure.', '高大钢制容器包围整机，为磁体维持低温环境。开放的顶部便于观察内部结构。', '高い鋼製容器が装置を囲み、磁体の低温環境を保ちます。開いた天蓋で内部を観察できます.', '높은 강철 용기가 장치를 둘러싸고 자석의 저온 환경을 유지합니다. 열린 상부로 내부를 볼 수 있습니다.', 'La haute enceinte en acier entoure la machine et maintient le froid des aimants ; son sommet ouvert révèle la structure interne.'], tokamakComponentAnchor(.22,.35,-.22,-.1),[.1,.2,.24,.3],'cryostat',.66),
      subjectComponent('vacuum', ['Buồng chân không', 'Vacuum vessel', '真空室', '真空容器', '진공 용기', 'Chambre à vide'], ['Buồng chân không hình xuyến tạo môi trường áp suất rất thấp cho plasma, đồng thời là rào chắn đầu tiên chịu tải plasma.', 'The toroidal vacuum chamber provides the ultra-low-pressure environment for plasma and acts as the first plasma-facing barrier.', '环形真空室为等离子体提供超低压环境，并作为第一道面向等离子体的屏障。', '環状真空容器がプラズマの超低圧環境をつくり、プラズマ対面の第一バリアとなります.', '토로이달 진공 용기가 플라즈마의 초저압 환경을 만들고 플라즈마 접촉의 첫 번째 장벽 역할을 합니다.', 'La chambre toroïdale fournit l’ultravide au plasma et constitue la première barrière face au plasma.'], tokamakComponentAnchor(.35,.55,.06,0),[.25,.45,.2,.2],'vacuumVessel',.7),
      subjectComponent('coils', ['Cuộn từ xoắn D', 'D-shaped TF coils', 'D 形环向场线圈', 'D 形トロイダルコイル', 'D형 토로이달 코일', 'Bobines toroïdales en D'], ['Các cuộn xoắn D xếp quanh buồng plasma tạo thành phần từ trường xoắn chính, giúp ổn định vị trí plasma.', 'D-shaped coils surround the plasma chamber to create the main toroidal field and help position the plasma.', 'D形线圈围绕等离子体室，产生主要环向磁场并帮助定位等离子体。', 'D形コイルがプラズマ室を囲み、主な環状磁場をつくってプラズマの位置を安定化します.', 'D형 코일이 플라즈마실을 둘러싸 주요 토로이달 자기장을 만들고 플라즈마 위치를 안정화합니다.', 'Les bobines en D entourent la chambre et créent le champ toroïdal principal tout en positionnant le plasma.'], tokamakComponentAnchor(.72,.52,.22,0),[.62,.42,.2,.22],'tfCoils',.68),
      subjectComponent('solenoid', ['Solenoid trung tâm', 'Central solenoid', '中心螺线管', '中央ソレノイド', '중앙 솔레노이드', 'Solénoïde central'], ['Cuộn dài theo trục dọc tạo từ trường biến thiên để cảm ứng dòng điện trong plasma và kiểm soát hình dạng vị trí plasma.', 'The tall axial coil creates a changing magnetic field that induces plasma current and helps control plasma position and shape.', '沿竖直轴的长线圈产生变化磁场，在等离子体中感应电流并帮助控制其位置和形状。', '縦軸に沿った長いコイルが変化磁場をつくり、プラズマ電流を誘導して位置と形状を制御します.', '수직 축의 긴 코일이 변화하는 자기장을 만들어 플라즈마 전류를 유도하고 위치와 형태를 제어합니다.', 'La longue bobine axiale crée un champ variable qui induit le courant du plasma et aide à contrôler position et forme.'], tokamakComponentAnchor(.5,.3,-.08,-.16),[.42,.18,.16,.24],'centralSolenoid',.7),
      subjectComponent('plasma', ['Plasma xoắn', 'Confined plasma', '受约束等离子体', '閉じ込めプラズマ', '가둔 플라즈마', 'Plasma confiné'], ['Khí ion hóa nóng được giữ cách xa thành buồng bởi từ trường. Dòng plasma, áp suất và độ ổn định là các đại lượng then chốt.', 'Hot ionized gas is kept away from chamber walls by magnetic fields. Plasma current, pressure, and stability are key quantities.', '高温电离气体被磁场约束远离腔室壁。等离子体电流、压强和稳定性是关键量。', '高温の電離ガスが磁場で容器壁から離して保たれます。電流、圧力、安定性が重要です.', '고온 이온화 기체가 자기장으로 벽에서 떨어져 있게 유지됩니다. 전류, 압력, 안정성이 핵심량입니다.', 'Le gaz ionisé chaud reste éloigné des parois grâce au champ magnétique ; courant, pression et stabilité sont essentiels.'], tokamakComponentAnchor(.5,.56,-.16,.07),[.4,.48,.2,.16],'plasma',.74),
      subjectComponent('blanket', ['Lớp chắn / Blanket', 'Breeding blanket', '产氚包层', '増殖ブランケット', '증식 블랭킷', 'Couverture tritigène'], ['Các module bao quanh vùng plasma thu nhiệt, che chắn cấu trúc và trong thiết kế nhiệt hạch hỗ trợ tái tạo nhiên liệu triti.', 'Modules around the plasma recover heat, shield structures, and in fusion designs support tritium breeding.', '围绕等离子体的模块回收热量、屏蔽结构，并在聚变设计中支持氚增殖。', 'プラズマ周囲のモジュールが熱を回収し、構造を遮蔽し、核融合設計ではトリチウム増殖を支えます.', '플라즈마 주변 모듈이 열을 회수하고 구조를 차폐하며 핵융합 설계에서 삼중수소 증식을 돕습니다.', 'Les modules entourant le plasma récupèrent la chaleur, protègent les structures et peuvent soutenir la production de tritium.'], tokamakComponentAnchor(.28,.53,-.15,0),[.18,.45,.2,.18],'blanket',.7),
      subjectComponent('divertor', ['Divertor thải nhiệt', 'Divertor', '偏滤器', 'ダイバーター', '디버터', 'Diverteur'], ['Khu vực phía dưới plasma tiếp nhận dòng nhiệt và hạt, đưa chúng ra khỏi vùng lõi để bảo vệ các bề mặt khác.', 'The lower region receives heat and particles, exhausting them from the core region to protect other surfaces.', '下方区域接收热量和粒子，将其排出核心区以保护其他表面。', '下部領域が熱と粒子を受け取り、コアから排出して他の表面を守ります.', '하부 영역이 열과 입자를 받아 핵심부 밖으로 배출해 다른 표면을 보호합니다.', 'La région inférieure reçoit chaleur et particules et les évacue hors du cœur afin de protéger les autres surfaces.'], tokamakComponentAnchor(.5,.7,0,.12),[.4,.64,.2,.14],'divertor',.72),
      subjectComponent('cooling', ['Hệ thống làm mát', 'Cooling system', '冷却系统', '冷却系', '냉각 계통', 'Système de refroidissement'], ['Các đường ống và van phân phối chất làm mát đến blanket, divertor và thiết bị. Nhiệt độ và lưu lượng được kiểm soát chặt.', 'Pipes and valves distribute coolant to the blanket, divertor, and equipment. Temperature and flow are tightly controlled.', '管道和阀门向包层、偏滤器及设备分配冷却剂，温度和流量受到严格控制。', '配管と弁がブランケット、ダイバーター、機器へ冷却材を送ります。温度と流量を厳密に制御します.', '배관과 밸브가 블랭킷, 디버터, 장비로 냉각재를 공급하며 온도와 유량을 엄격히 제어합니다.', 'Tuyaux et vannes distribuent le caloporteur vers couverture, diverteur et équipements ; température et débit sont strictement contrôlés.'], tokamakComponentAnchor(.78,.25,.22,-.07),[.68,.16,.2,.18],'cooling',.68)
    ],
    'neutron-moderation': [
      subjectComponent('fast', ['Nơtron nhanh', 'Fast neutron', '快中子', '高速中性子', '고속 중자', 'Neutron rapide'], ['Nơtron mang động năng cao sau khi được giải phóng. Nó cần giảm tốc để tăng xác suất tương tác trong nhiều vật liệu.', 'A neutron with high kinetic energy after release. Slowing it increases interaction probability in many materials.', '释放后具有高动能的中子。减速可提高其在许多材料中的相互作用概率。', '放出後に高い運動エネルギーを持つ中性子です。減速すると多くの物質で相互作用しやすくなります.', '방출 후 높은 운동에너지를 가진 중자입니다. 감속하면 많은 물질에서 상호작용 확률이 높아집니다.', 'Neutron doté d’une haute énergie cinétique ; le ralentir augmente sa probabilité d’interaction dans de nombreux matériaux.'], [.18,.5],[.08,.4,.2,.2],'fast',.68),
      subjectComponent('moderator', ['Vật liệu làm chậm', 'Moderating material', '慢化材料', '減速材料', '감속 물질', 'Matériau modérateur'], ['Va chạm với hạt nhân nhẹ truyền một phần động năng cho nơtron. Vật liệu hiệu quả vừa làm chậm vừa hấp thụ ít.', 'Collisions with light nuclei transfer energy from the neutron. Efficient materials slow neutrons while absorbing few.', '与轻原子核碰撞可传递中子部分动能。高效材料既能慢化又吸收较少中子。', '軽い核との衝突で中性子のエネルギーを移します。効率的な材料は吸収が少なく、よく減速します.', '가벼운 핵과의 충돌로 중자 에너지를 옮깁니다. 효율적인 물질은 흡수는 적게 하면서 잘 감속합니다.', 'Les collisions avec des noyaux légers transfèrent l’énergie ; un bon modérateur ralentit beaucoup en absorbant peu.'], [.5,.5],[.4,.4,.2,.2],'moderator',.68),
      subjectComponent('thermal', ['Nơtron nhiệt', 'Thermal neutron', '热中子', '熱中性子', '열 중자', 'Neutron thermique'], ['Nơtron đã đạt cân bằng động năng với môi trường. Ở nhiều hệ, xác suất hấp thụ hoặc gây phân hạch cao hơn nơtron nhanh.', 'A neutron in kinetic equilibrium with its surroundings. In many systems it has a higher absorption or fission probability than a fast neutron.', '与周围环境达到动能平衡的中子。在许多体系中，其吸收或裂变概率高于快中子。', '周囲と運動エネルギーの平衡に達した中性子です。多くの系で高速中性子より吸収・分裂確率が高くなります.', '주변과 운동에너지 균형을 이룬 중자입니다. 많은 계에서 고속 중자보다 흡수나 분열 확률이 높습니다.', 'Neutron en équilibre cinétique avec le milieu ; dans de nombreux systèmes, il est plus susceptible d’absorption ou de fission.'], [.8,.5],[.7,.4,.2,.2],'thermal',.68)
    ],
    'proton-proton': [
      subjectComponent('hydrogen', ['Hạt nhân hydro', 'Hydrogen nuclei', '氢核', '水素核', '수소핵', 'Noyaux d’hydrogène'], ['Proton là nhiên liệu chính của chuỗi proton-proton. Va chạm trong lõi sao diễn ra ở nhiệt độ và mật độ rất cao.', 'Protons are the main fuel of the proton-proton chain. Collisions occur in stellar cores at very high temperature and density.', '质子是质子-质子链的主要燃料。恒星核心中的碰撞发生在极高温度和密度下。', '陽子が陽子-陽子連鎖の主な燃料です。恒星核では高温・高密度で衝突します.', '양성자가 양성자-양성자 반응의 주요 연료입니다. 항성 핵에서 매우 높은 온도와 밀도로 충돌합니다.', 'Les protons sont le combustible principal de la chaîne p-p ; les collisions ont lieu dans les cœurs stellaires très chauds et denses.'], [.36,.5],[.26,.4,.2,.2],'hydrogen',.68),
      subjectComponent('core', ['Lõi sao', 'Stellar core', '恒星核心', '恒星コア', '항성 핵심', 'Cœur stellaire'], ['Vùng nóng và dày nơi nhiệt hạch cung cấp năng lượng, cân bằng lực hút trọng trường kéo hợp chất lõi.', 'The hot, dense region where fusion supplies energy against gravity compressing the core.', '高温高密度区域，热核聚变提供能量以抵抗重力压缩核心。', '高温高密度の領域で、核融合が重力による収縮に抗するエネルギーを供給します.', '고온 고밀도 영역으로 핵융합이 중력 수축에 맞서 에너지를 공급합니다.', 'Région chaude et dense où la fusion fournit l’énergie qui contrecarre la compression gravitationnelle.'], [.5,.48],[.4,.38,.2,.2],'core',.74),
      subjectComponent('helium', ['Helium và năng lượng', 'Helium and energy', '氦与能量', 'ヘリウムとエネルギー', '헬륨과 에너지', 'Hélium et énergie'], ['Tổng hợp chuỗi tạo thành helium-4 và giải phóng năng lượng. Photon và neutrino mang năng lượng ra khỏi lõi.', 'The full chain produces helium-4 and releases energy. Photons and neutrinos carry energy away from the core.', '整条链生成氦-4并释放能量。光子和中微子将能量带离核心。', '連鎖全体でヘリウム4が生成され、エネルギーが放出されます。光子とニュートリノが核から運び出します.', '전체 반응이 헬륨-4를 만들고 에너지를 방출합니다. 광자와 중성미자가 핵심부에서 에너지를 운반합니다.', 'La chaîne complète produit de l’hélium-4 et libère de l’énergie ; photons et neutrinos l’emportent hors du cœur.'], [.7,.62],[.6,.54,.2,.2],'helium',.72)
    ],
    'cno-cycle': [
      subjectComponent('catalyst', ['Cacbon xúc tác', 'Carbon catalyst', '碳催化剂', '炭素触媒', '탄소 촉매', 'Carbone catalyseur'], ['Cacbon, nitơ và oxy đóng vai trò trung gian và được tái tạo sau chu trình. Chúng không phải nhiên liệu tiêu hao.', 'Carbon, nitrogen, and oxygen act as intermediates and are regenerated. They are catalysts rather than consumed fuel.', '碳、氮、氧作为中间体参与循环并被再生，是催化剂而非被消耗的燃料。', '炭素、窒素、酸素が中間体として働き、再生されます。消費される燃料ではなく触媒です.', '탄소, 질소, 산소가 중간체로 작용하고 재생됩니다. 소모되는 연료가 아니라 촉매입니다.', 'Carbone, azote et oxygène servent d’intermédiaires et sont régénérés ; ce sont des catalyseurs, non un combustible consommé.'], [.38,.5],[.28,.4,.2,.2],'catalyst',.68),
      subjectComponent('captures', ['Bắt proton', 'Proton captures', '质子俘获', '陽子捕獲', '양성자 포획', 'Captures de protons'], ['Các bước bắt proton và phát beta chuyển đổi hạt nhân trung gian. Chu trình nhạy mạnh với nhiệt độ lõi.', 'Proton captures and beta decays convert intermediate nuclei. The cycle is highly temperature-sensitive.', '质子俘获和β衰变转化中间核。该循环对核心温度非常敏感。', '陽子捕獲とβ崩壊が中間核を変換します。サイクルは核温度に強く依存します.', '양성자 포획과 베타 붕괴가 중간 핵을 변환합니다. 사이클은 핵 온도에 매우 민감합니다.', 'Les captures de protons et désintégrations bêta transforment les noyaux intermédiaires ; le cycle dépend fortement de la température.'], [.56,.4],[.46,.3,.2,.2],'captures',.72),
      subjectComponent('helium', ['Helium và năng lượng', 'Helium and energy', '氦与能量', 'ヘリウムとエネルギー', '헬륨과 에너지', 'Hélium et énergie'], ['Một chu trình hoàn chỉnh tổng hợp helium-4 từ bốn proton và giải phóng năng lượng liên kết.', 'One complete cycle builds helium-4 from four protons and releases binding energy.', '一个完整循环由四个质子合成氦-4并释放结合能。', '完全な一周で4個の陽子からヘリウム4を合成し、結合エネルギーを放出します.', '완전한 한 주기에서 양성자 4개로 헬륨-4를 합성하고 결합 에너지를 방출합니다.', 'Un cycle complet synthétise l’hélium-4 à partir de quatre protons et libère l’énergie de liaison.'], [.72,.62],[.62,.54,.2,.2],'helium',.74)
    ],
    'red-dwarf-life': [
      subjectComponent('core', ['Lõi nhiệt hạch', 'Fusion core', '热核核心', '融合コア', '융합 핵심부', 'Cœur de fusion'], ['Sao lùn đỏ nhỏ đốt hydro chậm hơn và thường có lõi hoàn toàn đối lưu, giúp nhiên liệu được sử dụng hiệu quả.', 'Small red dwarfs burn hydrogen slowly and are often fully convective, using their fuel efficiently.', '小型红矮星缓慢燃烧氢，通常全星对流，使燃料利用更高效。', '小さな赤色矮星は水素をゆっくり燃やし、多くの場合全体が対流して燃料を有効に使います.', '작은 적색 왜성은 수소를 천천히 태우며 대부분 전역 대류로 연료를 효율적으로 사용합니다.', 'Les petites naines rouges brûlent lentement l’hydrogène et sont souvent entièrement convectives, utilisant bien leur combustible.'], [.4,.5],[.3,.4,.2,.2],'core',.72),
      subjectComponent('envelope', ['Lớp vỏ đối lưu', 'Convective envelope', '对流包层', '対流層', '대류 외피', 'Enveloppe convective'], ['Khí nóng nổi lên, khí nguội chìm xuống, trộn đều vật liệu toàn sao và vận chuyển nhiệt ra bề mặt.', 'Hot gas rises and cool gas sinks, mixing material throughout the star and carrying heat to the surface.', '热气体上升、冷气体下沉，混合全星物质并把热量输送到表面。', '熱いガスが上がり、冷たいガスが沈んで星全体を混合し、熱を表面へ運びます.', '뜨거운 기체가 올라가고 차가운 기체가 가라앉아 별 전체를 섞고 열을 표면으로 운반합니다.', 'Le gaz chaud monte et le gaz froid descend, brassant toute l’étoile et transportant la chaleur vers la surface.'], [.55,.38],[.45,.28,.2,.2],'envelope',.7),
      subjectComponent('evolution', ['Tiến hóa chậm', 'Slow evolution', '缓慢演化', '緩やかな進化', '느린 진화', 'Évolution lente'], ['Với khối lượng nhỏ và nhiên liệu được trộn tốt, sao lùn đỏ có thể duy trì phát sáng trong thời gian rất dài.', 'Low mass and efficient fuel mixing allow red dwarfs to shine for extremely long periods.', '低质量和高效的燃料混合使红矮星能在极长时间内持续发光。', '低質量で燃料混合が効率的なため、赤色矮星は非常に長く輝きます.', '낮은 질량과 효율적인 연료 혼합으로 적색 왜성은 매우 오래 빛날 수 있습니다.', 'Leur faible masse et leur brassage efficace permettent aux naines rouges de briller très longtemps.'], [.68,.66],[.58,.58,.2,.2],'evolution',.76)
    ],
    'sun-life': [
      subjectComponent('core', ['Lõi Mặt Trời', 'Solar core', '太阳核心', '太陽の核', '태양 핵심부', 'Cœur solaire'], ['Vùng đốt hydro chính của Mặt Trời. Nhiệt độ cực cao cho phép các hạt nhân vượt qua đẩy điện từ và nhiệt hạch.', 'The Sun’s main hydrogen-burning region. Extreme temperature lets nuclei overcome electrostatic repulsion and fuse.', '太阳主要的氢燃烧区。极高温度使原子核克服静电排斥并发生聚变。', '太陽の主な水素燃焼領域です。極高温で核が電気的反発を超えて融合します.', '태양의 주 수소 연소 영역입니다. 극고온으로 핵이 전기적 반발을 극복하고 융합합니다.', 'La principale région de combustion de l’hydrogène solaire ; la température extrême permet aux noyaux de fusionner.'], [.42,.5],[.32,.4,.2,.2],'core',.72),
      subjectComponent('shell', ['Vùng bức xạ', 'Radiative zone', '辐射区', '放射層', '복사 구간', 'Zone radiative'], ['Năng lượng di chuyển ra ngoài chủ yếu bằng hấp thụ và tái phát photon, quá trình có thể kéo dài rất lâu.', 'Energy moves outward mainly through photon absorption and re-emission, a process that can take a very long time.', '能量主要通过光子吸收和再发射向外传输，过程可能持续很久。', 'エネルギーは主に光子の吸収と再放出で外へ進み、長い時間がかかります.', '에너지는 주로 광자 흡수와 재방출로 바깥으로 이동하며 오랜 시간이 걸립니다.', 'L’énergie se déplace surtout par absorption et réémission de photons, un processus potentiellement très long.'], [.56,.43],[.46,.33,.2,.2],'shell',.72),
      subjectComponent('envelope', ['Lớp đối lưu và quang quyển', 'Convection and photosphere', '对流层与光球', '対流層と光球', '대류층과 광구', 'Convection et photosphère'], ['Đối lưu mang nhiệt lên gần bề mặt; quang quyển giải phóng ánh sáng mà ta quan sát được.', 'Convection carries heat near the surface, and the photosphere releases the visible light we observe.', '对流把热量输送到近表面，光球释放我们观测到的可见光。', '対流が表面近くへ熱を運び、光球が観測する可視光を放出します.', '대류가 표면 가까이 열을 운반하고 광구가 관측되는 가시광을 방출합니다.', 'La convection porte la chaleur près de la surface ; la photosphère émet la lumière visible observée.'], [.7,.66],[.6,.58,.2,.2],'envelope',.7)
    ],
    'supergiant-life': [
      subjectComponent('core', ['Lõi nhiệt hạch', 'Fusion core', '热核核心', '融合コア', '융합 핵심부', 'Cœur de fusion'], ['Sao siêu khổng lồ có lõi nóng chịu áp lực lớn, đốt nhiên liệu nhanh hơn sao nhỏ và tiến hóa qua nhiều giai đoạn.', 'A supergiant has a hot core under great pressure, burns fuel faster than small stars, and evolves through many stages.', '超巨星核心在高压下高温燃烧，比小恒星更快消耗燃料并经历多个阶段。', '超巨星の核は高圧高温で、小さな星より速く燃料を燃やして多数の段階を進みます.', '초거성은 고압 고온의 핵심부에서 작은 별보다 빠르게 연료를 태우고 여러 단계를 거칩니다.', 'Le cœur chaud et comprimé d’une supergéante brûle plus vite que celui des petites étoiles et traverse de nombreux stades.'], [.42,.5],[.32,.4,.2,.2],'core',.72),
      subjectComponent('shells', ['Các lớp nhiệt hạch', 'Fusion shells', '聚变壳层', '融合シェル', '융합 껍질', 'Couches de fusion'], ['Sau khi hết hydro ở lõi, nhiệt hạch có thể tiếp tục trong các lớp quanh lõi với nhiên liệu và nhiệt độ khác nhau.', 'After core hydrogen is exhausted, fusion can continue in shells around the core with different fuels and temperatures.', '核心氢耗尽后，聚变可在核心周围以不同燃料和温度继续在壳层发生。', '核の水素が尽きた後も、核の周囲で異なる燃料と温度の殻状領域が融合を続けます.', '핵의 수소가 소진된 뒤에도 다른 연료와 온도를 가진 핵 주변 층에서 융합이 계속됩니다.', 'Après épuisement de l’hydrogène du cœur, la fusion peut continuer dans des couches aux combustibles et températures différents.'], [.57,.4],[.47,.3,.2,.2],'shells',.74),
      subjectComponent('envelope', ['Vỏ sao mở rộng', 'Expanded envelope', '膨胀的星包层', '膨張した外皮', '팽창한 항성 외피', 'Enveloppe dilatée'], ['Lớp ngoài giãn nở và nguội đi khi cấu trúc lõi thay đổi, làm sao trở nên rất lớn và sáng.', 'The outer layers expand and cool as the core changes, making the star very large and luminous.', '核心结构改变时外层膨胀冷却，使恒星变得巨大而明亮。', '核の構造が変わると外層が膨張して冷え、星は大きく明るくなります.', '핵 구조가 변하면 외층이 팽창하고 식어 별이 매우 크고 밝아집니다.', 'L’enveloppe se dilate et se refroidit lorsque le cœur évolue, rendant l’étoile immense et lumineuse.'], [.72,.66],[.62,.58,.2,.2],'envelope',.7)
    ],
    'planetary-orbit': [
      subjectComponent('star', ['Ngôi sao', 'Star', '恒星', '恒星', '항성', 'Étoile'], ['Khối lượng lớn tạo trường hấp dẫn chi phối quỹ đạo. Vị trí sao nằm gần tiêu điểm quỹ đạo ellipse.', 'Its large mass creates the gravitational field governing the orbit. The star lies near a focus of the ellipse.', '大质量恒星产生支配轨道的引力场，位置靠近椭圆焦点。', '大きな質量が軌道を支配する重力場をつくり、星は楕円の焦点近くにあります.', '큰 질량이 궤도를 지배하는 중력장을 만들고 항성은 타원 초점 근처에 있습니다.', 'Sa grande masse crée le champ gravitationnel qui régit l’orbite ; l’étoile est proche d’un foyer de l’ellipse.'], [.47,.5],[.37,.4,.2,.2],'star',.7),
      subjectComponent('planet', ['Hành tinh', 'Planet', '行星', '惑星', '행성', 'Planète'], ['Hành tinh chuyển động dưới tác dụng hấp dẫn. Vận tốc thay đổi theo khoảng cách tới sao.', 'The planet moves under gravity. Its speed changes with distance from the star.', '行星在引力作用下运动，速度随到恒星的距离改变。', '惑星は重力のもとで動き、恒星からの距離に応じて速度が変わります.', '행성은 중력의 작용을 받아 운동하며 항성과의 거리에 따라 속도가 변합니다.', 'La planète se déplace sous l’effet de la gravité ; sa vitesse varie avec la distance à l’étoile.'], [.7,.4],[.6,.3,.2,.2],'planet',.74),
      subjectComponent('gravity', ['Lực hấp dẫn', 'Gravity', '引力', '重力', '중력', 'Gravitation'], ['Lực hút tỉ lệ thuận tích hai khối lượng và tỉ lệ nghịch bình phương khoảng cách, tạo lực hướng tâm cho quỹ đạo.', 'Attraction scales with both masses and inversely with distance squared, providing the orbit’s centripetal force.', '引力与两质量乘积成正比、与距离平方成反比，为轨道提供向心力。', '引力は両質量の積に比例し距離の二乗に反比例し、軌道の向心力になります.', '인력은 두 질량의 곱에 비례하고 거리 제곱에 반비례해 궤도의 구심력을 제공합니다.', 'L’attraction est proportionnelle au produit des masses et inversement proportionnelle au carré de la distance ; elle fournit la force centripète.'], [.3,.66],[.2,.58,.2,.2],'gravity',.72)
    ],
    'kepler-laws': [
      subjectComponent('star', ['Sao ở tiêu điểm', 'Star at a focus', '焦点处的恒星', '焦点の恒星', '초점의 항성', 'Étoile au foyer'], ['Theo định luật I, quỹ đạo là ellipse có Mặt Trời nằm ở một tiêu điểm, không phải tâm hình elip.', 'Kepler’s first law states that the orbit is an ellipse with the Sun at one focus, not at its center.', '开普勒第一定律指出轨道是椭圆，太阳位于一个焦点而非椭圆中心。', 'ケプラーの第一法則では軌道は楕円で、太陽は中心ではなく一つの焦点にあります.', '케플러 제1법칙에 따라 궤도는 타원이며 태양은 중심이 아닌 초점 하나에 있습니다.', 'La première loi de Kepler place le Soleil à un foyer de l’ellipse, et non à son centre.'], [.43,.5],[.33,.4,.2,.2],'star',.72),
      subjectComponent('orbit', ['Quỹ đạo ellipse', 'Elliptical orbit', '椭圆轨道', '楕円軌道', '타원 궤도', 'Orbite elliptique'], ['Hành tinh quét diện tích bằng nhau trong khoảng thời gian bằng nhau; vì vậy nhanh hơn khi gần sao và chậm hơn khi xa.', 'A planet sweeps equal areas in equal times, so it moves faster near the star and slower farther away.', '行星在相等时间内扫过相等面积，因此近星时快、远星时慢。', '惑星は等時間で等面積を掃くため、星に近いほど速く、遠いほど遅くなります.', '행성은 같은 시간에 같은 면적을 쓸어 별 가까이에서는 빠르고 멀리에서는 느립니다.', 'La planète balaie des aires égales en des temps égaux : elle va plus vite près de l’étoile et plus lentement loin.'], [.68,.42],[.58,.32,.2,.2],'orbit',.74),
      subjectComponent('period', ['Chu kỳ quỹ đạo', 'Orbital period', '轨道周期', '公転周期', '공전 주기', 'Période orbitale'], ['Theo định luật III, bình phương chu kỳ tỉ lệ thuận lập phương bán trục lớn, cho phép so sánh các hành tinh.', 'Kepler’s third law relates the squared period to the cubed semi-major axis, enabling planet comparisons.', '开普勒第三定律将周期平方与半长轴立方联系起来，可用于比较行星。', 'ケプラーの第三法則は周期の二乗と軌道長半径の三乗を結び、惑星同士を比較できます.', '케플러 제3법칙은 주기의 제곱과 장반경의 세제곱을 연결해 행성들을 비교하게 합니다.', 'La troisième loi relie le carré de la période au cube du demi-grand axe et permet de comparer les planètes.'], [.3,.66],[.2,.58,.2,.2],'period',.72)
    ],
    'cosmic-velocities': [
      subjectComponent('surface', ['Tốc độ vũ trụ I', 'First cosmic velocity', '第一宇宙速度', '第一宇宙速度', '제1우주속도', 'Première vitesse cosmique'], ['Tốc độ ngang tối thiểu để quỹ đạo tròn sát bề mặt không rơi xuống, trong mô hình bỏ qua lực cản khí quyển.', 'Minimum horizontal speed for a near-surface circular orbit without falling, ignoring atmospheric drag.', '在忽略大气阻力时，维持近地表圆轨道所需的最小水平速度。', '大気抵抗を無視したとき、地表近くの円軌道を保つ最小水平速度です.', '대기 저항을 무시할 때 표면 부근 원궤도를 유지하는 최소 수평 속도입니다.', 'Vitesse horizontale minimale pour une orbite circulaire proche de la surface, sans traînée atmosphérique.'], [.5,.55],[.4,.45,.2,.2],'surface',.73),
      subjectComponent('orbit', ['Tốc độ vũ trụ II', 'Second cosmic velocity', '第二宇宙速度', '第二宇宙速度', '제2우주속도', 'Deuxième vitesse cosmique'], ['Tốc độ cần để thoát khỏi hấp dẫn của thiên thể và không còn quỹ đạo liên kết, bỏ qua hao hụt năng lượng.', 'Speed needed to escape the body’s gravity without remaining bound, neglecting energy losses.', '摆脱天体引力束缚所需的速度，忽略能量损失。', '天体の重力から脱出して束縛軌道に残らないための速度で、エネルギー損失は無視します.', '천체의 중력에서 벗어나 구속 궤도에 남지 않기 위한 속도이며 에너지 손실은 무시합니다.', 'Vitesse nécessaire pour échapper à la gravité de l’astre sans rester lié, hors pertes d’énergie.'], [.68,.36],[.58,.26,.2,.2],'orbit',.76),
      subjectComponent('escape', ['Tốc độ vũ trụ III', 'Third cosmic velocity', '第三宇宙速度', '第三宇宙速度', '제3우주속도', 'Troisième vitesse cosmique'], ['Trong bối cảnh Hệ Mặt Trời, đây là tốc độ để thoát khỏi ảnh hưởng của Mặt Trời sau khi rời Trái Đất.', 'In the Solar System context, this is the speed needed to escape the Sun’s influence after leaving Earth.', '在太阳系背景下，指离开地球后摆脱太阳引力影响所需的速度。', '太陽系の文脈で、地球を離れた後に太陽の影響から脱出する速度です.', '태양계 맥락에서 지구를 떠난 뒤 태양의 영향에서 벗어나는 속도입니다.', 'Dans le contexte solaire, vitesse permettant, après avoir quitté la Terre, d’échapper à l’influence du Soleil.'], [.3,.68],[.2,.6,.2,.2],'escape',.78)
    ],
    'tides': [
      subjectComponent('moon', ['Mặt Trăng', 'Moon', '月球', '月', '달', 'Lune'], ['Hấp dẫn của Mặt Trăng tạo chênh lệch lực trên các vùng của Trái Đất. Khoảng cách và vị trí tương đối ảnh hưởng trực tiếp đến cao triều.', 'Lunar gravity differs across Earth, creating tidal forces. Distance and relative position directly affect tidal height.', '月球引力在地球各部分产生差异，形成起潮力。距离和相对位置직접潮高。', '月の引力が地球の各部位に差を生み、起潮力をつくります。距離と相対位置が潮高を左右します.', '달의 중력이 지구 각 부분에 차이를 만들어 조석력을 발생시킵니다. 거리와 상대 위치가 조위에직접します.', 'La gravité lunaire diffère selon les régions de la Terre et crée les forces de marée ; distance et position relative agissent directement sur la hauteur.'], sim => [.76 + clamp(srNum(sim.params[0], .5), 0, 1) * .08, .27],[.68,.17,.2,.2],'moon',.74),
      subjectComponent('earth', ['Trái Đất và đại dương', 'Earth and ocean', '地球与海洋', '地球と海洋', '지구와 해양', 'Terre et océan'], ['Lực hấp dẫn và quán tính cùng quyết định phân bố nước. Mô hình lý tưởng thể hiện hai vùng nước dâng cao đối xứng.', 'Gravity and inertia together shape the water distribution. The idealized model shows two symmetric tidal bulges.', '引力与惯性共同决定水体分布。理想化模型显示两个对称的涨潮隆起。', '重力と慣性が水の分布を決め、理想化モデルでは対称な二つの満潮隆起を示します.', '중력과 관성이 수체 분포를 결정하며 이상화 모델은 대칭인 두 만조 팽창을 보여 줍니다.', 'La gravité et l’inertie déterminent la répartition de l’eau ; le modèle idéalisé montre deux renflements symétriques.'], [.43,.54],[.33,.44,.2,.2],'earth',.72),
      subjectComponent('bulges', ['Hai cao triều', 'Tidal bulges', '两个涨潮区', '二つの満潮隆起', '두 만조 영역', 'Renflements de marée'], ['Vùng hướng tới và ngược Mặt Trăng có cao triều; hai vùng bên hông có thủy triều. Trái Đất quay qua các vùng này tạo chu kỳ.', 'Regions facing toward and away from the Moon have high tide; side regions have low tide. Earth’s rotation creates the cycle.', '朝向和背向月球的区域为高潮，两侧为低潮。地球自转经过这些区域形成周期。', '月に近い側と反対側が満潮、横側が干潮です。地球の自転でこれらの領域を通過し、周期が生まれます.', '달을 향한 쪽과 반대쪽이 만조이고 옆쪽이 간조입니다. 지구 자전이 이 영역을 지나며 주기가 만들어집니다.', 'Les régions tournées vers la Lune et opposée à elle connaissent la marée haute, les régions latérales la marée basse ; la rotation terrestre crée le cycle.'], [.58,.5],[.5,.42,.16,.24],'bulges',.8)
    ],
    'eclipses': [
      subjectComponent('sun', ['Mặt Trời', 'Sun', '太阳', '太陽', '태양', 'Soleil'], ['Nguồn sáng chính trong mô hình nhật thực. Bán kính góc của Mặt Trời quyết định vùng tối và vành sáng quan sát được.', 'The main light source in a solar eclipse model. Its apparent angular radius determines the umbra and visible corona.', '日食模型中的主要光源。其视半径决定本影区域和可见日冕。', '日食モデルの主な光源です。視半径が本影と観測されるコロナを決めます.', '일식 모델의 주 광원입니다. 겉보기 각반경이 본영과 관측되는 코로나를 결정합니다.', 'Principale source lumineuse du modèle d’éclipse solaire ; son rayon angulaire apparent détermine l’ombre et la couronne visible.'], [.12,.5],[.04,.4,.16,.2],'sun',.72),
      subjectComponent('earth', ['Trái Đất', 'Earth', '地球', '地球', '지구', 'Terre'], ['Trong nguyệt thực, bóng Trái Đất rơi lên Mặt Trăng; trong nhật thực, bóng Mặt Trăng rơi lên Trái Đất.', 'During a lunar eclipse, Earth’s shadow falls on the Moon; during a solar eclipse, Earth receives the Moon’s shadow.', '月食时地球影子落在月球上；日食时月球影子落在地球上。', '月食では地球の影が月に落ち、日食では月の影が地球に届きます.', '월식에서는 지구의 그림자가 달에 떨어지고 일식에서는 달의 그림자가 지구에 도달합니다.', 'Lors d’une éclipse lunaire, l’ombre terrestre tombe sur la Lune ; lors d’une éclipse solaire, la Terre reçoit l’ombre lunaire.'], [.45,.52],[.36,.42,.18,.24],'earth',.74),
      subjectComponent('moon', ['Mặt Trăng', 'Moon', '月球', '月', '달', 'Lune'], ['Vị trí Mặt Trăng xác định kiểu nhật thực hay nguyệt thực. Khi các thiên thể thẳng hàng, bóng và nửa tối tạo ra hiện tượng che khuất.', 'The Moon’s position determines the eclipse type. Alignment produces the shadows and penumbrae responsible for occultation.', '月球位置决定日食或月食类型。天体成直线排列时形成本影和半影，产生遮蔽。', '月の位置が食の種類を決めます。一直線に並ぶと本影と半影ができ、遮蔽現象が起きます.', '달의 위치가 식의 종류를 결정합니다. 천체가 일직선으로 정렬되면 본영과 반영이 생겨 가림 현상이 나타납니다.', 'La position lunaire détermine le type d’éclipse ; l’alignement produit les ombres et pénombres responsables de l’occultation.'], [.66,.36],[.56,.28,.18,.22],'moon',.76)
    ],
    'spectral-class': [
      subjectComponent('star', ['Sao quan sát', 'Observed star', '观测恒星', '観測する恒星', '관측 항성', 'Étoile observée'], ['Nhiệt độ bề mặt quyết định màu chủ đạo và hệ O–M. Các lớp nặng hơn thường có nhiệt độ cao hơn.', 'Surface temperature determines the dominant color and O–M class. More massive classes are generally hotter.', '表面温度决定主要颜色和O–M光谱型。质量更大的类别通常温度更高。', '表面温度が主な色とO–M型を決めます。質量の大きい型ほど一般に高温です.', '표면 온도가 주된 색과 O–M 분광형을 결정합니다. 질량이 큰 유형은 일반적으로 더 뜨겁습니다.', 'La température de surface détermine la couleur dominante et le type O–M ; les classes massives sont généralement plus chaudes.'], [.18,.5],[.1,.42,.16,.16],'star',.74),
      subjectComponent('prism', ['Lăng kính phân tách', 'Dispersing prism', '色散棱镜', '分散プリズム', '분산 프리즘', 'Prisme dispersif'], ['Chiết suất phụ thuộc bước sóng nên ánh sáng trắng tách thành quang phổ liên tục từ tím đến đỏ.', 'Refractive index depends on wavelength, separating white light into a continuous spectrum from violet to red.', '折射率随波长变化，使白光分解为从紫到红的连续光谱。', '屈折率が波長によって変わるため、白光は紫から赤までの連続スペクトルに分かれます.', '굴절률이 파장에 따라 달라 흰빛이 보라에서 빨강까지 연속 스펙트럼으로 나뉩니다.', 'L’indice de réfraction dépend de la longueur d’onde : la lumière blanche se sépare en un spectre continu du violet au rouge.'], [.37,.52],[.3,.44,.14,.16],'prism',.76),
      subjectComponent('spectrum', ['Vạch hấp thụ', 'Absorption lines', '吸收线', '吸収線', '흡수선', 'Raies d’absorption'], ['Các vạch tối hình thành khi nguyên tử trong khí quyển sao hấp thụ photon ở những bước sóng đặc trưng.', 'Dark lines form when atoms in the stellar atmosphere absorb photons at characteristic wavelengths.', '暗线由恒星大气中的原子在特征波长吸收光子形成。', '暗線は恒星大気の原子が特徴的な波長の光子を吸収すると生まれます.', '어두운 선은 항성 대기 원자가 특징 파장의 광자를 흡수할 때 생깁니다.', 'Les raies sombres apparaissent lorsque les atomes de l’atmosphère stellaire absorbent les photons à des longueurs d’onde caractéristiques.'], [.69,.51],[.46,.39,.46,.24],'spectrum', .74)
    ],
    'hertzsprung-russell': [
      subjectComponent('main-sequence', ['Dãy chính', 'Main sequence', '主序带', '主系列', '주계열', 'Séquence principale'], ['Các sao đốt hydro ở lõi nằm trên dãy chính. Vị trí trên đồ thị phản ánh quan hệ giữa nhiệt độ, độ sáng và khối lượng.', 'Core hydrogen-burning stars form the main sequence. Position reflects the relationship among temperature, luminosity, and mass.', '核心氢燃烧恒星构成主序带。图中位置反映温度、光度与质量的关系。', '核で水素を燃やす星が主系列をつくります。位置は温度、光度、質量の関係を表します.', '핵에서 수소를 태우는 별들이 주계열을 이룹니다. 위치는 온도, 광도, 질량의 관계를 나타냅니다.', 'Les étoiles brûlant l’hydrogène dans leur cœur forment la séquence principale ; la position relie température, luminosité et masse.'], [.48,.5],[.38,.4,.24,.28],'main-sequence', .72),
      subjectComponent('selected-star', ['Sao đang khảo sát', 'Selected star', '所选恒星', '選択した恒星', '선택한 항성', 'Étoile sélectionnée'], ['Điểm sáng biến theo nhiệt độ và độ sáng đã chọn. Di chuyển điểm trên H–R giúp so sánh các trạng thái tiến hóa.', 'The highlighted point changes with the chosen temperature and luminosity. Moving it on the H–R diagram compares evolutionary states.', '亮点随所选温度和光度变化。在H–R图上移动可比较不同演化状态。', '選択した温度と光度で明るい点が動きます。H–R図上を動かし進化段階を比較できます.', '선택한 온도와 광도에 따라 밝은 점이 움직입니다. H–R도에서 이동시켜 진화 단계를 비교합니다.', 'Le point lumineux suit la température et la luminosité choisies ; son déplacement sur le diagramme H–R compare les stades évolutifs.'], sim => [.3 + (1 - clamp(srNum(sim.params[0], .5), 0, 1)) * .4, .25 + clamp(srNum(sim.params[0], .5), 0, 1) * .4 + clamp(srNum(sim.params[1], .5), 0, 1) * .05],[.38,.3,.16,.16],'selected-star', .84),
      subjectComponent('giants', ['Vùng khổng lồ và siêu khổng lồ', 'Giants and supergiants', '巨星与超巨星区', '巨星・超巨星領域', '거성 및 초거성 영역', 'Géantes et supergéantes'], ['Sao lớn và sáng nằm phía trên dãy chính. Chúng có bán kính lớn nên có thể rất sáng dù bề mặt mát hơn.', 'Large, luminous stars lie above the main sequence. Their large radii can make them very bright despite cooler surfaces.', '大而明亮的恒星位于主序带上方。半径很大，因此表面较冷仍可非常明亮。', '大きく明るい星は主系列の上にあります。半径が大きく、表面が涼しくても明るさを保てます.', '크고 밝은 별은 주계열 위에 있습니다. 반지름이 커 표면이 차가워도 매우 밝을 수 있습니다.', 'Les étoiles grandes et lumineuses se placent au-dessus de la séquence principale ; leur grand rayon les rend brillantes même avec une surface plus froide.'], [.24,.27],[.14,.17,.2,.2],'giants', .72)
    ],
    'doppler-shift': [
      subjectComponent('star', ['Sao chuyển động', 'Moving star', '运动恒星', '移動する恒星', '운동하는 항성', 'Étoile en mouvement'], ['Vận tốc theo hướng nhìn của sao làm bước sóng quan sát thay đổi. Tiếp cận tạo dịch xanh, rời xa tạo dịch đỏ.', 'Radial velocity changes the observed wavelength. Approach produces a blueshift; recession produces a redshift.', '恒星的径向速度改变观测波长。接近产生蓝移，远离产生红移。', '星の視線速度が観測波長を変えます。接近で青方偏移、遠ざかりで赤方偏移です.', '항성의 시선속도가 관측 파장을 바꿉니다. 접근하면 청색 편이, 멀어지면 적색 편이가 발생합니다.', 'La vitesse radiale modifie la longueur d’onde observée : l’approche produit un décalage vers le bleu, l’éloignement vers le rouge.'], [.32,.48],[.22,.38,.2,.24],'star',.74),
      subjectComponent('waves', ['Sóng ánh sáng', 'Light waves', '光波', '光波', '빛 파동', 'Ondes lumineuses'], ['Khoảng cách giữa các sóng thay đổi khi nguồn chuyển động. Trong mô hình, tốc độ sóng được giữ cố định để nhấn mạnh hiệu ứng Doppler.', 'Wave spacing changes as the source moves. The model keeps wave speed fixed to emphasize the Doppler effect.', '波间距随光源运动而改变。模型保持波速固定，以突出多普勒效应。', '波の間隔が光源の移動で変わります。モデルでは波速を固定しドップラー効果を強調します.', '파동 간격이 광원 이동에 따라 달라집니다. 모델은 파동 속도를 고정해 도플러 효과를 강조합니다.', 'L’espacement des ondes change avec le mouvement de la source ; le modèle maintient la vitesse constante pour souligner l’effet Doppler.'], [.48,.48],[.42,.34,.2,.28],'waves',.76),
      subjectComponent('lines', ['Vạch quang phổ dịch chuyển', 'Shifted spectral lines', '移动后的谱线', 'シフトしたスペクトル線', '편이된 스펙트럼 선', 'Raies spectrales décalées'], ['So sánh vạch nghỉ với vạch quan sát cho phép suy ra vận tốc radial theo mối liên hệ Doppler tương đối tính.', 'Comparing rest and observed lines gives radial velocity through the relativistic Doppler relation.', '比较静止谱线与观测谱线，可通过相对论多普勒关系求径向速度。', '静止線と観測線を比較し、相対論的ドップラー関係から視線速度を求めます.', '정지 선과 관측 선을 비교해 상대론적 도플러 관계로 시선속도를 구합니다.', 'La comparaison des raies au repos et observées donne la vitesse radiale grâce à la relation Doppler relativiste.'], [.8,.43],[.7,.33,.2,.22],'lines',.74)
    ],
    'exoplanet-transit': [
      subjectComponent('star', ['Ngôi sao chủ', 'Host star', '主星', '主星', '주인별', 'Étoile hôte'], ['Sao chủ cung cấp nền sáng ổn định. Một phần ánh sáng bị hành tinh che khi hành tinh đi qua phía trước đĩa sao.', 'The host star provides a stable background. A planet blocks some light as it crosses the stellar disk.', '主星提供稳定背景。行星穿过恒星盘面时遮挡部分光线。', '主星が安定した背景光を供給します。惑星が恒星盤を横切ると光の一部が遮られます.', '주인별이 안정된 배경 빛을 제공합니다. 행성이 항성 원반을 지나가며 일부 빛을 가립니다.', 'L’étoile hôte fournit un fond stable ; la planète masque une partie de sa lumière en traversant le disque stellaire.'], [.37,.4],[.27,.3,.2,.2]),
      subjectComponent('planet', ['Hành tinh quá cảnh', 'Transiting planet', '凌星行星', 'トランジット惑星', '통과 행성', 'Planète en transit'], ['Bán kính hành tinh so với sao quyết định độ sâu giảm sáng. Thông số va chạm ảnh hưởng thời gian và hình dạng quá cảnh.', 'The planet-to-star radius ratio sets the transit depth. Impact parameter changes transit duration and shape.', '行星与恒星半径比决定减光深度。碰撞参数影响凌星时长和形状。', '惑星と星の半径比が減光の深さを決め、インパクトパラメータが時間と形を変えます.', '행성과 항성의 반지름 비가 통과 깊이를 결정하고 충돌 매개변수가 지속 시간과 형태에 영향을 줍니다.', 'Le rapport des rayons planète/étoile fixe la profondeur du transit ; le paramètre d’impact modifie sa durée et sa forme.'], sim => [.37 + (srFract(srNum(sim.visualTime, 0) * .075) * 2 - 1) * .2, .4 + (clamp(srNum(sim.params[1], .5), 0, 1) - .5) * .22],[.27,.3,.2,.2],'', .82),
      subjectComponent('lightcurve', ['Đường cong giảm sáng', 'Light curve', '光变曲线', '光度曲線', '광도 곡선', 'Courbe de lumière'], ['Độ sâu và đỉnh cong ghi nhận lượng ánh sáng bị che. Phân tích đường cong giúp ước lượng kích thước hành tinh và chu kỳ.', 'Depth and curve shape record blocked light. Analysis estimates planet size and orbital period.', '深度和曲线形状记录被遮挡的光量。分析可估算行星大小与轨道周期。', '深さと曲線の形が遮られた光を記録します。解析から惑星の大きさと周期を推定します.', '깊이와 곡선 모양이 가려진 빛을 기록합니다. 분석으로 행성 크기와 공전 주기를 추정합니다.', 'La profondeur et la forme enregistrent la lumière masquée ; leur analyse estime la taille de la planète et sa période orbitale.'], [.76,.43],[.66,.3,.2,.26])
    ],
    'black-hole-lensing': [
      subjectComponent('horizon', ['Chân trời sự kiện', 'Event horizon', '事件视界', '事象の地平面', '사건 지평선', 'Horizon des événements'], ['Ranh giới mà ánh sáng từ bên trong không thể thoát ra vô hạn theo mô hình tương đối tính. Kích thước liên hệ với khối lượng hố đen.', 'The boundary beyond which light cannot escape to infinity in the relativistic model. Its size relates to black-hole mass.', '在相对论模型中，光无法从该边界内逃逸到无穷远。其尺度与黑洞质量相关。', '相対論モデルで光が無限遠へ逃げられない境界です。大きさはブラックホール質量と関係します.', '상대론적 모델에서 빛이 무한대로 빠져나갈 수 없는 경계입니다. 크기는 블랙홀 질량과 관련됩니다.', 'Limite au-delà de laquelle la lumière ne peut s’échapper vers l’infini dans le modèle relativiste ; sa taille est liée à la masse.'], [.47,.5],[.42,.44,.1,.12],'horizon',.78),
      subjectComponent('disk', ['Đĩa bồi tụ', 'Accretion disk', '吸积盘', '降着円盤', '강착 원반', 'Disque d’accrétion'], ['Vật liệu xoay quanh hố đen tỏa nhiệt do ma sát và từ trường. Vùng trong nóng hơn, tạo dải màu từ trắng-vàng sang tím ngoài rìa.', 'Orbiting material radiates through friction and magnetic processes. Hotter inner regions create white-gold to violet outer colors.', '绕黑洞旋转的物质通过摩擦和磁过程辐射。内区更热，形成从白金到外缘紫色的渐变。', '周回する物質が摩擦と磁気過程で放射します。内側が高温で、白金から外縁の紫へ変化します.', '공전 물질이 마찰과 자기 과정으로 복사합니다. 안쪽이 뜨거워 흰색-금색에서 바깥쪽 보라색으로 변합니다.', 'La matière orbitante rayonne par frottement et processus magnétiques ; les régions internes chaudes donnent des couleurs blanc-doré à violet.'], [.64,.55],[.56,.48,.22,.16],'disk',.7),
      subjectComponent('ring', ['Vòng photon và thấu kính hấp dẫn', 'Photon ring and lensing', '光子环与引力透镜', '光子リングと重力レンズ', '광자 고리와 중력렌즈', 'Anneau de photons et lentille'], ['Không gian cong làm lệch quỹ đạo ánh sáng, tạo ảnh vòng quanh bóng hố đen. Thông số va chạm thay đổi mức lệch.', 'Curved spacetime bends light paths into ringed images around the shadow. Impact parameter changes the deflection.', '弯曲时空使光路偏折，在黑洞阴影周围形成环状像。碰撞参数改变偏折程度。', '曲がった時空が光路を曲げ、影の周囲に環状像をつくります。衝突パラメータが偏向を変えます.', '휘어진 시공간이 빛의 경로를 휘게 해 그림자 주위에 고리 모양 이미지를 만듭니다. 충돌 매개변수가 편향을 바꿉니다.', 'L’espace-temps courbe dévie la lumière en images annulaires autour de l’ombre ; le paramètre d’impact modifie la déflexion.'], [.47,.44],[.43,.4,.1,.1],'ring',.8),
      subjectComponent('jet', ['Luồng phun tương đối tính', 'Relativistic jet', '相对论喷流', '相対論的ジェット', '상대론적 제트', 'Jet relativiste'], ['Plasma và từ trường ở cực có thể đẩy vật liệu gần tốc độ ánh sáng. Hai luồng đối xứng minh họa cấu trúc cực, không mô tả nguồn cụ thể.', 'Polar plasma and magnetic fields can accelerate material near light speed. Two symmetric jets illustrate polar structure without depicting a specific source.', '极区等离子体和磁场可将物质加速到接近光速。两条对称喷流展示极区结构，不描述特定天体。', '極域のプラズマと磁場が物質を光速近くまで加速します。二つの対称ジェットは構造のみを示します.', '극지 플라즈마와 자기장이 물질을 빛의 속도에 가깝게 가속합니다. 두 대칭 제트는 구조를 보여 줄 뿐 특정 천체를 나타내지 않습니다.', 'Le plasma et le champ magnétique polaires peuvent accélérer la matière près de la vitesse de la lumière ; deux jets symétriques illustrent la structure polaire.'], [.47,.18],[.44,.08,.08,.2],'jet',.72)
    ],
    'earth-layers': [
      subjectComponent('crust', ['Vỏ Trái Đất', 'Earth’s crust', '地壳', '地殻', '지각', 'Croûte terrestre'], ['Lớp vỏ mỏng và nguội nhất, gồm đá lục địa và đá đại dương. Độ dày trung bình dưới lục địa lớn hơn dưới đại dương.', 'The thin, cool outer layer of continental and oceanic rock. It is generally thicker beneath continents than oceans.', '最薄、最冷的外层，由大陆岩和大洋岩组成。大陆下的地壳通常比大洋下厚。', '最も薄く冷たい外層で、大陸岩と海洋岩からなります。大陸下は大洋下より一般に厚いです.', '가장 얇고 차가운 바깥층으로 대륙암과 해양암으로 이루어집니다. 대륙 아래가 대양 아래보다 일반적으로 두껍습니다.', 'Couche externe mince et froide de roches continentales et océaniques ; elle est généralement plus épaisse sous les continents.'], [.34,.28],[.27,.2,.14,.16],'crust',.8),
      subjectComponent('mantle', ['Manti', 'Mantle', '地幔', 'マントル', '맨틀', 'Manteau'], ['Lớp đá silicat dày và lớn nhất, chuyển động rất chậm nhưng có thể dẫn nhiệt và tạo áp lực lên lớp vỏ.', 'The thick, largest silicate-rock layer. It moves very slowly but transports heat and stresses the crust.', '最厚、最大的硅酸盐岩层。运动极慢，但能传递热量并对地壳产生应力。', '最も厚く大きなケイ酸塩岩層です。非常にゆっくり動き、熱を運び地殻に応力を与えます.', '가장 두껍고 큰 규산염 암층입니다. 매우 느리게 움직이며 열을 운반하고 지각에 응력을 줍니다.', 'La plus épaisse couche silicate ; ses mouvements très lents transportent la chaleur et exercent des contraintes sur la croûte.'], [.3,.58],[.22,.5,.16,.18],'mantle',.74),
      subjectComponent('outerCore', ['Lõi ngoài', 'Outer core', '外核', '外核', '외핵', 'Noyau externe'], ['Lớp kim loại nóng chủ yếu là sắt và niken, ở trạng thái lỏng. Dòng chất lỏng dẫn điện góp phần tạo từ trường Trái Đất.', 'A hot, mainly iron-nickel metallic layer in a liquid state. Electrically conducting flow helps generate Earth’s magnetic field.', '高温金属层，主要为铁和镍，呈液态。导电流体运动有助于产生地球磁场。', '高温の主に鉄・ニッケルからなる金属層で液体です。導電流体の流れが地球磁場の生成を助けます.', '고온의 주로 철과 니켈로 된 금속층이며 액체 상태입니다. 전도성 유체 흐름이 지구 자기장 생성에 기여합니다.', 'Couche métallique chaude, surtout fer et nickel, à l’état liquide ; les écoulements conducteurs contribuent au champ magnétique.'], [.46,.61],[.4,.55,.12,.12],'outerCore',.78),
      subjectComponent('innerCore', ['Lõi trong', 'Inner core', '内核', '内核', '내핵', 'Noyau interne'], ['Cầu kim loại rắn ở tâm Trái Đất, chịu áp suất cực lớn. Nhiệt độ rất cao nhưng áp suất giữ vật chất ở trạng thái rắn.', 'A solid metallic sphere at Earth’s center under immense pressure. High temperature persists, but pressure keeps it solid.', '地球中心的固态金属球，承受巨大压力。温度很高，但压力使其保持固态。', '地球中心の固体金属球で巨大な圧力を受けます。高温でも圧力により固体を保ちます.', '지구 중심의 고체 금속 구체로 엄청난 압력을 받습니다. 온도가 매우 높아도 압력 때문에 고체를 유지합니다.', 'Sphère métallique solide au centre de la Terre, soumise à une pression immense ; la température élevée n’empêche pas la solidification.'], [.42,.5],[.38,.46,.08,.08],'innerCore',.84)
    ],
    'mantle-convection': [
      subjectComponent('lithosphere', ['Thạch quyển', 'Lithosphere', '岩石圈', '岩石圏', '암석권', 'Lithosphère'], ['Lớp ngoài cứng gồm vỏ và phần trên cùng của manti. Nó bị chia thành các mảng chuyển động chậm.', 'The rigid outer layer of crust and uppermost mantle. It is divided into slowly moving plates.', '由地壳和上地幔顶部组成的坚硬外层，被分成缓慢运动的板块。', '地殻と最上部マントルからなる硬い外層で、ゆっくり動くプレートに分かれます.', '지각과 최상부 맨틀으로 된 단단한 바깥층이며 느리게 움직이는 판들로 나뉩니다.', 'Couche externe rigide de croûte et de manteau supérieur, divisée en plaques qui se déplacent lentement.'], [.5,.193],[.12,.17,.76,.055]),
      subjectComponent('upwelling', ['Dòng manti nổi lên', 'Mantle upwelling', '地幔上升流', 'マントル上昇流', '맨틀 상승류', 'Remontée du manteau'], ['Đá nóng và ít đặc hơn dần nổi lên, mang nhiệt từ phần sâu đến gần bề mặt và làm giãn nở lớp trên.', 'Hotter, less dense rock rises, carrying deep heat upward and stretching the overlying layer.', '较热、密度较低的岩石上升，将深部热量带向表面并使上层拉伸。', '高温で密度の低い岩が上昇し、深部の熱を運び上層を伸ばします.', '뜨겁고 밀도가 낮은 암석이 올라가 깊은 열을 운반하고 위쪽 층을 팽창시킵니다.', 'La roche plus chaude et moins dense remonte, transportant la chaleur profonde et étirant la couche sus-jacente.'], [.2,.53],[.169,.289,.069,.48]),
      subjectComponent('downwelling', ['Dòng manti chìm xuống', 'Mantle downwelling', '地幔下降流', 'マントル下降流', '맨틀 하강류', 'Descente du manteau'], ['Đá nguội và đặc hơn chìm xuống, hoàn thiện vòng tuần hoàn đối lưu và kéo các mảng thạch quyển.', 'Cooler, denser rock sinks, completing the convection loop and pulling lithospheric plates.', '较冷、密度较高的岩石下沉，完成对流循环并牵引岩石圈板块。', '冷たく密度の高い岩が沈み、対流ループを完成させて岩石圏プレートを引っ張ります.', '차가우고 밀도가 높은 암석이 가라앉아 대류 순환을 완성하고 암석권 판을 끌어당깁니다.', 'La roche plus froide et dense descend, complète la boucle convective et entraîne les plaques lithosphériques.'], [.5,.295],[.49,.248,.02,.094])
    ],
    'convergent-plates': [
      subjectComponent('plates', ['Hai mảng hội tụ', 'Converging plates', '汇聚板块', '収束プレート', '수렴 판', 'Plaques convergentes'], ['Hai mảng tiến lại gần nhau. Một mảng có thể chìm bên dưới mảng kia tùy độ dày và mật độ.', 'Two plates move toward each other. One may subduct beneath the other depending on thickness and density.', '两个板块相向运动。根据厚度和密度，一个板块可能俯冲到另一个之下。', '二つのプレートが近づきます。厚さと密度に応じて、一方が他方の下に沈み込む場合があります.', '두 판이 서로 다가갑니다. 두께와 밀도에 따라 하나가 다른 판 아래로 가라앉을 수 있습니다.', 'Deux plaques se rapprochent ; l’une peut plonger sous l’autre selon leur épaisseur et leur densité.'], [.5,.57],[.08,.48,.84,.18]),
      subjectComponent('mountain', ['Dãy núi và đèn vòm', 'Mountain arc', '造山带', '山弧', '산악 호', 'Arc montagneux'], ['Sự nén, uốn và dày lên của vỏ tạo dãy núi. Khu vực đèn vòm thường đi kèm hoạt động magma sâu.', 'Crustal compression, folding, and thickening build mountains. An arc commonly accompanies deep magmatic activity.', '地壳压缩、褶皱和增厚形成山脉。造山带常伴随深部岩浆活动。', '地殻の圧縮、しわ、厚化で山ができ、深部のマグマ活動を伴うことが多いです.', '지각의 압축, 습곡, 두꺼워짐으로 산이 형성되며 깊은 마그마 활동을 동반하는 경우가 많습니다.', 'La compression, le plissement et l’épaississement crustaux bâtissent les montagnes ; un arc accompagne souvent l’activité magmatique profonde.'], [.49,.44],[.34,.4,.31,.2]),
      subjectComponent('slab', ['Mảng bị phép phân hạch', 'Subducting slab', '俯冲板块', '沈み込むプレート', '섭입 판', 'Plaque en subduction'], ['Mảng đặc hơn chìm vào manti, tạo vùng sâu và kéo phần còn lại của mảng theo sau.', 'The denser plate sinks into the mantle, forming a trench and pulling the rest of the plate behind it.', '密度较大的板块沉入地幔，形成海沟并牵引板块其余部分。', '密度の高いプレートがマントルへ沈み、海溝をつくって残りの部分を引っ張ります.', '밀도가 높은 판이 맨틀로 가라앉아 해구를 만들고 나머지 판을 끌어당깁니다.', 'La plaque plus dense plonge dans le manteau, forme une fosse et entraîne le reste de la plaque.'], [.6,.71],[.5,.55,.19,.32]),
      subjectComponent('magma', ['Magma tạo đèn vòm', 'Arc magma', '弧岩浆', '島弧マグマ', '호 마그마', 'Magma d’arc'], ['Nước và nhiệt từ mảng chìm làm giảm nhiệt độ nóng chảy của manti phía trên, tạo magma nổi lên.', 'Water and heat from the sinking plate lower the melting point of overlying mantle, generating rising magma.', '俯冲板块释放的水和热量降低上覆地幔的熔点，产生上升岩浆。', '沈み込むプレートの水と熱が上覆マントルの融点を下げ、上昇マグマを生みます.', '가라앉는 판의 물과 열이 덮인 맨틀의 녹는점을 낮춰 상승 마그마를 만듭니다.', 'L’eau et la chaleur de la plaque plongeante abaissent le point de fusion du manteau sus-jacent et produisent un magma ascendant.'], [.53,.76],[.43,.7,.2,.14])
    ],
    'divergent-plates': [
      subjectComponent('plates', ['Hai mảng phân kỳ', 'Diverging plates', '离散板块', '発散プレート', '발산 판', 'Plaques divergentes'], ['Hai mảng chuyển động ngược chiều, làm giãn nở và làm mỏng vỏ ở ranh giới giữa chúng.', 'Two plates move apart, stretching and thinning the crust along their shared boundary.', '两个板块反向运动，使共同边界处的地壳拉伸变薄。', '二つのプレートが離れ、境界の地殻を伸ばして薄くします.', '두 판이 반대로 움직여 경계의 지각을 늘이고 얇게 만듭니다.', 'Deux plaques s’écartent, étirant et amincissant la croûte le long de leur limite commune.'], [.5,.62],[.08,.53,.84,.18]),
      subjectComponent('magma', ['Đường dẫn magma', 'Magma conduit', '岩浆通道', 'マグマ通路', '마그마 통로', 'Conduit magmatique'], ['Magma từ manti dâng lên vùng giãn nở, cung cấp vật liệu cho vỏ đá mới được tạo thành.', 'Mantle magma rises into the extending region, supplying material for newly formed crust.', '地幔岩浆上升进入拉伸区，为新形成的地壳提供物质。', 'マントルのマグマが延長域へ上昇し、新しい地殻の物質を供給します.', '맨틀 마그마가 팽창 지역으로 올라와 새로 형성되는 지각에 물질을 공급합니다.', 'Le magma du manteau monte dans la zone d’extension et fournit la matière d’une nouvelle croûte.'], [.5,.675],[.47,.55,.06,.26]),
      subjectComponent('arrows', ['Chuyển động phân kỳ', 'Divergence motion', '离散运动', '発散運動', '발산 운동', 'Mouvement divergent'], ['Các mũi tên thể hiện tốc độ tách nhau của hai mảng. Tốc độ càng lớn, sản lượng magma và vỏ mới càng tăng.', 'Arrows show the plates’ separation rate. Faster divergence generally increases magma supply and new-crust production.', '箭头表示两板块的分离速度。速度越大，岩浆供给和新地壳生成通常越多。', '矢印はプレートの離れる速度を示します。速いほどマグマ供給と新しい地殻の生成が増えます.', '화살표는 판이 떨어지는 속도를 보여 줍니다. 빠를수록 마그마 공급과 새 지각 생성이 일반적으로 증가합니다.', 'Les flèches indiquent la vitesse d’écartement ; une divergence plus rapide augmente généralement l’apport magmatique et la croûte nouvelle.'], [.5,.45],[.25,.442,.5,.02]),
      subjectComponent('new-crust', ['Vỏ đá mới', 'New oceanic crust', '新洋壳', '新しい海洋地殻', '새 해양 지각', 'Nouvelle croûte océanique'], ['Magma nguội và đông đặc tại trục phân kỳ tạo đá basalt, thay thế vỏ bị kéo ra hai bên.', 'Magma cools and solidifies at the spreading axis, forming basalt that replaces crust pulled to either side.', '岩浆在扩张轴冷却凝固形成玄武岩，补充被拉向两侧的地壳。', 'マグマが拡大軸で冷えて固まり、両側へ引かれる地殻を玄武岩で置き換えます.', '마그마가 확대 축에서 식어 굳어 양쪽으로 이동하는 지각을 현무암으로 대체합니다.', 'Le magma refroidit et se solidifie à l’axe d’expansion, formant du basalte qui remplace la croûte entraînée de part et d’autre.'], [.5,.48],[.275,.43,.45,.1])
    ],
    'transform-fault': [
      subjectComponent('blocks', ['Hai khối đứt gãy', 'Fault blocks', '断层两侧岩块', '断層両側のブロック', '단층 양쪽 블록', 'Blocs de faille'], ['Hai khối đá trượt ngang qua nhau. Chúng không trực tiếp tạo hoặc tiêu diệt vỏ như ranh giới hội tụ hay phân kỳ.', 'Two rock blocks slide horizontally past each other. They do not directly create or destroy crust as convergent or divergent boundaries do.', '两个岩块相互水平错动，不像汇聚或离散边界那样直接生成或消减地壳。', '二つの岩塊が水平にずれます。収束・発散境界のように地殻を直接つくったり消したりしません.', '두 암석 블록이 수평으로 미끄러집니다. 수렴이나 발산 경계처럼 지각을 직접 만들거나 소멸시키지 않습니다.', 'Deux blocs glissent horizontalement l’un contre l’autre ; ils ne créent ni ne détruisent directement la croûte.'], [.5,.5],[.1,.21,.8,.57]),
      subjectComponent('fault', ['Mặt đứt gãy trượt bằng', 'Transform fault', '转换断层', 'トランスフォーム断層', '변환 단층', 'Faille transformante'], ['Ma sát làm kẹt ứng suất rồi giải phóng đột ngột thành trận động đất. Độ nhám và tốc độ trượt ảnh hưởng tích lũy ứng suất.', 'Friction locks stress until sudden release as an earthquake. Roughness and slip rate influence stress accumulation.', '摩擦锁积应力，随后突然释放形成地震。粗糙度和滑动速度影响应力积累。', '摩擦で応力が蓄積し、突然解放されて地震になります。粗さと滑り速度が蓄積に影響します.', '마찰로 응력이 쌓이다가 갑자기 방출되어 지진이 발생합니다. 거칠기와 미끄러짐 속도가 응력 축적에 영향을 줍니다.', 'Le frottement bloque les contraintes jusqu’à leur libération brutale en séisme ; rugosité et vitesse de glissement influencent l’accumulation.'], [.5,.5],[.146,.435,.708,.13]),
      subjectComponent('stress', ['Vùng tích lũy ứng suất', 'Stress accumulation', '应力积累区', '応力蓄積域', '응력 축적 구역', 'Zone d’accumulation des contraintes'], ['Độ giãn biến dạng tăng quanh mặt đứt gãy khi chuyển động bị kẹt. Phần năng lượng tích lũy có thể giải phóng khi trượt.', 'Strain builds around the locked fault. Stored elastic energy can be released when slip occurs.', '断层被锁定时周围变形增大。滑动时可能释放积累的弹性能。', '固着した断層の周囲で歪みが増えます。滑りが起きると蓄積された弾性エネルギーが解放されます.', '잠긴 단층 주변에서 변형이 커집니다. 미끄러짐이 발생하면 축적된 탄성 에너지가 방출될 수 있습니다.', 'La déformation augmente autour de la faille bloquée ; l’énergie élastique emmagasinée peut être libérée lors du glissement.'], [.5,.28],[.35,.16,.3,.18])
    ],
    'seismic-waves': [
      subjectComponent('focus', ['Nguồn địa chấn', 'Earthquake focus', '震源', '震源', '진원', 'Foyer sismique'], ['Điểm phát sinh đột ngột của trận địa chấn trong lòng đất. Vị trí và độ sâu ảnh hưởng cách sóng lan đến bề mặt.', 'The sudden earthquake source within Earth. Its location and depth affect how waves reach the surface.', '地震在地下突然发生的位置。震源位置和深度影响波到达地表的方式。', '地球内部で地震が突然始まる点です。位置と深さが波の地表到達に影響します.', '지구 내부에서 지진이 갑자기 시작되는 점입니다. 위치와 깊이가 파동이 표면에 도달하는 방식에 영향을 줍니다.', 'Point de départ brusque du séisme dans la Terre ; sa position et sa profondeur influencent la propagation des ondes.'], sim => [.27,.44 + clamp(srNum((sim.displayParams || sim.params)[0], .5), 0, 1) * .42],[.23,.4,.08,.08]),
      subjectComponent('p-wave', ['Sóng P', 'P waves', 'P 波', 'P 波', 'P파', 'Ondes P'], ['Sóng dọc nén và giãn, truyền được trong cả chất rắn, lỏng và khí. Thường có tốc độ lớn hơn sóng S.', 'Longitudinal compression and rarefaction waves travel through solids, liquids, and gases, generally faster than S waves.', '纵波由压缩和舒张组成，可在固、液、气中传播，通常比S波快。', '縦波は圧縮と伸長を伝え、固体・液体・気体を通ります。一般にS波より速いです.', '종파는 압축과 팽창을 전달하며 고체, 액체, 기체를 통과합니다. 일반적으로 S파보다 빠릅니다.', 'Ondes longitudinales de compression et dilatation, propagées dans les solides, liquides et gaz, généralement plus vite que les ondes S.'], sim => { const a = clamp(srNum((sim.displayParams || sim.params)[0], .5), 0, 1), phase = srFract(srNum(sim.visualTime, 0) * (.16 + .08 * a)); return [.27 + .65 * phase, .44 + a * .42]; },[.2,.35,.5,.3]),
      subjectComponent('s-wave', ['Sóng S', 'S waves', 'S 波', 'S 波', 'S파', 'Ondes S'], ['Sóng ngang chỉ truyền trong chất rắn. Lõi ngoài lỏng chặn sóng S, tạo vùng bóng đặc trưng.', 'Transverse shear waves travel only through solids. The liquid outer core blocks S waves, creating a characteristic shadow zone.', '横波只能在固体中传播。液态外核阻挡S波，形成特征阴影区。', '横波は固体だけを通ります。液体の外核がS波を遮り、特徴的な影の領域をつくります.', '횡파는 고체만 통과합니다. 액체 외핵이 S파를 막아 특징적인 그림자 구역을 만듭니다.', 'Ondes transversales de cisaillement, limitées aux solides ; le noyau externe liquide les bloque et crée une zone d’ombre.'], sim => { const a = clamp(srNum((sim.displayParams || sim.params)[0], .5), 0, 1), phase = srFract(srNum(sim.visualTime, 0) * (.16 + .08 * a)); return [.27 + .403 * phase, .44 + a * .42]; },[.2,.35,.45,.3]),
      subjectComponent('seismogram', ['Địa chấn ký', 'Seismogram', '地震记录', '地震記録', '지진 기록', 'Sismogramme'], ['Máy ghi biên độ sóng theo thời gian. Chênh lệch thời điểm tới giúp xác định khoảng cách tới nguồn địa chấn.', 'A station records wave amplitude over time. Arrival-time differences help estimate distance to the earthquake source.', '地震仪记录波幅随时间变化。到时差用于估算到震源的距离。', '機器が波の振幅を時間とともに記録します。到達時刻の差から震源までの距離を推定します.', '기계가 파동 진폭을 시간에 따라 기록합니다. 도착 시각 차이로 진원까지의 거리를 추정합니다.', 'Une station enregistre l’amplitude en fonction du temps ; les différences d’arrivée permettent d’estimer la distance au foyer.'], [.5,.805],[.12,.715,.76,.18])
    ],
    'volcano-viscosity': [
      subjectComponent('cone', ['Núi lửa', 'Volcanic cone', '火山锥', '火山錐', '화산체', 'Cône volcanique'], ['Cấu trúc tích tụ từ dung nham và vật liệu phun trào quanh một lỗ xả. Hình dạng phụ thuộc loại phun và độ nhớt magma.', 'Accumulated lava and erupted material around a vent. Shape depends on eruption style and magma viscosity.', '熔岩和喷出物围绕火山口堆积形成的结构。形态取决于喷发类型和岩浆黏度。', '溶岩と噴出物が火口の周囲に積もった構造です。形は噴火様式とマグマの粘度で決まります.', '용암과 분출물이 분화구 주위에 쌓인 구조입니다. 형태는 분화 양식과 마그마 점도에 따라 달라집니다.', 'Structure accumulée de lave et de produits éruptifs autour d’une bouche ; sa forme dépend du type d’éruption et de la viscosité.'], [.43,.28],[.13,.28,.6,.45]),
      subjectComponent('chamber', ['Buồng magma', 'Magma chamber', '岩浆房', 'マグマだまり', '마그마굴', 'Chambre magmatique'], ['Khu vực chứa magma dưới núi lửa. Khí hòa tan và áp suất tăng có thể thúc đẩy magma di chuyển lên lỗ phun.', 'A subsurface magma reservoir. Dissolved gas and rising pressure can drive magma toward the vent.', '火山下方的岩浆储库。溶解气体和压力升高可推动岩浆向喷口运动。', '火山の下のマグマ貯留層です。溶存ガスと圧力上昇がマグマを火口へ押し上げます.', '화산 아래의 마그마 저장 공간입니다. 용존 가스와 압력 상승이 마그마를 분화구로 밀어 올립니다.', 'Réservoir souterrain de magma ; les gaz dissous et la montée en pression peuvent pousser le magma vers la bouche.'], [.43,.72],[.36,.66,.14,.12]),
      subjectComponent('plume', ['Mây phun và tro', 'Eruption plume', '喷发柱', '噴煙柱', '분출 기둥', 'Panache éruptif'], ['Khí, tro và vật liệu phun lên khí quyển. Độ cao và hình dạng phụ thuộc năng lượng phun và khí quyển.', 'Gas, ash, and erupted material rise into the atmosphere. Height and shape depend on eruption energy and atmospheric conditions.', '气体、火山灰和喷出物进入大气。高度和形态取决于喷发能量及大气条件。', 'ガス、灰、噴出物が大気へ上昇します。高さと形は噴火エネルギーと大気条件で決まります.', '가스, 화산재, 분출물이 대기로 올라갑니다. 높이와 형태는 분화 에너지와 대기 조건에 따라 달라집니다.', 'Gaz, cendres et matériaux éruptifs montent dans l’atmosphère ; hauteur et forme dépendent de l’énergie et des conditions atmosphériques.'], [.43,.15],[.35,.02,.16,.26]),
      subjectComponent('lava', ['Dòng dung nham', 'Lava flow', '熔岩流', '溶岩流', '용암류', 'Coulée de lave'], ['Magma thoát ra bề mặt trở thành dung nham. Độ nhớt cao tạo dòng chậm và dày; độ nhớt thấp cho dòng nhanh và mỏng.', 'Magma emerging at the surface becomes lava. High viscosity produces slow, thick flows; low viscosity allows faster, thinner flows.', '岩浆出露地表成为熔岩。高黏度形成慢而厚的流，低黏度形成快而薄的流。', '地表に出たマグマが溶岩になります。粘度が高いと遅く厚い流れ、低いと速く薄い流れになります.', '지표로 나온 마그마가 용암이 됩니다. 점도가 높으면 느리고 두꺼운 흐름, 낮으면 빠르고 얇은 흐름이 됩니다.', 'Le magma devenu lave en surface : une viscosité élevée donne des coulées lentes et épaisses, une faible viscosité des coulées plus rapides et minces.'], [.56,.53],[.4,.3,.34,.48])
    ],
    'greenhouse-balance': [
      subjectComponent('sun', ['Mặt Trời', 'Sun', '太阳', '太陽', '태양', 'Soleil'], ['Nguồn năng lượng bức xạ chủ yếu ở dạng khả kiến và tử ngoại. Một phần ánh sáng bị khí quyển phản xạ hoặc hấp thụ.', 'The main energy source, emitting mostly visible and ultraviolet radiation. The atmosphere reflects or absorbs part of it.', '主要能源，以可见光和紫外辐射为主。大气反射或吸收其中一部分。', '主なエネルギー源で、主に可視光と紫外線を放出します。大気が一部を反射・吸収します.', '주요 에너지원으로 주로 가시광선과 자외선을 방출합니다. 대기가 일부를 반사하거나 흡수합니다.', 'Principale source d’énergie, surtout visible et ultraviolette ; l’atmosphère en réfléchit ou absorbe une partie.'], [.14,.2],[.1,.16,.08,.08]),
      subjectComponent('incoming', ['Bức xạ mặt trời tới', 'Incoming solar radiation', '入射太阳辐射', '入射太陽放射', '입력 태양 복사', 'Rayonnement solaire incident'], ['Một phần ánh sáng tới bề mặt và làm nóng đất, đại dương. Phần còn lại bị phản xạ hoặc hấp thụ trên đường đi.', 'Part of the sunlight reaches and warms land and oceans; the rest is reflected or absorbed along the way.', '部分阳光到达并加热陆地和海洋，其余在传播过程中被反射或吸收。', '太陽光の一部が陸と海を加熱し、残りは途中で反射・吸収されます.', '태양광의 일부가 육지와 바다를 데우고 나머지는 이동 중 반사되거나 흡수됩니다.', 'Une partie de la lumière solaire chauffe les terres et les océans ; le reste est réfléchi ou absorbé en route.'], [.3,.4],[.16,.25,.28,.3]),
      subjectComponent('earth', ['Bề mặt Trái Đất', 'Earth’s surface', '地球表面', '地球表面', '지구 표면', 'Surface terrestre'], ['Bề mặt hấp thụ năng lượng rồi phát bức xạ hồng ngoại dài hơn. Nhiệt độ phụ thuộc cân bằng năng lượng vào và ra.', 'The surface absorbs energy and emits longer-wavelength infrared radiation. Temperature follows the energy balance.', '地表吸收能量后发射波长更长的红外辐射。温度取决于能量收支平衡。', '表面がエネルギーを吸収し、より長い波長の赤外線を放出します。温度はエネルギーバランスで決まります.', '표면이 에너지를 흡수하고 더 긴 파장의 적외선을 방출합니다. 온도는 에너지 수지에 따라 결정됩니다.', 'La surface absorbe l’énergie et émet un infrarouge de plus grande longueur d’onde ; la température suit le bilan énergétique.'], [.5,.74],[.41,.65,.18,.18]),
      subjectComponent('ghg', ['Khí nhà kính và hồng ngoại', 'Greenhouse gases and infrared', '温室气体与红外辐射', '温室効果ガスと赤外線', '온실가스와 적외선', 'Gaz à effet de serre et infrarouge'], ['Khí như CO₂, CH₄ và hơi nước hấp thụ và tái phát hồng ngoại, làm chậm thoát nhiệt. Hiệu ứng tự nhiên duy trì khí hậu ấm hơn.', 'Gases such as CO₂, CH₄, and water vapor absorb and re-emit infrared, slowing heat loss. The natural effect keeps climate warmer.', 'CO₂、CH₄和水汽等气体吸收并再发射红外辐射，减慢散热。自然效应使气候更温暖。', 'CO₂、CH₄、水蒸気などが赤外線を吸収・再放出し、放熱を遅くします。自然効果が気候を温暖に保ちます.', 'CO₂, CH₄, 수증기 등이 적외선을 흡수하고 재방출해 열 손실을 늦춥니다. 자연 효과가 기후를 따뜻하게 유지합니다.', 'Les gaz comme CO₂, CH₄ et la vapeur d’eau absorbent et réémettent l’infrarouge, ralentissant la perte de chaleur ; l’effet naturel maintient un climat plus chaud.'], [.5,.58],[.36,.46,.28,.26])
    ],
    'carbon-cycle': [
      subjectComponent('atmosphere', ['Khí quyển', 'Atmosphere', '大气', '大気', '대기', 'Atmosphère'], ['Kho chứa CO₂ và CH₄ ở dạng khí. Trao đổi với sinh quyển, đại dương và đất qua quang hợp, hô hấp và hòa tan.', 'The reservoir of gaseous CO₂ and CH₄. It exchanges with biosphere, ocean, and soil through photosynthesis, respiration, and dissolution.', '储存气态CO₂和CH₄的库，通过光合作用、呼吸和溶解与生物圈、海洋及土壤交换。', '気体のCO₂とCH₄の貯留庫です。光合成、呼吸、溶解で生物圏・海洋・土壌と交換します.', '기체 CO₂와 CH₄의 저장고입니다. 광합성, 호흡, 용해를 통해 생물권, 바다, 토양과 교환합니다.', 'Réservoir de CO₂ et CH₄ gazeux ; il échange avec la biosphère, l’océan et le sol par photosynthèse, respiration et dissolution.'], [.5,.2],[.44,.14,.12,.12]),
      subjectComponent('biosphere', ['Sinh quyển', 'Biosphere', '生物圈', '生物圏', '생물권', 'Biosphère'], ['Sinh vật lấy carbon để tạo chất hữu cơ. Quang hợp loại CO₂; hô hấp và phân hủy trả carbon về môi trường.', 'Organisms use carbon to build organic matter. Photosynthesis removes CO₂; respiration and decomposition return carbon.', '生物利用碳构建有机物。光合作用吸收CO₂，呼吸和分解将碳返还环境。', '生物が炭素で有機物をつくります。光合成はCO₂を除き、呼吸と分解で環境へ戻します.', '생물은 탄소로 유기물을 만듭니다. 광합성은 CO₂를 제거하고 호흡과 분해로 탄소를 환경에 돌려줍니다.', 'Les organismes utilisent le carbone pour produire de la matière organique ; photosynthèse, respiration et décomposition assurent les échanges.'], [.78,.4],[.72,.34,.12,.12]),
      subjectComponent('ocean', ['Đại dương', 'Ocean', '海洋', '海洋', '해양', 'Océan'], ['Giải phóng CO₂ và chứa carbon hòa tan, chất hữu cơ và carbonate. Trao đổi khí quyển diễn ra chậm nhưng quy mô lớn.', 'Exchanges CO₂ with the atmosphere and stores dissolved carbon, organic matter, and carbonates. Gas exchange is slow but large-scale.', '与大气交换CO₂，并储存溶解碳、有机物和碳酸盐。气体交换较慢但规模巨大。', '大気とCO₂を交換し、溶存炭素、有機物、炭酸塩を蓄えます。ガス交換は遅いが大規模です.', '대기와 CO₂를 교환하고 용존 탄소, 유기물, 탄산염을 저장합니다. 기체 교환은 느리지만 규모가 큽니다.', 'Échange le CO₂ avec l’atmosphère et stocke carbone dissous, matière organique et carbonates ; les échanges gazeux sont lents mais étendus.'], [.18,.4],[.12,.34,.12,.12]),
      subjectComponent('fossil', ['Đất và nhiên liệu hóa thạch', 'Soil and fossil fuels', '土壤与化石燃料', '土壌と化石燃料', '토양과 화석 연료', 'Sols et combustibles fossiles'], ['Đất tích trữ carbon hữu cơ; trầm tích và vỏ sống có thể hình thành kho nhiên liệu hóa thạch. Đốt nhiên liệu chuyển carbon lâu dài vào khí quyển.', 'Soil stores organic carbon; sediments and burial can form long-term fossil-fuel reservoirs. Burning transfers stored carbon to the atmosphere.', '土壤储存有机碳；沉积和埋藏可形成长期化石燃料库。燃烧将储存碳转移到大气。', '土壌は有機炭素を蓄え、堆積と埋没で長期的な化石燃料ができます。燃焼で蓄積炭素が大気へ移ります.', '토양은 유기 탄소를 저장하며 퇴적과 매장으로 장기 화석 연료가 형성됩니다. 연소 시 저장 탄소가 대기로 이동합니다.', 'Les sols stockent le carbone organique ; sédimentation et enfouissement forment des réserves fossiles. La combustion restitue ce carbone à l’atmosphère.'], [.48,.73],[.32,.69,.32,.1])
    ],
    'surface-currents': [
      subjectComponent('northwest', ['Xoáy thuận Bắc bán cầu trái', 'Northern gyre, left', '北半球左侧环流', '北半球左側の環流', '북반구 왼쪽 환류', 'Gyre nord, gauche'], ['Dòng biển mặt được gió thương nghiệp và hiệu ứng Coriolis làm xoáy thuận chiều kim đồng hồ ở Bắc bán cầu.', 'Surface currents driven by trade winds and Coriolis form a clockwise subtropical gyre in the Northern Hemisphere.', '信风和科里奥利效应使北半球副热带环流呈顺时针旋转。', '貿易風とコリオリ効果により、北半球の亜熱帯環流は時計回りになります.', '무역풍과 코리올리 효과로 북반구 아열대 환류는 시계 방향으로 회전합니다.', 'Les alizés et l’effet Coriolis produisent un gyre subtropical tournant dans le sens horaire dans l’hémisphère nord.'], [.416,.359],[.34,.27,.152,.179]),
      subjectComponent('northeast', ['Xoáy thuận Bắc bán cầu phải', 'Northern gyre, right', '北半球右侧环流', '北半球右側の環流', '북반구 오른쪽 환류', 'Gyre nord, droite'], ['Dòng hải lưu kết nối các xoáy thuận Bắc bán cầu, vận chuyển nhiệt và ảnh hưởng khí hậu vùng ven biển.', 'Ocean circulation links Northern Hemisphere gyres, transports heat, and influences coastal climate.', '海洋环流连接北半球各环流，输送热量并影响沿海气候。', '海洋循環が北半球の環流をつなぎ、熱を運んで沿岸気候に影響します.', '해양 순환이 북반구 환류를 연결하고 열을 운반하며 연안 기후에 영향을 줍니다.', 'La circulation océanique relie les gyres nord et transporte la chaleur, influençant le climat côtier.'], [.614,.359],[.538,.27,.152,.179]),
      subjectComponent('southwest', ['Xoáy nghịch Nam bán cầu trái', 'Southern gyre, left', '南半球左侧环流', '南半球左側の環流', '남반구 왼쪽 환류', 'Gyre sud, gauche'], ['Ở Nam bán cầu, Coriolis làm các xoáy thuận chủ yếu xoay ngược chiều kim đồng hồ, phân bố lại nhiệt và chất dinh dưỡng.', 'In the Southern Hemisphere, Coriolis makes subtropical gyres mainly counterclockwise, redistributing heat and nutrients.', '南半球受科里奥利效应影响，副热带环流主要逆时针旋转，重新分配热量和营养盐。', '南半球ではコリオリ効果で亜熱帯環流は主に反時計回りになり、熱と栄養塩を再分配します.', '남반구에서는 코리올리 효과로 아열대 환류가 주로 반시계 방향으로 돌며 열과 영양염을 재분배합니다.', 'Dans l’hémisphère sud, Coriolis fait tourner les gyres subtropicaux surtout dans le sens antihoraire, redistribuant chaleur et nutriments.'], [.416,.628],[.34,.538,.152,.179]),
      subjectComponent('southeast', ['Xoáy nghịch Nam bán cầu phải', 'Southern gyre, right', '南半球右侧环流', '南半球右側の環流', '남반구 오른쪽 환류', 'Gyre sud, droite'], ['Một hệ hải lưu bề mặt rộng, chịu ảnh hưởng gió và địa hình. Nó tham gia phân bố nhiệt toàn cầu và vận chuyển vật chất nổi.', 'A broad surface-current system shaped by winds and geography. It participates in global heat distribution and transports floating material.', '受风和地理格局影响的广阔表层流系统，参与全球热量分配并输送漂浮物质。', '風と地理に左右される広い表層流系で、全球の熱分配や浮遊物質の輸送に関与します.', '바람과 지리에 형성된 넓은 표층류로 전 지구 열 분배와 부유 물질 이동에 참여합니다.', 'Vaste système de courants de surface modelé par les vents et la géographie ; il participe à la répartition globale de la chaleur.'], [.614,.628],[.538,.538,.152,.179])
    ],
    'thermohaline-circulation': [
      subjectComponent('warm', ['Dòng ấm bề mặt', 'Warm surface current', '暖表层流', '暖かい表層流', '따뜻한 표층류', 'Courant chaud de surface'], ['Nước ấm và ít mặn hơn di chuyển ở tầng trên. Nhiệt độ và độ mặn cùng quyết định mật độ, nhờ đó chi phối dòng sâu.', 'Warmer, less saline water moves near the surface. Temperature and salinity jointly set density and drive deep circulation.', '较暖、盐度较低的水在上层运动。温度和盐度共同决定密度，从而驱动深部环流。', '暖かく塩分の低い水が上層を流れます。温度と塩分が密度を決め、深層循環を駆動します.', '따뜻하고 염분이 낮은 물이 표면 가까이 흐릅니다. 온도와 염분이 밀도를 정해 깊은 순환을 구동합니다.', 'Une eau plus chaude et moins salée circule près de la surface ; température et salinité déterminent la densité et la circulation profonde.'], [.49,.32],[.257,.295,.471,.045]),
      subjectComponent('cold', ['Dòng lạnh đại dương sâu', 'Cold deep return', '冷深层回流', '冷たい深層戻り流', '차가운 심층 귀환류', 'Retour froid profond'], ['Nước lạnh và mặn hơn có mật độ cao, chìm xuống và trôi về vùng nhiệt đới. Vòng tuần hoàn này kéo dài hàng trăm đến hàng nghìn năm.', 'Colder, saltier, denser water sinks and flows toward lower latitudes. A journey may last hundreds to thousands of years.', '较冷、较咸且密度高的水下沉并流向低纬度，旅程可持续数百至数千年。', '冷たく塩分が多く密度の高い水が沈み低緯度へ流れます。移動は数百年から数千年かかります.', '차갑고 짜고 밀도가 높은 물이 가라앉아 저위도로 흐릅니다. 여정은 수백 년에서 수천 년이 걸립니다.', 'L’eau plus froide, salée et dense coule vers les basses latitudes ; le trajet peut durer de quelques centaines à quelques milliers d’années.'], [.55,.66],[.242,.487,.517,.218]),
      subjectComponent('downwelling', ['Vùng nước chìm xuống', 'Deep-water formation', '深水形成区', '深層水形成域', '심층수 형성 구역', 'Zone de formation d’eau profonde'], ['Làm lạnh mạnh và tăng độ mặn làm nước đủ đặc để chìm. Quá trình này cung cấp nước đáy cho băng chuyền hải lưu sâu.', 'Strong cooling and salinity increase make water dense enough to sink, supplying bottom water to the global overturning circulation.', '强烈降温和盐度增加使水密度增大而下沉，为全球翻转环流提供底层水。', '強い冷却と塩分増加で水が十分高密度になり、沈んで全球の深層循環を供給します.', '강한 냉각과 염분 증가로 물이 충분히 밀도가 높아져 가라앉고 전 지구 심층 순환에 물을 공급합니다.', 'Un fort refroidissement et l’augmentation de salinité rendent l’eau assez dense pour couler et alimenter la circulation de retournement globale.'], [.73,.53],[.686,.34,.065,.384])
    ],
    'enso': [
      subjectComponent('anomaly', ['Bất thường nhiệt độ Thái Bình Dương', 'Pacific temperature anomaly', '太平洋温度异常', '太平洋の温度偏差', '태평양 온도 이상', 'Anomalie de température du Pacifique'], ['El Niño làm vùng Trung Thái Bình Dương ấm bất thường; La Niña làm vùng Tây ấm hơn và vùng Trung - Đông lạnh hơn. Trạng thái phân bố lại nhiệt và mưa.', 'El Niño warms the central equatorial Pacific abnormally; La Niña favors warmer west and cooler central-east waters, redistributing heat and rainfall.', '厄尔尼诺使赤道中东太平洋异常变暖；拉尼娜使西部更暖、中东部更冷，重新分配热量和降雨。', 'エルニーニョは赤道中部太平洋を異常に暖め、ラニーニャは西部を暖かく中東部を冷たくして熱と雨を再分配します.', '엘니뇨는 적도 중부 태평양을 비정상적으로 따뜻하게 하고 라니냐는 서부를 따뜻하게, 중동부를 차갑게 해 열과 비를 재분배합니다.', 'El Niño réchauffe anormalement le Pacifique équatorial central ; La Niña favorise un ouest plus chaud et un centre-est plus frais, redistribuant chaleur et pluies.'], [.5,.42],[.12,.2,.76,.6]),
      subjectComponent('trades', ['Gió mậu dịch', 'Trade winds', '信风', '貿易風', '무역풍', 'Alizés'], ['Gió thổi từ đông sang tây gần xích đạo. Khi suy yếu trong El Niño, nước ấm dịch chuyển về phía đông và đối lưu khí quyển thay đổi.', 'Easterly winds blow westward near the equator. Weakening during El Niño shifts warm water eastward and alters atmospheric convection.', '信风在赤道附近自东向西吹。厄尔尼诺期间减弱，使暖水东移并改变大气对流。', '赤道付近で東から西へ吹く風です。エルニーニョで弱まると暖水が東へ移り大気対流が変わります.', '적도 근처에서 동에서 서로 부는 바람입니다. 엘니뇨 중 약해지면 따뜻한 물이 동쪽으로 이동하고 대류가 달라집니다.', 'Vents d’est soufflant vers l’ouest près de l’équateur ; leur affaiblissement pendant El Niño déplace l’eau chaude vers l’est et modifie la convection.'], [.59,.4],[.43,.31,.32,.25]),
      subjectComponent('thermocline', ['Tầng nhiệt chuyển tiếp', 'Thermocline', '温跃层', '温度躍層', '온도약층', 'Thermocline'], ['Ranh giới nước ấm ở trên và nước lạnh ở dưới. Gió mậu dịch và bất thường El Niño làm thay đổi độ dốc và độ sâu của nó.', 'Boundary between warm surface water and cooler deep water. Trade winds and El Niño alter its slope and depth.', '上层暖水与下层冷水之间的边界。信风和厄尔尼诺会改变其坡度和深度。', '暖い表層水と冷たい深層水の境界です。貿易風とエルニーニョが傾きと深さを変えます.', '따뜻한 표층수와 차가운 심층수의 경계입니다. 무역풍과 엘니뇨가 경사와 깊이를 바꿉니다.', 'Limite entre eau chaude de surface et eau profonde plus froide ; alizés et El Niño modifient sa pente et sa profondeur.'], [.5,.55],[.12,.46,.76,.18])
    ],
    'ozone-uv': [
      subjectComponent('earth', ['Bề mặt Trái Đất', 'Earth’s surface', '地球表面', '地球表面', '지구 표면', 'Surface terrestre'], ['Bề mặt nhận bức xạ Mặt Trời và phát hồng ngoại. Độ dày và thành phần khí quyển ảnh hưởng lượng UV tới mặt đất.', 'Earth’s surface receives solar radiation and emits infrared. Atmospheric thickness and composition affect UV reaching the ground.', '地球表面接收太阳辐射并发射红外线。大气厚度和成分影响到达地面的紫外辐射。', '地球表面は太陽放射を受け、赤外線を放出します。大気の厚さと組成が地表に届くUVに影響します.', '지구 표면은 태양 복사를 받고 적외선을 방출합니다. 대기 두께와 구성이 지면에 도달하는 자외선에 영향을 줍니다.', 'La surface terrestre reçoit le rayonnement solaire et émet de l’infrarouge ; l’épaisseur et la composition de l’atmosphère modulent les UV au sol.'], [.43,.73],[.34,.64,.18,.18]),
      subjectComponent('ozone', ['Tầng ozon', 'Ozone layer', '臭氧层', 'オゾン層', '오존층', 'Couche d’ozone'], ['Ozon phân tán trong tầng khí quyển, hấp thụ phần lớn UV-B và UV-C nguy hiểm. Ozon không phải một lớp đặc biệt hoàn toàn tách biệt.', 'Ozone dispersed through the atmosphere absorbs most harmful UV-B and UV-C. It is not a completely separate solid layer.', '臭氧分散在大气中，吸收大部分有害的UV-B和UV-C，并非完全独立的实体层。', 'オゾンは大気中に分散し、有害なUV-BとUV-Cの大部分を吸収します。独立した固体層ではありません.', '오존은 대기 중에 퍼져 유해한 UV-B와 UV-C 대부분을 흡수합니다. 완전히 분리된 고체층은 아닙니다.', 'L’ozone dispersé dans l’atmosphère absorbe l’essentiel des UV-B et UV-C nocifs ; ce n’est pas une couche solide séparée.'], [.43,.53],[.32,.34,.22,.38]),
      subjectComponent('uv', ['Bức xạ UV', 'Ultraviolet radiation', '紫外辐射', '紫外線', '자외선', 'Rayonnement ultraviolet'], ['Mặt Trời phát ra UVA, UVB và UVC. Ozon lọc mạnh UVB/UVC, còn UVA phần lớn tới bề mặt và vẫn cần biện pháp bảo vệ.', 'The Sun emits UVA, UVB, and UVC. Ozone strongly filters UVB/UVC, while much UVA reaches the surface and still requires protection.', '太阳发射UVA、UVB和UVC。臭氧强烈过滤UVB/UVC，而大部分UVA到达地表，仍需防护。', '太陽はUVA、UVB、UVCを出します。オゾンはUVB/UVCを強く除き、UVAの多くは地表へ届くため保護が必要です.', '태양은 UVA, UVB, UVC를 방출합니다. 오존은 UVB/UVC를 강하게 걸러내고 UVA 대부분은 지표에 도달하므로 보호가 필요합니다.', 'Le Soleil émet UVA, UVB et UVC ; l’ozone filtre fortement UVB/UVC, mais une grande partie des UVA atteint le sol et exige une protection.'], [.43,.28],[.34,.08,.18,.55])
    ],
    'water-cycle': [
      subjectComponent('ocean', ['Đại dương', 'Ocean', '海洋', '海洋', '해양', 'Océan'], ['Kho nước lớn nhất của Trái Đất, cung cấp phần lớn hơi nước cho khí quyển qua bốc hơi và trao đổi nhiệt.', 'Earth’s largest water reservoir, supplying most atmospheric water vapor through evaporation and exchanging heat.', '地球最大的水库，通过蒸发为大气提供大部分水汽并交换热量。', '地球最大の貯水庫で、蒸発によって大気の水蒸気の大部分を供給し熱を交換します.', '지구 최대의 저수지로 증발을 통해 대기 수증기 대부분을 공급하고 열을 교환합니다.', 'Le plus grand réservoir d’eau terrestre ; il fournit l’essentiel de la vapeur atmosphérique par évaporation et échange de la chaleur.'], [.76,.845],[.52,.69,.48,.31]),
      subjectComponent('evaporation', ['Bốc hơi', 'Evaporation', '蒸发', '蒸発', '증발', 'Évaporation'], ['Nước chuyển từ lỏng sang hơi nhờ năng lượng Mặt Trời. Nhiệt độ, gió và độ ẩm ảnh hưởng tốc độ bốc hơi.', 'Water changes from liquid to vapor using solar energy. Temperature, wind, and humidity affect evaporation rate.', '水利用太阳能由液态变为气态。温度、风和湿度影响蒸发速率。', '水が太陽エネルギーで液体から気体へ変わります。温度、風、湿度が蒸発速度に影響します.', '물이 태양 에너지를 이용해 액체에서 기체로 변합니다. 온도, 바람, 습도가 증발 속도에 영향을 줍니다.', 'L’eau passe de l’état liquide à la vapeur grâce à l’énergie solaire ; température, vent et humidité modulent le taux d’évaporation.'], [.72,.5],[.545,.3,.36,.39]),
      subjectComponent('cloud', ['Mây và mưa', 'Cloud and rain', '云与降水', '雲と降水', '구름과 강수', 'Nuage et précipitations'], ['Hơi nước nguội ngưng tụ quanh hạt mịn; giọt hoặc tinh thể lớn dần rồi rơi. Vận chuyển khí quyển phân bố hơi nước.', 'Vapor condenses on tiny particles; droplets or crystals grow and fall. Atmospheric transport redistributes moisture.', '水汽在微粒上冷却凝结，水滴或冰晶增大后降落。大气输送重新分配水汽。', '水蒸気が微粒子上で冷えて凝縮し、滴や結晶が成長して降ります。大気輸送が水分を再分配します.', '수증기가 미세 입자에서 식어 응결되고 물방울이나 얼음 결정이 커져 내립니다. 대기 이동이 수분을 재분배합니다.', 'La vapeur se condense sur des particules ; gouttelettes ou cristaux grossissent puis tombent, tandis que les transports atmosphériques redistribuent l’humidité.'], [.6,.35],[.38,.19,.44,.3]),
      subjectComponent('runoff', ['Dòng chảy bề mặt', 'Surface runoff', '地表径流', '地表流出', '지표 유출', 'Ruissellement de surface'], ['Nước mưa hoặc nước tan chảy chảy theo địa hình về sông, hồ và đại dương. Thấm vào đất cũng bổ sung nước ngầm.', 'Rain or meltwater follows terrain to rivers, lakes, and oceans. Infiltration also replenishes groundwater.', '雨水或融水沿地形流入河流、湖泊和海洋，下渗则补给地下水。', '雨や融雪が地形に沿って川、湖、海へ流れます。浸透は地下水を補給します.', '비나 융설수가 지형을 따라 강, 호수, 바다로 흐릅니다. 침투는 지하수를 보충합니다.', 'La pluie ou la neige fondue suit le relief vers rivières, lacs et océans ; l’infiltration recharge aussi les eaux souterraines.'], [.4,.625],[.288,.558,.235,.135])
    ],
    'magnetic-field': [
      subjectComponent('earth', ['Lõi ngoài Trái Đất', 'Earth’s outer core', '地球外核', '地球の外核', '지구 외핵', 'Noyau externe terrestre'], ['Sắt và niken lỏng dẫn điện chuyển động theo quyển, tạo dòng điện. Sự kết hợp dòng điện và quyển góp phần duy trì hiệu ứng dynamo.', 'Conducting liquid iron-nickel moves through convection, generating electric currents. Currents and rotation sustain the geodynamo.', '导电流体铁镍通过对流运动产生电流，电流与自转共同维持地球发电机效应。', '導電性の液体鉄・ニッケルが対流で動き、電流をつくります。電流と自転が地球ダイナモを維持します.', '전도성 액체 철-니켈이 대류로 움직여 전류를 만듭니다. 전류와 자전이 지구 다이너모를 유지합니다.', 'Le fer-nickel liquide conducteur se déplace par convection et produit des courants ; courants et rotation entretiennent la géodynamo.'], [.58,.55],[.51,.48,.14,.14],'outerCore',.78),
      subjectComponent('field', ['Đường sức từ trường', 'Magnetic field lines', '磁场线', '磁場の力線', '자기장 선', 'Lignes de champ magnétique'], ['Các đường sức mô tả hướng và cường độ từ trường xấp xỉ. Từ trường tương tác với gió Mặt Trời và định hướng la bàn.', 'Field lines represent field direction and relative strength. The field interacts with solar wind and guides a compass needle.', '磁场线表示磁场方向和相对强弱。磁场与太阳风相互作用并引导指南针。', '力線は磁場の向きと相対的な強さを示します。太陽風と相互作用し、方位磁針を誘導します.', '자기장 선은 자기장 방향과 상대적 세기를 보여 줍니다. 태양풍과 상호작용하고 나침반 바늘을 안내합니다.', 'Les lignes représentent la direction et l’intensité relative du champ ; il interagit avec le vent solaire et oriente l’aiguille d’une boussole.'], [.58,.4],[.4,.2,.36,.45],'field',.72),
      subjectComponent('solar-wind', ['Gió Mặt Trời', 'Solar wind', '太阳风', '太陽風', '태양풍', 'Vent solaire'], ['Dòng hạt mang điện phát từ Mặt Trời bị từ trường làm lệch. Phần lớn bị chặn trước khi xâm nhập sâu vào khí quyển.', 'A stream of charged particles from the Sun deflected by the magnetic field. Most is diverted before penetrating deep into the atmosphere.', '太阳发出的带电粒子流受磁场偏转，大部分在深入大气前被阻挡。', '太陽からの荷電粒子流が磁場で曲げられます。大部分は大気深部へ入る前にそらされます.', '태양에서 나온 대전 입자 흐름이 자기장에 휘어집니다. 대부분은 대기 깊이 들어가기 전에 차단됩니다.', 'Flux de particules chargées du Soleil dévié par le champ magnétique ; l’essentiel est détourné avant de pénétrer profondément dans l’atmosphère.'], [.17,.5],[.05,.2,.22,.5])
    ]
  };
  if (typeof PHYSICS_COMPONENTS !== 'undefined') Object.assign(SUBJECT_COMPONENTS, PHYSICS_COMPONENTS);
  if (typeof BIOLOGY_COMPONENTS !== 'undefined') Object.assign(SUBJECT_COMPONENTS, BIOLOGY_COMPONENTS);

  [
    'mantle-convection', 'convergent-plates', 'divergent-plates', 'transform-fault', 'seismic-waves', 'volcano-viscosity', 'greenhouse-balance', 'carbon-cycle', 'surface-currents', 'thermohaline-circulation', 'enso', 'ozone-uv', 'water-cycle',
    ...(typeof PHYSICS_LESSONS !== 'undefined' ? PHYSICS_LESSONS.map(item => item.id) : []),
    ...(typeof BIOLOGY_LESSONS !== 'undefined' ? BIOLOGY_LESSONS.map(item => item.id) : [])
  ].forEach(id => {
    (SUBJECT_COMPONENTS[id] || []).forEach(component => {
      if (!component.sceneKey) component.sceneKey = component.key;
    });
  });

  function subjectComponentList(subject){
    const lesson = subjectLesson(subject);
    return lesson ? SUBJECT_COMPONENTS[lesson.id] || [] : [];
  }

  function subjectComponentZoom(component){
    return clamp(1.12 + srNum(component?.zoom, .72) * .45, 1.18, 1.5);
  }

  function subjectComponentAnchor(component, sim){
    const anchor = typeof component.anchor === 'function' ? component.anchor(sim) : component.anchor;
    return Array.isArray(anchor) ? anchor : [.5, .5];
  }

  function ensureSubjectComponentUI(subject){
    const canvas = document.querySelector(`#${subject}Canvas`);
    const stage = canvas?.closest('.subject-canvas-stage');
    const components = subjectComponentList(subject);
    if (!stage) return null;
    if (!components.length){
      stage.querySelector('[data-component-ui]')?.remove();
      return null;
    }
    let ui = stage.querySelector('[data-component-ui]');
    if (!ui){
      ui = document.createElement('div');
      ui.className = 'subject-component-layer';
      ui.dataset.componentUi = '';
      ui.innerHTML = '<svg class="subject-component-leaders" data-component-leaders aria-hidden="true"></svg><div data-component-buttons></div><aside class="subject-component-card" data-component-card hidden><div class="subject-component-card-head"><h4 data-component-title></h4><button class="subject-component-card-close" type="button" data-component-close aria-label="Close">×</button></div><p data-component-text></p><div class="subject-component-card-foot"><span data-component-kicker></span><button class="subject-component-overview" type="button" data-component-overview></button></div></aside>';
      stage.appendChild(ui);
      ui.querySelector('[data-component-close]').addEventListener('click', event => {
        event.stopPropagation();
        overviewSubjectComponent(subject);
        sound.click();
      });
      ui.querySelector('[data-component-overview]').addEventListener('click', event => {
        event.stopPropagation();
        overviewSubjectComponent(subject);
        sound.click();
      });
      ui._entries = [];
    }
    const lesson = subjectLesson(subject);
    if (ui.dataset.lesson !== lesson?.id){
      ui.dataset.lesson = lesson?.id || '';
      ui.querySelector('[data-component-buttons]').replaceChildren();
      const leaders = ui.querySelector('[data-component-leaders]');
      leaders.replaceChildren();
      ui._entries = components.map(component => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'subject-component-label';
        button.dataset.componentKey = component.key;
        button.addEventListener('click', event => {
          event.stopPropagation();
          selectSubjectComponent(subject, component.key);
          sound.click();
        });
        ui.querySelector('[data-component-buttons]').appendChild(button);
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        group.dataset.componentLeader = component.key;
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const marker = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        marker.setAttribute('r', '3');
        const focus = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        focus.setAttribute('r', '11');
        focus.setAttribute('class', 'subject-component-focus');
        group.append(path, marker, focus);
        leaders.appendChild(group);
        return { component, button, group, path, marker, focus };
      });
      ui._cardSignature = '';
    }
    ui.dataset.language = String(langIndex());
    return { stage, ui, components, entries: ui._entries };
  }

  function projectSubjectComponent(subject, component, width, height){
    const active = subjectHybrid?.active;
    if (active?.subject === subject && component.sceneKey){
      const label = (active.api.labels?.() || []).find(item => item.key === component.sceneKey || item.key === component.key);
      const point = label?.point?.clone?.();
      if (point){
        point.project(active.api.camera);
        const x = (point.x * .5 + .5) * width;
        const y = (-point.y * .5 + .5) * height;
        if (![x, y, point.z].every(Number.isFinite)) return { x: width * .5, y: height * .5, z: 0, visible: false };
        return { x, y, z: point.z, visible: point.z > -1 && point.z < 1 };
      }
    }
    const camera = subjectCameraState(subjectSimulations[subject]);
    const yaw = srNum(camera.yaw, 0), pitch = srNum(camera.pitch, 0), zoom = clamp(srNum(camera.zoom, 1), .62, 1.65);
    const anchor = subjectComponentAnchor(component, subjectSimulations[subject]);
    const px = anchor[0] * width, py = anchor[1] * height;
    const dx = px - width * camera.focusX, dy = py - height * camera.focusY;
    const scaleX = Math.cos(yaw) >= 0 ? .22 + Math.cos(yaw) * .78 : -.22 + Math.cos(yaw) * .78;
    const scaleY = Math.max(.32, Math.cos(pitch));
    const x = width * .5 + Math.sin(yaw) * width * .018 + zoom * (scaleX * dx + Math.sin(yaw) * .1 * dy);
    const y = height * .5 + Math.sin(pitch) * height * .025 + zoom * (Math.sin(pitch) * .14 * dx + scaleY * dy);
    return { x, y, z: 0, visible: true };
  }

  function subjectComponentFromPoint(subject, clientX, clientY){
    const canvas = document.querySelector(`#${subject}Canvas`);
    const stage = canvas?.closest('.subject-canvas-stage');
    const components = subjectComponentList(subject);
    if (!stage || !components.length) return '';
    const active = subjectHybrid?.active;
    if (active?.subject === subject && typeof active.api.pick === 'function'){
      const picked = active.api.pick(clientX, clientY);
      if (typeof picked === 'string'){
        const match = components.find(component => component.key === picked || component.sceneKey === picked);
        if (match) return match.key;
      }
      if (subject === 'earth' && active.lesson?.id === 'earth-layers' && Number.isInteger(picked) && picked >= 0 && picked < EARTH_COMPONENT_KEYS.length){
        return EARTH_COMPONENT_KEYS[picked];
      }
    }
    const rect = stage.getBoundingClientRect();
    const x = clientX - rect.left, y = clientY - rect.top;
    let nearest = '', distance = 30;
    components.forEach(component => {
      const point = projectSubjectComponent(subject, component, rect.width, rect.height);
      if (!point.visible) return;
      const current = Math.hypot(clamp(point.x, 6, rect.width - 6) - x, clamp(point.y, 6, rect.height - 6) - y);
      if (current < distance){ distance = current; nearest = component.key; }
    });
    if (nearest) return nearest;
    if (active?.subject !== subject){
      const camera = subjectCameraState(subjectSimulations[subject]);
      components.forEach(component => {
        const point = projectSubjectComponent(subject, component, rect.width, rect.height);
        const hitWidth = component.hit[2] * rect.width * camera.zoom;
        const hitHeight = component.hit[3] * rect.height * camera.zoom;
        if (Math.abs(clamp(point.x, 6, rect.width - 6) - x) <= hitWidth * .5 && Math.abs(clamp(point.y, 6, rect.height - 6) - y) <= hitHeight * .5) nearest = component.key;
      });
    }
    return nearest;
  }

  function selectSubjectComponent(subject, key){
    const sim = subjectSimulations[subject];
    const component = subjectComponentList(subject).find(item => item.key === key);
    if (!sim || !component) return;
    if (sim.selectedComponent === key && sim.componentFocus){
      overviewSubjectComponent(subject);
      return;
    }
    sim.selectedComponent = key;
    sim.componentFocus = true;
    const active = subjectHybrid?.active;
    if (subject === 'earth' && subjectLesson(subject)?.id === 'earth-layers'){
      const layerIndex = EARTH_COMPONENT_KEYS.indexOf(key);
      if (layerIndex >= 0){
        sim.earthLayer = layerIndex;
        active?.api?.setSelected?.(layerIndex);
        renderEarthLayerCard(sim);
      }
    }
    if (active?.subject === subject){
      const label = (active.api.labels?.() || []).find(item => item.key === component.sceneKey || item.key === component.key);
      if (label?.point) active.targetLook.copy(label.point);
      active.targetZoom = clamp(1 / subjectComponentZoom(component), .42, .92);
      active.api?.setHighlight?.(component.sceneKey || component.key);
      ensureSubjectHybridSmoothing(subject);
    } else {
      const camera = subjectCameraState(sim);
      camera.targetZoom = subjectComponentZoom(component);
      const anchor = subjectComponentAnchor(component, sim);
      camera.targetFocusX = anchor[0];
      camera.targetFocusY = anchor[1];
      ensureSubjectSmoothing(subject);
    }
    subjectPresentationRefresh(subject);
    requestSubjectDraw(subject);
  }

  function overviewSubjectComponent(subject){
    const sim = subjectSimulations[subject];
    if (!sim) return;
    sim.selectedComponent = '';
    sim.componentFocus = false;
    const active = subjectHybrid?.active;
    if (subject === 'earth' && subjectLesson(subject)?.id === 'earth-layers'){
      sim.earthLayer = -1;
      active?.api?.setSelected?.(-1);
      renderEarthLayerCard(sim);
    }
    if (active?.subject === subject){
      const tokamakView = subject === 'nuclear' && active.lesson?.id === 'tokamak-cross-section';
      active.targetLook?.set(0, tokamakView ? .25 : 0, 0);
      active.targetZoom = 1;
      active.api?.setHighlight?.('');
      ensureSubjectHybridSmoothing(subject);
    } else {
      const camera = subjectCameraState(sim);
      camera.targetZoom = 1;
      camera.targetFocusX = .5;
      camera.targetFocusY = .5;
      ensureSubjectSmoothing(subject);
    }
    subjectPresentationRefresh(subject);
    requestSubjectDraw(subject);
  }

  function resolveSubjectLabelSlots(items, top, bottom, cardRect){
    const gap = 7;
    items.forEach((item, index) => {
      const slot = top + (index + .5) * (bottom - top) / Math.max(1, items.length);
      item.y = clamp(slot - item.height * .5, top, bottom - item.height);
    });
    for (let index = 1; index < items.length; index++){
      items[index].y = Math.max(items[index].y, items[index - 1].y + items[index - 1].height + gap);
    }
    if (items.length && items[items.length - 1].y + items[items.length - 1].height > bottom){
      items[items.length - 1].y = bottom - items[items.length - 1].height;
      for (let index = items.length - 2; index >= 0; index--){
        items[index].y = Math.min(items[index].y, items[index + 1].y - items[index].height - gap);
      }
    }
    if (cardRect){
      items.forEach(item => {
        const horizontal = item.x < cardRect.left + cardRect.width && item.x + item.width > cardRect.left;
        const vertical = item.y < cardRect.top + cardRect.height && item.y + item.height > cardRect.top;
        if (!horizontal || !vertical) return;
        const above = cardRect.top - item.height - gap;
        const below = cardRect.top + cardRect.height + gap;
        if (above >= top) item.y = above;
        else if (below + item.height <= bottom) item.y = below;
      });
    }
    return items;
  }

  function renderSubjectComponents(subject, width = 0, height = 0){
    const setup = ensureSubjectComponentUI(subject);
    if (!setup) return;
    const { stage, ui, components, entries } = setup;
    const sim = subjectSimulations[subject];
    width = width || stage.clientWidth;
    height = height || stage.clientHeight;
    if (width < 2 || height < 2) return;
    const setStyle = (node, name, value) => {
      const text = String(value);
      if (node.style[name] !== text) node.style[name] = text;
    };
    const setAttr = (node, name, value) => {
      const text = String(value);
      if (node.getAttribute(name) !== text) node.setAttribute(name, text);
    };
    const selected = components.find(component => component.key === sim.selectedComponent);
    const compactSelection = width < 620 && Boolean(selected);
    ui.hidden = !sim.labels && !selected;
    const leaders = ui.querySelector('[data-component-leaders]');
    leaders.style.display = sim.labels ? '' : 'none';
    const points = new Map();
    entries.forEach(entry => {
      const point = projectSubjectComponent(subject, entry.component, width, height);
      point.visible = point.visible || Boolean(entry._labelVisible && Number.isFinite(point.z) && point.z > -1 && point.z < 1);
      entry._labelVisible = point.visible;
      points.set(entry.component.key, point);
      const show = sim.labels && point.visible && (!compactSelection || entry.component.key === selected.key);
      if (entry.button.hidden !== !show) entry.button.hidden = !show;
      setStyle(entry.group, 'display', show ? '' : 'none');
      const label = stemTr(entry.component.label);
      if (entry.button.textContent !== label) entry.button.textContent = label;
      setAttr(entry.button, 'aria-pressed', String(entry.component.key === sim.selectedComponent));
      setAttr(entry.button, 'aria-label', label);
      point.markerX = clamp(point.x, 6, Math.max(6, width - 6));
      point.markerY = clamp(point.y, 6, Math.max(6, height - 6));
      setAttr(entry.marker, 'cx', point.markerX);
      setAttr(entry.marker, 'cy', point.markerY);
      setAttr(entry.focus, 'cx', point.markerX);
      setAttr(entry.focus, 'cy', point.markerY);
      setStyle(entry.focus, 'display', entry.component.key === sim.selectedComponent ? '' : 'none');
    });
    const card = ui.querySelector('[data-component-card]');
    card.hidden = !selected;
    let cardRect = null;
    if (selected){
      const signature = `${selected.key}|${langIndex()}|${Math.round(width)}`;
      if (ui._cardSignature !== signature){
        card.querySelector('[data-component-title]').textContent = stemTr(selected.label);
        card.querySelector('[data-component-text]').textContent = stemTr(selected.detail);
        card.querySelector('[data-component-kicker]').textContent = stemTr(STEM_UI.componentCardKicker);
        card.querySelector('[data-component-overview]').textContent = stemTr(STEM_UI.componentOverview);
        const close = card.querySelector('[data-component-close]');
        close.textContent = '×';
        close.title = stemTr(STEM_UI.componentClose);
        close.setAttribute('aria-label', stemTr(STEM_UI.componentClose));
        ui._cardSignature = signature;
      }
      const point = points.get(selected.key) || { x: width * .5, y: height * .5, markerX: width * .5, markerY: height * .5 };
      const cardWidth = Math.min(300, width - 24);
      card.style.width = `${cardWidth}px`;
      const cardHeight = card.offsetHeight || 170;
      const compact = width < 620;
      const anchorX = point.markerX ?? point.x, anchorY = point.markerY ?? point.y;
      const left = compact ? 12 : anchorX > width * .52 ? 12 : width - cardWidth - 12;
      const top = compact ? Math.max(72, height - cardHeight - 102) : clamp(anchorY - cardHeight * .5, 70, Math.max(70, height - cardHeight - 96));
      card.style.left = `${clamp(left, 12, Math.max(12, width - cardWidth - 12))}px`;
      card.style.top = `${clamp(top, 66, Math.max(66, height - cardHeight - 86))}px`;
      cardRect = { left: parseFloat(card.style.left), top: parseFloat(card.style.top), width: cardWidth, height: cardHeight };
    }
    if (sim.labels){
      const labelWidth = width < 620 ? 132 : 180;
      const labelHeight = width < 620 ? 30 : 32;
      const top = width < 620 ? 16 : 56;
      const bottom = Math.max(top + labelHeight, height - 86);
      const columns = [[], []];
      entries.forEach(entry => {
        const point = points.get(entry.component.key);
        if (!sim.labels || !point.visible || entry.button.hidden) return;
        const side = entry.side === 0
          ? point.x > width * .66 ? 1 : 0
          : entry.side === 1
            ? point.x < width * .34 ? 0 : 1
            : point.x < width * .5 ? 0 : 1;
        entry.side = side;
        columns[side].push({ entry, point, x: side === 0 ? 12 : width - labelWidth - 12, y: (point.markerY ?? point.y) - labelHeight * .5, width: labelWidth, height: labelHeight });
      });
      if (cardRect && width >= 620){
        const cardSide = cardRect.left < width * .5 ? 0 : 1;
        const opposite = 1 - cardSide;
        columns[cardSide].forEach(item => {
          item.entry.side = opposite;
          item.x = opposite === 0 ? 12 : width - labelWidth - 12;
          columns[opposite].push(item);
        });
        columns[cardSide] = [];
      }
      columns.forEach(items => resolveSubjectLabelSlots(items, top, bottom, compactSelection ? cardRect : null));
      entries.forEach(entry => {
        const point = points.get(entry.component.key);
        if (!point.visible || entry.button.hidden) return;
        const item = columns[entry.side]?.find(candidate => candidate.entry === entry);
        if (!item) return;
        setStyle(entry.button, 'width', `${item.width}px`);
        setStyle(entry.button, 'left', `${item.x}px`);
        setStyle(entry.button, 'top', `${item.y}px`);
        const edgeX = entry.side === 0 ? item.x + item.width : item.x;
        const edgeY = item.y + item.height * .5;
        const elbowX = edgeX + (entry.side === 0 ? 14 : -14);
        const path = `M ${(point.markerX ?? point.x).toFixed(1)} ${(point.markerY ?? point.y).toFixed(1)} L ${elbowX.toFixed(1)} ${edgeY.toFixed(1)} L ${edgeX.toFixed(1)} ${edgeY.toFixed(1)}`;
        if (entry.path.getAttribute('d') !== path) entry.path.setAttribute('d', path);
      });
    }
  }

  function syncSubjectComponentUI(subject){
    const stage = document.querySelector(`#${subject}Canvas`)?.closest('.subject-canvas-stage');
    if (!stage) return;
    renderSubjectComponents(subject, stage.clientWidth, stage.clientHeight);
  }


  Object.assign(STEM_UI, {
    speed: ['Tốc độ mô phỏng', 'Simulation speed', '模拟速度', 'シミュレーション速度', '시뮬레이션 속도', 'Vitesse de simulation'],
    labels: ['Chú thích', 'Labels', '标注', 'ラベル', '라벨', 'Annotations'],
    componentCardKicker: ['Chức năng · Cơ chế · Điều kiện', 'Function · Mechanism · Conditions', '功能 · 机制 · 条件', '機能 · 仕組み · 条件', '기능 · 원리 · 조건', 'Fonction · Mécanisme · Conditions'],
    componentOverview: ['Toàn cảnh', 'Overview', '返回全景', '全景に戻る', '전체 보기', 'Vue d’ensemble'],
    componentClose: ['Đóng thẻ thông tin', 'Close information card', '关闭信息卡', '情報カードを閉じる', '정보 카드 닫기', 'Fermer la fiche'],
    resetView: ['Đặt lại góc nhìn', 'Reset view', '重置视角', '視点をリセット', '시점 초기화', 'Réinitialiser la vue'],
    cutaway: ['Mặt cắt X-ray', 'X-ray cutaway', 'X 光剖面', 'X 線断面', 'X-ray 단면', 'Coupe radiographique'],
    view2d: ['2D', '2D', '2D', '2D', '2D', '2D'],
    view2dTitle: ['Chuyển chế độ 2D / 3D', 'Switch 2D / 3D view', '切换 2D / 3D 视图', '2D / 3D 表示を切替', '2D / 3D 보기 전환', 'Basculer vue 2D / 3D'],
    focus: ['Chế độ tập trung', 'Focus mode', '专注模式', '集中モード', '집중 모드', 'Mode concentration'],
    exitFocus: ['Thoát tập trung', 'Exit focus', '退出专注', '集中モードを終了', '집중 모드 종료', 'Quitter la concentration'],
    tokamakAssembly: ['Lắp ghép Tokamak', 'Tokamak assembly', '托卡马克装配', 'トカマク組み立て', '토카막 조립', 'Assemblage du tokamak'],
    tokamakAssemblySpeed: ['Tốc độ lắp ghép', 'Assembly speed', '装配速度', '組み立て速度', '조립 속도', 'Vitesse d’assemblage'],
    tokamakExplode: ['Tháo rời', 'Explode', '拆解', '分解', '분해', 'Démonter'],
    tokamakAssemble: ['Ghép lại', 'Assemble', '组装', '組み立て', '조립', 'Assembler'],
    tokamakPause: ['Tạm dừng', 'Pause', '暂停', '一時停止', '일시정지', 'Pause'],
    tokamakContinue: ['Tiếp tục', 'Continue', '继续', '再開', '계속', 'Reprendre'],
    tokamakScienceKicker: ['Dossier khoa học · Hạt nhân năng lượng', 'Science dossier · Fusion energy', '科学档案 · 聚变能源', 'サイエンス資料 · 核融合エネルギー', '과학 자료 · 핵융합 에너지', 'Dossier scientifique · Énergie de fusion'],
    tokamakScienceTitle: ['Giam giữ một ngôi sao bằng từ trường', 'Confining a star with magnetic fields', '用磁场约束一颗恒星', '磁場で星を閉じ込める', '자기장으로 별을 가두기', 'Confiner une étoile avec des champs magnétiques'],
    tokamakScienceSubtitle: ['Bốn vấn đề cốt lõi giải thích vì sao tokamak có hình trụ cao, vì sao plasma không chạm thành buồng và năng lượng nhiệt hạch đi đâu.', 'Four core problems explain why a tokamak is tall, why plasma avoids the wall, and where fusion energy goes.', '四个核心问题解释了托卡马克为何高大、等离子体为何不接触器壁，以及聚变能量去向何处。', '四つの核心課題が、トカマクが高い理由、プラズマが壁に触れない理由、融合エネルギーがどこへ行くかを説明します。', '네 가지 핵심 문제가 토카막이 높은 이유, 플라즈마가 벽에 닿지 않는 이유, 핵융합 에너지가 어디로 가는지 설명합니다.', 'Quatre problèmes clés expliquent la grande taille du tokamak, l’absence de contact plasma-paroi et le chemin de l’énergie de fusion.'],
    tokamakCoreTitle: ['Bốn vấn đề kỹ thuật cốt lõi', 'Four core engineering problems', '四个核心工程问题', '四つの主要な技術課題', '네 가지 핵심 기술 문제', 'Quatre problèmes techniques essentiels'],
    tokamakEnergyTitle: ['Năng lượng đi qua hệ thống như thế nào?', 'How does energy move through the system?', '能量如何流经系统？', 'エネルギーは系の中をどう流れるか', '에너지는 계통을 어떻게 흐르는가', 'Comment l’énergie circule-t-elle dans le système ?'],
    tokamakLiveTitle: ['Phân tích theo thông số hiện tại', 'Analysis of the current parameters', '当前参数分析', '現在のパラメータを解析', '현재 매개변수 분석', 'Analyse des paramètres actuels'],
    tokamakLiveTag: ['Trực tiếp', 'Live', '实时', 'ライブ', '실시간', 'En direct'],
    tokamakSafetyFactor: ['Hệ số an toàn q', 'Safety factor q', '安全因子 q', '安全係数 q', '안전 인자 q', 'Facteur de sécurité q'],
    tokamakNormalizedBeta: ['Beta chuẩn hóa', 'Normalized beta', '归一化 beta', '正規化ベータ', '정규화 베타', 'Bêta normalisé'],
    tokamakMagneticEnergy: ['Năng lượng từ trường tương đối', 'Relative magnetic energy', '相对磁场能量', '相対磁気エネルギー', '상대 자기 에너지', 'Énergie magnétique relative'],
    tokamakMagneticNote: ['Đại lượng so sánh phụ thuộc dòng plasma và từ trường xoắn; không phải năng lượng tuyệt đối của hệ từ.', 'A relative comparison driven by plasma current and toroidal field; it is not the absolute magnetic energy of the system.', '相对比较量取决于等离子体电流和环向磁场；它不是系统磁能的绝对值。', 'プラズマ電流とトロイダル磁場に依存する相対比較量であり、系の絶対磁気エネルギーではありません。', '플라즈마 전류와 토로이달 자기장에 따라 변하는 상대 비교량이며 계통의 절대 자기 에너지는 아닙니다.', 'Une comparaison relative liée au courant plasma et au champ toroïdal ; ce n’est pas l’énergie magnétique absolue du système.'],
    tokamakScienceCaution: ['Các giá trị q, beta và nhiệt độ ở đây phục vụ minh họa. Mô hình bỏ qua cấu trúc chi tiết, tổn hao, chu vi plasma, xung kích phân tán và giới hạn vận hành thực tế.', 'The q, beta, and temperature values here are illustrative. The model omits detailed geometry, losses, plasma perimeter, disruptions, and real operating limits.', '这里的 q、beta 和温度用于示意。模型省略了详细几何、损耗、等离子体周长、破裂和真实运行极限。', 'ここでのq・ベータ・温度は説明用の目安です。モデルは詳細な形状、損失、プラズマ周長、ディスラプション、実機の運転限界を省略しています。', '여기의 q, 베타, 온도는 설명용입니다. 모델은 세부 형상, 손실, 플라즈마 둘레, 디스럽션, 실제 운전 한계를 생략합니다.', 'Les valeurs de q, bêta et température sont illustratives. Le modèle omet la géométrie détaillée, les pertes, le périmètre du plasma, les disruptions et les limites réelles.'],
    conceptModel: ['Mô hình khái niệm', 'Conceptual model', '概念模型', '概念モデル', '개념 모델', 'Modèle conceptuel'],
    earthStructureMode: ['Cấu trúc địa chất', 'Geological structure', '地质结构', '地質構造', '지질 구조', 'Structure géologique'],
    earthSeismicMode: ['Sóng P & S', 'P & S waves', 'P 波与 S 波', 'P 波・S 波', 'P파 및 S파', 'Ondes P et S'],
    earthMagneticMode: ['Từ trường', 'Magnetic field', '磁场', '磁場', '자기장', 'Champ magnétique'],
    earthModeLabel: ['Chế độ quan sát', 'Observation mode', '观察模式', '観察モード', '관찰 모드', 'Mode d’observation'],
    earthCutLabel: ['Góc cắt lát', 'Cutaway angle', '切角', 'カット角度', '절개 각도', 'Angle de coupe'],
    earthCutEighth: ['Cắt 1/8 quả địa cầu', 'Cut one eighth of the globe', '切除八分之一球体', '球体を8分の1カット', '지구의 8분의 1 절개', 'Couper un huitième du globe'],
    earthCutQuarter: ['Cắt 1/4 quả địa cầu', 'Cut one quarter of the globe', '切除四分之一球体', '球体を4分の1カット', '지구의 4분의 1 절개', 'Couper un quart du globe'],
    earthCutHalf: ['Cắt nửa quả địa cầu', 'Cut half the globe', '切除一半球体', '球体を半分カット', '지구의 절반 절개', 'Couper la moitié du globe'],
    earthQuickLanguage: ['Chuyển nhanh ngôn ngữ', 'Quick language switch', '快速切换语言', '言語を素早く切り替え', '빠른 언어 전환', 'Changement rapide de langue'],
    earthProfileKicker: ['Hồ sơ lòng Trái Đất', 'Inside Earth profile', '地球内部剖面', '地球内部プロファイル', '지구 내부 프로파일', 'Profil de l’intérieur terrestre'],
    earthProfileTitle: ['Biến thiên theo độ sâu', 'Variation with depth', '随深度的变化', '深さによる変化', '깊이에 따른 변화', 'Variation avec la profondeur'],
    earthLayerKicker: ['Chi tiết từng lớp', 'Explore each layer', '逐层探索', '各層を探る', '각 층 탐색', 'Explorer chaque couche'],
    earthLayerTitle: ['Chọn hoặc chạm vào lớp trong mô hình', 'Select or tap a layer in the model', '选择或轻触模型中的层', 'モデルの層を選択またはタップ', '모델에서 층을 선택하거나 누르세요', 'Sélectionnez ou touchez une couche du modèle'],
    earthThickness: ['Độ dày', 'Thickness', '厚度', '厚さ', '두께', 'Épaisseur'],
    earthComposition: ['Thành phần', 'Composition', '成分', '組成', '조성', 'Composition'],
    earthState: ['Trạng thái vật chất', 'Physical state', '物态', '物質の状態', '물리적 상태', 'État physique'],
    earthTemperature: ['Nhiệt độ', 'Temperature', '温度', '温度', '온도', 'Température'],
    earthPressure: ['Áp suất', 'Pressure', '压力', '圧力', '압력', 'Pression'],
    earthQuizKicker: ['Thử thách nhanh', 'Quick challenge', '快速挑战', 'クイックチャレンジ', '빠른 도전', 'Défi rapide'],
    earthQuizTitle: ['5 câu hỏi kiểm tra kiến thức', '5-question knowledge check', '5 道知识测验题', '5 問の知識チェック', '5문제 지식 점검', 'Quiz de 5 questions'],
    earthResetQuiz: ['Làm lại', 'Try again', '重做', 'やり直す', '다시 풀기', 'Recommencer'],
    earthCorrect: ['Chính xác.', 'Correct.', '正确。', '正解です。', '정답입니다.', 'Correct.'],
    earthIncorrect: ['Chưa chính xác.', 'Not quite.', '还不正确。', '不正解です。', '아직 정답이 아닙니다.', 'Pas tout à fait.'],
    detailKicker: ['Giải thích khoa học đầy đủ', 'Full scientific explanation', '完整科学解释', '科学的な詳細説明', '상세 과학 설명', 'Explication scientifique complète'],
    detailParams: ['Các thanh trượt đổi biến điều kiện đầu vào. Khi kéo, giá trị hiển thị trong mô hình được làm mượt để bạn theo dõi quá trình chuyển tiếp; bảng chỉ số tính theo giá trị mục tiêu.', 'The sliders change input conditions. Visual values ease smoothly so transitions remain readable, while metrics use the target values.', '滑块改变输入条件。图像中的数值会平滑过渡以便观察，而指标按目标值计算。', 'スライダーは入力条件を変えます。画像は移行を見やすくするため滑らかに変化し、指標は目標値で計算します。', '슬라이더는 입력 조건을 바꿉니다. 시각 값은 전환을 관찰하기 쉽게 부드럽게 변하고 지표는 목표값으로 계산합니다.', 'Les curseurs modifient les conditions d’entrée. Les valeurs visuelles évoluent progressivement pour rendre la transition lisible, tandis que les indicateurs utilisent les valeurs cibles.'],
    detailMetrics: ['Mỗi chỉ số được tính từ các thông số hiện tại bằng một mối quan hệ giản lược phù hợp với bài. Hãy thay đổi từng thông số một, ghi lại xu hướng tăng hay giảm rồi đối chiếu với nguyên lý.', 'Each metric uses a simplified relationship appropriate to the lesson. Change one parameter at a time, record whether the value rises or falls, and compare that trend with the principle.', '每个指标都使用适合本课的简化关系计算。请一次只改变一个参数，记录数值增减趋势，再与原理对照。', '各指標は授業に合った簡略な関係で計算されます。一度に一つずつ変え、増減を記録して原理と照らし合わせましょう。', '각 지표는 수업에 맞는 단순화된 관계로 계산됩니다. 한 번에 하나씩 바꾸고 증감을 기록한 뒤 원리와 비교하세요.', 'Chaque indicateur utilise une relation simplifiée adaptée à la leçon. Modifiez un paramètre à la fois, notez la hausse ou la baisse, puis comparez-la au principe.'],
    detailScope: ['Phạm vi và giới hạn:', 'Scope and limitations:', '范围与限制：', '範囲と限界：', '범위와 한계:', 'Portée et limites :'],
    detailTipPrefix: ['Gợi ý thí nghiệm:', 'Experiment suggestion:', '实验建议：', '実験の提案：', '실험 제안:', 'Suggestion d’expérience :'],
    detailHeadings: [
      ['Nguyên lý và quá trình', 'Principle and process', '原理与过程', '原理と過程', '원리와 과정', 'Principe et processus'],
      ['Thông số đang thử nghiệm', 'Parameters being tested', '正在测试的参数', 'テスト中のパラメータ', '테스트 중인 매개변수', 'Paramètres testés'],
      ['Cách đọc các chỉ số', 'How to read the metrics', '如何读取指标', '指標の読み方', '지표 읽는 방법', 'Comment lire les indicateurs'],
      ['Phạm vi mô hình', 'Model scope', '模型范围', 'モデルの範囲', '모델 범위', 'Portée du modèle']
    ],
    subjectBadge: {
      nuclear: ['Hạt nhân', 'Nuclear', '核科学', '原子核', '원자핵', 'Nucléaire'],
      astronomy: ['Thiên văn', 'Astronomy', '天文学', '天文学', '천문학', 'Astronomie'],
      earth: ['Trái Đất', 'Earth', '地球', '地球', '지구', 'Terre'],
      physics: ['Vật lý', 'Physics', '物理', '物理', '물리', 'Physique'],
      biology: ['Sinh học', 'Biology', '生物', '生物', '생물', 'Biologie']
    },
    physicsProcess: ['Hiện tượng vật lý đang diễn ra. Hãy thay đổi từng thông số để quan sát lực, quỹ đạo, sóng hoặc dòng năng lượng biến đổi.', 'The physical phenomenon is unfolding. Adjust one parameter at a time to watch forces, paths, waves, or energy change.', '物理过程正在进行。请逐个调节参数，观察受力、轨迹、波形或能量的变化。', '物理現象が進んでいます。パラメータを一つずつ変えて、力・軌道・波・エネルギーの変化を見ましょう。', '물리 현상이 진행 중입니다. 매개변수를 하나씩 바꾸며 힘, 궤적, 파동, 에너지 변화를 관찰하세요.', 'Le phénomène physique se déroule. Ajustez un paramètre à la fois pour observer forces, trajectoires, ondes ou énergie.'],
    biologyProcess: ['Quá trình sinh học đang hoạt động. Quan sát tế bào, phân tử sinh học hoặc cơ quan đáp ứng khi thay đổi điều kiện.', 'The biological process is active. Watch how cells, biomolecules, or organs respond as conditions change.', '生物过程正在进行。请观察细胞、生物分子或器官在条件变化时的响应。', '生命現象が進んでいます。条件を変えたときの細胞・生体分子・器官の反応を観察しましょう。', '생명 현상이 진행 중입니다. 조건 변화에 따른 세포, 생체분자, 기관의 반응을 살펴보세요.', 'Le processus biologique est actif. Observez la réponse des cellules, biomolécules ou organes selon les conditions.'],
    physicsObserve: ['Chú ý các vectơ lực, vận tốc, mặt sóng và đường truyền tia sáng. Độ lớn và tốc độ đã được chuẩn hóa để dễ theo dõi.', 'Watch force vectors, velocity arrows, wavefronts, and rays. Scales and speeds are tuned for clear observation.', '注意受力矢量、速度箭头、波面与光线路径。比例和速度经过调整以便清晰观察。', '力のベクトル、速度矢印、波面、光線に注目しましょう。見やすくするため倍率と速度を調整しています。', '힘 벡터, 속도 화살표, 파면, 광선 경로에 주목하세요. 관찰하기 쉽도록 비율과 속도를 조정했습니다.', 'Observez vecteurs de force, vitesses, fronts d’onde et rayons. Échelles et vitesses sont ajustées pour plus de clarté.'],
    biologyObserve: ['Chú ý cấu trúc phân tử, chiều mũi tên vận chuyển và phản ứng của tế bào. Kích thước vi mô được phóng đại trực quan.', 'Watch molecular shapes, transport arrows, and cellular responses. Microscopic scales are enlarged for clarity.', '注意分子结构、运输方向箭头与细胞响应。微观尺度已直观放大。', '分子構造、輸送方向の矢印、細胞の反応に注目しましょう。微視的なスケールを拡大して表示しています。', '분자 구조, 수송 화살표, 세포 반응에 주목하세요. 미시적 규모를 보기 쉽게 확대했습니다.', 'Observez formes moléculaires, flèches de transport et réponses cellulaires. Les échelles microscopiques sont agrandies.'],
    physicsCaption: ['Mô hình bám sát chương trình KHTN - Vật lí; tỉ lệ và tốc độ được điều chỉnh để dễ quan sát quy luật.', 'Secondary-school physics model; scales and speeds are tuned to highlight physical laws.', '中学物理教学模型，比例与速度经过优化以直观展现物理规律。', '中学・高校向けの物理モデルです。法則が見やすいよう縮尺と速度を調整しています。', '중·고등학교 물리 학습 모델로 법칙이 잘 보이도록 축척과 속도를 조정했습니다.', 'Modèle éducatif collège-lycée ; échelles et vitesses mettent les lois physiques en évidence.'],
    biologyCaption: ['Mô hình sinh học THCS - THPT; cấu trúc vi mô và phân tử được phóng đại để dễ quan sát.', 'Secondary-school biology model; microscopic and molecular structures are enlarged for clarity.', '中学生物教学模型，微观与分子结构已放大以便清晰观察。', '中学・高校向けの生物モデルです。微細構造や分子を拡大して観察しやすくしています。', '중·고등학교 생물 학습 모델로 미세 구조와 분자를 보기 쉽게 확대했습니다.', 'Modèle éducatif de biologie ; structures microscopiques et moléculaires sont agrandies.'],
    simulationKicker: ['Mô phỏng khoa học tương tác', 'Interactive science simulation', '交互式科学模拟', 'インタラクティブ科学シミュレーション', '상호작용 과학 시뮬레이션', 'Simulation scientifique interactive'],
    'Mô phỏng 2.5D chuyên biệt': ['Mô phỏng khoa học tương tác', 'Interactive science simulation', '交互式科学模拟', 'インタラクティブ科学シミュレーション', '상호작용 과학 시뮬레이션', 'Simulation scientifique interactive'],
    '15 bài mô phỏng 2.5D': ['15 bài mô phỏng tương tác', '15 interactive simulations', '15 个交互式模拟', '15個のインタラクティブシミュレーション', '15개 인터랙티브 시뮬레이션', '15 simulations interactives'],
    astroCaption: ['Mô hình giáo dục, các khoảng cách và thời gian được rút gọn để dễ quan sát.', 'Educational model; distances and time are compressed for clarity.', '教育模型压缩了距离和时间以便观察。', '教育用モデルです。距離と時間を短縮して観察しやすくしています。', '교육용 모델이며 관찰을 쉽게 하기 위해 거리와 시간을 압축했습니다.', 'Modèle éducatif ; distances et temps sont compressés pour faciliter l’observation.'],
    earthCaption: ['Mô hình giáo dục, tốc độ và quy mô được điều chỉnh để dễ quan sát.', 'Educational model; speed and scale are adjusted for clarity.', '教育模型调整了速度和比例以便观察。', '教育用モデルです。速度と規模を調整して観察しやすくしています.', '교육용 모델이며 관찰을 쉽게 하기 위해 속도와 규모를 조정했습니다.', 'Modèle éducatif ; vitesse et échelle sont ajustées pour faciliter l’observation.'],
    renderStatus: { '2d': '2.5D', loading: ['Đang tải 3D', 'Loading 3D', '正在加载 3D', '3D を読込中', '3D 불러오는 중', 'Chargement 3D'], '3d': '3D', fallback: ['Dùng 2.5D', 'Using 2.5D', '使用 2.5D', '2.5D で動作中', '2.5D 사용 중', 'Mode 2.5D'] }
  });

  const EARTH_LAYER_DATA = [
    {
      name: ['Vỏ Trái Đất', 'Earth’s crust', '地壳', '地殻', '지각', 'Croûte terrestre'],
      thickness: ['5–70 km', '5–70 km', '5–70 千米', '5–70 km', '5–70 km', '5–70 km'],
      composition: ['Chủ yếu là đá silicat; vỏ đại dương giàu bazơ, vỏ lục địa giàu granit.', 'Mainly silicate rocks; oceanic crust is more mafic, continental crust more granitic.', '主要为硅酸盐岩石；大洋地壳偏基性，大陆地壳偏花岗质。', '主にケイ酸塩岩。海洋地殻は塩基性、大陸地殻は花崗岩質です。', '주로 규산염 암석이며, 대양 지각은 현무암질, 대륙 지각은 화강암질입니다.', 'Principalement des roches silicatées ; la croûte océanique est mafique, la continentale plus granitique.'],
      state: ['Rắn', 'Solid', '固态', '固体', '고체', 'Solide'],
      temperature: ['0–1.000 °C', '0–1,000 °C', '0–1,000 °C', '0–1,000 °C', '0–1,000 °C', '0–1 000 °C'],
      pressure: ['Gần mặt đất đến khoảng 1 GPa', 'Near surface to about 1 GPa', '近地表至约 1 GPa', '地表付近から約 1 GPa', '지표 부근에서 약 1 GPa', 'De la surface à environ 1 GPa'],
      description: ['Lớp vỏ mỏng và nguồn cấp vật liệu cho các mảng kiến tạo. Độ dày thay đổi nhiều giữa đại dương và lục địa.', 'The thin outer layer supplies material to tectonic plates. Its thickness differs greatly between oceans and continents.', '薄薄的最外层为构造板块提供物质。大洋与大陆之间的厚度差异很大。', '薄い最外層で、プレートの材料になります。海洋と大陸では厚さが大きく異なります。', '판의 재료를 공급하는 얇은 최외층이며, 대양과 대륙에서 두께가 크게 다릅니다.', 'Fine couche externe qui alimente les plaques tectoniques ; son épaisseur varie beaucoup entre océans et continents.'],
      color: '#9a7b63'
    },
    {
      name: ['Manti', 'Mantle', '地幔', 'マントル', '맨틀', 'Manteau'],
      thickness: ['Khoảng 2.890 km', 'About 2,890 km', '约 2,890 千米', '約 2,890 km', '약 2,890 km', 'Environ 2 890 km'],
      composition: ['Đá silicat giàu magiê và sắt; thành phần thay đổi theo độ sâu.', 'Magnesium- and iron-rich silicate rock; composition changes with depth.', '富镁、铁的硅酸盐岩石，成分随深度变化。', 'マグネシウムと鉄に富むケイ酸塩岩で、深さにより組成が変わります。', '마그네슘과 철이 풍부한 규산염 암석이며 깊이에 따라 조성이 달라집니다.', 'Roche silicatée riche en magnésium et fer ; la composition évolue avec la profondeur.'],
      state: ['Chủ yếu rắn nhưng biến dạng chảy rất chậm', 'Mostly solid but flows very slowly', '主要为固态，但会极缓慢地流动', '主に固体ですが、非常にゆっくり変形します', '주로 고체이지만 매우 천천히 변형합니다', 'Surtout solide, mais il se déforme très lentement'],
      temperature: ['Khoảng 500–4.000 °C', 'About 500–4,000 °C', '约 500–4,000 °C', '約 500–4,000 °C', '약 500–4,000 °C', 'Environ 500–4 000 °C'],
      pressure: ['Khoảng 1–136 GPa', 'About 1–136 GPa', '约 1–136 GPa', '約 1–136 GPa', '약 1–136 GPa', 'Environ 1–136 GPa'],
      description: ['Lớp dày nhất, chiếm phần lớn thể tích Trái Đất. Đối lưu trong manti vận chuyển nhiệt và liên quan chặt chẽ đến chuyển động của các mảng.', 'The thickest layer, occupying most of Earth’s volume. Mantle convection transports heat and is closely linked to plate motion.', '最厚的一层，占地球体积的大部分。地幔对流输送热量，并与板块运动密切相关。', '地球体積の大部分を占める最も厚い層です。対流が熱を運び、プレート運動と深く関係します.', '지구 부피의 대부분을 차지하는 가장 두꺼운 층입니다. 대류가 열을 운반하고 판 운동과 밀접하게 관련됩니다.', 'La couche la plus épaisse, occupant l’essentiel du volume terrestre. Sa convection transporte la chaleur et participe au mouvement des plaques.'],
      color: '#d65b24'
    },
    {
      name: ['Lõi ngoài', 'Outer core', '外核', '外核', '외핵', 'Noyau externe'],
      thickness: ['Khoảng 2.260 km', 'About 2,260 km', '约 2,260 千米', '約 2,260 km', '약 2,260 km', 'Environ 2 260 km'],
      composition: ['Chủ yếu sắt và niken, lẫn một lượng nhỏ các nguyên tố nhẹ.', 'Mostly iron and nickel with smaller amounts of light elements.', '主要为铁和镍，并含少量轻元素。', '主に鉄とニッケルで、少量の軽元素を含みます。', '주로 철과 니켈이며 소량의 가벼운 원소를 포함합니다.', 'Principalement du fer et du nickel, avec une petite quantité d’éléments légers.'],
      state: ['Lỏng', 'Liquid', '液态', '液体', '액체', 'Liquide'],
      temperature: ['Khoảng 4.000–5.000 °C', 'About 4,000–5,000 °C', '约 4,000–5,000 °C', '約 4,000–5,000 °C', '약 4,000–5,000 °C', 'Environ 4 000–5 000 °C'],
      pressure: ['Khoảng 136–330 GPa', 'About 136–330 GPa', '约 136–330 GPa', '約 136–330 GPa', '약 136–330 GPa', 'Environ 136–330 GPa'],
      description: ['Chất lỏng kim loại dẫn điện chuyển động tạo thành phần chính của từ trường Trái Đất. Sóng S không truyền qua lớp lỏng này.', 'Moving electrically conducting liquid metal generates most of Earth’s magnetic field. S waves cannot propagate through this liquid layer.', '运动的导电流体金属产生地球磁场的主要部分。S 波无法通过这一液态层。', '動く導電性液体金属が地球磁場の大部分を生成します。S 波はこの液体層を通過できません。', '움직이는 전도성 액체 금속이 지구 자기장의 대부분을 생성합니다. S파는 이 액체 층을 통과하지 못합니다.', 'Le mouvement du métal liquide conducteur produit l’essentiel du champ magnétique terrestre. Les ondes S ne traversent pas cette couche liquide.'],
      color: '#ff4934'
    },
    {
      name: ['Lõi trong', 'Inner core', '内核', '内核', '내핵', 'Noyau interne'],
      thickness: ['Bán kính khoảng 1.220 km', 'Radius about 1,220 km', '半径约 1,220 千米', '半径は約 1,220 km', '반지름 약 1,220 km', 'Rayon d’environ 1 220 km'],
      composition: ['Chủ yếu sắt và niken ở trạng thái tinh thể.', 'Mainly crystalline iron and nickel.', '主要为晶态铁和镍。', '主に結晶質の鉄とニッケルです。', '주로 결정 상태의 철과 니켈입니다.', 'Principalement du fer et du nickel cristallins.'],
      state: ['Rắn', 'Solid', '固态', '固体', '고체', 'Solide'],
      temperature: ['Khoảng 5.000–5.400 °C', 'About 5,000–5,400 °C', '约 5,000–5,400 °C', '約 5,000–5,400 °C', '약 5,000–5,400 °C', 'Environ 5 000–5 400 °C'],
      pressure: ['Khoảng 330–364 GPa', 'About 330–364 GPa', '约 330–364 GPa', '約 330–364 GPa', '약 330–364 GPa', 'Environ 330–364 GPa'],
      description: ['Vùng nóng nhất và áp suất cao nhất của Trái Đất. Dù nhiệt độ rất lớn, áp suất cực lớn khiến sắt và niken ở trạng thái rắn.', 'Earth’s hottest and highest-pressure region. Despite the heat, immense pressure keeps iron and nickel solid.', '地球中温度最高、压力最大的区域。尽管温度很高，极大的压力仍使铁和镍保持固态。', '地球で最も熱く、圧力が最も高い領域です。高温でも大きな圧力で鉄とニッケルは固体を保ちます。', '지구에서 가장 뜨겁고 압력이 가장 높은 영역입니다. 고온에도 큰 압력으로 철과 니켈은 고체를 유지합니다.', 'La région la plus chaude et la plus comprimée de la Terre. Malgré la chaleur, l’immense pression maintient le fer et le nickel solides.'],
      color: '#fff0a8'
    }
  ];

  const EARTH_QUIZ = [
    {
      question: ['Lớp nào đóng vai trò chính trong việc tạo ra từ trường Trái Đất?', 'Which layer plays the main role in generating Earth’s magnetic field?', '哪个层对地球磁场的形成起主要作用？', '地球磁場の生成に主な役割を果たす層はどれですか？', '지구 자기장 생성에 주된 역할을 하는 층은 무엇입니까?', 'Quelle couche joue le rôle principal dans la génération du champ magnétique terrestre ?'],
      options: [['Vỏ Trái Đất', 'Earth’s crust', '地壳', '地殻', '지각', 'Croûte terrestre'], ['Lõi ngoài lỏng', 'Liquid outer core', '液态外核', '液体外核', '액체 외핵', 'Noyau externe liquide'], ['Lõi trong rắn', 'Solid inner core', '固态内核', '固体内核', '고체 내핵', 'Noyau interne solide']],
      answer: 1,
      explanation: ['Dòng chất lỏng kim loại dẫn điện trong lõi ngoài tạo ra hiệu ứng máy phát địa từ (geodynamo), nguồn chính của từ trường Trái Đất.', 'Moving conducting liquid metal in the outer core powers the geodynamo, the main source of Earth’s magnetic field.', '外核中导电流体金属的运动驱动地磁发电机，这是地球磁场的主要来源。', '外核の導電性液体金属の動きがダイナモを起こし、地球磁場の主な源になります。', '외핵의 전도성 액체 금속 운동이 지구 다이너모를 일으켜 자기장의 주요 원인이 됩니다.', 'Le mouvement du métal liquide conducteur du noyau externe alimente le géodynamo, principale source du champ terrestre.']
    },
    {
      question: ['Vì sao sóng S không truyền qua lõi ngoài?', 'Why do S waves fail to propagate through the outer core?', '为什么 S 波不能通过外核？', 'S 波が外核を通過できないのはなぜですか？', 'S파가 외핵을 통과하지 못하는 이유는 무엇입니까?', 'Pourquoi les ondes S ne se propagent-elles pas dans le noyau externe ?'],
      options: [['Vì lõi ngoài quá nóng', 'Because it is too hot', '因为外核太热', '外核が熱すぎるため', '외핵이 너무 뜨겁기 때문에', 'Parce qu’il est trop chaud'], ['Vì lõi ngoài là lỏng', 'Because it is liquid', '因为外核是液态', '外核が液体だから', '외핵이 액체이기 때문에', 'Parce qu’il est liquide'], ['Vì lõi ngoài không có sắt', 'Because it contains no iron', '因为外核没有铁', '外核に鉄がないため', '외핵에 철이 없기 때문에', 'Parce qu’il ne contient pas de fer']],
      answer: 1,
      explanation: ['Sóng S là sóng ngang nên chỉ truyền qua chất rắn chịu được lực cắt. Chất lỏng không giữ được lực cắt tĩnh nên sóng S bị chặn.', 'S waves require shear rigidity. Liquids cannot sustain static shear stress, so S waves are blocked.', 'S 波需要材料具有抗剪刚度。液体不能维持静态剪应力，因此 S 波被阻挡。', 'S 波にはせん断剛性が必要です。液体は静的なせん断力を保てないため通過できません。', 'S파에는 전단 강성이 필요합니다. 액체는 정적 전단 응력을 유지하지 못하므로 차단됩니다.', 'Les ondes S exigent une rigidité en cisaillement. Un liquide ne peut pas supporter de contrainte de cisaillement statique ; elles sont donc bloquées.']
    },
    {
      question: ['Lớp nào nằm ở tâm Trái Đất?', 'Which layer lies at Earth’s center?', '哪一层位于地球中心？', '地球の中心にある層はどれですか？', '지구 중심에 있는 층은 무엇입니까?', 'Quelle couche se trouve au centre de la Terre ?'],
      options: [['Manti', 'Mantle', '地幔', 'マントル', '맨틀', 'Manteau'], ['Lõi ngoài', 'Outer core', '外核', '外核', '외핵', 'Noyau externe'], ['Lõi trong', 'Inner core', '内核', '内核', '내핵', 'Noyau interne']],
      answer: 2,
      explanation: ['Lõi trong là quả cầu rắn ở trung tâm Trái Đất, có bán kính khoảng 1.220 km.', 'The inner core is the solid sphere at Earth’s center, with a radius of about 1,220 km.', '内核是地球中心的固态球体，半径约 1,220 千米。', '内核は地球中心の固体球で、半径は約 1,220 kmです。', '내핵은 지구 중심의 고체 구이며 반지름은 약 1,220 km입니다.', 'Le noyau interne est la sphère solide au centre de la Terre, d’un rayon d’environ 1 220 km.']
    },
    {
      question: ['Cơ chế vận chuyển nhiệt chính trong manti là gì?', 'What is the main heat-transport mechanism in the mantle?', '地幔中主要的传热机制是什么？', 'マントルで熱を運ぶ主な仕組みは何ですか？', '맨틀에서 열을 운반하는 주요 메커니즘은 무엇입니까?', 'Quel est le principal mécanisme de transport de chaleur dans le manteau ?'],
      options: [['Đối lưu', 'Convection', '对流', '対流', '대류', 'Convection'], ['Dẫn truyền điện', 'Electrical conduction', '导电', '電気伝導', '전기 전도', 'Conduction électrique'], ['Phóng xạ hạt nhân', 'Nuclear radiation', '核辐射', '核放射', '핵방사선', 'Rayonnement nucléaire']],
      answer: 0,
      explanation: ['Đá manti rắn nhưng biến dạng chảy rất chậm theo thang thời gian địa chất, tạo thành các dòng đối lưu vận chuyển nhiệt.', 'Mantle rock is solid but creeps over geological timescales, creating convection currents that transport heat.', '地幔岩石虽为固态，却会在地质时间尺度上极缓慢地蠕变，形成输送热量的对流。', 'マントル岩は固体でも、地質時間尺度で非常にゆっくり流れ、熱を運ぶ対流を作ります。', '맨틀 암석은 고체이지만 지질 시간 규모로 매우 느리게 변형하여 열을 운반하는 대류를 만듭니다.', 'La roche du manteau est solide mais fluage à l’échelle géologique, créant des courants de convection qui transportent la chaleur.']
    },
    {
      question: ['Sóng P có thể truyền qua vật liệu nào?', 'Which materials can transmit P waves?', 'P 波可以通过哪些材料？', 'P 波はどのような物質を通過できますか？', 'P파는 어떤 물질을 통과할 수 있습니까?', 'Dans quels matériaux les ondes P peuvent-elles se propager ?'],
      options: [['Chỉ rắn', 'Solids only', '仅固态', '固体のみ', '고체만', 'Solides uniquement'], ['Chỉ lỏng', 'Liquids only', '仅液态', '液体のみ', '액체만', 'Liquides uniquement'], ['Cả rắn và lỏng', 'Both solids and liquids', '固态和液态', '固体と液体', '고체와 액체', 'Solides et liquides']],
      answer: 2,
      explanation: ['Sóng P là sóng nén, có thể truyền trong rắn, lỏng và khí; sóng S chỉ truyền trong rắn.', 'P waves are compressional and can travel through solids, liquids, and gases; S waves travel only through solids.', 'P 波是压缩波，可通过固体、液体和气体；S 波只能通过固体。', 'P 波は圧縮波で、固体・液体・気体を通過できます。S 波は固体のみです。', 'P파는 압축파로 고체, 액체, 기체를 통과합니다. S파는 고체만 통과합니다.', 'Les ondes P sont des ondes de compression et traversent solides, liquides et gaz ; les ondes S ne traversent que les solides.']
    }
  ];

  const EARTH_PROFILE_NODES = [
    { depth: 0, temperature: 15, pressure: 0, density: 2.7 },
    { depth: 35, temperature: 500, pressure: 1, density: 3.2 },
    { depth: 100, temperature: 1200, pressure: 3, density: 3.4 },
    { depth: 670, temperature: 1900, pressure: 24, density: 4.1 },
    { depth: 2890, temperature: 4000, pressure: 136, density: 5.6 },
    { depth: 5150, temperature: 5000, pressure: 330, density: 9.9 },
    { depth: 6371, temperature: 5400, pressure: 364, density: 12.8 }
  ];

