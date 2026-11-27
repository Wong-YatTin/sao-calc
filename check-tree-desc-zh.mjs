import fs from "node:fs";

globalThis.window = {};
eval(fs.readFileSync("js/data-tree-desc-zh.js", "utf8"));
const dict = window.SAO_TREE_DESC_ZH || {};
const trees = JSON.parse(fs.readFileSync("data/trees.json", "utf8"));
const lines = new Set();
for (const tree of trees) {
  for (const n of tree.nodes || []) {
    const arr = n.description && n.description.en;
    if (!Array.isArray(arr)) continue;
    for (const line of arr) lines.add(line);
  }
}
const missing = [...lines].filter((line) => !Object.hasOwn(dict, line));
console.log(`天賦／技能描述：${lines.size} 行不同 / 對照表 ${Object.keys(dict).length} 條 / 漏譯 ${missing.length}`);
for (const line of missing.slice(0, 10)) console.log("漏譯：", JSON.stringify(line));
if (missing.length) process.exit(1);
console.log("PASS：0 行漏譯");
