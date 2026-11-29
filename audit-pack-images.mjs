/**
 * 比對網站而家用緊嘅圖片同本機材質包。
 * 只做報告，唔改 data/*.json、唔改 JS。
 *
 * 用法：node audit-pack-images.mjs
 * 輸出：reports/pack-image-audit.json / reports/pack-image-audit.md
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PACK = "C:/Users/User/AppData/Roaming/.Triggers Client/instances/Sword Art Online/resourcepacks/sao/assets";
// models live under assets/<namespace>/models/, not assets/models/
const OUT_DIR = path.join(ROOT, "reports");

function walk(dir, ext = ".json") {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, ext));
    else if (e.isFile() && p.toLowerCase().endsWith(ext)) out.push(p);
  }
  return out;
}

const packStems = new Set();
for (const file of walk(PACK)) {
  const rel = path.relative(PACK, file).replace(/\\/g, "/").replace(/\.json$/i, "");
  const m = rel.match(/^([^/]+)\/models\/(.+)$/);
  if (m) packStems.add(m[1] + "/" + m[2]);
}

/** Minecraft model location → API/pack stem. */
function modelLocToStem(loc) {
  const s = String(loc || "").replace(/^#/, "");
  const i = s.indexOf(":");
  if (i >= 0) return s.slice(0, i) + "/" + s.slice(i + 1);
  return "minecraft/" + s;
}

/** custom_model_data → pack stem（由 minecraft/models/item/*.json overrides 而來） */
const cmdStem = new Map();
for (const file of walk(path.join(PACK, "minecraft", "models", "item"))) {
  let json;
  try { json = JSON.parse(fs.readFileSync(file, "utf8")); } catch { continue; }
  for (const o of json.overrides || []) {
    const cmd = o?.predicate?.custom_model_data;
    const stem = modelLocToStem(o?.model);
    if (Number.isInteger(cmd) && packStems.has(stem) && !cmdStem.has(cmd)) cmdStem.set(cmd, stem);
  }
}

const files = [
  "js/data-meta.js", "js/data-trees.js", "js/data-equipment.js", "js/data-items.js",
  "js/data-custom-items.js", "js/data-names.js", "js/data-exiled-eq.js",
  "js/data-eq-wiki.js", "js/data-eq-icon-skip.js", "js/data-lore-zh.js",
  "js/data-model-map.js", "js/data-render-assets.js", "js/data-render-pack-extra.js",
  "js/data-pack-image-force.js", "js/data-image-status.js",
  "js/data-bad-images.js", "js/data-tree-desc-zh.js", "js/data-skill-icons.js",
  "js/data-glyphs.js", "js/i18n.js", "js/lib.js",
];
const ctx = {
  window: {},
  localStorage: { getItem: () => null, setItem: () => {} },
  document: { documentElement: { lang: "zh-Hant" }, getElementById: () => null },
  console,
};
ctx.window.window = ctx.window;
const sandbox = vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), sandbox, { filename: f });
const W = ctx.window;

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

/** Flatten parent chain; child textures/elements win. */
function flattenChain(stem, seen = new Set()) {
  if (!stem || seen.has(stem)) return { textures: {}, elements: [] };
  seen.add(stem);
  const raw = loadModel(stem);
  if (!raw) return { textures: {}, elements: [] };
  const parent = flattenChain(raw.parent ? modelLocToStem(raw.parent) : null, seen);
  return {
    textures: { ...parent.textures, ...(raw.textures || {}) },
    elements: raw.elements ? raw.elements : parent.elements,
  };
}

function texParts(t) {
  const s = String(t || "").replace(/^#/, "").replace(/\.png$/i, "");
  const i = s.indexOf(":");
  const ns = i >= 0 ? s.slice(0, i) : "minecraft";
  const p = i >= 0 ? s.slice(i + 1) : s;
  return { ns, p, base: p.split("/").pop() };
}

function resolveTex(ref, textures, depth = 0) {
  if (!ref || depth > 12) return "";
  if (String(ref).startsWith("#")) return resolveTex(textures[String(ref).slice(1)], textures, depth + 1);
  return String(ref);
}

const texCache = new Map();
function packTextures(stem) {
  if (texCache.has(stem)) return texCache.get(stem);
  const { textures, elements } = flattenChain(stem);
  const refs = [];
  for (const el of elements) {
    for (const face of ["north", "east", "south", "west", "up", "down"]) {
      const ref = el?.faces?.[face]?.texture;
      if (!ref) continue;
      const value = resolveTex(ref, textures);
      if (value && !refs.includes(value)) refs.push(value);
    }
  }
  texCache.set(stem, refs.map(texParts));
  return texCache.get(stem);
}

function imageParts(url) {
  const s = String(url || "");
  const m = s.match(/\/uploads\/items\/([^/]+)\/(.+?)(?:\.png)?(?:[?#].*)?$/i);
  if (m) return { ns: m[1], base: m[2].split("/").pop() };
  const local = s.match(/\/([^/]+)\.png(?:\?.*)?$/i);
  return local ? { ns: "", base: local[1] } : null;
}

function expectedPackStem(kind, item) {
  const MM = W.SAO_MODEL_MAP || {};
  const candidates = kind === "eq"
    ? [MM.eq?.[item.key], cmdStem.get(Number(item.cmd))]
    : [MM.wiki?.[String(item.id)], cmdStem.get(Number(item.mmo_cmd))];
  for (const s of candidates) if (s && packStems.has(s)) return s;
  return null;
}

function currentSig(kind, item) {
  const info = W.Lib.itemIconInfo(kind, item);
  if (info.type === "render") return { type: "render", stem: info.stem, url: "" };
  if (info.type === "image") return { type: "image", stem: "", url: info.url || "" };
  if (info.type === "sprite") return { type: "sprite", stem: "", url: info.url || "" };
  return { type: "none", stem: "", url: "" };
}

function sameAsPack(cur, packStem) {
  if (cur.type === "render") return cur.stem === packStem;
  if (cur.type === "image") {
    const p = imageParts(cur.url);
    if (!p) return false;
    // 本地 AI/材質包衍生圖：留作已符合（其内容本身由 pack 而來）
    if (/^\/?img\//.test(cur.url)) return true;
    return packTextures(packStem).some((t) => t.base === p.base && (!p.ns || t.ns === p.ns));
  }
  return false;
}

const entries = [];
const allEq = Object.values(W.SAO_EQUIPMENT || {}).flat();
const allWiki = Array.isArray(W.SAO_ITEMS) ? W.SAO_ITEMS : Object.values(W.SAO_ITEMS || {});
for (const it of allEq) entries.push({ kind: "eq", id: it.key, name: it.name, item: it });
for (const it of allWiki) entries.push({ kind: "wiki", id: String(it.id), name: it.name, item: it });

const results = [];
for (const e of entries) {
  const packStem = expectedPackStem(e.kind, e.item);
  const cur = currentSig(e.kind, e.item);
  if (!packStem) {
    results.push({ ...e, packStem: null, current: cur, status: "no-pack", reason: "pack has no model" });
    continue;
  }
  const match = sameAsPack(cur, packStem);
  results.push({
    ...e,
    packStem,
    current: cur,
    status: match ? "match" : "mismatch",
    reason: match ? "same as pack" : `current ${cur.type} != pack render ${packStem}`,
  });
}

const summary = {
  generatedAt: new Date().toISOString(),
  pack: PACK,
  packModels: packStems.size,
  cmdOverrides: cmdStem.size,
  entries: results.length,
  counts: results.reduce((a, r) => { a[r.status] = (a[r.status] || 0) + 1; return a; }, {}),
};
const mismatches = results.filter((r) => r.status === "mismatch");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, "pack-image-audit.json"), JSON.stringify({ summary, results }, null, 2));
const lines = [
  "# Pack image audit",
  "",
  `- Pack models: ${summary.packModels}`,
  `- custom_model_data overrides: ${summary.cmdOverrides}`,
  `- Checked: ${summary.entries}`,
  `- Match: ${summary.counts.match || 0}`,
  `- Mismatch: ${summary.counts.mismatch || 0}`,
  `- No pack model (kept): ${summary.counts["no-pack"] || 0}`,
  "",
  "## Mismatches (first 100)",
  "",
  "| kind | id | name | current | pack |",
  "|---|---|---|---|---|",
  ...mismatches.slice(0, 100).map((r) =>
    `| ${r.kind} | ${r.id} | ${String(r.name).replace(/\|/g, "\\|")} | ${r.current.type}:${r.current.stem || r.current.url} | ${r.packStem} |`),
  "",
];
fs.writeFileSync(path.join(OUT_DIR, "pack-image-audit.md"), lines.join("\n"));
console.log(JSON.stringify(summary, null, 2));
console.log("mismatch samples:", mismatches.slice(0, 20).map((r) => `${r.kind}:${r.id} ${r.name} ${r.current.type}->${r.packStem}`));
