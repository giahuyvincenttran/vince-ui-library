# Vince UI Library

Bộ giao diện dùng chung cho web, app và portal: 10 theme, khoảng 45 thành phần, 3 khung trang. Chỉ cần HTML, CSS và một file JS nhỏ, không cần framework.

**Xem trực tiếp: https://giahuyvincenttran.github.io/vince-ui-library/**

## Lấy về

```powershell
git clone https://github.com/giahuyvincenttran/vince-ui-library.git
```

Lấy bản mới: `git pull`.

## Chạy trên máy

Cần Node.js. Chạy trong thư mục thư viện:

```powershell
node tools/serve.mjs
```

Mở địa chỉ lệnh in ra. Trang đầu là lưới 10 theme, có nút chuyển Portal, Web, App. Thanh ở đáy màn hình để đổi theme và đổi trang.

## 10 theme

| # | Tên | `data-theme` | Kiểu | Hợp nhất với | Hướng dẫn |
|---|---|---|---|---|---|
| 1 | Đêm | `night` | Tối | Công cụ dùng buổi tối, sản phẩm công nghệ | [1-night](docs/1-night.md) |
| 2 | Ngà | `soft` | Sáng | Portal, form, dashboard dùng cả ngày | [2-soft](docs/2-soft.md) |
| 3 | Hoàng hôn | `aurora` | Tối | Trang sự kiện, trang giới thiệu | [3-aurora](docs/3-aurora.md) |
| 4 | Băng | `frost` | Sáng | Sức khoẻ, du lịch, dịch vụ gia đình | [4-frost](docs/4-frost.md) |
| 5 | Thép | `slate` | Tối | Dashboard kỹ thuật, vận hành | [5-slate](docs/5-slate.md) |
| 6 | Đào | `peach` | Sáng | Làm đẹp, mẹ và bé, lớp học thân thiện | [6-peach](docs/6-peach.md) |
| 7 | Kim loại | `metal` | Sáng | Phần cứng, thiết bị, kho xưởng | [7-metal](docs/7-metal.md) |
| 8 | Sương | `mist` | Sáng | SaaS, portal công việc | [8-mist](docs/8-mist.md) |
| 9 | Ngọc trai | `pearl` | Sáng | Sản phẩm AI, mỹ phẩm, portfolio | [9-pearl](docs/9-pearl.md) |
| 10 | Hải đăng | `beacon` | Tối | Đào tạo, trang đăng ký, sản phẩm tông teal | [10-beacon](docs/10-beacon.md) |

## Dùng trong dự án

1. Chép `css/` (có cả `css/fonts/`) và `ui.js` sang dự án.
2. Trang tối thiểu:

```html
<!DOCTYPE html>
<html lang="vi" class="ui-root" data-theme="mist">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <script>try{var t=localStorage.getItem("ui.theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
  <link rel="stylesheet" href="css/all.css">
</head>
<body>
  <div class="ui-ambient"><i></i><i></i><i></i></div>
  <main class="ui-container ui-section">
    <section class="ui-panel ui-pad ui-stack">
      <h1 class="ui-h1">Xin chào</h1>
      <button class="ui-btn ui-btn--primary">Bắt đầu</button>
    </section>
  </main>
  <script src="ui.js"></script>
</body>
</html>
```

3. Dựng nhanh hơn: mở trang mẫu gần nhất trong `demo/`, chép phần thân rồi thay nội dung. Bỏ dòng `demo.js`; các thẻ `<i data-i="...">` là icon do `demo.js` vẽ, thay bằng SVG có class `ui-icon`.

Sản phẩm chỉ có một theme thì bỏ đoạn script trong `<head>`. Trang có nhiều dữ liệu: thêm `data-density="compact"` vào `<html>`.

`data-theme` đặt lên một phần tử thì chỉ vùng đó đổi theme.

## Thành phần

Xem tất cả tại `demo/components.html`.

| Nhóm | Class |
|---|---|
| Trang và bố cục | `ui-root`, `ui-ambient`, `ui-container`, `ui-section`, `ui-stack`, `ui-row`, `ui-grid` (cột nhỏ nhất đặt bằng `--min`), `ui-divider` |
| Chữ | `ui-display`, `ui-h1` đến `ui-h3`, `ui-lead`, `ui-muted`, `ui-faint`, `ui-small`, `ui-num`, `ui-grad`, `ui-link` |
| Mặt phẳng | `ui-panel` + `ui-pad`, `ui-panel-head`, `ui-card`, `ui-screen` (vùng tối cho video, code) |
| Nút | `ui-btn` với `--primary`, `--ghost`, `--danger`, `--sm`, `--lg`, `--icon`, `--block`; trạng thái `is-on`, `is-loading`, `disabled` |
| Form | `ui-field`, `ui-label`, `ui-help`, `ui-error`, `ui-input`, `ui-select` (bọc `<select class="ui-input">`), `ui-search`, `ui-check`, `ui-switch`, `ui-range`, `ui-drop` |
| Chọn, chuyển mục | `ui-seg`, `ui-tabs`, `ui-chip`, `ui-pages`, `ui-crumbs`, `ui-steps` |
| Trạng thái | `ui-badge` và `ui-alert` với `--primary`, `--success`, `--warning`, `--danger`, `--info`; `ui-count`, `ui-progress` (giá trị ở `--v`), `ui-spinner`, `ui-skel`, `ui-empty` |
| Dữ liệu | `ui-table` trong `ui-table-wrap`, `ui-list`, `ui-stat`, `ui-avatar`, `ui-avatars`, `ui-bars` |
| Lớp nổi | `ui-menu`, `ui-tip`, `dialog.ui-modal`, `dialog.ui-sheet`, `ui-toast`, `ui-accordion` |
| Khung portal | `ui-shell`, `ui-sidebar`, `ui-nav`, `ui-topbar`, `ui-page-head`, `ui-split`, `ui-only-mobile`, `ui-only-desktop` |
| Khung web | `ui-site-nav`, `ui-hero`, `ui-footer` |
| Khung app | `ui-app`, `ui-app-bar`, `ui-app-body`, `ui-bottom-nav`, `ui-scroll-x` |

Hành vi có sẵn khi nạp `ui.js`:

| Việc | Cách viết |
|---|---|
| Mở hộp thoại | `<button data-open="#id">`, nút đóng có `data-close` |
| Menu | `<span class="ui-menu-wrap"><button data-menu>…</button><div class="ui-menu" hidden>…</div></span>` |
| Tab | `role="tablist"`, `role="tab"` với `aria-controls="id"`, dùng được phím mũi tên |
| Công tắc | `<button class="ui-switch" role="switch" aria-checked="false">`, bắn sự kiện `change` |
| Sidebar trên điện thoại | nút có `data-sidebar` |
| Thông báo | `UI.toast("Đã lưu")`, loại khác: `UI.toast("Lỗi mạng", "danger")` |
| Đổi theme | `UI.theme("soft")`, danh sách ở `UI.THEMES`, sự kiện `ui-theme` |

`ui-seg`, `ui-chip`, `ui-pages` chỉ có hình thức, dự án tự xử lý khi bấm.

## Quy ước để giao diện đồng bộ

- Mỗi màn hình một nút `--primary`. Việc phụ dùng nút thường hoặc `--ghost`.
- Mục đang chọn dùng `is-active`, `aria-current` hoặc `aria-selected`, không dùng nút chính để đánh dấu.
- Trạng thái luôn có chữ, không chỉ có màu.
- Chữ nhỏ đặt trong `ui-panel`. Chữ đặt thẳng lên nền chỉ nên là tiêu đề.
- Không chồng `ui-panel` trong `ui-panel`; bên trong dùng `ui-card` hoặc `ui-divider`.
- Viết component riêng thì dùng biến trong `css/themes.css` (`--surface`, `--primary`, `--success`…), không ghi mã màu.

## App không dùng CSS

`themes.json` có 17 màu trơn cho mỗi theme ở `core` (nền, panel, chữ, màu chính, nút chính, trạng thái…) và toàn bộ biến ở `vars`. WinForms, WPF, Flutter, React Native đọc `core` là đủ dựng màu.

## Phông chữ

Có sẵn trong `css/fonts/`: Montserrat cho thân bài, Anton cho tiêu đề, đều theo giấy phép OFL nên được chép kèm sản phẩm.

Biến `--font` xếp SVN-Avenir Next trước Montserrat. Dự án có giấy phép muốn dùng thì tự khai báo `@font-face`. Đó là phông bản quyền, không đưa vào repo hay web công khai.

## Sửa và thêm theme

- Sửa màu: `css/themes.css`. Sửa mô tả: `tools/theme-notes.mjs`.
- Thêm theme: thêm khối `[data-theme="<id>"]` đủ biến như theme khác, thêm vào `META` và `NOTES` trong `tools/theme-notes.mjs`, thêm vào `THEMES` trong `ui.js`.
- Sau đó chạy lệnh dưới. Lệnh báo biến thiếu và chữ nào dưới mốc 4,5 (tiêu đề tô màu: 3), rồi tạo lại `themes.json` và `docs/`.

```powershell
node tools/build.mjs
```

## Giới hạn đã biết

- Độ rõ chữ là số tính từ màu, chưa phải đo trên màn hình thật. Đặt ảnh hoặc màu khác làm nền thì phải kiểm lại.
- Hoàng hôn và Hải đăng có nền đổi màu mạnh: tiêu đề `ui-grad` chỉ đặt ở vùng tối đều, tránh góc sáng và vùng cam.
- `backdrop-filter` tốn GPU. Trang dài nhiều panel nên chọn Ngà, Đào hoặc Kim loại, ba theme này không dùng kính nhoè.
