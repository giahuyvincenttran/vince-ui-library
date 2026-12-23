# Kim loại (`metal`)

Tấm kim loại xám, viền vát, cam. Theme sáng, màu cửa sổ `#F1F2F4`.

Xem thử: `demo/portal.html?theme=metal`, `demo/web.html?theme=metal`, `demo/app.html?theme=metal`.

## Cảm giác

Panel như tấm kim loại có sọc mảnh, viền vát hai lớp và ốc vít ở bốn góc. Nút bạc, nút chính cam bóng chữ nâu đen.

## Hợp với

- Phần cứng, thiết bị, xưởng, kho.
- Trang sản phẩm muốn có cá tính máy móc.

## Không hợp với

- Giao diện tối giản.
- Màn hình nhỏ có nhiều panel: viền kép chiếm chỗ.

## Dùng trong portal, web, app

- Portal: để ít panel lớn, trong đó chia bằng `ui-divider` và `ui-card`.
- Web: dùng cho trang giới thiệu thiết bị.
- Mỗi nút có nhiều lớp bóng, bảng dài nên dùng `ui-btn--ghost`.

## Màu theo vai trò

| Vai trò | Biến | Màu trơn |
|---|---|---|
| Nền | `--bg` | `#F1F2F4` |
| Panel | `--surface` | `#FCFCFD` |
| Chữ chính | `--text` | `#3E3F43` |
| Chữ phụ | `--muted` | `#535458` |
| Chữ mờ | `--faint` | `#5A5C60` |
| Màu chính | `--primary` | `#F26A1B` |
| Màu phụ | `--secondary` | `#4A515C` |
| Nền nút chính | `--cta-bg` | `#FF9A55` |
| Chữ nút chính | `--cta-text` | `#241204` |
| Nền mục đang chọn | `--active-bg` | `#FF9A55` |
| Chữ mục đang chọn | `--active-text` | `#241204` |
| Thành công | `--success` | `#1E9E5A` |
| Cảnh báo | `--warning` | `#F5A524` |
| Lỗi, xoá | `--danger` | `#E0364C` |
| Thông tin | `--info` | `#2A6FDB` |

Màu có độ trong được trộn lên màu cửa sổ, gradient lấy màu đầu. Giá trị CSS đầy đủ ở khối `[data-theme="metal"]` trong `css/themes.css`.

## Độ rõ của chữ

| Chữ chính | Chữ phụ | Chữ mờ | Link | Nút chính | Mục đang chọn | Nhãn trạng thái | Tiêu đề tô màu |
|---|---|---|---|---|---|---|---|
| 9 | 6,5 | 5,7 | 5,1 | 5,5 | 5,5 | 4,5 | 3,2 |

Tỉ lệ tương phản WCAG, tính ở chỗ xấu nhất của nền và panel. Mốc cho chữ thường là 4,5, cho tiêu đề lớn (`ui-grad`, đặt thẳng trên nền) là 3.
