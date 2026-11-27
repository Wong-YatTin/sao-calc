/* 檢查官方 API 的圖片路徑：HEAD 找出 404，Range 讀 PNG header 找出材質貼圖／動畫幀表。
   只讀取最多 24 bytes，不下載圖片內容。結果寫入 js/data-image-status.js，
   lib.js 遇到這兩類路徑會略過官方圖，改走本地 render／exiled-order／攻略本備份。 */
import fs from "node:fs";

const ROOT = new URL(".", import.meta.url);
const API = "https://api.saominecraft.com";
const ICON_SIZES = new Set(["16x16", "32x32", "64x64"]);
const items = JSON.parse(fs.readFileSync(new URL("data/items.json", ROOT), "utf8"));
const equipment = JSON.parse(fs.readFileSync(new URL("data/equipment.json", ROOT), "utf8"));
const paths = [...new Set([
  ...items.map((x) => x.image_url),
  ...Object.values(equipment).flat().map((x) => x.icon),
].filter(Boolean))].sort();

const bad = [];
const texture = [];
let cursor = 0;
async function worker() {
  while (cursor < paths.length) {
    const path = paths[cursor++];
    try {
      const res = await fetch(API + path, { method: "HEAD", signal: AbortSignal.timeout(12000) });
      if (!res.ok) bad.push(path);
    } catch {
      bad.push(path);
      continue;
    }
    try {
      const res = await fetch(API + path, {
        headers: { Range: "bytes=0-23" },
        signal: AbortSignal.timeout(12000),
      });
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 24 || buf.toString("ascii", 1, 4) !== "PNG") continue;
      const dim = `${buf.readUInt32BE(16)}x${buf.readUInt32BE(20)}`;
      if (!ICON_SIZES.has(dim)) texture.push(path);
    } catch {
      // 讀不到 header 就保持原有行為，不作改動。
    }
  }
}
await Promise.all(Array.from({ length: 16 }, worker));

const deadLines = bad.sort().map((p) => `  ${JSON.stringify(p)},`).join("\n");
const textureLines = texture.sort().map((p) => `  ${JSON.stringify(p)},`).join("\n");
const out = `/* 官方 API 不可用／非單一物品圖示的路徑（HEAD + PNG header 檢查產生，沒有下載圖片內容）。
   lib.js 遇到這些路徑會略過官方圖，改走本地 render／exiled-order／攻略本備份。
   重新產生：node build-image-status.mjs */
window.SAO_IMAGE_DEAD = new Set([
${deadLines}
]);
window.SAO_IMAGE_TEXTURE = new Set([
${textureLines}
]);
`;
fs.writeFileSync(new URL("js/data-image-status.js", ROOT), out);
console.log(`checked ${paths.length} paths, wrote ${bad.length} dead + ${texture.length} texture/sheet image paths`);
