// Vince UI Library: đọc css/themes.css (nguồn gốc), kiểm tra, đo độ rõ chữ, tạo themes.json và docs/.
// Chạy: node tools/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { META, NOTES } from "./theme-notes.mjs";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const css = readFileSync(join(ROOT, "css/themes.css"), "utf8");

const themes = {};
for (const m of META) {
  const at = css.indexOf(`[data-theme="${m.id}"] {`); if (at < 0) throw new Error("Thiếu theme " + m.id);
  const body = css.slice(css.indexOf("{", at) + 1, css.indexOf("\n}", at)).replace(/\/\*[\s\S]*?\*\//g, "");
  themes[m.id] = new Map([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(x => [x[1], x[2].replace(/\s+/g, " ").trim()]));
}
let bad = 0; const warn = s => { bad++; console.warn("! " + s); };
const all = new Set(Object.values(themes).flatMap(t => [...t.keys()]));
for (const [id, t] of Object.entries(themes)) for (const k of all) if (!t.has(k)) warn(`${id} thiếu --${k}`);
const files = ["base", "components", "layouts"].map(f => readFileSync(join(ROOT, `css/${f}.css`), "utf8")).join("\n");
const local = new Set(["av", "fill", "gap", "min", "v", "h", "c", "ct", "sz"]); // đặt ngay trên phần tử
for (const k of new Set([...files.matchAll(/var\(--([\w-]+)/g)].map(x => x[1]))) if (!all.has(k) && !local.has(k) && !css.includes(`--${k}:`)) warn(`component dùng --${k} nhưng không có trong themes.css`);

// ----- đo tương phản: lấy trường hợp xấu nhất giữa các điểm màu của nền, panel và nút -----
const mix = (c, u) => c.slice(0, 3).map((v, i) => v * c[3] + u[i] * (1 - c[3]));
const colors = v => [...v.matchAll(/#([0-9a-f]{6}|[0-9a-f]{3})\b|rgba?\(([^)]+)\)/gi)].map(m => { if (m[1]) { const h = m[1].length === 3 ? [...m[1]].map(c => c + c).join("") : m[1]; return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)).concat(1); } const p = m[2].split(",").map(Number); return [p[0], p[1], p[2], p[3] ?? 1]; });
const layers = v => { const o = []; let d = 0, s = ""; for (const c of v) { if (c === "(") d++; if (c === ")") d--; if (c === "," && !d) { o.push(s); s = ""; } else s += c; } return [...o, s].map(x => x.trim()).filter(x => !x.includes("no-repeat")); };
const res = (t, v, n = 0) => n > 6 ? v : v.replace(/var\(--([\w-]+)\)/g, (_, k) => res(t, t.get(k) ?? "", n + 1));
const over = (t, v, unders) => layers(res(t, v)).reverse().reduce((u, l) => { const c = colors(l); return c.length ? u.flatMap(b => c.map(x => mix(x, b))) : u; }, unders); // chồng từng lớp, giữ mọi khả năng
const lum = c => { const f = x => (x /= 255) <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const uniq = a => [...new Map(a.map(c => [c.map(Math.round).join(), c])).values()];
const worst = (t, k, unders) => { const c = colors(res(t, t.get(k)))[0]; return +Math.min(...unders.map(u => ratio(mix(c, u), u))).toFixed(1); };
const contrast = {};
for (const m of META) {
  const t = themes[m.id], flat = over(t, t.get("bg"), [colors(m.back)[0].slice(0, 3)]),
    orbs = [1, 2, 3].flatMap(i => /gradient/.test(t.get("orb" + i)) ? [] : flat.map(u => mix([...colors(res(t, t.get("orb" + i)))[0].slice(0, 3), t.get(`orb${i}-a`) * .75], u))), // quầng sáng đã nhoè nên lấy 3/4 độ đậm
    bg = uniq([...flat, ...orbs]), dim = +(t.get("blur").match(/brightness\(([\d.]+)\)/)?.[1] ?? 1), sf = uniq(over(t, t.get("surface"), bg.map(c => c.map(x => x * dim)))); // dim: kính tự hạ sáng nền phía sau
  const tint = k => uniq(over(t, t.get("tint-base"), sf).map(u => mix([...colors(`rgb(${t.get(k + "-rgb")})`)[0].slice(0, 3), .14], u)));
  contrast[m.id] = { text: worst(t, "text", sf), muted: worst(t, "muted", sf), faint: worst(t, "faint", sf), link: worst(t, "primary-text", sf), cta: worst(t, "cta-text", uniq(over(t, t.get("cta-bg"), sf))), active: worst(t, "active-text", uniq(over(t, t.get("active-bg"), sf))),
    badge: Math.min(...["primary", "success", "warning", "danger", "info"].map(k => worst(t, k + "-text", tint(k)))) };
  const g = Math.min(...colors(res(t, t.get("gradient"))).map(c => Math.min(...uniq(flat).map(u => ratio(c.slice(0, 3), u))))); contrast[m.id].title = +g.toFixed(1); // chữ lớn, mốc 3
  const low = Object.entries(contrast[m.id]).filter(([k, v]) => v < (k === "title" ? (m.unevenBg ? 0 : 3) : 4.5)); if (low.length) warn(`${m.id} dưới 4,5: ${low.map(([k, v]) => k + " " + v).join(", ")}`);
}
console.table(contrast);

// ----- themes.json -----
const hex = c => "#" + c.map(x => Math.round(x).toString(16).padStart(2, "0")).join("").toUpperCase();
const core = m => { const t = themes[m.id], b = [colors(m.back)[0].slice(0, 3)], one = k => hex(over(t, t.get(k), b)[0]); return { background: m.back, surface: one("surface"), popover: one("popover"), text: one("text"), muted: one("muted"), faint: one("faint"), primary: one("primary"), primaryAlt: one("primary-2"), secondary: one("secondary"), success: one("success"), warning: one("warning"), danger: one("danger"), info: one("info"), ctaBackground: hex(colors(res(t, layers(t.get("cta-bg")).at(-1)))[0].slice(0, 3)), ctaText: one("cta-text"), activeBackground: one("active-bg"), activeText: one("active-text") }; };
const list = META.map(m => ({ id: m.id, name: m.name, mode: m.mode, description: m.desc, core: core(m), contrast: contrast[m.id], vars: Object.fromEntries(themes[m.id]) }));
writeFileSync(join(ROOT, "themes.json"), JSON.stringify({ note: "core = màu trơn cho app không dùng CSS (độ trong đã trộn lên background). vars = giá trị CSS gốc.", themes: list }, null, 2) + "\n");

// ----- docs -----
const ul = a => a.map(x => `- ${x}`).join("\n"), vn = n => String(n).replace(".", ",");
META.forEach((m, i) => {
  const n = NOTES[m.id], c = list[i].core, r = contrast[m.id];
  const row = (role, k, key) => `| ${role} | \`--${k}\` | \`${c[key]}\` |`;
  writeFileSync(join(ROOT, `docs/${i + 1}-${m.id}.md`), `# ${m.name} (\`${m.id}\`)

${m.desc} Theme ${m.mode === "dark" ? "tối" : "sáng"}, màu cửa sổ \`${m.back}\`.

Xem thử: \`demo/portal.html?theme=${m.id}\`, \`demo/web.html?theme=${m.id}\`, \`demo/app.html?theme=${m.id}\`.

## Cảm giác

${n.look}

## Hợp với

${ul(n.fit)}

## Không hợp với

${ul(n.notFit)}

## Dùng trong portal, web, app

${ul(n.use)}

## Màu theo vai trò

| Vai trò | Biến | Màu trơn |
|---|---|---|
${[row("Nền", "bg", "background"), row("Panel", "surface", "surface"), row("Chữ chính", "text", "text"), row("Chữ phụ", "muted", "muted"), row("Chữ mờ", "faint", "faint"), row("Màu chính", "primary", "primary"), row("Màu phụ", "secondary", "secondary"), row("Nền nút chính", "cta-bg", "ctaBackground"), row("Chữ nút chính", "cta-text", "ctaText"), row("Nền mục đang chọn", "active-bg", "activeBackground"), row("Chữ mục đang chọn", "active-text", "activeText"), row("Thành công", "success", "success"), row("Cảnh báo", "warning", "warning"), row("Lỗi, xoá", "danger", "danger"), row("Thông tin", "info", "info")].join("\n")}

Màu có độ trong được trộn lên màu cửa sổ, gradient lấy màu đầu. Giá trị CSS đầy đủ ở khối \`[data-theme="${m.id}"]\` trong \`css/themes.css\`.

## Độ rõ của chữ

| Chữ chính | Chữ phụ | Chữ mờ | Link | Nút chính | Mục đang chọn | Nhãn trạng thái | Tiêu đề tô màu |
|---|---|---|---|---|---|---|---|
| ${[r.text, r.muted, r.faint, r.link, r.cta, r.active, r.badge, r.title].map(vn).join(" | ")} |

Tỉ lệ tương phản WCAG, tính ở chỗ xấu nhất của nền và panel. Mốc cho chữ thường là 4,5, cho tiêu đề lớn (\`ui-grad\`, đặt thẳng trên nền) là 3.${m.unevenBg ? " Nền theme này đổi màu mạnh, nên tiêu đề tô màu chỉ đặt ở vùng teal đậm hoặc xanh đậm, tránh góc sáng và vùng cam." : ""}
`);
});
console.log(bad ? `Còn ${bad} điểm cần xem ở trên.` : "Đủ biến, mọi chữ từ 4,5 trở lên. Đã ghi themes.json và docs/.");
