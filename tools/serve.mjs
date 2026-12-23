// Server xem thử trang mẫu. Chạy trong thư mục thư viện: node tools/serve.mjs
// Chỉ nghe ở 127.0.0.1, chỉ trả file trong thư viện. Cổng 5195 bận thì tự thử cổng kế tiếp.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, normalize, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
let port = +(process.env.PORT || 5195);
const LAST = port + 20;
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".md": "text/plain; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".ttf": "font/ttf", ".woff2": "font/woff2" };

const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  let path;
  try { path = decodeURIComponent(url.pathname).replace(/^\/+/, ""); } catch { res.writeHead(400); return res.end("400"); }
  if (path === "") { res.writeHead(302, { Location: "/demo/" }); return res.end(); }
  if (path.endsWith("/")) path += "index.html";
  const rel = normalize(path).replace(/\\/g, "/");
  if (/(^|\/)\./.test(rel) || /^[a-z]:|^\//i.test(rel)) { res.writeHead(403); return res.end("403"); } // chặn .., .git, đường dẫn tuyệt đối
  try {
    const body = await readFile(join(ROOT, rel));
    res.writeHead(200, { "Content-Type": TYPES[extname(rel).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(body);
  } catch { res.writeHead(404); res.end("404"); }
});
server.on("error", e => {
  if (e.code !== "EADDRINUSE" || process.env.PORT || port >= LAST) throw e;
  console.log(`Cổng ${port} đang bận, thử cổng ${++port}`);
  server.listen(port, "127.0.0.1");
});
server.on("listening", () => console.log(`Mở trình duyệt: http://127.0.0.1:${port}/demo/\nDừng: Ctrl+C`));
server.listen(port, "127.0.0.1");
