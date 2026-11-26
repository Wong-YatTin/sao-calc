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
const TREES = JSON.parse(readFileSync("data/trees.json", "utf8"));

const cleanEn = (s) => (s && !/guess|not attested|unknown/i.test(s) ? s : null);
const norm = (s) => String(s || "").toLowerCase().normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").replace(/[’']+/g, "'").trim();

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

const out = {
  date: Z.date,
  source: "https://cheng-1001.github.io/ArgoStrategyGuide/",
  eq, eqAuto, wiki, sets: { byMember: setByMember, byName: setByName }, skills,
  icons, eqImages, eqSprites, wikiSprites,
  meta: { equipment: eqCount, auto: autoCount, wiki: wikiCount, sets: setCount, skills: skillCount },
};
writeFileSync("js/data-names.js", "/* 自動產生，請勿直接編輯；重新產生： node build-names.mjs */\nwindow.SAO_NAMES=" + JSON.stringify(out) + ";\n");
console.log("wrote js/data-names.js", out.meta, (readFileSync("js/data-names.js", "utf8").length / 1024).toFixed(1) + " KB");
