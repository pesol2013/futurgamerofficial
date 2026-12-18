// Anteprima locale del sito, senza dipendenze.
// Uso:  node tools/serve.mjs   poi apri http://localhost:8080/futurgamerofficial/
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname, normalize, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.env.PORT) || 8080;
const PREFIX = "/futurgamerofficial";
const TIPI = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".gif": "image/gif", ".ico": "image/x-icon", ".mp4": "video/mp4", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml"
};

createServer(async (req, res) => {
  let url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (url === "/" ) { res.writeHead(302, { Location: PREFIX + "/" }); return res.end(); }
  if (url.startsWith(PREFIX)) url = url.slice(PREFIX.length) || "/";
  if (url.endsWith("/")) url += "index.html";
  const file = normalize(join(ROOT, url));
  if (!file.startsWith(ROOT) || /[\\/]\.(git|github|claude)/.test(file)) { res.writeHead(403); return res.end(); }
  try {
    if (!(await stat(file)).isFile()) throw 0;
    res.writeHead(200, { "Content-Type": TIPI[extname(file).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(await readFile(join(ROOT, "404.html")));
  }
}).listen(PORT, () => console.log(`Anteprima: http://localhost:${PORT}${PREFIX}/`));
