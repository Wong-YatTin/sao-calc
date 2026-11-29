/* 由 2026-11-29 patch note 產生裝備改後版本 overlay。
 * 原始 data/equipment.json / js/data-equipment.js 不會被修改。
 * 產生：js/data-equipment-patch.js
 */
import { readFileSync, writeFileSync } from "node:fs";

const EQUIP = JSON.parse(readFileSync("data/equipment.json", "utf8"));
const PATCH = JSON.parse(readFileSync("data/equipment-patch-2026-11-29.json", "utf8"));

function stripColors(s) {
  return String(s || "")
    .replace(/§x(?:§.){6}/g, "")
    .replace(/§./g, "");
}

function stripIcon(s) {
  return String(s || "").replace(/^[^A-Za-z0-9\[]+/, "").trim();
}

function normLabel(s) {
  return stripIcon(stripColors(s))
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "'")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function statOfLine(line) {
  const clean = stripColors(line);
  const i = clean.search(/[:：]/);
  if (i < 0) return null;
  return normLabel(clean.slice(0, i));
}

function hasColon(line) {
  return /[:：]/.test(stripColors(line));
}

function fmtNum(n) {
  const r = Math.round(n * 1000) / 1000;
  return Object.is(r, -0) ? "0" : String(r);
}

function formatValue(statRaw, valueRaw) {
  let v = String(valueRaw == null ? "" : valueRaw).trim();
  if (!v || v === "retirée" || v === "nouveau") return v;
  const stat = normLabel(statRaw);

  if (stat === "vitesse de placement") {
    const n = Number(v.replace(/[%\s]/g, ""));
    if (Number.isFinite(n)) {
      const pct = n * 1000;
      const sign = pct > 0 ? "+" : "";
      return `${sign}${fmtNum(pct)}%`;
    }
  }

  v = v.replace(/\s*\/\s*/g, "/").replace(/\s+/g, " ");
  const neg = /^-/.test(v);
  const pos = /^\+/.test(v);
  if (!neg && !pos) {
    const n = Number(v.replace(/[%\s]/g, ""));
    if (Number.isFinite(n) && n > 0) v = `+${v}`;
  }
  return v;
}

function replaceLineValue(line, value) {
  const s = String(line || "");
  const i = Math.max(s.lastIndexOf(":"), s.lastIndexOf("："));
  if (i < 0) return `${s} : ${value}`;
  const head = s.slice(0, i + 1);
  const tail = s.slice(i + 1);
  const color = (tail.match(/^((?:§.)*)/) || ["", ""])[1];
  return head + color + value;
}

const itemsByKey = new Map();
const loreTemplates = new Map();
const tipTemplates = new Map();

for (const list of Object.values(EQUIP)) {
  for (const item of list) {
    if (!itemsByKey.has(item.key)) itemsByKey.set(item.key, item);
    for (const line of item.lore || []) {
      if (!hasColon(line)) continue;
      const st = statOfLine(line);
      if (st && !loreTemplates.has(st)) loreTemplates.set(st, line);
    }
    for (const line of (item.tip && item.tip.lore) || []) {
      if (!hasColon(line)) continue;
      const st = statOfLine(line);
      if (st && !tipTemplates.has(st)) tipTemplates.set(st, line);
    }
  }
}

function ensureLine(lines, stat, value, templates) {
  const key = normLabel(stat);
  const tmpl = templates.get(key) || `${stat} : ${value}`;
  const at = lines.reduce((last, line, i) => (hasColon(line) ? i : last), -1);
  lines.splice(at + 1, 0, replaceLineValue(tmpl, value));
}

function applyLines(lines, changes, templates) {
  const out = Array.isArray(lines) ? lines.slice() : [];
  for (const ch of changes) {
    const target = normLabel(ch.stat);
    const value = ch.removed || ch.new === "retirée" ? "" : formatValue(ch.stat, ch.new);
    const idx = out.map(statOfLine).map((x) => (x == null ? "" : x));

    if (ch.removed || ch.new === "retirée") {
      for (let i = out.length - 1; i >= 0; i--) if (idx[i] === target) out.splice(i, 1);
      continue;
    }

    const found = idx.map((x, i) => (x === target ? i : -1)).filter((i) => i >= 0);
    if (found.length) {
      for (const i of found) out[i] = replaceLineValue(out[i], value);
    } else {
      ensureLine(out, ch.stat, value, templates);
    }
  }
  return out;
}

const overlay = Object.create(null);
const touched = new Set();
const added = [];

for (const row of PATCH.rows) {
  for (const key of row.keys) {
    const item = itemsByKey.get(key);
    if (!item) {
      console.error("missing item key", key);
      continue;
    }
    const oldLore = item.lore || [];
    const oldTipLore = (item.tip && item.tip.lore) || [];
    const newLore = applyLines(oldLore, row.changes, loreTemplates);
    const newTipLore = applyLines(oldTipLore, row.changes, tipTemplates);
    for (const ch of row.changes) {
      if (ch.removed || ch.new === "retirée" || ch.old === "nouveau") {
        const target = normLabel(ch.stat);
        if (!oldLore.some((l) => statOfLine(l) === target)) added.push({ key, stat: ch.stat, value: ch.new });
      }
    }
    if (JSON.stringify(oldLore) !== JSON.stringify(newLore) || JSON.stringify(oldTipLore) !== JSON.stringify(newTipLore)) {
      overlay[key] = { lore: newLore, tipLore: newTipLore };
      touched.add(key);
    }
  }
}

const out = `/* 自動產生，請勿直接編輯；重新產生： node build-equipment-patch.mjs */
window.SAO_EQUIPMENT_PATCH_META = ${JSON.stringify(PATCH.meta, null, 2)};
window.SAO_EQUIPMENT_PATCH = ${JSON.stringify(overlay, null, 2)};
`;
writeFileSync("js/data-equipment-patch.js", out, "utf8");
console.log(
  JSON.stringify(
    {
      rows: PATCH.rows.length,
      keysInPlan: new Set(PATCH.rows.flatMap((r) => r.keys)).size,
      overlayKeys: touched.size,
      addedLines: added.length,
      templateStats: loreTemplates.size,
      tipTemplateStats: tipTemplates.size,
      sampleAdded: added.slice(0, 10),
    },
    null,
    2
  )
);
