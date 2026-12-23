# Đào (`peach`)

Kem, hồng đào, khối phồng như đất sét. Theme sáng, màu cửa sổ `#E9DAD6`.

Xem thử: `demo/portal.html?theme=peach`, `demo/web.html?theme=peach`, `demo/app.html?theme=peach`.

## Cảm giác

Panel kem bo góc lớn 26 px trên nền hồng ngả tím. Nút trắng phồng, nút chính hồng đào chữ nâu đậm.

## Hợp với

- Làm đẹp, mẹ và bé, quà tặng, đồ ngọt.
- Lớp học, cộng đồng thân thiện.

## Không hợp với

- Tài chính, pháp lý, kỹ thuật.

## Dùng trong portal, web, app

- Web: hợp trang đăng ký, thiệp mời.
- Portal: dùng được, nhưng hồng đào gần màu cảnh báo nên nhãn trạng thái phải có chữ.
- App: nút phồng to, hợp thao tác bằng ngón cái.

## Màu theo vai trò

| Vai trò | Biến | Màu trơn |
|---|---|---|
| Nền | `--bg` | `#E9DAD6` |
| Panel | `--surface` | `#FBF5EE` |
| Chữ chính | `--text` | `#453B46` |
| Chữ phụ | `--muted` | `#5C535B` |
| Chữ mờ | `--faint` | `#675D65` |
| Màu chính | `--primary` | `#EC9C80` |
| Màu phụ | `--secondary` | `#8DB6E0` |
| Nền nút chính | `--cta-bg` | `#F6B9A2` |
| Chữ nút chính | `--cta-text` | `#3A2B30` |
| Nền mục đang chọn | `--active-bg` | `#F6B9A2` |
| Chữ mục đang chọn | `--active-text` | `#3A2B30` |
| Thành công | `--success` | `#1E9E5A` |
| Cảnh báo | `--warning` | `#F0A64A` |
| Lỗi, xoá | `--danger` | `#D94A5C` |
| Thông tin | `--info` | `#2A6FDB` |

Màu có độ trong được trộn lên màu cửa sổ, gradient lấy màu đầu. Giá trị CSS đầy đủ ở khối `[data-theme="peach"]` trong `css/themes.css`.

## Độ rõ của chữ

| Chữ chính | Chữ phụ | Chữ mờ | Link | Nút chính | Mục đang chọn | Nhãn trạng thái | Tiêu đề tô màu |
|---|---|---|---|---|---|---|---|
| 9,1 | 6,3 | 5,4 | 5 | 6,1 | 6,1 | 4,6 | 3,1 |

Tỉ lệ tương phản WCAG, tính ở chỗ xấu nhất của nền và panel. Mốc cho chữ thường là 4,5, cho tiêu đề lớn (`ui-grad`, đặt thẳng trên nền) là 3.
