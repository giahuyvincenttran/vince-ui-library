# Ngọc trai (`pearl`)

Kính viền ánh cầu vồng trên nền be, tím. Theme sáng, màu cửa sổ `#EFE7DF`.

Xem thử: `demo/portal.html?theme=pearl`, `demo/web.html?theme=pearl`, `demo/app.html?theme=pearl`.

## Cảm giác

Kính viền ánh tím và xanh ngọc trên nền be, vệt bóng xám đổ chéo ở góc trên phải. Nút tím bóng có ánh tím đổ xuống nền.

## Hợp với

- Sản phẩm AI, công nghệ cao cấp, mỹ phẩm.
- Portfolio, trang giới thiệu.

## Không hợp với

- Nền ảnh nhiều chi tiết: viền cầu vồng bị lẫn.

## Dùng trong portal, web, app

- Web: `ui-grad` ra tím sang xanh ngọc, hợp một cụm từ trong tiêu đề.
- Portal: hợp trang tổng quan, trang cá nhân.
- App: ít panel lớn thì viền ánh màu mới rõ.

## Màu theo vai trò

| Vai trò | Biến | Màu trơn |
|---|---|---|
| Nền | `--bg` | `#EFE7DF` |
| Panel | `--surface` | `#F9F6F3` |
| Chữ chính | `--text` | `#33313F` |
| Chữ phụ | `--muted` | `#4B4855` |
| Chữ mờ | `--faint` | `#585561` |
| Màu chính | `--primary` | `#6246EA` |
| Màu phụ | `--secondary` | `#3FC4AE` |
| Nền nút chính | `--cta-bg` | `#7C5CF0` |
| Chữ nút chính | `--cta-text` | `#FFFFFF` |
| Nền mục đang chọn | `--active-bg` | `#7C5CF0` |
| Chữ mục đang chọn | `--active-text` | `#FFFFFF` |
| Thành công | `--success` | `#1E9E5A` |
| Cảnh báo | `--warning` | `#F2A21E` |
| Lỗi, xoá | `--danger` | `#E0364C` |
| Thông tin | `--info` | `#2A6FDB` |

Màu có độ trong được trộn lên màu cửa sổ, gradient lấy màu đầu. Giá trị CSS đầy đủ ở khối `[data-theme="pearl"]` trong `css/themes.css`.

## Độ rõ của chữ

| Chữ chính | Chữ phụ | Chữ mờ | Link | Nút chính | Mục đang chọn | Nhãn trạng thái | Tiêu đề tô màu |
|---|---|---|---|---|---|---|---|
| 7,8 | 5,5 | 4,5 | 5,8 | 4,5 | 4,5 | 4,7 | 3,6 |

Tỉ lệ tương phản WCAG, tính ở chỗ xấu nhất của nền và panel. Mốc cho chữ thường là 4,5, cho tiêu đề lớn (`ui-grad`, đặt thẳng trên nền) là 3.
