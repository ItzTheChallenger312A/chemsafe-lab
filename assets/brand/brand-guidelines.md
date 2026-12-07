# OmniLab STEM — Hướng dẫn sử dụng Logo & Nhận diện

Tài liệu quy chuẩn nhanh cho bộ nhận diện **Tâm Hội Tụ (Cross-Lab Nexus)** của dự án **OmniLab STEM** (`chemsafe-lab`).

---

## 1. Ý tưởng cốt lõi

- **Ý tưởng:** Bốn khối cánh vát góc hội tụ theo trục 45 độ quanh buồng bát giác và hạt nhân kim cương ở tâm, mô phỏng kiến trúc 4 lĩnh vực khoa học giao nhau (**Hóa học**, **Hệ thiên văn**, **Vật lý hạt nhân**, **Khoa học Trái Đất**) trong một không gian học tập an toàn.
- **Thành phần:**
  - **Biểu tượng (Symbol):** 4 cánh kiến trúc + 1 hạt nhân tâm, dựng hoàn toàn bằng đường vector hình học chuẩn lưới trên khung `256 x 256`.
  - **Chữ thương hiệu (Wordmark):** Chữ `OmniLab` (Be Vietnam Pro Bold, đã chuyển thành `<path>` thuần túy) kết hợp huy hiệu `STEM` (Be Vietnam Pro SemiBold, cắt âm bản `fill-rule="evenodd"`).
- **Biến thể cung cấp trong `assets/brand/`:**
  - Lockup ngang (`omnilab-horizontal-*`): dùng cho header web, slide, tài liệu, banner README.
  - Lockup dọc (`omnilab-stacked-*`): dùng cho màn hình chờ, thẻ vuông, ấn phẩm trình chiếu.
  - Biểu tượng độc lập (`omnilab-symbol-*`): dùng cho avatar, nút thương hiệu (`40x40` px), icon ứng dụng và favicon.
  - Chỉ chữ (`omnilab-wordmark-*`): dùng khi không gian theo chiều dọc quá hẹp để đặt kèm biểu tượng.

---

## 2. Khoảng thở an toàn (Clear Space)

- **Đơn vị chuẩn `1x`:** bằng chiều ngang/cao phần hạt nhân kim cương ở tâm biểu tượng (tương đương ~`35` đơn vị trên khung `256 x 256`).
- Giữ khoảng trống tối thiểu **`1x`** (khuyến nghị **`1.5x`** ở tiêu đề lớn) ở cả 4 phía xung quanh biểu tượng hoặc lockup. Không đặt chữ, đường viền hay nút thao tác xâm lấn vào vùng này.

---

## 3. Kích thước tối thiểu

| Biến thể | Màn hình (Screen) | In ấn (Print) | Ghi chú |
|---|---|---|---|
| Lockup ngang (`omnilab-horizontal-*`) | Rộng tối thiểu `120 px` | Rộng tối thiểu `32 mm` | Dưới mức này hãy tách dùng riêng biểu tượng |
| Lockup dọc (`omnilab-stacked-*`) | Rộng tối thiểu `96 px` | Rộng tối thiểu `26 mm` | Phù hợp bố cục vuông/dọc |
| Biểu tượng chuẩn (`omnilab-symbol-*`) | `28 px` | `8 mm` | Dùng cho thẻ card và giao diện chính |
| Biểu tượng cỡ nhỏ (`omnilab-symbol-small*`, `-favicon`) | `16 px` | `5 mm` | Đã nới rãnh chéo lên 27 đơn vị để giữ độ thoáng |

---

## 4. Hệ màu chuẩn

### Màu chính thức cho logo

| Tên màu | Vai trò | HEX | RGB | CMYK (ước lượng) | Pantone (gần đúng) |
|---|---|---|---|---|---|
| **Lab Navy** | Nền sáng (4 cánh, chữ `OmniLab`) & nền App Icon | `#0E2942` | `14, 41, 66` | `79 38 0 74` | `5395 C` |
| **Omni Cyan** | Nền sáng (hạt nhân tâm, nhãn `STEM`) & bản 1 màu | `#0284C7` | `2, 132, 199` | `99 34 0 22` | `2193 C` |
| **Lab Frost** | Giao diện tối `#060B12` (4 cánh, chữ `OmniLab`) | `#F8FAFC` | `248, 250, 252` | `2 1 0 1` | `Cool Gray 1 C` |
| **Sky Glow** | Giao diện tối `#060B12` (hạt nhân tâm, nhãn `STEM`) | `#38BDF8` | `56, 189, 248` | `77 24 0 3` *(RGB màn hình)* | `298 C` |
| **Pure Ink** | Đơn sắc đen (in ấn 1 màu, khắc laser) | `#000000` | `0, 0, 0` | `0 0 0 100` | `Black C` |
| **Pure White** | Đơn sắc trắng nghịch đảo trên nền sẫm/ảnh | `#FFFFFF` | `255, 255, 255` | `0 0 0 0` | `—` |

*(Lưu ý kỹ thuật: các bản `*-dark.svg` và `*-white.svg` đã được tinh giảm độ dày nét khoảng 3% để bù hiệu ứng phồng quang học khi hiển thị chữ/hình sáng trên nền tối. Các mã Pantone/CMYK là giá trị quy đổi tham khảo, cần đối chiếu quạt màu vật lý trước khi in ấn số lượng lớn.)*

### Phối hợp nền hợp lệ
- **Nền trắng / sáng (`#FFFFFF`, `#F6F8FA`):** dùng `*-color.svg`, `*-black.svg` hoặc `*-mono-0284c7.svg`.
- **Nền tối của ứng dụng (`#060B12`, `#0E2942`):** dùng `*-dark.svg` hoặc `*-white.svg`.
- **Nền ảnh hoặc nền nhiều chi tiết:** đặt trên ô bo góc `#0E2942` (như `omnilab-symbol-app-icon.svg`) hoặc dùng bản trắng/đen tại vùng nền thoáng đồng nhất.

---

## 5. Kiểu chữ thương hiệu (Typography)

- **Wordmark logo:** Dựng trên nền **Be Vietnam Pro Bold** (`OmniLab`) và **Be Vietnam Pro SemiBold** (`STEM`) — bộ font nguồn mở SIL Open Font License đã có sẵn trong `assets/fonts/`. Toàn bộ file SVG giao diện đã được chuyển sang `<path>`, **không phụ thuộc font cài trên máy người dùng**.
- **Hệ chữ giao diện & tài liệu đi kèm:**
  - Tiêu đề & nội dung: `Be Vietnam Pro` (`400`, `500`, `600`, `700`, `800`), fallback `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`.
  - Số liệu khoa học & thông số kỹ thuật: `JetBrains Mono`, fallback `ui-monospace, Menlo, monospace`.

---

## 6. Những điều cần tránh

- Không kéo dãn, bóp méo tỷ lệ hay xoay góc nghiêng (giữ nguyên trục 45 độ thiết kế sẵn).
- Không tự gõ lại chữ `OmniLab STEM` bằng font khác thay thế file path gốc.
- Không đổ bóng (`drop-shadow`), viền ngoài (`stroke` bao quanh), hay tự ý pha 4 màu cầu vồng vào 4 cánh làm mất tính thống nhất.
- Không tách rời vị trí hoặc thay đổi tỷ lệ kích thước giữa biểu tượng và wordmark trong các file lockup.
- Không dùng file bản chuẩn ở cỡ `16 px`; hãy dùng `omnilab-symbol-favicon.svg`, `web/favicon.ico` hoặc `omnilab-symbol-small.svg`.

---

## 7. Danh mục file & ghi chú bàn giao

- `assets/brand/omnilab-symbol-*.svg`: Biểu tượng chuẩn (`color`, `dark`, `black`, `white`, `mono-0284c7`, `small`, `small-dark`, `square`, `app-icon`, `favicon`).
- `assets/brand/omnilab-horizontal-*.svg`: Lockup ngang (`color`, `dark`, `black`, `white`, `mono-0284c7`).
- `assets/brand/omnilab-stacked-*.svg`: Lockup dọc (`color`, `dark`, `black`, `white`).
- `assets/brand/omnilab-wordmark-*.svg`: Chỉ chữ thương hiệu (`color`, `dark`, `black`, `white`).
- `assets/brand/web/`: Bộ biểu tượng web/PWA (`favicon.ico`, `favicon-16/32/48.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `maskable-512.png`, `site.webmanifest`).
- `assets/brand/png/`: Ảnh PNG nền trong suốt độ phân giải cao (`1024 px` symbol, `1200 px` lockup ngang, `800 px` lockup dọc).
- **Kiểm tra pháp lý:** Đã rà soát hình khối để tránh trùng lặp trong thư viện mẫu giáo dục; trước khi đăng ký sở hữu trí tuệ hoặc phát hành rộng rãi quy mô thương mại, cần tra cứu thêm tại cơ sở dữ liệu nhãn hiệu chính thức.

---

## 8. Hệ thống 4 logo phân môn (`assets/brand/subjects/`)

Phát triển đồng bộ từ lưới `256 x 256` và ngôn ngữ hình khối đặc của **Tâm Hội Tụ** (rãnh âm bản `18-22` đơn vị, góc vát 45°/60° kết hợp bo tròn, hai lớp màu nền-tâm), dùng cho 4 lựa chọn trên giao diện chính và tiêu đề từng phân môn:

| Phân môn | Tên biểu tượng | Màu nền sáng | Màu UI tối `#060B12` | File SVG |
|---|---|---|---|---|
| **01 · Hóa học** | Lõi Phản Ứng | `#0E2942` + `#0284C7` | `#F8FAFC` + `#22D3EE` (UI card `--accent-hex`) | `subjects/omnilab-chemistry-*.svg` |
| **02 · Hệ thiên văn** | Quỹ Đạo Quan Sát | `#0E2942` + `#7C3AED` | `#F8FAFC` + `#A78BFA` (UI card `--accent-hex`) | `subjects/omnilab-astronomy-*.svg` |
| **03 · Vật lý hạt nhân** | Nhân Phân Hạch | `#0E2942` + `#D97706` | `#F8FAFC` + `#FBBF24` (UI card `--accent-hex`) | `subjects/omnilab-nuclear-*.svg` |
| **04 · Khoa học Trái Đất** | Địa Cầu Kiến Tạo | `#0E2942` + `#059669` | `#F8FAFC` + `#34D399` (UI card `--accent-hex`) | `subjects/omnilab-earth-*.svg` |

*(Ghi chú: Trong `index.html`, cả 4 biểu tượng dùng lớp `.subject-mark-base` (`#F8FAFC`) và `.subject-mark-accent` (`var(--accent-hex)`) để tự động đồng bộ theo token màu của từng thẻ phân môn trong `css/lab-theme.css`. Các file `*-black.svg`, `*-white.svg` và PNG `512 px` tại `assets/brand/subjects/png/` dùng cho slide, tài liệu và in ấn độc lập.)*
