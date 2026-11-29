/* 由 data/custom-items.json 產生 js/data-custom-items.js */
import { readFileSync, writeFileSync } from "node:fs";

const items = JSON.parse(readFileSync("data/custom-items.json", "utf8"));
writeFileSync(
  "js/data-custom-items.js",
  "/* 自動產生，請勿直接編輯；重新產生： node build-custom-items.mjs */\n" +
    `window.SAO_CUSTOM_ITEMS = ${JSON.stringify(items)};\n` +
    "window.SAO_ITEMS = window.SAO_ITEMS || [];\n" +
    "for (const it of window.SAO_CUSTOM_ITEMS) if (!window.SAO_ITEMS.some(x => x.id === it.id)) window.SAO_ITEMS.push(it);\n"
);
