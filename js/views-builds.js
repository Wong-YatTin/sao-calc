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
      fit: "全覽",
      nodes: "個節點",
      more: "件",
      gear: "裝備",
      skillTree: "技能樹",
      treeBonuses: "天賦加成",
      pointsSpent: "已投入點數",
      totalEquip: "屬性合計",
      colStat: "屬性",
      colEquip: "裝備",
      colSet: "套裝",
      colTree: "天賦",
      colTotal: "合計",
      statCount: "項屬性",
      tipPieces: "件",
      tipMore: "其他",
      tipOfStat: "佔此屬性",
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
      fit: "Fit",
      nodes: "nodes",
      more: "more",
      gear: "Gear",
      skillTree: "Skill tree",
      treeBonuses: "Tree bonuses",
      pointsSpent: "points spent",
      totalEquip: "Total stats",
      colStat: "Stat",
      colEquip: "Gear",
      colSet: "Set",
      colTree: "Tree",
      colTotal: "Total",
      statCount: "stats",
      tipPieces: "items",
      tipMore: "other",
      tipOfStat: "of this stat",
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

  /* 裝備屬性：同 planner 完全相同嘅來源（parseTooltipLore + [n] 套裝加成） */
  function tooltipLoreLines(item) {
    let lines = [];
    if (item && item.tip && Array.isArray(item.tip.lore)) lines = item.tip.lore;
    else if (item && Array.isArray(item.lore)) lines = item.lore;
    else if (item && typeof item.lore === "string") lines = item.lore.split("\n");
    return lines.map((x) => String(x || "").replace(/§./g, "").trim()).filter(Boolean);
  }

  function setContinuations(item) {
    const out = [];
    const contRe = /^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:%)?(?:\/s)?\s+\S/;
    let curSetAt = 0;
    for (const line of tooltipLoreLines(item)) {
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

  function bonusOfStat(s) {
    const meta = (window.I18N.STAT_FR || {})[s.fr] || (window.I18N.STAT_EN || {})[s.en] || {};
    return {
      setAt: s.setAt,
      key: s.key.replace(/ \(set\)$/, ""),
      en: s.en, zh: s.zh, fr: s.fr,
      raw: s.raw, value: s.value, unit: s.unit || meta.unit || "",
    };
  }

  function itemLabel(it) {
    const n = eqName(it);
    return L.glyphText(n.name) || n.name;
  }

  function statAggregateOf(items) {
    const map = new Map();
    for (const it of items) {
      for (const s of L.parseTooltipLore(it).stats) {
        if (s.value == null || s.setAt) continue;
        const cur = map.get(s.key) || { info: { en: s.en, zh: s.zh }, value: 0, units: new Set(), count: 0, list: [] };
        cur.value += s.value;
        if (s.unit) cur.units.add(s.unit);
        cur.count++;
        cur.list.push({ name: itemLabel(it), value: s.value, unit: s.unit || "" });
        map.set(s.key, cur);
      }
    }
    return map;
  }

  function setGroupsOf(items) {
    const map = new Map();
    for (const it of items) {
      const si = L.itemSetInfo(it);
      if (!si.name) continue;
      const k = L.norm(si.name);
      let g = map.get(k);
      if (!g) { g = { name: si.name, count: 0, bonuses: new Map() }; map.set(k, g); }
      g.count++;
      for (const b of si.bonuses.concat(setContinuations(it).map(bonusOfStat))) {
        const sig = `${b.setAt}|${b.key}|${b.raw}`;
        if (!g.bonuses.has(sig)) g.bonuses.set(sig, b);
      }
    }
    return map;
  }

  function setAggregateOf(groups) {
    const map = new Map();
    for (const g of groups.values()) {
      for (const b of g.bonuses.values()) {
        if (b.value == null || g.count < b.setAt) continue;
        const cur = map.get(b.key) || { info: { en: b.en, zh: b.zh }, value: 0, units: new Set(), count: 0, list: [] };
        cur.value += b.value;
        if (b.unit) cur.units.add(b.unit);
        cur.count++;
        cur.list.push({ name: `${g.name} (${b.setAt})`, value: b.value, unit: b.unit || "" });
        map.set(b.key, cur);
      }
    }
    return map;
  }

  /* 天賦加成：同 #/trees 同一套 treeStatMap 規則，但保留每個節點嘅貢獻 */
  function treeAggregateOf(b) {
    const ix = index();
    const map = new Map();
    for (const [treeId, ids] of Object.entries((b && b.trees) || {})) {
      if (!ids || !ids.length) continue;
      const tree = ix.trees.get(treeId);
      if (!tree) continue;
      const alloc = new Set(ids);
      const treeName = L.treeName(tree);
      for (const n of tree.nodes || []) {
        if (!alloc.has(n.id)) continue;
        for (const s of n.stats || []) {
          const info = L.treeStatInfo(s.stat);
          if (!info) continue;
          const canon = L.norm(info.zh || info.en);
          const cur = map.get(canon) || { info, value: 0, count: 0, list: [] };
          cur.value += s.value;
          cur.count++;
          cur.list.push({ name: `${L.nodeName(n)} · ${treeName}`, value: s.value, unit: "" });
          map.set(canon, cur);
        }
      }
    }
    return map;
  }

  function totalsHtml(b, items) {
    const eq = statAggregateOf(items);
    const set = setAggregateOf(setGroupsOf(items));
    const tr = treeAggregateOf(b);
    if (!eq.size && !set.size && !tr.size) return "";

    /* 三個來源用顯示名做正規化 key，同一屬性才可以合併埋一齊 */
    const merged = new Map();
    const add = (src, key, e) => {
      const info = e.info || { en: key, zh: key };
      const canon = L.norm(info.zh || info.en || key);
      let m = merged.get(canon);
      if (!m) {
        m = { info, eq: 0, set: 0, tree: 0, units: new Set(), count: { eq: 0, set: 0, tree: 0 }, list: { eq: [], set: [], tree: [] } };
        merged.set(canon, m);
      }
      if (!m.info.zh && info.zh) m.info = info;
      m[src] += e.value || 0;
      m.count[src] += e.count || 0;
      for (const u of e.units || []) m.units.add(u);
      for (const x of e.list || []) m.list[src].push(x);
    };
    for (const [k, e] of eq) add("eq", k, e);
    for (const [k, e] of set) add("set", k, e);
    for (const [k, e] of tr) add("tree", k, e);

    const game = L.gameStatLabels() || [];
    const order = new Map();
    game.forEach((g, i) => {
      order.set(L.norm(g.zh), i);
      order.set(L.norm(g.en), i);
    });
    const unitBy = new Map();
    for (const g of game) {
      unitBy.set(L.norm(g.zh), g.unit || "");
      unitBy.set(L.norm(g.en), g.unit || "");
    }
    const infoBy = new Map();
    for (const g of game) {
      infoBy.set(L.norm(g.zh), { en: g.en, zh: g.zh });
      infoBy.set(L.norm(g.en), { en: g.en, zh: g.zh });
    }

    const keys = [...merged.keys()];
    keys.sort((a, z) => {
      const ai = order.has(a) ? order.get(a) : 1e9;
      const zi = order.has(z) ? order.get(z) : 1e9;
      if (ai !== zi) return ai - zi;
      const ad = merged.get(a), zd = merged.get(z);
      return Math.abs(zd.eq + zd.set + zd.tree) - Math.abs(ad.eq + ad.set + ad.tree);
    });

    const cards = keys.map((k) => {
      const m = merged.get(k);
      const info = m.info || infoBy.get(k) || { en: k, zh: k };
      const unit = [...m.units][0] || unitBy.get(k) || "";
      const total = m.eq + m.set + m.tree;
      const cls = total > 0 ? "pos" : total < 0 ? "neg" : "";
      const parts = [
        ["eq", m.eq, T("colEquip")],
        ["set", m.set, T("colSet")],
        ["tree", m.tree, T("colTree")],
      ].filter((x) => x[1]);
      /* hover 明細：逐個顏色段只列該來源；tooltip 內容餵畀 openDetail 的自製 .bd-tip */
      const srcName = { eq: T("colEquip"), set: T("colSet"), tree: T("colTree") };
      const srcRows = (sk) => {
        const arr = (m.list && m.list[sk]) || [];
        /* 同名來源合併，例如同一天賦樹幾個節點都加同一屬性 */
        const grp = new Map();
        for (const x of arr) {
          const gk = x.name + "|" + (x.unit || "");
          const cur = grp.get(gk) || { name: x.name, value: 0, unit: x.unit || "", n: 0 };
          cur.value += x.value;
          cur.n++;
          grp.set(gk, cur);
        }
        return [...grp.values()].sort((a, b) => Math.abs(b.value) - Math.abs(a.value));
      };
      const src = parts.map(([s0, v, label]) =>
        `<span class="${s0}">${label} <b>${L.fmtSigned(v)}${L.esc(unit)}</b></span>`).join("");
      const sumAbs = parts.reduce((s, x) => s + Math.abs(x[1]), 0);
      const segs = parts.map(([sk, v]) => {
        const rows = srcRows(sk);
        const tipData = {
          src: sk,
          label: srcName[sk],
          stat: L.statName(info),
          count: rows.reduce((n, r) => n + r.n, 0),
          total: `${L.fmtSigned(v)}${unit}`,
          share: ((Math.abs(v) / sumAbs) * 100).toFixed(1) + "%",
          rows: rows.slice(0, 8).map((r) => [r.name, `${L.fmtSigned(r.value)}${r.unit}`, r.n]),
          more: Math.max(0, rows.length - 8),
        };
        const aria = `${L.statName(info)} · ${srcName[sk]} ${L.fmtSigned(v)}${unit}`;
        return `<i class="${sk}" tabindex="0" role="button" aria-label="${L.esc(aria)}"` +
          ` data-bdtip="${L.esc(JSON.stringify(tipData))}"` +
          ` style="width:${((Math.abs(v) / sumAbs) * 100).toFixed(1)}%"></i>`;
      }).join("");
      const bar = sumAbs ? `<div class="bd-tot-bar">${segs}</div>` : "";
      return `<div class="bd-tot-card">
        <div class="bd-tot-top"><span class="bd-tot-name">${L.esc(L.statName(info))}</span>
          <b class="bd-tot-val ${cls}">${total ? L.fmtSigned(total) : "0"}${L.esc(unit)}</b></div>
        ${bar}
        <div class="bd-tot-src">${src}</div>
      </div>`;
    }).join("");

    return `<div class="bd-gear-total">
      <div class="bd-tot-head">
        <h4>${T("totalEquip")}<span class="bd-tot-count">${keys.length} ${T("statCount")}</span></h4>
        <div class="bd-legend">
          <span class="eq"><i></i>${T("colEquip")}</span>
          <span class="set"><i></i>${T("colSet")}</span>
          <span class="tree"><i></i>${T("colTree")}</span>
        </div>
      </div>
      <div class="bd-tot-grid">${cards}</div>
    </div>`;
  }

  function slotCell(slot, item) {
    const n = eqName(item);
    const plain = L.glyphText(n.name) || n.name;
    const rar = item && item.rarity ? L.eqRarity(item.rarity) : null;
    const rc = rar ? rar.color : "var(--line-str)";
    const tip = [plain].concat(loreLines(item)).join("\n");
    const st = item ? L.parseTooltipLore(item).stats.filter((x) => x.value != null && !x.setAt) : [];
    const statsHtml = st.length
      ? `<span class="bd-slot-stats">${st.map((s) =>
          `<span class="bd-gstat">${L.esc(L.statName(s))} <b>${L.fmtSigned(s.value)}${L.esc(s.unit || "")}</b></span>`).join("")}</span>`
      : "";
    /* 4 項屬性以上：圖示在左、名稱＋屬性在右嘅闊卡（闊高相等，保持正方形） */
    const wide = st.length >= 4 ? " wide" : "";
    return `<div class="bd-slot${wide}" style="--rc:${L.esc(rc)}" title="${L.esc(tip)}">
      <span class="bd-frame">${iconHtml(item, false)}</span>
      <span class="bd-info">
        <span class="bd-item-name">${L.esc(plain)}</span>
        ${statsHtml}
        <span class="bd-slot-name">${L.esc(L.slotName(slot.id))}</span>
      </span>
    </div>`;
  }

  function gearPanel(b) {
    const eq = b.equipment || {};
    const slots = (window.SAO_META && window.SAO_META.slots) || [];
    const groups = new Map();
    const items = [];
    let count = 0;
    for (const s of slots) {
      const key = eq[s.id];
      if (!key) continue;
      const item = eqEntry(key);
      items.push(item);
      const g = s.group || "armor";
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g).push(slotCell(s, item));
      count++;
    }
    const order = GROUP_ORDER.filter((g) => groups.has(g))
      .concat([...groups.keys()].filter((g) => !GROUP_ORDER.includes(g)));
    const body = order.map((g) => `<div class="bd-group">
        <h4>${T(GROUP_LABEL[g] || "gear")}</h4>
        <div class="bd-slots">${groups.get(g).join("")}</div>
      </div>`).join("");
    return {
      html: (body || `<p class="muted">${T("noEquip")}</p>`) + totalsHtml(b, items),
      count,
      totalEquip: Object.keys(eq || {}).length
    };
  }

  /* 直接沿用 #/trees (views-b.js) 的樹畫法：bounds/viewBox/tlink/tnode 結構 */
  function svgTree(tree, ids) {
    const nodes = tree.nodes || [];
    const links = tree.links || [];
    if (!nodes.length) return "";
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const alloc = new Set((ids || []).filter((id) => byId.has(id)));
    const statIds = new Set(nodes.filter((n) => n.type !== "SKILL_UNLOCK").map((n) => n.id));

    const VB_W = 1000, VB_H = 700;
    const bounds = (list) => {
      if (!list.length) return { minx: -100, miny: -100, maxx: 100, maxy: 100 };
      let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
      for (const n of list) {
        a = Math.min(a, n.x); c = Math.max(c, n.x);
        b = Math.min(b, -n.y); d = Math.max(d, -n.y);
      }
      return { minx: a, miny: b, maxx: c, maxy: d };
    };
    const bb = bounds(nodes.filter((n) => statIds.has(n.id)));
    const pad = 56;
    const w = Math.max(1, bb.maxx - bb.minx);
    const h = Math.max(1, bb.maxy - bb.miny);
    const k = Math.max(0.06, Math.min(Math.min((VB_W - pad * 2) / w, (VB_H - pad * 2) / h), 4));
    const tx = (VB_W - w * k) / 2 - bb.minx * k;
    const ty = (VB_H - h * k) / 2 - bb.miny * k;
    const inv = 1 / k;

    const linksSvg = links.map((l) => {
      if (!statIds.has(l.parent) || !statIds.has(l.child)) return "";
      const a = byId.get(l.parent), b = byId.get(l.child);
      if (!a || !b) return "";
      const on = alloc.has(l.parent) && alloc.has(l.child);
      return `<path class="tlink${on ? " on" : ""}" d="M${a.x} ${-a.y}L${b.x} ${-b.y}"/>`;
    }).join("");

    const nodesSvg = nodes.filter((n) => statIds.has(n.id)).map((n) => {
      const on = alloc.has(n.id);
      const cls = ["tnode", on ? "on" : "", n.type === "UNLOCK" ? "root" : "", n.type === "SKILL_UNLOCK" ? "skill" : ""].filter(Boolean).join(" ");
      const R = n.type === "UNLOCK" ? 24 : n.type === "SKILL_UNLOCK" ? 18 : 13;
      const showLabel = n.type === "SKILL_UNLOCK" || n.type === "UNLOCK" || on;
      const label = showLabel
        ? `<text y="${R + 15}" text-anchor="middle" font-size="13">${L.esc(L.nodeName(n))}</text>`
        : "";
      const name = L.nodeName(n) || n.id;
      const desc = L.nodeDesc(n);
      return `<g class="${cls}" data-node="${L.esc(n.id)}" data-x="${n.x}" data-y="${-n.y}" data-r="${R}" transform="translate(${n.x} ${-n.y}) scale(${inv.toFixed(4)})"><circle class="ring" r="${R}"></circle>${label}</g>`;
    }).join("");

    return `<div class="tree-canvas bd-tree-canvas">
      <svg class="bd-tsvg" viewBox="0 0 ${VB_W} ${VB_H}" preserveAspectRatio="xMidYMid meet">
        <g class="bd-world" data-tx="${tx.toFixed(2)}" data-ty="${ty.toFixed(2)}" data-k="${k.toFixed(4)}" transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${k.toFixed(4)})">
          <g class="tlinks" stroke-width="${(3 / k).toFixed(3)}">${linksSvg}</g>
          <g class="tnodes">${nodesSvg}</g>
        </g>
      </svg>
      <div class="bd-zoom">
        <button type="button" class="btn sub" data-bdzoom="out" title="-">−</button>
        <button type="button" class="btn sub" data-bdzoom="in" title="+">+</button>
        <button type="button" class="btn sub" data-bdzoom="fit">${T("fit")}</button>
      </div>
    </div>`;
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
      blocks.push({
        title: L.treeName(tree),
        meta: `${ids.length} ${T("nodes")} · ${pts} ${T("pointsSpent")}`,
        html: `<div class="bd-canvas">${svgTree(tree, ids)}</div>${bonusHtml}`,
      });
    }
    let html;
    if (!blocks.length) {
      html = `<p class="muted">${T("noTalents")}</p>`;
    } else if (blocks.length === 1) {
      const b0 = blocks[0];
      html = `<div class="bd-tree">
        <div class="bd-tree-head"><b>${L.esc(b0.title)}</b><span class="muted">${L.esc(b0.meta)}</span></div>
        ${b0.html}
      </div>`;
    } else {
      const tabs = blocks.map((x, i) =>
        `<button type="button" class="chip${i === 0 ? " on" : ""}" data-bdtab="${i}">${L.esc(x.title)}</button>`).join("");
      const panes = blocks.map((x, i) =>
        `<div class="bd-tree bd-tree-pane" data-bdpane="${i}"${i === 0 ? "" : " hidden"}>
          <div class="bd-tree-head"><b>${L.esc(x.title)}</b><span class="muted">${L.esc(x.meta)}</span></div>
          ${x.html}
        </div>`).join("");
      html = `<div class="bd-tree-tabs-wrap">
        <div class="chips bd-tree-tabs">${tabs}</div>
        ${panes}
      </div>`;
    }
    return {
      html,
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

      <div class="bd-stack">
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

    /* --- 共用 tooltip：貼住顏色段／樹節點，唔跟滑鼠 --- */
    const ix = index();
    const tip = document.createElement("div");
    tip.className = "bd-tip";
    tip.hidden = true;
    wrap.appendChild(tip);
    let tipTimer = 0;
    let pinnedSeg = null;

    const hideTip = () => { clearTimeout(tipTimer); tip.hidden = true; };

    /* 貼住錨點：above = 段上方（冇位翻去下方）；right = 元素右側（冇位翻去左側） */
    const place = (rect, mode) => {
      const pad = 10;
      const r = tip.getBoundingClientRect();
      let x, y;
      if (mode === "right") {
        x = rect.right + pad;
        y = rect.top + rect.height / 2 - r.height / 2;
        if (x + r.width > window.innerWidth - 8) x = rect.left - r.width - pad;
      } else {
        x = rect.left + rect.width / 2 - r.width / 2;
        y = rect.top - r.height - pad;
        if (y < 8) y = rect.bottom + pad;
      }
      x = Math.max(8, Math.min(x, window.innerWidth - r.width - 8));
      y = Math.max(8, Math.min(y, window.innerHeight - r.height - 8));
      tip.style.left = x + "px";
      tip.style.top = y + "px";
    };

    const segHtml = (d) => {
      const rows = (d.rows || []).map(([name, value, n]) =>
        `<div class="bd-tip-row"><span>${L.esc(name)}${n > 1 ? ` ×${n}` : ""}</span><b>${L.esc(value)}</b></div>`).join("");
      return `<div class="bd-tip-head"><span class="bd-tip-dot ${d.src}"></span>${L.esc(d.label)}` +
        `<span class="bd-tip-count">${d.count} ${T("tipPieces")}</span>` +
        `<b class="bd-tip-total">${L.esc(d.total)}</b></div>` +
        `<div class="bd-tip-rows">${rows}</div>` +
        (d.more ? `<div class="bd-tip-more">${T("tipMore")} ${d.more} ${T("tipPieces")}</div>` : "") +
        (d.share ? `<div class="bd-tip-foot">${T("tipOfStat")} ${d.share}</div>` : "");
    };

    const showSegTip = (el) => {
      let d = null;
      try { d = JSON.parse(el.dataset.bdtip || "null"); } catch (e) { d = null; }
      if (!d) return;
      tip.innerHTML = segHtml(d);
      tip.hidden = false;
      place(el.getBoundingClientRect(), "above");
    };

    wrap.querySelectorAll(".bd-tot-bar i").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        clearTimeout(tipTimer);
        if (pinnedSeg) return;
        tipTimer = setTimeout(() => showSegTip(el), 120);
      });
      el.addEventListener("mouseleave", () => {
        clearTimeout(tipTimer);
        if (!pinnedSeg) hideTip();
      });
      el.addEventListener("focus", () => showSegTip(el));
      el.addEventListener("blur", () => { if (!pinnedSeg) hideTip(); });
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        if (pinnedSeg === el) { pinnedSeg = null; hideTip(); return; }
        pinnedSeg = el;
        showSegTip(el);
      });
    });

    /* 樹節點：固定喺節點圓形右側，移過幾個節點都唔會追住 cursor */
    wrap.querySelectorAll(".bd-tree-canvas .tnode").forEach((el) => {
      const node = ix.nodes.get(el.dataset.node);
      if (!node) return;
      el.addEventListener("mouseenter", () => {
        if (pinnedSeg) return;
        clearTimeout(tipTimer);
        const stats = (node.stats || []).map((s) => {
          const info = L.treeStatInfo(s.stat);
          return `<div class="bd-tip-row"><span>${L.esc(L.statName(info))}</span><b>${L.fmtSigned(s.value)}${L.esc(s.unit || "")}</b></div>`;
        }).join("");
        const desc = L.nodeDesc(node);
        tip.innerHTML =
          `<div class="bd-tip-name">${L.esc(L.nodeName(node))}</div>` +
          `<div class="bd-tip-cat">${L.esc(L.nodeCat(node))}</div>` +
          (stats ? `<div class="bd-tip-stats">${stats}</div>` : "") +
          (desc ? `<div class="bd-tip-desc">${L.esc(desc)}</div>` : "");
        tip.hidden = false;
        const circle = el.querySelector("circle") || el;
        place(circle.getBoundingClientRect(), "right");
      });
      el.addEventListener("mouseleave", () => { if (!pinnedSeg) hideTip(); });
    });

    /* 點 bar 以外地方／Esc／modal 內滾動 → 關閉 pinned 或 hover 中的 tooltip */
    const onDocDown = (ev) => {
      if (!pinnedSeg) return;
      if (ev.target.closest(".bd-tot-bar i")) return;
      pinnedSeg = null;
      hideTip();
    };

    /* 多棵樹：切換 tab（一次只顯示一棵） */
    wrap.querySelectorAll(".bd-tree-tabs").forEach((bar) => {
      bar.addEventListener("click", (ev) => {
        const btn = ev.target.closest("[data-bdtab]");
        if (!btn) return;
        const id = btn.dataset.bdtab;
        bar.querySelectorAll("[data-bdtab]").forEach((x) => x.classList.toggle("on", x === btn));
        wrap.querySelectorAll("[data-bdpane]").forEach((p) => { p.hidden = p.dataset.bdpane !== id; });
      });
    });

    /* 拖曳平移 + 滾輪縮放（同 #/trees 一樣可移動） */
    wrap.querySelectorAll(".bd-tree-canvas").forEach((canvas) => {
      const svg = canvas.querySelector("svg");
      const world = canvas.querySelector(".bd-world");
      if (!svg || !world) return;
      const links = canvas.querySelector(".tlinks");
      const nodeEls = [...canvas.querySelectorAll(".tnode")];
      const k0 = +world.dataset.k || 1, tx0 = +world.dataset.tx || 0, ty0 = +world.dataset.ty || 0;
      let k = k0, tx = tx0, ty = ty0;
      const apply = () => {
        world.setAttribute("transform", `translate(${tx} ${ty}) scale(${k})`);
        if (links) links.setAttribute("stroke-width", String(3 / k));
        const inv = 1 / k;
        for (const el of nodeEls) el.setAttribute("transform", `translate(${el.dataset.x} ${el.dataset.y}) scale(${inv})`);
      };
      apply();

      const vb = svg.viewBox.baseVal;
      const toSvg = (cx, cy) => {
        const r = svg.getBoundingClientRect();
        return { x: vb.x + ((cx - r.left) / r.width) * vb.width, y: vb.y + ((cy - r.top) / r.height) * vb.height };
      };

      let drag = null;
      svg.addEventListener("pointerdown", (ev) => {
        if (ev.button !== 0) return;
        drag = { x: ev.clientX, y: ev.clientY, tx, ty };
        canvas.classList.add("grabbing");
        svg.setPointerCapture(ev.pointerId);
        pinnedSeg = null;
        hideTip();
      });
      svg.addEventListener("pointermove", (ev) => {
        if (!drag) return;
        const r = svg.getBoundingClientRect();
        const sx = vb.width / r.width, sy = vb.height / r.height;
        tx = drag.tx + (ev.clientX - drag.x) * sx;
        ty = drag.ty + (ev.clientY - drag.y) * sy;
        apply();
      });
      const endDrag = (ev) => {
        if (!drag) return;
        drag = null;
        canvas.classList.remove("grabbing");
        if (svg.hasPointerCapture(ev.pointerId)) svg.releasePointerCapture(ev.pointerId);
      };
      svg.addEventListener("pointerup", endDrag);
      svg.addEventListener("pointercancel", endDrag);

      svg.addEventListener("wheel", (ev) => {
        ev.preventDefault();
        const p = toSvg(ev.clientX, ev.clientY);
        const wx = (p.x - tx) / k, wy = (p.y - ty) / k;
        const factor = Math.exp(-ev.deltaY * 0.0015);
        k = Math.max(0.06, Math.min(k * factor, 8));
        tx = p.x - wx * k;
        ty = p.y - wy * k;
        apply();
        pinnedSeg = null;
        hideTip();
      }, { passive: false });

      /* 工具列 − ＋ 全覽（同 #/trees 一致） */
      const recenter = () => {
        k = k0; tx = tx0; ty = ty0;
        apply();
        pinnedSeg = null;
        hideTip();
      };
      const zoomAt = (f) => {
        const cx = vb.x + vb.width / 2, cy = vb.y + vb.height / 2;
        const wx = (cx - tx) / k, wy = (cy - ty) / k;
        k = Math.max(0.06, Math.min(k * f, 8));
        tx = cx - wx * k;
        ty = cy - wy * k;
        apply();
        pinnedSeg = null;
        hideTip();
      };
      canvas.querySelectorAll("[data-bdzoom]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const m = btn.dataset.bdzoom;
          if (m === "in") zoomAt(1.35);
          else if (m === "out") zoomAt(1 / 1.35);
          else recenter();
        });
      });
      svg.addEventListener("dblclick", recenter);
    });

    const onScroll = () => { pinnedSeg = null; hideTip(); };
    const bodyEl = wrap.querySelector(".bd-modal-body");
    if (bodyEl) bodyEl.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onDocDown);

    const close = () => {
      wrap.remove();
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDocDown);
      if (bodyEl) bodyEl.removeEventListener("scroll", onScroll);
      document.body.style.overflow = "";
    };
    /* Esc：先關 tooltip，冇 tooltip 才關 modal */
    const onKey = (ev) => {
      if (ev.key !== "Escape") return;
      if (!tip.hidden || pinnedSeg) { pinnedSeg = null; hideTip(); return; }
      close();
    };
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
