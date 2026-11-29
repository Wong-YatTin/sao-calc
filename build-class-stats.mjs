import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

/* 由 data/class-stats/*.csv 重新生成 class-stats-live.json + data-names.js。
   CSV 先係源頭，但只記玩家實測／確認值：行 = 等級 1–200，欄 = 19 個屬性。
   空白／- = 未確認（唔係 0），嗰級唔會寫入 classStatsLive，交返 ref/classes.js 做未驗證參考值。 */
const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "data/class-stats");
const JSON_PATH = path.join(ROOT, "data/class-stats-live.json");
const INDEX_PATH = path.join(ROOT, "index.html");

const STATS = [
  "生命", "傷害", "防禦", "投擲物傷害", "魔力", "攻擊速度",
  "爆擊率", "爆擊傷害", "技能爆擊率", "技能爆擊傷害", "耐力",
  "技能冷卻縮減", "移動速度", "額外治療", "技能傷害", "閃避",
  "傷害減免", "魔法傷害", "韌性",
];
const CLASSES = ["archer", "assassin", "guerrier", "mage", "martial_artist", "shaman"];
const MAX_LEVEL = 200;

const current = JSON.parse(fs.readFileSync(JSON_PATH, "utf8"));
const classes = {};

for (const cls of CLASSES) {
  const file = path.join(SRC_DIR, `${cls}.csv`);
  const text = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "");
  const lines = text.split(/\r?\n/);
  const header = (lines.shift() || "").split(",").map((x) => x.trim());
  if (header[0].toLowerCase() !== "level" || header.slice(1).join(",") !== STATS.join(",")) {
    throw new Error(`${cls}.csv: header must be level + ${STATS.join(", ")}`);
  }
  const levels = {};
  let row = 1;
  for (const line of lines) {
    row++;
    if (!line.trim()) continue;
    const cols = line.split(",").map((x) => x.trim());
    if (cols.length !== STATS.length + 1) {
      throw new Error(`${cls}.csv row ${row}: expected ${STATS.length + 1} columns, got ${cols.length}`);
    }
    const lv = Number(cols[0]);
    if (!Number.isInteger(lv) || lv < 1 || lv > MAX_LEVEL) {
      throw new Error(`${cls}.csv row ${row}: level must be 1..${MAX_LEVEL}`);
    }
    const confirmed = [];
    for (let i = 0; i < STATS.length; i++) {
      const raw = cols[i + 1];
      if (raw === "" || raw === "-") continue;
      const value = Number(raw);
      if (!Number.isFinite(value)) {
        throw new Error(`${cls}.csv row ${row} (${STATS[i]}): invalid number "${raw}"`);
      }
      confirmed.push([STATS[i], value]);
    }
    if (confirmed.length) levels[String(lv)] = confirmed;
  }
  for (let lv = 1; lv <= MAX_LEVEL; lv++) {
    if (!lines.some((line) => line.trim() && Number(line.split(",")[0].trim()) === lv)) {
      throw new Error(`${cls}.csv: missing Lv${lv}`);
    }
  }
  classes[cls] = levels;
}

/* 保留原有 metadata，更新描述；只輸出有確認值嘅等級，未確認等級交返 ref/classes.js。 */
const meta = Object.fromEntries(Object.entries(current).filter(([k]) => k !== "classes"));
meta.source = "User-confirmed in-game snapshots only; levels absent here fall back to ref/classes.js (unverified Argo reference)";
meta.note = "CSV keeps Lv1-200 rows as a skeleton. Blank or - means unconfirmed, not 0; only confirmed levels are exported. activeMaxLevel is the current cap (20). Run `node build-class-stats.mjs` after editing.";
const out = ["{"];
for (const [k, v] of Object.entries(meta)) out.push(`  ${JSON.stringify(k)}: ${JSON.stringify(v)},`);
out.push('  "classes": {');
CLASSES.forEach((cls, ci) => {
  out.push(`    ${JSON.stringify(cls)}: {`);
  const levels = Object.keys(classes[cls]).sort((a, b) => Number(a) - Number(b));
  levels.forEach((lv, li) => {
    out.push(`      ${JSON.stringify(lv)}: ${JSON.stringify(classes[cls][lv])}${li === levels.length - 1 ? "" : ","}`);
  });
  out.push(`    }${ci === CLASSES.length - 1 ? "" : ","}`);
});
out.push("  }");
out.push("}");
fs.writeFileSync(JSON_PATH, out.join("\n") + "\n", "utf8");

const confirmedCount = CLASSES.reduce((n, cls) => n + Object.keys(classes[cls]).length, 0);
console.log(`wrote ${confirmedCount} confirmed level snapshots to data/class-stats-live.json`);
execFileSync(process.execPath, ["build-names.mjs"], { cwd: ROOT, stdio: "inherit" });

if (!process.argv.includes("--no-bump")) {
  const html = fs.readFileSync(INDEX_PATH, "utf8");
  const match = html.match(/\?v=(\d+)/);
  if (match) {
    const next = Number(match[1]) + 1;
    fs.writeFileSync(INDEX_PATH, html.replace(/\?v=\d+/g, `?v=${next}`), "utf8");
    console.log(`bumped index.html to ?v=${next}`);
  }
}
