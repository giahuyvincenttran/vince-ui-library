# Thép (`slate`)

Xanh thép, nút viền, điểm nhấn xanh lơ. Theme tối, màu cửa sổ `#5A6B8F`.

Xem thử: `demo/portal.html?theme=slate`, `demo/web.html?theme=slate`, `demo/app.html?theme=slate`.

## Cảm giác

Nền xanh thép, panel tối hơn nền một bậc, nút thường chỉ có viền. Xanh lơ dùng cho nút chính và vòng sáng quanh mục đang chọn. Thanh trượt có con trượt dẹt.

## Hợp với

- Dashboard kỹ thuật, giám sát, vận hành.
- Tool nội bộ nhiều thông số.

## Không hợp với

- Trang đọc dài.
- Sản phẩm cần cảm giác ấm, thân thiện.

## Dùng trong portal, web, app

- Portal: đi tốt với `data-density="compact"`.
- Web: hợp trang sản phẩm kỹ thuật.
- Bảng: mục đang chọn có vòng sáng, tránh tô thêm màu nền khác.

## Màu theo vai trò

| Vai trò | Biến | Màu trơn |
|---|---|---|
| Nền | `--bg` | `#5A6B8F` |
| Panel | `--surface` | `#3F4C67` |
| Chữ chính | `--text` | `#FFFFFF` |
| Chữ phụ | `--muted` | `#EBEDF2` |
| Chữ mờ | `--faint` | `#DEE1E9` |
| Màu chính | `--primary` | `#5ED6F0` |
| Màu phụ | `--secondary` | `#5ED6F0` |
| Nền nút chính | `--cta-bg` | `#7BE2F7` |
| Chữ nút chính | `--cta-text` | `#0E2233` |
| Nền mục đang chọn | `--active-bg` | `#5A7195` |
| Chữ mục đang chọn | `--active-text` | `#C9F6FF` |
| Thành công | `--success` | `#3DDC97` |
| Cảnh báo | `--warning` | `#FFD27A` |
| Lỗi, xoá | `--danger` | `#FF7A88` |
| Thông tin | `--info` | `#6CB8FF` |

Màu có độ trong được trộn lên màu cửa sổ, gradient lấy màu đầu. Giá trị CSS đầy đủ ở khối `[data-theme="slate"]` trong `css/themes.css`.

## Độ rõ của chữ

| Chữ chính | Chữ phụ | Chữ mờ | Link | Nút chính | Mục đang chọn | Nhãn trạng thái | Tiêu đề tô màu |
|---|---|---|---|---|---|---|---|
| 8,3 | 6,9 | 6 | 6,2 | 8,2 | 6,4 | 4,7 | 3,9 |

Tỉ lệ tương phản WCAG, tính ở chỗ xấu nhất của nền và panel. Mốc cho chữ thường là 4,5, cho tiêu đề lớn (`ui-grad`, đặt thẳng trên nền) là 3.
