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

  /* ---------- 詳情 ---------- */
  function eqRows(b) {
    const eq = b.equipment || {};
    const slots = (window.SAO_META && window.SAO_META.slots) || [];
    const rows = [];
    for (const s of slots) {
      const key = eq[s.id];
      if (!key) continue;
      const item = eqEntry(key);
      const n = eqName(item);
      rows.push(`<div class="build-eq-row">
        <span class="build-slot">${L.esc(L.slotName(s.id))}</span>
        ${iconHtml(item, true)}
        <span class="build-eq-name">${n.name}${n.orig ? `<span class="build-orig">${L.esc(n.orig)}</span>` : ""}</span>
        <span class="build-eq-badges">${tierBadge(item.tier)} ${rarityBadge(item.rarity)}</span>
      </div>`);
    }
    return rows.join("");
  }

  function treeBlocks(b) {
    const ix = index();
    const out = [];
    for (const [treeId, nodeIds] of Object.entries(b.trees || {})) {
      if (!nodeIds || !nodeIds.length) continue;
      const tree = ix.trees.get(treeId);
      const label = tree ? L.treeName(tree) : treeId;
      const chips = nodeIds.map((id) => {
        const n = (tree && (tree.nodes || []).find((x) => x.id === id)) || ix.nodes.get(id) || { id };
        return `<span class="build-node">${L.esc(L.nodeName(n))}</span>`;
      }).join("");
      out.push(`<div class="build-tree">
        <div class="build-tree-head"><b>${L.esc(label)}</b><span class="muted">${nodeIds.length} ${T("nodes")}</span></div>
        <div class="build-nodes">${chips}</div>
      </div>`);
    }
    return out.join("");
  }

  function openDetail(b) {
    const tags = (b.tags || []).filter(Boolean);
    const desc = String(b.description || "").trim();
    const eqHtml = eqRows(b);
    const treeHtml = treeBlocks(b);
    let h = `<div class="build-detail">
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
        </div>
      </div>
      <p class="build-desc${desc ? "" : " muted"}">${desc ? L.esc(desc) : T("noDesc")}</p>`;

    h += `<h3 class="sec">${T("equipment")}</h3>`;
    h += eqHtml ? `<div class="build-eq">${eqHtml}</div>` : `<p class="muted">${T("noEquip")}</p>`;

    h += `<h3 class="sec">${T("talents")}</h3>`;
    h += treeHtml || `<p class="muted">${T("noTalents")}</p>`;

    if (tags.length) {
      h += `<h3 class="sec">${T("tags")}</h3><div class="build-tags">` +
        tags.map((t) => `<span class="build-tag">${L.esc(t)}</span>`).join("") + `</div>`;
    }

    h += `<p class="build-src">${T("snapshot")} ${L.esc(window.SAO_BUILDS.snapshot || "—")} · Build #${b.id} ·
      <a href="https://saominecraft.com/us/builds/${b.id}" target="_blank" rel="noopener noreferrer">${T("official")}</a></p>
      </div>`;

    if (window.SkinDetail && window.SkinDetail.open) window.SkinDetail.open(h);
    else L.openModal(h);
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
