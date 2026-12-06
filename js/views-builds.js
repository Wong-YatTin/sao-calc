/* ============================================================
   views-builds — 社群配裝（官方 builds API 的靜態快照）
   資料：window.SAO_BUILDS（由 build-builds.mjs 產生）
   裝備中文名只喺有對照表時顯示，冇就用返 API 嘅法文原名。
   ============================================================ */
(function () {
  "use strict";
  const L = window.Lib;
  const V = (window.Views = window.Views || {});

  const TX = {
    zh: {
      title: "社群配裝",
      desc: "官方 API 的社群配裝快照。標題、說明、作者照錄原文；裝備中文名只喺有對照時顯示，其餘保留法文原名。",
      search: "搜尋標題、作者、標籤、裝備…",
      classAll: "全部職業",
      mode: "模式",
      floor: "樓層",
      sort: "排序",
      modeBoth: "通用",
      modePve: "PvE",
      modePvp: "PvP",
      unset: "未標示",
      sortLatest: "最近更新",
      sortFloor: "樓層",
      sortTitle: "標題",
      author: "作者",
      equipment: "裝備",
      talents: "天賦",
      tags: "標籤",
      noDesc: "作者未填寫說明。",
      noEquip: "未填裝備。",
      noTalents: "未配置天賦。",
      empty: "冇符合條件嘅配裝。",
      snapshot: "資料快照",
      official: "官方頁面",
      showing: "顯示",
      of: "／",
      builds: "個配裝",
      reset: "重設",
      nodes: "個節點",
      more: "件",
      gear: "裝備",
      skillTree: "技能樹",
      treeBonuses: "天賦加成",
      pointsSpent: "已投入點數",
      description: "說明",
      levelMin: "最低等級",
      classLabel: "職業",
      groupArmor: "防具",
      groupWeapons: "武器",
      groupAccessories: "飾品",
      groupArtifacts: "神器",
    },
    en: {
      title: "Community Builds",
      desc: "Snapshot of the official API builds. Titles, notes and authors are kept as written; an item shows a Chinese name only when a translation exists, otherwise the original French name.",
      search: "Search title, author, tag, item…",
      classAll: "All classes",
      mode: "Mode",
      floor: "Floor",
      sort: "Sort",
      modeBoth: "Both",
      modePve: "PvE",
      modePvp: "PvP",
      unset: "Unset",
      sortLatest: "Recently updated",
      sortFloor: "Floor",
      sortTitle: "Title",
      author: "by",
      equipment: "Equipment",
      talents: "Talents",
      tags: "Tags",
      noDesc: "The author left no notes.",
      noEquip: "No equipment filled in.",
      noTalents: "No talents allocated.",
      empty: "No builds match these filters.",
      snapshot: "Snapshot",
      official: "Official page",
      showing: "Showing",
      of: "of",
      builds: "builds",
      reset: "Reset",
      nodes: "nodes",
      more: "more",
      gear: "Gear",
      skillTree: "Skill tree",
      treeBonuses: "Tree bonuses",
      pointsSpent: "points spent",
      description: "Description",
      levelMin: "Min level",
      classLabel: "Class",
      groupArmor: "Armor",
      groupWeapons: "Weapons",
      groupAccessories: "Accessories",
      groupArtifacts: "Artifacts",
    },
  };
  const T = (k) => (L.isZh() ? TX.zh : TX.en)[k] || k;
  const isZh = () => L.isZh();

  const st = { q: "", cls: "", mode: "", floor: "", sort: "latest" };
  window.ViewState = window.ViewState || {};
  window.ViewState.builds = st;

  /* ---------- 資料索引（只做一次） ---------- */
  let IDX = null;
  function index() {
    if (IDX) return IDX;
    const eq = new Map();
    for (const arr of Object.values(window.SAO_EQUIPMENT || {})) {
      for (const it of arr) if (it && it.key && !eq.has(it.key)) eq.set(it.key, it);
    }
    const trees = new Map();
    const nodes = new Map();
    for (const t of window.SAO_TREES || []) {
      trees.set(t.id, t);
      for (const n of t.nodes || []) if (!nodes.has(n.id)) nodes.set(n.id, n);
    }
    IDX = { eq, trees, nodes };
    return IDX;
  }

  function builds() {
    return (window.SAO_BUILDS && window.SAO_BUILDS.items) || [];
  }

  function refKey(v) {
    return String(v || "");
  }

  function eqEntry(key) {
    const k = refKey(key);
    const ix = index();
    return ix.eq.get(k) || (window.SAO_BUILDS.refs || {})[k] || { key: k, name: k };
  }

  /* 顯示名：有中文對照就用中文，冇就用返法文原名 */
  function eqName(entry) {
    const info = L.itemNameInfo("eq", entry);
    const name = isZh() ? info.zh : info.en;
    return { name: L.glyphHtml(name), orig: name !== info.orig ? info.orig : "" };
  }

  function iconHtml(item, small) {
    const info = L.itemIconInfo("eq", item);
    const alt = L.esc(L.glyphText((item && item.name) || ""));
    const cls = "item-icon" + (small ? " small" : "");
    if (info.type === "image") {
      return `<span class="${cls}"><img src="${L.esc(info.url)}" alt="${alt}" loading="lazy"></span>`;
    }
    if (info.type === "sprite") {
      return `<span class="${cls} sprite" style="${L.spriteStyle(info, small ? 32 : 64)}" title="${alt}" role="img" aria-label="${alt}"></span>`;
    }
    if (info.type === "render") {
      return `<span class="${cls}" data-render-stem="${L.esc(info.stem)}" data-render-size="${small ? 32 : 64}" title="${alt}" role="img" aria-label="${alt}"></span>`;
    }
    const mat = String((item && item.material) || "").replace(/_/g, " ").slice(0, 14) || "?";
    return `<span class="item-icon fallback${small ? " small" : ""}" title="${alt}">${L.esc(mat)}</span>`;
  }

  function tierBadge(t) {
    return t ? `<span class="badge tier">${L.esc(t)}</span>` : "";
  }
  function rarityBadge(r) {
    if (!r) return "";
    const d = L.eqRarity(r);
    return `<span class="badge" style="background:${d.color};color:#1a0b2e">${L.esc(isZh() ? d.zh : d.en)}</span>`;
  }

  const MODE_LABEL = { both: "modeBoth", pve: "modePve", pvp: "modePvp" };
  function modeLabel(m) {
    return m ? L.esc(T(MODE_LABEL[m] || "unset")) : T("unset");
  }
  function floorLabel(f) {
    return f ? "F" + L.esc(String(f)) : T("unset");
  }
  function dateLabel(s) {
    if (!s) return "";
    const d = new Date(s);
    return Number.isNaN(d.getTime()) ? "" : d.toISOString().slice(0, 10);
  }

  const DATE = (b) => dateLabel(b.updatedAt || b.createdAt);

  /* ---------- 篩選 / 排序 ---------- */
  function matches(b, ix) {
    if (st.cls && b.classId !== st.cls) return false;
    if (st.mode !== "" && String(b.mode || "") !== st.mode) return false;
    if (st.floor !== "" && String(b.floor || "") !== st.floor) return false;
    if (st.q) {
      const q = L.norm(st.q);
      const text = L.norm([
        b.title, b.description, b.author && b.author.name,
        (b.tags || []).join(" "),
      ].join(" "));
      if (text.includes(q)) return true;
      const names = Object.keys(b.equipment || {}).map((k) => {
        if (!b.equipment[k]) return "";
        const e = eqEntry(b.equipment[k]);
        const n = L.itemNameInfo("eq", e);
        return [n.zh, n.en, n.orig].join(" ");
      }).join(" ");
      if (!L.norm(names).includes(q)) return false;
    }
    return true;
  }

  function sortBuilds(rows) {
    const s = st.sort;
    const arr = rows.slice();
    if (s === "floor") arr.sort((a, b) => (a.floor || 99) - (b.floor || 99) || a.id - b.id);
    else if (s === "title") arr.sort((a, b) => String(a.title || "").localeCompare(String(b.title || ""), isZh() ? "zh-Hant" : "en"));
    else arr.sort((a, b) => String(b.updatedAt || b.createdAt || "").localeCompare(String(a.updatedAt || a.createdAt || "")));
    return arr;
  }

  /* ---------- 卡片 ---------- */
  const CARD_SLOTS = ["mainhand", "offhand", "helmet", "chestplate", "leggings", "boots", "amulet", "ring1"];

  function cardIcons(b) {
    const eq = b.equipment || {};
    const keys = CARD_SLOTS.map((s) => eq[s]).filter(Boolean);
    for (const k of Object.keys(eq)) {
      if (keys.length >= 8) break;
      if (eq[k] && !keys.includes(eq[k])) keys.push(eq[k]);
    }
    if (!keys.length) return "";
    const shown = keys.slice(0, 7);
    const rest = keys.length - shown.length;
    return `<div class="build-icons">${shown.map((k) => iconHtml(eqEntry(k), true)).join("")}` +
      (rest > 0 ? `<span class="build-more">+${rest}</span>` : "") + `</div>`;
  }

  function card(b) {
    const tags = (b.tags || []).filter(Boolean);
    const desc = String(b.description || "").trim();
    return `<article class="build-card c-${L.esc(b.classId || "none")}" tabindex="0" role="button" data-build="${b.id}">
      <div class="build-card-top">
        <span class="build-class c-${L.esc(b.classId || "none")}">${L.esc(L.className(b.classId || ""))}</span>
        <span class="build-floor">${floorLabel(b.floor)}</span>
        <span class="build-mode">${modeLabel(b.mode)}</span>
      </div>
      <h3>${L.esc(b.title || ("#" + b.id))}</h3>
      <p class="build-author">${T("author")} ${L.esc((b.author && b.author.name) || "—")}${DATE(b) ? " · " + DATE(b) : ""}</p>
      <p class="build-excerpt${desc ? "" : " muted"}">${desc ? L.esc(desc) : T("noDesc")}</p>
      ${cardIcons(b)}
      ${tags.length ? `<div class="build-tags">${tags.slice(0, 6).map((t) => `<span class="build-tag">${L.esc(t)}</span>`).join("")}${tags.length > 6 ? `<span class="build-tag muted">+${tags.length - 6}</span>` : ""}</div>` : ""}
    </article>`;
  }

  /* ---------- 詳情：Gear / Skill tree 雙欄（參考官方 builds 頁） ---------- */
  const GROUP_ORDER = ["armor", "weapons", "accessories", "artifacts"];
  const GROUP_LABEL = {
    armor: "groupArmor", weapons: "groupWeapons",
    accessories: "groupAccessories", artifacts: "groupArtifacts",
  };

  /* 裝備 lore 逐行（去色碼），用嚟做 tooltip */
  function loreLines(item) {
    let lines = [];
    if (item && item.tip && Array.isArray(item.tip.lore)) lines = item.tip.lore;
    else if (item && Array.isArray(item.lore)) lines = item.lore;
    else if (item && typeof item.lore === "string") lines = item.lore.split("\n");
    return lines.map((x) => String(x || "").replace(/§./g, "").trim()).filter(Boolean);
  }

  function slotCell(slot, item) {
    const n = eqName(item);
    const plain = L.glyphText(n.name) || n.name;
    const rar = item && item.rarity ? L.eqRarity(item.rarity) : null;
    const rc = rar ? rar.color : "var(--line-str)";
    const tip = [plain].concat(loreLines(item)).join("\n");
    const tg = V._helpers && V._helpers.tierBadge ? V._helpers.tierBadge(item && item.tier) : `<span class="muted">—</span>`;
    const rg = V._helpers && V._helpers.eqRarityBadge ? V._helpers.eqRarityBadge(item && item.rarity) : `<span class="muted">—</span>`;
    return `<div class="bd-slot" style="--rc:${L.esc(rc)}" title="${L.esc(tip)}">
      <span class="bd-frame">${iconHtml(item, false)}</span>
      <span class="bd-item-name">${L.esc(plain)}</span>
      <span class="bd-slot-name">${L.esc(L.slotName(slot.id))}</span>
      <span class="bd-tier">${tg}</span>
      <span class="bd-rarity">${rg}</span>
    </div>`;
  }

  function gearPanel(b) {
    const eq = b.equipment || {};
    const slots = (window.SAO_META && window.SAO_META.slots) || [];
    const groups = new Map();
    let count = 0;
    for (const s of slots) {
      const key = eq[s.id];
      if (!key) continue;
      const g = s.group || "armor";
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g).push(slotCell(s, eqEntry(key)));
      count++;
    }
    const order = GROUP_ORDER.filter((g) => groups.has(g))
      .concat([...groups.keys()].filter((g) => !GROUP_ORDER.includes(g)));
    const body = order.map((g) => `<div class="bd-group">
        <h4>${T(GROUP_LABEL[g] || "gear")}</h4>
        <div class="bd-slots">${groups.get(g).join("")}</div>
      </div>`).join("");
    return {
      html: body || `<p class="muted">${T("noEquip")}</p>`,
      count,
    };
  }

  /* 只畫有分配嘅節點（加已分配節點之間嘅連線），避免 95 個節點嘅整棵樹縮到睇唔到 */
  function svgTree(tree, ids) {
    const byId = new Map((tree.nodes || []).map((n) => [n.id, n]));
    const alloc = new Set(ids);
    const picked = ids.map((id) => byId.get(id)).filter(Boolean);
    if (!picked.length) return "";
    const parents = new Map();
    for (const l of tree.links || []) {
      if (!parents.has(l.child)) parents.set(l.child, []);
      const arr = parents.get(l.child);
      if (!arr.includes(l.parent)) arr.push(l.parent);
    }
    const px = picked.map((n) => n.x);
    const py = picked.map((n) => -n.y);
    const PAD = 120;
    const minx = Math.min(...px) - PAD;
    const miny = Math.min(...py) - PAD;
    const w = Math.max(Math.max(...px) + PAD - minx, 260);
    const h = Math.max(Math.max(...py) + PAD - miny, 260);
    const R = 16;
    const out = [];
    const seen = new Set();
    for (const n of picked) {
      for (const p of parents.get(n.id) || []) {
        const pn = byId.get(p);
        if (!pn || !alloc.has(p)) continue;
        const k = p + "|" + n.id;
        if (seen.has(k)) continue;
        seen.add(k);
        out.push(`<line class="bd-lk" x1="${pn.x}" y1="${-pn.y}" x2="${n.x}" y2="${-n.y}"/>`);
      }
    }
    for (const n of picked) {
      const skill = n.type === "SKILL_UNLOCK";
      const name = L.nodeName(n) || n.id;
      const label = name.length > 14 ? name.slice(0, 13) + "…" : name;
      const desc = L.nodeDesc(n);
      out.push(`<g class="bd-nd${skill ? " sk" : ""}"><title>${L.esc(name + (desc ? "\n\n" + desc : ""))}</title>` +
        `<circle cx="${n.x}" cy="${-n.y}" r="${R}"/>` +
        `<text x="${n.x}" y="${-n.y + R + 13}">${L.esc(label)}</text></g>`);
    }
    return `<svg class="bd-svg" viewBox="${minx} ${miny} ${w} ${h}" preserveAspectRatio="xMidYMid meet" role="img">${out.join("")}</svg>`;
  }

  function skillPanel(b) {
    const ix = index();
    const blocks = [];
    let totalPts = 0;
    let totalNodes = 0;
    for (const [treeId, ids] of Object.entries(b.trees || {})) {
      if (!ids || !ids.length) continue;
      const tree = ix.trees.get(treeId);
      if (!tree) continue;
      const byId = new Map((tree.nodes || []).map((n) => [n.id, n]));
      let pts = 0;
      for (const id of ids) {
        const n = byId.get(id);
        pts += (n && n.competence && n.competence.levelUpCost) || 1;
      }
      totalPts += pts;
      totalNodes += ids.length;
      const bonus = L.treeStatMap(tree, new Set(ids));
      const bonusHtml = bonus && bonus.size
        ? `<ul class="bd-bonus">${[...bonus.values()].map((x) =>
            `<li><span>${L.esc(L.statName(x.info))}</span><b>${L.fmtSigned(x.value)}</b></li>`).join("")}</ul>`
        : "";
      blocks.push(`<div class="bd-tree">
        <div class="bd-tree-head">
          <b>${L.esc(L.treeName(tree))}</b>
          <span class="muted">${ids.length} ${T("nodes")} · ${pts} ${T("pointsSpent")}</span>
        </div>
        <div class="bd-canvas">${svgTree(tree, ids)}</div>
        ${bonusHtml}
      </div>`);
    }
    return {
      html: blocks.join("") || `<p class="muted">${T("noTalents")}</p>`,
      pts: totalPts,
      nodes: totalNodes,
    };
  }

  function closeDetail() {
    document.querySelectorAll(".bd-modal").forEach((el) => el.remove());
    document.body.style.overflow = "";
  }

  function openDetail(b) {
    const tags = (b.tags || []).filter(Boolean);
    const desc = String(b.description || "").trim();
    const gear = gearPanel(b);
    const sk = skillPanel(b);
    let h = `<div class="build-detail bd-detail">
      <div class="detail-head">
        <span class="build-emblem c-${L.esc(b.classId || "none")}">${L.esc(L.className(b.classId || "").slice(0, 1))}</span>
        <div>
          <h2>${L.esc(b.title || ("#" + b.id))}</h2>
          <div class="detail-meta">
            <span>${L.esc(L.className(b.classId || ""))}</span><span>·</span>
            <span>${modeLabel(b.mode)}</span><span>·</span>
            <span>${floorLabel(b.floor)}</span><span>·</span>
            <span>${L.esc((b.author && b.author.name) || "—")}</span>
            ${DATE(b) ? `<span>·</span><span>${DATE(b)}</span>` : ""}
          </div>
          ${tags.length ? `<div class="build-tags bd-tags">` +
            tags.map((t) => `<span class="build-tag">${L.esc(t)}</span>`).join("") + `</div>` : ""}
        </div>
      </div>
      ${desc ? `<p class="build-desc">${L.esc(desc)}</p>` : ""}

      <div class="bd-two">
        <section class="bd-panel">
          <div class="bd-head"><h3>${T("gear")}</h3><span class="bd-count">${gear.count}</span></div>
          <div class="bd-body">${gear.html}</div>
        </section>
        <section class="bd-panel">
          <div class="bd-head"><h3>${T("skillTree")}</h3><span class="bd-count">${sk.pts} ${T("pointsSpent")}</span></div>
          <div class="bd-body">${sk.html}</div>
        </section>
      </div>

      <p class="build-src">${T("snapshot")} ${L.esc(window.SAO_BUILDS.snapshot || "—")} · Build #${b.id} ·
        <a href="https://saominecraft.com/us/builds/${b.id}" target="_blank" rel="noopener noreferrer">${T("official")}</a></p>
    </div>`;

    closeDetail();
    const wrap = document.createElement("div");
    wrap.className = "bd-modal";
    wrap.innerHTML = `<div class="bd-modal-back"></div>
      <div class="bd-modal-panel" role="dialog" aria-modal="true" aria-label="${L.esc(b.title || "Build")}">
        <button type="button" class="bd-modal-close" aria-label="Close">✕</button>
        <div class="bd-modal-body">${h}</div>
      </div>`;
    document.body.appendChild(wrap);
    document.body.style.overflow = "hidden";
    const close = () => {
      wrap.remove();
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    const onKey = (ev) => { if (ev.key === "Escape") close(); };
    wrap.querySelector(".bd-modal-back").addEventListener("click", close);
    wrap.querySelector(".bd-modal-close").addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    wrap.querySelector(".bd-modal-close").focus();
  }

  /* ---------- 頁面 ---------- */
  function classes() {
    return (window.SAO_META && window.SAO_META.classes) || [];
  }

  function classChips() {
    const items = classes().map((c) =>
      `<button type="button" class="chip${st.cls === c.id ? " on" : ""}" data-cls="${L.esc(c.id)}">${L.esc(L.className(c.id))}</button>`
    ).join("");
    return `<div class="chips" id="bd-classes"><button type="button" class="chip${st.cls ? "" : " on"}" data-cls="">${T("classAll")}</button>${items}</div>`;
  }

  function select(id, label, value, opts) {
    return `<div class="field"><label for="${id}">${label}</label>
      <select id="${id}">${opts.map((o) => `<option value="${L.esc(o.v)}"${o.v === value ? " selected" : ""}>${L.esc(o.l)}</option>`).join("")}</select></div>`;
  }

  V.builds = function () {
    const all = builds();
    const ix = index();
    let rows = all.filter((b) => matches(b, ix));
    rows = sortBuilds(rows);

    const modes = [...new Set(all.map((b) => String(b.mode || "")))];
    const floors = [...new Set(all.map((b) => String(b.floor || "")))]
      .sort((a, b) => (a ? Number(a) : 99) - (b ? Number(b) : 99));

    const modeOpts = [{ v: "", l: isZh() ? "全部模式" : "All modes" }]
      .concat(modes.map((m) => ({ v: m, l: m ? T(MODE_LABEL[m] || "unset") : T("unset") })));
    const floorOpts = [{ v: "", l: isZh() ? "全部樓層" : "All floors" }]
      .concat(floors.map((f) => ({ v: f, l: f ? "F" + f : T("unset") })));
    const sortOpts = [
      { v: "latest", l: T("sortLatest") },
      { v: "floor", l: T("sortFloor") },
      { v: "title", l: T("sortTitle") },
    ];

    return `<div class="builds-page">
      <div class="view-head">
        <h1>${T("title")}</h1>
        <p>${T("desc")}</p>
      </div>

      <div class="panel toolbar builds-toolbar">
        <div class="toolbar-fields">
          <div class="field grow"><label for="bd-q">${L.t("search")}</label>
            <input type="search" id="bd-q" value="${L.esc(st.q)}" placeholder="${L.esc(T("search"))}"></div>
          ${select("bd-mode", T("mode"), st.mode, modeOpts)}
          ${select("bd-floor", T("floor"), st.floor, floorOpts)}
          ${select("bd-sort", T("sort"), st.sort, sortOpts)}
          <div class="field"><label>&nbsp;</label><button class="btn sub" id="bd-reset" type="button">${T("reset")}</button></div>
        </div>
        <div class="builds-classrow"><span class="filter-label">${L.t("class")}</span>${classChips()}</div>
      </div>

      <p class="count-line">${T("showing")} <b>${rows.length}</b> / <b>${all.length}</b> ${T("builds")} · ${T("snapshot")} ${L.esc(window.SAO_BUILDS.snapshot || "—")}</p>

      ${rows.length ? `<div class="build-grid">${rows.map(card).join("")}</div>` : `<div class="panel empty">${T("empty")}</div>`}
    </div>`;
  };

  V.bindBuilds = function (root, rerender) {
    const q = root.querySelector("#bd-q");
    if (q) {
      let timer;
      q.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          st.q = q.value;
          rerender();
          const next = document.querySelector("#bd-q");
          if (next) {
            next.focus();
            next.setSelectionRange(next.value.length, next.value.length);
          }
        }, 240);
      });
    }
    root.querySelectorAll("#bd-classes [data-cls]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.cls = btn.dataset.cls || "";
        rerender();
      });
    });
    const bind = (id, key) => {
      const el = root.querySelector(id);
      if (el) el.addEventListener("change", () => { st[key] = el.value; rerender(); });
    };
    bind("#bd-mode", "mode");
    bind("#bd-floor", "floor");
    bind("#bd-sort", "sort");
    const rs = root.querySelector("#bd-reset");
    if (rs) rs.addEventListener("click", () => {
      st.q = ""; st.cls = ""; st.mode = ""; st.floor = ""; st.sort = "latest";
      rerender();
    });

    const open = (id) => {
      const b = builds().find((x) => String(x.id) === String(id));
      if (b) openDetail(b);
    };
    root.querySelectorAll("[data-build]").forEach((el) => {
      el.addEventListener("click", () => open(el.dataset.build));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(el.dataset.build); }
      });
    });
  };
})();
