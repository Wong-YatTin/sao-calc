/* 點擊任何 item 圖示放大：靜態圖 / sprite / 本地 WebGL render 都支援。 */
(function () {
  "use strict";

  const ZOOM_SPRITE = 256; // sprite 放大邊長（像素，保持像素風）
  const ZOOM_RENDER = 256; // render 請求邊長；renderer 會再按 DPR 提升至 1024px，避免放大後模糊

  function spriteInfo(el) {
    const st = el.style;
    const bg = st.backgroundImage || "";
    const m = /url\((['"]?)(.*?)\1\)/.exec(bg);
    const sz = /^([\d.]+)px/.exec(st.backgroundSize || "");
    const pos = /^-([\d.]+)px\s+-([\d.]+)px/.exec(st.backgroundPosition || "");
    if (!m || !sz || !pos) return null;
    const curIcon = Number(el.dataset.spriteSize) || (el.classList.contains("small") ? 32 : 64);
    const sheetPx = Number(sz[1]);
    const cols = Math.round(sheetPx / curIcon);
    if (!cols) return null;
    const ic = Math.round(Number(pos[1]) / curIcon) + Math.round(Number(pos[2]) / curIcon) * cols;
    return { url: m[2], cols, ic };
  }

  function show(srcHtml, caption) {
    const L = window.Lib;
    const cap = L.esc(caption || "");
    L.openModal(
      '<div class="zoom-box"><div id="zoom-target">' + srcHtml + '</div></div>' +
      (cap ? '<div class="zoom-cap">' + cap + '</div>' : "")
    );
  }

  async function zoom(el) {
    const L = window.Lib;
    const caption = el.getAttribute("title") || el.getAttribute("aria-label") || "";
    const img = el.tagName === "IMG" ? el : el.querySelector("img");

    if (img && img.getAttribute("src")) {
      show('<img class="zoom-img" src="' + L.esc(img.getAttribute("src")) + '" alt="' + L.esc(caption) + '">', caption);
      return;
    }

    const spriteEl = el.classList.contains("sprite") || el.classList.contains("thumb-sprite")
      ? el : el.querySelector(".sprite, .thumb-sprite");
    if (spriteEl) {
      const info = spriteInfo(spriteEl);
      if (info) {
        show('<div class="zoom-sprite" style="' + L.spriteStyle(info, ZOOM_SPRITE) + '"></div>', caption);
        return;
      }
    }

    const stemEl = el.hasAttribute("data-render-stem") ? el : el.querySelector("[data-render-stem]");
    const stem = stemEl && stemEl.getAttribute("data-render-stem");
    if (stem && window.SAO_RENDERER) {
      // 用實際顯示像素 render，避免 1024px 縮去 520px 時模糊
      const cssPx = Math.min(window.innerWidth * 0.9, 520);
      const px = Math.round(cssPx * (window.devicePixelRatio || 1));
      const url = await window.SAO_RENDERER.render(stem, px, { exact: true });
      if (url) {
        show('<img class="zoom-img zoom-render" src="' + url + '" alt="' + L.esc(caption) + '">', caption);
        return;
      }
    }
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("#modal-close")) return;
    const el = e.target.closest(".item-icon, [data-render-stem], .zoom-thumb");
    if (!el) return;
    e.preventDefault();
    e.stopPropagation();
    zoom(el);
  }, true);
})();
