# Sương (`mist`)

Kính trên nền xám, xanh thép. Theme sáng, màu cửa sổ `#DDE1E6`.

Xem thử: `demo/portal.html?theme=mist`, `demo/web.html?theme=mist`, `demo/app.html?theme=mist`.

## Cảm giác

Kính trong trên nền xám trung tính, viền trắng 1,5 px. Xanh thép cho nút chính và mục đang chọn.

## Hợp với

- SaaS, portal công việc, quản lý dự án.
- Doanh nghiệp cần trung tính, lịch sự.

## Không hợp với

- Thương hiệu cần màu rực.

## Dùng trong portal, web, app

- Portal: lựa chọn an toàn khi có nhiều phòng ban cùng dùng.
- Web: thêm ảnh thật cho trang bớt lạnh.
- Hợp với biểu đồ nhiều màu vì nền không lẫn màu.

## Màu theo vai trò

| Vai trò | Biến | Màu trơn |
|---|---|---|
| Nền | `--bg` | `#DDE1E6` |
| Panel | `--surface` | `#ECEEF1` |
| Chữ chính | `--text` | `#313844` |
| Chữ phụ | `--muted` | `#494F5A` |
| Chữ mờ | `--faint` | `#565C67` |
| Màu chính | `--primary` | `#3E6AA8` |
| Màu phụ | `--secondary` | `#2A9AA8` |
| Nền nút chính | `--cta-bg` | `#4A73AE` |
| Chữ nút chính | `--cta-text` | `#FFFFFF` |
| Nền mục đang chọn | `--active-bg` | `#4A73AE` |
| Chữ mục đang chọn | `--active-text` | `#FFFFFF` |
| Thành công | `--success` | `#1E9E5A` |
| Cảnh báo | `--warning` | `#F2A21E` |
| Lỗi, xoá | `--danger` | `#E0364C` |
| Thông tin | `--info` | `#2A6FDB` |

Màu có độ trong được trộn lên màu cửa sổ, gradient lấy màu đầu. Giá trị CSS đầy đủ ở khối `[data-theme="mist"]` trong `css/themes.css`.

## Độ rõ của chữ

| Chữ chính | Chữ phụ | Chữ mờ | Link | Nút chính | Mục đang chọn | Nhãn trạng thái | Tiêu đề tô màu |
|---|---|---|---|---|---|---|---|
| 8,2 | 5,7 | 4,7 | 5,7 | 4,8 | 4,8 | 4,9 | 3 |

Tỉ lệ tương phản WCAG, tính ở chỗ xấu nhất của nền và panel. Mốc cho chữ thường là 4,5, cho tiêu đề lớn (`ui-grad`, đặt thẳng trên nền) là 3.
