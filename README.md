# OmniLab STEM (chemsafe-lab)

Ứng dụng học tập STEM tương tác gồm Hóa học và 75 bài mô phỏng 3D/2D cho 5 phân môn khoa học, chạy trực tiếp khi mở file `index.html` hoặc qua static server.

## Các nội dung hiện có

1. **Hóa học (ChemSafe Lab)**
   - Thư viện 314 hóa chất kèm tên thường gọi, công thức, nhóm chất và biểu tượng cảnh báo GHS.
   - Ghép phản ứng giữa 2 chất (chọn nhiệt độ, xúc tác, nồng độ `H2SO4`) để quan sát bọt khí, kết tủa, khói, đổi màu, nhiệt độ, pH và tình huống xử lý sự cố an toàn.
2. **Hệ thiên văn** - 15 bài mô phỏng 3D WebGL (và 2D dự phòng): chu trình p-p, chu trình CNO, tiến hóa sao, quỹ đạo hành tinh, định luật Kepler, vận tốc vũ trụ, thủy triều, nhật/nguyệt thực, quang phổ sao, sơ đồ H-R, dịch chuyển Doppler, quá cảnh ngoại hành tinh và thấu kính hấp dẫn lỗ đen.
3. **Vật lý hạt nhân** - 15 bài mô phỏng 3D WebGL (và 2D dự phòng): chuỗi phản ứng, điều khiển lò phản ứng, ngưỡng tới hạn, mật độ neutron, lệch tia alpha/beta trong từ trường, che chắn gamma, thời gian bán rã, định tuổi đồng vị, năng lượng liên kết, phân hạch U-235, điều kiện Lawson D-T, lõi quá nhiệt, an toàn thụ động, mặt cắt Tokamak và làm chậm neutron.
4. **Phòng mô phỏng (45 bài: Trái Đất, Vật lý, Sinh học)**
   - **Trái Đất (15 bài)**: cấu trúc các lớp Trái Đất (kèm biểu đồ theo độ sâu và 5 câu hỏi trắc nghiệm), đối lưu manti, mảng hội tụ/phân kỳ, đứt gãy, sóng địa chấn, độ nhớt dung nham, hiệu ứng nhà kính, chu trình carbon, hải lưu, tuần hoàn nhiệt-muối, ENSO, ozone-UV, chu trình nước và từ trường Trái Đất.
   - **Vật lý (15 bài)**: rơi tự do, ném xiên, mặt phẳng nghiêng, chuyển động tròn đều, va chạm, áp suất chất lỏng, con lắc lò xo, con lắc đơn, giao thoa sóng, hiệu ứng Doppler, khí lí tưởng, khúc xạ ánh sáng, định luật Coulomb, cảm ứng điện từ Faraday và hiện tượng quang điện.
   - **Sinh học (15 bài)**: cấu trúc tế bào nhân thực, thẩm thấu và co nguyên sinh, hoạt tính enzyme, quang hợp, hô hấp tế bào, nguyên phân, giảm phân, tái bản DNA, phiên mã, dịch mã, Operon Lac, tuần hoàn tim mạch, hô hấp phổi, cung phản xạ - synapse và di truyền Mendel - chọn lọc tự nhiên.
5. **Đa ngôn ngữ & âm thanh**: Hỗ trợ 6 ngôn ngữ (`Tiếng Việt`, `English`, `中文`, `日本語`, `한국어`, `Français`) cùng âm thanh tổng hợp WebAudio.

## Cấu trúc thư mục

```text
chemsafe-lab/
├── index.html                      # Khung HTML chính và nạp theo thứ tự các module
├── README.md                       # Tài liệu dự án
├── assets/
│   ├── fonts/                      # Font local Be Vietnam Pro & JetBrains Mono
│   ├── brand/                      # Bộ nhận diện logo & icon web/PWA
│   └── vendor/
│       └── three.min.js            # Three.js local (kèm lớp tương thích API r128)
├── css/
│   ├── fonts.css                   # Khai báo @font-face local
│   ├── design-system.css           # Token giao diện và thành phần dùng chung
│   ├── lab-theme.css               # Bảng màu phân môn, Phòng mô phỏng & chế độ tối
│   ├── main.css                    # Giao diện trang chủ, cài đặt, khu Hóa học
│   └── stem-subjects.css           # Bố cục màn hình mô phỏng 3D/2D, Tokamak, Trái Đất
├── js/
│   ├── core/
│   │   ├── math-utils.js           # Hàm toán học, động học liên tục, màu sắc & DOM
│   │   ├── i18n.js                 # Từ điển 6 ngôn ngữ, mẫu động và bộ nhớ đệm
│   │   └── sound-settings.js       # Trạng thái ứng dụng, âm thanh WebAudio, cài đặt
│   ├── chemistry/
│   │   ├── data.js                 # Dữ liệu nguyên tố, hóa chất, nhãn GHS và phản ứng
│   │   ├── reactions.js            # Bộ giải phương trình và hiện tượng hóa học
│   │   └── lab-ui.js               # Giao diện phòng thí nghiệm Hóa học & mô phỏng SVG
│   ├── stem/
│   │   ├── lessons-data.js         # Dữ liệu 45 bài Thiên văn, Hạt nhân, Trái Đất
│   │   ├── physics-lessons.js      # Dữ liệu 15 bài Vật lý (THCS - THPT)
│   │   ├── biology-lessons.js      # Dữ liệu 15 bài Sinh học (THCS - THPT)
│   │   ├── learning-progress.js    # Lưu tiến độ, quy trình 6 bước & chế độ hiển thị
│   │   ├── quiz-engine.js          # Bộ câu hỏi trắc nghiệm theo từng bài
│   │   ├── canvas-2d.js            # Các hàm vẽ chế độ 2D dự phòng cho 75 bài
│   │   └── engine.js               # Điều phối mô phỏng, điều khiển camera và nạp lười 3D
│   ├── scenes-3d/                  # Nạp khi mở màn hình 3D tương ứng
│   │   ├── three-kit.js            # Bộ khung dựng cảnh Three.js dùng chung
│   │   ├── glb-loader.js           # Nạp dữ liệu không gian 3D nền
│   │   ├── lab-cross-data.js       # Hình học nền phòng thí nghiệm 3D (GLB base64)
│   │   ├── lab-backdrop.js         # Nền 3D phòng thí nghiệm và các Hologram
│   │   ├── astronomy.js            # 15 cảnh 3D Thiên văn
│   │   ├── nuclear.js              # 15 cảnh 3D Hạt nhân
│   │   ├── earth.js                # 15 cảnh 3D Trái Đất
│   │   ├── physics.js              # 15 cảnh 3D Vật lý
│   │   └── biology.js              # 15 cảnh 3D Sinh học
│   └── app.js                      # Khởi tạo ứng dụng và gắn kết sự kiện DOM
├── scripts/
│   ├── validate-i18n.mjs           # Kiểm tra từ điển 6 ngôn ngữ
│   └── validate-schema.mjs         # Kiểm tra cấu trúc 75 bài mô phỏng và hóa chất
└── tests/
    └── smoke.spec.mjs              # 10 bài kiểm thử E2E bằng Playwright
```

## Cách chạy và kiểm tra

- **Mở trực tiếp**: Mở file `index.html` bằng trình duyệt (Chrome, Edge, Firefox).
- **Chạy qua static server** (khuyên dùng để đồng bộ đầy đủ với bộ kiểm thử):
  ```bash
  npx serve .
  ```
- **Chạy kiểm tra toàn bộ dự án**:
  ```bash
  npm test
  ```
