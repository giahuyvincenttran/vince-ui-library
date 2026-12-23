# Ngà (`soft`)

Nền ngà, khối nổi mềm, xanh coban. Theme sáng, màu cửa sổ `#F0EDE7`.

Xem thử: `demo/portal.html?theme=soft`, `demo/web.html?theme=soft`, `demo/app.html?theme=soft`.

## Cảm giác

Panel gần cùng màu nền, nổi lên nhờ ánh trắng góc trên trái và bóng nâu ấm góc dưới phải. Ô nhập lõm xuống. Xanh coban chỉ dùng cho hành động và mục đang chọn.

## Hợp với

- Portal, form, dashboard dùng cả ngày.
- Công cụ giao cho khách doanh nghiệp.

## Không hợp với

- Đặt trên ảnh hoặc video: khối nổi cần nền trơn đúng màu.
- Máy chiếu yếu: bóng mờ gần như mất.

## Dùng trong portal, web, app

- Portal: theme dễ đọc nhất cho bảng nhiều dòng.
- Web: để khoảng trống rộng giữa các panel cho bóng có chỗ hiện.
- App: panel nên cách nhau ít nhất 16 px.

## Màu theo vai trò

| Vai trò | Biến | Màu trơn |
|---|---|---|
| Nền | `--bg` | `#F0EDE7` |
| Panel | `--surface` | `#F4F1EC` |
| Chữ chính | `--text` | `#3A3D4B` |
| Chữ phụ | `--muted` | `#52545F` |
| Chữ mờ | `--faint` | `#5E6069` |
| Màu chính | `--primary` | `#1F4FD8` |
| Màu phụ | `--secondary` | `#14A396` |
| Nền nút chính | `--cta-bg` | `#2C64F2` |
| Chữ nút chính | `--cta-text` | `#FFFFFF` |
| Nền mục đang chọn | `--active-bg` | `#2C64F2` |
| Chữ mục đang chọn | `--active-text` | `#FFFFFF` |
| Thành công | `--success` | `#1E9E5A` |
| Cảnh báo | `--warning` | `#F2A21E` |
| Lỗi, xoá | `--danger` | `#E0364C` |
| Thông tin | `--info` | `#2A6FDB` |

Màu có độ trong được trộn lên màu cửa sổ, gradient lấy màu đầu. Giá trị CSS đầy đủ ở khối `[data-theme="soft"]` trong `css/themes.css`.

## Độ rõ của chữ

| Chữ chính | Chữ phụ | Chữ mờ | Link | Nút chính | Mục đang chọn | Nhãn trạng thái | Tiêu đề tô màu |
|---|---|---|---|---|---|---|---|
| 9,6 | 6,7 | 5,6 | 5,7 | 5 | 5 | 4,6 | 4,4 |

Tỉ lệ tương phản WCAG, tính ở chỗ xấu nhất của nền và panel. Mốc cho chữ thường là 4,5, cho tiêu đề lớn (`ui-grad`, đặt thẳng trên nền) là 3.
