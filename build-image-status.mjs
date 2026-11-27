/* 檢查官方 API 的圖片路徑是否 404（只做 HEAD request，不下載圖片內容），
   寫出 js/data-image-status.js 給前端略過壞圖、改用本地／社群／攻略本備份。 */
import fs from "node:fs";

const ROOT = new URL(".", import.meta.url);
const API = "https://api.saominecraft.com";
const items = JSON.parse(fs.readFileSync(new URL("data/items.json", ROOT), "utf8"));
const equipment = JSON.parse(fs.readFileSync(new URL("data/equipment.json", ROOT), "utf8"));
const paths = [...new Set([
  ...items.map((x) => x.image_url),
  ...Object.values(equipment).flat().map((x) => x.icon),
].filter(Boolean))].sort();

const bad = [];
let cursor = 0;
async function worker() {
  while (cursor < paths.length) {
    const path = paths[cursor++];
    try {
      const res = await fetch(API + path, { method: "HEAD", signal: AbortSignal.timeout(12000) });
      if (!res.ok) bad.push(path);
    } catch {
      bad.push(path);
    }
  }
}
await Promise.all(Array.from({ length: 16 }, worker));

const lines = bad.sort().map((p) => `  ${JSON.stringify(p)},`).join("\n");
const out = `/* 官方 API 回傳 404 的圖片路徑（HEAD 檢查產生，沒有下載圖片內容）。
   lib.js 遇到這些路徑會略過官方圖，改走 exiled-order／攻略本／本地 render 備份。
   重新產生：node build-image-status.mjs */
window.SAO_IMAGE_DEAD = new Set([
${lines}
]);
`;
fs.writeFileSync(new URL("js/data-image-status.js", ROOT), out);
console.log(`checked ${paths.length} paths, wrote ${bad.length} dead image paths`);
