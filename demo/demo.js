// Chỉ dành cho trang mẫu: icon và thanh chọn theme ở góc. Không cần chép sang dự án.
const ICON = {
  home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>', task: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8.5 3v4M15.5 3v4"/>', folder: '<path d="M3.5 7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
  users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.4-3.2 2.6-5 5.5-5s5.100 1.800 5.500 5M15.500 5.700a3 3 0 0 1 0 5.600M17 14.300c2 .6 3.200 2.200 3.500 4.700"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.500v2.500M12 18v2.500M3.500 12H6M18 12h2.500M6 6l1.800 1.800M16.200 16.200 18 18M18 6l-1.800 1.800M7.800 16.200 6 18"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m15.500 15.500 4.500 4.500"/>', bell: '<path d="M6 16.500V11a6 6 0 1 1 12 0v5.500l1.500 1.500h-15zM10 20.500h4"/>', plus: '<path d="M12 5v14M5 12h14"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  dots: '<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3"/>', x: '<path d="m6 6 12 12M18 6 6 18"/>', file: '<path d="M7 3.500h7l4 4V19a1.500 1.500 0 0 1-1.500 1.500h-9.500A1.500 1.500 0 0 1 5.500 19V5A1.500 1.500 0 0 1 7 3.500zM14 3.500v4h4"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>', info: '<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5M12 8h.01"/>', warn: '<path d="M12 4 21 19.500H3zM12 10v4.500M12 17h.01"/>', user: '<circle cx="12" cy="8.500" r="3.700"/><path d="M5 20c.6-3.700 3.300-5.700 7-5.700s6.400 2 7 5.700"/>', clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>', edit: '<path d="M5 19h3.500L19 8.500 15.500 5 5 15.500z"/>', trash: '<path d="M5 7h14M9.500 7V4.500h5V7M7 7l1 12.500h8L17 7"/>',
};
document.querySelectorAll("[data-i]").forEach(e => { e.outerHTML = `<svg class="ui-icon ${e.className}" viewBox="0 0 24 24" aria-hidden="true">${ICON[e.dataset.i] || ""}</svg>`; });
const qs = new URLSearchParams(location.search);
if (qs.get("theme")) UI.theme(qs.get("theme"), document.documentElement, false);
if (qs.get("density")) document.documentElement.dataset.density = qs.get("density");
if (qs.has("bare")) document.documentElement.style.scrollbarWidth = "none"; else {
  const bar = document.createElement("div"); bar.className = "demo-bar"; const here = location.pathname.split("/").pop();
  bar.innerHTML = `<select aria-label="Theme">${UI.THEMES.map(t => `<option value="${t.id}">${t.name}</option>`).join("")}</select>` + [["index.html", "10 theme"], ["portal.html", "Portal"], ["web.html", "Web"], ["app.html", "App"], ["components.html", "Thành phần"]].map(([h, n]) => `<a href="${h}" ${h === here ? 'aria-current="page"' : ""}>${n}</a>`).join("");
  document.body.append(bar); const s = bar.querySelector("select"); s.value = UI.current(); s.onchange = () => UI.theme(s.value);
  const st = document.createElement("style"); st.textContent = `.demo-bar{position:fixed;z-index:90;left:50%;bottom:12px;translate:-50% 0;display:flex;align-items:center;gap:2px;padding:5px;border-radius:12px;background:#15171c;color:#fff;box-shadow:0 8px 28px rgba(0,0,0,.35);font:600 13px/1 var(--font);text-shadow:none;max-width:calc(100vw - 16px);overflow-x:auto;scrollbar-width:none}.demo-bar a{padding:9px 11px;border-radius:8px;white-space:nowrap;color:#c9ccd4}.demo-bar a:hover{color:#fff}.demo-bar a[aria-current]{background:#fff;color:#15171c}.demo-bar select{height:32px;border-radius:8px;border:0;padding:0 8px;background:#2b2f38;color:#fff}body{padding-bottom:64px}`; document.head.append(st);
}
