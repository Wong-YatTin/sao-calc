/* ============================================================
   views-b — 天賦樹 / 配裝試算 / 屬性總覽
   ============================================================ */
(function () {
  "use strict";
  const L = window.Lib;
  const V = (window.Views = window.Views || {});
  const H = V._helpers;

  /* ---------------- 索引 ---------------- */
  const TREE_BY_ID = Object.fromEntries(window.SAO_TREES.map((t) => [t.id, t]));
  const CLASS_TREES = {};
  for (const c of Object.keys(window.I18N.CLASS)) CLASS_TREES[c] = { main: null, evo: null };
  for (const t of window.SAO_TREES) {
    const c = t.mmocoreClass;
    if (!CLASS_TREES[c]) CLASS_TREES[c] = { main: null, evo: null };
    if (t.type === "classe") CLASS_TREES[c].main = t.id;
    else CLASS_TREES[c].evo = t.id;
  }

  /* ---------------- 點數投入狀態（天賦樹與配裝共用） ---------------- */
  const alloc = Object.create(null);
  window.Allocation = alloc;
  function getSet(id) {
    const set = alloc[id] || (alloc[id] = new Set());
    const tree = TREE_BY_ID[id];
    if (tree) {
      /* 技能使用獨立點數，不再出現喺天賦樹投入狀態 */
      for (const n of tree.nodes) if (n.type === "SKILL_UNLOCK") set.delete(n.id);
    }
    return set;
  }

  /* 等級與點數：每 1 級 1 點，天賦樹與配裝共用 */
  const pst = { cls: "archer", level: 1, slots: {}, runes: {}, q: "" };

  /* 技能等級：非卷軸技能預設已有 Lv1；卷軸技能要「用卷軸」先攞到 Lv1。
   * 資料只係截圖參考，唔知邊啲可升級，所以一律容許 1–18（有 max 就跟 max）。 */
  const skillLevels = Object.create(null);
  window.SkillAllocation = skillLevels;
  const ALL_SKILL_IDS = new Set();
  const TREE_BY_ID_SKILL = Object.create(null);
  for (const t of window.SAO_TREES) {
    for (const n of t.nodes) if (n.type === "SKILL_UNLOCK") {
      ALL_SKILL_IDS.add(n.id);
      TREE_BY_ID_SKILL[n.id] = n;
    }
  }
  function skillInfo(id) { return L.skillInfo(id) || {}; }
  function isScrollSkill(id) {
    const info = skillInfo(id);
    if (info.scroll != null) return !!info.scroll;
    const n = TREE_BY_ID_SKILL[id];
    if (!n) return false;
    return /scroll|parchemin|pergamino|捲軸|卷軸/i.test(JSON.stringify(n.description || ""));
  }
  function skillMax(id) {
    const m = Number(skillInfo(id).max);
    return Number.isFinite(m) && m >= 1 ? Math.min(18, Math.floor(m)) : 18;
  }
  function skillLevel(id) {
    if (!ALL_SKILL_IDS.has(id)) return 0;
    if (isScrollSkill(id)) return skillLevels[id] || 0;
    return skillLevels[id] || 1;
  }
  function useScrollSkill(id) {
    if (!ALL_SKILL_IDS.has(id) || !isScrollSkill(id)) return false;
    skillLevels[id] = Math.min(1, skillMax(id));
    return true;
  }
  function setSkillLevel(id, v) {
    if (!ALL_SKILL_IDS.has(id) || skillLevel(id) < 1) return false;
    const max = skillMax(id);
    skillLevels[id] = Math.max(1, Math.min(max, Math.floor(Number(v) || 1)));
    return true;
  }
  function resetSkill(id) {
    if (isScrollSkill(id)) delete skillLevels[id];
    else skillLevels[id] = 1;
  }

  /* 技能狀態按職業分開統計：卷軸技能未用卷軸就唔計「已有」 */
  function skillStats() {
    const byClass = Object.create(null);
    let owned = 0;
    let total = 0;
    for (const c of Object.keys(window.I18N.CLASS)) {
      const ids = new Set();
      for (const kind of ["main", "evo"]) {
        const treeId = CLASS_TREES[c] && CLASS_TREES[c][kind];
        const tree = treeId && TREE_BY_ID[treeId];
        if (!tree) continue;
        for (const n of tree.nodes) if (n.type === "SKILL_UNLOCK") ids.add(n.id);
      }
      let classOwned = 0;
      for (const id of ids) if (skillLevel(id) >= 1) classOwned++;
      byClass[c] = { total: ids.size, owned: classOwned };
      owned += classOwned;
      total += ids.size;
    }
    return { byClass, owned, total };
  }

  const geomCache = Object.create(null);
  function geom(tree) {
    if (geomCache[tree.id]) return geomCache[tree.id];
    const byId = new Map(tree.nodes.map((n) => [n.id, n]));
    const parents = new Map();
    for (const l of tree.links) {
      if (!parents.has(l.child)) parents.set(l.child, []);
      const arr = parents.get(l.child);
      if (!arr.includes(l.parent)) arr.push(l.parent);
    }
    const stat = tree.nodes.filter((n) => n.type !== "SKILL_UNLOCK");
    const bounds = (list) => {
      if (!list.length) return { minx: -100, miny: -100, maxx: 100, maxy: 100 };
      let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
      for (const n of list) {
        a = Math.min(a, n.x); c = Math.max(c, n.x);
        b = Math.min(b, -n.y); d = Math.max(d, -n.y);
      }
      return { minx: a, miny: b, maxx: c, maxy: d };
    };
    const g = { byId, parents, boundsAll: bounds(tree.nodes), boundsStat: bounds(stat), statIds: new Set(stat.map((n) => n.id)) };
    geomCache[tree.id] = g;
    return g;
  }

  function isAvailable(tree, node, set) {
    if (node.type === "UNLOCK") return true;
    const ps = geom(tree).parents.get(node.id) || [];
    if (!ps.length) return true;
    const mode = node.parentMode || "any";
    const got = ps.filter((p) => set.has(p)).length;
    return mode === "all" ? got === ps.length : got > 0;
  }

  function cascadePrune(tree, set) {
    let changed = true;
    while (changed) {
      changed = false;
      for (const id of [...set]) {
        const n = geom(tree).byId.get(id);
        if (!n || n.type === "UNLOCK") continue;
        if (!isAvailable(tree, n, set)) { set.delete(id); changed = true; }
      }
    }
  }

  function pointsOf(tree, set) {
    let p = 0;
    for (const id of set) {
      const n = geom(tree).byId.get(id);
      if (n) p += n.requiredSkillPoints || 0;
    }
    return p;
  }

  /* 全部天賦樹已投入的點數（點數由等級提供、跨樹共用） */
  function totalSpent() {
    let p = 0;
    for (const [id, set] of Object.entries(alloc)) {
      const tree = TREE_BY_ID[id];
      if (tree && set.size) p += pointsOf(tree, set);
    }
    return p;
  }

  function pointsLeft() { return Math.max(0, pst.level - totalSpent()); }

  function setLevel(v) {
    pst.level = Math.max(1, Math.min(200, Math.floor(Number(v) || 1)));
    /* 降低等級時，依投入順序移除多出的節點並連帶清理前置 */
    let guard = 0;
    while (totalSpent() > pst.level && guard++ < 5000) {
      for (const [id, set] of Object.entries(alloc)) {
        const tree = TREE_BY_ID[id];
        if (!tree || !set.size) continue;
        const ids = [...set];
        set.delete(ids[ids.length - 1]);
        cascadePrune(tree, set);
        break;
      }
    }
  }

  /* ============================================================
     天賦樹
     ============================================================ */
  const VB_W = 1000, VB_H = 700;
  const tst = { cls: "archer", tab: "main", mode: "tree", q: "", treeId: null };
  const view = { k: 0.45, tx: 500, ty: 350 };

  function currentTreeId() {
    const pair = CLASS_TREES[tst.cls] || {};
    return tst.tab === "evo" ? pair.evo || pair.main : pair.main || pair.evo;
  }

  function centerOn(wx, wy, k) {
    view.k = k || view.k;
    view.tx = VB_W / 2 - wx * view.k;
    view.ty = VB_H / 2 - wy * view.k;
  }

  function fitTo(bounds) {
    const pad = 56;
    const w = Math.max(1, bounds.maxx - bounds.minx);
    const h = Math.max(1, bounds.maxy - bounds.miny);
    const k = Math.min((VB_W - pad * 2) / w, (VB_H - pad * 2) / h);
    view.k = Math.max(0.06, Math.min(k, 4));
    view.tx = (VB_W - w * view.k) / 2 - bounds.minx * view.k;
    view.ty = (VB_H - h * view.k) / 2 - bounds.miny * view.k;
  }

  V.trees = function () {
    if (tst.mode === "skills") return renderSkillsTab();
    const treeId = currentTreeId();
    tst.treeId = treeId;
    const tree = TREE_BY_ID[treeId];
    if (!tree) return `<div class="empty">${L.t("noResult")}</div>`;
    const g = geom(tree);
    const set = getSet(treeId);

    const classes = Object.keys(window.I18N.CLASS).map((c) =>
      `<button class="chip${tst.cls === c ? " on" : ""}" data-cls="${c}">${L.esc(L.className(c))}</button>`).join("");

    const pair = CLASS_TREES[tst.cls] || {};
    const tabs = [];
    if (pair.main) tabs.push(`<button class="chip${tst.tab !== "evo" ? " on" : ""}" data-tab="main">${L.esc(L.t("tree.main"))}</button>`);
    if (pair.evo) tabs.push(`<button class="chip${tst.tab === "evo" ? " on" : ""}" data-tab="evo">${L.esc(L.t("tree.evo"))}</button>`);

    const modeTabs = `
      <button class="chip${tst.mode === "tree" ? " on" : ""}" data-mode="tree" type="button">${L.esc(L.t("tree.subTree"))}</button>
      <button class="chip${tst.mode === "skills" ? " on" : ""}" data-mode="skills" type="button">${L.esc(L.t("tree.subSkills"))}</button>`;

    const skillCount = Object.values(pair).filter(Boolean).reduce((n, id) => {
      const t = TREE_BY_ID[id];
      return n + (t ? t.nodes.filter((x) => x.type === "SKILL_UNLOCK").length : 0);
    }, 0);
    const classSkillStats = skillStats().byClass[tst.cls] || { owned: 0, total: 0 };

    /* --- SVG --- */
    const links = tree.links.map((l) => {
      if (!g.statIds.has(l.parent) || !g.statIds.has(l.child)) return "";
      const a = g.byId.get(l.parent), b = g.byId.get(l.child);
      if (!a || !b) return "";
      const on = set.has(l.parent) && set.has(l.child);
      return `<path class="tlink${on ? " on" : ""}" d="M${a.x} ${-a.y}L${b.x} ${-b.y}"/>`;
    }).join("");

    const nodes = tree.nodes.filter((n) => g.statIds.has(n.id)).map((n) => {
      const on = set.has(n.id);
      const avail = on || isAvailable(tree, n, set);
      const cls = ["tnode", on ? "on" : "", n.type === "UNLOCK" ? "root" : "", n.type === "SKILL_UNLOCK" ? "skill" : "", avail ? "" : "dim"].join(" ");
      const R = n.type === "UNLOCK" ? 24 : n.type === "SKILL_UNLOCK" ? 18 : 13;
      const showLabel = n.type === "SKILL_UNLOCK" || n.type === "UNLOCK" || on;
      const label = showLabel
        ? `<text y="${R + 15}" text-anchor="middle" font-size="13">${L.esc(L.nodeName(n))}</text>` : "";
      return `<g class="${cls}" data-node="${L.esc(n.id)}" data-x="${n.x}" data-y="${-n.y}" data-r="${R}">
        <circle class="ring" r="${R}"></circle>${label}</g>`;
    }).join("");

    const spent = pointsOf(tree, set);
    const spentAll = totalSpent();
    const left = pointsLeft();
    const pct = pst.level ? Math.min(100, (spentAll / pst.level) * 100) : 0;
    const totals = L.treeStatMap(tree, set);

    let totalRows = "";
    if (totals.size) {
      totalRows = [...totals.values()].sort((a, b) => b.value - a.value).map((e) => {
        const cls = e.value > 0 ? "pos" : e.value < 0 ? "neg" : "";
        return `<tr><td>${L.esc(L.statName(e.info))}${e.count > 1 ? ` <span class="muted">×${e.count}</span>` : ""}</td>
          <td class="v ${cls}">${L.fmtSigned(e.value)}</td></tr>`;
      }).join("");
    }

    /* --- 節點清單 --- */
    const q = L.norm(tst.q);
    const listNodes = tree.nodes.filter((n) => {
      if (!g.statIds.has(n.id)) return false;
      if (n.type === "UNLOCK") return true;
      if ((n.stats || []).length) {
        if (!q) return true;
        return L.norm(L.nodeName(n)).includes(q) || L.norm(n.name && n.name.en).includes(q) || L.norm(n.id).includes(q);
      }
      return false;
    });
    const listHtml = listNodes.map((n) => {
      const on = set.has(n.id);
      const stat = (n.stats || []).map((s) => `${L.statName(L.treeStatInfo(s.stat))} ${L.fmtSigned(s.value)}`).join(", ");
      return `<button class="node-item${on ? " on" : ""}" data-jump="${L.esc(n.id)}" type="button">
        <span class="dot"></span>
        <span class="nm">${L.esc(L.nodeName(n))}</span>
        <span class="ct">${stat ? L.esc(stat) : ""}</span></button>`;
    }).join("");

    return `
      <div class="view-head">
        <h1>${L.t("tree.title")}</h1>
        <p>${L.t("tree.desc")}</p>
      </div>

      <div class="panel toolbar">
        <div class="field"><label>&nbsp;</label><div class="chips">${modeTabs}</div></div>
        <div class="field"><label>${L.t("tree.class")}</label><div class="chips">${classes}</div></div>
        <div class="field"><label>&nbsp;</label><div class="chips">${tabs.join("")}</div></div>
        <div class="field"><label>${L.t("tree.level")}</label>
          <input type="number" id="tree-level" min="1" max="200" value="${pst.level}" style="width:110px"></div>
        <div class="spacer"></div>
        <div class="field"><label>&nbsp;</label>
          <div class="row">
            <button class="btn sub" data-zoom="out" type="button">−</button>
            <button class="btn sub" data-zoom="in" type="button">+</button>
            <button class="btn sub" data-zoom="fit" type="button">${L.esc(L.t("tree.fit"))}</button>
            <button class="btn danger" id="tree-reset" type="button">${L.esc(L.t("tree.reset"))}</button>
          </div></div>
      </div>

      <div class="tree-layout">
        <div class="tree-canvas" id="tree-canvas">
          <svg id="tsvg" viewBox="0 0 ${VB_W} ${VB_H}" preserveAspectRatio="xMidYMid meet">
            <g id="tworld" transform="translate(${view.tx} ${view.ty}) scale(${view.k})">
              <g id="tlinks">${links}</g>
              <g id="tnodes">${nodes}</g>
            </g>
          </svg>
          <div class="pill-legend" style="position:absolute;left:12px;bottom:10px;pointer-events:none">
            <span><i class="r"></i>${L.esc(L.t("tree.root"))}</span>
            <span><i class="a"></i>${L.esc(L.t("tree.statNode"))}</span>
          </div>
          <div class="hint" style="position:absolute;right:12px;bottom:10px;pointer-events:none">${L.esc(L.t("tree.zoomHint"))}</div>
          <div id="ttip" hidden style="position:absolute;z-index:5;pointer-events:none;max-width:320px;background:var(--panel-2);border:1px solid var(--line-str);border-radius:10px;padding:10px 12px;box-shadow:var(--shadow);font-size:13px"></div>
        </div>

        <div class="tree-side">
          <div class="panel stat-summary">
            <h4>${L.esc(L.t("tree.points"))}</h4>
            <div class="pts-line"><span>${L.esc(L.t("tree.level"))}</span><b>${pst.level}</b></div>
            <div class="pts-line"><span>${L.esc(L.t("tree.pointBudget"))}</span><b>${pst.level}</b></div>
            <div class="pts-line"><span>${L.esc(L.t("tree.spent"))}</span><b>${spentAll}</b></div>
            <div class="pts-line"><span>${L.esc(L.t("tree.available"))}</span><b class="${left ? "pos" : ""}">${left}</b></div>
            <div class="bar"><i style="width:${pct}%"></i></div>
            <div class="pts-line" style="margin:8px 0 4px"><span>${L.esc(L.t("tree.treeSpent"))}</span><b>${spent}</b></div>
            <p class="hint" style="margin:4px 0 0">${L.esc(L.t("tree.levelHint"))}</p>
            <h4 style="margin-top:14px">${L.esc(L.t("tree.talentTotals"))}</h4>
            ${totalRows
              ? `<table class="tot">${totalRows}</table>`
              : `<p class="hint" style="margin:6px 0 0">${L.esc(L.t("tree.noPoints"))}</p>`}
          </div>

          <div class="panel">
            <h4>${L.esc(L.t("tree.skillPanel"))}</h4>
            <div class="pts-line"><span>${L.esc(L.t("tree.skillsCount"))}</span><b>${skillCount}</b></div>
            <div class="pts-line"><span>${L.esc(L.t("skills.owned"))}</span><b>${classSkillStats.owned} / ${classSkillStats.total}</b></div>
            <p class="hint" style="margin:4px 0 10px">${L.esc(L.t("tree.skillPanelHint"))}</p>
            <button class="btn sub" data-mode="skills" type="button">${L.esc(L.t("tree.openSkills"))}</button>
          </div>

          <div class="panel">
            <div class="toolbar-inline" style="border-bottom:1px solid var(--line)">
              <input type="search" id="tree-q" value="${L.esc(tst.q)}" placeholder="${L.esc(L.t("tree.searchNode"))}">
            </div>
            <div class="node-list" id="node-list">${listHtml || `<p class="hint" style="padding:10px">${L.t("noResult")}</p>`}</div>
          </div>
        </div>
      </div>`;
  };

  /* ---------------- 天賦樹互動 ---------------- */
  V.bindTrees = function (root, rerender) {
    root.querySelectorAll("[data-mode]").forEach((b) =>
      b.addEventListener("click", () => { tst.mode = b.dataset.mode; rerender(); }));
    if (tst.mode === "skills") { V.bindSkills(root, rerender); return; }

    const treeId = tst.treeId;
    const tree = TREE_BY_ID[treeId];
    if (!tree) return;
    const set = getSet(treeId);
    const g = geom(tree);

    root.querySelectorAll("[data-cls]").forEach((b) =>
      b.addEventListener("click", () => { tst.cls = b.dataset.cls; tst.tab = "main"; resetView(); rerender(); }));
    root.querySelectorAll("[data-tab]").forEach((b) =>
      b.addEventListener("click", () => { tst.tab = b.dataset.tab; resetView(); rerender(); }));

    const rs = root.querySelector("#tree-reset");
    if (rs) rs.addEventListener("click", () => { set.clear(); rerender(); });

    const lv = root.querySelector("#tree-level");
    if (lv) lv.addEventListener("change", () => { setLevel(lv.value); rerender(); });

    root.querySelectorAll("[data-zoom]").forEach((b) =>
      b.addEventListener("click", () => {
        const m = b.dataset.zoom;
        if (m === "in") zoomBy(1.35);
        else if (m === "out") zoomBy(1 / 1.35);
        else fitTo(g.boundsStat);
        applyTransform();
      }));

    const q = root.querySelector("#tree-q");
    if (q) {
      let timer;
      q.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          tst.q = q.value; rerender();
          const el = document.querySelector("#tree-q");
          if (el) { el.focus(); const v = el.value; el.value = ""; el.value = v; }
        }, 260);
      });
    }

    root.querySelectorAll("[data-jump]").forEach((b) =>
      b.addEventListener("click", () => {
        const n = g.byId.get(b.dataset.jump);
        if (n) { centerOn(n.x, -n.y, Math.max(view.k, 0.8)); applyTransform(); flash(n.id); }
      }));

    /* --- 節點點擊 --- */
    root.querySelectorAll(".tnode").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const id = el.dataset.node;
        const n = g.byId.get(id);
        if (!n) return;
        if (set.has(id)) { set.delete(id); cascadePrune(tree, set); }
        else {
          if (!isAvailable(tree, n, set)) { L.toast(L.t("tree.needParent")); return; }
          const cost = n.requiredSkillPoints || 0;
          if (cost > pointsLeft()) { L.toast(L.t("tree.noPointsLeft")); return; }
          set.add(id);
        }
        rerender();
      });
      el.addEventListener("mouseenter", () => showTip(el, g.byId.get(el.dataset.node)));
      el.addEventListener("mouseleave", hideTip);
    });

    /* --- 平移縮放 --- */
    const canvas = root.querySelector("#tree-canvas");
    const svg = root.querySelector("#tsvg");
    if (canvas && svg) {
      let dragging = false, sx = 0, sy = 0;
      const toVB = (ev) => {
        const r = svg.getBoundingClientRect();
        const s = Math.min(r.width / VB_W, r.height / VB_H);
        return { dx: ev.clientX - sx, dy: ev.clientY - sy, s };
      };
      canvas.addEventListener("pointerdown", (ev) => {
        if (ev.target.closest(".tnode")) return;
        dragging = true; sx = ev.clientX; sy = ev.clientY;
        canvas.classList.add("grabbing"); canvas.setPointerCapture(ev.pointerId);
      });
      canvas.addEventListener("pointermove", (ev) => {
        if (!dragging) return;
        const { dx, dy, s } = toVB(ev);
        sx = ev.clientX; sy = ev.clientY;
        view.tx += dx / s; view.ty += dy / s;
        applyTransform();
      });
      const stop = () => { dragging = false; canvas.classList.remove("grabbing"); };
      canvas.addEventListener("pointerup", stop);
      canvas.addEventListener("pointercancel", stop);
      canvas.addEventListener("wheel", (ev) => {
        ev.preventDefault();
        zoomBy(ev.deltaY < 0 ? 1.14 : 1 / 1.14);
        applyTransform();
      }, { passive: false });
    }

    applyTransform();

    function resetView() { centerOn(0, 0, 0.45); }
  };

  function zoomBy(f) {
    const cx = VB_W / 2, cy = VB_H / 2;
    const wx = (cx - view.tx) / view.k, wy = (cy - view.ty) / view.k;
    view.k = Math.max(0.06, Math.min(view.k * f, 4));
    view.tx = cx - wx * view.k;
    view.ty = cy - wy * view.k;
  }

  function applyTransform() {
    const world = document.getElementById("tworld");
    if (!world) return;
    world.setAttribute("transform", `translate(${view.tx} ${view.ty}) scale(${view.k})`);
    const links = document.getElementById("tlinks");
    if (links) links.setAttribute("stroke-width", String(3 / view.k));
    const inv = 1 / view.k;
    document.querySelectorAll("#tnodes .tnode").forEach((el) => {
      el.setAttribute("transform", `translate(${el.dataset.x} ${el.dataset.y}) scale(${inv})`);
    });
  }

  function flash(id) {
    const el = document.querySelector(`.tnode[data-node="${CSS.escape(id)}"]`);
    if (!el) return;
    el.classList.add("on");
    setTimeout(() => { if (!getSet(tst.treeId).has(id)) el.classList.remove("on"); }, 900);
  }

  function showTip(el, node) {
    const tip = document.getElementById("ttip");
    if (!tip || !node) return;
    const canvas = document.getElementById("tree-canvas");
    const stats = (node.stats || []).map((s) => {
      const info = L.treeStatInfo(s.stat);
      return `<div style="display:flex;justify-content:space-between;gap:14px"><span>${L.esc(L.statName(info))}</span><b>${L.fmtSigned(s.value)}</b></div>`;
    }).join("");
    const desc = L.nodeDesc(node);
    tip.innerHTML =
      `<div style="font-weight:700;margin-bottom:2px">${L.esc(L.nodeName(node))}</div>` +
      `<div class="hint" style="margin-bottom:6px">${L.esc(L.nodeCat(node))}</div>` +
      (stats ? `<div style="color:var(--good);margin-bottom:6px">${stats}</div>` : "") +
      (desc ? `<div class="hint" style="white-space:pre-line">${L.esc(desc)}</div>` : "");
    tip.hidden = false;
    const cr = canvas.getBoundingClientRect(), er = el.getBoundingClientRect();
    let left = er.left - cr.left + er.width + 10;
    let top = er.top - cr.top - 10;
    if (left + 330 > cr.width) left = er.left - cr.left - 330;
    if (top + 160 > cr.height) top = Math.max(6, cr.height - 170);
    tip.style.left = Math.max(6, left) + "px";
    tip.style.top = Math.max(6, top) + "px";
  }
  function hideTip() { const tip = document.getElementById("ttip"); if (tip) tip.hidden = true; }

  /* ============================================================
     技能（天賦頁子分頁；獨立技能點，先做 0/1 開關）
     ============================================================ */
  const skst = { q: "" };

  function skillIcon(n) {
    const M = window.SAO_SKILL_ICONS || {};
    return M[n.competence && n.competence.skill] || M[n.id] || M[n.name && n.name.en] || "";
  }

  function skillGroups() {
    const pair = CLASS_TREES[tst.cls] || {};
    return [["main", pair.main], ["evo", pair.evo]]
      .filter(([, id]) => id && TREE_BY_ID[id])
      .map(([kind, id]) => {
        const tree = TREE_BY_ID[id];
        return { kind, tree, nodes: tree.nodes.filter((n) => n.type === "SKILL_UNLOCK") };
      });
  }

  function renderSkillsTab() {
    const groups = skillGroups();
    const classSkillStats = skillStats().byClass[tst.cls] || { owned: 0, total: 0 };
    const q = L.norm(skst.q);
    const match = (n) => !q
      || L.norm(L.nodeName(n)).includes(q)
      || L.norm(n.name && n.name.en).includes(q)
      || L.norm(n.id).includes(q);
    const classes = Object.keys(window.I18N.CLASS).map((c) =>
      `<button class="chip${tst.cls === c ? " on" : ""}" data-skcls="${c}" type="button">${L.esc(L.className(c))}</button>`).join("");

    const modeTabs = `
      <button class="chip${tst.mode === "tree" ? " on" : ""}" data-mode="tree" type="button">${L.esc(L.t("tree.subTree"))}</button>
      <button class="chip${tst.mode === "skills" ? " on" : ""}" data-mode="skills" type="button">${L.esc(L.t("tree.subSkills"))}</button>`;

    const sections = groups.map((g) => {
      const list = g.nodes.filter(match);
      if (!list.length) return "";
      const rows = list.map((n) => {
        const nm = n.name || {};
        const name = L.nodeName(n);
        const sub = L.isZh() && nm.en && L.norm(nm.en) !== L.norm(name)
          ? `<div class="muted">${L.esc(nm.en)}</div>` : "";
        const scroll = isScrollSkill(n.id);
        const lvNow = skillLevel(n.id);
        const max = skillMax(n.id);
        let state;
        if (!lvNow) {
          state = `<button class="btn sub" data-scroll="${L.esc(n.id)}" type="button">${L.esc(L.t("skills.useScroll"))}</button>`;
        } else {
          const slider = max > 1
            ? `<input type="number" class="skill-lv" data-skill-lv="${L.esc(n.id)}" min="1" max="${max}" value="${lvNow}" style="width:70px" title="${L.esc(L.t("skills.levelNote"))}">`
            : `<span class="gstat">Lv1</span>`;
          state = `<span class="muted">${L.esc(L.t("skills.owned"))}</span> ${slider}<button class="btn sub" data-skill-reset="${L.esc(n.id)}" type="button">${L.esc(L.t("skills.reset"))}</button>`;
        }
        const icon = skillIcon(n);
        const iconCell = icon
          ? `<img class="skill-icon" src="${L.esc(icon)}" alt="${L.esc(name)}" loading="lazy">`
          : `<span class="skill-icon skill-icon-blank" aria-hidden="true"></span>`;
        const desc = L.nodeDesc(n);
        const src = L.nodeDescSource(n);
        return `<tr>
          <td>${iconCell}</td>
          <td><b>${L.esc(name)}</b>${sub}</td>
          <td>${L.esc(L.treeName(g.tree))}</td>
          <td class="muted" style="font-family:var(--mono)">${L.esc(n.id)}</td>
          <td class="skill-desc" style="white-space:pre-line">${desc ? L.esc(desc) : "—"}${desc ? `<div class="muted" style="white-space:normal">${L.esc(src)}</div>` : ""}</td>
          <td>${state}</td>
        </tr>`;
      }).join("");
      return `<div class="panel" style="margin-bottom:12px">
        <h3 class="sec" style="margin-top:0">${L.esc(L.t("skills." + g.kind))} <span class="muted">· ${list.length}</span></h3>
        <div class="table-wrap"><table class="grid">
          <thead><tr><th>${L.esc(L.t("skills.icon"))}</th><th>${L.esc(L.t("name"))}</th><th>${L.esc(L.t("skills.source"))}</th><th>${L.esc(L.t("skills.id"))}</th><th>${L.esc(L.t("skills.description"))}</th><th>${L.esc(L.t("skills.state"))}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table></div>
      </div>`;
    }).join("");

    const total = groups.reduce((n, g) => n + g.nodes.filter(match).length, 0);

    return `
      <div class="view-head">
        <h1>${L.t("tree.title")}</h1>
        <p>${L.t("skills.desc")}</p>
      </div>

      <div class="panel toolbar">
        <div class="field"><label>&nbsp;</label><div class="chips">${modeTabs}</div></div>
        <div class="field"><label>${L.esc(L.t("skills.class"))}</label><div class="chips">${classes}</div></div>
        <div class="field grow"><label>${L.esc(L.t("skills.search"))}</label>
          <input type="search" id="skills-q" value="${L.esc(skst.q)}" placeholder="${L.esc(L.t("skills.search"))}"></div>
        <div class="field"><label>${L.esc(L.t("tree.level"))}</label>
          <input type="number" id="tree-level" min="1" max="200" value="${pst.level}" style="width:110px"></div>
      </div>

      <div class="panel stat-summary" style="margin-bottom:12px">
        <h4>${L.esc(L.t("skills.points"))} · ${L.esc(L.className(tst.cls))}</h4>
        <div class="pts-line"><span>${L.esc(L.t("skills.owned"))}</span><b>${classSkillStats.owned} / ${classSkillStats.total}</b></div>
        <div class="pts-line"><span>${L.esc(L.t("skills.levelRange"))}</span><b>1–18</b></div>
        <p class="hint" style="margin:8px 0 0">${L.esc(L.t("skills.scrollHint"))}</p>
        <p class="hint" style="margin:6px 0 0">${L.esc(L.t("skills.levelNote"))}</p>
        <p class="hint" style="margin:6px 0 0">${L.esc(L.t("skills.sourceNote"))}</p>
      </div>

      <p class="count-line">${L.esc(L.t("showing"))} <b>${total}</b> ${L.esc(L.t("entries"))}</p>

      ${sections || `<div class="panel empty">${L.esc(L.t("skills.noSkill"))}</div>`}`;
  }

  /* 保留別名，但路由已移除；技能而家係天賦頁嘅一個子分頁 */
  V.skills = renderSkillsTab;

  V.bindSkills = function (root, rerender) {
    root.querySelectorAll("[data-skcls]").forEach((b) =>
      b.addEventListener("click", () => { tst.cls = b.dataset.skcls; rerender(); }));

    root.querySelectorAll("[data-scroll]").forEach((b) =>
      b.addEventListener("click", () => { if (useScrollSkill(b.dataset.scroll)) rerender(); }));
    root.querySelectorAll("[data-skill-reset]").forEach((b) =>
      b.addEventListener("click", () => { resetSkill(b.dataset.skillReset); rerender(); }));
    root.querySelectorAll("input[data-skill-lv]").forEach((el) =>
      el.addEventListener("change", () => { setSkillLevel(el.dataset.skillLv, el.value); rerender(); }));

    const lv = root.querySelector("#tree-level");
    if (lv) lv.addEventListener("change", () => { setLevel(lv.value); rerender(); });

    const q = root.querySelector("#skills-q");
    if (q) {
      let timer;
      q.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          skst.q = q.value; rerender();
          const el = document.getElementById("skills-q");
          if (el) { el.focus(); const v = el.value; el.value = ""; el.value = v; }
        }, 260);
      });
    }
  };

  /* ============================================================
     配裝試算
     ============================================================ */
  window.ViewState = window.ViewState || {};
  window.ViewState.plan = pst;

  /* 配裝總表嘅分組摺埋狀態：只係展開／收起，唔影響任何數值。 */
  const STAT_GROUP_KEY = "sao-stat-groups";
  function statGroupState() {
    try { return JSON.parse(localStorage.getItem(STAT_GROUP_KEY) || "{}") || {}; }
    catch (e) { return {}; }
  }
  function saveStatGroupState(s) {
    try { localStorage.setItem(STAT_GROUP_KEY, JSON.stringify(s)); } catch (e) { /* file:// ignore */ }
  }

  const SLOT_ORDER = window.SAO_META.slots;
  let EQ_INDEX = null;
  function eqIndex() {
    if (EQ_INDEX) return EQ_INDEX;
    EQ_INDEX = {};
    for (const s of SLOT_ORDER) EQ_INDEX[s.id] = window.SAO_EQUIPMENT[s.id] || [];
    return EQ_INDEX;
  }

  function pruneInvalidSlots() {
    const idx = eqIndex();
    for (const s of SLOT_ORDER) {
      const i = pst.slots[s.id];
      const it = i == null ? null : idx[s.id][i];
      if (!it || !L.itemClassMatches(it, pst.cls, s.id)) {
        delete pst.slots[s.id];
        delete pst.runes[s.id];
        continue;
      }
      /* 換裝／換職後，符文數量唔可以超過新裝備嘅插槽數 */
      const max = L.runeSlots(it).length;
      const arr = pst.runes[s.id];
      if (!max) delete pst.runes[s.id];
      else if (Array.isArray(arr)) {
        const trimmed = arr.slice(0, max);
        if (trimmed.length) pst.runes[s.id] = trimmed; else delete pst.runes[s.id];
      }
    }
  }

  /* Planner-only: parseLore() recognises only "[n]" set lines, so extra bonuses
     on indented continuation lines are lost. Rebuild them here without touching
     the shared parser. */
  function plannerLoreLines(item) {
    let lines = [];
    if (item && item.tip && Array.isArray(item.tip.lore)) lines = item.tip.lore;
    else if (item && Array.isArray(item.lore)) lines = item.lore;
    else if (item && typeof item.lore === "string") lines = item.lore.split("\n");
    return lines.map((x) => String(x || "").replace(/§./g, "").trim()).filter(Boolean);
  }

  function plannerSetContinuations(item) {
    const out = [];
    const contRe = /^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:%)?(?:\/s)?\s+\S/;
    let curSetAt = 0;
    for (const line of plannerLoreLines(item)) {
      const m = line.match(/^\[(\d+)\]/);
      if (m) { curSetAt = parseInt(m[1], 10); continue; }
      if (curSetAt && contRe.test(line)) {
        const sp = L.parseLore([`[${curSetAt}] ${line}`]).stats[0];
        if (sp && sp.value != null) out.push(sp);
        continue;
      }
      curSetAt = 0;
    }
    return out;
  }

  function plannerBonusFromStat(s) {
    const meta = (window.I18N.STAT_FR || {})[s.fr] || (window.I18N.STAT_EN || {})[s.en] || {};
    return {
      setAt: s.setAt,
      key: s.key.replace(/ \(set\)$/, ""),
      en: s.en, zh: s.zh, fr: s.fr,
      raw: s.raw, value: s.value, unit: s.unit || meta.unit || "",
    };
  }

  function equippedItems() {
    const idx = eqIndex();
    const out = [];
    for (const s of SLOT_ORDER) {
      const i = pst.slots[s.id];
      if (i == null) continue;
      const it = idx[s.id][i];
      if (it) out.push({ slot: s.id, item: it, p: L.parseTooltipLore(it), setStats: plannerSetContinuations(it) });
    }
    return out;
  }

  /* 同一套裝嘅装备数量 → 决定 [n] 加成有冇生效 */
  function setGroups() {
    const map = new Map();
    for (const e of equippedItems()) {
      const si = L.itemSetInfo(e.item);
      if (!si.name) continue;
      const k = L.norm(si.name);
      let g = map.get(k);
      if (!g) { g = { name: si.name, count: 0, bonuses: new Map() }; map.set(k, g); }
      g.count++;
      for (const b of si.bonuses.concat(e.setStats.map(plannerBonusFromStat))) {
        const sig = `${b.setAt}|${b.key}|${b.raw}`;
        if (!g.bonuses.has(sig)) g.bonuses.set(sig, b);
      }
    }
    return map;
  }

  function setAggregate(groups) {
    const map = new Map();
    for (const g of groups.values()) {
      for (const b of g.bonuses.values()) {
        if (b.value == null || g.count < b.setAt) continue;
        const cur = map.get(b.key) || { info: { en: b.en, zh: b.zh }, value: 0, units: new Set(), count: 0 };
        cur.value += b.value;
        if (b.unit) cur.units.add(b.unit);
        cur.count++;
        map.set(b.key, cur);
      }
    }
    return map;
  }

  function aggregate() {
    const map = new Map();
    for (const e of equippedItems()) {
      for (const s of e.p.stats) {
        if (s.value == null || s.setAt) continue;
        const cur = map.get(s.key) || { info: { en: s.en, zh: s.zh }, value: 0, units: new Set(), count: 0 };
        cur.value += s.value;
        if (s.unit) cur.units.add(s.unit);
        cur.count++;
        map.set(s.key, cur);
      }
    }
    return map;
  }

  /** 符文自己嘅屬性（同總表分開，方便揀嗰陣睇到呢一粒俾咩） */
  function runeStatText(rune) {
    if (!rune) return "";
    return L.runeStats(rune).map((st) =>
      `${L.statName(st)} ${L.fmtSigned(st.value)}${st.unit || ""}`).join(" · ");
  }

  /* 符文：只加總 identifications 嘅原始數值，唔做任何換算 */
  function runeAggregate() {
    const map = new Map();
    for (const s of SLOT_ORDER) {
      const ids = pst.runes[s.id];
      if (!Array.isArray(ids)) continue;
      for (const id of ids) {
        const rune = L.runeById(id);
        if (!rune) continue;
        for (const st of L.runeStats(rune)) {
          if (st.value == null) continue;
          const cur = map.get(st.key) || { info: { en: st.en, zh: st.zh }, value: 0, units: new Set(), count: 0 };
          cur.value += st.value;
          if (st.unit) cur.units.add(st.unit);
          cur.count++;
          map.set(st.key, cur);
        }
      }
    }
    return map;
  }

  function talentAggregate() {
    const map = new Map();
    for (const [id, set] of Object.entries(alloc)) {
      const tree = TREE_BY_ID[id];
      if (!tree || !set.size) continue;
      for (const e of L.treeStatMap(tree, set).values()) {
        const cur = map.get(e.info.en) || { info: e.info, value: 0, count: 0 };
        cur.value += e.value; cur.count += e.count;
        map.set(e.info.en, cur);
      }
    }
    return map;
  }

  V.planner = function () {
    const idx = eqIndex();
    const q = L.norm(pst.q);
    const sets = setGroups();
    const setAgg = setAggregate(sets);

    const slotRows = SLOT_ORDER.map((s) => {
      const list = idx[s.id] || [];
      const cur = pst.slots[s.id];
      const opts = [`<option value="">${L.esc(L.t("plan.empty"))}</option>`];
      list.forEach((it, i) => {
        const nm = L.itemNameInfo("eq", it);
        if (q && !L.norm(nm.zh).includes(q) && !L.norm(nm.en).includes(q) && !L.norm(nm.orig).includes(q) && !L.norm(it.type || "").includes(q)) return;
        if (!L.itemClassMatches(it, pst.cls, s.id)) return;
        const sel = cur === i ? " selected" : "";
        const rr = it.rarity ? (L.isZh() ? L.eqRarity(it.rarity).zh : L.eqRarity(it.rarity).en) : "-";
        const hint = nm.auto ? ` title="${L.esc(L.glyphText(L.t("plan.autoName") + "：" + nm.orig))}"` : "";
        opts.push(`<option value="${i}"${sel}${hint}>${L.esc(L.glyphText(L.itemName("eq", it)))} · ${L.esc(it.tier || "-")}/${L.esc(rr)}</option>`);
      });
      const chosen = cur != null ? list[cur] : null;
      const filled = !!chosen;
      const info = chosen ? L.itemIconInfo("eq", chosen) : { type: "none" };
      const label = chosen ? L.glyphText(L.itemName("eq", chosen)) : "";
      const title = chosen ? ` title="${L.esc(label)}" role="img" aria-label="${L.esc(label)}"` : "";
      let inner = "";
      if (info.type === "image") inner = `<img src="${L.esc(info.url)}" alt="${L.esc(label)}" loading="lazy">`;
      else if (info.type === "sprite") inner = `<span class="thumb-sprite" data-sprite-size="28" style="${L.spriteStyle(info, 28)}"></span>`;
      else if (info.type === "render") inner = `<span data-render-stem="${L.esc(info.stem)}" data-render-size="28"></span>`;
      else if (chosen) inner = "?";
      /* zoom-thumb 接入共用嘅 image-zoom lightbox（image / sprite / render 都支援） */
      const thumb = `<span class="slot-thumb zoom-thumb"${title}>${inner}</span>`;

      const statChips = chosen
        ? L.parseTooltipLore(chosen).stats.filter((x) => x.value != null && !x.setAt).map((x) =>
          `<span class="gstat">${L.esc(L.statName(x))} ${L.esc(L.fmtSigned(x.value))}${L.esc(x.unit)}</span>`).join("")
        : "";
      const si = chosen ? L.itemSetInfo(chosen) : null;
      const grp = si && si.name ? sets.get(L.norm(si.name)) : null;
      const activeCount = grp ? [...grp.bonuses.values()].filter((b) => b.setAt <= grp.count && b.value != null).length : 0;
      const setLine = grp
        ? `<span class="gstat set">${L.esc(L.setName(si.name, chosen))} ${grp.count} ${L.esc(L.t("plan.setPieces"))}${activeCount ? " ✓" : ""}</span>`
        : "";
      const gearStats = (statChips || setLine) ? `<div class="gear-stats">${statChips}${setLine}</div>` : "";

      /* 可裝符文：每件有插槽嘅裝備，每格一個下拉；只係顯示用，唔由顏色推斷限制 */
      let runeRow = "";
      const colors = chosen ? L.runeSlots(chosen) : [];
      const slotCount = colors.length;
      if (slotCount) {
        const ids = Array.isArray(pst.runes[s.id]) ? pst.runes[s.id] : [];
        const picks = [];
        for (let n = 0; n < slotCount; n++) {
          const id = ids[n] == null ? "" : String(ids[n]);
          const ropts = [`<option value="">${L.esc(L.t("plan.runeEmpty"))}</option>`];
          for (const r of L.runeCatalog()) {
            const rid = String(r.id);
            const stats = runeStatText(r);
            const label = L.glyphText(L.itemName("wiki", r));
            ropts.push(`<option value="${L.esc(rid)}" title="${L.esc(stats)}"${id === rid ? " selected" : ""}>${L.esc(label)}${stats ? ` · ${L.esc(stats)}` : ""}</option>`);
          }
          const rune = id ? L.runeById(id) : null;
          const own = rune ? `<span class="rune-stats" title="${L.esc(runeStatText(rune))}">${L.esc(runeStatText(rune)) || "—"}</span>` : "";
          picks.push(`<div class="rune-pick-wrap"><label class="rune-pick"><span>◇ ${L.esc(colors[n] || L.t("plan.runes"))} ${n + 1}/${slotCount}</span><select data-rune="${s.id}" data-idx="${n}">${ropts.join("")}</select></label>${own}</div>`);
        }
        runeRow = `<div class="rune-row">${picks.join("")}</div>`;
      }

      return `<div class="slot-row${filled ? " filled" : ""}">
        <span>${L.esc(L.slotName(s.id))}</span>
        ${thumb}
        <select data-slot="${s.id}">${opts.join("")}</select>
        ${gearStats}
        ${runeRow}
      </div>`;
    }).join("");

    const baseAgg = L.classStatAgg(pst.cls, pst.level);
    const baseLive = baseAgg.source === "live";
    const baseHint = L.t(baseLive ? "plan.liveColHint" : "plan.baseColHint");
    const eq = aggregate();
    const runAgg = runeAggregate();
    const tal = talentAggregate();
    /* 遊戲實際顯示嘅 19 個屬性：所有等級都出場；冇數據嘅格一律當 0，其餘額外屬性先保留 —。 */
    const gameStats = L.gameStatLabels();
    const baseOrder = gameStats.map((s) => s.key);
    const gameInfo = new Map(gameStats.map((s) => [s.key, s]));
    const keys = [...new Set([...baseOrder, ...baseAgg.keys(), ...eq.keys(), ...setAgg.keys(), ...runAgg.keys(), ...tal.keys()])];
    keys.sort((a, b) => {
      const ai = baseOrder.indexOf(a), bi = baseOrder.indexOf(b);
      if (ai >= 0 && bi >= 0) return ai - bi;
      if (ai >= 0) return -1;
      if (bi >= 0) return 1;
      return (tal.has(b) ? 1 : 0) - (tal.has(a) ? 1 : 0) || a.localeCompare(b);
    });

    /* 19 行照遊戲次序分組；分組只係摺埋用，唔係遊戲原有分類。 */
    const GROUP_DEFS = [
      { id: "resources", labelKey: "plan.group.resources", noteKey: "plan.groupNote",
        keys: ["Health", "Max Mana", "Stamina"] },
      { id: "offense", labelKey: "plan.group.offense",
        keys: ["Attack Damage", "Projectile Damage", "Magic Damage", "Skill Damage",
          "Critical Strike Chance", "Critical Strike Power", "Skill Crit Chance", "Skill Crit Power"] },
      { id: "defense", labelKey: "plan.group.defense",
        keys: ["Defense", "Damage Reduction", "Resilience", "Dodge", "Extra Healing"] },
      { id: "speed", labelKey: "plan.group.speed",
        keys: ["Attack Speed (%)", "Movement Speed", "Cooldown Reduction"] },
      { id: "extra", labelKey: "plan.group.extra", noteKey: "plan.extraNote", extra: true, keys: [] },
    ];
    const foldState = statGroupState();
    const isOpen = (id) => foldState[id] !== false;
    const valueOf = (k) => {
      const base = baseAgg.get(k), a = eq.get(k), c = setAgg.get(k), b = tal.get(k), r = runAgg.get(k);
      return (base ? base.value : 0) + (a ? a.value : 0) + (c ? c.value : 0) + (b ? b.value : 0) + (r ? r.value : 0);
    };
    const statRow = (k, groupId, open, extra) => {
      const base = baseAgg.get(k), a = eq.get(k), c = setAgg.get(k), b = tal.get(k), r = runAgg.get(k);
      const game = gameInfo.get(k);
      const info = game || (base || a || c || b || r).info;
      const v = valueOf(k);
      const unit = (a && a.units.size ? [...a.units][0] : "")
        || (c && c.units.size ? [...c.units][0] : "")
        || (r && r.units.size ? [...r.units][0] : "")
        || (base && base.units.size ? [...base.units][0] : "")
        || (game && game.unit ? game.unit : "");
      const cls = v > 0 ? "pos" : v < 0 ? "neg" : "";
      const cell = (agg) => agg ? L.fmtSigned(agg.value) : (game && !extra ? "0" : "—");
      return `<tr class="stat-row${open ? "" : " hidden"}" data-stat-row="${groupId}">
        <td>${L.esc(L.statName(info))}</td>
        <td class="v">${cell(base)}</td>
        <td class="v">${cell(a)}</td>
        <td class="v">${cell(c)}</td>
        <td class="v">${cell(b)}</td>
        <td class="v">${cell(r)}</td>
        <td class="v ${cls}">${extra && v === 0 ? "—" : L.fmtSigned(v)}${L.esc(unit)}</td>
      </tr>`;
    };

    const visibleGroups = GROUP_DEFS.map((g) => ({
      ...g,
      groupKeys: g.extra
        ? keys.filter((k) => !gameInfo.has(k) && valueOf(k) !== 0)
        : g.keys.filter((k) => keys.includes(k)),
    })).filter((g) => g.groupKeys.length);
    const allOpen = visibleGroups.every((g) => isOpen(g.id));

    let rows = "";
    for (const g of visibleGroups) {
      const open = isOpen(g.id);
      const note = g.noteKey ? `<small class="group-note">${L.esc(L.t(g.noteKey))}</small>` : "";
      rows += `<tr class="stat-group${open ? "" : " closed"}" data-stat-group="${g.id}">
        <td class="group-cell" colspan="7"><span class="caret">▾</span><b>${L.esc(L.t(g.labelKey))}</b>${note}</td>
      </tr>`;
      for (const k of g.groupKeys) rows += statRow(k, g.id, open, !!g.extra);
    }

    const setRows = [...sets.values()].map((g) => {
      const title = `<div class="set-title"><b>${L.esc(L.setName(g.name, null))}</b> <span class="muted">${g.count} ${L.esc(L.t("plan.setPieces"))}</span></div>`;
      const lines = [...g.bonuses.values()].sort((x, y) => x.setAt - y.setAt).map((b) => {
        const on = g.count >= b.setAt && b.value != null;
        const need = on ? "" : ` <span class="muted">${L.esc(L.t("plan.more"))} ${b.setAt - g.count} ${L.esc(L.t("plan.setPieces"))}</span>`;
        return `<div class="set-bonus${on ? " on" : ""}">[${b.setAt}] ${L.esc(L.statName(b))} ${L.esc(L.fmtSigned(b.value))}${L.esc(b.unit)}${need}</div>`;
      }).join("");
      return title + lines;
    }).join("");

    const nEq = equippedItems().length;
    const classes = Object.keys(window.I18N.CLASS).map((c) =>
      `<button class="chip${pst.cls === c ? " on" : ""}" data-pcls="${c}">${L.esc(L.className(c))}</button>`).join("");

    return `
      <div class="view-head">
        <h1>${L.t("plan.title")}</h1>
        <p>${L.t("plan.desc")}</p>
      </div>

      <div class="panel toolbar">
        <div class="field"><label>${L.t("plan.class")}</label><div class="chips">${classes}</div></div>
        <div class="field"><label>${L.t("plan.level")}</label>
          <input type="number" id="plan-level" min="1" max="200" value="${pst.level}" style="width:110px"></div>
        <div class="field grow"><label>${L.t("plan.filterSlot")}</label>
          <input type="search" id="plan-q" value="${L.esc(pst.q)}" placeholder="${L.esc(L.t("search"))}"></div>
        <div class="field"><label>&nbsp;</label><div class="row">
          <button class="btn sub" id="plan-clear" type="button">${L.esc(L.t("plan.clear"))}</button>
          <button class="btn sub" id="plan-copy" type="button">${L.esc(L.t("plan.copy"))}</button>
          <button class="btn sub" id="plan-paste" type="button">${L.esc(L.t("plan.paste"))}</button>
          <a class="btn" href="#/trees">${L.esc(L.t("plan.goTrees"))}</a>
        </div></div>
      </div>

      <div class="planner-grid">
        <div class="panel">
          <div class="toolbar-inline" style="border-bottom:1px solid var(--line)">
            <b style="font-size:13px">${L.esc(L.t("plan.slots"))}</b>
            <span class="hint">${nEq} / ${SLOT_ORDER.length} ${L.esc(L.t("plan.equipped"))}</span>
          </div>
          <div class="slots">${slotRows}</div>
        </div>

        <div class="panel totals">
          <div class="totals-head">
            <h4>${L.esc(L.t("plan.totals"))}</h4>
            <button type="button" class="btn sub fold-all" id="tot-fold-all">${L.esc(L.t(allOpen ? "plan.foldAll" : "plan.unfoldAll"))}</button>
          </div>
          ${baseAgg.size ? `<p class="hint base-note${baseLive ? " live" : ""}" title="${L.esc(baseHint)}">${L.esc(L.t(baseLive ? "plan.liveNote" : "plan.baseNote"))}</p>` : ""}
          ${rows
            ? `<table class="tot">
                <thead><tr><th>${L.esc(L.t("name"))}</th><th style="text-align:right" title="${L.esc(baseHint)}">${L.esc(L.t(baseLive ? "plan.liveCol" : "plan.baseCol"))}</th><th style="text-align:right">${L.esc(L.t("stats.src.eq"))}</th><th style="text-align:right">${L.esc(L.t("stats.src.set"))}</th><th style="text-align:right">${L.esc(L.t("stats.src.tree"))}</th><th style="text-align:right">${L.esc(L.t("stats.src.rune"))}</th><th style="text-align:right">${L.esc(L.t("plan.grand"))}</th></tr></thead>
                <tbody>${rows}</tbody></table>`
            : `<p class="hint">${L.esc(L.t(baseAgg.size ? "plan.noTotals" : "plan.noBase"))}</p>`}
          ${rows && !baseAgg.size ? `<p class="hint">${L.esc(L.t("plan.noBase"))}</p>` : ""}
          ${setRows ? `<h4 style="margin-top:14px">${L.esc(L.t("plan.setBonuses"))}</h4><div class="set-panel">${setRows}</div>` : ""}
        </div>
      </div>`;
  };

  V.bindPlanner = function (root, rerender) {
    function updateFoldAllLabel() {
      const btn = root.querySelector("#tot-fold-all");
      if (!btn) return;
      btn.textContent = L.t(root.querySelector("tr.stat-group.closed") ? "plan.unfoldAll" : "plan.foldAll");
    }
    function setGroupOpen(id, open) {
      const header = root.querySelector(`tr.stat-group[data-stat-group="${id}"]`);
      if (header) header.classList.toggle("closed", !open);
      root.querySelectorAll(`tr.stat-row[data-stat-row="${id}"]`).forEach((r) => r.classList.toggle("hidden", !open));
      const s = statGroupState();
      s[id] = open;
      saveStatGroupState(s);
    }

    root.querySelectorAll("tr.stat-group").forEach((h) => h.addEventListener("click", () => {
      setGroupOpen(h.dataset.statGroup, h.classList.contains("closed"));
      updateFoldAllLabel();
    }));

    const foldAll = root.querySelector("#tot-fold-all");
    if (foldAll) foldAll.addEventListener("click", () => {
      const openAll = !!root.querySelector("tr.stat-group.closed");
      root.querySelectorAll("tr.stat-group").forEach((h) => setGroupOpen(h.dataset.statGroup, openAll));
      updateFoldAllLabel();
    });

    root.querySelectorAll("[data-pcls]").forEach((b) =>
      b.addEventListener("click", () => { pst.cls = b.dataset.pcls; pruneInvalidSlots(); rerender(); }));

    const lv = root.querySelector("#plan-level");
    if (lv) lv.addEventListener("change", () => { setLevel(lv.value); rerender(); });

    const q = root.querySelector("#plan-q");
    if (q) {
      let timer;
      q.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          pst.q = q.value; rerender();
          const el = document.querySelector("#plan-q");
          if (el) { el.focus(); const v = el.value; el.value = ""; el.value = v; }
        }, 260);
      });
    }

    root.querySelectorAll("select[data-slot]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const v = sel.value;
        if (v === "") delete pst.slots[sel.dataset.slot];
        else pst.slots[sel.dataset.slot] = Number(v);
        pruneInvalidSlots();
        rerender();
      });
    });

    root.querySelectorAll("select[data-rune]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const slot = sel.dataset.rune;
        const idx = Number(sel.dataset.idx);
        const arr = Array.isArray(pst.runes[slot]) ? pst.runes[slot].slice() : [];
        while (arr.length <= idx) arr.push("");
        arr[idx] = sel.value;
        while (arr.length && !arr[arr.length - 1]) arr.pop();
        if (arr.length) pst.runes[slot] = arr; else delete pst.runes[slot];
        rerender();
      });
    });

    const clear = root.querySelector("#plan-clear");
    if (clear) clear.addEventListener("click", () => { pst.slots = {}; pst.runes = {}; rerender(); });

    const copy = root.querySelector("#plan-copy");
    if (copy) copy.addEventListener("click", async () => {
      const json = JSON.stringify({ class: pst.cls, level: pst.level, slots: pst.slots, runes: pst.runes }, null, 2);
      try { await navigator.clipboard.writeText(json); L.toast(L.t("plan.exported")); }
      catch { L.openModal(`<h3 class="sec">JSON</h3><div class="raw-list">${L.esc(json)}</div>`); }
    });

    const paste = root.querySelector("#plan-paste");
    if (paste) paste.addEventListener("click", () => {
      L.openModal(`
        <h3 class="sec" style="margin-top:0">${L.esc(L.t("plan.paste"))}</h3>
        <textarea id="plan-in" rows="10" style="width:100%;background:var(--bg-soft);border:1px solid var(--line);border-radius:8px;padding:10px;font-family:var(--mono);font-size:12.5px;color:var(--fg)"></textarea>
        <div class="row" style="margin-top:12px">
          <button class="btn" id="plan-do" type="button">OK</button>
          <button class="btn sub" id="plan-cancel" type="button">${L.esc(L.t("modal.close"))}</button>
        </div>`);
      document.getElementById("plan-cancel").onclick = L.closeModal;
      document.getElementById("plan-do").onclick = () => {
        try {
          const o = JSON.parse(document.getElementById("plan-in").value);
          if (o.class && window.I18N.CLASS[o.class]) pst.cls = o.class;
          if (o.level) setLevel(o.level);
          pst.slots = o.slots || {};
          pst.runes = o.runes || {};
          pruneInvalidSlots();
          L.closeModal(); L.toast(L.t("plan.imported")); rerender();
        } catch { L.toast(L.t("plan.importFail")); }
      };
    });
  };

  /* ============================================================
     屬性總覽
     ============================================================ */
  const gst = { q: "" };
  let STAT_INDEX = null;

  window.__resetPlannerViewCache = function () {
    EQ_INDEX = null;
    STAT_INDEX = null;
  };

  function statIndex() {
    if (STAT_INDEX) return STAT_INDEX;
    const map = new Map();
    /* 同一屬性喺三個來源有唔同 key（例如 Attack Speed / ATTACK_SPEED / Attack Speed (set)），
     * 用顯示名做正規化 key，先至可以將佢哋放埋同一張卡。 */
    const add = (key, info, value, src) => {
      const canon = L.norm(info.zh || info.en || key);
      let e = map.get(canon);
      if (!e) {
        e = { info, aliases: new Set(), bySrc: {}, count: 0, min: Infinity, max: -Infinity };
        map.set(canon, e);
      }
      if (!e.info.zh && info.zh) e.info = info;
      if (info.en) e.aliases.add(info.en);
      let g = e.bySrc[src];
      if (!g) { g = { count: 0, min: Infinity, max: -Infinity }; e.bySrc[src] = g; }
      e.count++; g.count++;
      if (typeof value === "number" && !Number.isNaN(value)) {
        e.min = Math.min(e.min, value); e.max = Math.max(e.max, value);
        g.min = Math.min(g.min, value); g.max = Math.max(g.max, value);
      }
    };

    for (const arr of Object.values(window.SAO_EQUIPMENT)) {
      for (const it of arr) {
        const p = L.parseTooltipLore(it);
        for (const s of p.stats) if (s.value != null) add(s.key, { en: s.en, zh: s.zh }, s.value, "eq");
        for (const s of plannerSetContinuations(it)) if (s.value != null) add(s.key, { en: s.en, zh: s.zh }, s.value, "eq");
      }
    }
    for (const it of window.SAO_ITEMS) {
      const d = (v) => (v == null || v === "" ? null : Number(v));
      for (const [k, v] of [["Damage", d(it.damage)], ["Health", d(it.health)], ["Defense", d(it.defense)]]) {
        if (v != null && !Number.isNaN(v)) add(k, { en: k, zh: k === "Damage" ? "攻擊" : k === "Health" ? "生命" : "防禦" }, v, "wiki");
      }
      for (const [k, v] of Object.entries(it.identifications || {})) {
        if (typeof v === "number") add(k, L.identInfo(k), v, "wiki");
      }
    }
    for (const tr of window.SAO_TREES) {
      for (const n of tr.nodes) for (const s of n.stats || []) add(s.stat, L.treeStatInfo(s.stat), s.value, "tree");
    }
    STAT_INDEX = map;
    return map;
  }

  V.stats = function () {
    const map = statIndex();
    const q = L.norm(gst.q);
    const entries = [...map.entries()].filter(([k, e]) =>
      !q || L.norm(k).includes(q) || L.norm(e.info.en).includes(q) || L.norm(e.info.zh).includes(q)
    ).sort((a, b) => b[1].count - a[1].count || a[0].localeCompare(b[0]));

    const SRC = { eq: L.t("stats.src.eq"), wiki: L.t("stats.src.wiki"), tree: L.t("stats.src.tree") };
    const cards = entries.map(([k, e]) => {
      const groups = ["eq", "wiki", "tree"].filter((s) => e.bySrc[s]).map((s) => {
        const g = e.bySrc[s];
        const range = g.min === Infinity ? "—" : `${L.fmt(g.min)} ~ ${L.fmt(g.max)}`;
        return `<section class="grp">
          <h5>${L.esc(SRC[s] || s)}</h5>
          <div class="line"><span>${L.esc(L.t("stats.count"))}</span><b>${g.count}</b></div>
          <div class="line"><span>${L.esc(L.t("stats.range"))}</span><b class="range">${range}</b></div>
        </section>`;
      }).join("");
      const aliases = [...e.aliases].filter((n) => L.norm(n) !== L.norm(e.info.en)).join(" · ");
      return `<div class="panel stat-card">
        <h4>${L.esc(L.statName(e.info))}</h4>
        <div class="zh" title="${L.esc(aliases)}">${L.esc(L.isZh() ? e.info.en : e.info.zh)}</div>
        ${groups}
      </div>`;
    }).join("");

    return `
      <div class="view-head">
        <h1>${L.t("stats.title")}</h1>
        <p>${L.t("stats.desc")}</p>
      </div>
      <div class="panel toolbar">
        <div class="field grow"><label>${L.t("search")}</label>
          <input type="search" id="st-q" value="${L.esc(gst.q)}" placeholder="${L.esc(L.t("stats.search"))}"></div>
        <div class="field"><label>&nbsp;</label><span class="hint">${entries.length} / ${map.size}</span></div>
      </div>
      <div class="stat-cards">${cards || `<div class="empty">${L.t("noResult")}</div>`}</div>`;
  };

  V.bindStats = function (root, rerender) {
    const q = root.querySelector("#st-q");
    if (q) {
      let timer;
      q.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          gst.q = q.value; rerender();
          const el = document.querySelector("#st-q");
          if (el) { el.focus(); const v = el.value; el.value = ""; el.value = v; }
        }, 260);
      });
    }
  };

  V._treeState = { alloc, getSet, TREE_BY_ID, CLASS_TREES };
})();
