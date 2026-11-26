/**
 * SAO Minecraft 公開資料抓取器
 *
 * 資料來源（皆為官方公開 API，不需登入）：
 *   https://api.saominecraft.com/api/builds/meta          欄位 / 職業 / 天賦樹清單
 *   https://api.saominecraft.com/api/builds/trees/{id}    天賦樹完整節點與連結
 *   https://api.saominecraft.com/api/items?page=N         Wiki 物品（每頁 6 筆，共 231 頁）
 *   https://api.saominecraft.com/api/builds/items?slot=   各裝備欄位的裝備（每頁最多 60 筆）
 *   https://saominecraft.com/us/wiki                      稀有度顏色 / 分類定義（RSC payload）
 *
 * 輸出：
 *   data/*.json  原始資料（給你自己用）
 *   js/data-*.js 給網站用（window.SAO_*），讓網站直接雙擊 index.html 也能跑
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const API = "https://api.saominecraft.com";
const SITE = "https://saominecraft.com";
const CONCURRENCY = 6;
const RETRIES = 4;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchJSON(url, attempt = 0) {
  try {
    const res = await fetch(url, {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return await res.json();
  } catch (err) {
    if (attempt < RETRIES) {
      await sleep(400 * 2 ** attempt);
      return fetchJSON(url, attempt + 1);
    }
    throw err;
  }
}

async function fetchText(url, attempt = 0) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return await res.text();
  } catch (err) {
    if (attempt < RETRIES) {
      await sleep(400 * 2 ** attempt);
      return fetchText(url, attempt + 1);
    }
    throw err;
  }
}

/** 簡單的平行佇列：一次最多跑 n 個任務 */
async function pool(tasks, n = CONCURRENCY) {
  const queue = [...tasks];
  const results = [];
  let failed = 0;
  async function worker() {
    while (queue.length) {
      const task = queue.shift();
      try {
        results.push(await task());
      } catch (err) {
        failed++;
        console.error("  ✗", err.message);
      }
    }
  }
  await Promise.all(Array.from({ length: n }, worker));
  if (failed) throw new Error(`${failed} 個請求失敗`);
  return results;
}

function log(msg) {
  process.stdout.write(`${msg}\n`);
}

/* ------------------------------------------------------------------ */
/* 1. 天賦樹 meta                                                       */
/* ------------------------------------------------------------------ */
async function scrapeMeta() {
  log("→ meta（欄位 / 職業 / 天賦樹清單）");
  const json = await fetchJSON(`${API}/api/builds/meta`);
  return json.data;
}

/* ------------------------------------------------------------------ */
/* 2. 天賦樹                                                           */
/* ------------------------------------------------------------------ */
async function scrapeTrees(meta) {
  const ids = meta.trees.map((t) => t.id);
  log(`→ trees（${ids} 棵天賦樹）`);
  const list = await pool(
    ids.map((id) => async () => {
      const json = await fetchJSON(
        `${API}/api/builds/trees/${encodeURIComponent(id)}`
      );
      log(`  ✓ ${id}（${json.data.nodes.length} 節點）`);
      return json.data;
    })
  );
  const byId = Object.fromEntries(list.map((t) => [t.id, t]));
  return ids.map((id) => byId[id]).filter(Boolean);
}

/* ------------------------------------------------------------------ */
/* 3. Wiki 物品（每頁 6 筆）                                            */
/* ------------------------------------------------------------------ */
async function scrapeWikiItems() {
  const first = await fetchJSON(`${API}/api/items?page=1`);
  const { total, totalPages } = first.data;
  log(`→ wiki items（共 ${total} 筆，${totalPages} 頁）`);

  const pages = [];
  for (let p = 1; p <= totalPages; p++) pages.push(p);

  const chunks = await pool(
    pages.map((p) => async () => {
      const json = await fetchJSON(`${API}/api/items?page=${p}`);
      return json.data.items;
    })
  );

  const items = chunks.flat();
  const seen = new Set();
  const unique = [];
  for (const it of items) {
    if (seen.has(it.id)) continue;
    seen.add(it.id);
    unique.push(it);
  }
  log(`  ✓ 取得 ${unique.length} 筆（去重後）`);
  return unique;
}

/* ------------------------------------------------------------------ */
/* 4. 各欄位裝備                                                        */
/* ------------------------------------------------------------------ */
async function scrapeEquipment(meta) {
  const slots = meta.slots.map((s) => s.id);
  log(`→ equipment（${slots.length} 個欄位）`);

  const perSlot = {};
  await pool(
    slots.map((slot) => async () => {
      const all = [];
      let offset = 0;
      let total = Infinity;
      while (offset < total) {
        const url = `${API}/api/builds/items?slot=${slot}&limit=60&offset=${offset}&q=`;
        const json = await fetchJSON(url);
        const d = json.data;
        total = d.total;
        all.push(...d.items);
        offset += 60;
        if (d.items.length === 0) break;
      }
      perSlot[slot] = all;
      log(`  ✓ ${slot}：${all.length} 件`);
    })
  );
  return perSlot;
}

/* ------------------------------------------------------------------ */
/* 5. 稀有度顏色 + 分類定義（從 Wiki 頁面的 RSC payload 擷取）            */
/* ------------------------------------------------------------------ */
function extractRSC(html) {
  const re = /self\.__next_f\.push\(\[1,\s*"((?:[^"\\]|\\.)*)"\]\)/g;
  let out = "";
  let m;
  while ((m = re.exec(html))) {
    try {
      out += JSON.parse(`"${m[1]}"`);
    } catch {
      out += m[1];
    }
  }
  return out;
}

async function scrapeWikiDefs() {
  log("→ rarity / category 定義");
  const html = await fetchText(`${SITE}/us/wiki`);
  const payload = extractRSC(html);

  const grab = (key) => {
    const i = payload.indexOf(`"${key}":[`);
    if (i < 0) return [];
    // 用括號配對取出整個陣列
    const start = payload.indexOf("[", i);
    let depth = 0;
    for (let j = start; j < payload.length; j++) {
      const ch = payload[j];
      if (ch === "[") depth++;
      else if (ch === "]") {
        depth--;
        if (depth === 0) return JSON.parse(payload.slice(start, j + 1));
      }
    }
    return [];
  };

  return { rarities: grab("rarities"), categories: grab("categories") };
}

/* ------------------------------------------------------------------ */
/* 輸出                                                                */
/* ------------------------------------------------------------------ */
async function emit(name, jsVar, data) {
  const json = JSON.stringify(data);
  await writeFile(join(ROOT, "data", `${name}.json`), json, "utf8");
  await writeFile(
    join(ROOT, "js", `data-${name}.js`),
    `window.${jsVar} = ${json};\n`,
    "utf8"
  );
  const kb = (Buffer.byteLength(json) / 1024).toFixed(1);
  log(`  → data/${name}.json（${kb} KB）`);
}

async function main() {
  await mkdir(join(ROOT, "data"), { recursive: true });
  await mkdir(join(ROOT, "js"), { recursive: true });

  const started = Date.now();
  const meta = await scrapeMeta();
  const defs = await scrapeWikiDefs();
  const trees = await scrapeTrees(meta);
  const equipment = await scrapeEquipment(meta);
  const items = await scrapeWikiItems();

  await emit("meta", "SAO_META", { ...meta, ...defs });
  await emit("trees", "SAO_TREES", trees);
  await emit("equipment", "SAO_EQUIPMENT", equipment);
  await emit("items", "SAO_ITEMS", items);

  const secs = ((Date.now() - started) / 1000).toFixed(1);
  log(`\n完成，耗時 ${secs}s`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
