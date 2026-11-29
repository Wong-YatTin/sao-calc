/* 由 data/pack-image-decisions.json 更新 js/data-pack-image-force.js。
 * 只更新 force overlay；model/texture 仍由 build-pack-render-assets.mjs 在本機材質包環境產生。
 * 適合 GitHub Actions：唔需要材質包，只依靠已生成嘅 js/data-render-pack-extra.js。 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const DECISIONS = path.join(ROOT, "data/pack-image-decisions.json");
const EXTRA = path.join(ROOT, "js/data-render-pack-extra.js");
const OUT = path.join(ROOT, "js/data-pack-image-force.js");

const decisions = JSON.parse(fs.readFileSync(DECISIONS, "utf8"));
const diffRows = [
  ...(decisions.decisions || []).filter((d) => d.decision === "diff"),
  ...(decisions.manual || []).filter((d) => d.decision === "diff"),
];

/** 只強制換圖到已經有 render asset 嘅 stem，避免 CMS 填入未生成 model 嘅值。 */
function existingStems() {
  try {
    const s = fs.readFileSync(EXTRA, "utf8");
    const marker = "Object.assign(a.models, ";
    const i = s.indexOf(marker);
    if (i < 0) return new Set();
    const start = i + marker.length;
    const end = s.indexOf("\n  Object.assign(a.textures,", start);
    if (end < 0) return new Set();
    return new Set(Object.keys(JSON.parse(s.slice(start, end).replace(/\);\s*$/, "").trim())));
  } catch {
    return new Set();
  }
}

const okStems = existingStems();
const force = { eq: {}, wiki: {} };
let skipped = 0;
for (const d of diffRows) {
  if (!d.packStem || !okStems.has(d.packStem)) { skipped++; continue; }
  if (d.kind === "eq") force.eq[d.id] = d.packStem;
  else force.wiki[String(d.id)] = d.packStem;
}

fs.writeFileSync(OUT,
  "/* 由 build-pack-image-force.mjs 自動產生，勿手動編輯。\n" +
  " * 只含用家視覺對照後確認為「唔同」嘅 entry；其他圖片同順序一律唔改。 */\n" +
  "window.SAO_PACK_IMAGE_FORCE = " + JSON.stringify(force) + ";\n");

console.log(JSON.stringify({
  diffRows: diffRows.length,
  forcedEq: Object.keys(force.eq).length,
  forcedWiki: Object.keys(force.wiki).length,
  skippedMissingStem: skipped,
  availableStems: okStems.size,
}, null, 2));
