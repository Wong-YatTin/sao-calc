/* ============================================================
   core — 路由、語言 / 主題切換、初始化
   ============================================================ */
(function () {
  "use strict";
  const L = window.Lib;
  const V = window.Views;
  const app = document.getElementById("app");
  const ROUTES = ["equipment", "wiki", "trees", "planner", "stats", "builds"];

  function currentRoute() {
    const h = (location.hash || "").replace(/^#\/?/, "").split("?")[0];
    return ROUTES.includes(h) ? h : "equipment";
  }

  function applyStaticI18n() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = L.t(el.getAttribute("data-i18n"));
    });
    const langBtn = document.getElementById("lang-label");
    if (langBtn) langBtn.textContent = L.isZh() ? "EN" : "中";
    const verSel = document.getElementById("equip-version");
    if (verSel) {
      const v = window.SAO_EQUIPMENT_VERSION || "patched";
      verSel.value = v;
      verSel.classList.toggle("patched", v !== "original");
      verSel.title = L.t("version.title");
      const optP = document.getElementById("equip-version-patched");
      const optV = document.getElementById("equip-version-prev");
      const optO = document.getElementById("equip-version-original");
      if (optP) optP.textContent = L.t("version.patched");
      if (optV) optV.textContent = L.t("version.prev");
      if (optO) optO.textContent = L.t("version.original");
    }
    const stamp = document.getElementById("data-stamp");
    if (stamp) {
      const items = (window.SAO_ITEMS || []).length;
      const eq = Object.values(window.SAO_EQUIPMENT || {}).reduce((n, a) => n + a.length, 0);
      const trees = (window.SAO_TREES || []).length;
      const skills = (window.SAO_TREES || []).reduce((n, t) =>
        n + t.nodes.filter((x) => x.type === "SKILL_UNLOCK").length, 0);
      const nodes = (window.SAO_TREES || []).reduce((n, t) => n + t.nodes.length, 0) - skills;
      stamp.textContent =
        `${items} wiki items · ${eq} equipment entries · ${trees} talent trees / ${nodes} stat nodes + ${skills} skills · ` +
        `snapshot ${new Date().toISOString().slice(0, 10)}`;
    }
  }

  function render() {
    const r = currentRoute();

    document.querySelectorAll("#tabs a").forEach((a) => {
      a.classList.toggle("on", a.dataset.route === r);
    });
    applyStaticI18n();

    let html = "";
    if (r === "equipment") html = V.equipment();
    else if (r === "wiki") html = V.wiki();
    else if (r === "trees") html = V.trees();
    else if (r === "planner") html = V.planner();
    else if (r === "stats") html = V.stats();
    else if (r === "builds") html = V.builds();

    app.innerHTML = html;

    if (r === "equipment") V.bindEquipment(app, render);
    else if (r === "wiki") V.bindWiki(app, render);
    else if (r === "trees") V.bindTrees(app, render);
    else if (r === "planner") V.bindPlanner(app, render);
    else if (r === "stats") V.bindStats(app, render);
    else if (r === "builds") V.bindBuilds(app, render);

    if (window.Suggest) window.Suggest.bindAll(app);
  }

  window.__rerender = render;

  /* ---------- 語言 ---------- */
  document.getElementById("lang-toggle").addEventListener("click", () => {
    L.setLang(L.isZh() ? "en" : "zh-Hant");
    render();
  });

  /* ---------- 裝備資料版本 ---------- */
  const verSelect = document.getElementById("equip-version");
  if (verSelect) verSelect.addEventListener("change", (e) => {
    if (typeof window.setEquipVersion === "function") window.setEquipVersion(e.target.value);
  });

  /* ---------- 主題 ---------- */
  const themeBtn = document.getElementById("theme-toggle");
  function applyTheme(next) {
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("sao-theme", next);
    if (window.AutoTheme) window.AutoTheme.apply();
  }
  themeBtn.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  });
  const autoThemeBtn = document.getElementById("auto-theme-toggle");
  if (autoThemeBtn) autoThemeBtn.addEventListener("click", () => {
    if (window.AutoTheme) window.AutoTheme.toggle();
  });

  /* ---------- Modal ---------- */
  document.getElementById("modal-close").addEventListener("click", L.closeModal);
  document.getElementById("modal").addEventListener("click", (e) => {
    if (e.target.id === "modal") L.closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") L.closeModal();
  });

  /* ---------- SVG 相容：SVGElement 沒有 HTMLElement.click() ---------- */
  if (typeof SVGElement !== "undefined" && !SVGElement.prototype.click) {
    SVGElement.prototype.click = function () {
      this.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window }));
    };
  }

  /* ---------- 起動 ---------- */
  const savedTheme = localStorage.getItem("sao-theme");
  applyTheme(savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));

  window.addEventListener("hashchange", render);
  render();
})();
