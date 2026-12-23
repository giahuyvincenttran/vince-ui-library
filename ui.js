// Vince UI Library: đổi theme và các hành vi nhỏ (tab, menu, hộp thoại, công tắc, thanh trượt, thông báo, sidebar).
// Nạp: <script src="ui.js" defer></script>. Không cần thư viện nào.
// Chống chớp màu: dán vào <head>, trước CSS:
//   <script>try{var t=localStorage.getItem("ui.theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
(function () {
  const THEMES = [
    { id: "night", name: "Đêm", dark: true, back: "#090B14" },
    { id: "soft", name: "Ngà", dark: false, back: "#F0EDE7" },
    { id: "aurora", name: "Hoàng hôn", dark: true, back: "#17318A" },
    { id: "frost", name: "Băng", dark: false, back: "#BCDDF3" },
    { id: "slate", name: "Thép", dark: true, back: "#5A6B8F" },
    { id: "peach", name: "Đào", dark: false, back: "#E9DAD6" },
    { id: "metal", name: "Kim loại", dark: false, back: "#F1F2F4" },
    { id: "mist", name: "Sương", dark: false, back: "#DDE1E6" },
    { id: "pearl", name: "Ngọc trai", dark: false, back: "#EFE7DF" },
    { id: "beacon", name: "Hải đăng", dark: true, back: "#06302C" },
  ];
  const KEY = "ui.theme", root = document.documentElement;
  const has = id => THEMES.some(t => t.id === id);

  // Đặt theme cho cả trang (mặc định, có lưu) hoặc cho một phần tử (không lưu).
  function theme(id, el = root, save = el === root) {
    if (!has(id)) id = "night";
    el.dataset.theme = id;
    if (el === root) {
      let m = document.querySelector('meta[name="theme-color"]');
      if (!m) { m = document.createElement("meta"); m.name = "theme-color"; document.head.append(m); }
      m.content = THEMES.find(t => t.id === id).back;
    }
    if (save) try { localStorage.setItem(KEY, id); } catch { /* chế độ riêng tư */ }
    document.dispatchEvent(new CustomEvent("ui-theme", { detail: { id, el } }));
  }
  const current = () => root.dataset.theme || "night";

  function toast(text, kind = "success", ms = 3500) {
    let box = document.querySelector(".ui-toasts");
    if (!box) { box = document.createElement("div"); box.className = "ui-toasts"; box.setAttribute("role", "status"); document.body.append(box); }
    const t = document.createElement("div"); t.className = `ui-toast ui-toast--${kind}`; t.textContent = text; box.append(t);
    setTimeout(() => t.remove(), ms);
  }
  const fill = r => { const a = +r.min || 0, b = r.max === "" ? 100 : +r.max; r.style.setProperty("--fill", ((r.value - a) / (b - a || 1)) * 100 + "%"); };
  const refresh = (el = document) => el.querySelectorAll(".ui-range").forEach(fill);

  const closeMenus = keep => document.querySelectorAll(".ui-menu:not([hidden])").forEach(m => { if (m !== keep) { m.hidden = true; m.previousElementSibling?.setAttribute("aria-expanded", "false"); } });
  document.addEventListener("input", e => { if (e.target.matches(".ui-range")) fill(e.target); });
  document.addEventListener("click", e => {
    const q = s => e.target.closest(s);
    const sw = q(".ui-switch"); if (sw && !sw.disabled) { sw.setAttribute("aria-checked", String(sw.getAttribute("aria-checked") !== "true")); sw.dispatchEvent(new Event("change", { bubbles: true })); }
    const mb = q("[data-menu]"); // <span class="ui-menu-wrap"><button data-menu aria-expanded="false">…</button><div class="ui-menu" hidden>…</div></span>
    if (mb) { const m = mb.nextElementSibling; closeMenus(m); m.hidden = !m.hidden; mb.setAttribute("aria-expanded", String(!m.hidden)); } else closeMenus();
    const op = q("[data-open]"); if (op) document.querySelector(op.dataset.open)?.showModal(); // data-open="#idHopThoai"
    if (q("[data-close]") || e.target.matches("dialog.ui-modal, dialog.ui-sheet")) q("dialog")?.close(); // nút đóng, hoặc bấm ra nền
    const tab = q('[role="tab"]'); if (tab) pick(tab);
    const sh = document.querySelector(".ui-shell"); // nút ☰ có data-sidebar
    if (sh) { if (q("[data-sidebar]")) sh.classList.toggle("is-open"); else if (sh.classList.contains("is-open") && (!q(".ui-sidebar") || q(".ui-nav a"))) sh.classList.remove("is-open"); }
  });
  function pick(tab) { // role="tablist" > role="tab" aria-controls="idVung"
    tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]').forEach(t => {
      const on = t === tab; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
      const p = document.getElementById(t.getAttribute("aria-controls")); if (p) p.hidden = !on;
    });
  }
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closeMenus(); document.querySelector(".ui-shell.is-open")?.classList.remove("is-open"); }
    const tab = e.target.closest?.('[role="tab"]');
    if (tab && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { const all = [...tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]')]; const n = all[(all.indexOf(tab) + (e.key === "ArrowRight" ? 1 : -1) + all.length) % all.length]; n.focus(); pick(n); }
  });
  try { const s = localStorage.getItem(KEY); if (has(s)) theme(s, root, false); } catch { /* chế độ riêng tư */ }
  addEventListener("storage", e => { if (e.key === KEY && e.newValue) theme(e.newValue, root, false); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => refresh()); else refresh();
  window.UI = { THEMES, theme, current, toast, refresh };
})();
