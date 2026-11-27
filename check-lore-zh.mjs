/* 核對兩份資料集每一行 lore（去色碼後）都有繁中對照。
 * 用法：node check-lore-zh.mjs；有漏譯就 exit 1 並列出頭 20 行。 */
import fs from "node:fs";

const base = new URL("./", import.meta.url);
const readJSON = (p) => JSON.parse(fs.readFileSync(new URL(p, base), "utf8"));
const eq = readJSON("data/equipment.json");
const items = readJSON("data/items.json");
globalThis.window = {};
eval(fs.readFileSync(new URL("js/data-lore-zh.js", base), "utf8"));
const zh = globalThis.window.SAO_LORE_ZH || {};
const has = (s) => Object.prototype.hasOwnProperty.call(zh, s) && String(zh[s] || "").trim() !== "";
const clean = (s) => String(s || "").replace(/§./g, "").trim();

const groups = [
  { name: "裝備 tip.lore", seen: new Set(), occurrences: 0, missing: new Set() },
  { name: "裝備 lore", seen: new Set(), occurrences: 0, missing: new Set() },
  { name: "圖鑑 lore 逐行", seen: new Set(), occurrences: 0, missing: new Set() },
  { name: "圖鑑 lore 全文", seen: new Set(), occurrences: 0, missing: new Set() },
];
const add = (g, raw) => {
  const k = clean(raw);
  if (!k) return;
  g.occurrences++;
  g.seen.add(k);
  if (!has(k)) g.missing.add(k);
};
for (const arr of Object.values(eq)) for (const x of arr) {
  for (const l of (x.tip && x.tip.lore) || []) add(groups[0], l);
  for (const l of x.lore || []) add(groups[1], l);
}
for (const x of items) {
  if (x.lore) {
    for (const l of String(x.lore).split("\n")) add(groups[2], l);
    add(groups[3], x.lore);
  }
}

let bad = 0;
for (const g of groups) {
  console.log(`${g.name}: ${g.occurrences} 行出現 / ${g.seen.size} 行不同 / 漏譯 ${g.missing.size}`);
  if (g.missing.size) {
    bad += g.missing.size;
    for (const k of [...g.missing].slice(0, 20)) console.log("  漏譯:", JSON.stringify(k));
  }
}
console.log(`對照表 ${Object.keys(zh).length} 條 · ${bad ? `FAIL：${bad} 行漏譯` : "PASS：0 行漏譯"}`);
if (bad) process.exit(1);
