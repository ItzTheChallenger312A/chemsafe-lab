# OmniLab STEM (chemsafe-lab)

Không gian học tập STEM tương tác cho 4 lĩnh vực khoa học, chạy hoàn toàn offline ngay khi mở file `index.html` hoặc triển khai trên static hosting (GitHub Pages).

## Các lĩnh vực hỗ trợ

1. **Hóa học (ChemSafe Lab)**
   - Mô phỏng phản ứng giữa 2 chất với hiệu ứng bọt khí, kết tủa, khói, đổi màu, pH, nhiệt độ và mức độ nguy hiểm GHS.
   - Tích hợp Bảng tuần hoàn các nguyên tố, tra cứu nhanh theo tên/công thức và tình huống xử lý sự cố an toàn phòng thí nghiệm.
2. **Hệ thiên văn** — 15 bài mô phỏng 3D WebGL (và 2.5D dự phòng): chu trình p-p, chu trình CNO, tiến hóa sao, quỹ đạo hành tinh, định luật Kepler, vận tốc vũ trụ, thủy triều, nhật/nguyệt thực, quang phổ sao, biểu đồ H-R, dịch chuyển Doppler, quá cảnh ngoại hành tinh và thấu kính hấp dẫn lỗ đen.
3. **Vật lý hạt nhân** — 15 bài mô phỏng 3D WebGL (và 2.5D dự phòng): phản ứng dây chuyền, điều khiển lò phản ứng, ngưỡng tới hạn, mật độ nơtron, tách tia alpha/beta trong từ trường, che chắn gamma, chu kỳ bán rã, định tuổi đồng vị, năng lượng liên kết, quá nhiệt vùng hoạt, an toàn thụ động, làm chậm nơtron, phân hạch U-235, nhiệt hạch D-T và mặt cắt Tokamak.
4. **Khoa học Trái Đất** — 15 bài mô phỏng 3D WebGL (và 2.5D dự phòng): cấu trúc các lớp Trái Đất (kèm biểu đồ độ sâu và 5 câu hỏi trắc nghiệm), đối lưu manti, ranh giới mảng kiến tạo, sóng địa chấn, độ nhớt dung nham, hiệu ứng nhà kính, chu trình cacbon, hải lưu bề mặt, hoàn lưu nhiệt muối, ENSO, tầng ozone, chu trình nước và từ trường Trái Đất.
5. **Đa ngôn ngữ**: Hỗ trợ 6 ngôn ngữ (Tiếng Việt, English, 中文, 日本語, 한국어, Français) cùng âm thanh WebAudio tổng hợp.

## Cấu trúc thư mục

```text
chemsafe-lab/
├── index.html                      # Khung HTML chính + nạp có thứ tự các module
├── README.md                       # Tài liệu dự án
├── project-review.txt              # Báo cáo rà soát và trạng thái khắc phục
├── assets/
│   ├── fonts/                      # Font local Be Vietnam Pro & JetBrains Mono
│   └── vendor/
│       └── three.min.js            # Three.js local (kèm lớp tương thích API r128)
├── css/
│   ├── fonts.css                   # Khai báo @font-face local
│   ├── main.css                    # Giao diện chung, trang chủ, cài đặt, Hóa học
│   └── stem-subjects.css           # Giao diện mô phỏng 3D/2.5D, Tokamak, Trái Đất
└── js/
    ├── core/
    │   ├── math-utils.js           # Hàm toán học, màu sắc, DOM và chuyển đổi localStorage
    │   ├── i18n.js                 # Từ điển 6 ngôn ngữ, lazy RegExp và bộ nhớ đệm
    │   └── sound-settings.js       # Trạng thái ứng dụng, âm thanh WebAudio, cài đặt
    ├── chemistry/
    │   ├── data.js                 # Dữ liệu nguyên tố, hóa chất, nhãn GHS và phản ứng mẫu
    │   ├── reactions.js            # Bộ giải phương trình và hiện tượng hóa học
    │   └── lab-ui.js               # Giao diện phòng thí nghiệm Hóa học & mô phỏng SVG
    ├── stem/
    │   ├── lessons-data.js         # Dữ liệu 45 bài mô phỏng, thông số, chi tiết khoa học
    │   ├── canvas-2d.js            # Các hàm vẽ nền 2.5D dự phòng cho cả 45 bài
    │   └── engine.js               # Điều phối mô phỏng, điều khiển camera và nạp lười 3D
    ├── scenes-3d/                  # Chỉ nạp khi người dùng mở một môn 3D
    │   ├── three-kit.js            # Bộ khung dựng cảnh Three.js và điều phối 45 scene 3D
    │   ├── astronomy.js            # 15 scene 3D Thiên văn
    │   ├── nuclear.js              # 15 scene 3D Hạt nhân
    │   └── earth.js                # 15 scene 3D Trái Đất
    └── app.js                      # Gắn kết DOM, điều hướng màn hình và khởi tạo
```

## Cách chạy

- **Mở trực tiếp (offline 100%)**: Mở đúp file `index.html` bằng trình duyệt (Chrome, Edge, Firefox) — không cần Internet, không cần Node.js hay bundler.
- **Chạy qua static server** (tùy chọn):
  ```bash
  npx serve .
  ```
  sau đó truy cập địa chỉ hiển thị trên trình duyệt.
