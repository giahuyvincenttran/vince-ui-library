# Đêm (`night`)

Kính tối, tím và hồng. Theme tối, màu cửa sổ `#090B14`.

Xem thử: `demo/portal.html?theme=night`, `demo/web.html?theme=night`, `demo/app.html?theme=night`.

## Cảm giác

Nền gần đen với ba quầng sáng tím, hồng, xanh ngọc. Panel là kính tối, viền rất mảnh. Nút chính là gradient tím sang hồng, thứ duy nhất tô đặc trên trang.

## Hợp với

- Công cụ dùng buổi tối hoặc trong phòng tối.
- Sản phẩm công nghệ, truyền thông, giải trí.

## Không hợp với

- Tài liệu cần in.
- Khách quen giao diện sáng, trung tính.

## Dùng trong portal, web, app

- Portal: mục đang chọn là tím nhạt trong suốt, không tranh chỗ với nút chính.
- Web: tiêu đề lớn dùng `ui-grad` cho một cụm từ, phần còn lại để trắng.
- App: hợp với màn hình OLED vì nền gần đen.

## Màu theo vai trò

| Vai trò | Biến | Màu trơn |
|---|---|---|
| Nền | `--bg` | `#090B14` |
| Panel | `--surface` | `#191B23` |
| Chữ chính | `--text` | `#F2F3F8` |
| Chữ phụ | `--muted` | `#C8C9CF` |
| Chữ mờ | `--faint` | `#B5B7BD` |
| Màu chính | `--primary` | `#8B6CFF` |
| Màu phụ | `--secondary` | `#34E3D4` |
| Nền nút chính | `--cta-bg` | `#7452EE` |
| Chữ nút chính | `--cta-text` | `#FFFFFF` |
| Nền mục đang chọn | `--active-bg` | `#403477` |
| Chữ mục đang chọn | `--active-text` | `#F2F3F8` |
| Thành công | `--success` | `#3DDC97` |
| Cảnh báo | `--warning` | `#FFC857` |
| Lỗi, xoá | `--danger` | `#FF4D5E` |
| Thông tin | `--info` | `#6CB8FF` |

Màu có độ trong được trộn lên màu cửa sổ, gradient lấy màu đầu. Giá trị CSS đầy đủ ở khối `[data-theme="night"]` trong `css/themes.css`.

## Độ rõ của chữ

| Chữ chính | Chữ phụ | Chữ mờ | Link | Nút chính | Mục đang chọn | Nhãn trạng thái | Tiêu đề tô màu |
|---|---|---|---|---|---|---|---|
| 8,1 | 6,1 | 5,3 | 6 | 4,9 | 5,5 | 5,2 | 5,3 |

Tỉ lệ tương phản WCAG, tính ở chỗ xấu nhất của nền và panel. Mốc cho chữ thường là 4,5, cho tiêu đề lớn (`ui-grad`, đặt thẳng trên nền) là 3.
