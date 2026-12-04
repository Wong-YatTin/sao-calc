/* ============================================================
   build-builds.mjs — 由官方 API 抓配裝資料，產生 js/data-builds.js
   API 無 CORS header，瀏覽器直接 fetch 會被擋，所以一定要打包成靜態快照。
   用法：node build-builds.mjs
   ============================================================ */
import { writeFile, readFile } from "node:fs/promises";
import vm from "node:vm";
import path from "node:path";

const API = "https://api.saominecraft.com/api/builds";
const ROOT = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const OUT = path.join(ROOT, "js", "data-builds.js");

const KEEP_ITEM = ["id", "title", "description", "classId", "mode", "floor", "tags",
  "equipment", "trees", "createdAt", "updatedAt"];
const KEEP_REF = ["key", "name", "type", "material", "cmd", "tier", "rarity", "color", "icon", "lore", "tip"];

async function getPage(page) {
  const res = await fetch(`${API}?page=${page}`, {
    headers: { accept: "application/json", "user-agent": "sao-calc-builds/1.0" },
  });
  if (!res.ok) throw new Error(`page ${page}: HTTP ${res.status}`);
  const json = await res.json();
  return json.data || json;
}

const items = [];
const refs = {};
let page = 1;
let total = 0;
for (;;) {
  const d = await getPage(page);
  total = d.total ?? total;
  for (const b of d.items || []) {
    const o = {};
    for (const k of KEEP_ITEM) if (b[k] !== undefined) o[k] = b[k];
    if (b.author) o.author = { uuid: b.author.uuid, name: b.author.name };
    items.push(o);
  }
  for (const [k, v] of Object.entries(d.refs || {})) {
    const o = {};
    for (const f of KEEP_REF) if (v[f] !== undefined) o[f] = v[f];
    refs[k] = o;
  }
  if (!d.items || d.items.length === 0) break;
  if (total && items.length >= total) break;
  if (!d.pageSize || (d.items || []).length < d.pageSize) break;
  page += 1;
  if (page > 50) break;
}

/* ---------- 本地資料覆蓋率檢查（純報告，唔影響輸出） ---------- */
async function loadWindowFile(file) {
  const code = await readFile(path.join(ROOT, file), "utf8");
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return sandbox.window;
}
const win = await loadWindowFile("js/data-equipment.js");
Object.assign(win, await loadWindowFile("js/data-names.js"));
const eqByKey = new Map();
for (const arr of Object.values(win.SAO_EQUIPMENT || {})) {
  for (const it of arr) if (!eqByKey.has(it.key)) eqByKey.set(it.key, it);
}
const zhMap = (win.SAO_NAMES && win.SAO_NAMES.eq) || {};
let usedKeys = 0, localHit = 0, zhHit = 0, missing = [];
for (const b of items) {
  for (const [slot, key] of Object.entries(b.equipment || {})) {
    if (!key) continue;
    usedKeys += 1;
    const entry = eqByKey.get(key);
    if (entry) localHit += 1; else missing.push(`${b.id} ${slot} ${key}`);
    const name = (entry || refs[key] || {}).name;
    if (name && zhMap[String(name).toLowerCase()]) zhHit += 1;
  }
}

/* 用資料本身最新 updatedAt 做快照日期，冇新 build 時輸出完全不變，
   CI 就唔會每日產生無意義嘅 commit。 */
items.sort((a, b) => a.id - b.id);
const lastTouched = items.map((b) => b.updatedAt || b.createdAt).filter(Boolean).sort().pop();
const snapshot = lastTouched ? String(lastTouched).slice(0, 10) : new Date().toISOString().slice(0, 10);

const payload = {
  snapshot,
  source: API,
  total: items.length,
  items,
  refs: Object.fromEntries(Object.keys(refs).sort().map((k) => [k, refs[k]])),
};
const banner = `/* 由 build-builds.mjs 自動產生，請勿手改。資料源：${API}（最新資料 ${payload.snapshot}） */\n`;
await writeFile(OUT, banner + "window.SAO_BUILDS = " + JSON.stringify(payload) + ";\n", "utf8");

const modes = [...new Set(items.map((b) => b.mode))];
const classes = [...new Set(items.map((b) => b.classId))];
const floors = [...new Set(items.map((b) => b.floor))].sort();
console.log(`builds: ${items.length}/${total}  refs: ${Object.keys(refs).length}`);
console.log(`classes: ${classes.join(", ")}`);
console.log(`modes: ${modes.join(", ")}`);
console.log(`floors: ${floors.join(", ")}`);
console.log(`equipment refs used: ${usedKeys}  local: ${localHit}  zh name: ${zhHit}  (${(zhHit / usedKeys * 100).toFixed(1)}%)`);
if (missing.length) console.log(`local miss (${missing.length}):\n  ` + missing.slice(0, 20).join("\n  "));
console.log(`wrote ${path.relative(ROOT, OUT)}`);
