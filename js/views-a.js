/* ============================================================
   views-a — 裝備資料庫 / 物品圖鑑
   ============================================================ */
(function () {
  "use strict";
  const L = window.Lib;
  const V = (window.Views = window.Views || {});

  const EQUIP_CATS = new Set([
    "sword", "armor", "shield", "dagger", "gauntlet", "bow", "crossbow",
    "staff_mage", "catalyst", "staff_shaman", "ring", "amulet", "bracelet",
    "gloves", "artifact", "accessory",
  ]);

  /* 同一件裝備同時出現在多個欄位（戒指 I/II、聖物 I/II/III）。
     只有 key 同整件物件完全一樣先合併；有任何差異就保留兩行，避免唔同裝備俾人合埋。 */
  const MERGE_GROUPS = [["ring1", "ring2"], ["artifact1", "artifact2", "artifact3"]];
  const CANON_SLOT = new Map();
  for (const group of MERGE_GROUPS) for (const id of group.slice(1)) CANON_SLOT.set(id, group[0]);

  function mergedSlotName(id) {
    const s = L.slotName(id);
    return id === "ring1" || id === "artifact1" ? s.replace(/\s+I+$/, "") : s;
  }

  const TIER_ORDER = ["D", "C", "B", "A", "S", "S+", "SS", "SS+", "S++", "SSS", "SSS+"];
  const tierRank = (t) => {
    const i = TIER_ORDER.indexOf(String(t || "").toUpperCase());
    return i < 0 ? 999 : i;
  };

  /* ---------- 資料攤平（只做一次） ---------- */
  let EQ_ALL = null;
  function eqAll() {
    if (EQ_ALL) return EQ_ALL;
    EQ_ALL = [];
    const fingerprints = new Map();
    const slots = window.SAO_META.slots;
    for (const s of slots) {
      const arr = window.SAO_EQUIPMENT[s.id] || [];
      const isDuplicateSlot = CANON_SLOT.has(s.id);
      arr.forEach((it, i) => {
        const fp = JSON.stringify(it);
        if (isDuplicateSlot) {
          const prev = fingerprints.get(it.key);
          /* 同一 key 但內容唔同：當做兩件唔同裝備，唔合併；_idx 亦保留返原本嘅 slot */
          if (prev && prev.fp === fp) {
            if (!prev.row._slots.includes(s.id)) prev.row._slots.push(s.id);
            return;
          }
        }
        const row = Object.assign({ slot: s.id, group: s.group, _idx: i, _slots: [s.id] }, it, {
          _p: L.parseLore(it.lore),
          _tp: L.parseTooltipLore(it),
        });
        row._cs = detailStatsFromLore(row);
        EQ_ALL.push(row);
        if (!isDuplicateSlot) fingerprints.set(it.key, { fp, row });
      });
    }
    return EQ_ALL;
  }

  /* 圖鑑物品可擺嘅欄位：合併後用 _slots 還原所有原本欄位 */
  let SLOT_BY_NAME = null;
  function wikiSlots(item) {
    if (!SLOT_BY_NAME) {
      SLOT_BY_NAME = new Map();
      for (const it of eqAll()) {
        const n = L.norm(it.name);
        if (!SLOT_BY_NAME.has(n)) SLOT_BY_NAME.set(n, new Set());
        for (const s of it._slots || [it.slot]) SLOT_BY_NAME.get(n).add(s);
      }
    }
    const s = SLOT_BY_NAME.get(L.norm(item.name));
    return s && s.size > 1 ? [...s] : null;
  }

  window.__resetEquipmentViewCache = function () {
    EQ_ALL = null;
    SLOT_BY_NAME = null;
  };

  const st = {
    /* 每組都是 Set：組內 OR、組間 AND */
    eq: {
      q: "", slots: new Set(), rarities: new Set(), classes: new Set(),
      tiers: new Set(), attrs: new Set(), lvMin: "", lvNone: false, sort: { k: "name", d: 1 },
    },
    wiki: {
      q: "", rarities: new Set(), cats: new Set(), hideEquip: false,
      sort: { k: "name", d: 1 },
    },
  };
  window.ViewState = window.ViewState || {};
  window.ViewState.eq = st.eq;
  window.ViewState.wiki = st.wiki;

  /* 支援 #/equipment?attr=...&rarity=... 直接開啟多項篩選結果 */
  (function seedEqFilter() {
    const h = location.hash || "";
    const i = h.indexOf("?");
    if (i < 0) return;
    const p = new URLSearchParams(h.slice(i + 1));
    const seed = {
      slot: st.eq.slots, rarity: st.eq.rarities, cls: st.eq.classes,
      tier: st.eq.tiers, attr: st.eq.attrs,
    };
    for (const [key, set] of Object.entries(seed)) {
      for (const raw of p.getAll(key)) {
        for (const v of raw.split(",")) if (v) set.add(v);
      }
    }
  })();

  /* ---------- 通用 ---------- */
  const NONE = "__none__";
  function uniq(arr) { return [...new Set(arr)].filter((x) => x !== "" && x != null); }
  function noneOpt(label) { return { v: NONE, l: label, muted: true }; }
    const noneLabel = () => L.isZh() ? "（無）" : "(None)";
    const noStatLabel = () => L.isZh() ? "（無屬性）" : "(No stats)";

  /* 裝備本體 + 完整 tip.lore 的数值属性（去重，供属性筛选使用） */
  function eqStats(x) {
    const seen = new Set();
    const out = [];
    for (const z of [...(x._p ? x._p.stats : []), ...(x._tp ? x._tp.stats : []), ...(x._cs || [])]) {
      const k = z.key + "|" + (z.setAt || "");
      if (seen.has(k)) continue;
      seen.add(k);
      out.push(z);
    }
    return out;
  }

  function attrLabel(s) {
    const base = L.statName(s);
    return / \(set\)$/.test(s.key)
      ? `${base}${L.isZh() ? "（套裝屬性）" : " (Set Attribute)"}`
      : base;
  }

  /* ---------- 多選篩選：每組一個下拉式選單 ---------- */
  const OPEN_FILTERS = new Set();

  function filterSummary(label, list, selected) {
    const all = L.t("all");
    const shown = [...selected].slice(0, 2).map((v) => {
      const item = list.find((x) => String(x.v) === v);
      return L.esc(String(item ? item.l : v).replace(/\s*·\s*.*$/, ""));
    });
    const value = shown.length
      ? shown.join("、") + (selected.size > shown.length ? ` +${selected.size - shown.length}` : "")
      : L.esc(all);
    return `${L.esc(label)}：<b>${value}</b>`;
  }

  function chipItems(key, list, selected) {
    let h = `<button type="button" class="chip${selected.size === 0 ? " on" : ""}" data-fall="${key}">${L.esc(L.t("all"))}</button>`;
    for (const item of list) {
      const v = String(item.v);
      h += `<label class="chip${selected.has(v) ? " on" : ""}"><input type="checkbox" data-fchip="${key}" data-val="${L.esc(v)}"${selected.has(v) ? " checked" : ""}>${
        item.color ? `<i style="background:${L.esc(item.color)}"></i>` : ""
      }${L.esc(item.l)}</label>`;
    }
    return h;
  }

  function chipGroup(key, label, list, selected, wide) {
    return `<details class="filter-group${wide ? " wide" : ""}" data-fgroup="${key}"${OPEN_FILTERS.has(key) ? " open" : ""}>
      <summary class="filter-summary">${filterSummary(label, list, selected)}<span class="filter-caret">▾</span></summary>
      <div class="filter-menu">
        <div class="chips">${chipItems(key, list, selected)}</div>
      </div></details>`;
  }

  /* 少量選項直接攤平顯示，唔使再撳開下拉 */
  function chipRow(key, label, list, selected) {
    return `<div class="filter-group inline" data-fgroup="${key}">
      <span class="filter-label">${L.esc(label)}</span>
      <div class="chips">${chipItems(key, list, selected)}</div>
    </div>`;
  }

  function bindChips(root, state, rerender) {
    const keepScroll = () => {
      const tops = {};
      root.querySelectorAll("[data-fgroup]").forEach((g) => {
        const box = g.querySelector(".chips");
        if (box) tops[g.dataset.fgroup] = box.scrollTop;
      });
      rerender();
      root.querySelectorAll("[data-fgroup]").forEach((g) => {
        const top = tops[g.dataset.fgroup];
        const box = g.querySelector(".chips");
        if (box && top != null) box.scrollTop = top;
      });
    };
    root.querySelectorAll("details[data-fgroup]").forEach((d) => {
      d.addEventListener("toggle", () => {
        if (d.open) OPEN_FILTERS.add(d.dataset.fgroup);
        else OPEN_FILTERS.delete(d.dataset.fgroup);
      });
    });
    root.querySelectorAll("input[data-fchip]").forEach((b) => {
      b.addEventListener("change", () => {
        const set = state[b.dataset.fchip];
        if (!set) return;
        const v = b.dataset.val;
        if (set.has(v)) set.delete(v); else set.add(v);
        /* 欄位改由 skin 前端隱藏行，唔好成個 table rerender（會閃） */
        if (b.dataset.fchip === "slots" && window.SkinSlots && window.SkinSlots.apply) {
          window.SkinSlots.apply();
          return;
        }
        keepScroll();
      });
    });
    root.querySelectorAll("[data-fall]").forEach((b) => {
      b.addEventListener("click", () => {
        const set = state[b.dataset.fall];
        if (set) set.clear();
        if (b.dataset.fall === "slots" && window.SkinSlots && window.SkinSlots.apply) {
          window.SkinSlots.apply();
          return;
        }
        keepScroll();
      });
    });
  }

  function sortRows(rows, s, getters) {
    const g = getters[s.sort.k] || getters.name;
    return rows.slice().sort((a, b) => {
      const va = g(a), vb = g(b);
      let r;
      if (typeof va === "number" && typeof vb === "number") r = va - vb;
      else r = String(va ?? "").localeCompare(String(vb ?? ""), "zh-Hant");
      return r * s.sort.d;
    });
  }

  function th(label, key, s, extraCls) {
    const on = s.sort.k === key;
    return `<th data-sort="${key}" class="${extraCls || ""}">${L.esc(label)}${
      on ? `<span class="arrow">${s.sort.d > 0 ? "▲" : "▼"}</span>` : ""
    }</th>`;
  }

  function statChips(stats, max) {
    const nums = (stats || []).filter((x) => x.value != null);
    if (!nums.length) return `<span class="muted">—</span>`;
    const shown = nums.slice(0, max || 5);
    let h = `<span class="statline">`;
    for (const s of shown) {
      const cls = s.value > 0 ? "pos" : s.value < 0 ? "neg" : "";
      h += `<span class="${cls}">${L.esc(L.statName(s.info || s))}${s.setAt ? `<sup>${s.setAt}</sup>` : ""} <b>${L.fmtSigned(s.value)}${s.unit || ""}</b></span>`;
    }
    const rest = nums.length - shown.length;
    if (rest > 0) h += `<span class="muted">+${rest}</span>`;
    h += `</span>`;
    return h;
  }

  function rarityBadge(slug) {
    const r = L.wikiRarity(slug);
    return `<span class="badge" style="background:${r.color};color:#1a0b2e">${L.esc(L.rarityName(r))}</span>`;
  }

  function eqRarityBadge(r) {
    if (!r) return `<span class="muted">—</span>`;
    const d = L.eqRarity(r);
    return `<span class="badge" style="background:${d.color};color:#1a0b2e">${L.esc(L.isZh() ? d.zh : d.en)}</span>`;
  }

  function tierBadge(t) {
    if (!t) return `<span class="muted">—</span>`;
    return `<span class="badge tier">${L.esc(t)}</span>`;
  }

  function itemIcon(item, kind, label, small) {
    const info = L.itemIconInfo(kind || "eq", item);
    const alt = L.esc(L.glyphText(label || (item && item.name) || ""));
    const cls = `item-icon${small ? " small" : ""}`;
    if (info.type === "image") {
      return `<span class="${cls}"><img src="${L.esc(info.url)}" alt="${alt}" loading="lazy"></span>`;
    }
    if (info.type === "sprite") {
      const size = small ? 32 : 64;
      return `<span class="${cls} sprite" style="${L.spriteStyle(info, size)}" title="${alt}" role="img" aria-label="${alt}"></span>`;
    }
    if (info.type === "render") {
      const size = small ? 32 : 64;
      return `<span class="${cls}" data-render-stem="${L.esc(info.stem)}" data-render-size="${size}" title="${alt}" role="img" aria-label="${alt}"></span>`;
    }
    const mat = kind === "wiki" ? (item && item.mmo_material) : (item && item.material);
    const txt = L.esc((mat || "").replace(/_/g, " ").slice(0, 14) || "?");
    return `<span class="item-icon fallback${small ? " small" : ""}" title="${alt}">${txt}</span>`;
  }

  /* ---------- 完整 tooltip 逐行對照（裝備 tip.lore / 圖鑑 lore） ---------- */
  const cleanLoreLine = (x) => String(x || "").replace(/§./g, "").trim();

  function tooltipLines(item) {
    if (!item) return [];
    if (item.tip && Array.isArray(item.tip.lore))
      return item.tip.lore.map(cleanLoreLine).filter(Boolean);
    if (Array.isArray(item.lore)) return item.lore.map(cleanLoreLine).filter(Boolean);
    if (typeof item.lore === "string")
      return item.lore.split("\n").map(cleanLoreLine).filter(Boolean);
    return [];
  }

  /* Detail-only: rebuild parsed stats in tooltip order, including set-bonus
     continuation lines that parseLore() would otherwise classify as flavour. */
  function detailStatsFromLore(item) {
    const out = [];
    const contRe = /^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:%)?(?:\/s)?\s+\S/;
    let curSetAt = 0;
    for (const line of tooltipLines(item)) {
      const m = line.match(/^\[(\d+)\]/);
      if (m) {
        curSetAt = parseInt(m[1], 10);
        const sp = L.parseLore([line]).stats[0];
        if (sp && sp.value != null) out.push(sp);
        continue;
      }
      if (curSetAt && contRe.test(line)) {
        const sp = L.parseLore([`[${curSetAt}] ${line}`]).stats[0];
        if (sp && sp.value != null) out.push(sp);
        continue;
      }
      if (line.indexOf(":") > -1) {
        const sp = L.parseLore([line]).stats[0];
        if (sp && sp.value != null) out.push(sp);
      }
      curSetAt = 0;
    }
    return out;
  }

  /* Detail-only: keep only genuine flavour lines for the 背景文字 section.
     Drop lines that the detail tables already render as attributes: bar-prefixed
     stat lines, set-bonus continuation lines after a [n] line, and colon stats. */
  function detailFlavorLines(item, flavor) {
    const contRe = /^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:%)?(?:\/s)?\s+\S/;
    const barRe = /^[┃│┆┇╎╏┊┋|]/;
    const attr = new Set();
    let curSetAt = 0;
    for (const line of tooltipLines(item)) {
      if (/^\[(\d+)\]/.test(line)) { curSetAt = 1; attr.add(line); continue; }
      if (curSetAt && contRe.test(line)) { attr.add(line); continue; }
      if (barRe.test(line)) { attr.add(line); curSetAt = 0; continue; }
      if (line.indexOf(":") > -1 && L.parseLore([line]).stats.some((s) => s.value != null)) attr.add(line);
      curSetAt = 0;
    }
    return (flavor || []).filter((x) => !attr.has(String(x || "").replace(/§./g, "").trim()));
  }

  function loreLinesHtml(item) {
    const rawLines = tooltipLines(item);
    const setCont = {};
    let curSetAt = 0;
    const contRe = /^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:%)?(?:\/s)?\s+\S/;
    rawLines.forEach((line, i) => {
      const m = line.match(/^\[(\d+)\]/);
      if (m) { curSetAt = parseInt(m[1], 10); return; }
      if (curSetAt && contRe.test(line)) { setCont[i] = curSetAt; return; }
      curSetAt = 0;
    });
    const lines = rawLines.map((x, i) => {
      const info = L.loreLineInfo(x);
      if (setCont[i]) { info.kind = "setAttr"; info.setAt = setCont[i]; }
      return info;
    }).filter((x) => x.raw);
    if (!lines.length) return "";
    const zhMode = L.isZh();
    let h = `<h3 class="sec">${L.esc(L.t("eq.loreLines"))}</h3><table class="kv lore-lines${zhMode ? "" : " en"}"><thead><tr>
      <th>${L.esc(L.t("eq.loreRaw"))}</th>${zhMode ? `<th>${L.esc(L.t("eq.loreZh"))}</th>` : ""}<th>${L.esc(L.t("eq.loreParsed"))}</th>
    </tr></thead><tbody>`;
    for (const ln of lines) {
      let parsed = "";
      if (ln.kind === "stat") {
        const s = ln.stat;
        const cls = s.value == null ? "" : s.value > 0 ? "pos" : s.value < 0 ? "neg" : "";
        parsed = `<span class="${cls}">${L.esc(L.statName(s))}${s.value != null ? " " + L.fmtSigned(s.value) + L.esc(s.unit || "") : (s.raw ? ": " + L.esc(s.raw) : "")}</span>${s.setAt ? ` <span class="badge tier">[${s.setAt}]</span>` : ""}`;
      } else if (ln.kind === "level") parsed = `${L.esc(L.t("levelMin"))} ${ln.value}`;
      else if (ln.kind === "class") parsed = `${L.esc(L.t("eq.reqClass"))}: ${L.esc(ln.value)}`;
      else if (ln.kind === "flag") parsed = L.esc(ln.value === "Two-Handed" ? L.t("eq.twoHand") : ln.value === "Rune Slot" ? L.t("eq.runeSlot") : ln.value);
      else if (ln.kind === "set") parsed = `<span class="badge tier">${L.esc(L.t("eq.set"))}</span> ${L.esc(L.setName(ln.value, item))}`;
      else if (ln.kind === "setAttr") {
        const sp = L.parseLore([`[${ln.setAt}] ${ln.raw}`]).stats[0];
        if (sp) {
          const cls = sp.value == null ? "" : sp.value > 0 ? "pos" : sp.value < 0 ? "neg" : "";
          parsed = `<span class="${cls}">${L.esc(L.statName(sp))}${sp.value != null ? " " + L.fmtSigned(sp.value) + L.esc(sp.unit || "") : ""}</span>`;
        } else parsed = L.esc(zhMode ? (ln.zh || ln.raw) : ln.raw);
      }
      else if (/^[┃│┆┇╎╏┊┋|]/.test(ln.raw)) {
        const bm = ln.raw.match(/^[┃│┆┇╎╏┊┋|]\s+([+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:%)?(?:\/s)?)\s+(.+)$/);
        const sp = bm ? L.parseLore([bm[2] + ": " + bm[1]]).stats[0] : null;
        if (sp) {
          const cls = sp.value == null ? "" : sp.value > 0 ? "pos" : sp.value < 0 ? "neg" : "";
          parsed = `<span class="${cls}">${L.esc(L.statName(sp))}${sp.value != null ? " " + L.fmtSigned(sp.value) + L.esc(sp.unit || "") : ""}</span>`;
        } else parsed = L.esc(zhMode ? (ln.zh || ln.raw) : ln.raw);
      }
      else parsed = `<span class="muted">${L.esc(L.t("eq.flavor"))}</span>`;
      h += `<tr><td class="raw">${L.glyphHtml(ln.raw, true)}</td>${zhMode ? `<td class="zh">${ln.zh ? L.esc(ln.zh) : `<span class="muted">—</span>`}</td>` : ""}<td>${parsed}</td></tr>`;
    }
    return h + `</tbody></table>`;
  }

  /* ============================================================
     裝備資料庫
     ============================================================ */
  V.equipment = function () {
    const all = eqAll();
    const s = st.eq;

    const slots = window.SAO_META.slots
      .filter((x) => !CANON_SLOT.has(x.id))
      .map((x) => ({ v: x.id, l: `${mergedSlotName(x.id)} · ${L.slotGroupName(x.group)}` }));
    const rarities = uniq(all.map((x) => x.rarity)).sort((a, b) => rarityRank(a) - rarityRank(b));
    const tiers = uniq(all.map((x) => x.tier)).sort((a, b) => tierRank(a) - tierRank(b));
    const hasNoRarity = all.some((x) => !x.rarity);
    const hasNoTier = all.some((x) => !x.tier);
    const classes = Object.keys(window.I18N.CLASS);

    const attrMap = new Map();
    let hasNoAttr = false;
    for (const x of all) {
      let any = false;
      for (const z of eqStats(x)) {
        if (z.value == null) continue;
        any = true;
        if (!attrMap.has(z.key)) attrMap.set(z.key, attrLabel(z));
      }
      if (!any) hasNoAttr = true;
    }
    const attrs = [...attrMap].map(([v, l]) => ({ v, l }))
      .sort((a, b) => a.l.localeCompare(b.l, "zh-Hant"));
    if (hasNoAttr) attrs.unshift(noneOpt(noStatLabel()));

    let rows = all;
    if (s.q) {
      const q = L.norm(s.q);
      rows = rows.filter((x) => {
        const n = L.itemNameInfo("eq", x);
        return L.norm(n.zh).includes(q) || L.norm(n.en).includes(q) || L.norm(n.orig).includes(q)
          || L.norm(x.type).includes(q) || L.norm(x.mmo_key).includes(q);
      });
    }
    if (s.slots.size) {
      const wanted = s.slots;
      rows = rows.filter((x) => (x._slots || [x.slot]).some((v) => wanted.has(v)));
    }
    if (s.rarities.size) rows = rows.filter((x) => (s.rarities.has(NONE) && !x.rarity) || s.rarities.has(x.rarity));
    if (s.tiers.size) rows = rows.filter((x) => (s.tiers.has(NONE) && !x.tier) || s.tiers.has(String(x.tier)));
    if (s.classes.size) {
      const wanted = [...s.classes];
      rows = rows.filter((x) => wanted.some((c) => L.itemClassMatches(x, c)));
    }
    if (s.lvMin) rows = rows.filter((x) => (x._p.level ?? 0) >= Number(s.lvMin));
    if (s.lvNone) rows = rows.filter((x) => (x._p.level ?? null) == null);
    if (s.lvNone) rows = rows.filter((x) => (x._p.level ?? null) == null);
    if (s.attrs.size) {
      /* 篩普通屬性時自動包埋對應嘅套裝來源；揀咗套裝 chip 就淨係篩套裝 */
      const wanted = new Set();
      for (const k of s.attrs) {
        wanted.add(k);
        if (k !== NONE && !/ \(set\)$/.test(k)) wanted.add(k + " (set)");
      }
      rows = rows.filter((x) => {
        const hasAny = eqStats(x).some((z) => z.value != null);
        if (s.attrs.has(NONE) && !hasAny) return true;
        return eqStats(x).some((z) => z.value != null && wanted.has(z.key));
      });
    }

    const getters = {
      img: (x) => (L.itemIconInfo("eq", x).type === "none" ? 0 : 1),
      name: (x) => L.itemName("eq", x),
      slot: (x) => window.SAO_META.slots.findIndex((z) => z.id === x.slot),
      tier: (x) => tierRank(x.tier),
      rarity: (x) => (L.wikiRarityByEq ? 0 : rarityRank(x.rarity)),
      level: (x) => x._p.level ?? -1,
      damage: (x) => firstStat(x, "Attack Damage"),
    };
    rows = sortRows(rows, s, getters);

    const body = rows.map((x) => {
      const lvl = x._p.level;
      const sub = [L.itemSubName("eq", x), x.type, x.mmo_key].filter(Boolean).join(" · ");
      return `<tr data-eq="${x.slot}#${x._idx}" tabindex="0" role="button">
        <td class="icon-cell">${itemIcon(x, "eq", x.name, true)}</td>
        <td class="name">${L.glyphHtml(L.itemName("eq", x))}${L.verifyBadge(x)}<span class="sub">${L.esc(sub)}</span></td>
        <td>${L.esc(mergedSlotName(x.slot))}</td>
        <td>${tierBadge(x.tier)}</td>
        <td>${eqRarityBadge(x.rarity)}</td>
        <td class="num">${lvl == null ? "—" : lvl}</td>
        <td>${statChips(x._p.stats, 5)}</td>
      </tr>`;
    }).join("");

    const eqRarityChips = rarities.map((r) => {
      const d = L.eqRarity(r);
      return { v: r, l: L.isZh() ? d.zh : d.en, color: d.color };
    });
    if (hasNoRarity) eqRarityChips.push(noneOpt(noneLabel()));
    const tierChips = tiers.map((t) => ({ v: t, l: t }));
    if (hasNoTier) tierChips.push(noneOpt(noneLabel()));
    const filterPanel = `
      <div class="filter-panel">
        ${chipGroup("slots", L.t("slot"), slots, s.slots)}
        ${chipGroup("rarities", L.t("rarity"), eqRarityChips, s.rarities)}
        ${chipGroup("tiers", L.t("tier"), tierChips, s.tiers)}
        ${chipGroup("classes", L.t("class"), classes.map((c) => ({ v: c, l: L.className(c) })), s.classes)}
        ${chipGroup("attrs", L.t("eq.attr"), attrs, s.attrs)}
      </div>`;

    return `
      <div class="view-head">
        <h1>${L.t("eq.title")}</h1>
        <p>${L.t("eq.desc")}</p>
        ${L.verifyLegend(all)}
      </div>

      <div class="panel toolbar filter-toolbar">
        <div class="toolbar-fields">
          <div class="field grow"><label>${L.t("search")}</label>
            <input type="search" id="eq-q" value="${L.esc(s.q)}" placeholder="${L.esc(L.t("search"))}"></div>
          <div class="field"><label>${L.t("levelMin")}</label><input type="number" id="eq-lv" min="0" max="200" value="${L.esc(s.lvMin)}" style="width:110px"></div>
          <label class="chip${s.lvNone ? " on" : ""}" id="eq-lv-none" style="align-self:flex-end"><input type="checkbox" ${s.lvNone ? "checked" : ""} style="width:auto;min-height:0;margin:0"> ${L.esc(L.isZh() ? "無等級" : "No level")}</label>
          <div class="field"><label>&nbsp;</label><button class="btn sub" id="eq-reset" type="button">${L.t("reset")}</button></div>
        </div>
        ${filterPanel}
      </div>

      <p class="count-line">${L.t("showing")} <b>${rows.length}</b> ${L.t("of")} <b>${all.length}</b> ${L.t("entries")} · ${L.t("sortHint")} · ${L.t("clickRow")}</p>

      <div class="panel table-wrap">
        <table class="grid eq-table">
          <thead><tr>
            ${th(L.t("image"), "img", s, "icon-cell")}
            ${th(L.t("name"), "name", s)}
            ${th(L.t("slot"), "slot", s)}
            ${th(L.t("tier"), "tier", s)}
            ${th(L.t("rarity"), "rarity", s)}
            ${th(L.t("level"), "level", s)}
            <th class="no-sort">${L.t("eq.mainStats")}</th>
          </tr></thead>
          <tbody>${body || `<tr><td colspan="7" class="empty">${L.t("noResult")}</td></tr>`}</tbody>
        </table>
      </div>`;
  };

  const EQ_RARITY_RANK = { common: 0, rare: 1, epic: 2, legendary: 3, mythic: 4 };
  function rarityRank(r) { return EQ_RARITY_RANK[r] ?? 9; }

  function firstStat(x, key) {
    const hit = x._p.stats.find((z) => z.key === key && z.value != null);
    return hit ? hit.value : -1;
  }

  V.bindEquipment = function (root, rerender) {
    const s = st.eq;
    const q = root.querySelector("#eq-q");
    if (q) {
      let timer;
      q.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => { s.q = q.value; rerender(); refocus("#eq-q"); }, 260);
      });
    }
    bindChips(root, s, rerender);
    const lv = root.querySelector("#eq-lv");
    if (lv) lv.addEventListener("change", () => { s.lvMin = lv.value; rerender(); });
    const lvn = root.querySelector("#eq-lv-none");
    if (lvn) lvn.addEventListener("click", (e) => { e.preventDefault(); s.lvNone = !s.lvNone; rerender(); });
    const rs = root.querySelector("#eq-reset");
    if (rs) rs.addEventListener("click", () => {
      s.q = ""; s.lvMin = ""; s.lvNone = false;
      for (const k of ["slots", "rarities", "classes", "tiers", "attrs"]) s[k].clear();
      rerender();
    });

    bindSort(root, s, rerender);

    root.querySelectorAll("tr[data-eq]").forEach((tr) => {
      const open = () => {
        const [slot, idx] = tr.dataset.eq.split("#");
        const item = (window.SAO_EQUIPMENT[slot] || [])[Number(idx)];
        if (item) showEquipmentDetail(item, slot);
      };
      tr.addEventListener("click", open);
      tr.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); open(); }
      });
    });
  };

  function refocus(sel) {
    const el = document.querySelector(sel);
    if (el) { el.focus(); const v = el.value; el.value = ""; el.value = v; }
  }

  function bindSort(root, s, rerender) {
    root.querySelectorAll("th[data-sort]").forEach((th) => {
      th.addEventListener("click", () => {
        const k = th.dataset.sort;
        if (s.sort.k === k) s.sort.d *= -1;
        else s.sort = { k, d: 1 };
        rerender();
      });
    });
  }

  /* ---------- 裝備詳細 ---------- */
  function showEquipmentDetail(item, slot) {
    const p = L.parseTooltipLore(item);
    const stats = detailStatsFromLore(item);
    const flat = p.stats.filter((x) => x.value == null);
    const inferredClass = p.reqClass ? "" : L.itemClassLabel(item, slot);

    let h = `
      <div class="detail-head">
        ${itemIcon(item, "eq", item.name)}
        <div>
          <h2>${L.glyphHtml(L.itemName("eq", item))}${L.itemSubName("eq", item) ? `<small>${L.esc(L.itemSubName("eq", item))}</small>` : ""}</h2>
          <div class="detail-meta">
            ${tierBadge(item.tier)} ${eqRarityBadge(item.rarity)} ${L.verifyBadge(item)}
            <span>${L.esc(mergedSlotName(slot))}</span>
            <span>·</span>
            <span>${L.esc(L.t("levelMin"))}: ${p.level == null ? "—" : p.level}</span>
            ${p.reqClass ? `<span>·</span><span>${L.esc(L.t("eq.reqClass"))}: ${L.esc(p.reqClass)}</span>` : ""}
            ${inferredClass ? `<span>·</span><span>${L.esc(L.t("eq.reqClass"))}${L.esc(L.t("name.inferred"))}: ${L.esc(inferredClass)}</span>` : ""}
          </div>
        </div>
      </div>`;

    if (stats.length) {
      h += `<h3 class="sec">${L.t("eq.parsed")}</h3><table class="kv">`;
      let setHeadDone = false;
      let equipHeadDone = false;
      for (const s of stats) {
        if (!s.setAt && !equipHeadDone) {
          h += `<tr class="set-attr-head"><td colspan="2">${L.esc(L.isZh() ? "裝備屬性" : "Equipment attributes")}</td></tr>`;
          equipHeadDone = true;
        }
        if (s.setAt && !setHeadDone) {
          h += `<tr class="set-attr-head"><td colspan="2">${L.esc(L.isZh() ? "套裝屬性" : "Set attributes")}</td></tr>`;
          setHeadDone = true;
        }
        const cls = s.value > 0 ? "pos" : s.value < 0 ? "neg" : "";
        h += `<tr><td>${L.esc(L.statName(s))}${s.setAt ? ` <span class="badge tier">[${s.setAt}]</span>` : ""}<span class="muted"> · ${L.esc(s.fr)}</span></td>
              <td class="${cls}">${L.fmtSigned(s.value)}${L.esc(s.unit || "")}</td></tr>`;
      }
      h += `</table>`;
    }
    if (flat.length) {
      h += `<h3 class="sec">${L.esc(L.t("eq.flags"))}</h3><div class="statline">` +
        flat.map((s) => `<span>${L.esc(L.statName(s))}${s.raw ? ": " + L.esc(s.raw) : ""}</span>`).join("") + `</div>`;
    }
    if (p.flags.length) {
      h += `<h3 class="sec">${L.esc(L.t("eq.flags"))}</h3><div class="statline">` +
        [...new Set(p.flags)].map((f) => `<span>${L.esc(f === "Two-Handed" ? L.t("eq.twoHand") : f === "Rune Slot" ? L.t("eq.runeSlot") : f)}</span>`).join("") + `</div>`;
    }
    const eqRunes = L.runeSlots(item);
    if (eqRunes.length) {
      h += `<h3 class="sec">${L.esc(L.t("eq.runeSlots"))}</h3><div class="statline">` +
        eqRunes.map((c) => `<span>◇ ${L.esc(c)}</span>`).join("") + `</div>`;
    }
    if (p.sets.length) {
      h += `<h3 class="sec">${L.esc(L.t("eq.set"))}</h3><div class="statline">` +
        p.sets.map((x) => `<span>${L.esc(L.setName(x, item))}</span>`).join("") + `</div>`;
    }
    const detailFlavor = detailFlavorLines(item, p.flavor);
    if (detailFlavor.length) {
      h += `<h3 class="sec">${L.esc(L.t("eq.flavor"))}</h3><div class="lore">${L.glyphHtml(detailFlavor.join("\n"), true)}</div>`;
    }
    /* 完整 tooltip 逐行對照：每行原文 + 中文翻譯 + 解析結果，确保「下面有咩字，上面就有咩資訊」 */
    h += loreLinesHtml(item);
    /* 資料來源：呢件裝嘅數值係邊度嚟、幾時嘅資料 */
    const v = L.verifyInfo(item);
    if (v) {
      const api = window.SAO_VERIFY || {};
      const link = v.s === "api" && item && (api.items || {})[item.key]
        ? ` <a class="src-link" href="https://api.saominecraft.com/api/items/${(api.items[item.key] || {}).id}" target="_blank" rel="noopener">API #${(api.items[item.key] || {}).id}</a>`
        : "";
      h += `<h3 class="sec">${L.esc(L.t("eq.source"))}</h3>
        <div class="srcbox ${L.esc(v.tone)}">
          <div class="src-head">${L.esc(v.label)}${v.date ? `<span class="vb-date">${L.esc(v.date)}</span>` : ""}${link}</div>
          <p class="src-note">${L.esc(v.title)}</p>
        </div>`;
    }
    if (item.mmo_key || item.key) {
      h += `<h3 class="sec">ID</h3><div class="raw-list">${L.esc(item.key || item.mmo_key)}${item.mmo_cmd ? " · cmd " + item.mmo_cmd : ""}${item.material ? " · " + L.esc(item.material) : ""}</div>`;
    }

    if (window.SkinDetail && window.SkinDetail.open) window.SkinDetail.open(h);
    else L.openModal(h);
  }

  /* ============================================================
     物品圖鑑
     ============================================================ */
  V.wiki = function () {
    const all = window.SAO_ITEMS;
    const s = st.wiki;
    const rarities = window.SAO_META.rarities;
    const cats = window.SAO_META.categories.filter((c) => c.visible !== false);

    let rows = all;
    if (s.q) {
      const q = L.norm(s.q);
      rows = rows.filter((x) => {
        const n = L.itemNameInfo("wiki", x);
        return L.norm(n.zh).includes(q) || L.norm(n.en).includes(q) || L.norm(n.orig).includes(q)
          || L.norm(x.mmo_key).includes(q);
      });
    }
    if (s.rarities.size) {
      const wanted = s.rarities;
      rows = rows.filter((x) => wanted.has(String(x.rarity).split(",")[0]));
    }
    if (s.cats.size) rows = rows.filter((x) => s.cats.has(x.category));
    if (s.hideEquip) rows = rows.filter((x) => !EQUIP_CATS.has(x.category));

    const getters = {
      name: (x) => L.itemName("wiki", x),
      category: (x) => x.category,
      rarity: (x) => L.wikiRarity(x.rarity).sort_order,
      level: (x) => x.level ?? -1,
      damage: (x) => numOr(x.damage, -1),
    };
    rows = sortRows(rows, s, getters);

    const rarityChips = rarities.map((r) => ({
      v: r.slug.split(",")[0], l: L.rarityName(r), color: r.color,
    }));
    const catGroup = chipGroup("cats", L.t("category"), cats.map((c) => ({ v: c.slug, l: L.categoryName(c.slug) })), s.cats);
    const filterPanel = `
      <div class="filter-panel wiki-filters">
        ${chipRow("rarities", L.t("rarity"), rarityChips, s.rarities)}
      </div>`;

    const body = rows.map((x) => {
      const sub = [L.itemSubName("wiki", x), x.mmo_key].filter(Boolean).join(" · ");
      const main = [];
      if (x.damage != null && x.damage !== "") main.push(`${L.t("damage")} <b>${L.esc(x.damage)}</b>`);
      if (x.health != null && x.health !== "") main.push(`${L.t("health")} <b>${L.esc(x.health)}</b>`);
      if (x.defense != null && x.defense !== "") main.push(`${L.t("defense")} <b>${L.esc(x.defense)}</b>`);
      const idEntries = Object.entries(x.identifications || {});
      const idh = idEntries.length
        ? idEntries.slice(0, 3).map(([k, v]) => {
            const info = L.identInfo(k);
            const val = typeof v === "number" ? L.fmtSigned(v) : L.esc(String(v));
            return `<span>${L.esc(L.statName(info))} <b>${val}</b></span>`;
          }).join("") + (idEntries.length > 3 ? `<span class="muted">+${idEntries.length - 3}</span>` : "")
        : `<span class="muted">${L.t("wiki.noIdent")}</span>`;

      return `<tr data-wiki="${x.id}" tabindex="0" role="button">
        <td class="icon-cell">${itemIcon(x, "wiki", x.name, true)}</td>
        <td class="name">${L.glyphHtml(L.itemName("wiki", x))}<span class="sub">${L.esc(sub)}</span></td>
        <td>${L.esc(L.categoryName(x.category))}</td>
        <td>${rarityBadge(x.rarity)}</td>
        <td class="num">${x.level ?? "—"}</td>
        <td>${main.length ? `<span class="statline">${main.map((m) => `<span>${m}</span>`).join("")}</span>` : `<span class="muted">—</span>`}</td>
        <td><span class="statline">${idh}</span></td>
      </tr>`;
    }).join("");

    return `
      <div class="view-head">
        <h1>${L.t("wiki.title")}</h1>
        <p>${L.t("wiki.desc")}</p>
      </div>

      <div class="panel toolbar filter-toolbar wiki-toolbar">
        <div class="toolbar-fields">
          <div class="field grow"><label>${L.t("search")}</label>
            <input type="search" id="wk-q" value="${L.esc(s.q)}" placeholder="${L.esc(L.t("search"))}"></div>
          ${catGroup}
          <label class="chip${s.hideEquip ? " on" : ""}" id="wk-hide-equip">
            <input type="checkbox" ${s.hideEquip ? "checked" : ""} style="width:auto;min-height:0;margin:0"> ${L.t("wiki.hideEquip")}
          </label>
          <div class="field"><label>&nbsp;</label><button class="btn sub" id="wk-reset" type="button">${L.t("reset")}</button></div>
        </div>
        ${filterPanel}
      </div>

      <p class="count-line">${L.t("showing")} <b>${rows.length}</b> ${L.t("of")} <b>${all.length}</b> ${L.t("entries")} · ${L.t("sortHint")} · ${L.t("clickRow")}</p>

      <div class="panel table-wrap">
        <table class="grid">
          <thead><tr>
            <th class="no-sort icon-cell"></th>
            ${th(L.t("name"), "name", s)}
            ${th(L.t("category"), "category", s)}
            ${th(L.t("rarity"), "rarity", s)}
            ${th(L.t("level"), "level", s)}
            <th class="no-sort">${L.t("wiki.mainStat")}</th>
            <th class="no-sort">${L.t("ident")}</th>
          </tr></thead>
          <tbody>${body || `<tr><td colspan="7" class="empty">${L.t("noResult")}</td></tr>`}</tbody>
        </table>
      </div>`;
  };

  function numOr(v, d) {
    if (v == null || v === "") return d;
    const n = Number(v);
    return Number.isNaN(n) ? d : n;
  }

  V.bindWiki = function (root, rerender) {
    const s = st.wiki;
    const q = root.querySelector("#wk-q");
    if (q) {
      let timer;
      q.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => { s.q = q.value; rerender(); refocus("#wk-q"); }, 260);
      });
    }
    bindChips(root, s, rerender);
    const he = root.querySelector("#wk-hide-equip");
    if (he) he.addEventListener("click", (e) => { e.preventDefault(); s.hideEquip = !s.hideEquip; rerender(); });
    const rs = root.querySelector("#wk-reset");
    if (rs) rs.addEventListener("click", () => {
      s.q = ""; s.hideEquip = false;
      s.rarities.clear(); s.cats.clear();
      rerender();
    });

    bindSort(root, s, rerender);

    root.querySelectorAll("tr[data-wiki]").forEach((tr) => {
      const open = () => {
        const item = window.SAO_ITEMS.find((x) => x.id === Number(tr.dataset.wiki));
        if (item) showWikiDetail(item);
      };
      tr.addEventListener("click", open);
      tr.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); open(); }
      });
    });
  };

  function showWikiDetail(item) {
    const r = L.wikiRarity(item.rarity);
    const stats = L.wikiStats(item);
    let h = `
      <div class="detail-head">
        ${itemIcon(item, "wiki", item.name)}
        <div>
          <h2>${L.glyphHtml(L.itemName("wiki", item))}${L.itemSubName("wiki", item) ? `<small>${L.esc(L.itemSubName("wiki", item))}</small>` : ""}</h2>
          <div class="detail-meta">
            ${rarityBadge(item.rarity)}
            <span>${L.esc(L.categoryName(item.category))}</span>
            <span>·</span><span>${L.esc(L.t("level"))} ${item.level ?? "—"}</span>
          </div>
          ${(() => {
            const slots = wikiSlots(item);
            if (!slots) return "";
            const names = slots.map((s) => L.esc(L.slotName(s)));
            return `<div class="slot-note">${L.isZh() ? "可放欄位：" : "Equippable slots: "}${names.join(" · ")}</div>`;
          })()}
        </div>
      </div>`;

    if (stats.length) {
      h += `<h3 class="sec">${L.t("eq.parsed")}</h3><table class="kv">`;
      for (const s of stats) {
        const cls = s.value != null && s.value > 0 ? "pos" : s.value != null && s.value < 0 ? "neg" : "";
        const v = s.value != null ? L.fmtSigned(s.value) : L.esc(String(s.raw));
        h += `<tr><td>${L.esc(L.statName(s.info))}</td><td class="${cls}">${v}</td></tr>`;
      }
      h += `</table>`;
    }
    if (item.lore) h += `<h3 class="sec">${L.esc(L.t("eq.flavor"))}</h3><div class="lore">${L.glyphHtml(item.lore, true)}</div>`;
    h += loreLinesHtml(item);
    h += `<h3 class="sec">ID</h3><div class="raw-list">${L.esc(item.mmo_key || "")} · ${L.esc(item.mmo_material || "")} · cmd ${item.mmo_cmd ?? "—"}${item.image_url ? "\n" + L.esc(item.image_url) : ""}</div>`;

    if (window.SkinDetail && window.SkinDetail.open) window.SkinDetail.open(h);
    else L.openModal(h);
  }

  V._helpers = { chipGroup, bindChips, sortRows, th, statChips, rarityBadge, eqRarityBadge, tierBadge, itemIcon, uniq, bindSort, refocus, eqAll };
})();
