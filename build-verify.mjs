/* 產生 js/data-verify.js：為每件裝備標示「資料來源 + 日期」。
   來源只有兩種事實：
     api     — 官方 API（data/items.json）有呢件，數值屬 2026-06-03 快照
     tooltip — 只得站內 lore 原文（多數法文），冇任何官方資料可核對
   patch 係額外標記（p=1）：官方 patch note 有覆蓋（依 PATCH_FILES 時序，現時 2026-12-12），可配合 api 或 tooltip。
   註：唔叫「遊戲 tooltip」—— 我哋只知係站內收錄嘅 lore，冇法證明同遊戲現時一致；`tooltip` 純粹係內部識別字。

   用法：node build-verify.mjs [--check]
     --check 只印統計，唔寫檔
   資料檔：data/equipment.json、data/items.json、data/equipment-patch-*.json（見 PATCH_FILES）
   輸出：js/data-verify.js */
import fs from "node:fs";

const eqGroups = JSON.parse(fs.readFileSync("data/equipment.json", "utf8"));
const eqAll = Object.values(eqGroups).flat();
const api = JSON.parse(fs.readFileSync("data/items.json", "utf8"));
const PATCH_FILES = [
  "data/equipment-patch-2026-11-29.json",
  "data/equipment-patch-2026-12-12.json",
];
const PATCHES = PATCH_FILES.map((f) => JSON.parse(fs.readFileSync(f, "utf8")));
const patchMeta = (PATCHES[PATCHES.length - 1] || {}).meta || {};
/* patch 檔嘅 rows 係「patch note 每條」＋ keys[]，要攤平做 key 集合 */
const patchKeys = new Set();
for (const p of PATCHES) for (const r of p.rows || []) for (const k of r.keys || []) patchKeys.add(k);

const norm = (s) => String(s || "").toLowerCase().normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

/* 法文冠詞／介詞常令同一件物件名有差異（Bague en Bouleau vs Bague de Bouleau），
   比較前先剝走，但只作次選，避免碰撞 */
const STOP = /\b(de|du|des|en|la|le|les|au|aux|et|d|l)\b/g;
const normTight = (s) => norm(s).replace(STOP, " ").replace(/\s+/g, " ").trim();

const apiDate = api.map((x) => String(x.updated_at || "").slice(0, 10))
  .filter(Boolean).sort().pop() || "";

/* API join 索引：cmd 最可靠，其次 mmo_key 尾段，最後才用名（易假陽性） */
const byCmd = new Map();
const byKey = new Map();
const byName = new Map();
const byTight = new Map();
for (const w of api) {
  if (w.mmo_cmd != null && w.mmo_cmd !== 0) byCmd.set(w.mmo_cmd, w);
  const k = String(w.mmo_key || "").toLowerCase();
  if (k) byKey.set(k, w);
  const n = norm(w.name);
  if (!byName.has(n)) byName.set(n, []);
  byName.get(n).push(w);
  const t = normTight(w.name);
  if (!byTight.has(t)) byTight.set(t, []);
  byTight.get(t).push(w);
}

/* 註：本地 `cmd` 唔可以當身分證 —— 官方同一個 cmd 會派畀幾件唔同物品
   （例：cmd 10006 同時對應本地 Plastron Animiste 同 Plastron Spectral），
   所以只靠名／mmo_key 對 API，對唔到就老實標「只有原文」。 */

const out = {};
const stats = { api: 0, tooltip: 0, patch: 0, nameMatch: 0, levelDiff: 0 };

for (const eq of eqAll) {
  const key = eq.key || "";
  const name = eq.name || "";
  const rec = {};

  /* --- 對 API：名（唯一）→ 去冠詞名（唯一）→ mmo_key 尾段 --- */
  let hit = null, how = "";
  const nCand = byName.get(norm(name)) || [];
  if (nCand.length === 1) { hit = nCand[0]; how = "name"; }
  if (!hit) {
    const tCand = byTight.get(normTight(name)) || [];
    if (tCand.length === 1) { hit = tCand[0]; how = "loose"; }
  }
  if (!hit) {
    const suffix = String(key).split(":").pop().toLowerCase();
    if (suffix && byKey.has(suffix)) { hit = byKey.get(suffix); how = "key"; }
  }

  const hasPatch = patchKeys.has(key);

  const src = hit ? "api" : "tooltip";

  rec.s = src;
  if (hit) {
    rec.id = hit.id;
    const d = String(hit.updated_at || "").slice(0, 10);
    if (d && d !== apiDate) rec.d = d;
    if (how === "name") { rec.m = "name"; stats.nameMatch++; }
    if (how === "loose") { rec.m = "loose"; }
    /* 需求等級有冇同 API 唔一致（tooltip 第一行 Niveau Minimum : N） */
    const lvLine = (eq.lore || []).map((x) => String(x)).find((x) => /Niveau Minimum|Niveau minimum/.test(x));
    const lvTool = lvLine ? Number((lvLine.match(/(\d+)\s*$/) || [])[1]) : null;
    if (lvTool != null && hit.level != null && Number(hit.level) !== lvTool) {
      rec.lv = Number(hit.level);
      stats.levelDiff++;
    }
  }
  if (hasPatch) { rec.p = 1; stats.patch++; }

  stats[src]++;
  out[key] = rec;
}


const payload = {
  gen: new Date().toISOString().slice(0, 10),
  api: { date: apiDate, n: api.length },
  patch: { date: patchMeta.date || "", n: patchKeys.size },
  items: out,
};

const json = JSON.stringify(payload);
const total = eqAll.length;
console.log(`裝備 ${total} 件`);
console.log(`  api      ${stats.api}  (只靠名: ${stats.nameMatch})`);
console.log(`  tooltip  ${stats.tooltip}`);
console.log(`  有 patch ${stats.patch}`);
console.log(`  等級同 API 唔同 ${stats.levelDiff}`);
console.log(`  API 快照日期 ${apiDate} / patch ${payload.patch.date}`);

if (!process.argv.includes("--check")) {
  const body = `/* 自動生成，唔好手改。來源 script: build-verify.mjs\n   每件裝備嘅資料來源標記：s=api|tooltip，p=有 ${patchMeta.date || "patch"} patch，\n   id=API item id，m=只靠名對到，lv=API 等級，d=該件 API 更新日 */\nwindow.SAO_VERIFY=${json};\n`;
  fs.writeFileSync("js/data-verify.js", body);
  console.log(`寫入 js/data-verify.js (${(Buffer.byteLength(body) / 1024).toFixed(1)} KB)`);
}
