/* 將 index.html 所有 ?v=N 一起提升到 max(N)+1，俾 CMS 改完資料後 browser cache 失效。 */
import fs from "node:fs";

const file = "index.html";
const html = fs.readFileSync(file, "utf8");
const versions = [...html.matchAll(/\?v=(\d+)/g)].map((m) => Number(m[1]));
if (!versions.length) {
  console.log("No ?v= references found");
  process.exit(0);
}
const next = Math.max(...versions) + 1;
const out = html.replace(/\?v=\d+/g, `?v=${next}`);
if (out !== html) fs.writeFileSync(file, out);
console.log(JSON.stringify({ before: [...new Set(versions)].sort((a, b) => a - b), after: next }));
