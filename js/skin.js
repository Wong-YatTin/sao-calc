/* Aincrad 分層索引 — 副本專用 skin。
   rail 留喺 #app 外面，篩選只前端隱藏行；另外加 ring、系統讀數同對比托盤。 */
(function () {
  "use strict";
  const app = document.getElementById("app");
  if (!app) return;

  const CH = { equipment: "01", wiki: "02", trees: "03", planner: "04", stats: "05", builds: "06" };
  let shell = null;
  let rail = null;
  let tray = null;
  let built = false;
  let lastClick = 0;
  let lastCmp = 0;
  const cmp = new Map();

  function route() {
    const m = (location.hash || "").match(/^#\/([a-z]+)/);
    return m ? m[1] : "equipment";
  }

  function isEn() {
    if (window.Lib && typeof window.Lib.isZh === "function") return !window.Lib.isZh();
    return document.documentElement.lang !== "zh-Hant";
  }

  function ensureShell() {
    if (shell && shell.isConnected) return shell;
    shell = document.createElement("div");
    shell.className = "aincrad-shell";
    if (app.parentNode) {
      app.parentNode.insertBefore(shell, app);
      shell.appendChild(app);
    }
    return shell;
  }

  function ensureTray() {
    if (tray && tray.isConnected) return tray;
    tray = document.createElement("div");
    tray.className = "aincrad-tray";
    tray.hidden = true;
    tray.innerHTML =
      '<span class="tray-label">' + (isEn() ? "COMPARE" : "對比") + '</span>' +
      '<div class="tray-list"></div>' +
      '<button type="button" class="tray-go">' + (isEn() ? "Open matrix" : "開啟對比") + '</button>' +
      '<button type="button" class="tray-clear">' + (isEn() ? "Clear" : "清空") + '</button>';
    shell.appendChild(tray);
    tray.addEventListener("click", (e) => {
      const rm = e.target.closest("[data-rm]");
      if (rm) {
        cmp.delete(rm.dataset.rm);
        syncTray();
        markRows();
        return;
      }
      if (e.target.closest(".tray-go")) openCompare();
      if (e.target.closest(".tray-clear")) {
        cmp.clear();
        syncTray();
        markRows();
      }
    });
    return tray;
  }

  function slotInputs() {
    return [].slice.call(app.querySelectorAll('input[data-fchip="slots"]'), 0, 14);
  }

  function slotLabel(inp) {
    const lab = inp.closest("label");
    return lab ? lab.textContent.split(" · ")[0].trim() : inp.dataset.val;
  }

  function buildRail(inputs) {
    if (built) return;
    rail = document.createElement("aside");
    rail.className = "aincrad-rail";

    const status = document.createElement("div");
    status.className = "aincrad-status";
    const slots = document.createElement("div");
    slots.className = "aincrad-slots";

    const ring = document.createElement("div");
    ring.className = "aincrad-ring";
    ring.innerHTML = "<b>01</b><small>" + (isEn() ? "100F" : "100 層") + "</small>";
    status.appendChild(ring);

    const readout = document.createElement("div");
    readout.className = "aincrad-readout";
    status.appendChild(readout);

    const h = document.createElement("h2");
    h.textContent = isEn() ? "SLOTS" : "欄位";
    h.title = isEn() ? "Expand / collapse slots" : "展開／收合欄位";
    status.appendChild(h);

    const all = document.createElement("button");
    all.type = "button";
    all.className = "aincrad-slot";
    all.dataset.all = "slots";
    all.textContent = isEn() ? "All" : "全部";
    slots.appendChild(all);

    inputs.forEach((inp) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "aincrad-slot";
      b.dataset.val = inp.dataset.val;
      b.textContent = slotLabel(inp);
      slots.appendChild(b);
    });

    rail.appendChild(status);
    rail.appendChild(slots);

    shell.insertBefore(rail, app);
    built = true;
    rail.addEventListener("click", onRailClick);
    h.addEventListener("click", () => rail.classList.toggle("expanded"));
  }

  function syncRail(inputs) {
    if (!rail || rail.hidden) return;
    const set = window.ViewState && window.ViewState.eq && window.ViewState.eq.slots;
    if (!set) return;
    const h = rail.querySelector("h2");
    if (h) h.textContent = isEn() ? "SLOTS" : "欄位";
    const readout = rail.querySelector(".aincrad-readout");
    if (readout) {
      /* 92px rail 放唔下一行，拆兩行避免越過右邊框線 */
      readout.innerHTML =
        "<span>" + (isEn() ? "FLOOR 01 / 100" : "樓層 01 / 100") + "</span>" +
        "<span>" + (isEn() ? "FILTER " : "篩選 ") + set.size + "</span>";
    }
    [].forEach.call(rail.querySelectorAll(".aincrad-slot"), (b) => {
      if (b.dataset.all === "slots") {
        b.textContent = isEn() ? "All" : "全部";
        b.classList.toggle("on", set.size === 0);
        b.setAttribute("aria-pressed", set.size === 0 ? "true" : "false");
        return;
      }
      const inp = inputs.find((i) => i.dataset.val === b.dataset.val);
      if (inp) b.textContent = slotLabel(inp);
      const on = set.has(b.dataset.val);
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function onRailClick(e) {
    const b = e.target.closest(".aincrad-slot");
    if (!b) return;
    const now = Date.now();
    if (now - lastClick < 200) return;
    lastClick = now;

    const inputs = slotInputs();
    const state = window.ViewState && window.ViewState.eq;
    const set = state && state.slots;
    if (!set) return;

    if (b.dataset.all === "slots") {
      set.clear();
      inputs.forEach((i) => { i.checked = false; });
    } else {
      const inp = inputs.find((i) => i.dataset.val === b.dataset.val);
      if (!inp) return;
      inp.checked = !inp.checked;
      if (inp.checked) set.add(inp.dataset.val);
      else set.delete(inp.dataset.val);
    }
    applySlots();
  }

  function eqRowsByKey() {
    const map = new Map();
    try {
      const rows = (window.Views && window.Views._helpers && window.Views._helpers.eqAll) ? window.Views._helpers.eqAll() : [];
      rows.forEach((x) => map.set(x.slot + "#" + x._idx, x));
    } catch (_) { /* 資料未 load 好 */ }
    return map;
  }

  function applySlots() {
    const grp = app.querySelector('[data-fgroup="slots"]');
    if (!grp) {
      if (rail) rail.hidden = true;
      return;
    }
    const state = window.ViewState && window.ViewState.eq;
    const set = state && state.slots;
    if (!set) return;

    const inputs = slotInputs();
    inputs.forEach((b) => {
      const label = b.closest("label");
      if (label) label.classList.toggle("on", b.checked);
    });

    const allBtn = grp.querySelector('[data-fall="slots"]');
    const allLabel = allBtn ? allBtn.textContent.trim() : (isEn() ? "All" : "全部");
    if (allBtn) allBtn.classList.toggle("on", set.size === 0);
    const summary = grp.querySelector(".filter-summary b");
    if (summary) {
      summary.textContent = set.size
        ? Array.from(set).map((v) => {
            const box = inputs.find((b) => b.dataset.val === v);
            return box ? slotLabel(box) : v;
          }).join("、")
        : allLabel;
    }

    const map = eqRowsByKey();
    const rows = [].slice.call(app.querySelectorAll("table.grid tbody tr[data-eq]"));
    let shown = 0;
    rows.forEach((tr) => {
      const rec = map.get(tr.dataset.eq);
      const slots = rec ? (rec._slots || [rec.slot]) : [tr.dataset.eq.split("#")[0]];
      const ok = !set.size || slots.some((v) => set.has(v));
      tr.hidden = !ok;
      if (ok) shown++;
    });
    const count = app.querySelector(".count-line b");
    if (count) count.textContent = String(shown);
    markRows();
    syncRail(inputs);
  }

  function rowSnapshot(tr) {
    const cells = [].slice.call(tr.children);
    return {
      key: tr.dataset.eq,
      name: cells[1] ? cells[1].innerText.trim() : "",
      slot: cells[2] ? cells[2].innerText.trim() : "",
      tier: cells[3] ? cells[3].innerText.trim() : "",
      rarity: cells[4] ? cells[4].innerText.trim() : "",
      level: cells[5] ? cells[5].innerText.trim() : "",
      stats: cells[6] ? cells[6].innerText.trim() : ""
    };
  }

  function markRows() {
    const rows = [].slice.call(app.querySelectorAll("table.grid tbody tr[data-eq]"));
    rows.forEach((tr) => {
      let btn = tr.querySelector(".cmp-pick");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cmp-pick";
        btn.title = isEn() ? "Add to compare" : "加入對比";
        const cell = tr.querySelector("td.icon-cell") || tr.children[0];
        if (cell) cell.appendChild(btn);
      }
      const on = cmp.has(tr.dataset.eq);
      btn.textContent = on ? "−" : "+";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      tr.classList.toggle("cmp-on", on);
    });
  }

  app.addEventListener("click", (e) => {
    const btn = e.target.closest(".cmp-pick");
    if (!btn) return;
    const now = Date.now();
    if (now - lastCmp < 200) return;
    lastCmp = now;
    e.preventDefault();
    e.stopPropagation();
    const tr = btn.closest("tr[data-eq]");
    if (!tr) return;
    if (cmp.has(tr.dataset.eq)) cmp.delete(tr.dataset.eq);
    else cmp.set(tr.dataset.eq, rowSnapshot(tr));
    markRows();
    syncTray();
  }, true);

  function syncTray() {
    if (!tray) return;
    const active = cmp.size > 0;
    tray.hidden = !active;
    document.body.classList.toggle("has-cmp-tray", active);
    const list = tray.querySelector(".tray-list");
    if (!list) return;
    list.innerHTML = Array.from(cmp.values()).map((x) =>
      '<button type="button" class="tray-item" data-rm="' + x.key + '">' +
      (x.name.split("\n")[0] || x.key) + '<span aria-hidden="true">×</span></button>'
    ).join("");
    const go = tray.querySelector(".tray-go");
    if (go) go.textContent = (isEn() ? "Open matrix (" : "開啟對比 (") + cmp.size + ")";
    const label = tray.querySelector(".tray-label");
    if (label) label.textContent = isEn() ? "COMPARE" : "對比";
    const clear = tray.querySelector(".tray-clear");
    if (clear) clear.textContent = isEn() ? "Clear" : "清空";
  }

  function openCompare() {
    if (!cmp.size) return;
    const old = document.querySelector(".aincrad-compare");
    if (old) old.remove();
    const wrap = document.createElement("div");
    wrap.className = "aincrad-compare";
    const heads = [isEn() ? "Item" : "物品", isEn() ? "Slot" : "欄位", isEn() ? "Tier" : "階級",
      isEn() ? "Rarity" : "稀有度", isEn() ? "Level" : "等級", isEn() ? "Stats" : "主要屬性"];
    const body = Array.from(cmp.values()).map((x) =>
      "<tr><th>" + x.name.replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</th>" +
      ["slot", "tier", "rarity", "level", "stats"].map((k) =>
        "<td>" + (x[k] || "—").replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</td>").join("") + "</tr>"
    ).join("");
    wrap.innerHTML =
      '<div class="aincrad-compare-back"></div>' +
      '<section class="aincrad-compare-panel" role="dialog" aria-modal="true" aria-label="' +
      (isEn() ? "Comparison matrix" : "對比矩陣") + '">' +
      '<h2>' + (isEn() ? "SYSTEM COMPARE" : "系統對比") + '</h2>' +
      '<div class="aincrad-compare-scroll"><table class="grid"><thead><tr>' +
      heads.map((h) => "<th>" + h + "</th>").join("") +
      '</tr></thead><tbody>' + body + '</tbody></table></div>' +
      '<button type="button" class="cmp-close">' + (isEn() ? "Close" : "關閉") + '</button></section>';
    document.body.appendChild(wrap);
    const close = () => { wrap.remove(); document.removeEventListener("keydown", onKey); };
    const onKey = (ev) => { if (ev.key === "Escape") close(); };
    wrap.querySelector(".aincrad-compare-back").addEventListener("click", close);
    wrap.querySelector(".cmp-close").addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    wrap.querySelector(".cmp-close").focus();
  }

  function openDetail(html) {
    const old = document.querySelector(".aincrad-detail");
    if (old) old.remove();
    const wrap = document.createElement("div");
    wrap.className = "aincrad-detail";
    wrap.innerHTML =
      '<div class="aincrad-detail-back"></div>' +
      '<aside class="aincrad-detail-panel" role="dialog" aria-modal="true" aria-label="' +
      (isEn() ? "Item detail" : "物品詳情") + '">' +
      '<button type="button" class="aincrad-detail-close">' + (isEn() ? "Close" : "關閉") + '</button>' +
      '<div class="aincrad-detail-body">' + html + '</div></aside>';
    document.body.appendChild(wrap);
    const close = () => { wrap.remove(); document.removeEventListener("keydown", onKey); };
    const onKey = (ev) => { if (ev.key === "Escape") close(); };
    wrap.querySelector(".aincrad-detail-back").addEventListener("click", close);
    wrap.querySelector(".aincrad-detail-close").addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    wrap.querySelector(".aincrad-detail-close").focus();
  }

  window.SkinSlots = { apply: applySlots };
  window.SkinDetail = { open: openDetail };

  function syncRailOffset() {
    if (!shell) return;
    const bar = app.querySelector(".filter-toolbar");
    const head = app.querySelector(".view-head");
    const base = shell.getBoundingClientRect().top;
    let h = 0;
    if (bar) h = Math.ceil(bar.getBoundingClientRect().top - base);
    else if (head) {
      const mb = parseFloat(getComputedStyle(head).marginBottom) || 0;
      h = Math.ceil(head.getBoundingClientRect().bottom - base + mb);
    }
    shell.style.setProperty("--rail-top", Math.max(0, h) + "px");
  }

  function enhance() {
    if (!app.isConnected) return;
    const r = route();
    const ch = CH[r] || "01";
    app.dataset.ch = ch;
    const h1 = app.querySelector(".view-head h1");
    if (h1) h1.dataset.ch = ch;

    const s = ensureShell();
    ensureTray();
    const head = app.querySelector(".view-head");
    if (head) {
      head.dataset.ch = ch;
      head.dataset.floorLabel = isEn() ? "FLOOR" : "樓層";
    }
    const inputs = slotInputs();
    const noRail = r !== "equipment" || !inputs.length;
    if (!noRail) buildRail(inputs);
    if (rail) rail.hidden = noRail;
    s.classList.toggle("no-rail", noRail);
    syncRailOffset();
    if (!noRail) applySlots();
    else markRows();
    syncTray();
  }

  let timer;
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(enhance, 0);
  }

  const obs = new MutationObserver(schedule);
  obs.observe(app, { childList: true });
  window.addEventListener("hashchange", schedule);
  enhance();
})();
