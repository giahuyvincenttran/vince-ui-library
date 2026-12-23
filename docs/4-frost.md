# Băng (`frost`)

Kính trắng trên nền xanh trời. Theme sáng, màu cửa sổ `#BCDDF3`.

Xem thử: `demo/portal.html?theme=frost`, `demo/web.html?theme=frost`, `demo/app.html?theme=frost`.

## Cảm giác

Kính trắng sữa mỏng trên xanh trời, viền trắng dày 1,5 px. Nút chính xanh dương đặc để tách khỏi mục đang chọn (kính trắng sáng).

## Hợp với

- Sức khoẻ, thời tiết, du lịch, dịch vụ gia đình.
- Giao diện nhẹ, ít nút.

## Không hợp với

- Trang có nhiều trạng thái bật tắt: mục đang chọn chỉ sáng hơn, không đổi màu.

## Dùng trong portal, web, app

- Portal: thêm icon hoặc chữ đậm cho mục đang chọn.
- Web: hợp với ảnh thật có trời, nước, không gian sáng.
- App: viền trắng dày giúp vùng bấm rõ trên màn nhỏ.

## Màu theo vai trò

| Vai trò | Biến | Màu trơn |
|---|---|---|
| Nền | `--bg` | `#BCDDF3` |
| Panel | `--surface` | `#D4E9F7` |
| Chữ chính | `--text` | `#1B3248` |
| Chữ phụ | `--muted` | `#2F465C` |
| Chữ mờ | `--faint` | `#3A5268` |
| Màu chính | `--primary` | `#0A5BA8` |
| Màu phụ | `--secondary` | `#0FA39A` |
| Nền nút chính | `--cta-bg` | `#1A74C2` |
| Chữ nút chính | `--cta-text` | `#FFFFFF` |
| Nền mục đang chọn | `--active-bg` | `#FCFDFE` |
| Chữ mục đang chọn | `--active-text` | `#0E2A45` |
| Thành công | `--success` | `#1E9E5A` |
| Cảnh báo | `--warning` | `#F2A21E` |
| Lỗi, xoá | `--danger` | `#E0364C` |
| Thông tin | `--info` | `#2A6FDB` |

Màu có độ trong được trộn lên màu cửa sổ, gradient lấy màu đầu. Giá trị CSS đầy đủ ở khối `[data-theme="frost"]` trong `css/themes.css`.

## Độ rõ của chữ

| Chữ chính | Chữ phụ | Chữ mờ | Link | Nút chính | Mục đang chọn | Nhãn trạng thái | Tiêu đề tô màu |
|---|---|---|---|---|---|---|---|
| 7,8 | 5,8 | 4,8 | 5,9 | 4,9 | 12,7 | 4,8 | 3,6 |

Tỉ lệ tương phản WCAG, tính ở chỗ xấu nhất của nền và panel. Mốc cho chữ thường là 4,5, cho tiêu đề lớn (`ui-grad`, đặt thẳng trên nền) là 3.
