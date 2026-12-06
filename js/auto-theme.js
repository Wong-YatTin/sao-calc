/* ============================================================
   自動配色 — 揀一隻底色 = 一個主題
   其餘輔助色（accent / brass / contrast / good / warn / bad / bg / panel）
   全部由底色 HSL 和諧計出，唔局限於 16 隻色，亦唔止兩隻。
   純前端 / static；用 inline CSS variables 覆蓋 dark / light
   ============================================================ */
(function () {
  "use strict";

  /* 16 隻底色，全部有 SAO 出處：
     艾恩葛朗特／愛麗絲化／系統光／黃銅 + 遊戲 rarity 色 + 公會色 + 世界樹 */
  const PALETTE = [
    { c: "#0B1420", zh: "艾恩葛朗特夜空", en: "Aincrad Night" },
    { c: "#EDF2F5", zh: "愛麗絲化黎明", en: "Alicization Dawn" },
    { c: "#C9A45C", zh: "劍柄黃銅", en: "Hilt Brass" },
    { c: "#5BC8E8", zh: "系統之光", en: "System Light" },
    { c: "#D64550", zh: "血盟騎士團緋紅", en: "Blood Oath Crimson" },
    { c: "#ACF798", zh: "普通綠（稀有度）", en: "Common Green" },
    { c: "#498EF2", zh: "稀有藍（稀有度）", en: "Rare Blue" },
    { c: "#C2A9FF", zh: "史詩紫（稀有度）", en: "Epic Purple" },
    { c: "#F9DB1A", zh: "傳說金（稀有度）", en: "Legendary Gold" },
    { c: "#FF97DC", zh: "神話玫瑰（稀有度）", en: "Mythic Rose" },
    { c: "#4CBF7A", zh: "世界樹翠綠", en: "Yggdrasil Green" },
    { c: "#2B4FA8", zh: "水精靈深藍", en: "Undine Deep" },
    { c: "#FF7A29", zh: "火精靈炎紅", en: "Salamander Flame" },
    { c: "#3ACBB4", zh: "風精靈天青", en: "Sylph Teal" },
    { c: "#6D4C41", zh: "地精褐土", en: "Gnome Earth" },
    { c: "#A9B8C6", zh: "貓妖銀白", en: "Cait Sith Silver" }
  ];

  const KEY = "sao-auto-theme";
  const TOKENS = [
    "--bg", "--bg-soft", "--panel", "--panel-2",
    "--line", "--line-str", "--fg", "--fg-dim", "--fg-faint",
    "--accent", "--accent-ink", "--violet", "--good", "--bad", "--warn",
    "--brass", "--tree-glow", "--tree-link", "--tree-text-stroke", "--tree-root-stroke"
  ];

  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const valid = (i) => Number.isInteger(i) && i >= 0 && i < PALETTE.length;

  function hexToHsl(hex) {
    const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex);
    if (!m) return { h: 200, s: 50, l: 50 };
    const r = parseInt(m[1], 16) / 255,
          g = parseInt(m[2], 16) / 255,
          b = parseInt(m[3], 16) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    const l = (mx + mn) / 2;
    let h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      if (mx === r) h = ((g - b) / d) % 6;
      else if (mx === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
      if (h < 0) h += 360;
    }
    return { h: h, s: s * 100, l: l * 100 };
  }

  function css(h, s, l, a) {
    h = ((h % 360) + 360) % 360;
    return "hsla(" + Math.round(h) + ", " + Math.round(clamp(s, 0, 100)) +
      "%, " + Math.round(clamp(l, 0, 100)) + "%, " + (a == null ? 1 : a) + ")";
  }

  function hslRgb(h, s, l) {
    s /= 100; l /= 100;
    const k = (n) => ((n + h / 30) % 12 + 12) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [f(0), f(8), f(4)].map((v) => Math.round(clamp(v * 255, 0, 255)));
  }

  function hex(h, s, l) {
    return ("#" + hslRgb(h, s, l).map((v) => v.toString(16).padStart(2, "0")).join("")).toUpperCase();
  }

  function rgbOfHex(value) {
    const n = parseInt(String(value).replace("#", ""), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function rgbDistance(a, b) {
    return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  }

  /* 避免輔助色同底色／其它輔助色「差唔多」：逐級轉 hue / 亮度搵一個夠遠嘅色 */
  function separate(colours, baseHex) {
    const used = [rgbOfHex(baseHex)];
    return colours.map((o) => {
      let chosen = null;
      for (let step = 0; step < 24 && !chosen; step++) {
        for (const l of [o.l, 34, 48, 62, 76]) {
          const h = (o.h + step * 15) % 360;
          const rgb = hslRgb(h, o.s, l);
          if (used.every((u) => rgbDistance(rgb, u) >= 62)) {
            chosen = { h: h, s: o.s, l: l };
            break;
          }
        }
      }
      if (!chosen) chosen = { h: (o.h + 180) % 360, s: o.s, l: 50 };
      used.push(hslRgb(chosen.h, chosen.s, chosen.l));
      return chosen;
    });
  }

  /* 一隻底色 → 整套 theme；aux 色由 hue 旋轉 / 基準色計出，唔係由 16 隻色揀 */
  function derive(m, light) {
    const base = hexToHsl(PALETTE[m].c);
    const H = base.h;
    const A = H + 32;       /* 類比色：黃銅 / 五金 */
    const C = H + 152;      /* 對比色：紫光 / 能量 */

    const c = {
      bg:       { h: H, s: light ? 30 : 34, l: light ? 96 : 8 },
      bgSoft:   { h: H, s: light ? 28 : 32, l: light ? 92 : 12 },
      panel:    { h: H, s: light ? 32 : 30, l: light ? 88 : 22 },
      panel2:   { h: H, s: light ? 26 : 28, l: light ? 82 : 27 },
      fg:       { h: H, s: light ? 40 : 24, l: light ? 14 : 95 },
      fgDim:    { h: H, s: light ? 26 : 18, l: light ? 36 : 72 },
      fgFaint:  { h: H, s: light ? 20 : 16, l: light ? 50 : 58 },
      accent:   { h: H, s: light ? 72 : 76, l: light ? 32 : 68 },
      accentInk:{ h: H, s: light ? 20 : 60, l: light ? 98 : 8 },
      brass:    { h: A, s: light ? 62 : 66, l: light ? 36 : 68 },
      contrast: { h: C, s: light ? 58 : 64, l: light ? 38 : 78 },
      good:     { h: 145, s: light ? 62 : 66, l: light ? 30 : 70 },
      bad:      { h: 3,   s: light ? 64 : 70, l: light ? 44 : 66 },
      warn:     { h: 38,  s: light ? 68 : 72, l: light ? 36 : 65 }
    };

    /* aux 色唔好同底色／其它 aux 撞色；語意色（good/bad/warn）只微調 */
    const distinct = separate([
      c.accent, c.brass, c.contrast, c.good, c.warn, c.bad
    ], PALETTE[m].c);
    c.accent = distinct[0]; c.brass = distinct[1]; c.contrast = distinct[2];
    c.good = distinct[3]; c.warn = distinct[4]; c.bad = distinct[5];
    const v = (o) => css(o.h, o.s, o.l);
    const a = (o, alpha) => css(o.h, o.s, o.l, alpha);

    const tokens = {
      "--bg": v(c.bg), "--bg-soft": v(c.bgSoft),
      "--panel": v(c.panel), "--panel-2": v(c.panel2),
      "--line": a(c.fg, light ? .13 : .10), "--line-str": a(c.fg, light ? .28 : .22),
      "--fg": v(c.fg), "--fg-dim": v(c.fgDim), "--fg-faint": v(c.fgFaint),
      "--accent": v(c.accent), "--accent-ink": v(c.accentInk),
      "--violet": v(c.contrast), "--good": v(c.good), "--bad": v(c.bad), "--warn": v(c.warn),
      "--brass": v(c.brass),
      "--tree-glow": a(c.accent, light ? .12 : .13),
      "--tree-link": a(c.fg, light ? .22 : .20),
      "--tree-text-stroke": light ? "rgba(255,255,255,.72)" : "rgba(0,0,0,.65)",
      "--tree-root-stroke": light ? v(c.fg) : "#FFFFFF"
    };

    /* 畀用家睇：一隻底色 + 自動配搭出嚟嘅輔助色（唔止兩隻） */
    const preview = [
      { label: "底色 / Base", color: PALETTE[m].c },
      { label: "強調 / Accent", color: hex(c.accent.h, c.accent.s, c.accent.l) },
      { label: "同系色 / Analogous", color: hex(c.brass.h, c.brass.s, c.brass.l) },
      { label: "對比 / Contrast", color: hex(c.contrast.h, c.contrast.s, c.contrast.l) },
      { label: "良好 / Good", color: hex(c.good.h, c.good.s, c.good.l) },
      { label: "警告 / Warn", color: hex(c.warn.h, c.warn.s, c.warn.l) },
      { label: "危險 / Bad", color: hex(c.bad.h, c.bad.s, c.bad.l) }
    ];
    return { tokens: tokens, preview: preview };
  }

  function read() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && typeof s.on === "boolean" && valid(s.m)) return { on: s.on, m: s.m };
    } catch (_) { /* ignore old/corrupt value */ }
    return { on: false, m: 3 };
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

  let state = read();

  function clear() {
    const root = document.documentElement;
    TOKENS.forEach((k) => root.style.removeProperty(k));
    root.removeAttribute("data-auto-theme");
  }

  function apply() {
    if (!state.on) { clear(); refresh(); return; }
    const light = document.documentElement.getAttribute("data-theme") === "light";
    const result = derive(state.m, light);
    const root = document.documentElement;
    TOKENS.forEach((k) => { if (result.tokens[k] != null) root.style.setProperty(k, result.tokens[k]); });
    root.setAttribute("data-auto-theme", String(state.m));
    refresh(result.preview);
  }

  function pick(i) { if (!valid(i)) return; state.on = true; state.m = i; save(); apply(); }
  function reset() { state.on = false; save(); apply(); }

  function el(tag, style, text) {
    const n = document.createElement(tag);
    if (style) Object.assign(n.style, style);
    if (text != null) n.textContent = text;
    return n;
  }

  let panel = null, infoEl = null, previewEl = null, swatches = [];

  function refresh(preview) {
    if (!panel) return;
    swatches.forEach((b, i) => {
      b.style.borderColor = (state.on && i === state.m) ? "var(--fg)" : "transparent";
    });
    if (infoEl) {
      const p = PALETTE[state.m];
      infoEl.textContent = state.on
        ? "底色 " + p.zh + " / " + p.en + "　→　自動配搭 " + (preview ? preview.length - 1 : 8) + " 隻輔助色"
        : "揀一隻底色，其它輔助色自動配搭 / Pick one base, the rest is matched";
    }
    if (previewEl && preview) {
      previewEl.replaceChildren();
      preview.forEach((row) => {
        const line = el("div", { display: "flex", alignItems: "center", gap: "8px", marginBottom: "3px" });
        line.appendChild(el("span", {
          display: "inline-block", width: "18px", height: "18px", flex: "none",
          background: row.color, border: "1px solid var(--line-str)"
        }));
        line.appendChild(el("span", { flex: "1", color: "var(--fg-dim)" }, row.label));
        line.appendChild(el("span", { font: "11px ui-monospace, monospace", color: "var(--fg-faint)" }, row.color));
        previewEl.appendChild(line);
      });
    }
  }

  function buildPanel() {
    panel = el("div", {
      position: "fixed", top: "56px", right: "16px", zIndex: "9999",
      width: "300px", maxWidth: "calc(100vw - 32px)",
      background: "var(--panel)", color: "var(--fg)",
      border: "1px solid var(--line-str)", padding: "12px",
      boxShadow: "0 12px 32px rgba(0,0,0,.45)",
      font: "13px/1.5 system-ui, sans-serif"
    });
    panel.id = "auto-theme-panel";
    panel.hidden = true;

    const head = el("div", { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" });
    head.appendChild(el("strong", {}, "自動配色 / Auto colour"));
    const close = el("button", {
      background: "none", border: "0", color: "var(--fg-dim)", cursor: "pointer", fontSize: "16px"
    }, "×");
    close.title = "關閉 / Close";
    close.addEventListener("click", closePanel);
    head.appendChild(close);
    panel.appendChild(head);

    infoEl = el("div", { color: "var(--fg-dim)", marginBottom: "8px", minHeight: "38px" });
    panel.appendChild(infoEl);

    const grid = el("div", { display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: "6px", marginBottom: "10px" });
    PALETTE.forEach((p, i) => {
      const b = el("button", {
        height: "28px", background: p.c, border: "2px solid transparent",
        cursor: "pointer", padding: "0"
      });
      b.title = p.zh + " / " + p.en;
      b.addEventListener("click", () => pick(i));
      swatches[i] = b;
      grid.appendChild(b);
    });
    panel.appendChild(grid);

    previewEl = el("div", {
      borderTop: "1px solid var(--line)", paddingTop: "8px", marginBottom: "8px",
      maxHeight: "230px", overflowY: "auto"
    });
    panel.appendChild(previewEl);

    const resetBtn = el("button", {
      width: "100%", padding: "5px", cursor: "pointer",
      background: "var(--bg-soft)", color: "var(--fg-dim)", border: "1px solid var(--line-str)"
    }, "用返原廠色 / Default");
    resetBtn.addEventListener("click", reset);
    panel.appendChild(resetBtn);

    document.body.appendChild(panel);
    refresh();
  }

  function toggle() {
    if (!panel) return;
    panel.hidden = !panel.hidden;
    if (!panel.hidden) {
      const light = document.documentElement.getAttribute("data-theme") === "light";
      refresh(state.on ? derive(state.m, light).preview : null);
    }
  }
  function closePanel() { if (panel) panel.hidden = true; }

  document.addEventListener("click", (e) => {
    const btn = document.getElementById("auto-theme-toggle");
    if (!panel || panel.hidden || !btn) return;
    if (panel.contains(e.target) || btn.contains(e.target)) return;
    closePanel();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePanel(); });

  const api = {
    PALETTE: PALETTE, apply: apply, toggle: toggle, close: closePanel,
    pick: pick, reset: reset, derive: derive
  };
  Object.defineProperty(api, "state", { get: () => ({ on: state.on, m: state.m }) });
  window.AutoTheme = api;

  buildPanel();
  apply();
})();
