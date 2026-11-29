/* 由 ArgoStrategyGuide 的公開資料產生 js/data-names.js
 * 來源：https://github.com/Cheng-1001/ArgoStrategyGuide
 *   ref/zhnames.js    官方繁中物品名（截圖辨識）
 *   ref/equip.js      官方裝備目錄（含數字 id）
 *   ref/classes.js    職業、天賦中文效果名
 *   ref/gameskills.js 技能中文名（目前只有 archer）
 *   ref/sets.js       套裝中文名與成員
 *   ref/gameicons.js  遊戲截圖／官方模型圖示
 *   ref/props.js      sprite sheet 索引（法書／提燈等）
 *   ref/guide-data.js / ref/guide-data23.js  物品 sprite sheet 索引
 */
import { readFileSync, writeFileSync } from "node:fs";
import { translate as autoTranslate } from "./ref/auto-translate.mjs";

function load(file, key) {
  const scope = { window: {} };
  new Function("window", readFileSync(`ref/${file}`, "utf8"))(scope.window);
  return scope.window[key];
}

const Z = load("zhnames.js", "SAO_ZHNAMES");
const E = load("equip.js", "SAO_EQUIP");
const C = load("classes.js", "SAO_CLASSES");
const G = load("gameskills.js", "SAO_GAMESKILLS");
const S = load("sets.js", "SAO_SETS");
const ICONS = load("gameicons.js", "SAO_GAMEICONS");
const PR = load("props.js", "SAO_PROPS");
const GUIDE_DATA = load("guide-data.js", "SAO");
const GUIDE_DATA23 = load("guide-data23.js", "SAO23_ITEMS");
const EQ = JSON.parse(readFileSync("data/equipment.json", "utf8"));
const WIKI = JSON.parse(readFileSync("data/items.json", "utf8"));
const CUSTOM_ITEMS = JSON.parse(readFileSync("data/custom-items.json", "utf8"));
WIKI.push(...CUSTOM_ITEMS.filter((x) => !WIKI.some((y) => y.id === x.id)));
const TREES = JSON.parse(readFileSync("data/trees.json", "utf8"));
const LIVE_STATS = JSON.parse(readFileSync("data/class-stats-live.json", "utf8"));

const cleanEn = (s) => (s && !/guess|not attested|unknown/i.test(s) ? s : null);
const norm = (s) => String(s || "").toLowerCase().normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").replace(/[’']+/g, "'").trim();

/* ---------- 職業基礎數值：ref/classes.js 嘅 wiki 事實，轉成同裝備／天賦相同嘅 key ----------
 * 攻擊速度嘅 % 同裝備 lore 嘅 /s 唔係同一個數值，所以用獨立 key，唔好混埋一齊。 */
const CLASS_STAT_MAP = {
  "生命": { en: "Health", zh: "生命", unit: "" },
  "傷害": { en: "Attack Damage", zh: "傷害", unit: "" },
  "魔力": { en: "Max Mana", zh: "魔力", unit: "" },
  "攻擊速度": { en: "Attack Speed (%)", zh: "攻擊速度", unit: "%" },
  "爆擊率": { en: "Critical Strike Chance", zh: "爆擊率", unit: "%" },
  "爆擊傷害": { en: "Critical Strike Power", zh: "爆擊傷害", unit: "%" },
  "移動速度": { en: "Movement Speed", zh: "移動速度", unit: "%" },
  "閃避": { en: "Dodge", zh: "閃避", unit: "%" },
  "HP 恢復": { en: "Health Regeneration", zh: "HP 回復", unit: "/s" },
  "魔力恢復": { en: "Mana Regeneration", zh: "魔力回復", unit: "/s" },
  "耐力恢復": { en: "Stamina Regeneration", zh: "耐力回復", unit: "/s" },
  "技能爆擊傷害": { en: "Skill Crit Power", zh: "技能爆擊傷害", unit: "%" },
  "技能爆擊率": { en: "Skill Crit Chance", zh: "技能爆擊率", unit: "%" },
  /* 使用者提供嘅 Lv19 角色面板额外欄位 */
  "防禦": { en: "Defense", zh: "防禦", unit: "" },
  "投擲物傷害": { en: "Projectile Damage", zh: "投擲物傷害", unit: "" },
  "耐力": { en: "Stamina", zh: "耐力", unit: "" },
  "技能冷卻縮減": { en: "Cooldown Reduction", zh: "技能冷卻縮減", unit: "%" },
  "額外治療": { en: "Extra Healing", zh: "額外治療", unit: "" },
  "技能傷害": { en: "Skill Damage", zh: "技能傷害", unit: "" },
  "傷害減免": { en: "Damage Reduction", zh: "傷害減免", unit: "%" },
  "魔法傷害": { en: "Magic Damage", zh: "魔法傷害", unit: "" },
  "韌性": { en: "Resilience", zh: "韌性", unit: "%" },
};
const CLASS_ID_ALIAS = { martial: "martial_artist" };
function classStatEntries(list) {
  const out = [];
  for (const [label, raw] of list || []) {
    const meta = CLASS_STAT_MAP[label];
    if (!meta) continue;
    const value = Number(String(raw).replace(/(?:%|\/s)$/, ""));
    if (!Number.isFinite(value)) continue;
    out.push({ key: meta.en, en: meta.en, zh: meta.zh, value, unit: meta.unit });
  }
  return out;
}

/* ---------- 遊戲實際顯示到嘅屬性名／次序（用家提供） ----------
 * 所有等級、所有來源都跟呢份名同次序；冇數據嘅欄位顯示 —，唔會估數字。 */
const GAME_STAT_ORDER = [
  "生命", "傷害", "防禦", "投擲物傷害", "魔力", "攻擊速度",
  "爆擊率", "爆擊傷害", "技能爆擊率", "技能爆擊傷害", "耐力",
  "技能冷卻縮減", "移動速度", "額外治療", "技能傷害", "閃避",
  "傷害減免", "魔法傷害", "韌性",
];
const gameStatLabels = GAME_STAT_ORDER.map((label) => {
  const m = CLASS_STAT_MAP[label];
  return m ? { key: m.en, en: m.en, zh: m.zh, unit: m.unit } : null;
}).filter(Boolean);

/* ---------- 裝備：以法文名（或英文名）對應 ---------- */
const eqByName = new Map();
for (const arr of Object.values(EQ)) {
  for (const it of arr) if (it.name && !eqByName.has(norm(it.name))) eqByName.set(norm(it.name), it);
}
const equipIdToName = new Map(E.map((x) => [x[0], x[1]]));

const eq = Object.create(null);
let eqCount = 0;
function addEq(name, zh, en) {
  if (!name || !zh) return false;
  const k = norm(name);
  if (!eqByName.has(k) || !zh || eq[k]) return false;
  en = cleanEn(en);
  eq[k] = { zh, ...(en && en !== name ? { en } : {}) };
  eqCount++;
  return true;
}
for (const it of Z.items) {
  let done = false;
  // 官方目錄的數字 id → 法文名（有時與本站名稱略有出入）
  for (const id of it.ids || []) {
    const [p, v] = id.split("|");
    if (p !== "e") continue;
    const nm = equipIdToName.get(Number(v));
    if (nm && addEq(nm, it.zh, it.en)) done = true;
  }
  if (done) continue;
  for (const cand of [it.fr, it.en]) if (addEq(cand, it.zh, it.en)) done = true;
  // 出現在物品圖鑑的裝備（項鍊、戒指等）
  if (!done) for (const id of it.ids || []) {
    const [p, v] = id.split("|");
    if (p !== "p") continue;
    const w = WIKI.find((x) => x.id === Number(v));
    if (w && addEq(w.name, it.zh, it.en)) break;
  }
}

/* ---------- 裝備：官方譯名不足時，依法文命名規律推測（非官方，僅供參考） ----------
 * 全部中文名都先查官方對照表；這裡只補足攻略本沒有收錄的項目，
 * 介面會明確標示「推測譯名」，不可視為官方名稱。 */
const eqAuto = Object.create(null);
let autoCount = 0;
for (const arr of Object.values(EQ)) {
  for (const it of arr) {
    if (!it.name || eq[norm(it.name)]) continue;
    const zh = autoTranslate(it.name);
    if (!zh || eqAuto[norm(it.name)]) continue;
    eqAuto[norm(it.name)] = { zh, auto: true };
    autoCount++;
  }
}

/* ---------- 圖示：優先官方 API，其次攻略本整理的遊戲圖示 ---------- */
const icons = Object.create(null);
for (const [name, path] of Object.entries(ICONS)) if (name && path) icons[norm(name)] = path;

/* 很多裝備在物品圖鑑中有同名條目，可借用圖鑑的官方圖片 */
const wikiImageByName = new Map();
for (const x of WIKI) {
  if (x.name && x.image_url && !wikiImageByName.has(norm(x.name))) wikiImageByName.set(norm(x.name), x.image_url);
}
const eqImages = Object.create(null);
for (const arr of Object.values(EQ)) {
  for (const it of arr) {
    if (!it.name) continue;
    const path = it.icon || wikiImageByName.get(norm(it.name));
    const k = norm(it.name);
    if (path && !eqImages[k]) eqImages[k] = path;
  }
}

/* ---------- 攻略本 sprite sheet 索引 ----------
 * equip.png / props.png：16 欄，每格 48px；items.png：8 欄，每格 64px。
 * 索引直接取攻略本 JS 的 ic 欄，本站只用名稱對應，不重新編號。 */
const eqSprites = Object.create(null);
for (const r of E) {
  if (r[8] >= 0 && r[1]) {
    const k = norm(r[1]);
    if (!eqSprites[k]) eqSprites[k] = { sheet: "equip", ic: r[8] };
  }
}
for (const r of PR) {
  if (r[7] >= 0 && r[1]) {
    const k = norm(r[1]);
    if (!eqSprites[k]) eqSprites[k] = { sheet: "props", ic: r[7] };
  }
}
const wikiSprites = Object.create(null);
for (const [id, r] of Object.entries(GUIDE_DATA.ITEMS || {})) {
  if (r.ic >= 0) wikiSprites[norm(id)] = r.ic;
}
for (const [id, r] of Object.entries(GUIDE_DATA23 || {})) {
  const ic = Array.isArray(r) ? r[7] : r.ic;
  if (ic >= 0) wikiSprites[norm(id)] = ic;
}

/* ---------- 圖鑑物品：以 id / mmo_key / 名稱對應 ---------- */
const wikiById = new Map(WIKI.map((x) => [x.id, x]));
const wikiByKey = new Map(WIKI.map((x) => [x.mmo_key, x]));
const wikiByName = new Map();
for (const x of WIKI) if (x.name && !wikiByName.has(norm(x.name))) wikiByName.set(norm(x.name), x);

const wiki = Object.create(null);
let wikiCount = 0;
for (const it of Z.items) {
  let w = null;
  for (const id of it.ids || []) {
    const [p, v] = id.split("|");
    if (p === "i" && wikiByKey.has(v)) w = wikiByKey.get(v);
    if (p === "p" && wikiById.has(Number(v))) w = wikiById.get(v);
  }
  if (!w && it.fr && wikiByName.has(norm(it.fr))) w = wikiByName.get(norm(it.fr));
  if (!w && it.en && wikiByName.has(norm(it.en))) w = wikiByName.get(norm(it.en));
  if (!w || wiki[String(w.id)]) continue;
  const en = cleanEn(it.en);
  wiki[String(w.id)] = { zh: it.zh, ...(en && en !== w.name ? { en } : {}) };
  wikiCount++;
}

/* ---------- 套裝名 ---------- */
const setByMember = Object.create(null);
const setByName = Object.create(null);
let setCount = 0;
for (const s of S.sets) {
  const zhName = s.zh ? s.name : (Z.sets[s.name] || null);
  const enName = s.zh ? null : s.name;
  if (!zhName && !enName) continue;
  const val = { ...(zhName ? { zh: zhName } : {}), ...(enName ? { en: enName } : {}) };
  if (enName) {
    setByName[norm(enName)] = val;
    setByName[norm(enName.replace(/\s+set$/i, ""))] = val;
  }
  for (const m of s.members || []) if (m) setByMember[norm(m)] = val;
  setCount++;
}
for (const [en, zh] of Object.entries(Z.sets)) {
  const k = norm(en);
  if (!setByName[k]) { setByName[k] = { en, zh }; setCount++; }
}

/* ---------- 天賦／技能名 ---------- */
const nodeKeys = new Map();
for (const tree of TREES) for (const n of tree.nodes) {
  const nm = n.name || {};
  for (const v of [nm.en, nm.fr, nm.zh]) if (v && v !== n.id) {
    const k = norm(v);
    if (!nodeKeys.has(k)) nodeKeys.set(k, v);
  }
}
const skills = Object.create(null);
let skillCount = 0;
function addSkill(raw, zh, en) {
  const k = norm(raw);
  if (!nodeKeys.has(k) || skills[k] || !zh) return false;
  skills[k] = { zh, ...(en ? { en } : {}) };
  skillCount++;
  return true;
}
for (const cl of C) for (const x of cl.talents || []) addSkill(x[0], x[1], x[0]);
for (const list of Object.values(G)) for (const s of list.list || []) {
  for (const nm of [s.en, s.fr]) if (addSkill(nm, s.zh, s.en)) break;
}

/* ---------- 職業基礎數值／每級成長 ---------- */
const classStats = Object.create(null);
for (const cl of C) {
  const id = CLASS_ID_ALIAS[cl.id] || cl.id;
  classStats[id] = { base: classStatEntries(cl.base), perLv: classStatEntries(cl.perLv) };
}

/* ---------- 使用者提供嘅實測 snapshot（精確等級，唔做推算） ---------- */
const classStatsLive = Object.create(null);
for (const [cls, levels] of Object.entries(LIVE_STATS.classes || {})) {
  classStatsLive[cls] = Object.create(null);
  for (const [lv, list] of Object.entries(levels)) classStatsLive[cls][lv] = classStatEntries(list);
}

const out = {
  date: Z.date,
  source: "https://cheng-1001.github.io/ArgoStrategyGuide/",
  eq, eqAuto, wiki, sets: { byMember: setByMember, byName: setByName }, skills, classStats, classStatsLive, gameStatLabels,
  icons, eqImages, eqSprites, wikiSprites,
  meta: {
    equipment: eqCount, auto: autoCount, wiki: wikiCount, sets: setCount, skills: skillCount,
    classes: Object.keys(classStats).length,
    liveLevels: Object.values(classStatsLive).reduce((n, levels) => n + Object.keys(levels).length, 0),
  },
};
writeFileSync("js/data-names.js", "/* 自動產生，請勿直接編輯；重新產生： node build-names.mjs */\nwindow.SAO_NAMES=" + JSON.stringify(out) + ";\n");
console.log("wrote js/data-names.js", out.meta, (readFileSync("js/data-names.js", "utf8").length / 1024).toFixed(1) + " KB");
