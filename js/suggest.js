/* 輕量關鍵字／模糊搜尋聯想：不用 CDN，也不用後端。
   從目前頁面已載入的資料即時建立 index；輸入時在 input 上方顯示候選。 */
(function () {
  const TARGETS = [
    ["#eq-q", "eq"],
    ["#wk-q", "wiki"],
    ["#skills-q", "skill"],
    ["#st-q", "stat"],
  ];

  let cache = null;
  let box = null;
  let current = null;
  const suppress = new WeakSet();

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\u4e00-\u9fff]+/g, " ")
      .trim();
  }
  const compact = (s) => norm(s).replace(/\s+/g, "");

  function subsequence(q, s) {
    if (!q) return 0;
    let qi = 0, gap = 0;
    for (let i = 0; i < s.length && qi < q.length; i++) {
      if (s[i] === q[qi]) qi++;
      else if (qi > 0) gap++;
    }
    return qi === q.length ? gap : -1;
  }

  function score(query, fields) {
    const q = norm(query);
    const qc = compact(query);
    if (!q && !qc) return 0;
    let best = 0;
    for (const field of fields) {
      const s = norm(field);
      if (!s) continue;
      if (s === q) return 1000;
      if (s.startsWith(q)) best = Math.max(best, 800 - Math.min(200, s.length - q.length));
      else if (s.includes(q)) best = Math.max(best, 600 - Math.min(200, s.indexOf(q)));
      const c = compact(field);
      if (c && c.includes(qc)) best = Math.max(best, 520 - Math.min(200, c.indexOf(qc)));
      const g = subsequence(qc, c || s);
      if (g >= 0 && g <= qc.length) best = Math.max(best, 300 - g * 10);
    }
    return best;
  }

  function build() {
    const L = window.Lib;
    if (!L) return [];
    const lang = L.isZh() ? "zh" : "en";
    if (cache && cache.lang === lang) return cache.entries;

    const entries = [];
    const dedupe = new Set();
    const add = (kind, label, sub, fields, pick) => {
      if (!label) return;
      const key = kind + "|" + label + "|" + sub;
      if (dedupe.has(key)) return;
      dedupe.add(key);
      entries.push({ kind, label, sub, fields, pick });
    };
    const n = (v) => String(v || "");

    for (const arr of Object.values(window.SAO_EQUIPMENT || {})) {
      for (const it of arr || []) {
        const info = L.itemNameInfo("eq", it);
        const label = lang === "zh" ? info.zh : info.en;
        add("eq", label, `${n(it.type)} · ${n(it.key)}`,
          [it.name, info.zh, info.en, info.orig, it.key, it.type], label);
      }
    }

    for (const it of window.SAO_ITEMS || []) {
      const info = L.itemNameInfo("wiki", it);
      const label = lang === "zh" ? info.zh : info.en;
      add("wiki", label, `${n(it.category)} · #${n(it.id)}`,
        [it.name, info.zh, info.en, info.orig, it.mmo_key, String(it.id)], label);
    }

    for (const tr of window.SAO_TREES || []) {
      for (const node of tr.nodes || []) {
        if (node.type !== "SKILL_UNLOCK") continue;
        const label = L.nodeName(node);
        const sub = n(node.competence && node.competence.skill) || n(node.name && node.name.en);
        add("skill", label, sub,
          [label, node.name && node.name.en, node.competence && node.competence.skill, node.id], label);
      }
    }

    const seenStats = new Set();
    for (const info of Object.values(window.I18N && window.I18N.STAT_FR ? window.I18N.STAT_FR : {})) {
      if (!info || !info.en) continue;
      const key = info.en + "|" + (info.zh || info.en);
      if (seenStats.has(key)) continue;
      seenStats.add(key);
      const label = L.statName(info);
      add("stat", label, info.zh && info.zh !== info.en ? info.en : "",
        [info.en, info.zh], label);
    }

    cache = { lang, entries };
    return entries;
  }

  function ensureBox() {
    if (box && document.body.contains(box)) return box;
    box = document.createElement("div");
    box.className = "suggest-box";
    box.setAttribute("role", "listbox");
    box.hidden = true;
    box.addEventListener("mousedown", (e) => {
      const b = e.target.closest(".suggest-item");
      if (!b || !current) return;
      e.preventDefault();
      pick(current.items[Number(b.dataset.i)]);
    });
    document.body.appendChild(box);
    return box;
  }

  function hide() {
    current = null;
    if (box) box.hidden = true;
  }

  function position(input, el) {
    const rect = input.getBoundingClientRect();
    el.style.left = Math.max(8, rect.left + window.scrollX) + "px";
    el.style.top = rect.bottom + window.scrollY + 4 + "px";
    el.style.minWidth = Math.max(220, rect.width) + "px";
  }

  function render(input, items) {
    const el = ensureBox();
    position(input, el);
    el.innerHTML = items.map((it, i) =>
      `<button type="button" class="suggest-item${i === 0 ? " on" : ""}" role="option" data-i="${i}" aria-selected="${i === 0}">
        <span class="suggest-label"></span><span class="suggest-sub"></span>
      </button>`).join("");
    el.querySelectorAll(".suggest-label").forEach((node, i) => { node.textContent = items[i].label; });
    el.querySelectorAll(".suggest-sub").forEach((node, i) => { node.textContent = items[i].sub; });
    el.hidden = false;
    current = { input, selector: TARGETS.find(([sel]) => input.matches(sel))?.[0] || null, items, index: 0 };
  }

  function showFor(input) {
    const q = input.value;
    if (!q.trim() || q.length < 1) { hide(); return; }
    const target = TARGETS.find(([sel]) => input.matches(sel));
    const kind = target && target[1];
    const ranked = build()
      .map((e) => ({ e, s: score(q, e.fields) }))
      .filter((x) => x.s > 0 && (!kind || x.e.kind === kind))
      .sort((a, b) => b.s - a.s || a.e.label.localeCompare(b.e.label))
      .slice(0, 8)
      .map((x) => x.e);
    if (!ranked.length) { hide(); return; }
    render(input, ranked);
  }

  function pick(item) {
    if (!current || !item) return;
    const input = (current.selector && document.querySelector(current.selector)) || current.input;
    input.value = item.pick;
    suppress.add(input);
    hide();
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function setIndex(next) {
    if (!current) return;
    const items = current.items;
    current.index = (next + items.length) % items.length;
    box.querySelectorAll(".suggest-item").forEach((b, i) => {
      const on = i === current.index;
      b.classList.toggle("on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    const active = box.querySelector(".suggest-item.on");
    if (active) active.scrollIntoView({ block: "nearest" });
  }

  const SELECTOR = TARGETS.map(([sel]) => sel).join(",");

  function onInput(e) {
    const input = e.target;
    if (!input.matches || !input.matches(SELECTOR)) return;
    if (suppress.has(input)) { suppress.delete(input); return; }
    showFor(input);
  }

  function onKey(e) {
    const input = e.target;
    if (!input.matches || !input.matches(SELECTOR)) return;
    if (!current || current.input !== input || box.hidden) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setIndex(current.index + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setIndex(current.index - 1); }
    else if (e.key === "Enter" && current.index >= 0) { e.preventDefault(); pick(current.items[current.index]); }
    else if (e.key === "Escape") { e.preventDefault(); hide(); }
  }

  function bindAll() {
    if (!current) return;
    if (document.body.contains(current.input)) {
      position(current.input, box);
      return;
    }
    /* view rerender 換咗 input node：重新接上同一 selector 嘅新 input，唔好收起 suggestion */
    const live = current.selector && document.querySelector(current.selector);
    if (!live) { hide(); return; }
    current.input = live;
    if (box && !box.hidden) position(live, box);
  }

  document.addEventListener("input", onInput, true);
  document.addEventListener("keydown", onKey, true);
  document.addEventListener("mousedown", (e) => {
    if (!box || box.hidden) return;
    if (e.target.closest(".suggest-box")) return;
    if (current && e.target === current.input) return;
    hide();
  });
  window.Suggest = { bindAll, hide, invalidate() { cache = null; } };
})();
