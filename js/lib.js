/* ============================================================
   lib — 語言、格式化、lore 解析、屬性彙整
   ============================================================ */
(function () {
  "use strict";

  const D = window.I18N;
  let lang = localStorage.getItem("sao-lang") || "zh-Hant";

  const isZh = () => lang === "zh-Hant";

  /* ---------------- 語言 ---------------- */
  function t(key) {
    const table = D.UI[lang] || D.UI.en;
    return table[key] != null ? table[key] : (D.UI.en[key] != null ? D.UI.en[key] : key);
  }

  function setLang(next) {
    lang = next;
    localStorage.setItem("sao-lang", lang);
    document.documentElement.lang = isZh() ? "zh-Hant" : "en";
  }

  /* ---------------- 基本工具 ---------------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ---------------- 材質包 icon glyph ----------------
     Triggers 材質包用自訂 bitmap font，將 icon 映射到 PUA／罕見 Unicode。
     冇 resource pack 嘅瀏覽器只會見到亂碼，所以這裡換回原本 PNG。 */
  const GLYPHS = window.SAO_GLYPHS || {};
  const GLYPH_SPACERS = window.SAO_GLYPH_SPACERS || new Set();
  const GLYPH_FALLBACK = { F02F: "★" };
  const isCjkIconRange = (cp) => (cp >= 0x4e00 && cp <= 0x9fff) || (cp >= 0xff00 && cp <= 0xffef);

  function glyphIter(s, raw, onGlyph, onText) {
    const text = String(s == null ? "" : s).replace(/§./g, "");
    for (const ch of text) {
      const cp = ch.codePointAt(0);
      const hex = cp.toString(16).toUpperCase().padStart(4, "0");
      if (GLYPH_SPACERS.has(hex)) continue;
      const g = (!raw && isCjkIconRange(cp)) ? null : GLYPHS[hex];
      if (g) onGlyph(g, hex);
      else onText(ch);
    }
  }

  /** 轉成 HTML：認識嘅 icon 出 <img>，其餘文字照 esc；spacer 直接丟棄 */
  function glyphHtml(s, raw) {
    let out = "";
    glyphIter(s, !!raw,
      (g) => {
        out += `<img class="glyph" src="${esc(g.src)}" alt="" aria-hidden="true" width="${g.w}" height="${g.h}" style="vertical-align:-${g.h - g.asc}px">`;
      },
      (ch) => { out += esc(ch); });
    return out;
  }

  /** 轉成純文字：只俾 <option>／title 用；star 轉 ★，其他 icon 省略 */
  function glyphText(s, raw) {
    let out = "";
    glyphIter(s, !!raw,
      (g, hex) => { out += GLYPH_FALLBACK[hex] || ""; },
      (ch) => { out += ch; });
    return out;
  }

  /** 數字格式化：整數不加小數，小數最多 3 位 */
  function fmt(n) {
    if (n == null || Number.isNaN(n)) return "—";
    if (Number.isInteger(n)) return String(n);
    return String(Math.round(n * 1000) / 1000);
  }

  function fmtSigned(n) {
    if (n == null || Number.isNaN(n)) return "—";
    return (n > 0 ? "+" : "") + fmt(n);
  }

  function norm(s) {
    const d = String(s || "").replace(/[’']+/g, "'").toLowerCase().normalize("NFD");
    let out = "";
    for (let i = 0; i < d.length; i++) {
      const c = d.charCodeAt(i);
      if (c < 0x300 || c > 0x36f) out += d.charAt(i);
    }
    return out;
  }

  /**
   * 職業限制比對：無限制／空值 = 所有職業可用。
   * reqClass 可能係 "Archer" 或 "Archer, Assassin" 咁嘅逗號列表。
   */
  function classMatches(reqClass, cls) {
    if (!cls) return true;
    const parts = String(reqClass || "").split(",").map(norm).filter(Boolean);
    if (!parts.length) return true;
    const keys = {
      archer: ["archer"],
      assassin: ["assassin"],
      guerrier: ["guerrier", "warrior"],
      mage: ["mage"],
      martial_artist: ["artiste martial", "martial"],
      shaman: ["chaman", "shaman"],
    }[cls] || [norm(cls)];
    return parts.some((p) => keys.some((k) => p.includes(k)));
  }

  /* ---------------- 盔甲職業推斷 ---------------- */
  const ARMOR_SLOTS = new Set(["helmet", "chestplate", "leggings", "boots"]);
  const CLASS_HINTS = [
    ["archer", /archer/i],
    ["assassin", /assassin/i],
    ["guerrier", /(guerrier|warrior)/i],
    ["mage", /mage/i],
    ["martial_artist", /(artiste martial|martial artist|martialartiste|\bmartial\b)/i],
    ["shaman", /(chaman|shaman)/i],
  ];
  const CLASS_NAMES = {
    archer: "Archer", assassin: "Assassin", guerrier: "Guerrier",
    mage: "Mage", martial_artist: "Artiste martial", shaman: "Chaman",
  };

  function itemClassMatches(item, cls, slot) {
    if (!cls) return true;
    const rc = (item && (item.reqClass || (item._p && item._p.reqClass)))
      || (item && item.lore ? parseLore(item.lore).reqClass : "");
    if (rc) return classMatches(rc, cls);

    const sl = slot || (item && item.slot) || "";
    if (!ARMOR_SLOTS.has(sl)) return true;
    const type = String((item && item.type) || "");
    const name = String((item && item.name) || "");
    const cands = new Set();
    for (const [id, re] of CLASS_HINTS) if (re.test(type) || re.test(name)) cands.add(id);
    return !cands.size || cands.has(cls);
  }

  function itemClassLabel(item, slot) {
    if (!item) return "";
    const rc = item.reqClass || (item._p && item._p.reqClass)
      || (item.lore ? parseLore(item.lore).reqClass : "");
    if (rc) return rc;
    const sl = slot || item.slot || "";
    if (!ARMOR_SLOTS.has(sl)) return "";
    const type = String(item.type || "");
    const name = String(item.name || "");
    const hits = CLASS_HINTS.filter(([, re]) => re.test(type) || re.test(name)).map(([id]) => CLASS_NAMES[id]);
    return hits.join(", ");
  }

  /* ---------------- 屬性詞典查詢 ---------------- */
  /** 把 lore 行首的圖示符號去掉（只保留拉丁字母 / 數字 / [ 開頭） */
  function stripIcon(labelRaw) {
    return labelRaw.replace(/^[^A-Za-z0-9\[]+/, "").trim();
  }

  /** 法文標籤 → { en, zh, kind } */
  let _frLookup = null;
  function statInfo(frLabel) {
    const key = stripIcon(frLabel);
    let hit = D.STAT_FR[key];
    if (!hit) {
      if (!_frLookup) {
        _frLookup = Object.create(null);
        for (const [k, v] of Object.entries(D.STAT_FR)) _frLookup[norm(k)] = v;
      }
      hit = _frLookup[norm(key)];
    }
    if (hit) return Object.assign({ fr: key, en: hit.en, zh: hit.zh, kind: hit.kind || "number" }, hit);
    return { fr: key, en: key, zh: key, kind: "number" };
  }

  /** 圖鑑 identification 英文鍵 → { en, zh } */
  function identInfo(enKey) {
    const zh = D.STAT_EN[enKey] || D.STAT_FR[enKey]?.zh || enKey;
    return { en: enKey, zh };
  }

  /** 天賦樹 SCREAMING_SNAKE → { en, zh } */
  function snakeToTitle(s) {
    return String(s).toLowerCase().split("_").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  }
  function treeStatInfo(key) {
    return { en: snakeToTitle(key), zh: D.STAT_TREE[key] || snakeToTitle(key) };
  }

  function statName(info) { return isZh() ? info.zh : info.en; }

  /** 遊戲實際顯示到嘅屬性名同次序（用家提供），所有等級／來源共用。 */
  function gameStatLabels() { return (NAMES.gameStatLabels || []).map((s) => ({ ...s })); }
  function gameStatInfo(key) {
    const hit = (NAMES.gameStatLabels || []).find((s) => s.key === key);
    return hit ? { en: hit.en, zh: hit.zh, unit: hit.unit || "" } : null;
  }

  /* ---------------- 數值解析 ---------------- */
  const NUM_RE = /^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:%)?(?:\/s)?$/;

  /** 解析 "+50.375%" / "0.1/s" / "10" → { value, unit }；失敗回傳 null */
  function parseValue(raw) {
    const v = String(raw || "").trim();
    if (!NUM_RE.test(v)) return null;
    let unit = "";
    if (v.endsWith("%")) unit = "%";
    else if (v.endsWith("/s")) unit = "/s";
    const num = parseFloat(v.replace(/%$/, "").replace(/\/s$/, "").replace(",", "."));
    if (Number.isNaN(num)) return null;
    return { value: num, unit };
  }

  /**
   * 解析裝備 lore 陣列
   * 回傳 { stats:[{key,fr,en,zh,raw,value,unit}], level, reqClass,
   *        flags:[], sets:[], flavor:[] }
   */
  function parseLore(lore) {
    const out = { stats: [], level: null, reqClass: null, flags: [], sets: [], flavor: [] };
    if (!Array.isArray(lore)) return out;

    for (const rawLine of lore) {
      const s = String(rawLine || "").trim();
      if (!s) continue;

      const colon = s.indexOf(":");
      if (colon > -1) {
        const labelRaw = s.slice(0, colon);
        const valueRaw = s.slice(colon + 1).trim();
        const label = stripIcon(labelRaw);
        const info = statInfo(label);

        if (info.kind === "level") {
          const n = parseInt(valueRaw, 10);
          out.level = Number.isNaN(n) ? valueRaw : n;
          continue;
        }
        if (info.kind === "text") {
          if (label === "Classe") out.reqClass = valueRaw;
          else out.stats.push({ key: info.en, fr: label, en: info.en, zh: info.zh, raw: valueRaw, value: null, unit: "" });
          continue;
        }
        if (info.kind === "flag") { out.flags.push(info.en); continue; }

        const p = parseValue(valueRaw);
        out.stats.push({
          key: info.en, fr: label, en: info.en, zh: info.zh,
          raw: valueRaw, value: p ? p.value : null,
          unit: (p && p.unit) || info.unit || "",
        });
        continue;
      }

      // 無冒號
      const bare = stripIcon(s);
      if (/^Set\s/i.test(bare)) { out.sets.push(bare); continue; }
      if (/^Emplacement de Rune/i.test(bare)) { out.flags.push("Rune Slot"); continue; }
      if (/^Arme à deux mains$/i.test(bare)) { out.flags.push("Two-Handed"); continue; }
      if (/^\[\d+\]/.test(s)) {
        // 套裝加成："[2] +20 Santé" / "[2] 5% Esquive" / "[2] 1/s Régén. Mana"
        const m = s.match(/^\[(\d+)\]\s*(.+)$/);
        if (m) {
          const inner = m[2];
          let label, rawVal;
          const c = inner.indexOf(":");
          if (c > -1) {
            label = stripIcon(inner.slice(0, c));
            rawVal = inner.slice(c + 1).trim();
          } else {
            const nm = inner.match(/^([+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:%)?(?:\/s)?)\s*(.*)$/);
            label = stripIcon(nm ? nm[2] : inner);
            rawVal = nm ? nm[1] : "";
          }
          const info = statInfo(label);
          const p = parseValue(rawVal);
          out.stats.push({
            key: info.en + " (set)", fr: label, en: info.en, zh: info.zh,
            raw: `[${m[1]}] ${inner}`, value: p ? p.value : null,
            unit: (p && p.unit) || info.unit || "",
            setAt: parseInt(m[1], 10),
          });
        }
        continue;
      }
      out.flavor.push(s);
    }
    return out;
  }

  /** 解析完整 tooltip（先去 § 色碼）；冇 tip.lore 時退回 lore，避免唔同頁面parse唔同來源 */
  function parseTooltipLore(item) {
    let lines = [];
    if (item && item.tip && Array.isArray(item.tip.lore)) lines = item.tip.lore;
    else if (item && Array.isArray(item.lore)) lines = item.lore;
    else if (item && typeof item.lore === "string") lines = item.lore.split("\n");
    return parseLore(lines.map((x) => String(x || "").replace(/§./g, "").trim()).filter(Boolean));
  }

  /** 逐行 lore 對照：回傳 { raw, zh, kind, stat, value }
   *  kind = "stat" | "level" | "class" | "flag" | "set" | "flavor" */
  function loreLineInfo(raw) {
    const s = String(raw || "").trim();
    const out = { raw: s, zh: LORE_ZH[s] || "", kind: "flavor", stat: null, value: null };
    if (!s) return out;
    const p = parseLore([s]);
    if (p.stats.length) { out.kind = "stat"; out.stat = p.stats[0]; return out; }
    if (p.level != null) { out.kind = "level"; out.value = p.level; return out; }
    if (p.reqClass) { out.kind = "class"; out.value = p.reqClass; return out; }
    if (p.flags.length) { out.kind = "flag"; out.value = p.flags[0]; return out; }
    if (p.sets.length) { out.kind = "set"; out.value = p.sets[0]; return out; }
    return out;
  }

  /**
   * 由 tip.lore 取出套裝名同 [n] 套裝加成。
   * 只回傳套裝加成，不重複計算 tip.lore 入面已喺 lore 出現過嘅本體數值。
   */
  function itemSetInfo(item) {
    const out = { name: "", bonuses: [] };
    const lore = item && item.tip && item.tip.lore;
    if (!Array.isArray(lore)) return out;
    const clean = lore.map((x) => String(x || "").replace(/§./g, "").trim());
    const parsed = parseLore(clean);
    out.name = parsed.sets[0] || "";
    if (isZh() && out.name) out.name = setNameFromLore(item, out.name) || out.name;
    out.bonuses = parsed.stats.filter((s) => s.setAt).map((s) => {
      const meta = (window.I18N.STAT_FR || {})[s.fr] || (window.I18N.STAT_EN || {})[s.en] || {};
      return {
        setAt: s.setAt,
        key: s.key.replace(/ \(set\)$/, ""),
        en: s.en, zh: s.zh, fr: s.fr,
        raw: s.raw, value: s.value, unit: s.unit || meta.unit || "",
      };
    });
    return out;
  }

  /* ---------------- 稀有度 ---------------- */
  /** 圖鑑稀有度 slug → 對應的 5 級稀有度定義 */
  function wikiRarity(slug) {
    const table = window.SAO_META.rarities;
    for (const r of table) {
      if (r.slug.split(",").includes(slug)) return r;
    }
    return { slug, label: slug, color: "#a0a0a0", border_color: "#a0a0a0", sort_order: 99 };
  }

  function rarityName(r) {
    const zh = D.RARITY_ZH[r.label] || r.label;
    return isZh() ? zh : r.label;
  }

  function eqRarity(r) {
    return D.EQ_RARITY[r] || { en: r, zh: r, color: "#a0a0a0" };
  }

  /* ---------------- 名稱翻譯 ---------------- */
  function slotName(id) {
    const s = D.SLOT[id];
    if (!s) return id;
    return isZh() ? s.zh : s.en;
  }
  function slotGroupName(g) {
    const s = D.SLOT_GROUP[g];
    return s ? (isZh() ? s.zh : s.en) : g;
  }
  function className(id) {
    const c = D.CLASS[id];
    if (!c) return id;
    return isZh() ? c.zh : c.en;
  }
  function categoryName(slug) {
    if (isZh()) return D.CATEGORY[slug] || (D.CATEGORY_EN[slug] || slug);
    return D.CATEGORY_EN[slug] || slug;
  }
  /* ---------------- 名稱翻譯（ArgoStrategyGuide 對照表） ---------------- */
  const NAMES = window.SAO_NAMES || { eq: {}, eqAuto: {}, wiki: {}, sets: {}, skills: {}, icons: {} };
  const LORE_ZH = window.SAO_LORE_ZH || {};
  const GUIDE_BASE = "https://cheng-1001.github.io/ArgoStrategyGuide/";
  const API_BASE = "https://api.saominecraft.com";
  const SET_BY_MEMBER = (NAMES.sets && NAMES.sets.byMember) || {};
  const SET_BY_NAME = (NAMES.sets && NAMES.sets.byName) || {};

  function itemNameInfo(kind, item) {
    const orig = String((item && item.name) || "");
    const key = norm(orig).replace(/'+/g, "'");
    const hit = kind === "wiki" ? NAMES.wiki[String(item && item.id)]
      : (NAMES.eq[key] || NAMES.eqAuto[key]);
    return {
      zh: (hit && hit.zh) || orig,
      en: (hit && hit.en) || orig,
      orig,
      translated: !!hit,
      auto: !!(hit && hit.auto),
    };
  }

  /** 依目前語言回傳物品名稱（有官方譯名則優先） */
  function itemName(kind, item) {
    const v = itemNameInfo(kind, item);
    const name = isZh() ? v.zh : v.en;
    return v.auto && isZh() ? name + t("name.inferred") : name;
  }

  /* 官方 API 缺 image_url 的圖鑑物品：用 exiled-order 社群站的同 ID 16×16 貼圖補圖
     只有官方／攻略本都冇圖時先Fall back；兩件該站都冇圖，明確排除避免 dead link */
  const EXILED_ITEM_BASE = "https://exiled-order.pages.dev/objetos-wiki/items/";
  const EXILED_ITEM_DEAD = new Set([2223, 2171]);
  /* 官方 API 上已 404 的路徑；略過後交給下面的 render／社群／攻略本備份 */
  const IMAGE_DEAD = window.SAO_IMAGE_DEAD || new Set();
  const IMAGE_TEXTURE = window.SAO_IMAGE_TEXTURE || new Set();
  /* 官方 static 圖其實係貼圖／動畫排圖，唔係單件物品外觀：要跳過改走 render */
  const EXTRA_TEXTURE_IMAGES = new Set([
    "/uploads/items/fherov1items/fwarden_helmetb.png",
    "/uploads/items/fherov1items/em_fherald.png",
    "/uploads/items/plny_christmas_2025_set/assets_1.png",
  ]);
  /* 全量審計：官方圖同 exiled 正確物品圖對唔上（材質圖／錯圖）的路徑黑名單。
     呢啲物品連 model 都可能係錯（例如 Casque du Titan 嘅 mage_hood），
     所以命中時唔好跌落 render，直接轉 exiled id 圖。 */
  const BAD_OFFICIAL_IMAGES = window.SAO_BAD_OFFICIAL_IMAGES || new Set();
  /* 官方 static 圖同模型都映射到錯誤物品：木製釣竿（2709）改用 exiled-order 2709.png */
  const WRONG_WIKI_IMAGE_IDS = new Set([2709]);
  /* 極少數物品連 exiled id 圖都係同一張材質圖（1332 頭龍面具 atlas），
     呢啲要Skip exiled，改行 model render */
  const BAD_EXILED_WIKI_IDS = new Set([1332]);

  /* 同一件物品喺 builds（裝備）同 items（圖鑑）要出同一張圖。
     js/data-eq-wiki.js 提供 equip.key → wiki.id；eq 無 icon 時改行 wiki 嘅圖片邏輯。 */
  const EQ_WIKI = window.SAO_EQ_WIKI || {};
  const EQ_ICON_SKIP = new Set(window.SAO_EQ_ICON_SKIP || []);
  let _wikiById = null;
  function wikiById(id) {
    if (!_wikiById) {
      _wikiById = new Map();
      for (const w of (window.SAO_ITEMS || [])) _wikiById.set(String(w.id), w);
    }
    return _wikiById.get(String(id)) || null;
  }

  /* 官方 builds API 大部分裝備冇圖；exiled-order 社群站有 64×64 裝備貼圖
     js/data-exiled-eq.js 提供法文名 → 90xxx ID 對照，只作最後 fallback */
  const EXILED_EQ = window.SAO_EXILED_EQ || {};

  /* 攻略本 sprite sheet：equip/props 是 16 欄（每格 48px），items 是 8 欄（每格 64px） */
  const SHEETS = {
    equip: { url: GUIDE_BASE + "equip.png", cols: 16 },
    props: { url: GUIDE_BASE + "props.png", cols: 16 },
    items: { url: GUIDE_BASE + "items.png", cols: 8 },
  };
  /** 由 AI／材質包衍生的本地 3D 模型渲染，存成本地 asset，離線也可用（不下載遠端圖） */
  const LOCAL_EQ_IMAGES = {
    "casque des bois ancien et martiaux": "img/eq/casque-bois-martiaux.png",
  };
  const iconKey = (s) => norm(s).replace(/'+/g, "'");

  /** 攻略本的獨立 PNG（由遊戲截圖／官方模型裁切），優先於 sprite sheet */
  function guideIconUrl(kind, item) {
    const names = [item.name];
    const hit = itemNameInfo(kind, item);
    if (hit.en && hit.en !== item.name) names.push(hit.en);
    for (const nm of names) {
      const path = (NAMES.icons || {})[iconKey(nm)];
      if (path) return GUIDE_BASE + path.replace(/^\/+/, "");
    }
    return "";
  }

  /** 回傳 { type: "image" | "sprite" | "render" | "none" }；sprite 用 spriteStyle() 轉成 CSS */
  function itemIconInfo(kind, item) {
    if (!item) return { type: "none" };
    const key = iconKey(item.name);

    /* 0. 材質包核對後發現同而家圖片唔一樣嘅 entry：強制用材質包 model。
        其他 entry 維持原本次序不變。 */
    const FORCE = window.SAO_PACK_IMAGE_FORCE || {};
    const forced = kind === "eq" ? FORCE.eq?.[item.key] : FORCE.wiki?.[String(item.id)];
    if (forced && (window.SAO_RENDER_ASSETS?.models || {})[forced]) {
      return { type: "render", stem: forced };
    }

    /* 1. 本地 AI／材質包衍生圖優先（只用於官方無 static icon 嘅物品） */
    if (kind === "eq") {
      const local = LOCAL_EQ_IMAGES[key];
      if (local) return { type: "image", url: local };

      /* 同一件物品：直接 reuse 圖鑑嘅圖片邏輯，兩個 view 保證一致 */
      const wid = EQ_WIKI[item.key];
      if (wid != null && !EQ_ICON_SKIP.has(item.key)) {
        const w = wikiById(wid);
        if (w) return itemIconInfo("wiki", w);
      }
    }

    const own = kind === "wiki" ? item.image_url : item.icon;

    /* 2. 已知官方／模型錯圖的物品直接用 exiled-order 對應 ID 圖。
       黑名單路徑代表官方 static 圖唔可信，而 model 亦可能跟住錯，
       所以唔經過 render，直接攞 id 對應嘅單件物品圖。 */
    if (kind === "wiki" && item.id && !EXILED_ITEM_DEAD.has(item.id) &&
        !BAD_EXILED_WIKI_IDS.has(item.id) &&
        (WRONG_WIKI_IMAGE_IDS.has(item.id) || BAD_OFFICIAL_IMAGES.has(own)))
      return { type: "image", url: EXILED_ITEM_BASE + item.id + ".png?v=2" };

    /* 3. 官方 static 圖優先，但 404 或材質貼圖／動畫幀表要跳過 */
    if (own && !IMAGE_DEAD.has(own) && !IMAGE_TEXTURE.has(own) &&
        !EXTRA_TEXTURE_IMAGES.has(own) && !BAD_OFFICIAL_IMAGES.has(own))
      return { type: "image", url: /^https?:/i.test(own) ? own : API_BASE + own };

    /* 4. 官方有 item model：交畀本地 WebGL renderer 即時畫大圖 */
    const MM = window.SAO_MODEL_MAP || {};
    const stem = kind === "eq" ? MM.eq[item.key] : MM.wiki[String(item.id)];
    if (stem) return { type: "render", stem };

    /* 5. exiled-order 社群圖（只有官方同 model 都冇先用） */
    if (kind === "eq") {
      const exiledId = EXILED_EQ[key];
      if (exiledId) return { type: "image", url: EXILED_ITEM_BASE + exiledId + ".png?v=2" };
    }
    if (kind === "wiki" && item.id && !EXILED_ITEM_DEAD.has(item.id) &&
        !BAD_EXILED_WIKI_IDS.has(item.id)) {
      return { type: "image", url: EXILED_ITEM_BASE + item.id + ".png?v=2" };
    }

    /* 6. 攻略本只作最後備份，唔好再覆蓋官方／render 圖 */
    const guide = guideIconUrl(kind, item);
    if (guide) return { type: "image", url: guide };
    if (kind === "eq") {
      const sp = (NAMES.eqSprites || {})[key];
      const sheet = sp && SHEETS[sp.sheet];
      if (sheet) return { type: "sprite", url: sheet.url, cols: sheet.cols, ic: sp.ic };
      const mapped = (NAMES.eqImages || {})[key];
      if (mapped) return { type: "image", url: /^https?:/i.test(mapped) ? mapped : API_BASE + mapped };
    }
    if (kind === "wiki") {
      const ic = (NAMES.wikiSprites || {})[iconKey(itemNameInfo("wiki", item).en)];
      if (ic != null) return { type: "sprite", url: SHEETS.items.url, cols: SHEETS.items.cols, ic };
    }
    return { type: "none" };
  }

  /* ---------- 資料來源標記 ----------
     每件裝備嘅數值只有兩種可能出處，UI 必須講清楚，唔可以扮全部一樣可信：
       api     官方 API（data/items.json）有對應記錄，但係 2026-06-03 嘅快照
       tooltip 只得站內 lore 原文（多數法文），無任何官方記錄可核對
     另有 patch：官方 patch note 有覆蓋（現時 2026-12-12；p=1，唔影響 s）
     注意：唔可以叫佢「遊戲 tooltip」—— 我哋只知係站內收錄嘅 lore 文字，
     冇辦法證明同遊戲現時顯示一致。
     回傳 { s, tone, label, date, title }；tone 用 ok / info / raw。 */
  function verifyInfo(item) {
    if (!item) return null;
    const V = window.SAO_VERIFY || {};
    const rec = (V.items || {})[item.key];
    if (!rec) return { s: "unknown", tone: "muted", label: "?", date: "", title: "" };

    const zh = isZh();
    const apiDate = (V.api && V.api.date) || "";
    const patchDate = (V.patch && V.patch.date) || "";
    const s = rec.s || "tooltip";
    const hasPatch = !!rec.p;

    if (s === "api") {
      const itemDate = rec.d || apiDate;
      const bits = [zh
        ? `官方 API #${rec.id}（${itemDate} 更新）`
        : `Official API #${rec.id} (updated ${itemDate})`];
      if (rec.m === "loose") {
        bits.push(zh ? "API 名稱同遊戲寫法有少少差異（例如 en／de）" : "API name differs slightly (e.g. en vs de)");
      }
      if (rec.lv != null) {
        bits.push(zh
          ? `API 記錄需求等級 ${rec.lv}，同站內 lore 原文唔一致`
          : `API record says level ${rec.lv}, which differs from the site lore text`);
      }
      if (hasPatch && patchDate) {
        bits.push(zh ? `另有 ${patchDate} patch note 覆蓋數值` : `Also changed by the ${patchDate} patch note`);
      }
      if (zh) bits.push(`API 只到 ${apiDate}，之後嘅平衡改動唔會反映`);
      else bits.push(`The API stops at ${apiDate}; later balance changes are not included`);
      return {
        s, tone: "ok", date: itemDate,
        label: hasPatch ? "API + patch" : "API",
        title: bits.join(zh ? "；" : "; "),
      };
    }

    /* lore 原文（唔係「遊戲 tooltip」） */
    const bits = [zh
      ? "只有站內 lore 原文，API 冇對應記錄，數值未經核對"
      : "Site lore text only; no matching API record; values unverified"];
    if (hasPatch && patchDate) {
      bits.push(zh ? `已按 ${patchDate} patch note 更新` : `Updated from the ${patchDate} patch note`);
    }
    return {
      s: "tooltip", tone: hasPatch ? "info" : "raw", date: hasPatch ? patchDate : "",
      label: hasPatch ? "Patch" : (zh ? "原文" : "Lore"),
      title: bits.join(zh ? "；" : "; "),
    };
  }

  /** 來源徽章 HTML（列表同詳情共用） */
  function verifyBadge(item) {
    const v = verifyInfo(item);
    if (!v || v.s === "unknown") return "";
    const date = v.date ? `<span class="vb-date">${esc(v.date.slice(5))}</span>` : "";
    return `<span class="vbadge ${v.tone}" title="${esc(v.title)}">${esc(v.label)}${date}</span>`;
  }

  /** 來源圖例（裝備頁頂部）：每種來源嘅件數同百分比，俾人一眼知成個資料庫幾成可信 */
  function verifyLegend(list) {
    const counts = { api: 0, tooltip: 0 };
    let n = 0;
    for (const x of list || []) {
      const v = verifyInfo(x);
      if (!v || v.s === "unknown") continue;
      n++;
      if (counts[v.s] != null) counts[v.s]++;
    }
    if (!n) return "";
    const zh = isZh();
    const pct = (c) => Math.round((c / n) * 100) + "%";
    const rows = [
      ["ok", zh ? "API 官方記錄" : "API record", counts.api,
        zh ? "官方 API 有對應記錄（2026-06-03 快照），數值可以對照"
          : "Matched in the official API (snapshot 2026-06-03); values can be cross-checked"],
      ["raw", zh ? "只有原文" : "Lore only", counts.tooltip,
        zh ? "API 冇對應記錄，數值只有站內 lore 原文可查，未經核對"
          : "No API record; values come from the site lore text only and are unverified"],
    ];
    return `<div class="vlegend-row">${rows.map(([tone, label, c, title]) =>
      `<span class="vlegend ${tone}" title="${esc(title)}"><span class="vdot"></span>${esc(label)}<b>${c}</b><i>${pct(c)}</i></span>`
    ).join("")}</div>`;
  }

  /** 把 sprite 資料轉成 CSS，size 應為 16 的倍數以保持像素銳利 */
  function spriteStyle(info, size) {
    const cols = info.cols || 16;
    const x = (info.ic % cols) * size;
    const y = Math.floor(info.ic / cols) * size;
    return `background-image:url('${info.url}');background-size:${cols * size}px auto;background-position:-${x}px -${y}px`;
  }

  /** 相容舊呼叫：只回傳可直接放進 <img src> 的網址 */
  function itemImage(kind, item) {
    const v = itemIconInfo(kind, item);
    return v.type === "image" ? v.url : "";
  }

  /** 表格副標：原名 + 另一語言（去掉已顯示的那個） */
  function itemSubName(kind, item) {
    const v = itemNameInfo(kind, item);
    const primary = isZh() ? v.zh : v.en;
    const alt = isZh() ? v.en : v.zh;
    const out = [];
    if (v.orig && v.orig !== primary) out.push(v.orig);
    if (alt && alt !== primary && alt !== v.orig) out.push(alt);
    return out.join(" · ");
  }

  /** 去掉 lore 譯文開頭嘅圖示符號，保留中英文字數字 */
  function cleanSetLabel(s) {
    return String(s || "").replace(/^[^\u4e00-\u9fffA-Za-z0-9\[]+/u, "").trim();
  }

  /** 由 item 完整 tip.lore 對照取得套裝名中文 */
  function setNameFromLore(item, fr) {
    const want = norm(String(fr || "").replace(/^Set\s+/i, ""));
    const src = (item && item.tip && item.tip.lore) || (item && item.lore) || [];
    for (const raw of src) {
      const line = loreLineInfo(String(raw || "").replace(/§./g, "").trim());
      if (line.kind !== "set") continue;
      if (norm(String(line.value).replace(/^Set\s+/i, "")) !== want) continue;
      const zh = cleanSetLabel(line.zh);
      if (zh && zh !== line.value) return zh;
    }
    return "";
  }

  /** lore 中的 "Set XXX" → 中文／英文套裝名 */
  function setName(fr, item) {
    const label = String(fr || "");
    let hit = item && item.name ? SET_BY_MEMBER[norm(item.name)] : null;
    if (!hit) hit = SET_BY_NAME[norm(label.replace(/^Set\s+/i, ""))] || SET_BY_NAME[norm(label)];
    if (!hit) return (isZh() && setNameFromLore(item, label)) || label;
    return isZh() ? (hit.zh || setNameFromLore(item, label) || label) : (hit.en || label);
  }

  function nodeName(n) {
    const nm = n.name || {};
    const raw = nm[isZh() ? "zh" : "en"] || nm.en || n.id;
    const hit = NAMES.skills[norm(raw)] || NAMES.skills[norm(nm.en)]
      || NAMES.skills[norm(n.id).replace(/_/g, " ")];
    if (hit) return isZh() ? (hit.zh || raw) : (hit.en || raw);
    return raw;
  }
  /* 衍生技能資料：截圖描述／卷軸／上限。全部只係參考，唔係完整遊戲數據。 */
  function skillInfo(n) {
    const id = typeof n === "string" ? n : (n && n.id);
    return (window.SAO_SKILL_INFO && window.SAO_SKILL_INFO[id]) || {};
  }
  function nodeDesc(n) {
    /* 有截圖描述就先用；唔係就沿用天賦樹描述 */
    const extra = skillInfo(n);
    if (extra.desc) return extra.desc;
    const d = n.description || {};
    const arr = d.en || d[isZh() ? "zh" : "en"] || [];
    const lines = Array.isArray(arr) ? arr : String(arr).split("\n");
    if (!isZh()) return lines.join("\n");
    /* trees.json 的 zh 描述仍是英文原文；逐行用本地對照表翻譯 */
    const dict = window.SAO_TREE_DESC_ZH || {};
    return lines.map((line) => dict[line] || line).join("\n");
  }
  function nodeDescSource(n) {
    const s = skillInfo(n).source;
    return s || (isZh() ? "天賦樹描述" : "Talent tree description");
  }
  function nodeCat(n) {
    const c = n.category || {};
    const raw = c.en || "";
    const zh = D.NODE_CAT[raw];
    if (zh) return isZh() ? zh.zh : zh.en;
    // 技能分支名稱（例如 "Evasive Shot"）直接用原文
    return raw;
  }
  function treeName(tree) {
    const dn = tree.displayName || {};
    return dn[isZh() ? "zh" : "en"] || dn.en || tree.id;
  }

  /* ---------------- 圖鑑物品的屬性 ---------------- */
  function wikiStats(item) {
    const out = [];
    const num = (v) => (v == null || v === "" || v === "-" ? null : Number(v));
    const d = num(item.damage), h = num(item.health), f = num(item.defense);
    if (d != null && !Number.isNaN(d)) out.push({ info: { en: "Damage", zh: "攻擊" }, value: d, unit: "" });
    if (h != null && !Number.isNaN(h)) out.push({ info: { en: "Health", zh: "生命" }, value: h, unit: "" });
    if (f != null && !Number.isNaN(f)) out.push({ info: { en: "Defense", zh: "防禦" }, value: f, unit: "" });
    for (const [k, v] of Object.entries(item.identifications || {})) {
      out.push({ info: identInfo(k), value: typeof v === "number" ? v : null, raw: v, unit: "" });
    }
    return out;
  }

  /* ---------------- 天賦樹彙整 ---------------- */
  function treeStatMap(tree, allocated) {
    const map = new Map();
    for (const n of tree.nodes) {
      if (!allocated.has(n.id)) continue;
      for (const s of n.stats || []) {
        const info = treeStatInfo(s.stat);
        const cur = map.get(info.en) || { info, value: 0, count: 0 };
        cur.value += s.value;
        cur.count++;
        map.set(info.en, cur);
      }
    }
    return map;
  }

  /* ---------------- 職業基礎數值：優先用使用者實測 snapshot，其次 wiki base + 每級成長 ---------------- */
  function classStatAgg(cls, level) {
    const map = new Map();
    const lv = Math.max(1, Math.min(200, Math.floor(Number(level) || 1)));
    map.level = lv;
    const liveTable = (NAMES.classStatsLive || {})[cls];
    const live = liveTable && liveTable[String(lv)];
    const defs = (NAMES.classStats || {})[cls];
    if (!live && !defs) { map.source = "none"; return map; }
    const add = (s, mult) => {
      if (!s || s.value == null || !mult) return;
      const cur = map.get(s.key) || { info: { en: s.en, zh: s.zh }, value: 0, units: new Set(), count: 0 };
      cur.value += s.value * mult;
      if (s.unit) cur.units.add(s.unit);
      cur.count++;
      map.set(s.key, cur);
    };
    if (live && live.length) {
      for (const s of live) add(s, 1);
      map.source = "live";
    } else {
      for (const s of defs.base || []) add(s, 1);
      for (const s of defs.perLv || []) add(s, lv - 1);
      map.source = "argo";
    }
    return map;
  }

  /* ---------------- DOM 小工具 ---------------- */
  function html(strings, ...vals) {
    return strings.reduce((acc, s, i) => acc + s + (i < vals.length ? vals[i] : ""), "");
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._timer);
    el._timer = setTimeout(() => { el.hidden = true; }, 1900);
  }

  function openModal(innerHtml) {
    document.getElementById("modal-body").innerHTML = innerHtml;
    document.getElementById("modal").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    document.getElementById("modal").hidden = true;
    document.body.style.overflow = "";
  }

  /* 符文：裝備嘅 tooltip 先列插槽顏色；wiki 嘅 gem_stone 就係可插入嘅符文 */
  function runeSlots(eq) {
    if (!eq) return [];
    const lines = (eq.tip && Array.isArray(eq.tip.lore)) ? eq.tip.lore
      : (Array.isArray(eq.lore) ? eq.lore : []);
    const clean = lines.map((s) => String(s).replace(/§./g, "")).join("\n");
    const out = [];
    const re = /Emplacement de Rune \(([^)]+)\)/gi;
    let m;
    while ((m = re.exec(clean))) out.push(m[1].trim());
    return out;
  }

  let RUNE_CATALOG = null;
  function runeCatalog() {
    if (RUNE_CATALOG) return RUNE_CATALOG;
    const items = Array.isArray(window.SAO_ITEMS) ? window.SAO_ITEMS
      : Object.values(window.SAO_ITEMS || {});
    RUNE_CATALOG = items.filter((it) => it && it.category === "gem_stone" && /^Rune/i.test(it.name || ""));
    return RUNE_CATALOG;
  }
  function runeById(id) {
    if (id == null || id === "") return null;
    const want = String(id);
    return runeCatalog().find((r) => String(r.id) === want) || null;
  }
  /* 將 identifications 嘅英文 key 對應返 parseLore() 用嘅 key/unit，
     令符文數值可以直接同裝備、天賦、套裝加埋一齊 */
  function runeStats(rune) {
    if (!rune || !rune.identifications) return [];
    const zhToInfo = new Map();
    for (const [fr, info] of Object.entries(D.STAT_FR || {})) {
      if (!info || !info.zh) continue;
      const prev = zhToInfo.get(info.zh);
      if (!prev || (!prev.unit && info.unit)) zhToInfo.set(info.zh, { en: info.en || fr, unit: info.unit || "" });
    }
    const out = [];
    for (const [rawKey, value] of Object.entries(rune.identifications)) {
      if (value == null) continue;
      const k = String(rawKey).replace(/_/g, " ").replace(/HEAL BONUS/i, "Heal Bonus");
      const zh = (D.STAT_EN || {})[rawKey] || (D.STAT_EN || {})[k]
        || (D.STAT_FR || {})[rawKey]?.zh || (D.STAT_FR || {})[k]?.zh || k;
      const canon = zhToInfo.get(zh);
      const en = canon ? canon.en : k;
      const unit = canon ? canon.unit : "";
      const fr = Object.keys(D.STAT_FR || {}).find((label) =>
        D.STAT_FR[label].en === en && D.STAT_FR[label].zh === zh) || zh;
      out.push({ key: en, fr, en, zh, raw: rawKey, value, unit });
    }
    return out;
  }

  window.Lib = {
    get lang() { return lang; },
    isZh, t, setLang, esc, fmt, fmtSigned, norm, classMatches,
    glyphHtml, glyphText,
    stripIcon, statInfo, identInfo, treeStatInfo, statName, snakeToTitle, gameStatLabels, gameStatInfo,
    parseValue, parseLore, parseTooltipLore, loreLineInfo, itemSetInfo, wikiRarity, rarityName, eqRarity,
    slotName, slotGroupName, className, categoryName, itemNameInfo, itemName, itemSubName,
    itemClassMatches, itemClassLabel,
    itemImage, itemIconInfo, verifyInfo, verifyBadge, verifyLegend, spriteStyle, setName,
    nodeName, nodeDesc, nodeDescSource, skillInfo, nodeCat, treeName,
    wikiStats, treeStatMap, classStatAgg, html, toast, openModal, closeModal,
    runeSlots, runeCatalog, runeById, runeStats,
  };
})();
