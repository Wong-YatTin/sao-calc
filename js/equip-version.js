/* 裝備資料版本：原始 / 2026-11-29 改後版本。
 * 原始 data-equipment.js 不會被修改；呢度只係喺載入 views 前切換資料內容。
 * 切換時直接改動同一個 window.SAO_EQUIPMENT 物件，唔 reload，保留搜尋／配裝狀態。
 */
(function () {
  "use strict";
  const KEY = "sao-equip-version";

  function readVersion() {
    try {
      const v = localStorage.getItem(KEY);
      return v === "original" ? "original" : "patched";
    } catch (e) {
      return "patched";
    }
  }

  function clone(x) {
    return JSON.parse(JSON.stringify(x));
  }

  /* live 就係 data-equipment.js 建立嘅物件；唔替換參考，只改內容。 */
  const live = window.SAO_EQUIPMENT || {};
  const original = clone(live);
  const patched = clone(original);
  const overlay = window.SAO_EQUIPMENT_PATCH || {};

  for (const list of Object.values(patched)) {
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

  function copyArray(dest, src) {
    if (!Array.isArray(src)) return;
    dest.length = 0;
    for (const x of src) dest.push(x);
  }

  function applyVersion(v) {
    const source = v === "original" ? original : patched;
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
  window.SAO_EQUIPMENT_PATCHED = patched;
  applyVersion(readVersion());

  window.setEquipVersion = function (v) {
    const next = v === "original" ? "original" : "patched";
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
