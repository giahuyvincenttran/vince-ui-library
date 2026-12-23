# Hải đăng (`beacon`)

Kính trên nền teal đậm, một góc sáng cam. Theme tối, màu cửa sổ `#06302C`.

Xem thử: `demo/portal.html?theme=beacon`, `demo/web.html?theme=beacon`, `demo/app.html?theme=beacon`.

## Cảm giác

Nền teal đậm chuyển sáng mềm, một nguồn sáng cam ở góc dưới trái. Panel là kính. Cam sang đỏ là hành động, teal là mục đang chọn. Phía sau kính chỉ có ánh sáng, không có vật thể.

## Hợp với

- Trang đăng ký, portal học viên, đào tạo.
- Màn hình chờ, bảng điều khiển livestream.

## Không hợp với

- Trang cần nền trung tính, nhiều chữ.
- Bản in.

## Dùng trong portal, web, app

- Web: một nút cam mỗi màn, để cam giữ vai trò hành động.
- Portal: teal cho mục đang chọn, nhãn trạng thái vẫn theo bộ màu chung.
- Khi thêm màu nền, đừng để cam chồng lên teal vì sẽ ra nâu đục.

## Màu theo vai trò

| Vai trò | Biến | Màu trơn |
|---|---|---|
| Nền | `--bg` | `#06302C` |
| Panel | `--surface` | `#1E3C39` |
| Chữ chính | `--text` | `#FFFFFF` |
| Chữ phụ | `--muted` | `#E1E6E6` |
| Chữ mờ | `--faint` | `#C8D1D1` |
| Màu chính | `--primary` | `#FF8A35` |
| Màu phụ | `--secondary` | `#4FD6C4` |
| Nền nút chính | `--cta-bg` | `#FF9440` |
| Chữ nút chính | `--cta-text` | `#0D0D0D` |
| Nền mục đang chọn | `--active-bg` | `#0E7F73` |
| Chữ mục đang chọn | `--active-text` | `#FFFFFF` |
| Thành công | `--success` | `#3DDC97` |
| Cảnh báo | `--warning` | `#FFC247` |
| Lỗi, xoá | `--danger` | `#FF4B55` |
| Thông tin | `--info` | `#6CB8FF` |

Màu có độ trong được trộn lên màu cửa sổ, gradient lấy màu đầu. Giá trị CSS đầy đủ ở khối `[data-theme="beacon"]` trong `css/themes.css`.

## Độ rõ của chữ

| Chữ chính | Chữ phụ | Chữ mờ | Link | Nút chính | Mục đang chọn | Nhãn trạng thái | Tiêu đề tô màu |
|---|---|---|---|---|---|---|---|
| 7,8 | 6,5 | 5,5 | 5,1 | 5,8 | 4,9 | 5,6 | 1,2 |

Tỉ lệ tương phản WCAG, tính ở chỗ xấu nhất của nền và panel. Mốc cho chữ thường là 4,5, cho tiêu đề lớn (`ui-grad`, đặt thẳng trên nền) là 3. Nền theme này đổi màu mạnh, nên tiêu đề tô màu chỉ đặt ở vùng teal đậm hoặc xanh đậm, tránh góc sáng và vùng cam.
