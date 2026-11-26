/* 合併 AI 翻譯嘅 lore 對照，產生 js/data-lore-zh.js
 * 翻譯來源：17 個 AI agent 本地翻譯（temp/lore-chunks/translated-NN.json）
 * 唔經任何外部翻譯 API；執行時純靜態、離線可用。
 * 用法：node build-lore-zh.mjs（要有.translate-*.json 先執行）
 */
import fs from "node:fs";
const dir = "C:/Users/User/AppData/Local/Temp/opencode/lore-chunks/";
const merged = Object.create(null);
let count = 0;
for (let i = 1; i <= 17; i++) {
  const f = `${dir}translated-${String(i).padStart(2, "0")}.json`;
  if (!fs.existsSync(f)) throw new Error(`missing ${f}`);
  const o = JSON.parse(fs.readFileSync(f, "utf8"));
  for (const [k, v] of Object.entries(o)) {
    if (typeof k === "string" && typeof v === "string" && v.trim()) { merged[k] = v; count++; }
  }
}
const out = `/* 由 build-lore-zh.mjs 自動產生（AI 本地翻譯），唔好手改。
 * ${count} 行法文 lore → 繁體中文。執行時唔需要网络。 */
window.SAO_LORE_ZH = ${JSON.stringify(merged)};\n`;
fs.writeFileSync("js/data-lore-zh.js", out);
console.log("merged", count, "entries -> js/data-lore-zh.js", fs.statSync("js/data-lore-zh.js").size, "bytes");
