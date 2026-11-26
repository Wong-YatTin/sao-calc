/**
 * 由 exiled-order 社群站抓取 90xxx 裝備圖對照表
 * 來源：https://exiled-order.pages.dev/wiki（wikiTodo-DLXUJSCP.js）
 *
 * 輸出 js/data-exiled-eq.js（window.SAO_EXILED_EQ）：
 *   法文名（正規化）→ 90xxx 數字 ID
 * 圖片網址：https://exiled-order.pages.dev/objetos-wiki/items/{id}.png?v=2（64×64）
 *
 * 用法：node build-exiled-eq.mjs
 */
import { writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const WIKI = "https://exiled-order.pages.dev/wiki";
const JS_BASE = "https://exiled-order.pages.dev/assets/";

const norm = (s) => String(s || "").toLowerCase().normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").replace(/[’']+/g, "'").replace(/\s+/g, " ").trim();

async function fetchText(url, attempt = 0) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(30000), headers: { "User-Agent": "Mozilla/5.0" } });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    const buf = await res.arrayBuffer();
    // 該站以 UTF-8 提供，但部分 JS chunk 被誤當 latin1；統一修正
    return Buffer.from(buf).toString("utf8");
  } catch (err) {
    if (attempt < 3) {
      await new Promise((r) => setTimeout(r, 500 * 2 ** attempt));
      return fetchText(url, attempt + 1);
    }
    throw err;
  }
}

const html = await fetchText(WIKI);
let src = "";
for (const file of html.match(/assets\/[A-Za-z0-9_-]+\.js/g) || []) {
  const entry = await fetchText(JS_BASE + file.split("/").pop());
  for (const next of entry.match(/assets\/[A-Za-z0-9_-]+\.js/g) || []) {
    if (/wikiTodo-/.test(next)) src = await fetchText(JS_BASE + next.split("/").pop());
  }
}
if (!src) throw new Error("找不到 wikiTodo chunk");

const map = new Map();
// 1) 90xxx 獨立裝備圖（64×64）
const re = /\{id:(\d+),n:"([^"]*)",fr:"([^"]*)"/g;
let m;
while ((m = re.exec(src))) {
  const id = Number(m[1]);
  if (id < 90000 || id > 99999) continue;
  const k = norm(m[3]);
  if (k && !map.has(k)) map.set(k, id);
}
// 2) override table：variant 名（Améthyste Attentive 等）→ 1xxx ID
//    格式 1424:{fr:"...",n:"..."}；頭盔多為 64×64，胸甲／護腿是 16×16 通用圖
const re2 = /(\d+):\{fr:"([^"]*)",n:"([^"]*)"/g;
while ((m = re2.exec(src))) {
  const id = Number(m[1]);
  const k = norm(m[2]);
  if (k) map.set(k, id);  // override 覆蓋：variant 名更精確
}
const obj = Object.fromEntries([...map].sort((a, b) => a[0].localeCompare(b[0])));
const out = `/* 由 build-exiled-eq.mjs 自動產生，勿手動編輯
 * 來源：https://exiled-order.pages.dev/wiki（社群站，非官方）
 * 裝備貼圖：https://exiled-order.pages.dev/objetos-wiki/items/{id}.png?v=2
 * 90xxx 為 64×64 專用圖；1xxx 頭盔多為 64×64，胸甲／護腿可能只有 16×16 通用圖 */
window.SAO_EXILED_EQ = ${JSON.stringify(obj)};\n`;
await writeFile(join(ROOT, "js/data-exiled-eq.js"), out);
console.log(`寫入 js/data-exiled-eq.js：${map.size} 個裝備圖對照（90xxx ${[...map.values()].filter(x => x >= 90000).length}，1xxx ${[...map.values()].filter(x => x < 90000).length}）`);
