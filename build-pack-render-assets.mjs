/**
 * 由本機材質包產生「需要改正圖片」嘅 render asset + force overlay。
 *
 * 輸入：
 *   reports/pack-image-audit.json（audit-pack-images.mjs 產生）
 *   data/pack-image-decisions.json（用家逐張視覺確認後嘅決定）
 * 輸出：
 *   js/data-render-pack-extra.js   （合併入 window.SAO_RENDER_ASSETS）
 *   js/data-pack-image-force.js    （window.SAO_PACK_IMAGE_FORCE，強制用材質包 model）
 *
 * 只有 decision === "diff" 嘅 entry 會強制換圖；unsure / same / 未標一律唔郁。
 * 用法：node build-pack-render-assets.mjs
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PACK = "C:/Users/User/AppData/Roaming/.Triggers Client/instances/Sword Art Online/resourcepacks/sao/assets";
const AUDIT = path.join(ROOT, "reports/pack-image-audit.json");

if (!fs.existsSync(AUDIT)) {
  console.error("搵唔到 reports/pack-image-audit.json；先執行 node audit-pack-images.mjs");
  process.exit(1);
}
const audit = JSON.parse(fs.readFileSync(AUDIT, "utf8"));
const mismatches = audit.results.filter((r) => r.status === "mismatch");
const DECISIONS = path.join(ROOT, "data/pack-image-decisions.json");
if (!fs.existsSync(DECISIONS)) {
  console.error("搵唔到 data/pack-image-decisions.json；需要視覺對照後嘅決定檔");
  process.exit(1);
}
const decisions = JSON.parse(fs.readFileSync(DECISIONS, "utf8"));
const diffRows = [
  ...decisions.decisions.filter((d) => d.decision === "diff"),
  ...(decisions.manual || []).filter((d) => d.decision === "diff"),
];

/** 保留上一層已經產生嘅 model，避免 collision fallback 因重新 build 而消失。 */
function existingStems() {
  const file = path.join(ROOT, "js/data-render-pack-extra.js");
  try {
    const s = fs.readFileSync(file, "utf8");
    const marker = "Object.assign(a.models, ";
    const i = s.indexOf(marker);
    if (i < 0) return [];
    const start = i + marker.length;
    const end = s.indexOf("\n  Object.assign(a.textures,", start);
    if (end < 0) return [];
    return Object.keys(JSON.parse(s.slice(start, end).replace(/\);\s*$/, "").trim()));
  } catch { return []; }
}

const STEM_LIST = path.join(ROOT, "data/pack-image-stems.json");
const baseStems = fs.existsSync(STEM_LIST) ? JSON.parse(fs.readFileSync(STEM_LIST, "utf8")) : [];
const needed = [...new Set([
  ...baseStems,
  ...existingStems(),
  ...mismatches.map((r) => r.packStem),
  ...diffRows.map((d) => d.packStem),
].filter(Boolean))];

function modelLocToStem(loc) {
  const s = String(loc || "").replace(/^#/, "");
  const i = s.indexOf(":");
  return i >= 0 ? s.slice(0, i) + "/" + s.slice(i + 1) : "minecraft/" + s;
}

const modelCache = new Map();
function loadModel(stem) {
  if (modelCache.has(stem)) return modelCache.get(stem);
  const parts = stem.split("/");
  const file = path.join(PACK, parts[0], "models", ...parts.slice(1)) + ".json";
  let json = null;
  try { json = JSON.parse(fs.readFileSync(file, "utf8")); } catch {}
  modelCache.set(stem, json);
  return json;
}

/** Flatten parent chain；child 嘅 textures / elements 覆蓋 parent。 */
function flatten(stem, seen = new Set()) {
  if (!stem || seen.has(stem)) return { textures: {}, elements: [] };
  seen.add(stem);
  const raw = loadModel(stem);
  if (!raw) return { textures: {}, elements: [] };
  const parent = flatten(raw.parent ? modelLocToStem(raw.parent) : null, seen);
  return {
    textures: { ...parent.textures, ...(raw.textures || {}) },
    elements: raw.elements ? raw.elements : parent.elements,
  };
}

function resolveTex(ref, textures, depth = 0) {
  if (!ref || depth > 12) return "";
  const s = String(ref);
  if (s.startsWith("#")) return resolveTex(textures[s.slice(1)], textures, depth + 1);
  return s.replace(/\.png$/i, "");
}

function texFile(loc) {
  const s = String(loc || "").replace(/\.png$/i, "");
  const i = s.indexOf(":");
  const ns = i >= 0 ? s.slice(0, i) : "minecraft";
  const p = i >= 0 ? s.slice(i + 1) : s;
  return path.join(PACK, ns, "textures", ...p.split("/")) + ".png";
}

const textureCache = new Map();
function textureData(loc) {
  if (textureCache.has(loc)) return textureCache.get(loc);
  let out = null;
  const file = texFile(loc);
  try {
    const buf = fs.readFileSync(file);
    const hash = crypto.createHash("md5").update(buf).digest("hex").slice(0, 16);
    out = { name: hash + ".png", url: "data:image/png;base64," + buf.toString("base64") };
  } catch {}
  textureCache.set(loc, out);
  return out;
}

const FACE = { north: "n", east: "e", south: "s", west: "w", up: "u", down: "d" };

function simplify(stem) {
  const flat = flatten(stem);
  const tex = [], texIndex = new Map(), textures = {};
  const addTex = (loc) => {
    const data = textureData(loc);
    if (!data) return -1;
    if (!texIndex.has(data.name)) {
      texIndex.set(data.name, tex.length);
      tex.push(data.name);
      textures[data.name] = data.url;
    }
    return texIndex.get(data.name);
  };

  const elements = [];
  let synthesized = false;
  for (const src of flat.elements || []) {
    const from = src.from || [0, 0, 0], to = src.to || [16, 16, 16];
    const el = { a: from, b: to };
    if (src.rotation) {
      const o = src.rotation.origin || [8, 8, 8];
      const a = Number(src.rotation.angle) || 0;
      const axis = String(src.rotation.axis || "y").toLowerCase();
      el.r = [...o, axis === "x" ? a : 0, axis === "y" ? a : 0, axis === "z" ? a : 0, src.rotation.rescale ? 1 : 0];
    }
    const faces = {};
    let allShadeOff = true, sawShade = false;
    for (const [rawFace, short] of Object.entries(FACE)) {
      const f = src.faces?.[rawFace];
      if (!f) continue;
      const loc = resolveTex(f.texture, flat.textures);
      const idx = addTex(loc);
      if (idx < 0) continue;
      const uv = f.uv || [0, 0, 16, 16];
      const row = [uv[0], uv[1], uv[2], uv[3], idx];
      if (f.rotation) row.push(Number(f.rotation));
      faces[short] = row;
      sawShade = true;
      if (f.shade !== false) allShadeOff = false;
    }
    if (!Object.keys(faces).length) continue;
    if (sawShade && allShadeOff) el.sh = 0;
    el.f = faces;
    elements.push(el);
  }

  if (!elements.length) {
    // Armor／部分模型只有 parent textures，無 elements：合成一塊正面扁平圖
    synthesized = true;
    const loc = resolveTex(flat.textures.layer0 || Object.values(flat.textures)[0], flat.textures);
    const idx = addTex(loc);
    if (idx < 0) return null;
    elements.push({
      a: [0, 0, 7.5], b: [16, 16, 8.5], sh: 0,
      f: { n: [0, 0, 16, 16, idx], s: [0, 0, 16, 16, idx] },
    });
  }

  return { v: 1, tex, el: elements, ...(synthesized ? { flat: 1 } : {}) };
}

const models = {}, textures = {}, okStems = new Set(), failed = [];
for (const stem of needed) {
  const model = simplify(stem);
  if (!model) { failed.push(stem); continue; }
  models[stem] = model;
  for (const [name, url] of Object.entries(textures)) void url;
  okStems.add(stem);
}
// simplify() 返回嘅 texture 要由第二次收集合併（避免重複讀檔）
for (const stem of okStems) {
  const flat = flatten(stem);
  const refs = [];
  const walkRef = (ref, d = 0) => {
    if (!ref || d > 12) return;
    const s = String(ref);
    if (s.startsWith("#")) return walkRef(flat.textures[s.slice(1)], d + 1);
    if (!refs.includes(s)) refs.push(s);
  };
  for (const el of flat.elements || []) {
    for (const f of Object.values(el.faces || {})) walkRef(f.texture);
  }
  if (!refs.length) walkRef(flat.textures.layer0 || Object.values(flat.textures)[0]);
  for (const ref of refs) {
    const data = textureData(ref);
    if (data) textures[data.name] = data.url;
  }
}

const force = { eq: {}, wiki: {} };
for (const d of diffRows) {
  if (!d.packStem || !okStems.has(d.packStem)) continue;
  if (d.kind === "eq") force.eq[d.id] = d.packStem;
  else force.wiki[String(d.id)] = d.packStem;
}

const extraFile = path.join(ROOT, "js/data-render-pack-extra.js");
const forceFile = path.join(ROOT, "js/data-pack-image-force.js");
fs.writeFileSync(extraFile,
  "/* 由 build-pack-render-assets.mjs 自動產生，勿手動編輯。材質包 model/texture；包含 collision fallback 用嘅舊 stem。 */\n" +
  "(function () {\n" +
  "  const a = window.SAO_RENDER_ASSETS || (window.SAO_RENDER_ASSETS = { models: {}, textures: {} });\n" +
  "  Object.assign(a.models, " + JSON.stringify(models) + ");\n" +
  "  Object.assign(a.textures, " + JSON.stringify(textures) + ");\n" +
  "})();\n");
fs.writeFileSync(forceFile,
  "/* 由 build-pack-render-assets.mjs 自動產生，勿手動編輯。\n" +
  " * 只含用家視覺對照後確認為「唔同」嘅 entry；其他圖片同順序一律唔改。 */\n" +
  "window.SAO_PACK_IMAGE_FORCE = " + JSON.stringify(force) + ";\n");

const mb = (p) => (fs.statSync(p).size / 1024 / 1024).toFixed(2) + " MB";
console.log(JSON.stringify({
  auditMismatchEntries: mismatches.length,
  decisionRows: decisions.decisions.length,
  diffRows: diffRows.length,
  neededStems: needed.length,
  generatedStems: okStems.size,
  failedStems: failed.length,
  failed: failed.slice(0, 20),
  textures: Object.keys(textures).length,
  forceEq: Object.keys(force.eq).length,
  forceWiki: Object.keys(force.wiki).length,
  extraSize: mb(extraFile),
  forceSize: mb(forceFile),
}, null, 2));
