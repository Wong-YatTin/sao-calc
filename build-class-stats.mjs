import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

/* 由 data/class-stats/*.tsv 重新生成 class-stats-live.json + data-names.js。
   TSV 先係源頭：行 = 等級 1–200，欄 = 19 個屬性，純數字（百分比唔寫 %）。 */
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
  const file = path.join(SRC_DIR, `${cls}.tsv`);
  const text = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "");
  const lines = text.split(/\r?\n/);
  const header = (lines.shift() || "").split("\t").map((x) => x.trim());
  if (header[0].toLowerCase() !== "level" || header.slice(1).join("\t") !== STATS.join("\t")) {
    throw new Error(`${cls}.tsv: header must be level + ${STATS.join(", ")}`);
  }
  const levels = {};
  let row = 1;
  for (const line of lines) {
    row++;
    if (!line.trim()) continue;
    const cols = line.split("\t").map((x) => x.trim());
    if (cols.length !== STATS.length + 1) {
      throw new Error(`${cls}.tsv row ${row}: expected ${STATS.length + 1} columns, got ${cols.length}`);
    }
    const lv = Number(cols[0]);
    if (!Number.isInteger(lv) || lv < 1 || lv > MAX_LEVEL) {
      throw new Error(`${cls}.tsv row ${row}: level must be 1..${MAX_LEVEL}`);
    }
    levels[String(lv)] = STATS.map((stat, i) => {
      const raw = cols[i + 1];
      const value = raw === "" || raw === "-" ? 0 : Number(raw);
      if (!Number.isFinite(value)) {
        throw new Error(`${cls}.tsv row ${row} (${stat}): invalid number "${raw}"`);
      }
      return [stat, value];
    });
  }
  for (let lv = 1; lv <= MAX_LEVEL; lv++) {
    if (!levels[String(lv)]) throw new Error(`${cls}.tsv: missing Lv${lv}`);
  }
  classes[cls] = levels;
}

/* 保留原有 metadata，只換 classes；輸出維持每級一行，方便 diff。 */
const meta = Object.fromEntries(Object.entries(current).filter(([k]) => k !== "classes"));
const out = ["{"];
for (const [k, v] of Object.entries(meta)) out.push(`  ${JSON.stringify(k)}: ${JSON.stringify(v)},`);
out.push('  "classes": {');
CLASSES.forEach((cls, ci) => {
  out.push(`    ${JSON.stringify(cls)}: {`);
  for (let lv = 1; lv <= MAX_LEVEL; lv++) {
    const comma = lv === MAX_LEVEL ? "" : ",";
    out.push(`      ${JSON.stringify(String(lv))}: ${JSON.stringify(classes[cls][String(lv)])}${comma}`);
  }
  out.push(`    }${ci === CLASSES.length - 1 ? "" : ","}`);
});
out.push("  }");
out.push("}");
fs.writeFileSync(JSON_PATH, out.join("\n") + "\n", "utf8");

console.log(`wrote ${CLASSES.length} classes × ${MAX_LEVEL} levels to data/class-stats-live.json`);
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
