/* 裝備資料版本：原始 / 每次官方改動（現時 2026-11-29、2026-12-12）。
 * 原始 data-equipment.js 不會被修改；呢度只係喺載入 views 前切換資料內容。
 * 切換時直接改動同一個 window.SAO_EQUIPMENT 物件，唔 reload，保留搜尋／配裝狀態。
 * 每個版本嘅內容由 data-equipment-patch.js 嘅 SAO_EQUIPMENT_PATCH_STAGES 提供，
 * 係「由原始累積到該版本」嘅 overlay，所以切去舊版本唔會殘留新版本改動。
 */
(function () {
  "use strict";
  const KEY = "sao-equip-version";

  /* 舊檔（只有單一 overlay）都支援：當成唯一一個「patched」版本。 */
  const stages = (window.SAO_EQUIPMENT_PATCH_STAGES || []).slice();
  if (!stages.length && window.SAO_EQUIPMENT_PATCH) {
    stages.push({
      date: (window.SAO_EQUIPMENT_PATCH_META || {}).date || "patched",
      label: (window.SAO_EQUIPMENT_PATCH_META || {}).label || "",
      overlay: window.SAO_EQUIPMENT_PATCH,
    });
  }
  const latest = stages.length ? stages[stages.length - 1] : null;

  function isKnown(v) {
    if (!v) return false;
    if (v === "original" || v === "patched") return true;
    return stages.some((s) => s.date === v);
  }

  function readVersion() {
    try {
      const v = localStorage.getItem(KEY);
      return isKnown(v) ? v : "patched";
    } catch (e) {
      return "patched";
    }
  }

  function stageOverlay(v) {
    if (v === "patched") return (latest && latest.overlay) || {};
    const s = stages.find((x) => x.date === v);
    return (s && s.overlay) || {};
  }

  function clone(x) {
    return JSON.parse(JSON.stringify(x));
  }

  /* live 就係 data-equipment.js 建立嘅物件；唔替換參考，只改內容。 */
  const live = window.SAO_EQUIPMENT || {};
  const original = clone(live);
  const cache = new Map();

  function build(overlay) {
    const copy = clone(original);
    for (const list of Object.values(copy)) {
      for (const item of list) {
        const p = overlay[item.key];
        if (!p) continue;
        if (Array.isArray(p.lore)) item.lore = p.lore.slice();
        if (Array.isArray(p.tipLore)) {
          if (!item.tip) item.tip = { name: item.name, lore: [], style: "" };
          item.tip.lore = p.tipLore.slice();
        }
      }
    }
    return copy;
  }

  /* 只建立用得到嘅版本；切換過嘅版本會 cache 住。 */
  function sourceFor(v) {
    if (v === "original") return original;
    if (cache.has(v)) return cache.get(v);
    const copy = build(stageOverlay(v));
    cache.set(v, copy);
    return copy;
  }

  function copyArray(dest, src) {
    if (!Array.isArray(src)) return;
    dest.length = 0;
    for (const x of src) dest.push(x);
  }

  function applyVersion(v) {
    const source = sourceFor(v);
    for (const slot of Object.keys(live)) {
      const dest = live[slot];
      const src = source[slot] || [];
      if (!Array.isArray(dest)) continue;
      dest.forEach((item, i) => {
        const s = src[i];
        if (!s) return;
        copyArray(item.lore, s.lore);
        if (item.tip && s.tip) {
          copyArray(item.tip.lore, s.tip.lore);
          item.tip.name = s.tip.name;
          item.tip.style = s.tip.style;
        }
      });
    }
    window.SAO_EQUIPMENT_VERSION = v;
  }

  window.SAO_EQUIPMENT = live;
  window.SAO_EQUIPMENT_ORIGINAL = original;
  window.SAO_EQUIPMENT_PATCHED = sourceFor("patched");
  /* 版本清單：[{ value, date, label }]，value = 下拉選單用嘅值 */
  window.SAO_EQUIPMENT_VERSIONS = [{ value: "original", date: "", label: "" }]
    .concat(stages.map((s, i) => ({
      value: i === stages.length - 1 ? "patched" : s.date,
      date: s.date,
      label: s.label,
    })));
  applyVersion(readVersion());

  window.setEquipVersion = function (v) {
    const next = isKnown(v) ? v : "patched";
    if (next === window.SAO_EQUIPMENT_VERSION) return;
    try { localStorage.setItem(KEY, next); } catch (e) { /* file:// 或私穩模式忽略 */ }
    applyVersion(next);

    if (typeof window.__resetEquipmentViewCache === "function") window.__resetEquipmentViewCache();
    if (typeof window.__resetPlannerViewCache === "function") window.__resetPlannerViewCache();

    const y = window.scrollY || window.pageYOffset || 0;
    if (typeof window.__rerender === "function") window.__rerender();
    window.scrollTo(0, y);
  };
})();
