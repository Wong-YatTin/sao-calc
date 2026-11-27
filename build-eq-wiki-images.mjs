/* 建立「裝備 → 圖鑑」對應表，令兩個頁面對同一件物品用同一張圖。
   配對順序：正規化名稱唯一 → mmo_key 後綴唯一 → cmd 唯一。
   執行：node build-eq-wiki-images.mjs
   輸出：js/data-eq-wiki.js */
import fs from "node:fs";

const eqGroups = JSON.parse(fs.readFileSync("data/equipment.json", "utf8"));
const eqAll = Object.values(eqGroups).flat();
const wiki = JSON.parse(fs.readFileSync("data/items.json", "utf8"));
const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

const byName = new Map(), byKey = new Map(), byCmd = new Map();
for (const w of wiki) {
  const n = norm(w.name);
  if (!byName.has(n)) byName.set(n, []);
  byName.get(n).push(w);
  const k = String(w.mmo_key || "").toLowerCase();
  if (k) { if (!byKey.has(k)) byKey.set(k, []); byKey.get(k).push(w); }
  if (w.mmo_cmd != null) { if (!byCmd.has(w.mmo_cmd)) byCmd.set(w.mmo_cmd, []); byCmd.get(w.mmo_cmd).push(w); }
}

const map = {};
const stats = { name: 0, key: 0, cmd: 0, unmatched: 0 };
for (const eq of eqAll) {
  let w = null, how = "";
  const c1 = byName.get(norm(eq.name)) || [];
  if (c1.length === 1) { w = c1[0]; how = "name"; }
  if (!w) {
    const suffix = String(eq.key || "").split(":").pop().toLowerCase();
    const c2 = byKey.get(suffix) || [];
    if (c2.length === 1) { w = c2[0]; how = "key"; }
  }
  if (!w && eq.cmd != null) {
    const c3 = byCmd.get(eq.cmd) || [];
    if (c3.length === 1) { w = c3[0]; how = "cmd"; }
  }
  if (!w) { stats.unmatched++; continue; }
  map[eq.key] = w.id;
  stats[how]++;
}

fs.writeFileSync("js/data-eq-wiki.js", "window.SAO_EQ_WIKI=" + JSON.stringify(map) + ";\n");
console.log("wrote js/data-eq-wiki.js", Object.keys(map).length, "entries", JSON.stringify(stats));
