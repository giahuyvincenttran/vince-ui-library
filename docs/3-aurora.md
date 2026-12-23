# Hoàng hôn (`aurora`)

Kính trên nền chuyển từ xanh sang cam. Theme tối, màu cửa sổ `#17318A`.

Xem thử: `demo/portal.html?theme=aurora`, `demo/web.html?theme=aurora`, `demo/app.html?theme=aurora`.

## Cảm giác

Gradient xanh đậm, tím, hồng, cam phủ cả trang. Panel là kính có lớp chàm để chữ trắng đọc được. Nút chính và mục đang chọn là trắng đặc.

## Hợp với

- Trang sự kiện, trang giới thiệu, màn hình chờ.
- App sáng tạo, nội dung cảm xúc.

## Không hợp với

- Bảng số liệu dày.
- Trang dài có nhiều chữ đặt ngoài panel: nửa dưới nền sáng dần.

## Dùng trong portal, web, app

- Web: tiêu đề đặt ở nửa trên, nơi nền còn xanh tím.
- Portal: chỉ hợp với trang tổng quan ít bảng.
- Luôn đặt chữ nhỏ trong panel.

## Màu theo vai trò

| Vai trò | Biến | Màu trơn |
|---|---|---|
| Nền | `--bg` | `#17318A` |
| Panel | `--surface` | `#43458D` |
| Chữ chính | `--text` | `#FFFFFF` |
| Chữ phụ | `--muted` | `#F6F7FA` |
| Chữ mờ | `--faint` | `#ECEFF6` |
| Màu chính | `--primary` | `#7B5CF0` |
| Màu phụ | `--secondary` | `#9FF0FF` |
| Nền nút chính | `--cta-bg` | `#FFFFFF` |
| Chữ nút chính | `--cta-text` | `#5B3FCB` |
| Nền mục đang chọn | `--active-bg` | `#F3F5F9` |
| Chữ mục đang chọn | `--active-text` | `#4B33B8` |
| Thành công | `--success` | `#3DDC97` |
| Cảnh báo | `--warning` | `#FFD27A` |
| Lỗi, xoá | `--danger` | `#FF6B7A` |
| Thông tin | `--info` | `#6CB8FF` |

Màu có độ trong được trộn lên màu cửa sổ, gradient lấy màu đầu. Giá trị CSS đầy đủ ở khối `[data-theme="aurora"]` trong `css/themes.css`.

## Độ rõ của chữ

| Chữ chính | Chữ phụ | Chữ mờ | Link | Nút chính | Mục đang chọn | Nhãn trạng thái | Tiêu đề tô màu |
|---|---|---|---|---|---|---|---|
| 6,1 | 5,8 | 5,5 | 5,3 | 5,4 | 5,7 | 5,6 | 1,8 |

Tỉ lệ tương phản WCAG, tính ở chỗ xấu nhất của nền và panel. Mốc cho chữ thường là 4,5, cho tiêu đề lớn (`ui-grad`, đặt thẳng trên nền) là 3. Nền theme này đổi màu mạnh, nên tiêu đề tô màu chỉ đặt ở vùng teal đậm hoặc xanh đậm, tránh góc sáng và vùng cam.
