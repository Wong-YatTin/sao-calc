/* 打包官方 item-model renderer 所需嘅 model JSON + texture（data URL）。
   執行：node build-render-assets.mjs
   輸出：js/data-model-map.js、js/data-render-assets.js
   只讀官方公開 /item-models/ 資料；唔改 data/*.json。 */
import fs from "node:fs";
import path from "node:path";

const BASE = "https://saominecraft.com/item-models";
const CACHE = "C:/Users/User/AppData/Local/Temp/opencode/render-cache";
const idxPath = path.join(CACHE, "index.json");
const modelDir = path.join(CACHE, "models");
const texDir = path.join(CACHE, "tex");
for (const d of [CACHE, modelDir, texDir]) fs.mkdirSync(d, { recursive: true });

async function getJson(url, dest) {
  if (fs.existsSync(dest)) {
    try { return JSON.parse(fs.readFileSync(dest, "utf8")); } catch {}
  }
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const buf = Buffer.from(await r.arrayBuffer());
      fs.writeFileSync(dest, buf);
      return JSON.parse(buf.toString("utf8"));
    } catch (e) {
      if (attempt === 2) throw e;
    }
  }
}
async function getBuffer(url, dest) {
  if (fs.existsSync(dest)) return fs.readFileSync(dest);
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const buf = Buffer.from(await r.arrayBuffer());
      fs.writeFileSync(dest, buf);
      return buf;
    } catch (e) {
      if (attempt === 2) throw e;
    }
  }
}
async function pool(items, limit, fn) {
  let i = 0;
  const workers = Array.from({ length: limit }, async () => {
    while (i < items.length) {
      const item = items[i++];
      await fn(item);
    }
  });
  await Promise.all(workers);
}

console.log("Fetching official model index…");
const idx = fs.existsSync(idxPath)
  ? JSON.parse(fs.readFileSync(idxPath, "utf8"))
  : await getJson(`${BASE}/index.json`, idxPath);
fs.writeFileSync(idxPath, JSON.stringify(idx));

/* 同官方 module 71578 h(index,item) 一樣 */
const re = /^MMO:([^.]+)\.(.+)$/i;
function resolve(t) {
  let u = t.modelId ? String(t.modelId).trim().toLowerCase() : null;
  if (u && idx.models[u]) return idx.models[u];
  for (const n of [t.modelId, t.id, t.key]) {
    let x = String(n ?? "").trim().toLowerCase().replace(/^(ia|itemsadder):/, "");
    if (x.includes(":")) {
      if (idx.items[x]) return idx.items[x];
      if (idx.models[x]) return idx.models[x];
    }
  }
  const o = [];
  const s = (e) => {
    let x = String(e ?? "").trim();
    if (!x) return;
    const m = re.exec(x);
    if (m) x = m[2];
    else if (x.includes(":")) x = x.split(":").slice(1).join(":");
    x = x.toLowerCase();
    if (x && !o.includes(x)) o.push(x);
  };
  s(t.id); s(t.key);
  for (const n of o) { const v = idx.alias[n]; if (v && idx.models[v]) return idx.models[v]; }
  const c = t.cmd || 0;
  const mat = String(t.material ?? "").replace(/^minecraft:/i, "").toLowerCase();
  if (mat && c > 0) {
    const e = idx.vanilla[mat]?.e;
    /* banana_pack/* 係第三方 retexture pack 嘅 vanilla 造型，唔係本遊戲 item model。
       舊 logic 直接拎「最後一個 n <= cmd」：自訂 item 嘅 cmd 好大（例如 PAPER 37112）
       就會命中 paper>=24412 -> banana_pack/hat，令大量 P4 飾品全部變香蕉頭盔。
       跳過呢啲 reskin stem，改揀下一個合適嘅 vanilla entry；冇就 return null，
       等 itemIconInfo 行去 fallback / 本地圖，而唔係畫錯圖。 */
    const ok = (l) => !String(l).startsWith("banana_pack/");
    if (e) { let found = null; for (const [n, l] of e) if (n <= c && ok(l)) found = l; if (found) return found; }
  }
  return null;
}

const eqData = JSON.parse(fs.readFileSync("data/equipment.json", "utf8"));
const wikiData = JSON.parse(fs.readFileSync("data/items.json", "utf8"));
const customItems = JSON.parse(fs.readFileSync("data/custom-items.json", "utf8"));
wikiData.push(...customItems.filter((x) => !wikiData.some((y) => y.id === x.id)));
const map = { eq: {}, wiki: {} };
const stems = new Set();
for (const it of Object.values(eqData).flat()) {
  const stem = resolve({ key: it.key, material: it.material, cmd: it.cmd });
  if (stem) { map.eq[it.key] = stem; stems.add(stem); }
}
for (const it of wikiData) {
  const stem = resolve({ id: it.id, key: it.mmo_key, material: it.mmo_material, cmd: it.mmo_cmd });
  if (stem) { map.wiki[String(it.id)] = stem; stems.add(stem); }
}
console.log(`Stems needed: ${stems.size} (eq ${Object.keys(map.eq).length}, wiki ${Object.keys(map.wiki).length})`);

const stemList = [...stems];
const models = {};
await pool(stemList, 10, async (stem) => {
  const file = path.join(modelDir, stem.replace(/\//g, "__") + ".json");
  const url = `${BASE}/m/${stem.split("/").map(encodeURIComponent).join("/")}.json`;
  const model = await getJson(url, file);
  if (model) models[stem] = model;
});
console.log(`Models downloaded: ${Object.keys(models).length}`);

const texNames = new Set();
for (const m of Object.values(models)) for (const t of m.tex || []) texNames.add(t);
console.log(`Textures needed: ${texNames.size}`);
const textures = {};
await pool([...texNames], 10, async (name) => {
  const file = path.join(texDir, name);
  const buf = await getBuffer(`${BASE}/t/${encodeURIComponent(name)}`, file);
  textures[name] = "data:image/png;base64," + buf.toString("base64");
});

fs.writeFileSync("js/data-model-map.js", "window.SAO_MODEL_MAP=" + JSON.stringify(map) + ";\n");
fs.writeFileSync("js/data-render-assets.js", "window.SAO_RENDER_ASSETS=" + JSON.stringify({ models, textures }) + ";\n");
const size = (p) => (fs.statSync(p).size / 1024 / 1024).toFixed(2) + " MB";
console.log("WROTE js/data-model-map.js", size("js/data-model-map.js"));
console.log("WROTE js/data-render-assets.js", size("js/data-render-assets.js"));
