/* ============================================================
   BTL36 Studio — engine website môn học
   Dùng: <script src="../assets/studio.js"></script>
         <script src="data.js"></script>
         <script>BTL36Studio.mount(window.BTL_DATA)</script>
   ============================================================ */
(function () {
  "use strict";

  let D = null;
  let KEY = "";
  let store = null;
  let route = { name: "home", id: null, tab: null };
  let ui = { card: 0, flip: false, quiz: {}, practiceTab: "cards", labStep: 0, labValue: {}, detail: null, matchPick: null, codeStep: 0, tree: "start", dialogueStep: 0, treePath: [], spaceMode: "3d", spaceSel: 0, spaceYaw: -0.42, spacePitch: 0.92, spaceZoom: 1, checks: {} };

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (v) => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const pad = (n) => String(n).padStart(2, "0");
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const fmt = (n, d) => Number(n).toLocaleString("vi-VN", { maximumFractionDigits: d == null ? 1 : d });
  const para = (v) => esc(v).replace(/\n/g, "<br>");
  const rich = (v) => esc(v).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/`([^`]+)`/g, "<code>$1</code>");
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

  const ICONS = {
    home: '<path d="M3 10.5 10 4l7 6.5V17a1 1 0 0 1-1 1h-4v-5H8v5H4a1 1 0 0 1-1-1z"/>',
    book: '<path d="M3 4.5h5.5A2.5 2.5 0 0 1 11 7v9a2.5 2.5 0 0 0-2.5-2H3zM17 4.5h-3.5A2.5 2.5 0 0 0 11 7v9a2.5 2.5 0 0 1 2.5-2H17z"/>',
    lab: '<path d="M8 2v5.2L3.4 15a2 2 0 0 0 1.7 3h9.8a2 2 0 0 0 1.7-3L12 7.2V2M6 2h8M6.5 11h7"/>',
    spark: '<path d="m10 2 2.2 4.6 5 .7-3.6 3.5.9 5L10 13.4 5.5 15.8l.9-5L2.8 7.3l5-.7z"/>',
    chart: '<path d="M3 17V3M3 17h14M6 14l3.2-4.2 3 2.5L16 6"/>',
    close: '<path d="m4 4 12 12M16 4 4 16"/>',
    menu: '<path d="M3 5h14M3 10h14M3 15h14"/>',
    sun: '<circle cx="10" cy="10" r="3.6"/><path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6 16 16M16 4l-1.4 1.4M5.4 14.6 4 16"/>',
    moon: '<path d="M16.5 12.7A7 7 0 0 1 7.3 3.5 7 7 0 1 0 16.5 12.7Z"/>',
    arrow: '<path d="M4 10h12M11 5l5 5-5 5"/>',
    back: '<path d="M16 10H4M9 5l-5 5 5 5"/>',
    check: '<path d="m4 10.5 4 4 8-9"/>',
    reset: '<path d="M4 10a6 6 0 1 0 1.8-4.3M4 3.5V7h3.5"/>',
    play: '<path d="M7 4.5 15 10l-8 5.5z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M7 4.5v11M13 4.5v11"/>',
    lock: '<rect x="4" y="9" width="12" height="8" rx="2"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9"/>',
    download: '<path d="M10 3v10M6 9l4 4 4-4M4 16.5h12"/>',
    cube: '<path d="M10 2.5 17 6v8l-7 3.5L3 14V6z"/><path d="M3 6l7 3.5L17 6M10 9.5V17"/>',
    heart: '<path d="M10 17s-6-3.4-6-8a3.5 3.5 0 0 1 6-2.5A3.5 3.5 0 0 1 16 9c0 4.6-6 8-6 8z"/>'
  };
  const icon = (name, cls) => `<svg class="btl-icon${cls ? " " + cls : ""}" viewBox="0 0 20 20" aria-hidden="true">${ICONS[name] || ""}</svg>`;

  function initStore() {
    const base = { done: {}, cards: {}, quiz: { best: 0, attempts: 0 }, teachExtra: [], grades: {}, active: {}, theme: "", tab: "" };
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "null");
      store = raw && typeof raw === "object" ? Object.assign(base, raw) : base;
    } catch (err) { store = base; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (err) { /* private mode */ }
  }
  function toast(msg) {
    const node = $("#btlToast");
    if (!node) return;
    node.textContent = msg;
    node.classList.add("on");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => node.classList.remove("on"), 2200);
  }

  function lessonList() {
    const out = [];
    (D.modules || []).forEach((m, mi) => {
      (m.lessons || []).forEach((l, li) => {
        out.push(Object.assign({}, l, { id: l.id || `m${mi + 1}l${li + 1}`, module: m, moduleIndex: mi, index: out.length }));
      });
    });
    store.teachExtra.forEach((l, i) => {
      const mi = clamp(Number(l.module) || 0, 0, Math.max(0, (D.modules || []).length - 1));
      const mod = D.modules[mi] || { title: "Học liệu bổ sung" };
      out.push({ id: "extra-" + i, title: l.title, summary: l.summary, minutes: 15, level: "Bổ sung", steps: [{ title: "Ghi chú của giảng viên", body: l.summary }], points: [], extra: true, module: mod, moduleIndex: mi, index: out.length });
    });
    return out;
  }
  function moduleLessons(mi) {
    return lessonList().filter((l) => l.moduleIndex === mi);
  }
  function lifeFor(mi) {
    const items = Array.isArray(D.life) ? D.life : [];
    return items[mi] || null;
  }
  function lifeCard(mi, compact) {
    const life = lifeFor(mi);
    const mod = (D.modules || [])[mi] || {};
    if (!life) return "";
    return `<article class="btl-life-card ${compact ? "compact" : ""}">
      <div class="btl-life-head"><span class="btl-life-num">CHƯƠNG ${pad(mi + 1)}</span><span class="btl-life-sub">${esc(mod.title || "")}</span></div>
      <h3>${esc(life.title)}</h3>
      <p>${esc(life.scene)}</p>
      ${life.connect ? `<div class="btl-life-connect"><b>Chỗ nối:</b> ${esc(life.connect)}</div>` : ""}
      ${compact ? "" : `<div class="btl-life-actions"><a class="btl-btn small primary" href="#/space/${mi}">Xem trong không gian 3D ${icon("cube")}</a><a class="btl-btn small" href="#/learn/${esc((moduleLessons(mi)[0] || {}).id || "")}">Vào bài ${icon("arrow")}</a></div>`}
    </article>`;
  }
  function doneCount() {
    return lessonList().filter((l) => store.done[l.id]).length;
  }
  function progressPct() {
    const total = lessonList().length || 1;
    return Math.round(doneCount() / total * 100);
  }

  /* ---------------- shell ---------------- */
  function applyTheme() {
    const saved = store.theme || "";
    document.body.dataset.theme = saved || "light";
    const btn = $("#btlThemeBtn");
    if (btn) btn.innerHTML = saved === "dark" ? icon("sun") : icon("moon");
  }
  function applyIdentity() {
    const root = document.documentElement.style;
    root.setProperty("--a", D.accent || "#2563eb");
    root.setProperty("--a2", D.accent2 || "#7c3aed");
    document.body.dataset.font = D.font || "display";
    applyTheme();
  }
  function topNav() {
    const items = [
      ["home", "#/", "Tổng quan", "home"],
      ["learn", "#/learn", "Bài học", "book"],
      ["space", "#/space", "Không gian", "cube"],
      ["lab", "#/lab", "Phòng lab", "lab"],
      ["practice", "#/practice", "Luyện tập", "spark"],
      ["progress", "#/progress", "Tiến độ", "chart"]
    ];
    return items.map(([name, href, label, ic]) => `<a href="${href}" data-nav="${name}">${icon(ic)} ${label}</a>`).join("");
  }
  function shell() {
    const pct = progressPct();
    const C = 2 * Math.PI * 11;
    document.body.innerHTML = `
      <a class="btl-skip" href="#btlMain">Bỏ qua điều hướng</a>
      <header class="btl-top">
        <div class="btl-wrap btl-top-inner">
          <a class="btl-brand" href="#/" aria-label="${esc(D.name)} — trang chủ">
            <span class="btl-mark">${esc(D.monogram || D.name.slice(0, 2))}</span>
            <span>
              <span class="btl-brand-name">${esc(D.name)}</span>
              <span class="btl-brand-sub">${esc(D.code)} · ${esc(D.subject)}</span>
            </span>
          </a>
          <nav class="btl-nav" id="btlNav" aria-label="Điều hướng chính">${topNav()}</nav>
          <div class="btl-top-actions">
            <span class="btl-progress-chip" title="Tiến độ học tập">
              <svg viewBox="0 0 26 26"><circle class="bg" cx="13" cy="13" r="11"/><circle class="fg" cx="13" cy="13" r="11" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - pct / 100)).toFixed(1)}"/></svg>
              <span>${pct}%</span>
            </span>
            <select class="btl-role" id="btlRole" aria-label="Chọn vai trò">
              <option value="student">Học viên</option>
              <option value="teacher">Giảng viên</option>
              <option value="admin">Quản trị</option>
            </select>
            <button class="btl-icon-btn" id="btlThemeBtn" type="button" aria-label="Đổi giao diện sáng tối"></button>
            <button class="btl-icon-btn btl-menu-btn" id="btlMenuBtn" type="button" aria-label="Mở menu" aria-expanded="false">${icon("menu")}</button>
          </div>
        </div>
      </header>
      <main class="btl-view" id="btlMain" tabindex="-1"></main>
      <footer class="btl-foot">
        <div class="btl-wrap btl-foot-inner">
          <span>${esc(D.code)} · ${esc(D.name)} — sản phẩm mẫu cho đồ án CSE122. Dữ liệu lưu trên trình duyệt.</span>
          <span><a href="../${D.brief ? "briefs/" + D.brief : ""}" target="_blank" rel="noopener">Đọc brief gốc</a> · <a href="../../#/btl36">Về thư viện BTL36</a></span>
        </div>
      </footer>
      <div class="btl-toast" id="btlToast" role="status" aria-live="polite"></div>`;
    applyTheme();
  }
  function mountThemeEvents() {
    $("#btlThemeBtn").addEventListener("click", () => {
      store.theme = (store.theme === "dark" ? "" : "dark");
      save(); applyTheme(); toast(store.theme === "dark" ? "Đã bật giao diện tối" : "Đã trở về giao diện sáng");
    });
    $("#btlMenuBtn").addEventListener("click", () => {
      const nav = $("#btlNav");
      const open = nav.classList.toggle("open");
      $("#btlMenuBtn").setAttribute("aria-expanded", open ? "true" : "false");
    });
    $("#btlRole").addEventListener("change", (e) => {
      const role = e.target.value;
      if (role === "teacher") go("#/teach");
      else if (role === "admin") go("#/admin");
      else go("#/");
    });
    document.addEventListener("click", (e) => {
      const nav = e.target.closest && e.target.closest("a[href^='#/']");
      if (nav && !nav.closest(".btl-nav")) return;
      if (nav) {
        const link = nav.getAttribute("href");
        if (link === location.hash) return;
      }
    });
  }

  /* ---------------- routing ---------------- */
  function parse() {
    const raw = location.hash.replace(/^#\/?/, "");
    const parts = raw.split("/").filter(Boolean);
    if (!parts.length) return { name: "home" };
    if (parts[0] === "learn" && parts[1]) return { name: "lesson", id: parts[1] };
    if (parts[0] === "learn") return { name: "learn" };
    if (parts[0] === "space") return { name: "space", id: parts[1] != null ? Number(parts[1]) : null };
    if (parts[0] === "lab") return { name: "lab" };
    if (parts[0] === "practice") return { name: "practice" };
    if (parts[0] === "progress") return { name: "progress" };
    if (parts[0] === "teach") return { name: "teach" };
    if (parts[0] === "admin") return { name: "admin" };
    return { name: "home" };
  }
  function go(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }
  function setActiveNav(name) {
    const map = { lesson: "learn", teach: "", admin: "" };
    const active = map[name] != null ? map[name] : name;
    $$("[data-nav]").forEach((a) => a.classList.toggle("is-on", a.dataset.nav === active));
  }
  function render() {
    if (ui.metro) { clearInterval(ui.metro); ui.metro = null; }
    route = parse();
    const role = $("#btlRole");
    if (role) role.value = route.name === "teach" ? "teacher" : route.name === "admin" ? "admin" : "student";
    ui.detail = null;
    if (ui.lastRoute !== location.hash) { ui.labStep = 0; ui.quiz = {}; ui.card = 0; ui.flip = false; ui.codeStep = 0; ui.tree = "start"; ui.treePath = []; ui.dialogueStep = 0; ui.matchPick = null; }
    ui.lastRoute = location.hash;
    setActiveNav(route.name);
    $("#btlNav").classList.remove("open");
    $("#btlMenuBtn").setAttribute("aria-expanded", "false");
    const main = $("#btlMain");
    if (route.name === "space" && route.id != null && Number.isFinite(route.id)) ui.spaceSel = clamp(route.id, 0, Math.max(0, (D.modules || []).length - 1));
    if (route.name === "lesson") renderLesson(main, route.id);
    else if (route.name === "learn") renderLearn(main);
    else if (route.name === "space") renderSpace(main);
    else if (route.name === "lab") renderLab(main);
    else if (route.name === "practice") renderPractice(main);
    else if (route.name === "progress") renderProgress(main);
    else if (route.name === "teach") renderTeach(main);
    else if (route.name === "admin") renderAdmin(main);
    else renderHome(main);
    main.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "auto" });
    mountTopProgress();
  }
  function mountTopProgress() {
    const pct = progressPct();
    const C = 2 * Math.PI * 11;
    const chip = $(".btl-progress-chip");
    if (!chip) return;
    const fg = chip.querySelector(".fg");
    if (fg) fg.setAttribute("stroke-dashoffset", (C * (1 - pct / 100)).toFixed(1));
    const txt = chip.querySelector("span");
    if (txt) txt.textContent = pct + "%";
  }

  /* ---------------- home ---------------- */
  function renderHome(main) {
    document.title = `${D.name} — ${D.subject}`;
    const mods = D.modules || [];
    const pct = progressPct();
    const hero = D.hero || {};
    const heroTitle = hero.title || `Học ${D.subject}`;
    const heroHi = hero.highlight || "bằng cách nhìn thấy";
    const feat = (D.features || []).map((f, i) => `
      <article class="btl-feat">
        <div class="btl-feat-ico">${esc(f.badge || pad(i + 1))}</div>
        <h3>${esc(f.title)}</h3>
        <p>${esc(f.desc)}</p>
      </article>`).join("");
    const stats = (D.stats || []).map((s) => `<div class="btl-stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("");
    const path = mods.map((m, i) => {
      const lessons = moduleLessons(i);
      const done = lessons.filter((l) => store.done[l.id]).length;
      const p = lessons.length ? Math.round(done / lessons.length * 100) : 0;
      return `<a class="btl-mod" href="#/learn">
        <span class="btl-mod-num">${pad(i + 1)}</span>
        <span><h3>${esc(m.title)}</h3><p>${esc(m.summary || "")}</p></span>
        <span class="btl-mod-meta"><span>${done}/${lessons.length} bài</span><span class="btl-bar"><span style="width:${p}%"></span></span><span>${p}%</span></span>
      </a>`;
    }).join("");
    const first = lessonList().find((l) => !store.done[l.id]) || lessonList()[0];
    main.innerHTML = `
      <section class="btl-hero">
        <div class="btl-wrap">
          <div class="btl-hero-inner">
            <div>
              <div class="btl-kicker">${esc(D.code)} · ${esc(D.level)} · ${esc(D.group || D.field || "")}</div>
              <h1>${esc(heroTitle)}<br><em>${esc(heroHi)}</em></h1>
              <p class="btl-lead">${esc(D.intro || D.tagline)}</p>
              <div class="btl-row btl-hero-actions">
                <a class="btl-btn primary" href="${first ? "#/learn/" + first.id : "#/learn"}">${pct ? "Tiếp tục học" : "Bắt đầu học"} ${icon("arrow")}</a>
                <a class="btl-btn" href="#/space">Không gian 3D ${icon("cube")}</a>
                <a class="btl-btn ghost" href="#/lab">Mở phòng lab</a>
              </div>
              <p class="btl-hero-note">${esc(D.tagline)}</p>
            </div>
            <div class="btl-hero-visual" aria-hidden="true">
              <div class="btl-orbit">
                <span class="ring"></span><span class="ring r2"></span>
                <span class="core">${esc(D.monogram || D.name.slice(0, 2))}</span>
                <span class="sat s1">${esc(D.labShort || "LÝ THUYẾT")}</span>
                <span class="sat s2">${esc(D.labTag || "PHÒNG LAB")}</span>
                <span class="sat s3">${esc(D.practiceTag || "LUYỆN TẬP")}</span>
                <span class="sat s4">${esc(D.roleTag || "3 VAI TRÒ")}</span>
                <span class="badge">${esc(D.heroBadge || "Học – Thực hành – Phản hồi")}</span>
              </div>
            </div>
          </div>
          <div class="btl-stats">${stats}</div>
        </div>
      </section>
      <section class="btl-section">
        <div class="btl-wrap">
          <div class="btl-section-head"><div><div class="btl-kicker">CÁCH HỌC</div><h2 class="btl-h2">Không chỉ đọc, mà được thao tác</h2><p>${esc(D.featureLead || "Ba cách truyền đạt kiến thức được chọn riêng cho môn học, mỗi cách gắn với một màn hình thực hành.")}</p></div></div>
          <div class="btl-grid cols-3">${feat}</div>
        </div>
      </section>
      ${(D.life || []).length ? `<section class="btl-section btl-section-life">
        <div class="btl-wrap">
          <div class="btl-section-head">
            <div><div class="btl-kicker">ĐỜI SỐNG</div><h2 class="btl-h2">Khái niệm này nằm ở đâu trong ngày thường?</h2><p>Ba liên tưởng cụ thể, mỗi chương một tình huống quen thuộc. Mỗi thẻ có nút mở thẳng chương đó trong không gian 3D.</p></div>
            <a class="btl-btn" href="#/space">Mở không gian 3D ${icon("cube")}</a>
          </div>
          <div class="btl-life-grid">${mods.map((m, i) => lifeCard(i)).join("")}</div>
        </div>
      </section>` : ""}
      <section class="btl-section">
        <div class="btl-wrap">
          <div class="btl-section-head">
            <div><div class="btl-kicker">LỘ TRÌNH</div><h2 class="btl-h2">${mods.length} chương · ${lessonList().length} bài học</h2><p>${esc(D.pathLead || "Mỗi chương đi từ trực giác đến luyện tập, cuối chương có phòng lab riêng để kiểm chứng kiến thức.")}</p></div>
            <a class="btl-btn" href="#/learn">Xem toàn bộ bài học ${icon("arrow")}</a>
          </div>
          <div class="btl-path">${path}</div>
        </div>
      </section>
      <section class="btl-section">
        <div class="btl-wrap">
          <div class="btl-grid cols-2">
            <article class="btl-card btl-card-tint">
              <div class="btl-kicker">PHÒNG LAB</div>
              <h2 class="btl-h2" style="font-size:26px;margin:8px 0 10px">${esc(D.lab.title)}</h2>
              <p class="btl-muted">${esc(D.lab.lead || "")}</p>
              <div class="btl-row" style="margin-top:18px"><a class="btl-btn primary" href="#/lab">Thử ngay ${icon("arrow")}</a><span class="btl-chip">${esc(D.lab.kind.toUpperCase())}</span></div>
            </article>
            <article class="btl-card">
              <div class="btl-kicker">DÀNH CHO GIẢNG VIÊN</div>
              <h2 class="btl-h2" style="font-size:26px;margin:8px 0 10px">Lớp học và học liệu trong một nơi</h2>
              <p class="btl-muted">Theo dõi tiến độ, chấm bài nộp và bổ sung bài giảng cho lớp. Chuyển vai trò ở góc trên bên phải để trải nghiệm.</p>
              <div class="btl-row" style="margin-top:18px"><a class="btl-btn" href="#/teach">Mở bảng giảng dạy</a><a class="btl-btn ghost" href="#/admin">Quản trị</a></div>
            </article>
          </div>
        </div>
      </section>`;
  }

  /* ---------------- learn ---------------- */
  function renderLearn(main) {
    document.title = `Bài học — ${D.name}`;
    const pct = progressPct();
    const filter = ui.search || "";
    const mods = D.modules || [];
    const cards = mods.map((m, mi) => {
      const ls = moduleLessons(mi).filter((l) => !filter || norm(l.title + " " + (l.summary || "")).includes(norm(filter)));
      if (!ls.length) return "";
      return `<section class="btl-card flat" style="padding:20px">
        <div class="btl-between"><div><span class="btl-chip">Chương ${pad(mi + 1)}</span><h3 class="btl-h3" style="margin-top:10px">${esc(m.title)}</h3><p class="btl-small btl-muted">${esc(m.summary || "")}</p></div><span class="btl-small">${ls.filter((l) => store.done[l.id]).length}/${ls.length} bài</span></div>
        <div class="btl-lesson-list" style="margin-top:16px">${ls.map((l) => lessonRow(l)).join("")}</div>
      </section>`;
    }).join("");
    main.innerHTML = `<div class="btl-page"><div class="btl-wrap">
      <div class="btl-section-head">
        <div><div class="btl-kicker">LỘ TRÌNH HỌC</div><h1 class="btl-h2">Học theo chương</h1><p>${lessonList().length} bài · đã hoàn thành ${doneCount()} bài · ${pct}%</p></div>
        <label class="btl-input" style="max-width:280px;display:flex;align-items:center;gap:8px">${icon("book")}<input id="btlSearch" type="search" placeholder="Tìm bài học…" value="${esc(filter)}" style="border:0;background:transparent;outline:none;width:100%"></label>
      </div>
      <div class="btl-stack">${cards || '<div class="btl-empty">Không có bài học khớp từ khóa.</div>'}</div>
    </div></div>`;
    const input = $("#btlSearch");
    if (input) input.addEventListener("input", (e) => { ui.search = e.target.value; const pos = e.target.selectionStart; renderLearn(main); const n = $("#btlSearch"); if (n) { n.focus(); n.setSelectionRange(pos, pos); } });
  }
  function lessonRow(l) {
    const done = store.done[l.id];
    return `<a class="btl-lesson" href="#/learn/${esc(l.id)}">
      <span><h4>${esc(l.title)}</h4><p>${esc(l.summary || "")}</p><span class="btl-lesson-meta"><span class="btl-tag">${l.minutes || 15} phút</span><span class="btl-tag">${esc(l.level || "Cơ bản")}</span>${l.extra ? '<span class="btl-chip warn">Bổ sung</span>' : ""}</span></span>
      <span class="btl-lesson-side"><span class="btl-chip ${done ? "ok" : "neutral"}">${done ? "Đã học" : "Chưa học"}</span><span class="btl-small btl-muted">${l.teach ? (l.teach.sections || []).length + " mục" : (l.steps || []).length + " bước"}</span></span>
    </a>`;
  }

  function teachFigure(fig) {
    if (!fig || fig.type !== "plot") return "";
    const W = 640, H = 360, padL = 44, padB = 32;
    const x0 = fig.xMin != null ? fig.xMin : -3, x1 = fig.xMax != null ? fig.xMax : 3;
    const y0 = fig.yMin != null ? fig.yMin : -2, y1 = fig.yMax != null ? fig.yMax : 4;
    const mapX = (x) => padL + (x - x0) / (x1 - x0) * (W - padL - 16);
    const mapY = (y) => H - padB - (y - y0) / (y1 - y0) * (H - padB - 16);
    let shade = "";
    if (fig.shade && (fig.curves || []).length) {
      const c = fig.curves[0], a = fig.shade.from != null ? fig.shade.from : x0, b = fig.shade.to != null ? fig.shade.to : x1;
      let d = `M ${mapX(a).toFixed(1)} ${mapY(0).toFixed(1)}`;
      for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80; d += ` L ${mapX(x).toFixed(1)} ${mapY(clamp(curveY(c.type, c.params || {}, x), y0, y1)).toFixed(1)}`; }
      d += ` L ${mapX(b).toFixed(1)} ${mapY(0).toFixed(1)} Z`;
      shade = `<path d="${d}" fill="${esc(fig.shade.color || "var(--a)")}" opacity=".16"/>`;
    }
    let curves = "";
    (fig.curves || []).forEach((c) => {
      const from = c.from != null ? c.from : x0, to = c.to != null ? c.to : x1;
      let d = "", pen = false;
      for (let i = 0; i <= 240; i++) {
        const x = from + (to - from) * i / 240;
        const y = curveY(c.type, c.params || {}, x);
        if (!isFinite(y) || y < y0 - 0.4 || y > y1 + 0.4) { pen = false; continue; }
        const py = mapY(y);
        d += (pen ? "L" : "M") + mapX(x).toFixed(1) + " " + py.toFixed(1); pen = true;
      }
      curves += `<path d="${d}" fill="none" stroke="${esc(c.color || "var(--a)")}" stroke-width="2.6" stroke-linecap="round"${c.dash ? ' stroke-dasharray="6 5"' : ""}/>`;
      if (c.label) {
        const lxAt = c.labelAt != null ? c.labelAt : to;
        const ly = curveY(c.type, c.params || {}, lxAt);
        const lx = Math.min(mapX(lxAt), W - 26);
        const ly2 = Math.min(Math.max(mapY(ly) - 9 + (c.labelDy || 0), 16), H - padB - 6);
        curves += `<text class="btl-teach-fig-label" x="${lx.toFixed(1)}" y="${ly2.toFixed(1)}" text-anchor="${c.labelAt != null ? "middle" : "end"}" fill="${esc(c.color || "var(--a)")}">${esc(c.label)}</text>`;
      }
    });
    let marks = "";
    const num = (v) => (Math.abs(v) >= 100 ? String(Math.round(v)) : String(Math.round(v * 10) / 10).replace(".", ","));
    const nice = (raw) => { const p = Math.pow(10, Math.floor(Math.log10(raw))); const n = raw / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p; };
    const yBase = Math.min(H - padB + 15, Math.max(15, mapY(0) + 15));
    const stepX = nice((x1 - x0) / 5), stepY = nice((y1 - y0) / 4);
    for (let x = Math.ceil(x0 / stepX + 1e-9) * stepX; x <= x1 + 1e-9; x += stepX) {
      if (Math.abs(x) < 1e-9 || mapX(x) < padL + 6) continue;
      marks += `<text class="btl-teach-fig-num" x="${mapX(x).toFixed(1)}" y="${yBase.toFixed(1)}" text-anchor="middle">${num(x)}</text>`;
    }
    for (let y = Math.ceil(y0 / stepY + 1e-9) * stepY; y <= y1 + 1e-9; y += stepY) {
      if (Math.abs(y) < 1e-9) continue;
      marks += `<text class="btl-teach-fig-num" x="${(padL - 7).toFixed(1)}" y="${(mapY(y) + 4).toFixed(1)}" text-anchor="end">${num(y)}</text>`;
    }
    (fig.vlines || []).forEach((v) => {
      const px = mapX(v.x);
      const dup = (fig.points || []).some((p) => Math.abs(p.x - v.x) < 1e-6);
      marks += `<line x1="${px.toFixed(1)}" y1="${mapY(y0).toFixed(1)}" x2="${px.toFixed(1)}" y2="${mapY(y1).toFixed(1)}" stroke="currentColor" stroke-opacity=".28" stroke-dasharray="4 5"/>${dup || v.label === false ? "" : `<text class="btl-teach-fig-label" x="${px.toFixed(1)}" y="${(mapY(y0) - 6).toFixed(1)}" text-anchor="middle">${esc(v.label || "x = " + fmt(v.x, 1))}</text>`}`;
    });
    (fig.hlines || []).forEach((h) => {
      const py = mapY(h.y);
      marks += `<line x1="${mapX(x0).toFixed(1)}" y1="${py.toFixed(1)}" x2="${mapX(x1).toFixed(1)}" y2="${py.toFixed(1)}" stroke="currentColor" stroke-opacity=".28" stroke-dasharray="4 5"/><text class="btl-teach-fig-label" x="${(mapX(x0) + 6).toFixed(1)}" y="${(py - 6).toFixed(1)}">${esc(h.label || "y = " + fmt(h.y, 1))}</text>`;
    });
    (fig.points || []).forEach((p) => {
      marks += `<circle cx="${mapX(p.x).toFixed(1)}" cy="${mapY(p.y).toFixed(1)}" r="5" fill="${p.hollow ? "var(--panel)" : esc(p.color || "var(--a2)")}" stroke="${esc(p.color || "var(--a2)")}" stroke-width="2.4"/>`;
      if (p.label) {
        const right = p.labelAnchor ? p.labelAnchor === "end" : mapX(p.x) > W * 0.68;
        const lx = mapX(p.x) + (p.labelDx != null ? p.labelDx : right ? -9 : 9);
        const ly = Math.min(Math.max(mapY(p.y) + (p.labelDy != null ? p.labelDy : -9), 16), H - padB - 6);
        marks += `<text class="btl-teach-fig-label" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${right ? "end" : "start"}">${esc(p.label)}</text>`;
      }
    });
    const legend = (fig.legend || []).length ? `<div class="btl-teach-legend">${fig.legend.map((x) => `<span><i style="background:${esc(x.color || "var(--a)")}"></i>${rich(x.label || "")}</span>`).join("")}</div>` : "";
    return `<figure class="btl-teach-fig"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(fig.alt || fig.caption || "Đồ thị minh họa")}">${svgAxes(x0, x1, y0, y1, W, H, mapX, mapY, { sx: stepX, sy: stepY })}${shade}${marks}${curves}</svg>${legend}${fig.caption ? `<figcaption>${rich(fig.caption)}</figcaption>` : ""}</figure>`;
  }
  function teachTable(t) {
    if (!t || !Array.isArray(t.head)) return "";
    return `<figure class="btl-teach-table"><table><thead><tr>${t.head.map((h) => `<th>${rich(h)}</th>`).join("")}</tr></thead><tbody>${(t.rows || []).map((r) => `<tr>${r.map((c) => `<td>${rich(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>${t.caption ? `<figcaption>${rich(t.caption)}</figcaption>` : ""}</figure>`;
  }
  function teachExample(ex) {
    if (!ex) return "";
    return `<div class="btl-teach-example"><div class="btl-teach-sub">VÍ DỤ GIẢI TỪNG BƯỚC</div>${ex.title ? `<h3>${rich(ex.title)}</h3>` : ""}<ol>${(ex.steps || []).map((s, i) => `<li><span class="btl-teach-num">${esc(s.label || i + 1)}</span><div>${rich(s.text)}</div></li>`).join("")}</ol>${ex.result ? `<div class="btl-teach-result"><b>Kết quả:</b> ${rich(ex.result)}</div>` : ""}</div>`;
  }
  function teachCheck(c, key) {
    return `<div class="btl-teach-check" data-checkbox="${esc(key)}"><div class="btl-teach-question"><span>KIỂM TRA NHANH</span><p>${rich(c.q)}</p></div><div class="btl-teach-opts">${(c.options || []).map((o, i) => `<button type="button" data-opt="${i}">${rich(o)}</button>`).join("")}</div><p class="btl-teach-feedback" hidden></p></div>`;
  }
  /* ---------------- tình huống đời sống: hình vật thật + thanh kéo ---------------- */
  const vnd = (n) => fmt(Math.round(n), 0) + " đ";
  const WBOX = 480, HBOX = 300;
  function wtFrame(inner, alt) {
    return `<svg viewBox="0 0 ${WBOX} ${HBOX}" role="img" aria-label="${esc(alt)}"><rect x="0" y="0" width="${WBOX}" height="${HBOX}" rx="16" class="wt-bg"/>${inner}</svg>`;
  }
  function wtChart(o) {
    const l = o.l == null ? 64 : o.l, r = o.r == null ? 22 : o.r, t = o.t == null ? 30 : o.t, b = o.b == null ? 38 : o.b;
    const mx = (x) => l + (x - o.x0) / (o.x1 - o.x0) * (WBOX - l - r);
    const my = (y) => HBOX - b - (y - o.y0) / (o.y1 - o.y0) * (HBOX - b - t);
    let g = "";
    for (let x = Math.ceil(o.x0 / o.tickX - 1e-9) * o.tickX; x <= o.x1 + 1e-9; x += o.tickX) {
      g += `<line x1="${mx(x).toFixed(1)}" y1="${my(o.y0).toFixed(1)}" x2="${mx(x).toFixed(1)}" y2="${my(o.y1).toFixed(1)}" class="wt-grid"/><text x="${mx(x).toFixed(1)}" y="${(my(o.y0) + 16).toFixed(1)}" text-anchor="middle">${esc(o.labX ? o.labX(x) : fmt(x, 0))}</text>`;
    }
    for (let y = Math.ceil(o.y0 / o.tickY - 1e-9) * o.tickY; y <= o.y1 + 1e-9; y += o.tickY) {
      g += `<line x1="${mx(o.x0).toFixed(1)}" y1="${my(y).toFixed(1)}" x2="${mx(o.x1).toFixed(1)}" y2="${my(y).toFixed(1)}" class="wt-grid"/>`;
      if (y > o.y0 + 1e-9) g += `<text x="${(mx(o.x0) - 8).toFixed(1)}" y="${(my(y) + 4).toFixed(1)}" text-anchor="end">${esc(o.labY ? o.labY(y) : fmt(y, 0))}</text>`;
    }
    g += `<line x1="${mx(o.x0).toFixed(1)}" y1="${my(o.y0).toFixed(1)}" x2="${mx(o.x1).toFixed(1)}" y2="${my(o.y0).toFixed(1)}" class="wt-axis"/><line x1="${mx(o.x0).toFixed(1)}" y1="${my(o.y0).toFixed(1)}" x2="${mx(o.x0).toFixed(1)}" y2="${my(o.y1).toFixed(1)}" class="wt-axis"/>`;
    return { mx, my, base: g };
  }
  const WORLD = {
    speed: {
      label: "Khoảng thời gian h", min: 0.05, max: 2, step: 0.05, value: 1, def: { k: 5, t0: 2 },
      fmt: (v) => "h = " + fmt(v, 2) + " s",
      outs: [
        { k: "d", label: "Quãng đường thêm", get: (c, v) => fmt(c.k * (Math.pow(c.t0 + v, 2) - c.t0 * c.t0), 1) + " m" },
        { k: "v", label: "Tốc độ trung bình", get: (c, v) => fmt(c.k * (2 * c.t0 + v), 2) + " m/s" },
        { k: "g", label: "Kim đồng hồ chỉ", get: (c, v) => fmt(c.k * (2 * c.t0 + v) * 3.6, 0) + " km/h" }
      ],
      paint(c, v) {
        const kmh = clamp(c.k * (2 * c.t0 + v) * 3.6, 0, 120);
        const ang = Math.PI - Math.PI * kmh / 120;
        const cx = 240, cy = 212, R = 138;
        const nx = cx + (R - 26) * Math.cos(ang), ny = cy - (R - 26) * Math.sin(ang);
        let ticks = "";
        for (let s = 0; s <= 120; s += 20) {
          const a = Math.PI - Math.PI * s / 120;
          ticks += `<line x1="${(cx + (R - 12) * Math.cos(a)).toFixed(1)}" y1="${(cy - (R - 12) * Math.sin(a)).toFixed(1)}" x2="${(cx + R * Math.cos(a)).toFixed(1)}" y2="${(cy - R * Math.sin(a)).toFixed(1)}" class="wt-tick"/><text x="${(cx + (R + 16) * Math.cos(a)).toFixed(1)}" y="${(cy - (R + 16) * Math.sin(a) + 4).toFixed(1)}" text-anchor="middle">${s}</text>`;
        }
        const inner = `<path d="M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}" class="wt-arc"/>${ticks}<line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" class="wt-needle"/><circle cx="${cx}" cy="${cy}" r="7" class="wt-dot"/><text x="${cx}" y="252" text-anchor="middle" class="wt-big">${fmt(kmh, 0)}</text><text x="${cx}" y="272" text-anchor="middle">km/h · trung bình trong ${fmt(v, 2)} s</text>`;
        return wtFrame(inner, "Đồng hồ tốc độ của xe, kim chỉ tốc độ trung bình khi khoảng thời gian co lại");
      }
    },
    parking: {
      label: "Thời gian gửi xe", min: 0.2, max: 4, step: 0.05, value: 1.3, def: { rate: 5000 },
      fmt: (v) => "t = " + fmt(v, 2) + " giờ",
      outs: [
        { k: "fee", label: "Phí phải trả", get: (c, v) => vnd(c.rate * Math.ceil(v)) },
        { k: "f2", label: "Đúng mốc 2 giờ: f(2)", get: () => "10.000 đ" },
        { k: "lim", label: "Hai phía tại 2 giờ", get: () => "10.000 đ / 15.000 đ" }
      ],
      paint(c, v) {
        const rate = c.rate || 5000;
        const { mx, my, base } = wtChart({ x0: 0, x1: 4, y0: 0, y1: 20000, tickX: 1, tickY: 5000, l: 68, labX: (x) => x + " h", labY: (y) => (y ? fmt(y / 1000, 0) + "k" : "0") });
        let d = "";
        for (let i = 1; i <= 4; i++) {
          d += `<line x1="${mx(i - 1).toFixed(1)}" y1="${my(i * rate).toFixed(1)}" x2="${mx(i).toFixed(1)}" y2="${my(i * rate).toFixed(1)}" class="wt-a-line"/>`;
          if (i < 4) d += `<line x1="${mx(i).toFixed(1)}" y1="${my(i * rate).toFixed(1)}" x2="${mx(i).toFixed(1)}" y2="${my((i + 1) * rate).toFixed(1)}" class="wt-a-line"/>`;
        }
        for (let i = 1; i <= 3; i++) {
          d += `<circle cx="${mx(i).toFixed(1)}" cy="${my(i * rate).toFixed(1)}" r="4.5" class="wt-dot"/><circle cx="${mx(i).toFixed(1)}" cy="${my((i + 1) * rate).toFixed(1)}" r="4.5" class="wt-open"/>`;
        }
        const fee = rate * Math.ceil(v);
        d += `<line x1="${mx(v).toFixed(1)}" y1="${my(0).toFixed(1)}" x2="${mx(v).toFixed(1)}" y2="${my(fee).toFixed(1)}" class="wt-dash"/><circle cx="${mx(v).toFixed(1)}" cy="${my(fee).toFixed(1)}" r="6" class="wt-dot"/><text x="${WBOX - 20}" y="22" text-anchor="end" class="wt-strong">Phí: ${vnd(fee)}</text>`;
        return wtFrame(base + d, "Biểu đồ bậc thang phí gửi xe, nhảy bậc khi sang giờ mới");
      }
    },
    rice: {
      label: "Khối lượng bao gạo", min: 0.5, max: 40, step: 0.5, value: 5, def: { fixed: 90000, perKg: 18000 },
      fmt: (v) => "bao " + fmt(v, 1) + " kg",
      outs: [
        { k: "total", label: "Tiền cả bao", get: (c, v) => vnd(c.fixed + c.perKg * v) },
        { k: "unit", label: "Đơn giá mỗi kg", get: (c, v) => vnd(c.perKg + c.fixed / v) },
        { k: "save", label: "So với mua bao 1 kg", get: (c, v) => "rẻ hơn " + fmt(100 - (c.perKg + c.fixed / v) / (c.fixed + c.perKg) * 100, 0) + "%" }
      ],
      paint(c, v) {
        const unit = c.perKg + c.fixed / v;
        const bags = [1, 5, 25];
        const xs = [52, 182, 312];
        let d = `<text x="${WBOX - 20}" y="30" text-anchor="end" class="wt-strong">Bao ${fmt(v, 1)} kg → ${vnd(unit)}/kg</text>`;
        d += `<line x1="24" y1="238" x2="${WBOX - 24}" y2="238" class="wt-axis"/>`;
        bags.forEach((m, i) => {
          const h = 52 + Math.log(m) / Math.log(25) * 88;
          const x = xs[i], y = 238 - h;
          const near = Math.abs(v - m) <= (m === 25 ? 7.5 : 2);
          d += `<rect x="${x}" y="${y}" width="96" height="${h.toFixed(1)}" rx="10" class="wt-bag${near ? " is-near" : ""}"/><rect x="${x + 18}" y="${(y - 10).toFixed(1)}" width="60" height="12" rx="5" class="wt-bag-top"/>`;
          d += `<text x="${x + 48}" y="${(y + 20).toFixed(1)}" text-anchor="middle" class="wt-strong">${m} kg</text>`;
          d += `<text x="${x + 48}" y="${(y + 38).toFixed(1)}" text-anchor="middle">${vnd(c.fixed + c.perKg * m)}</text>`;
          d += `<text x="${x + 48}" y="262" text-anchor="middle" class="wt-strong">${vnd(c.perKg + c.fixed / m)}/kg</text>`;
        });
        d += `<text x="240" y="284" text-anchor="middle">bao càng lớn, đơn giá càng tiến về ${vnd(c.perKg)}/kg</text>`;
        return wtFrame(d, "Ba bao gạo 1 kg, 5 kg, 25 kg với đơn giá mỗi kg giảm dần");
      }
    },
    fall: {
      label: "Khoảng thời gian h", min: 0.1, max: 2, step: 0.1, value: 1, def: { k: 5, t0: 2 },
      fmt: (v) => "h = " + fmt(v, 2) + " s",
      outs: [
        { k: "d", label: "Quãng đường thêm", get: (c, v) => fmt(c.k * (Math.pow(c.t0 + v, 2) - c.t0 * c.t0), 1) + " m" },
        { k: "avg", label: "Tốc độ trung bình", get: (c, v) => fmt(c.k * (2 * c.t0 + v), 2) + " m/s" },
        { k: "inst", label: "Tốc độ tức thời tại t = 2 s", get: () => "20 m/s" }
      ],
      paint(c, v) {
        const s0 = c.k * c.t0 * c.t0, s1 = c.k * Math.pow(c.t0 + v, 2);
        const top = 40, bot = 258, maxS = 84;
        const my = (s) => bot - s / maxS * (bot - top);
        let d = `<rect x="34" y="52" width="112" height="206" rx="6" class="wt-bld"/>`;
        for (let f = 1; f < 4; f++) d += `<line x1="34" y1="${52 + f * 50}" x2="146" y2="${52 + f * 50}" class="wt-bld-line"/>`;
        for (let f = 0; f < 4; f++) for (let k = 0; k < 3; k++) d += `<rect x="${46 + k * 30}" y="${66 + f * 50}" width="20" height="24" rx="3" class="wt-win"/>`;
        d += `<line x1="18" y1="258" x2="${WBOX - 18}" y2="258" class="wt-axis"/>`;
        d += `<line x1="258" y1="${top}" x2="258" y2="${bot}" class="wt-axis"/>`;
        for (let s = 0; s <= 80; s += 20) d += `<text x="250" y="${(my(s) + 4).toFixed(1)}" text-anchor="end">${s} m</text>`;
        d += `<line x1="320" y1="${my(s0).toFixed(1)}" x2="250" y2="${my(s0).toFixed(1)}" class="wt-dash"/><line x1="376" y1="${my(s1).toFixed(1)}" x2="250" y2="${my(s1).toFixed(1)}" class="wt-dash"/>`;
        d += `<circle cx="320" cy="${my(s0).toFixed(1)}" r="6" class="wt-a2-fill"/><circle cx="320" cy="${my(s0).toFixed(1)}" r="5" class="wt-a2-line"/>`;
        d += `<circle cx="376" cy="${my(s1).toFixed(1)}" r="5" class="wt-dot"/>`;
        d += `<text x="330" y="${(my(s0) - 8).toFixed(1)}">2 s</text><text x="386" y="${(my(s1) + 16).toFixed(1)}">2 + h</text>`;
        d += `<text x="20" y="26" class="wt-strong">Bóng rơi thêm ${fmt(s1 - s0, 1)} m</text>`;
        return wtFrame(d, "Tòa nhà và quả bóng rơi tại hai thời điểm 2 giây và 2 cộng h giây, có thước đo độ cao");
      }
    },
    battery: {
      label: "Số giờ xem video", min: 0, max: 10, step: 0.25, value: 4, def: { cap: 100, k: 0.5 },
      fmt: (v) => "t = " + fmt(v, 2) + " giờ",
      outs: [
        { k: "b", label: "Pin còn lại", get: (c, v) => fmt(c.cap - c.k * v * v, 1) + "%" },
        { k: "r", label: "Đang tụt (đạo hàm)", get: (c, v) => "−" + fmt(2 * c.k * v, 1) + " %/h" },
        { k: "n", label: "Giờ tiếp theo mất", get: (c, v) => fmt(c.k * (2 * v + 1), 1) + "%" }
      ],
      paint(c, v) {
        const B = Math.max(0, c.cap - c.k * v * v), pct = B / c.cap;
        const bx = 128, by = 30, bw = 224, bh = 72;
        let d = `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="12" class="wt-batt"/><rect x="${bx + bw}" y="${by + bh / 2 - 11}" width="9" height="22" rx="3" class="wt-batt"/>`;
        d += `<rect x="${bx + 7}" y="${by + 7}" width="${(bw - 14) * pct}" height="${bh - 14}" rx="7" class="wt-charge"/>`;
        d += `<text x="${bx + bw / 2}" y="${by + bh + 28}" text-anchor="middle" class="wt-big">${fmt(B, 0)}%</text>`;
        const l = 58, r = WBOX - 30, tp = 176, bm = 272;
        const mx = (t) => l + t / 10 * (r - l), my = (b) => bm - b / 100 * (bm - tp);
        d += `<line x1="${l}" y1="${bm}" x2="${r}" y2="${bm}" class="wt-axis"/><line x1="${l}" y1="${tp}" x2="${l}" y2="${bm}" class="wt-axis"/>`;
        for (let t = 0; t <= 10; t += 2) d += `<text x="${mx(t).toFixed(1)}" y="${bm + 16}" text-anchor="middle">${t} h</text>`;
        for (let b = 0; b <= 100; b += 50) d += `<text x="${l - 8}" y="${(my(b) + 4).toFixed(1)}" text-anchor="end">${b}%</text>`;
        let path = "";
        for (let i = 0; i <= 40; i++) { const t = 10 * i / 40; path += (i ? "L" : "M") + mx(t).toFixed(1) + " " + my(c.cap - c.k * t * t).toFixed(1); }
        d += `<path d="${path}" class="wt-a2-line"/><line x1="${mx(v).toFixed(1)}" y1="${bm}" x2="${mx(v).toFixed(1)}" y2="${my(B).toFixed(1)}" class="wt-dash"/><circle cx="${mx(v).toFixed(1)}" cy="${my(B).toFixed(1)}" r="5.5" class="wt-dot"/>`;
        return wtFrame(d, "Pin điện thoại còn phần trăm và đường cong mức pin giảm dần theo giờ");
      }
    },
    fence: {
      label: "Chiều rộng vườn x", min: 0.5, max: 19.5, step: 0.5, value: 6, def: { L: 40 },
      fmt: (v) => "x = " + fmt(v, 1) + " m",
      outs: [
        { k: "len", label: "Chiều dài (40 − 2x)", get: (c, v) => fmt(c.L - 2 * v, 1) + " m" },
        { k: "area", label: "Diện tích", get: (c, v) => fmt(v * (c.L - 2 * v), 1) + " m²" },
        { k: "max", label: "Lớn nhất", get: () => "200 m² tại x = 10 m" }
      ],
      paint(c, v) {
        const len = c.L - 2 * v, sc = 9, cx = 250, wy = 88;
        const lw = len * sc, hh = v * sc;
        let d = `<rect x="${(cx - 20 * sc / 2).toFixed(1)}" y="${wy}" width="${20 * sc}" height="${10 * sc}" class="wt-ghost"/>`;
        d += `<rect x="${(cx - lw / 2).toFixed(1)}" y="${wy - 13}" width="${lw.toFixed(1)}" height="13" class="wt-wall"/>`;
        d += `<rect x="${(cx - lw / 2).toFixed(1)}" y="${wy}" width="${lw.toFixed(1)}" height="${hh.toFixed(1)}" class="wt-lawn"/>`;
        d += `<text x="${cx}" y="${(wy - 22).toFixed(1)}" text-anchor="middle">tường dài ${fmt(len, 1)} m</text>`;
        d += `<text x="${(cx - lw / 2 - 12).toFixed(1)}" y="${(wy + hh / 2 + 4).toFixed(1)}" text-anchor="end" class="wt-strong">x ${fmt(v, 1)} m</text>`;
        d += `<text x="${WBOX - 20}" y="26" text-anchor="end" class="wt-strong">Diện tích ${fmt(v * len, 1)} m²</text>`;
        d += `<text x="240" y="292" text-anchor="middle">nét đứt: phương án lớn nhất 20 × 10 m = 200 m²</text>`;
        return wtFrame(d, "Mảnh vườn hình chữ nhật áp tường, ba cạnh rào và kích thước thay đổi theo thanh kéo");
      }
    },
    floor: {
      label: "Số dải cỏ cần trải", min: 1, max: 24, step: 1, value: 4, def: {},
      fmt: (v) => Math.round(v) + " dải",
      outs: [
        { k: "est", label: "Ước lượng", get: (c, v) => { const n = Math.round(v), dx = 2 / n; let s = 0; for (let i = 0; i < n; i++) { const xm = (i + 0.5) * dx; s += xm * xm * dx; } return fmt(s, 3) + " m²"; } },
        { k: "exact", label: "Diện tích đúng", get: () => "2,667 m²" },
        { k: "err", label: "Sai số", get: (c, v) => { const n = Math.round(v), dx = 2 / n; let s = 0; for (let i = 0; i < n; i++) { const xm = (i + 0.5) * dx; s += xm * xm * dx; } return fmt(Math.abs(s - 8 / 3), 3) + " m²"; } }
      ],
      paint(c, v) {
        const n = Math.round(v);
        const { mx, my, base } = wtChart({ x0: 0, x1: 2, y0: 0, y1: 4, tickX: 0.5, tickY: 1, l: 46, labX: (x) => fmt(Math.abs(x) < 1e-9 ? 0 : x, 1), labY: (y) => fmt(y, 0) });
        let d = "";
        const dx = 2 / n;
        for (let i = 0; i < n; i++) {
          const xm = (i + 0.5) * dx, h = xm * xm;
          const x = mx(i * dx), wpx = mx((i + 1) * dx) - x;
          d += `<rect x="${x.toFixed(1)}" y="${my(h).toFixed(1)}" width="${Math.max(0.6, wpx - 1).toFixed(1)}" height="${(my(0) - my(h)).toFixed(1)}" class="wt-strip"/>`;
        }
        let path = "";
        for (let i = 0; i <= 60; i++) { const x = 2 * i / 60; path += (i ? "L" : "M") + mx(x).toFixed(1) + " " + my(x * x).toFixed(1); }
        d += base + `<path d="${path}" class="wt-a2-line"/>`;
        return wtFrame(d, "Khu vườn có bờ cong được phủ bằng các dải chữ nhật, số dải thay đổi theo thanh kéo");
      }
    },
    bus: {
      label: "Thời điểm T", min: 0, max: 3, step: 0.1, value: 1.5, def: {},
      fmt: (v) => "T = " + fmt(v, 1) + " s",
      outs: [
        { k: "sp", label: "Vận tốc lúc T", get: (c, v) => fmt(2 * v + 1, 1) + " m/s" },
        { k: "dist", label: "Quãng đường 0 → T", get: (c, v) => fmt(v * v + v, 1) + " m" },
        { k: "all", label: "Cả 3 giây đầu", get: () => "12 m" }
      ],
      paint(c, v) {
        const { mx, my, base } = wtChart({ x0: 0, x1: 3, y0: 0, y1: 7, tickX: 1, tickY: 1, l: 46, labX: (x) => x + " s", labY: (y) => fmt(y, 0) });
        const T = Math.max(v, 0.001);
        let area = `M ${mx(0).toFixed(1)} ${my(0).toFixed(1)}`;
        for (let i = 0; i <= 60; i++) { const t = T * i / 60; area += ` L ${mx(t).toFixed(1)} ${my(2 * t + 1).toFixed(1)}`; }
        area += ` L ${mx(T).toFixed(1)} ${my(0).toFixed(1)} Z`;
        let line = "";
        for (let i = 0; i <= 30; i++) { const t = 3 * i / 30; line += (i ? "L" : "M") + mx(t).toFixed(1) + " " + my(2 * t + 1).toFixed(1); }
        const d = base + `<path d="${area}" class="wt-a-fill"/><path d="${line}" class="wt-a-line"/><line x1="${mx(v).toFixed(1)}" y1="${my(0).toFixed(1)}" x2="${mx(v).toFixed(1)}" y2="${my(2 * v + 1).toFixed(1)}" class="wt-dash"/><circle cx="${mx(v).toFixed(1)}" cy="${my(2 * v + 1).toFixed(1)}" r="5.5" class="wt-dot"/><text x="${WBOX - 20}" y="22" text-anchor="end" class="wt-strong">Diện tích = ${fmt(v * v + v, 1)} m</text>`;
        return wtFrame(d, "Đồ thị vận tốc theo thời gian của xe buýt, phần diện tích dưới đường là quãng đường");
      }
    },
    bounce: {
      label: "Số lần nảy", min: 0, max: 8, step: 1, value: 3, def: { H: 2, r: 0.5 },
      fmt: (v) => Math.round(v) + " lần nảy",
      outs: [
        { k: "sum", label: "Tổng quãng đường", get: (c, v) => fmt(c.H + 2 * c.H * c.r * (1 - Math.pow(c.r, Math.round(v))) / (1 - c.r), 3) + " m" },
        { k: "left", label: "Còn thiếu so với 6 m", get: (c, v) => fmt(6 - (c.H + 2 * c.H * c.r * (1 - Math.pow(c.r, Math.round(v))) / (1 - c.r)), 3) + " m" },
        { k: "lim", label: "Giới hạn", get: () => "6 m" }
      ],
      paint(c, v) {
        const n = Math.round(v), floor = 258, pxm = 86;
        let d = `<line x1="24" y1="${floor}" x2="${WBOX - 24}" y2="${floor}" class="wt-axis"/>`;
        const x0 = 48, yStart = floor - c.H * pxm;
        d += `<circle cx="${x0}" cy="${yStart}" r="6" class="wt-a2-line"/><line x1="${x0}" y1="${yStart}" x2="${x0 + 34}" y2="${floor}" class="wt-a2-line"/>`;
        d += `<text x="${x0 - 8}" y="${yStart - 6}" text-anchor="start">2 m</text>`;
        let x = x0 + 34, h = c.H * c.r, sum = c.H;
        for (let i = 1; i <= n; i++) {
          const apex = floor - h * pxm, span = 34;
          d += `<path d="M ${x} ${floor} Q ${x + span / 2} ${(2 * apex - floor).toFixed(1)} ${x + span} ${floor}" class="wt-a-line"/>`;
          d += `<circle cx="${x + span}" cy="${floor}" r="3.5" class="wt-dot"/>`;
          if (i <= 3) d += `<text x="${x + span / 2}" y="${(apex - 8).toFixed(1)}" text-anchor="middle">${fmt(h, 2)} m</text>`;
          x += span;
          sum += 2 * h;
          h *= c.r;
        }
        d += `<text x="${WBOX - 20}" y="30" text-anchor="end" class="wt-strong">Tổng: ${fmt(sum, 3)} m</text><text x="${WBOX - 20}" y="48" text-anchor="end">giới hạn 6 m</text>`;
        return wtFrame(d, "Quả bóng nảy trên sàn với độ cao mỗi lần giảm một nửa");
      }
    }
  };
  function teachWorld(w) {
    const kind = WORLD[w.kind];
    if (!kind) return "";
    const cfg = Object.assign({}, kind.def, w.p || {});
    return `<section class="btl-world" data-world="${esc(w.kind)}" data-cfg="${esc(JSON.stringify(cfg))}">
      <div class="btl-world-head"><div class="btl-teach-kicker">TỪ ĐỜI SỐNG</div><h2>${rich(w.title)}</h2></div>
      <div class="btl-world-grid">
        <div class="btl-world-stage"></div>
        <div class="btl-world-side">
          <p>${rich(w.story)}</p>
          <div class="btl-world-readout">${kind.outs.map((o) => `<div><span>${esc(o.label)}</span><b data-wout="${o.k}">—</b></div>`).join("")}</div>
          <label class="btl-world-slider"><span>${esc(kind.label)}</span><b data-wlabel>—</b><input type="range" min="${kind.min}" max="${kind.max}" step="${kind.step}" value="${kind.value}" aria-label="${esc(kind.label)}"></label>
          ${w.ask ? `<p class="btl-world-ask">${rich(w.ask)}</p>` : ""}
        </div>
      </div>
    </section>`;
  }
  function bindWorlds(main) {
    $$("[data-world]", main).forEach((box) => {
      const kind = WORLD[box.dataset.world];
      if (!kind) return;
      let cfg = kind.def;
      try { cfg = Object.assign({}, kind.def, JSON.parse(box.dataset.cfg || "{}")); } catch (err) { /* giữ mặc định */ }
      const input = $("input[type=range]", box);
      const stage = $(".btl-world-stage", box);
      if (!input || !stage) return;
      const paint = () => {
        const v = Number(input.value);
        stage.innerHTML = kind.paint(cfg, v);
        const lab = $("[data-wlabel]", box);
        if (lab) lab.textContent = kind.fmt(v);
        kind.outs.forEach((o) => { const el = $('[data-wout="' + o.k + '"]', box); if (el) el.textContent = o.get(cfg, v); });
      };
      input.addEventListener("input", paint);
      paint();
    });
  }

  /* ---------- dòng hạt chạy theo đường: êlectron, gói tin, dòng máu ---------- */
  const flowFixed = (n, d) => Number(n).toFixed(d).replace(".", ",");
  const ringPath = (cx, cy, r, n) => {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return pts;
  };
  const FLOW = {
    current: {
      label: "Mô phỏng mạch điện",
      def: { U: 6, R: 10 },
      inputs: [
        { k: "U", label: "Hiệu điện thế U", min: 1.5, max: 12, step: 0.5, fmt: (v) => fmt(v, 1) + " V" },
        { k: "R", label: "Điện trở R", min: 2, max: 20, step: 1, fmt: (v) => fmt(v, 0) + " Ω" }
      ],
      outs: [
        { k: "I", label: "Cường độ I = U/R", get: (c) => flowFixed(c.U / c.R, 2) + " A" },
        { k: "P", label: "Công suất P = U·I", get: (c) => fmt(c.U * c.U / c.R, 1) + " W" },
        { k: "Q", label: "Nhiệt tỏa trong 1 phút", get: (c) => fmt(60 * c.U * c.U / c.R, 0) + " J" },
        { k: "vd", label: "Tốc độ trôi êlectron", get: (c) => flowFixed(0.1 * c.U / c.R, 2) + " mm/s" }
      ],
      loop: [[100, 80], [390, 80], [390, 240], [100, 240]],
      paint(c) {
        const P = c.U * c.U / c.R, b = clamp(P / 14, 0, 1);
        const glowR = 22 + 16 * b, glowO = 0.1 + 0.5 * b;
        const bulbFill = `color-mix(in srgb, var(--warn) ${Math.round(12 + 70 * b)}%, var(--panel-2))`;
        return `<svg viewBox="0 0 480 320" role="img" aria-label="Mạch điện kín gồm pin, bóng đèn và dây dẫn, các êlectron chạy thành dòng">
          <path class="fl-wire" d="M100 80 H390 V240 H100 Z"/>
          <g class="fl-parts"></g>
          <rect class="fl-mask" x="84" y="142" width="32" height="36"/>
          <g class="fl-batt"><line x1="88" y1="152" x2="112" y2="152"/><line x1="94" y1="166" x2="106" y2="166" stroke-width="6"/></g>
          <text class="fl-strong" x="78" y="147" text-anchor="end">+</text>
          <text class="fl-strong" x="78" y="175" text-anchor="end">−</text>
          <text class="fl-cap" x="62" y="166" text-anchor="end">Pin ${fmt(c.U, 1)} V</text>
          <circle class="fl-glow" cx="245" cy="80" r="${glowR.toFixed(1)}" style="opacity:${glowO.toFixed(2)}"/>
          <circle class="fl-mask" cx="245" cy="80" r="25"/>
          <circle class="fl-bulb" cx="245" cy="80" r="19" style="fill:${bulbFill}"/>
          <path class="fl-fil" d="M245 64 v32 M229 80 h32"/>
          <text class="fl-strong" data-flamp x="245" y="34" text-anchor="middle">${fmt(P, 1)} W</text>
          <text class="fl-cap" x="245" y="116" text-anchor="middle">Đèn R = ${fmt(c.R, 0)} Ω</text>
          <text class="fl-cap" x="245" y="300" text-anchor="middle">Chiều dòng điện quy ước: ngược chiều êlectron</text>
          <path class="fl-arrow" d="M330 62 l12 9 -12 9z"/>
          <path class="fl-arrow" d="M158 231 l-12 9 12 9z"/>
          <text class="fl-cap" x="356" y="58">dòng điện</text>
          <text class="fl-cap" x="150" y="218" text-anchor="end">êlectron</text>
        </svg>`;
      },
      dir: -1,
      speed: (c) => 22 + 95 * Math.sqrt(Math.max(0.01, c.U / c.R)),
      sync(stage, c) {
        const P = c.U * c.U / c.R, b = clamp(P / 14, 0, 1);
        const lamp = $("[data-flamp]", stage), glow = $(".fl-glow", stage), bulb = $(".fl-bulb", stage);
        if (lamp) lamp.textContent = fmt(P, 1) + " W";
        if (glow) { glow.setAttribute("r", (22 + 16 * b).toFixed(1)); glow.style.opacity = (0.1 + 0.5 * b).toFixed(2); }
        if (bulb) bulb.style.fill = `color-mix(in srgb, var(--warn) ${Math.round(12 + 70 * b)}%, var(--panel-2))`;
      }
    },
    packet: {
      label: "Mô phỏng đường đi của gói tin",
      def: { L: 1500, R: 100, d: 1000 },
      inputs: [
        { k: "L", label: "Kích thước gói L", min: 500, max: 1500, step: 100, fmt: (v) => fmt(v, 0) + " byte" },
        { k: "R", label: "Tốc độ đường truyền R", min: 10, max: 100, step: 10, fmt: (v) => fmt(v, 0) + " Mbps" },
        { k: "d", label: "Khoảng cách d", min: 100, max: 3000, step: 100, fmt: (v) => fmt(v, 0) + " km" }
      ],
      outs: [
        { k: "tx", label: "Trễ truyền L·8/R", get: (c) => flowFixed(c.L * 8 / c.R, 0) + " µs" },
        { k: "pr", label: "Trễ lan truyền d/200", get: (c) => flowFixed(c.d / 200, 1) + " ms" },
        { k: "rtt", label: "Trễ khứ hồi", get: (c) => flowFixed(2 * (c.d / 200 + c.L * 8 / c.R / 1000), 1) + " ms" },
        { k: "tp", label: "Thời gian gửi 1 MB", get: (c) => flowFixed(8 / c.R, 2) + " s" }
      ],
      loop: [[110, 110], [370, 110], [370, 210], [110, 210]],
      speed: (c) => 30 + 70 * Math.sqrt(c.R / 100),
      paint() {
        const chip = (x, y, t) => `<rect class="fl-node" x="${x}" y="${y}" width="104" height="44" rx="10"/><text class="fl-strong" x="${x + 52}" y="${y + 27}" text-anchor="middle">${t}</text>`;
        return `<svg viewBox="0 0 480 320" role="img" aria-label="Bốn thiết bị mạng nối thành vòng; các gói tin lần lượt đi qua máy khách, switch, máy chủ và router">
          <polyline class="fl-net" points="110,110 370,110 370,210 110,210 110,110"/>
          <g class="fl-parts"></g>
          ${chip(58, 88, "Máy khách")}
          ${chip(318, 88, "Switch")}
          ${chip(318, 188, "Máy chủ")}
          ${chip(58, 188, "Router")}
          <text class="fl-cap" x="240" y="290" text-anchor="middle">Mỗi chấm là một gói tin.</text>
          <text class="fl-cap" x="240" y="306" text-anchor="middle">Đổi L, R, d để xem ba loại trễ.</text>
        </svg>`;
      }
    },
    blood: {
      label: "Mô phỏng vòng tuần hoàn",
      def: { HR: 70, SV: 70 },
      inputs: [
        { k: "HR", label: "Nhịp tim", min: 50, max: 140, step: 5, fmt: (v) => fmt(v, 0) + " lần/phút" },
        { k: "SV", label: "Thể tích tống máu mỗi nhịp", min: 50, max: 100, step: 5, fmt: (v) => fmt(v, 0) + " mL" }
      ],
      outs: [
        { k: "co", label: "Cung lượng tim HR·SV", get: (c) => flowFixed(c.HR * c.SV / 1000, 1) + " L/phút" },
        { k: "loop", label: "Một vòng tuần hoàn (5 L)", get: (c) => flowFixed(60 * 5 / (c.HR * c.SV / 1000), 0) + " s" },
        { k: "hour", label: "Số nhịp mỗi giờ", get: (c) => fmt(c.HR * 60, 0) },
        { k: "day", label: "Số nhịp mỗi ngày", get: (c) => fmt(c.HR * 1440, 0) }
      ],
      loop: [[150, 160], [250, 60], [340, 92], [410, 170], [356, 252], [250, 282], [160, 228]],
      speed: (c) => 25 + 85 * Math.min(1.4, c.HR * c.SV / 4900),
      paint() {
        return `<svg viewBox="0 0 480 320" role="img" aria-label="Sơ đồ tuần hoàn: máu từ tim lên phổi rồi về tim và xuống cơ thể, các tế bào máu chạy thành dòng">
          <polyline class="fl-wire" points="150,160 250,60 340,92 410,170 356,252 250,282 160,228 150,160"/>
          <g class="fl-parts"></g>
          <path class="fl-heart" d="M118 148 c0 -17 25 -22 33 -6 c8 -16 33 -11 33 6 c0 18 -33 35 -33 35 s-33 -17 -33 -35z"/>
          <text class="fl-strong" x="151" y="106" text-anchor="middle">Tim</text>
          <ellipse class="fl-lung" cx="322" cy="62" rx="15" ry="24"/>
          <ellipse class="fl-lung" cx="356" cy="62" rx="15" ry="24"/>
          <text class="fl-strong" x="339" y="24" text-anchor="middle">Phổi</text>
          <rect class="fl-node" x="300" y="228" width="112" height="48" rx="12"/>
          <text class="fl-strong" x="356" y="258" text-anchor="middle">Cơ thể</text>
          <text class="fl-cap" x="240" y="312" text-anchor="middle">Một vòng: tim–phổi–tim rồi tim–cơ thể–tim</text>
        </svg>`;
      }
    },
    orbit: {
      label: "Mô phỏng chuyển động tròn đều",
      def: { r: 1.5, T: 2 },
      inputs: [
        { k: "r", label: "Bán kính quỹ đạo r", min: 0.5, max: 3, step: 0.1, fmt: (v) => flowFixed(v, 1) + " m" },
        { k: "T", label: "Chu kỳ T", min: 1, max: 6, step: 0.5, fmt: (v) => flowFixed(v, 1) + " s" }
      ],
      outs: [
        { k: "v", label: "Tốc độ dài v = 2πr/T", get: (c) => flowFixed(2 * Math.PI * c.r / c.T, 2) + " m/s" },
        { k: "w", label: "Tốc độ góc ω = 2π/T", get: (c) => flowFixed(2 * Math.PI / c.T, 2) + " rad/s" },
        { k: "a", label: "Gia tốc hướng tâm v²/r", get: (c) => flowFixed(4 * Math.PI * Math.PI * c.r / (c.T * c.T), 2) + " m/s²" },
        { k: "f", label: "Tần số f = 1/T", get: (c) => flowFixed(1 / c.T, 2) + " Hz" }
      ],
      loop: ringPath(240, 160, 110, 72),
      speed: (c) => 220 / c.T,
      paint() {
        return `<svg viewBox="0 0 480 320" role="img" aria-label="Một chất điểm chạy đều trên đường tròn bán kính r, vận tốc luôn tiếp tuyến với quỹ đạo">
          <circle class="fl-track" cx="240" cy="160" r="110"/>
          <g class="fl-parts"></g>
          <line class="fl-ray" x1="240" y1="160" x2="350" y2="160"/>
          <text class="fl-cap" x="300" y="152" text-anchor="middle">r</text>
          <circle cx="240" cy="160" r="3.5" fill="var(--text)"/>
          <path class="fl-arrow" d="M350 126 l-7 13 14 0z"/>
          <text class="fl-cap" x="366" y="130">v</text>
          <text class="fl-cap" x="240" y="288" text-anchor="middle">Chấm chạy hết một vòng trong chu kỳ T.</text>
          <text class="fl-cap" x="240" y="304" text-anchor="middle">Tốc độ dài không đổi, hướng vận tốc luôn đổi.</text>
        </svg>`;
      }
    },
    irrigate: {
      label: "Mô phỏng vòng nước tưới",
      def: { ETo: 5, Kc: 1, Q: 20 },
      inputs: [
        { k: "ETo", label: "Nhu cầu bay hơi ETo", min: 3, max: 8, step: 0.5, fmt: (v) => flowFixed(v, 1) + " mm/ngày" },
        { k: "Kc", label: "Hệ số cây trồng Kc", min: 0.6, max: 1.2, step: 0.1, fmt: (v) => flowFixed(v, 1) },
        { k: "Q", label: "Lưu lượng bơm Q", min: 10, max: 60, step: 5, fmt: (v) => fmt(v, 0) + " m³/h" }
      ],
      outs: [
        { k: "etc", label: "Nước cây cần Kc·ETo", get: (c) => flowFixed(c.Kc * c.ETo, 1) + " mm/ngày" },
        { k: "vol", label: "Nước cho 1 ha", get: (c) => fmt(c.Kc * c.ETo * 10, 0) + " m³/ngày" },
        { k: "plant", label: "Lít mỗi cây (4 cây/m²)", get: (c) => flowFixed(c.Kc * c.ETo / 4, 1) + " L" },
        { k: "time", label: "Thời gian tưới 1 ha", get: (c) => flowFixed(c.Kc * c.ETo * 10 / c.Q, 1) + " giờ" }
      ],
      loop: [[80, 260], [340, 260], [340, 120], [340, 50], [80, 50]],
      speed: (c) => 30 + 70 * Math.min(1, c.Kc * c.ETo / 8),
      nodeClass: "fl-water",
      paint() {
        return `<svg viewBox="0 0 480 320" role="img" aria-label="Vòng nước tưới: nước từ nguồn qua vùng rễ, lên lá thoát hơi rồi thành mưa quay về nguồn">
          <polyline class="fl-net" points="80,260 340,260 340,120 340,50 80,50 80,260"/>
          <g class="fl-parts"></g>
          <rect class="fl-node" x="26" y="236" width="108" height="48" rx="10"/>
          <text class="fl-strong" x="80" y="265" text-anchor="middle">Nguồn nước</text>
          <rect class="fl-node" x="276" y="236" width="128" height="48" rx="10"/>
          <text class="fl-strong" x="340" y="265" text-anchor="middle">Vùng rễ</text>
          <path class="fl-stem" d="M340 236 V120"/>
          <ellipse class="fl-leaf" cx="310" cy="132" rx="24" ry="12"/>
          <ellipse class="fl-leaf" cx="370" cy="152" rx="24" ry="12"/>
          <text class="fl-strong" x="404" y="124" text-anchor="middle">Lá</text>
          <ellipse class="fl-node" cx="340" cy="52" rx="46" ry="22"/>
          <text class="fl-strong" x="340" y="57" text-anchor="middle">Mây, mưa</text>
          <text class="fl-cap" x="92" y="120" text-anchor="middle">mưa</text>
          <text class="fl-cap" x="205" y="286" text-anchor="middle">nước tưới</text>
          <text class="fl-cap" x="240" y="312" text-anchor="middle">Nước đi từ nguồn tới rễ, lên lá thoát hơi rồi quay lại nguồn</text>
        </svg>`;
      }
    },
    recycle: {
      label: "Mô phỏng vòng đời vật liệu",
      def: { C: 60, R: 70 },
      inputs: [
        { k: "C", label: "Tỉ lệ thu gom", min: 0, max: 100, step: 5, fmt: (v) => fmt(v, 0) + "%" },
        { k: "R", label: "Tỉ lệ tái chế trong phần thu gom", min: 0, max: 100, step: 5, fmt: (v) => fmt(v, 0) + "%" }
      ],
      outs: [
        { k: "rec", label: "Nguyên liệu tái chế C·R", get: (c) => fmt(c.C * c.R / 100, 0) + "%" },
        { k: "new", label: "Nguyên liệu mới phải khai thác", get: (c) => fmt(100 - c.C * c.R / 100, 0) + "%" },
        { k: "lost", label: "Thất thoát ra bãi chôn hoặc lò đốt", get: (c) => fmt(100 - c.C * c.R / 100, 0) + "%" },
        { k: "col", label: "Đã thu gom", get: (c) => fmt(c.C, 0) + "%" }
      ],
      loop: [[90, 80], [390, 80], [426, 200], [240, 280], [40, 200]],
      speed: (c) => 25 + 85 * Math.min(1, c.C * c.R / 10000),
      paint() {
        const chip = (x, y, t, w) => `<rect class="fl-node" x="${x - w / 2}" y="${y - 19}" width="${w}" height="38" rx="10"/><text class="fl-strong" x="${x}" y="${y + 5}" text-anchor="middle">${t}</text>`;
        return `<svg viewBox="0 0 480 320" role="img" aria-label="Vòng đời vật liệu khép kín từ khai thác, sản xuất, tiêu dùng, thu gom tới tái chế">
          <polyline class="fl-wire" points="90,80 390,80 426,200 240,280 40,200 90,80"/>
          <g class="fl-parts"></g>
          ${chip(90, 80, "Khai thác", 104)}
          ${chip(390, 80, "Sản xuất", 96)}
          ${chip(426, 200, "Tiêu dùng", 92)}
          ${chip(240, 280, "Thu gom", 92)}
          ${chip(40, 200, "Tái chế", 88)}
          <text class="fl-cap" x="240" y="312" text-anchor="middle">Vòng càng kín, càng ít nguyên liệu mới phải khai thác</text>
        </svg>`;
      }
    },
    ions: {
      label: "Mô phỏng dung dịch và pH",
      def: { Ca: 0.1, Va: 1, Cb: 0.1 },
      inputs: [
        { k: "Ca", label: "Nồng độ axit Ca", min: 0.01, max: 0.5, step: 0.01, fmt: (v) => flowFixed(v, 2) + " M" },
        { k: "Va", label: "Thể tích axit Va", min: 0.1, max: 1, step: 0.1, fmt: (v) => flowFixed(v, 1) + " L" },
        { k: "Cb", label: "Nồng độ bazơ Cb (1 L)", min: 0.01, max: 0.5, step: 0.01, fmt: (v) => flowFixed(v, 2) + " M" }
      ],
      outs: [
        { k: "nh", label: "Số mol H+", get: (c) => flowFixed(c.Ca * c.Va, 3) + " mol" },
        { k: "noh", label: "Số mol OH−", get: (c) => flowFixed(c.Cb, 3) + " mol" },
        { k: "ex", label: "Chất còn dư", get: (c) => { const d = c.Ca * c.Va - c.Cb; return Math.abs(d) < 0.0005 ? "vừa đủ" : flowFixed(Math.abs(d), 3) + " mol " + (d > 0 ? "H+" : "OH−"); } },
        { k: "ph", label: "pH sau khi trộn", get: (c) => { const d = c.Ca * c.Va - c.Cb, V = c.Va + 1; if (Math.abs(d) < 1e-9) return "7,00"; const h = d > 0 ? d / V : 1e-14 / (-d / V); return flowFixed(-Math.log10(h), 2); } }
      ],
      loop: ringPath(240, 175, 80, 60),
      speed: (c) => 30 + 60 * Math.min(1, (c.Ca * c.Va + c.Cb) / 0.2),
      nodeClass: "fl-ion",
      sync(stage, c) {
        const d = c.Ca * c.Va - c.Cb;
        const col = Math.abs(d) < 0.0005 ? "var(--a)" : d > 0 ? "#d64545" : "#2b6cb0";
        stage.style.setProperty("--ion", col);
      },
      paint() {
        return `<svg viewBox="0 0 480 320" role="img" aria-label="Cốc dung dịch có các ion chuyển động, màu chấm đổi theo chất còn dư">
          <rect class="fl-solution" x="120" y="70" width="240" height="210" rx="12"/>
          <circle class="fl-track" cx="240" cy="175" r="80"/>
          <g class="fl-parts"></g>
          <path class="fl-beaker" d="M110 58 V262 q0 18 18 18 H352 q18 0 18 -18 V58"/>
          <rect class="fl-node" x="50" y="26" width="92" height="30" rx="8"/>
          <text class="fl-strong" x="96" y="46" text-anchor="middle">Axit</text>
          <rect class="fl-node" x="338" y="26" width="92" height="30" rx="8"/>
          <text class="fl-strong" x="384" y="46" text-anchor="middle">Bazơ</text>
          <text class="fl-cap" x="240" y="312" text-anchor="middle">Ion chuyển động trong dung dịch; màu chấm đổi theo chất còn dư</text>
        </svg>`;
      }
    },
    trophic: {
      label: "Mô phỏng dòng năng lượng qua các bậc dinh dưỡng",
      def: { GPP: 1000, e: 10 },
      inputs: [
        { k: "GPP", label: "Năng lượng thực vật GPP", min: 500, max: 3000, step: 500, fmt: (v) => fmt(v, 0) + " kcal" },
        { k: "e", label: "Hiệu suất chuyển hóa e", min: 5, max: 20, step: 1, fmt: (v) => fmt(v, 0) + "%" }
      ],
      outs: [
        { k: "prod", label: "Năng lượng thực vật", get: (c) => fmt(c.GPP, 0) + " kcal" },
        { k: "herb", label: "Bậc tiêu thụ 2 nhận được", get: (c) => flowFixed(c.GPP * c.e / 100, 1) + " kcal" },
        { k: "carn", label: "Bậc tiêu thụ 3 nhận được", get: (c) => flowFixed(c.GPP * c.e * c.e / 10000, 1) + " kcal" },
        { k: "heat", label: "Năng lượng thất thoát", get: (c) => flowFixed(100 - Math.pow(c.e / 100, 2) * 100, 1) + " %" }
      ],
      loop: [[100, 220], [380, 220], [380, 90], [100, 90]],
      speed: (c) => 30 + 70 * Math.min(1, c.GPP / 3000),
      paint() {
        const chip = (x, y, t, w) => `<rect class="fl-node" x="${x - w / 2}" y="${y - 18}" width="${w}" height="36" rx="10"/><text class="fl-strong" x="${x}" y="${y + 5}" text-anchor="middle">${t}</text>`;
        return `<svg viewBox="0 0 480 320" role="img" aria-label="Dòng năng lượng qua sinh vật sản xuất, tiêu thụ bậc 2, bậc 3 và sinh vật phân giải">
          <polyline class="fl-wire" points="100,220 380,220 380,90 100,90 100,220"/>
          <g class="fl-parts"></g>
          ${chip(100, 220, "Sản xuất", 96)}
          ${chip(380, 220, "Tiêu thụ bậc 2", 116)}
          ${chip(380, 90, "Tiêu thụ bậc 3", 116)}
          ${chip(100, 90, "Phân giải", 96)}
          <circle class="fl-sun" cx="52" cy="48" r="16"/>
          <text class="fl-cap" x="76" y="52" text-anchor="start">Mặt trời</text>
          <path class="fl-stem" d="M58 196 V158"/>
          <ellipse class="fl-leaf" cx="44" cy="164" rx="14" ry="7"/>
          <ellipse class="fl-leaf" cx="72" cy="176" rx="14" ry="7"/>
          <path class="fl-heat" d="M206 178 q12 -16 24 0 t24 0 t24 0"/>
          <path class="fl-heat" d="M214 194 q10 -12 20 0 t20 0"/>
          <text class="fl-cap" x="240" y="152" text-anchor="middle">Nhiệt thất thoát</text>
          <text class="fl-cap" x="240" y="296" text-anchor="middle">Mỗi bậc chỉ giữ lại một phần năng lượng, phần lớn thành nhiệt.</text>
          <text class="fl-cap" x="240" y="312" text-anchor="middle">Vật chất được phân giải trả về đất cho sinh vật sản xuất.</text>
        </svg>`;
      }
    },
    incident: {
      label: "Mô phỏng chu trình ứng phó sự cố",
      def: { det: 6, con: 4, rec: 8 },
      inputs: [
        { k: "det", label: "Thời gian phát hiện", min: 1, max: 48, step: 1, fmt: (v) => fmt(v, 0) + " giờ" },
        { k: "con", label: "Thời gian ngăn chặn", min: 1, max: 24, step: 1, fmt: (v) => fmt(v, 0) + " giờ" },
        { k: "rec", label: "Thời gian khôi phục", min: 1, max: 72, step: 1, fmt: (v) => fmt(v, 0) + " giờ" }
      ],
      outs: [
        { k: "detect", label: "Thời gian phát hiện", get: (c) => fmt(c.det, 0) + " giờ" },
        { k: "handle", label: "Ngăn chặn và khôi phục", get: (c) => fmt(c.con + c.rec, 0) + " giờ" },
        { k: "down", label: "Tổng thời gian gián đoạn", get: (c) => fmt(c.det + c.con + c.rec, 0) + " giờ" },
        { k: "cost", label: "Chi phí với 50 triệu/giờ", get: (c) => fmt((c.det + c.con + c.rec) * 50, 0) + " triệu đồng" }
      ],
      loop: [[90, 230], [250, 230], [410, 230], [410, 90], [250, 90], [90, 90]],
      speed: (c) => 30 + 70 * Math.min(1, (c.det + c.con + c.rec) / 72),
      nodeClass: "fl-risk",
      paint() {
        const chip = (x, y, t, w) => `<rect class="fl-node" x="${x - w / 2}" y="${y - 18}" width="${w}" height="36" rx="10"/><text class="fl-strong" x="${x}" y="${y + 5}" text-anchor="middle">${t}</text>`;
        return `<svg viewBox="0 0 480 320" role="img" aria-label="Chu trình ứng phó sự cố gồm chuẩn bị, phát hiện, ngăn chặn, xử lý, khôi phục và bài học">
          <polyline class="fl-wire" points="90,230 250,230 410,230 410,90 250,90 90,90 90,230"/>
          <g class="fl-parts"></g>
          ${chip(90, 230, "Chuẩn bị", 90)}
          ${chip(250, 230, "Phát hiện", 96)}
          ${chip(410, 230, "Ngăn chặn", 100)}
          ${chip(410, 90, "Xử lý", 84)}
          ${chip(250, 90, "Khôi phục", 98)}
          ${chip(90, 90, "Bài học", 88)}
          <circle class="fl-node" cx="240" cy="160" r="34"/>
          <text class="fl-strong" x="240" y="157" text-anchor="middle">Sự cố</text>
          <text class="fl-cap" x="240" y="174" text-anchor="middle">lặp lại</text>
          <text class="fl-cap" x="240" y="296" text-anchor="middle">Sau bài học, quay về chuẩn bị để lần sau phát hiện nhanh hơn.</text>
          <text class="fl-cap" x="240" y="312" text-anchor="middle">Thời gian phát hiện và khôi phục quyết định chi phí gián đoạn.</text>
        </svg>`;
      }
    },
    banking: {
      label: "Mô phỏng dòng tiền qua ngân hàng",
      def: { D: 1000, r: 10 },
      inputs: [
        { k: "D", label: "Tiền gửi ban đầu (triệu đồng)", min: 100, max: 2000, step: 100, fmt: (v) => fmt(v, 0) + " triệu" },
        { k: "r", label: "Tỉ lệ dự trữ bắt buộc", min: 5, max: 25, step: 1, fmt: (v) => fmt(v, 0) + "%" }
      ],
      outs: [
        { k: "res", label: "Dự trữ giữ lại", get: (c) => fmt(c.D * c.r / 100, 0) + " triệu" },
        { k: "loan", label: "Khoản cho vay được tạo", get: (c) => fmt(c.D * (1 - c.r / 100), 0) + " triệu" },
        { k: "mult", label: "Số nhân tiền 1/r", get: (c) => flowFixed(100 / c.r, 1) + " lần" },
        { k: "total", label: "Tổng tiền gửi tối đa", get: (c) => fmt(c.D * 100 / c.r, 0) + " triệu" }
      ],
      loop: [[90, 230], [250, 230], [410, 230], [410, 90], [90, 90]],
      speed: (c) => 30 + 70 * Math.min(1, c.D / 2000),
      paint() {
        const chip = (x, y, t, w) => `<rect class="fl-node" x="${x - w / 2}" y="${y - 18}" width="${w}" height="36" rx="10"/><text class="fl-strong" x="${x}" y="${y + 5}" text-anchor="middle">${t}</text>`;
        return `<svg viewBox="0 0 480 320" role="img" aria-label="Dòng tiền từ người gửi qua ngân hàng, người vay, doanh nghiệp và thu nhập rồi quay lại người gửi">
          <polyline class="fl-wire" points="90,230 250,230 410,230 410,90 90,90 90,230"/>
          <g class="fl-parts"></g>
          ${chip(90, 230, "Người gửi", 96)}
          ${chip(250, 230, "Ngân hàng", 96)}
          ${chip(410, 230, "Người vay", 96)}
          ${chip(410, 90, "Doanh nghiệp", 108)}
          ${chip(90, 90, "Thu nhập", 96)}
          <path class="fl-node" d="M176 190 h128 v-50 h-128 z"/>
          <path class="fl-node" d="M164 140 h152 l-18 -22 h-116 z"/>
          <text class="fl-strong" x="240" y="172" text-anchor="middle">Ngân hàng</text>
          <text class="fl-cap" x="240" y="188" text-anchor="middle">giữ dự trữ, cho vay phần còn lại</text>
          <text class="fl-cap" x="240" y="296" text-anchor="middle">Tiền gửi thành khoản vay, chi tiêu thành thu nhập rồi gửi lại.</text>
          <text class="fl-cap" x="240" y="312" text-anchor="middle">Dự trữ bắt buộc càng cao thì số nhân tiền càng nhỏ.</text>
        </svg>`;
      }
    }
  };

  function teachFlow(w) {
    const kind = FLOW[w.kind];
    if (!kind) return "";
    const cfg = Object.assign({}, kind.def, w.p || {});
    return `<section class="btl-world btl-flow" data-flow="${esc(w.kind)}" data-cfg="${esc(JSON.stringify(cfg))}">
      <div class="btl-world-head"><div class="btl-teach-kicker">MÔ PHỎNG TƯƠNG TÁC</div><h2>${rich(w.title)}</h2></div>
      <div class="btl-world-grid">
        <div class="btl-world-stage btl-flow-stage"></div>
        <div class="btl-world-side">
          <p>${rich(w.story)}</p>
          <div class="btl-world-readout">${kind.outs.map((o) => `<div><span>${esc(o.label)}</span><b data-fout="${o.k}">—</b></div>`).join("")}</div>
          ${kind.inputs.map((inp) => `<label class="btl-world-slider"><span>${esc(inp.label)}</span><b data-flabel="${inp.k}">—</b><input type="range" data-fin="${inp.k}" min="${inp.min}" max="${inp.max}" step="${inp.step}" value="${cfg[inp.k]}" aria-label="${esc(inp.label)}"></label>`).join("")}
          <div class="btl-flow-btns"><button type="button" class="btl-btn ghost btl-flow-btn" data-fpause>Tạm dừng</button><button type="button" class="btl-btn ghost btl-flow-btn" data-freset>Đặt lại</button><button type="button" class="btl-btn ghost btl-flow-btn" data-ftime>1×</button></div>
          ${w.ask ? `<p class="btl-world-ask">${rich(w.ask)}</p>` : ""}
        </div>
      </div>
    </section>`;
  }

  function bindFlows(main) {
    const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    $$("[data-flow]", main).forEach((box) => {
      const kind = FLOW[box.dataset.flow];
      if (!kind) return;
      let base = Object.assign({}, kind.def);
      try { base = Object.assign(base, JSON.parse(box.dataset.cfg || "{}")); } catch (err) { /* giữ mặc định */ }
      let cfg = Object.assign({}, base);
      const stage = $(".btl-flow-stage", box);
      if (!stage) return;
      stage.innerHTML = kind.paint(cfg);
      const parts = $(".fl-parts", stage);
      const pts = kind.loop;
      const segs = [];
      let total = 0;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length];
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        segs.push({ a, b, len, acc: total });
        total += len;
      }
      const pointAt = (s) => {
        s = ((s % total) + total) % total;
        const seg = segs.find((g) => s <= g.acc + g.len) || segs[segs.length - 1];
        const t = Math.min(1, (s - seg.acc) / seg.len);
        return [seg.a[0] + (seg.b[0] - seg.a[0]) * t, seg.a[1] + (seg.b[1] - seg.a[1]) * t];
      };
      let seed = 20261203;
      const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
      const N = 30;
      const nodes = [];
      for (let i = 0; i < N; i++) {
        const el = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        el.setAttribute("class", "fl-e" + (kind.nodeClass ? " " + kind.nodeClass : ""));
        el.setAttribute("r", (2.1 + rnd() * 1.3).toFixed(1));
        el.setAttribute("opacity", (0.5 + rnd() * 0.45).toFixed(2));
        parts.appendChild(el);
        nodes.push({ el, s: (i / N) * total + rnd() * 2 });
      }
      const inputs = $$("input[data-fin]", box);
      const buttons = { pause: $("[data-fpause]", box), reset: $("[data-freset]", box), time: $("[data-ftime]", box) };
      let run = !reduce, ts = 1;
      const sync = () => {
        inputs.forEach((inp) => { cfg[inp.dataset.fin] = Number(inp.value); });
        kind.inputs.forEach((inp) => { const lab = $('[data-flabel="' + inp.k + '"]', box); if (lab) lab.textContent = inp.fmt(cfg[inp.k]); });
        kind.outs.forEach((o) => { const el = $('[data-fout="' + o.k + '"]', box); if (el) el.textContent = o.get(cfg); });
        if (kind.sync) kind.sync(stage, cfg);
      };
      const place = () => {
        nodes.forEach((p) => {
          const xy = pointAt(p.s);
          p.el.setAttribute("cx", xy[0].toFixed(1));
          p.el.setAttribute("cy", xy[1].toFixed(1));
        });
      };
      const reset = () => {
        cfg = Object.assign({}, base);
        inputs.forEach((inp) => { inp.value = cfg[inp.dataset.fin]; });
        nodes.forEach((p, i) => { p.s = (i / N) * total + (i % 3) * 0.7; });
        ts = 1; run = !reduce;
        if (buttons.time) buttons.time.textContent = "1×";
        if (buttons.pause) buttons.pause.textContent = run ? "Tạm dừng" : "Tiếp tục";
        sync(); place();
      };
      inputs.forEach((inp) => inp.addEventListener("input", sync));
      if (buttons.pause) buttons.pause.addEventListener("click", () => { run = !run; buttons.pause.textContent = run ? "Tạm dừng" : "Tiếp tục"; });
      if (buttons.reset) buttons.reset.addEventListener("click", reset);
      if (buttons.time) buttons.time.addEventListener("click", () => { ts = ts === 1 ? 2 : ts === 2 ? 0.5 : 1; buttons.time.textContent = ts + "×"; });
      if (reduce && buttons.pause) buttons.pause.textContent = "Chạy mô phỏng";
      sync(); place();
      let last = 0;
      const tick = (now) => {
        if (!box.isConnected) return;
        const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
        last = now;
        if (run) {
          const speed = kind.speed ? kind.speed(cfg) : 40;
          const dir = kind.dir === -1 ? -1 : 1;
          nodes.forEach((p) => { p.s += dir * speed * ts * dt; });
          place();
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function teachArticle(l) {
    const t = l.teach;
    let checkTotal = 0;
    const secs = (t.sections || []).map((sec, si) => {
      let blocks = "";
      (sec.paragraphs || []).forEach((p) => { blocks += `<p>${rich(p)}</p>`; });
      if (sec.figure) blocks += teachFigure(sec.figure);
      if (sec.flow) blocks += teachFlow(sec.flow);
      if (sec.formula) blocks += `<div class="btl-formula">${esc(sec.formula)}</div>`;
      if (sec.table) blocks += teachTable(sec.table);
      if (sec.example) blocks += teachExample(sec.example);
      if (sec.pitfall) blocks += `<div class="btl-teach-pitfall"><b>${rich(sec.pitfall.title || "Bẫy thường gặp")}</b><p>${rich(sec.pitfall.text)}</p></div>`;
      (sec.checks || []).forEach((c, ci) => { checkTotal++; blocks += teachCheck(c, l.id + ":" + si + ":" + ci); });
      return `<section class="btl-teach-sec" data-sec="${si}" id="btl-sec-${si}"><div class="btl-teach-kicker">${pad(si + 1)} · ${esc(sec.kicker || "NỘI DUNG")}</div><h2>${rich(sec.title || "")}</h2>${blocks}</section>`;
    }).join("");
    return `<div class="btl-teach" data-check-total="${checkTotal}">
      <section class="btl-teach-goals"><div class="btl-kicker">SAU BÀI NÀY BẠN HIỂU</div><ul>${(t.goals || []).map((g) => `<li>${rich(g)}</li>`).join("")}</ul></section>
      ${t.hook ? `<div class="btl-teach-hook"><span>TÌNH HUỐNG</span><p>${rich(t.hook)}</p></div>` : ""}
      ${t.world ? teachWorld(t.world) : ""}
      ${secs}
      <section class="btl-teach-wrap"><div class="btl-kicker">TÓM LẠI</div>${(t.wrap || []).map((p) => `<p>${rich(p)}</p>`).join("")}${t.bridge ? `<div class="btl-teach-bridge">${rich(t.bridge)}</div>` : ""}</section>
    </div>`;
  }
  function bindTeach(main, l) {
    const t = l.teach;
    bindWorlds(main);
    bindFlows(main);
    const map = {};
    (t.sections || []).forEach((sec, si) => (sec.checks || []).forEach((c, ci) => { map[l.id + ":" + si + ":" + ci] = c; }));
    $$("[data-checkbox]", main).forEach((box) => {
      const key = box.dataset.checkbox;
      const cfg = map[key];
      const opts = $$("[data-opt]", box);
      const fb = $(".btl-teach-feedback", box);
      const paint = () => {
        const st = ui.checks[key];
        opts.forEach((b, i) => {
          b.classList.toggle("is-picked", !!st && st.picked === i);
          b.classList.toggle("is-right", !!st && st.ok && i === cfg.answer);
          b.classList.toggle("is-wrong", !!st && !st.ok && st.picked === i);
          b.disabled = !!st && st.ok;
        });
        if (!st) { fb.hidden = true; fb.textContent = ""; return; }
        fb.hidden = false;
        fb.className = "btl-teach-feedback " + (st.ok ? "ok" : "warn");
        fb.textContent = st.ok ? "Chính xác. " + (cfg.explain || "") : "Chưa đúng. Đọc lại đoạn trên rồi chọn lại.";
      };
      opts.forEach((b) => b.addEventListener("click", () => {
        const picked = Number(b.dataset.opt);
        const st = ui.checks[key];
        if (st && st.ok) return;
        ui.checks[key] = { picked, ok: picked === cfg.answer };
        paint();
        paintCheckCount(main, l);
      }));
      paint();
    });
    $$("[data-teach-jump]", main).forEach((b) => b.addEventListener("click", () => {
      const sec = $('[data-sec="' + b.dataset.teachJump + '"]', main);
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
    paintCheckCount(main, l);
  }
  function paintCheckCount(main, l) {
    const box = $("#btlCheckCount", main);
    if (!box) return;
    const total = Number($(".btl-teach", main)?.dataset.checkTotal || 0);
    const ok = Object.keys(ui.checks).filter((k) => k.startsWith(l.id + ":") && ui.checks[k].ok).length;
    box.textContent = total ? "Đã hiểu " + ok + "/" + total + " câu kiểm tra" : "";
  }
  function renderLesson(main, id) {
    const l = lessonList().find((x) => x.id === id);
    if (!l) { main.innerHTML = `<div class="btl-page"><div class="btl-wrap"><div class="btl-empty">Bài học không tồn tại. <a href="#/learn">Quay lại danh sách</a>.</div></div></div>`; return; }
    document.title = `${l.title} — ${D.name}`;
    const teach = l.teach && Array.isArray(l.teach.sections) && l.teach.sections.length ? l.teach : null;
    const steps = l.steps && l.steps.length ? l.steps : [{ title: "Tóm tắt", body: l.summary || "" }];
    if (ui.lessonId !== l.id) { ui.lessonId = l.id; ui.lessonStep = 0; }
    const s = teach ? 0 : clamp(ui.lessonStep, 0, steps.length - 1);
    const step = teach ? null : steps[s];
    const mi = l.moduleIndex;
    const lessonsOfMod = moduleLessons(mi);
    const pos = lessonsOfMod.findIndex((x) => x.id === l.id);
    const prev = lessonsOfMod[pos - 1];
    const next = lessonsOfMod[pos + 1] || lessonList().find((x) => x.index === l.index + 1);
    const done = Boolean(store.done[l.id]);
    const points = (l.points || []).map((p) => `<li>${esc(p)}</li>`).join("");
    main.innerHTML = `<div class="btl-page"><div class="btl-wrap btl-lesson-body">
      <div>
        <div class="btl-crumb"><a href="#/learn">Bài học</a><span>/</span><span>${esc(l.module.title)}</span><span>/</span><span>${esc(l.title)}</span></div>
        <div class="btl-lesson-head">
          <div class="btl-kicker">CHƯƠNG ${pad(mi + 1)} · BÀI ${pad(pos + 1)}</div>
          <h1>${esc(l.title)}</h1>
          <p class="btl-lead">${esc(l.summary || "")}</p>
          <div class="btl-row" style="margin-top:14px"><span class="btl-tag">${l.minutes || 15} phút</span><span class="btl-tag">${esc(l.level || "Cơ bản")}</span>${done ? '<span class="btl-chip ok">Đã hoàn thành</span>' : ""}</div>
        </div>
        ${teach ? teachArticle(l) : `<div class="btl-steps">${steps.map((st, i) => `<button class="btl-step-btn ${i === s ? "is-on" : ""}" data-step="${i}" type="button">Bước ${i + 1}: ${esc(st.title)}</button>`).join("")}</div>
        <article class="btl-step-panel">
          <div class="btl-kicker">BƯỚC ${s + 1}/${steps.length}</div>
          <h2>${esc(step.title)}</h2>
          <p>${para(step.body)}</p>
          ${step.tip ? `<div class="btl-note" style="margin-top:16px"><b>Mẹo học:</b> ${esc(step.tip)}</div>` : ""}
          ${points && s === 0 ? `<ul class="btl-keypoints">${points}</ul>` : ""}
          ${l.formula && s === steps.length - 1 ? `<div class="btl-formula">${esc(l.formula)}</div>` : ""}
          <div class="btl-step-nav">
            <button class="btl-btn small" type="button" data-step="${s - 1}" ${s === 0 ? "disabled" : ""}>${icon("back")} Bước trước</button>
            <button class="btl-btn small primary" type="button" data-step="${s + 1}" ${s === steps.length - 1 ? "disabled" : ""}>Bước tiếp ${icon("arrow")}</button>
          </div>
        </article>`}
        ${lifeFor(mi) ? `<section class="btl-life-inline">${lifeCard(mi)}</section>` : ""}
        <div class="btl-row" style="margin-top:22px">
          ${prev ? `<a class="btl-btn" href="#/learn/${esc(prev.id)}">${icon("back")} ${esc(prev.title)}</a>` : ""}
          <span style="flex:1"></span>
          ${next ? `<a class="btl-btn" href="#/learn/${esc(next.id)}">${esc(next.title)} ${icon("arrow")}</a>` : ""}
        </div>
      </div>
      <aside class="btl-aside">
        ${teach ? `<div class="btl-card">
          <h3 class="btl-h3" style="font-size:15px">Mục trong bài</h3>
          <div class="btl-side-list btl-teach-nav">${teach.sections.map((sec, si) => `<button type="button" data-teach-jump="${si}"><span class="dot"></span>${esc(sec.title || "Mục " + (si + 1))}</button>`).join("")}</div>
          <p class="btl-small btl-muted" id="btlCheckCount" style="margin:10px 0 0"></p>
          <button class="btl-btn ${done ? "" : "primary"}" id="btlFinish" type="button" style="width:100%;margin-top:14px">${done ? "Bỏ đánh dấu hoàn thành" : "Đánh dấu đã học"} ${done ? "" : icon("check")}</button>
        </div>` : `<div class="btl-card">
          <h3 class="btl-h3" style="font-size:15px">Tiến độ bài học</h3>
          <div class="btl-bar" style="margin:12px 0 8px"><span style="width:${Math.round((s + 1) / steps.length * 100)}%"></span></div>
          <p class="btl-small btl-muted">Đang ở bước ${s + 1}/${steps.length}</p>
          <button class="btl-btn ${done ? "" : "primary"}" id="btlFinish" type="button" style="width:100%;margin-top:14px">${done ? "Bỏ đánh dấu hoàn thành" : "Đánh dấu đã học"} ${done ? "" : icon("check")}</button>
        </div>`}
        <div class="btl-card">
          <h3 class="btl-h3" style="font-size:15px">Trong chương này</h3>
          <div class="btl-side-list">${lessonsOfMod.map((x) => `<a href="#/learn/${esc(x.id)}" class="${x.id === l.id ? "is-on" : ""} ${store.done[x.id] ? "done" : ""}"><span class="dot"></span>${esc(x.title)}</a>`).join("")}</div>
          <div class="btl-side-foot">${esc(l.module.summary || "")}</div>
        </div>
        <div class="btl-card btl-card-tint">
          <h3 class="btl-h3" style="font-size:15px">Thực hành ngay</h3>
          <p class="btl-small btl-muted" style="margin:6px 0 12px">${esc(D.lab.title)} giúp kiểm chứng kiến thức vừa học.</p>
          <a class="btl-btn small primary" href="#/lab">Mở phòng lab ${icon("arrow")}</a>
        </div>
      </aside>
    </div></div>`;
    if (teach) bindTeach(main, l);
    else $$("[data-step]", main).forEach((b) => b.addEventListener("click", () => {
      const n = Number(b.dataset.step);
      if (n < 0 || n >= steps.length) return;
      ui.lessonStep = n;
      renderLesson(main, id);
    }));
    $("#btlFinish").addEventListener("click", () => {
      if (store.done[l.id]) delete store.done[l.id];
      else { store.done[l.id] = true; ui.lessonStep = steps.length - 1; }
      save(); renderLesson(main, id); mountTopProgress(); toast(store.done[l.id] ? "Đã ghi nhận hoàn thành bài học" : "Đã bỏ đánh dấu");
    });
  }

  /* ---------------- progress ---------------- */
  function renderProgress(main) {
    document.title = `Tiến độ — ${D.name}`;
    const total = lessonList().length || 1;
    const done = doneCount();
    const pct = progressPct();
    const C = 2 * Math.PI * 78;
    const cards = Object.keys(store.cards).length;
    const best = store.quiz.best || 0;
    const mods = (D.modules || []).map((m, i) => {
      const ls = moduleLessons(i);
      const d = ls.filter((l) => store.done[l.id]).length;
      const p = ls.length ? Math.round(d / ls.length * 100) : 0;
      return `<div class="btl-bar-row"><span>${esc(m.title)}</span><span class="btl-bar"><span style="width:${p}%"></span></span><span>${p}%</span></div>`;
    }).join("");
    const ach = [
      { t: "Khởi động", d: "Hoàn thành bài đầu tiên", on: done > 0, ic: "01" },
      { t: "Nhà thực nghiệm", d: "Mở phòng lab", on: ui.labVisited, ic: "02" },
      { t: "Bộ thẻ ghi nhớ", d: "Thuộc 6 thẻ trở lên", on: cards >= 6, ic: "03" },
      { t: "Bứt phá", d: "Đạt 70% bài kiểm tra", on: best >= 70, ic: "04" },
      { t: "Nửa chặng đường", d: "Hoàn thành 50% bài học", on: pct >= 50, ic: "05" },
      { t: "Chinh phục", d: "Hoàn thành toàn bộ bài học", on: done >= total, ic: "06" }
    ].map((a) => `<div class="btl-ach-item ${a.on ? "on" : ""}"><div class="btl-ach-ico">${a.ic}</div><b>${a.t}</b><span>${a.d}</span></div>`).join("");
    const week = (D.weekly || [3, 5, 2, 6, 4, 7, 5]).map((v, i) => `<div><i style="height:${v * 12 + 12}px"></i><span>T${i + 2}</span></div>`).join("");
    main.innerHTML = `<div class="btl-page"><div class="btl-wrap">
      <div class="btl-kicker">BẢNG TIẾN ĐỘ</div>
      <h1 class="btl-h2" style="margin:6px 0 22px">Bạn đang đi đến đâu?</h1>
      <div class="btl-card btl-progress-hero">
        <div class="btl-ring"><svg viewBox="0 0 190 190"><circle class="bg" cx="95" cy="95" r="78"/><circle class="fg" cx="95" cy="95" r="78" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - pct / 100)).toFixed(1)}"/></svg><div class="btl-ring-label"><b>${pct}%</b><span>HOÀN THÀNH</span></div></div>
        <div class="btl-stack">
          <div class="btl-grid cols-3">
            <div class="btl-stat"><b>${done}/${total}</b><span>Bài đã học</span></div>
            <div class="btl-stat"><b>${cards}</b><span>Thẻ đã thuộc</span></div>
            <div class="btl-stat"><b>${best}</b><span>Điểm quiz cao nhất</span></div>
          </div>
          ${mods}
        </div>
      </div>
      <div class="btl-grid cols-2" style="margin-top:20px">
        <section class="btl-card"><h2 class="btl-h3">Thành tích</h2><div class="btl-ach" style="margin-top:14px">${ach}</div></section>
        <section class="btl-card"><h2 class="btl-h3">Nhịp học 7 ngày</h2><p class="btl-small btl-muted" style="margin-top:4px">Số hoạt động ghi nhận mỗi ngày (dữ liệu mô phỏng).</p><div class="btl-week">${week}</div></section>
      </div>
      <div class="btl-row" style="margin-top:20px"><a class="btl-btn primary" href="#/learn">Học tiếp ${icon("arrow")}</a><button class="btl-btn" id="btlExport" type="button">${icon("download")} Xuất dữ liệu học tập</button></div>
    </div></div>`;
    $("#btlExport").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify({ site: D.id, progress: store }, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = D.id + "-progress.json"; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      toast("Đã xuất dữ liệu học tập");
    });
  }

  /* ---------------- practice ---------------- */
  function renderPractice(main) {
    document.title = `Luyện tập — ${D.name}`;
    main.innerHTML = `<div class="btl-page"><div class="btl-wrap">
      <div class="btl-section-head"><div><div class="btl-kicker">LUYỆN TẬP</div><h1 class="btl-h2">Ghi nhớ bằng phản xạ</h1><p>Thẻ ghi nhớ hai mặt và trắc nghiệm có giải thích ngay. Tiến độ được lưu trên máy bạn.</p></div><span class="btl-chip" id="btlCardCount">${Object.keys(store.cards).length}/${(D.flashcards || []).length} thẻ</span></div>
      <div class="btl-tabs" role="tablist"><button type="button" data-tab="cards" class="${ui.practiceTab === "cards" ? "is-on" : ""}">Thẻ ghi nhớ</button><button type="button" data-tab="quiz" class="${ui.practiceTab === "quiz" ? "is-on" : ""}">Trắc nghiệm</button></div>
      <div id="btlPracticeBody" style="margin-top:20px"></div>
    </div></div>`;
    $$("[data-tab]", main).forEach((b) => b.addEventListener("click", () => { ui.practiceTab = b.dataset.tab; renderPractice(main); }));
    if (ui.practiceTab === "cards") renderCards(); else renderQuiz();
  }
  function renderCards() {
    const cards = D.flashcards || [];
    const box = $("#btlPracticeBody");
    if (!cards.length) { box.innerHTML = '<div class="btl-empty">Chưa có thẻ ghi nhớ.</div>'; return; }
    ui.card = clamp(ui.card, 0, cards.length - 1);
    const c = cards[ui.card];
    const known = Boolean(store.cards[ui.card]);
    box.innerHTML = `<div class="btl-grid cols-2">
      <div>
        <div class="btl-flash ${ui.flip ? "is-flip" : ""}" id="btlFlash" role="button" tabindex="0" aria-label="Lật thẻ">
          <div class="btl-flash-inner">
            <div class="btl-face"><div class="btl-kicker">MẶT TRƯỚC</div><h3>${esc(c.front)}</h3><p>${esc(c.hint || "Nhấn để xem đáp án")}</p><span class="btl-flash-count">${ui.card + 1} / ${cards.length}</span></div>
            <div class="btl-face back"><div class="btl-kicker">MẶT SAU</div><h3 style="font-size:20px">${esc(c.back)}</h3><p>${esc(c.example || "")}</p><span class="btl-flash-count">${known ? "Đã thuộc" : "Chưa đánh dấu"}</span></div>
          </div>
        </div>
        <div class="btl-row" style="margin-top:14px">
          <button class="btl-btn small" id="btlPrevCard" type="button">${icon("back")} Trước</button>
          <button class="btl-btn small primary" id="btlNextCard" type="button">Sau ${icon("arrow")}</button>
          <span style="flex:1"></span>
          <button class="btl-btn small ${known ? "" : "primary"}" id="btlKnow" type="button">${known ? "Bỏ thuộc" : "Đã thuộc"} ${icon("check")}</button>
        </div>
      </div>
      <div class="btl-card"><h3 class="btl-h3">Bộ thẻ của bạn</h3><p class="btl-small btl-muted" style="margin:6px 0 14px">Nhấn thẻ để lật, đánh dấu khi đã nhớ. Bộ thẻ lấy từ đúng nội dung môn ${esc(D.subject)}.</p>
        <div class="btl-bar" style="margin-bottom:10px"><span style="width:${cards.length ? Object.keys(store.cards).length / cards.length * 100 : 0}%"></span></div>
        <div class="btl-side-list">${cards.map((x, i) => `<a href="#" data-card="${i}" class="${i === ui.card ? "is-on" : ""} ${store.cards[i] ? "done" : ""}"><span class="dot"></span>${esc(x.front)}</a>`).join("")}</div>
      </div>
    </div>`;
    $("#btlFlash").addEventListener("click", () => { ui.flip = !ui.flip; $("#btlFlash").classList.toggle("is-flip", ui.flip); });
    $("#btlFlash").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ui.flip = !ui.flip; $("#btlFlash").classList.toggle("is-flip", ui.flip); } });
    $("#btlPrevCard").addEventListener("click", () => { ui.card = (ui.card - 1 + cards.length) % cards.length; ui.flip = false; renderCards(); });
    $("#btlNextCard").addEventListener("click", () => { ui.card = (ui.card + 1) % cards.length; ui.flip = false; renderCards(); });
    $("#btlKnow").addEventListener("click", () => { if (store.cards[ui.card]) delete store.cards[ui.card]; else store.cards[ui.card] = true; save(); renderCards(); mountTopProgress(); const chip = $("#btlCardCount"); if (chip) chip.textContent = Object.keys(store.cards).length + "/" + cards.length + " thẻ"; });
    $$("[data-card]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); ui.card = Number(a.dataset.card); ui.flip = false; renderCards(); }));
  }
  function renderQuiz() {
    const qs = D.quiz || [];
    const box = $("#btlPracticeBody");
    const answered = Object.keys(ui.quiz).length;
    if (answered === qs.length && qs.length) {
      const right = qs.filter((q, i) => ui.quiz[i] === q.answer).length;
      const score = Math.round(right / qs.length * 100);
      if (score > (store.quiz.best || 0)) { store.quiz.best = score; save(); }
      store.quiz.attempts = (store.quiz.attempts || 0) + 1; save();
      box.innerHTML = `<div class="btl-card btl-quiz-result"><div class="btl-kicker">KẾT QUẢ</div><b>${score}%</b><h3 class="btl-h3">${right}/${qs.length} câu đúng</h3><p class="btl-muted">${score >= 70 ? "Bạn đã nắm khá tốt. Ôn lại các câu sai để chắc hơn." : "Đừng lo, xem giải thích từng câu rồi thử lại ngay."}</p><div class="btl-row"><button class="btl-btn primary" id="btlQuizAgain" type="button">Làm lại</button><a class="btl-btn" href="#/learn">Ôn bài</a></div><p class="btl-small btl-muted">Điểm cao nhất: ${store.quiz.best || 0}%</p></div>`;
      $("#btlQuizAgain").addEventListener("click", () => { ui.quiz = {}; renderQuiz(); });
      return;
    }
    box.innerHTML = `<div class="btl-quiz">${qs.map((q, qi) => `<div class="btl-q" data-q="${qi}"><h4>Câu ${qi + 1}. ${esc(q.q)}</h4><div class="btl-opts">${q.options.map((o, oi) => `<button class="btl-opt" type="button" data-q="${qi}" data-o="${oi}">${esc(o)}</button>`).join("")}</div><div class="btl-explain" hidden></div></div>`).join("")}</div><div class="btl-row" style="margin-top:16px"><span class="btl-small btl-muted">Đã trả lời ${answered}/${qs.length} câu · điểm cao nhất ${store.quiz.best || 0}%</span></div>`;
    $$(".btl-opt", box).forEach((b) => b.addEventListener("click", () => {
      const qi = Number(b.dataset.q);
      if (ui.quiz[qi] != null) return;
      const oi = Number(b.dataset.o);
      const q = qs[qi];
      ui.quiz[qi] = oi;
      const qbox = b.closest(".btl-q");
      $$(".btl-opt", qbox).forEach((x, xi) => { if (xi === q.answer) x.classList.add("is-right"); else if (xi === oi) x.classList.add("is-wrong"); });
      const ex = $(".btl-explain", qbox);
      ex.hidden = false;
      ex.textContent = (oi === q.answer ? "Chính xác. " : "Chưa đúng. ") + (q.explain || "");
      if (Object.keys(ui.quiz).length === qs.length) setTimeout(() => { if (route.name === "practice" && $("#btlPracticeBody")) renderQuiz(); }, 900);
    }));
  }

  /* ---------------- teacher ---------------- */
  function renderTeach(main) {
    document.title = `Giảng dạy — ${D.name}`;
    const tab = store.tab || "class";
    const tabs = [["class", "Lớp học"], ["grading", "Chấm bài"], ["content", "Học liệu"], ["notice", "Thông báo"]];
    main.innerHTML = `<div class="btl-page"><div class="btl-wrap">
      <div class="btl-between" style="margin-bottom:18px"><div><div class="btl-kicker">KHÔNG GIAN GIẢNG VIÊN</div><h1 class="btl-h2" style="margin-top:6px">Lớp ${esc(D.className || "demo")} · ${esc(D.subject)}</h1><p class="btl-muted">Theo dõi tiến độ, chấm bài và bổ sung học liệu. Dữ liệu thao tác lưu trên trình duyệt.</p></div><span class="btl-chip">${(D.teacher.students || []).length} học viên</span></div>
      <div class="btl-tabs" role="tablist">${tabs.map(([id, label]) => `<button type="button" data-ttab="${id}" class="${tab === id ? "is-on" : ""}">${label}</button>`).join("")}</div>
      <div id="btlTeachBody" style="margin-top:20px"></div>
    </div></div>`;
    $$("[data-ttab]", main).forEach((b) => b.addEventListener("click", () => { store.tab = b.dataset.ttab; save(); renderTeach(main); }));
    if (tab === "class") teachClass($("#btlTeachBody"));
    else if (tab === "grading") teachGrading($("#btlTeachBody"));
    else if (tab === "content") teachContent($("#btlTeachBody"));
    else teachNotice($("#btlTeachBody"));
  }
  function teachClass(box) {
    const students = D.teacher.students || [];
    const avg = students.length ? Math.round(students.reduce((s, x) => s + Number(x.progress || 0), 0) / students.length) : 0;
    box.innerHTML = `<div class="btl-grid cols-3" style="margin-bottom:18px">
      <div class="btl-stat"><b>${students.length}</b><span>Học viên</span></div>
      <div class="btl-stat"><b>${avg}%</b><span>Tiến độ trung bình</span></div>
      <div class="btl-stat"><b>${(D.teacher.submissions || []).filter((x) => x.status === "Chờ chấm").length}</b><span>Bài chờ chấm</span></div>
    </div>
    <div class="btl-table-wrap"><table class="btl-table"><thead><tr><th>Học viên</th><th>Tiến độ</th><th>Điểm TB</th><th>Trạng thái</th><th>Ghi chú</th></tr></thead><tbody>
      ${students.map((s, i) => `<tr><td><span class="btl-avatar">${esc(String(s.name).split(" ").map((w) => w[0]).slice(-2).join(""))}</span>${esc(s.name)}</td><td style="min-width:160px"><div class="btl-bar"><span style="width:${clamp(Number(s.progress) || 0, 0, 100)}%"></span></div><span class="num">${Number(s.progress) || 0}%</span></td><td class="num">${esc(s.score || "—")}</td><td><span class="btl-chip ${s.status === "Tốt" ? "ok" : s.status === "Cần hỗ trợ" ? "warn" : "neutral"}">${esc(s.status || "Đang học")}</span></td><td class="btl-small btl-muted">${esc(s.note || "")}</td></tr>`).join("")}
    </tbody></table></div>
    <p class="btl-lab-note">Bảng mô phỏng dữ liệu lớp ${esc(D.className || "demo")}.</p>`;
  }
  function teachGrading(box) {
    const subs = D.teacher.submissions || [];
    box.innerHTML = `<div class="btl-table-wrap"><table class="btl-table"><thead><tr><th>Học viên</th><th>Bài nộp</th><th>Thời gian</th><th>Trạng thái</th><th>Điểm</th><th></th></tr></thead><tbody>
      ${subs.map((s, i) => { const g = store.grades[i]; const status = g != null ? "Đã chấm" : (s.status || "Chờ chấm"); return `<tr><td>${esc(s.student)}</td><td>${esc(s.lesson)}</td><td class="num">${esc(s.time || "Hôm nay")}</td><td><span class="btl-chip ${status === "Đã chấm" ? "ok" : "warn"}">${status}</span></td><td><div class="btl-grade"><input type="number" min="0" max="10" step="0.5" value="${g == null ? "" : g}" data-grade="${i}" aria-label="Điểm bài ${i + 1}">/10</div></td><td><button class="btl-btn small" type="button" data-save-grade="${i}">Lưu</button></td></tr>`; }).join("")}
    </tbody></table></div>`;
    $$("[data-save-grade]", box).forEach((b) => b.addEventListener("click", () => {
      const i = b.dataset.saveGrade;
      const v = $('[data-grade="' + i + '"]', box).value;
      if (v === "" || Number(v) < 0 || Number(v) > 10) { toast("Điểm phải trong khoảng 0 đến 10"); return; }
      store.grades[i] = Number(v); save(); teachGrading(box); toast("Đã lưu điểm và phản hồi");
    }));
  }
  function teachContent(box) {
    const mods = D.modules || [];
    const extras = store.teachExtra || [];
    box.innerHTML = `<div class="btl-grid cols-2">
      <section class="btl-card"><h3 class="btl-h3">Học liệu hiện có</h3><div class="btl-side-list" style="margin-top:12px">${lessonList().filter((l) => !l.extra).map((l) => `<a href="#/learn/${esc(l.id)}"><span class="dot"></span>${esc(l.title)}</a>`).join("")}</div><p class="btl-lab-note">Giảng viên có thể thêm bài bổ sung; bài sẽ xuất hiện ngay trong lộ trình học.</p></section>
      <section class="btl-card"><h3 class="btl-h3">Thêm bài bổ sung</h3>
        <form class="btl-form" id="btlAddLesson" style="margin-top:12px">
          <label>Chương<select class="btl-select" name="module">${mods.map((m, i) => `<option value="${i}">${esc(m.title)}</option>`).join("")}</select></label>
          <label>Tiêu đề bài<input class="btl-input" name="title" required maxlength="90" placeholder="Ví dụ: Ôn tập cuối chương"></label>
          <label>Tóm tắt<textarea class="btl-textarea" name="summary" required maxlength="220" placeholder="Mục tiêu và nội dung chính của bài bổ sung"></textarea></label>
          <button class="btl-btn primary" type="submit">Thêm vào lộ trình</button>
        </form>
        <div style="margin-top:18px">${extras.length ? `<h4 class="btl-h3" style="font-size:14px">Bài đã thêm</h4><div class="btl-stack" style="margin-top:8px">${extras.map((e, i) => `<div class="btl-between" style="border:1px solid var(--line);border-radius:9px;padding:9px 12px"><span><b>${esc(e.title)}</b><br><span class="btl-small btl-muted">${esc(e.summary)}</span></span><button class="btl-btn small danger" data-del-extra="${i}" type="button">Xóa</button></div>`).join("")}</div>` : '<p class="btl-small btl-muted">Chưa có bài bổ sung.</p>'}</div>
      </section>
    </div>`;
    $("#btlAddLesson").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const title = String(f.get("title") || "").trim();
      const summary = String(f.get("summary") || "").trim();
      if (title.length < 4 || summary.length < 8) { toast("Cần tiêu đề và tóm tắt rõ hơn"); return; }
      store.teachExtra.push({ title, summary, module: Number(f.get("module")) || 0 }); save(); toast("Đã thêm bài bổ sung"); teachContent(box);
    });
    $$("[data-del-extra]", box).forEach((b) => b.addEventListener("click", () => { store.teachExtra.splice(Number(b.dataset.delExtra), 1); save(); toast("Đã xóa bài bổ sung"); teachContent(box); }));
  }
  function teachNotice(box) {
    const notes = store.notices || (store.notices = (D.teacher.notices || []).map((n) => ({ text: n })));
    box.innerHTML = `<div class="btl-card"><h3 class="btl-h3">Thông báo lớp</h3><p class="btl-small btl-muted" style="margin:4px 0 14px">Thông báo mẫu kèm thông báo do bạn tạo. Dữ liệu chỉ lưu trên máy.</p>
      <form class="btl-inline-form" id="btlNoticeForm"><label style="flex:1">Nội dung thông báo<input class="btl-input" name="text" required maxlength="160" placeholder="Nhắc sinh viên nộp bài trước 20h thứ Sáu"></label><button class="btl-btn primary" type="submit">Đăng</button></form>
      <div class="btl-stack" style="margin-top:16px">${notes.map((n, i) => `<div class="btl-between" style="border:1px solid var(--line);border-radius:10px;padding:11px 14px"><span>${esc(n.text)}</span><button class="btl-btn small danger" data-del-note="${i}" type="button">Xóa</button></div>`).join("") || '<div class="btl-empty">Chưa có thông báo.</div>'}</div>
    </div>`;
    $("#btlNoticeForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = String(new FormData(e.target).get("text") || "").trim();
      if (val.length < 5) { toast("Nội dung quá ngắn"); return; }
      notes.unshift({ text: val }); save(); teachNotice(box); toast("Đã đăng thông báo");
    });
    $$("[data-del-note]", box).forEach((b) => b.addEventListener("click", () => { notes.splice(Number(b.dataset.delNote), 1); save(); teachNotice(box); }));
  }

  /* ---------------- admin ---------------- */
  function renderAdmin(main) {
    document.title = `Quản trị — ${D.name}`;
    const students = D.teacher.students || [];
    const pct = progressPct();
    main.innerHTML = `<div class="btl-page"><div class="btl-wrap">
      <div class="btl-between" style="margin-bottom:18px"><div><div class="btl-kicker">QUẢN TRỊ HỆ THỐNG</div><h1 class="btl-h2" style="margin-top:6px">Bảng điều khiển ${esc(D.name)}</h1><p class="btl-muted">Quản lý người dùng, nội dung và cấu hình trải nghiệm của website.</p></div><span class="btl-chip">${esc(D.code)}</span></div>
      <div class="btl-grid cols-4" style="margin-bottom:18px">
        <div class="btl-stat"><b>${lessonList().length}</b><span>Bài học</span></div>
        <div class="btl-stat"><b>${(D.flashcards || []).length}</b><span>Thẻ ghi nhớ</span></div>
        <div class="btl-stat"><b>${(D.quiz || []).length}</b><span>Câu hỏi</span></div>
        <div class="btl-stat"><b>${pct}%</b><span>Tiến độ của bạn</span></div>
      </div>
      <div class="btl-grid cols-2">
        <section class="btl-card"><div class="btl-between"><h3 class="btl-h3">Người dùng</h3><input class="btl-input" id="btlUserFilter" placeholder="Lọc theo tên…" style="max-width:190px"></div>
          <div id="btlUserTable" style="margin-top:12px"></div>
        </section>
        <section class="btl-card"><h3 class="btl-h3">Cấu hình &amp; dữ liệu</h3>
          <div class="btl-stack" style="margin-top:12px">
            <div class="btl-between"><span><b>Giao diện tối</b><br><span class="btl-small btl-muted">Áp dụng cho website này</span></span><button class="btl-btn small" id="btlAdminTheme" type="button">${document.body.dataset.theme === "dark" ? "Tắt" : "Bật"}</button></div>
            <div class="btl-between"><span><b>Xuất dữ liệu</b><br><span class="btl-small btl-muted">Tải tiến độ dưới dạng JSON</span></span><button class="btl-btn small" id="btlAdminExport" type="button">Xuất</button></div>
            <div class="btl-between"><span><b>Đặt lại tiến độ</b><br><span class="btl-small btl-muted">Xóa toàn bộ dữ liệu học trên máy</span></span><button class="btl-btn small danger" id="btlAdminReset" type="button">Đặt lại</button></div>
          </div>
          <h4 class="btl-h3" style="font-size:14px;margin-top:20px">Báo cáo nội dung</h4>
          <div class="btl-stack" style="margin-top:10px">${(D.modules || []).map((m, i) => { const ls = moduleLessons(i); const d = ls.filter((l) => store.done[l.id]).length; return `<div class="btl-bar-row"><span>${esc(m.title)}</span><span class="btl-bar"><span style="width:${ls.length ? d / ls.length * 100 : 0}%"></span></span><span>${d}/${ls.length}</span></div>`; }).join("")}</div>
        </section>
      </div>
    </div></div>`;
    function paintUsers(q) {
      const rows = students.filter((s) => !q || norm(s.name).includes(norm(q)));
      $("#btlUserTable").innerHTML = `<div class="btl-table-wrap"><table class="btl-table" style="min-width:0"><thead><tr><th>Tên</th><th>Vai trò</th><th>Trạng thái</th><th></th></tr></thead><tbody>${rows.map((s, i) => { const key = "u" + students.indexOf(s); const active = store.active[key] !== false; return `<tr><td>${esc(s.name)}</td><td class="btl-small">${esc(s.role || "Học viên")}</td><td><span class="btl-chip ${active ? "ok" : "neutral"}">${active ? "Hoạt động" : "Tạm khóa"}</span></td><td><button class="btl-btn small" type="button" data-user="${key}">${active ? "Khóa" : "Mở"}</button></td></tr>`; }).join("") || '<tr><td colspan="4" class="btl-empty">Không tìm thấy.</td></tr>'}</tbody></table></div>`;
      $$("[data-user]", $("#btlUserTable")).forEach((b) => b.addEventListener("click", () => { store.active[b.dataset.user] = store.active[b.dataset.user] === false; save(); paintUsers($("#btlUserFilter").value); toast("Đã cập nhật trạng thái tài khoản"); }));
    }
    paintUsers("");
    $("#btlUserFilter").addEventListener("input", (e) => paintUsers(e.target.value));
    $("#btlAdminTheme").addEventListener("click", () => { store.theme = store.theme === "dark" ? "" : "dark"; save(); applyTheme(); $("#btlThemeBtn").innerHTML = store.theme === "dark" ? icon("sun") : icon("moon"); renderAdmin(main); });
    $("#btlAdminExport").addEventListener("click", () => { $("#btlExport") ? $("#btlExport").click() : (() => { const blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = D.id + "-data.json"; a.click(); })(); toast("Đã xuất dữ liệu"); });
    $("#btlAdminReset").addEventListener("click", () => {
      if (!window.confirm("Đặt lại toàn bộ tiến độ học trên máy này?")) return;
      store = { done: {}, cards: {}, quiz: { best: 0, attempts: 0 }, teachExtra: [], grades: {}, active: {}, theme: "", tab: "" };
      save(); toast("Đã đặt lại dữ liệu"); renderAdmin(main); mountTopProgress();
    });
  }

  /* ---------------- lab router ---------------- */
  function renderLab(main) {
    ui.labVisited = true;
    document.title = `Phòng lab — ${D.name}`;
    const lab = D.lab || { kind: "diagram", title: "Phòng lab", lead: "", viewBox: "0 0 600 360", shapes: [] };
    main.innerHTML = `<div class="btl-page"><div class="btl-wrap">
      <div class="btl-lab-head"><div><div class="btl-kicker">PHÒNG LAB TƯƠNG TÁC</div><h1 class="btl-h2" style="margin:6px 0 8px">${esc(lab.title)}</h1><p class="btl-lead">${esc(lab.lead || "")}</p></div><span class="btl-chip">${esc(lab.kind.toUpperCase())}</span></div>
      <div class="btl-lab-grid">
        <section class="btl-lab-stage">
          <div class="btl-lab-toolbar"><strong>${esc(lab.stageLabel || "Bảng điều khiển")}</strong><span style="flex:1"></span><span id="btlLabStatus" class="btl-small btl-muted"></span><a class="btl-btn small ghost" href="#/space">${icon("cube")} Không gian 3D</a></div>
          <div class="btl-lab-canvas" id="btlLabCanvas"></div>
        </section>
        <aside class="btl-card btl-lab-controls" id="btlLabControls"></aside>
      </div>
      <p class="btl-lab-note">${esc(lab.note || "")}</p>
      ${(D.life || []).length ? `<section class="btl-lab-life"><div class="btl-between"><div><div class="btl-kicker">LIÊN TƯỞNG ĐỜI SỐNG</div><h3 class="btl-h3">Cùng một ý, nhìn từ ba tình huống quen</h3></div><a class="btl-btn small" href="#/space">Xem bản đồ 3D ${icon("cube")}</a></div>
        <div class="btl-life-mini-grid">${D.life.map((x, i) => `<a class="btl-life-mini" href="#/space/${i}"><span>CHƯƠNG ${pad(i + 1)}</span><b>${esc(x.title)}</b><small>${esc((x.scene || "").slice(0, 110))}${(x.scene || "").length > 110 ? "…" : ""}</small></a>`).join("")}</div>
      </section>` : ""}
    </div></div>`;
    const kinds = { plot: labPlot, transform: labTransform, sim: labSim, diagram: labDiagram, timeline: labTimeline, stepper: labStepper, match: labMatch, equation: labEquation, ledger: labLedger, code: labCode, sql: labSql, crypto: labCrypto, chart: labChart, piano: labPiano, paint: labPaint, calendar: labCalendar, tree: labTree, dialogue: labDialogue, builder: labBuilder };
    (kinds[lab.kind] || labDiagram)(lab);
  }
  function labStatus(text) { const n = $("#btlLabStatus"); if (n) n.textContent = text; }

  /* ---------------- 3D learning space ---------------- */
  function hexRgb(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
    if (!m) return [37, 99, 235];
    const n = parseInt(m[1], 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255];
  }
  function rgbHex(rgb) {
    return "#" + rgb.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("");
  }
  function mixColor(a, b, t) {
    const x = hexRgb(a), y = hexRgb(b);
    return rgbHex(x.map((v, i) => v + (y[i] - v) * t));
  }
  function shadeColor(hex, pct) {
    return pct >= 0 ? mixColor(hex, "#ffffff", pct) : mixColor(hex, "#07101c", -pct);
  }
  function spaceModules() {
    const colors = [
      D.accent || "#2563eb",
      D.accent2 || "#7c3aed",
      mixColor(D.accent2 || "#7c3aed", "#f59e0b", 0.55)
    ];
    return (D.modules || []).map((m, i) => {
      const a = -Math.PI / 2 + i * Math.PI * 2 / 3;
      return { m, i, x: Math.cos(a) * 172, y: Math.sin(a) * 172, color: colors[i] };
    });
  }
  function projector() {
    const cy = Math.cos(ui.spaceYaw), sy = Math.sin(ui.spaceYaw);
    const cp = Math.cos(ui.spacePitch), sp = Math.sin(ui.spacePitch);
    const scale = 1.28 * ui.spaceZoom;
    return (x, y, z) => {
      const rx = x * cy - y * sy;
      const ry = x * sy + y * cy;
      return { x: 450 + rx * scale, y: 330 + (ry * sp - z * cp) * scale, d: ry * cp + z * sp };
    };
  }
  function spaceTitle(m, i) {
    const t = String(m.title || "").trim();
    if (t.length <= 30) return t;
    const cut = t.slice(0, 28);
    const sp = cut.lastIndexOf(" ");
    return (sp > 12 ? cut.slice(0, sp) : cut).replace(/[,;:.–-]+$/, "") + "…";
  }
  function paintSpacePanel() {
    const panel = $("#btlSpacePanel");
    if (!panel) return;
    const mods = D.modules || [];
    const mi = clamp(ui.spaceSel, 0, Math.max(0, mods.length - 1));
    const m = mods[mi] || {};
    const life = lifeFor(mi);
    const lessons = moduleLessons(mi);
    panel.innerHTML = `<div class="btl-space-picks">${mods.map((x, i) => `<button type="button" data-space-pick="${i}" class="${i === mi ? "is-on" : ""}" aria-label="Chọn chương ${i + 1}">${pad(i + 1)}</button>`).join("")}</div>
      <div class="btl-card btl-space-panel-card">
        <div class="btl-kicker">CHƯƠNG ${pad(mi + 1)} · ĐANG CHỌN</div>
        <h2 class="btl-h3" style="margin:6px 0 8px">${esc(m.title || "")}</h2>
        <p class="btl-small btl-muted">${esc(m.summary || "")}</p>
        ${life ? `<div class="btl-space-life"><div class="btl-kicker">LIÊN TƯỞNG ĐỜI SỐNG</div><h3>${esc(life.title)}</h3><p>${esc(life.scene)}</p>${life.connect ? `<div class="btl-life-connect"><b>Chỗ nối:</b> ${esc(life.connect)}</div>` : ""}</div>` : ""}
        <div class="btl-space-lessons">${lessons.map((l, li) => `<a href="#/learn/${esc(l.id)}"><span>${mi + 1}.${li + 1}</span><b>${esc(l.title)}</b>${store.done[l.id] ? icon("check") : icon("arrow")}</a>`).join("")}</div>
        <div class="btl-row" style="margin-top:12px"><a class="btl-btn small primary" href="#/lab">Mở phòng lab ${icon("arrow")}</a><a class="btl-btn small" href="#/learn">Tất cả bài học</a></div>
      </div>`;
  }
  function spaceFlat(mods) {
    return `<div class="btl-space-flat">
      <div class="btl-space-flat-core"><span class="btl-space-flat-mono">${esc(D.monogram || "LAB")}</span><b>Phòng lab</b><small>Trung tâm của bản đồ</small><a class="btl-btn small primary" href="#/lab">Mở lab ${icon("arrow")}</a></div>
      <div class="btl-space-flat-grid">${mods.map(({ m, i, color }) => {
        const life = lifeFor(i);
        const lessons = moduleLessons(i);
        return `<article class="btl-space-flat-card ${i === ui.spaceSel ? "is-on" : ""}" style="--m:${esc(color)}">
          <button type="button" class="btl-space-flat-head" data-flat-mod="${i}"><span>CHƯƠNG ${pad(i + 1)}</span><b>${esc(m.title)}</b></button>
          <p>${esc(m.summary || "")}</p>
          ${life ? `<em>${esc(life.title)}</em>` : ""}
          <div class="btl-space-flat-lessons">${lessons.map((l, li) => `<a href="#/learn/${esc(l.id)}"><span>${i + 1}.${li + 1}</span>${esc(l.title)}</a>`).join("")}</div>
        </article>`;
      }).join("")}</div>
    </div>`;
  }
  function drawSpace() {
    const stage = $("#btlSpaceStage");
    if (!stage) return;
    const mods = spaceModules();
    stage.classList.toggle("is-flat", ui.spaceMode === "2d");
    const zoomLabel = $("#btlSpaceZoom");
    if (zoomLabel) zoomLabel.textContent = Math.round(ui.spaceZoom * 100) + "%";
    $$("[data-space-mode]").forEach((b) => b.classList.toggle("is-on", b.dataset.spaceMode === ui.spaceMode));
    if (ui.spaceMode === "2d") {
      stage.innerHTML = spaceFlat(mods);
      $$("[data-flat-mod]", stage).forEach((b) => b.addEventListener("click", () => {
        ui.spaceSel = Number(b.dataset.flatMod);
        drawSpace();
        paintSpacePanel();
      }));
      return;
    }
    const proj = projector();
    const faces = [], labels = [];
    let ground = "";
    const addFace = (pts, fill, attrs, top) => {
      const pp = pts.map((p) => proj(p[0], p[1], p[2]));
      const d = pp.reduce((s, p) => s + p.d, 0) / pp.length;
      const cls = "btl-space-face" + (top ? " top" : "") + (attrs && attrs.sel ? " is-on" : "");
      const raw = attrs ? ` data-space-mod="${attrs.mod}"${attrs.lesson ? ` data-space-lesson="${esc(attrs.lesson)}"` : ""}${attrs.lab ? ' data-space-lab="1"' : ""} role="button" tabindex="0" aria-label="${esc(attrs.label)}"` : "";
      faces.push({ pp, fill, d, cls, raw });
    };
    const addBox = (x, y, z, w, d, h, color, attrs, topColor) => {
      const x0 = x - w / 2, x1 = x + w / 2, y0 = y - d / 2, y1 = y + d / 2, z1 = z + h;
      addFace([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], topColor || shadeColor(color, 0.2), attrs, true);
      addFace([[x0, y0, z], [x0, y1, z], [x0, y1, z1], [x0, y0, z1]], shadeColor(color, -0.2), attrs);
      addFace([[x1, y0, z], [x1, y1, z], [x1, y1, z1], [x1, y0, z1]], shadeColor(color, -0.07), attrs);
      addFace([[x0, y0, z], [x1, y0, z], [x1, y0, z1], [x0, y0, z1]], shadeColor(color, -0.3), attrs);
      addFace([[x0, y1, z], [x1, y1, z], [x1, y1, z1], [x0, y1, z1]], shadeColor(color, 0.05), attrs);
    };
    const disc = (x, y, r, color, opacity) => {
      const pts = [];
      for (let k = 0; k <= 28; k++) {
        const a = k / 28 * Math.PI * 2;
        pts.push(proj(x + Math.cos(a) * r, y + Math.sin(a) * r, 0));
      }
      return `<polygon points="${pts.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" ")}" fill="${color}" opacity="${opacity}"/>`;
    };
    for (const r of [80, 158, 236]) {
      const pts = [];
      for (let k = 0; k <= 64; k++) {
        const a = k / 64 * Math.PI * 2;
        pts.push(proj(Math.cos(a) * r, Math.sin(a) * r, 0));
      }
      ground += `<polyline points="${pts.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" ")}" fill="none" stroke="var(--line-strong)" stroke-opacity=".28"/>`;
    }
    for (let k = 0; k < 12; k++) {
      const a = k / 12 * Math.PI * 2;
      const p1 = proj(0, 0, 0), p2 = proj(Math.cos(a) * 236, Math.sin(a) * 236, 0);
      ground += `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="var(--line-strong)" stroke-opacity=".16"/>`;
    }
    let shadows = disc(0, 0, 76, "#000000", ".13");
    mods.forEach(({ x, y }) => { shadows += disc(x, y, 112, "#000000", ".12"); });
    let bridges = "";
    mods.forEach(({ x, y, color }) => {
      const a = proj(0, 0, 8), b = proj(x, y, 8);
      bridges += `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${color}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="6 7"/>`;
    });
    const centerColor = mixColor(D.accent2 || "#7c3aed", "#0f172a", 0.15);
    addBox(0, 0, 0, 132, 92, 12, shadeColor(centerColor, 0.1), { lab: true, label: "Mở phòng lab" });
    addBox(0, 0, 12, 58, 58, 92, centerColor, { lab: true, label: "Mở phòng lab" });
    addBox(0, 0, 104, 70, 70, 8, shadeColor(centerColor, 0.25), { lab: true, label: "Mở phòng lab" });
    labels.push({ p: proj(0, 0, 170), text: "PHÒNG LAB", cls: "hub", lab: true });
    labels.push({ p: proj(0, 0, 70), text: D.monogram || "LAB", cls: "mono", lab: true });
    mods.forEach(({ m, i, x, y, color }) => {
      const sel = i === ui.spaceSel;
      const platformAttrs = { mod: i, sel, label: "Chọn chương " + (i + 1) };
      addBox(x, y, 0, 218, 122, 14, color, platformAttrs, shadeColor(color, sel ? 0.36 : 0.24));
      const lessons = (m.lessons || []).slice(0, 3);
      lessons.forEach((l, li) => {
        const ox = (li - 1) * 66;
        const h = 24 + li * 7;
        const pa = { mod: i, lesson: l.id, sel, label: `Chương ${i + 1} bài ${li + 1}: ${l.title}` };
        addBox(x + ox, y, 14, 42, 48, h, shadeColor(color, li === 0 ? 0.12 : 0.03 + li * 0.02), pa, shadeColor(color, 0.32));
        labels.push({ p: proj(x + ox, y, 14 + h + 7), text: `${i + 1}.${li + 1}`, cls: "num" + (sel ? " sel" : ""), mod: i, lesson: l.id });
      });
      labels.push({ p: proj(x, y + 78, 6), text: pad(i + 1) + " · " + spaceTitle(m, i), cls: "mod" + (sel ? " sel" : ""), mod: i });
    });
    faces.sort((a, b) => a.d - b.d);
    const poly = faces.map((f) => `<polygon class="${f.cls}" points="${f.pp.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" ")}" fill="${f.fill}" stroke="var(--line)" stroke-width=".8"${f.raw}/>`).join("");
    const labelHtml = labels.map((l) => `<text class="btl-space-label ${l.cls}" x="${l.p.x.toFixed(1)}" y="${l.p.y.toFixed(1)}" text-anchor="middle"${l.lab ? ' data-space-lab="1" role="button" tabindex="0" aria-label="Mở phòng lab"' : l.lesson ? ` data-space-mod="${l.mod}" data-space-lesson="${esc(l.lesson)}" role="button" tabindex="0"` : ` data-space-mod="${l.mod}" role="button" tabindex="0"`}>${esc(l.text)}</text>`).join("");
    stage.innerHTML = `<svg class="btl-space-svg" viewBox="0 0 900 620" role="img" aria-label="Bản đồ 3D ba chương của môn ${esc(D.subject)}">
      <g>${ground}</g><g>${shadows}</g><g>${bridges}</g><g>${poly}</g><g>${labelHtml}</g>
    </svg><div class="btl-space-hint">${window.matchMedia("(pointer: coarse)").matches ? "Kéo để xoay · chạm vào một khối để mở" : "Kéo để xoay · lăn chuột để thu phóng · nhấn vào một khối để mở"}</div>`;
  }
  function renderSpace(main) {
    document.title = `Không gian môn học — ${D.name}`;
    const mods = D.modules || [];
    ui.spaceSel = clamp(ui.spaceSel, 0, Math.max(0, mods.length - 1));
    if (ui.spaceInit !== true) {
      ui.spaceInit = true;
      if (window.matchMedia("(max-width: 760px)").matches) ui.spaceMode = "2d";
    }
    main.innerHTML = `<div class="btl-page"><div class="btl-wrap">
      <div class="btl-section-head"><div><div class="btl-kicker">KHÔNG GIAN 2D / 3D</div><h1 class="btl-h2">Đi bộ trong bản đồ môn học</h1><p>Xoay, thu phóng và nhấn vào từng chương để thấy bài học, liên tưởng đời sống và phòng lab. Chuyển sang 2D khi cần nhìn phẳng, in hoặc trình chiếu.</p></div><span class="btl-chip">${icon("cube")} TƯƠNG TÁC</span></div>
      <div class="btl-space-grid">
        <section class="btl-space-stage-card">
          <div class="btl-space-toolbar">
            <div class="btl-space-modes"><button type="button" data-space-mode="3d">3D</button><button type="button" data-space-mode="2d">2D</button></div>
            <span class="btl-space-tip">${icon("cube")} Kéo để xoay</span>
            <span style="flex:1"></span>
            <button class="btl-space-ctl" type="button" data-space-cmd="out" aria-label="Thu nhỏ">−</button><span class="btl-space-zoom" id="btlSpaceZoom">100%</span><button class="btl-space-ctl" type="button" data-space-cmd="in" aria-label="Phóng to">+</button>
            <button class="btl-space-ctl" type="button" data-space-cmd="reset" aria-label="Đặt lại góc nhìn">${icon("reset")}</button>
          </div>
          <div class="btl-space-stage" id="btlSpaceStage"></div>
        </section>
        <aside class="btl-space-panel" id="btlSpacePanel"></aside>
      </div>
      <p class="btl-lab-note">Mô hình 3D là sơ đồ khái niệm, không phải bản đồ thật. Mỗi khối bài học dẫn thẳng tới bài; khối trung tâm mở phòng lab.</p>
    </div></div>`;
    const stage = $("#btlSpaceStage");
    let drag = null;
    stage.addEventListener("pointerdown", (e) => {
      if (ui.spaceMode !== "3d") return;
      drag = { x: e.clientX, y: e.clientY, yaw: ui.spaceYaw, pitch: ui.spacePitch };
      ui.spaceMoved = false;
      try { if (stage.setPointerCapture) stage.setPointerCapture(e.pointerId); } catch (err) { /* con trỏ tổng hợp không cấp được capture */ }
    });
    stage.addEventListener("pointermove", (e) => {
      if (!drag || ui.spaceMode !== "3d") return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) ui.spaceMoved = true;
      ui.spaceYaw = drag.yaw + dx * 0.008;
      ui.spacePitch = clamp(drag.pitch - dy * 0.004, 0.35, 1.25);
      drawSpace();
    });
    const endDrag = () => { drag = null; };
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);
    stage.addEventListener("pointerleave", endDrag);
    stage.addEventListener("wheel", (e) => {
      if (ui.spaceMode !== "3d") return;
      e.preventDefault();
      ui.spaceZoom = clamp(ui.spaceZoom * (e.deltaY > 0 ? 0.92 : 1.08), 0.55, 2.4);
      drawSpace();
    }, { passive: false });
    stage.addEventListener("click", (e) => {
      const hit = e.target.closest("[data-space-lesson],[data-space-mod],[data-space-lab]");
      if (!hit) return;
      if (ui.spaceMoved) { ui.spaceMoved = false; return; }
      if (hit.dataset.spaceLesson) { go("#/learn/" + hit.dataset.spaceLesson); return; }
      if (hit.dataset.spaceLab) { go("#/lab"); return; }
      ui.spaceSel = Number(hit.dataset.spaceMod);
      drawSpace(); paintSpacePanel();
    });
    stage.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const hit = e.target.closest("[data-space-lesson],[data-space-mod],[data-space-lab]");
      if (!hit) return;
      e.preventDefault();
      if (hit.dataset.spaceLesson) go("#/learn/" + hit.dataset.spaceLesson);
      else if (hit.dataset.spaceLab) go("#/lab");
      else { ui.spaceSel = Number(hit.dataset.spaceMod); drawSpace(); paintSpacePanel(); }
    });
    $$("[data-space-mode]", main).forEach((b) => b.addEventListener("click", () => {
      ui.spaceMode = b.dataset.spaceMode;
      drawSpace();
    }));
    $$("[data-space-cmd]", main).forEach((b) => b.addEventListener("click", () => {
      const cmd = b.dataset.spaceCmd;
      if (cmd === "in") ui.spaceZoom = clamp(ui.spaceZoom * 1.14, 0.55, 2.4);
      else if (cmd === "out") ui.spaceZoom = clamp(ui.spaceZoom / 1.14, 0.55, 2.4);
      else { ui.spaceZoom = 1; ui.spaceYaw = -0.42; ui.spacePitch = 0.92; }
      drawSpace();
    }));
    $("#btlSpacePanel").addEventListener("click", (e) => {
      const pick = e.target.closest("[data-space-pick]");
      if (!pick) return;
      ui.spaceSel = Number(pick.dataset.spacePick);
      drawSpace(); paintSpacePanel();
    });
    drawSpace();
    paintSpacePanel();
  }

  /* ---------------- widgets ---------------- */
  function sliderHTML(sliders) {
    return (sliders || []).map((s) => {
      const v = ui.labValue[s.key] != null ? ui.labValue[s.key] : s.value;
      return `<div class="btl-control"><label for="btl-s-${esc(s.key)}"><span>${esc(s.label)}</span><output id="btl-o-${esc(s.key)}" data-unit="${esc(s.unit || "")}">${fmt(v, s.step < 1 ? 2 : 0)}${esc(s.unit || "")}</output></label><input id="btl-s-${esc(s.key)}" type="range" min="${s.min}" max="${s.max}" step="${s.step || 1}" value="${v}" data-slider="${esc(s.key)}"><div class="btl-small btl-muted" style="display:flex;justify-content:space-between"><span>${s.min}</span><span>${s.max}</span></div></div>`;
    }).join("");
  }
  function bindSliders(cb) {
    $$("[data-slider]").forEach((el) => el.addEventListener("input", () => {
      ui.labValue[el.dataset.slider] = Number(el.value);
      const out = $("#btl-o-" + el.dataset.slider);
      const step = Number(el.step) || 1;
      if (out) out.textContent = fmt(el.value, step < 1 ? 2 : 0) + (out.dataset.unit || "");
      cb();
    }));
  }
  function val(key, def) { return ui.labValue[key] != null ? Number(ui.labValue[key]) : Number(def || 0); }

  function svgAxes(x0, x1, y0, y1, w, h, mapX, mapY, ticks) {
    let g = "";
    const grid = (x, y) => { g += `<line x1="${mapX(x)}" y1="${mapY(y0)}" x2="${mapX(x)}" y2="${mapY(y1)}" stroke="currentColor" stroke-opacity=".12"/><line x1="${mapX(x0)}" y1="${mapY(y)}" x2="${mapX(x1)}" y2="${mapY(y)}" stroke="currentColor" stroke-opacity=".12"/>`; };
    if (ticks && typeof ticks === "object") {
      for (let x = Math.ceil(x0 / ticks.sx + 1e-9) * ticks.sx; x <= x1 + 1e-9; x += ticks.sx) grid(x, y0);
      for (let y = Math.ceil(y0 / ticks.sy + 1e-9) * ticks.sy; y <= y1 + 1e-9; y += ticks.sy) grid(x0, y);
    } else {
      for (let i = 0; i <= ticks; i++) {
        const x = x0 + (x1 - x0) * i / ticks;
        const y = y0 + (y1 - y0) * i / ticks;
        grid(x, y);
      }
    }
    g += `<line x1="${mapX(x0)}" y1="${mapY(0)}" x2="${mapX(x1)}" y2="${mapY(0)}" stroke="currentColor" stroke-opacity=".5"/><line x1="${mapX(0)}" y1="${mapY(y0)}" x2="${mapX(0)}" y2="${mapY(y1)}" stroke="currentColor" stroke-opacity=".5"/>`;
    return g;
  }
  function curveY(type, p, x) {
    const P = (k, d) => (typeof p[k] === "string" ? val(p[k], d) : (p[k] != null ? Number(p[k]) : d));
    if (type === "linear") return P("m", 1) * x + P("b", 0);
    if (type === "quad") return P("a", 1) * x * x + P("b", 0) * x + P("c", 0);
    if (type === "sine") return P("amp", 1) * Math.sin(P("freq", 1) * x + P("phase", 0));
    if (type === "exp") return P("a", 1) * Math.exp(P("k", .4) * x);
    if (type === "log") return P("a", 1) * Math.log(Math.max(1e-4, x)) + P("b", 0);
    if (type === "normal") { const mu = P("mu", 0), sg = Math.max(.12, P("sigma", 1)); return Math.exp(-Math.pow(x - mu, 2) / (2 * sg * sg)); }
    if (type === "sqrt") return P("a", 1) * Math.sqrt(Math.max(0, x - P("b", 0))) + P("c", 0);
    if (type === "rational") return P("a", 1) / (x - P("b", 0));
    if (type === "tangent") { const a = P("a", 1), b = P("b", 0), x0 = P("x0", 1); const m = 2 * a * x0 + b; return m * (x - x0) + (a * x0 * x0 + b * x0); }
    if (type === "secant") { const a = P("a", 1), b = P("b", 0), x0 = P("x0", 1), dx = Math.max(.2, P("dx", 1)); const y = (x) => a * x * x + b * x; return y(x0) + (y(x0 + dx) - y(x0)) / dx * (x - x0); }
    return x;
  }
  function labPlot(lab) {
    const W = 640, H = 400, padL = 42, padB = 30;
    const x0 = lab.xMin != null ? lab.xMin : -6, x1 = lab.xMax != null ? lab.xMax : 6;
    const y0 = lab.yMin != null ? lab.yMin : -6, y1 = lab.yMax != null ? lab.yMax : 6;
    const mapX = (x) => padL + (x - x0) / (x1 - x0) * (W - padL - 14);
    const mapY = (y) => H - padB - (y - y0) / (y1 - y0) * (H - padB - 14);
    function draw() {
      let curves = "";
      (lab.curves || []).forEach((c) => {
        let d = "", pen = false;
        for (let i = 0; i <= 260; i++) {
          const x = x0 + (x1 - x0) * i / 260;
          const y = curveY(c.type, c.params || {}, x);
          if (!isFinite(y) || Math.abs(y) > 1e6) { pen = false; continue; }
          const px = mapX(x), py = mapY(y);
          d += (pen ? "L" : "M") + px.toFixed(1) + " " + py.toFixed(1); pen = true;
        }
        curves += `<path d="${d}" fill="none" stroke="${esc(c.color || "var(--a)")}" stroke-width="2.6" stroke-linecap="round"/>`;
      });
      let shade = "";
      if (lab.shade) {
        const a = lab.shade.from != null ? lab.shade.from : 0, b = lab.shade.to != null ? lab.shade.to : 2;
        const cur = (lab.curves || [])[0] || { type: "linear", params: {} };
        let d = `M ${mapX(a)} ${mapY(0)}`;
        for (let i = 0; i <= 60; i++) { const x = a + (b - a) * i / 60; d += ` L ${mapX(x).toFixed(1)} ${mapY(curveY(cur.type, cur.params || {}, x)).toFixed(1)}`; }
        d += ` L ${mapX(b)} ${mapY(0)} Z`;
        shade = `<path d="${d}" fill="${esc(lab.shade.color || "var(--a)")}" opacity=".16"/>`;
      }
      $("#btlLabCanvas").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Đồ thị tương tác">${svgAxes(x0, x1, y0, y1, W, H, mapX, mapY, 6)}${shade}${curves}${(lab.curves || []).map((c, i) => `<g><rect x="${padL + 10 + i * 150}" y="12" width="10" height="4" fill="${esc(c.color || "var(--a)")}" rx="2"/><text x="${padL + 26 + i * 150}" y="19" font-size="9" fill="currentColor" font-family="var(--font-body)">${esc(c.label || "")}</text></g>`).join("")}</svg>`;
      const box = $("#btlReadoutBox");
      const rx = lab.readAt ? val(lab.readAt, 1) : 1;
      if (box) box.innerHTML = (lab.curves || []).map((c) => {
        const y = curveY(c.type, c.params || {}, rx);
        const slope = (curveY(c.type, c.params || {}, rx + .001) - curveY(c.type, c.params || {}, rx - .001)) / .002;
        return `<div class="btl-readout"><span>${esc(c.label || c.type)} · x = ${fmt(rx, 2)}</span><b>y=${fmt(y, 2)} · k=${fmt(slope, 2)}</b></div>`;
      }).join("");
    }
    $("#btlLabControls").innerHTML = `<h3 class="btl-h3" style="font-size:15px">Tham số</h3>${sliderHTML(lab.sliders)}<div id="btlReadoutBox"></div><p class="btl-lab-note">${esc(lab.controlNote || "Kéo tham số để thấy đồ thị thay đổi ngay.")}</p>`;
    bindSliders(draw);
    draw();
  }

  function labTransform(lab) {
    const base = { a: 1, b: 0, c: 0, d: 1, x: 2, y: 1 };
    (lab.sliders || []).forEach((s) => { base[s.key] = s.value; });
    Object.keys(base).forEach((k) => { if (ui.labValue[k] == null) ui.labValue[k] = base[k]; });
    const W = 520, H = 420, cx = W / 2, cy = H / 2, scale = 48;
    function draw() {
      const a = val("a", 1), b = val("b", 0), c = val("c", 0), d = val("d", 1), vx = val("x", 2), vy = val("y", 1);
      const det = a * d - b * c;
      const tx = a * vx + b * vy, ty = c * vx + d * vy;
      let grid = "";
      for (let i = -5; i <= 5; i++) {
        const p1 = [cx + (a * i + b * -5) * scale, cy - (c * i + d * -5) * scale];
        const p2 = [cx + (a * i + b * 5) * scale, cy - (c * i + d * 5) * scale];
        grid += `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="${i === 0 ? "var(--a)" : "currentColor"}" stroke-opacity="${i === 0 ? ".4" : ".12"}"/>`;
        const q1 = [cx + (a * -5 + b * i) * scale, cy - (c * -5 + d * i) * scale];
        const q2 = [cx + (a * 5 + b * i) * scale, cy - (c * 5 + d * i) * scale];
        grid += `<line x1="${q1[0]}" y1="${q1[1]}" x2="${q2[0]}" y2="${q2[1]}" stroke="${i === 0 ? "var(--a)" : "currentColor"}" stroke-opacity="${i === 0 ? ".4" : ".12"}"/>`;
      }
      const unit = `<polygon points="${cx},${cy} ${cx + a * scale},${cy - c * scale} ${cx + (a + b) * scale},${cy - (c + d) * scale} ${cx + b * scale},${cy - d * scale}" fill="var(--a)" opacity=".16" stroke="var(--a)" stroke-width="1.4"/>`;
      $("#btlLabCanvas").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Biến đổi tuyến tính">${grid}<line x1="20" y1="${cy}" x2="${W - 20}" y2="${cy}" stroke="currentColor" stroke-opacity=".45"/><line x1="${cx}" y1="16" x2="${cx}" y2="${H - 16}" stroke="currentColor" stroke-opacity=".45"/>${unit}
        <line x1="${cx}" y1="${cy}" x2="${cx + vx * scale}" y2="${cy - vy * scale}" stroke="var(--a2)" stroke-width="3"/><circle cx="${cx + vx * scale}" cy="${cy - vy * scale}" r="5" fill="var(--a2)"/>
        <line x1="${cx}" y1="${cy}" x2="${cx + tx * scale}" y2="${cy - ty * scale}" stroke="var(--a)" stroke-width="4"/><circle cx="${cx + tx * scale}" cy="${cy - ty * scale}" r="6" fill="var(--a)"/>
        <text x="24" y="30" font-size="11" fill="currentColor" opacity=".6">v = (${fmt(vx, 1)}, ${fmt(vy, 1)})</text><text x="24" y="48" font-size="11" fill="currentColor" opacity=".6">Av = (${fmt(tx, 2)}, ${fmt(ty, 2)})</text></svg>`;
      const box = $("#btlReadoutBox");
      if (box) box.innerHTML = `<div class="btl-readout"><span>Định thức det(A)</span><b>${fmt(det, 2)}</b></div><div class="btl-readout"><span>Ảnh của vector v</span><b>(${fmt(tx, 2)}, ${fmt(ty, 2)})</b></div><div class="btl-readout"><span>Diện tích hình bình hành</span><b>${fmt(Math.abs(det), 2)}</b></div>`;
    }
    $("#btlLabControls").innerHTML = `<h3 class="btl-h3" style="font-size:15px">Ma trận A và vector v</h3><div class="btl-grid cols-2" style="gap:8px">${sliderHTML(lab.sliders)}</div><div id="btlReadoutBox"></div><div class="btl-row" style="margin-top:10px">${(lab.presets || []).map((p) => `<button class="btl-preset" type="button" data-preset='${esc(JSON.stringify(p.values))}'>${esc(p.name)}</button>`).join("")}</div><p class="btl-lab-note">${esc(lab.controlNote || "Kéo các hệ số để thấy lưới không gian biến dạng.")}</p>`;
    bindSliders(draw);
    $$("[data-preset]").forEach((btn) => btn.addEventListener("click", () => { Object.assign(ui.labValue, JSON.parse(btn.dataset.preset)); renderTransformSliders(); draw(); }));
    function renderTransformSliders() {
      (lab.sliders || []).forEach((sl) => {
        const el = $('[data-slider="' + sl.key + '"]');
        if (el) { el.value = ui.labValue[sl.key]; const out = $("#btl-o-" + sl.key); if (out) out.textContent = fmt(el.value, Number(el.step) < 1 ? 2 : 0) + (out.dataset.unit || ""); }
      });
    }
    draw();
  }

  function labSim(lab) {
    const W = 640, H = 400;
    const canvas = document.createElement("canvas");
    canvas.width = W; canvas.height = H; canvas.style.width = "100%";
    $("#btlLabCanvas").appendChild(canvas);
    const ctx = canvas.getContext("2d");
    const color = getComputedStyle(document.documentElement).getPropertyValue("--a").trim() || "#2563eb";
    const color2 = getComputedStyle(document.documentElement).getPropertyValue("--a2").trim() || "#7c3aed";
    let t = 0, playing = !(lab.autoPlay === false);
    const sliderDefs = lab.sliders || [];
    const slider = (k, d) => { const s = sliderDefs.find((x) => x.key === k); return val(k, s ? s.value : d); };
    function frame() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "rgba(127,127,127,.05)"; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(127,127,127,.18)"; ctx.lineWidth = 1;
      for (let x = 40; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 40; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      let read = [];
      if (lab.mode === "projectile") {
        const ang = slider("angle", 45) * Math.PI / 180, sp = slider("speed", 40), g = slider("gravity", 9.8);
        const vx = sp * Math.cos(ang), vy = sp * Math.sin(ang), tf = Math.max(.1, 2 * vy / g), range = vx * tf, apex = vy * vy / (2 * g);
        const sx = 60, sy = H - 50, sc = Math.min(11, 520 / Math.max(range, 1));
        ctx.strokeStyle = color2; ctx.lineWidth = 1.6; ctx.beginPath();
        for (let i = 0; i <= 100; i++) { const tt = tf * i / 100; const px = sx + vx * tt * sc, py = sy - (vy * tt - .5 * g * tt * tt) * sc; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
        ctx.stroke();
        const tt = (t % tf); const px = sx + vx * tt * sc, py = sy - (vy * tt - .5 * g * tt * tt) * sc;
        ctx.fillStyle = color; ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(127,127,127,.25)"; ctx.fillRect(0, sy, W, 2);
        read = [["Tầm xa", fmt(range, 1) + " m"], ["Độ cao cực đại", fmt(apex, 1) + " m"], ["Thời gian bay", fmt(tf, 2) + " s"]];
      } else if (lab.mode === "wave") {
        const amp = slider("amplitude", 40), fr = slider("frequency", 1.2), wl = slider("wavelength", 90);
        ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.beginPath();
        for (let x = 0; x < W; x++) { const y = H / 2 + amp * Math.sin((x / wl) * Math.PI * 2 - t * fr * 2); if (x) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        ctx.stroke();
        ctx.strokeStyle = color2; ctx.globalAlpha = .45; ctx.beginPath();
        for (let x = 0; x < W; x++) { const y = H / 2 + amp * Math.sin((x / wl) * Math.PI * 2 - t * fr * 2); if (x) ctx.lineTo(x, H - y + 30); else ctx.moveTo(x, H - y + 30); }
        ctx.stroke(); ctx.globalAlpha = 1;
        read = [["Biên độ", fmt(amp) + " cm"], ["Bước sóng", fmt(wl) + " cm"], ["Chu kỳ", fmt(1 / Math.max(fr, .1), 2) + " s"]];
      } else if (lab.mode === "orbit") {
        const sp = slider("speed", 1), ecc = slider("eccentricity", .45), r = 150 - slider("gravity", 40);
        ctx.strokeStyle = color2; ctx.beginPath(); ctx.ellipse(W / 2, H / 2, Math.max(70, r), Math.max(50, r * (1 - ecc * .5)), 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = color; ctx.beginPath(); ctx.arc(W / 2, H / 2, 22, 0, Math.PI * 2); ctx.fill();
        const ang = t * sp; const px = W / 2 + Math.max(70, r) * Math.cos(ang), py = H / 2 + Math.max(50, r * (1 - ecc * .5)) * Math.sin(ang);
        ctx.beginPath(); ctx.arc(px, py, 9, 0, Math.PI * 2); ctx.fillStyle = "#22b573"; ctx.fill();
        read = [["Bán kính lớn", fmt(Math.max(70, r)) + " px"], ["Độ lệch tâm", fmt(ecc, 2)], ["Chu kỳ quỹ đạo", fmt(2 * Math.PI / Math.max(sp, .1), 1) + " s"]];
      } else if (lab.mode === "gears") {
        const r1 = slider("teeth1", 18), r2 = slider("teeth2", 30), rpm = slider("rpm", 20);
        function gear(cx, cy, r, teeth, ang, col) {
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); ctx.strokeStyle = col; ctx.lineWidth = 8;
          ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
          for (let i = 0; i < teeth; i++) { const a = i / teeth * Math.PI * 2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * (r - 8), Math.sin(a) * (r - 8)); ctx.lineTo(Math.cos(a) * (r + 8), Math.sin(a) * (r + 8)); ctx.stroke(); }
          ctx.restore();
        }
        gear(W / 2 - 90, H / 2, 62, r1, t * rpm / 20, color); gear(W / 2 + 90, H / 2, 82, r2, -t * rpm / 20 * r1 / r2, color2);
        read = [["Tỉ số truyền", fmt(r2 / r1, 2)], ["Tốc độ bánh 2", fmt(rpm * r1 / r2, 1) + " vòng/phút"], ["Số răng", r1 + " : " + r2]];
      } else if (lab.mode === "rocket") {
        const thrust = slider("thrust", 1.2), mass = slider("mass", 1), fuel = slider("fuel", 6);
        const acc = thrust * 20 / Math.max(mass, .1) - 9.8, alt = Math.max(0, .5 * acc * t * t), vel = Math.max(0, acc * t);
        ctx.fillStyle = "rgba(127,127,127,.22)"; ctx.fillRect(0, H - 36, W, 3);
        const y = H - 50 - Math.min(alt * 2.2, H - 100);
        ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(W / 2, y - 26); ctx.lineTo(W / 2 - 10, y + 12); ctx.lineTo(W / 2 + 10, y + 12); ctx.closePath(); ctx.fill();
        ctx.fillStyle = color2; ctx.beginPath(); ctx.moveTo(W / 2 - 5, y + 12); ctx.lineTo(W / 2, y + 26 + Math.random() * 10); ctx.lineTo(W / 2 + 5, y + 12); ctx.fill();
        read = [["Gia tốc", fmt(acc, 1) + " m/s²"], ["Độ cao", fmt(alt, 1) + " m"], ["Vận tốc", fmt(vel, 1) + " m/s"], ["Nhiên liệu", fmt(Math.max(0, fuel - t * .4), 1) + " kg"]];
      } else if (lab.mode === "beam") {
        const load = slider("load", 30), len = slider("length", 6), ei = slider("stiffness", 1);
        const maxDef = load * Math.pow(len, 3) / (48 * ei * 1000);
        ctx.strokeStyle = "rgba(127,127,127,.4)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(80, 120); ctx.lineTo(W - 80, 120); ctx.stroke();
        ctx.strokeStyle = color; ctx.lineWidth = 7; ctx.beginPath();
        for (let i = 0; i <= 80; i++) { const x = 80 + (W - 160) * i / 80; const y = 120 + Math.sin(Math.PI * i / 80) * Math.min(120, maxDef * 40); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        ctx.stroke(); ctx.lineWidth = 1;
        ctx.fillStyle = color2; ctx.beginPath(); ctx.arc(W / 2, 120 + Math.min(120, maxDef * 40), 6, 0, Math.PI * 2); ctx.fill();
        read = [["Độ võng lớn nhất", fmt(maxDef, 3) + " m"], ["Tải trọng", fmt(load) + " kN"], ["Chiều dài nhịp", fmt(len) + " m"]];
      } else {
        read = [["Chế độ", lab.mode || "mô phỏng"]];
      }
      const box = $("#btlSimReadouts");
      if (box) box.innerHTML = read.map(([k, v]) => `<div class="btl-readout"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("");
    }
    $("#btlLabControls").innerHTML = `<h3 class="btl-h3" style="font-size:15px">Tham số thí nghiệm</h3>${sliderHTML(lab.sliders)}<div id="btlSimReadouts"></div><div class="btl-row" style="margin-top:12px"><button class="btl-btn small" id="btlSimToggle" type="button">${playing ? icon("pause") + " Tạm dừng" : icon("play") + " Chạy"}</button><button class="btl-btn small" id="btlSimReset" type="button">${icon("reset")} Đặt lại</button></div><p class="btl-lab-note">${esc(lab.controlNote || "")}</p>`;
    bindSliders(frame);
    $("#btlSimToggle").addEventListener("click", () => { playing = !playing; $("#btlSimToggle").innerHTML = playing ? icon("pause") + " Tạm dừng" : icon("play") + " Chạy"; });
    $("#btlSimReset").addEventListener("click", () => { t = 0; playing = true; $("#btlSimToggle").innerHTML = icon("pause") + " Tạm dừng"; frame(); });
    function loop() {
      if (!document.body.contains(canvas)) return;
      if (playing) t += .016;
      frame();
      requestAnimationFrame(loop);
    }
    frame();
    requestAnimationFrame(loop);
  }

  function labDiagram(lab) {
    const layers = lab.layers || [];
    const state = {};
    layers.forEach((l) => { state[l.id] = ui.labValue["layer-" + l.id] !== false; });
    function draw() {
      const shapes = (lab.shapes || []).filter((s) => !s.layer || state[s.layer] !== false);
      const links = (lab.links || []).filter((l) => !l.layer || state[l.layer] !== false);
      const renderShape = (s, i) => {
        const on = ui.detail === i ? "is-on" : "";
        const common = `class="btl-diagram-shape ${on}" data-shape="${i}" tabindex="0" role="button" aria-label="${esc(s.label || s.info && s.info.title || "Chi tiết")}"`;
        if (s.type === "circle") return `<circle ${common} cx="${s.cx}" cy="${s.cy}" r="${s.r}" fill="${esc(s.fill || "var(--a)")}" fill-opacity="${s.opacity == null ? ".22" : s.opacity}" stroke="${esc(s.stroke || "var(--a)")}" stroke-width="${s.strokeWidth || 1.6}"/>${s.label ? `<text class="btl-diagram-label" x="${s.cx}" y="${s.cy + 3}" text-anchor="middle">${esc(s.label)}</text>` : ""}`;
        if (s.type === "ellipse") return `<ellipse ${common} cx="${s.cx}" cy="${s.cy}" rx="${s.rx}" ry="${s.ry}" fill="${esc(s.fill || "var(--a)")}" fill-opacity="${s.opacity == null ? ".22" : s.opacity}" stroke="${esc(s.stroke || "var(--a)")}" stroke-width="${s.strokeWidth || 1.6}"/>${s.label ? `<text class="btl-diagram-label" x="${s.cx}" y="${s.cy + 3}" text-anchor="middle">${esc(s.label)}</text>` : ""}`;
        if (s.type === "rect") return `<rect ${common} x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="${s.rx || 8}" fill="${esc(s.fill || "var(--a)")}" fill-opacity="${s.opacity == null ? ".18" : s.opacity}" stroke="${esc(s.stroke || "var(--a)")}" stroke-width="${s.strokeWidth || 1.6}"/>${s.label ? `<text class="btl-diagram-label" x="${s.x + s.w / 2}" y="${s.y + s.h / 2 + 3}" text-anchor="middle">${esc(s.label)}</text>` : ""}`;
        if (s.type === "polygon") return `<polygon ${common} points="${esc(s.points)}" fill="${esc(s.fill || "var(--a)")}" fill-opacity="${s.opacity == null ? ".2" : s.opacity}" stroke="${esc(s.stroke || "var(--a)")}" stroke-width="${s.strokeWidth || 1.6}"/>${s.label ? `<text class="btl-diagram-label" x="${s.lx || 0}" y="${s.ly || 0}" text-anchor="middle">${esc(s.label)}</text>` : ""}`;
        return `<path ${common} d="${esc(s.d)}" fill="${esc(s.fill || "none")}" fill-opacity="${s.opacity == null ? ".2" : s.opacity}" stroke="${esc(s.stroke || "var(--a)")}" stroke-width="${s.strokeWidth || 1.6}" stroke-linecap="round" stroke-linejoin="round"/>${s.label ? `<text class="btl-diagram-label" x="${s.lx || 0}" y="${s.ly || 0}" text-anchor="middle">${esc(s.label)}</text>` : ""}`;
      };
      const detail = ui.detail != null && lab.shapes[ui.detail] ? lab.shapes[ui.detail].info : null;
      $("#btlLabCanvas").innerHTML = `<div class="btl-diagram-wrap"><svg viewBox="${esc(lab.viewBox || "0 0 600 380")}" role="img" aria-label="${esc(lab.title)}">${links.map((l) => `<line x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}" stroke="currentColor" stroke-opacity=".35" stroke-width="${l.width || 1.4}" ${l.dash ? 'stroke-dasharray="5 5"' : ""}/>${l.label ? `<text class="btl-diagram-label" x="${(l.x1 + l.x2) / 2}" y="${(l.y1 + l.y2) / 2 - 4}" text-anchor="middle">${esc(l.label)}</text>` : ""}`).join("")}${(lab.shapes || []).map((s, i) => (!s.layer || state[s.layer] !== false) ? renderShape(s, i) : "").join("")}</svg></div>`;
      $("#btlLabControls").innerHTML = `<div class="btl-detail" id="btlDetail">${detail ? `<div class="btl-kicker">CHI TIẾT</div><h4>${esc(detail.title)}</h4><p>${esc(detail.desc)}</p><div class="btl-detail-tags">${(detail.tags || []).map((t) => `<span class="btl-tag">${esc(t)}</span>`).join("")}</div>` : `<div class="btl-kicker">HƯỚNG DẪN</div><h4>${esc(lab.pickHint || "Chọn một vùng trên hình")}</h4><p>${esc(lab.controlNote || "Nhấn vào từng bộ phận để xem tên, vị trí và chức năng.")}</p>`}</div>
        ${layers.length ? `<div class="btl-stack" style="margin-top:12px"><div class="btl-kicker">LỚP HIỂN THỊ</div>${layers.map((l) => `<label class="btl-layer"><input type="checkbox" data-layer="${esc(l.id)}" ${state[l.id] ? "checked" : ""}>${esc(l.label)}</label>`).join("")}</div>` : ""}
        <p class="btl-lab-note">${esc(lab.note || "")}</p>`;
      $$("[data-layer]").forEach((c) => c.addEventListener("change", () => { state[c.dataset.layer] = c.checked; ui.labValue["layer-" + c.dataset.layer] = c.checked; draw(); }));
      $$("[data-shape]").forEach((s) => s.addEventListener("click", () => { ui.detail = Number(s.dataset.shape); draw(); }));
      $$("[data-shape]").forEach((s) => s.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ui.detail = Number(s.dataset.shape); draw(); } }));
    }
    draw();
  }

  function labTimeline(lab) {
    const ev = lab.events || [];
    if (ui.detail == null && ev.length) ui.detail = 0;
    $("#btlLabCanvas").innerHTML = `<div style="width:100%;padding:8px 6px"><div class="btl-timeline" id="btlTL">${ev.map((e, i) => `<div class="btl-tl-item ${ui.detail === i ? "is-on" : ""}" data-tl="${i}" role="button" tabindex="0"><div class="btl-tl-year">${esc(e.year)}</div><h4>${esc(e.title)}</h4><p>${esc(e.desc)}</p></div>`).join("")}</div></div>`;
    const detail = ev[ui.detail] || {};
    $("#btlLabControls").innerHTML = `<div class="btl-kicker">MỐC ĐANG CHỌN</div><h4 class="btl-h3">${esc(detail.title || "Chọn một mốc")}</h4><p class="btl-small btl-muted" style="margin-top:6px">${esc(detail.detail || detail.desc || "")}</p><div class="btl-detail-tags">${(detail.tags || []).map((t) => `<span class="btl-tag">${esc(t)}</span>`).join("")}</div><p class="btl-lab-note">${esc(lab.note || "")}</p>`;
    $$("[data-tl]").forEach((n) => { const pick = () => { ui.detail = Number(n.dataset.tl); labTimeline(lab); }; n.addEventListener("click", pick); n.addEventListener("keydown", (e) => { if (e.key === "Enter") pick(); }); });
  }

  function labStepper(lab) {
    const steps = lab.steps || [];
    ui.labStep = clamp(ui.labStep, 0, Math.max(steps.length - 1, 0));
    const i = ui.labStep, s = steps[i] || {};
    const pct = steps.length ? Math.round((i + 1) / steps.length * 100) : 0;
    const nodes = steps.map((st, k) => `<span class="btl-chip ${k === i ? "" : "neutral"}">${pad(k + 1)} · ${esc(st.short || st.title)}</span>`).join("");
    $("#btlLabCanvas").innerHTML = `<div style="width:100%;padding:10px"><div class="btl-row" style="justify-content:space-between"><strong style="font-family:var(--font-display)">${esc(s.title || "")}</strong><span class="btl-small btl-muted">${i + 1}/${steps.length}</span></div><div class="btl-bar" style="margin:12px 0 18px"><span style="width:${pct}%"></span></div><div class="btl-row" style="gap:6px;margin-bottom:18px">${nodes}</div><div class="btl-step-panel" style="min-height:140px;box-shadow:none"><p>${para(s.body || "")}</p>${s.tip ? `<div class="btl-note" style="margin-top:12px">${esc(s.tip)}</div>` : ""}</div><div class="btl-row" style="margin-top:14px"><button class="btl-btn small" id="btlStepPrev" ${i === 0 ? "disabled" : ""}>${icon("back")} Trước</button><button class="btl-btn small primary" id="btlStepNext" ${i === steps.length - 1 ? "disabled" : ""}>Tiếp ${icon("arrow")}</button></div></div>`;
    $("#btlLabControls").innerHTML = `<div class="btl-kicker">MÔ PHỎNG TỪNG BƯỚC</div><h4 class="btl-h3">${esc(lab.title)}</h4><p class="btl-small btl-muted" style="margin-top:6px">${esc(lab.controlNote || "Bấm Tiếp để đi theo đúng trình tự.")}</p><div class="btl-readout" style="margin-top:12px"><span>Bước hiện tại</span><b>${i + 1}/${steps.length}</b></div><div class="btl-readout"><span>Trạng thái</span><b>${i === steps.length - 1 ? "Hoàn tất" : "Đang thực hiện"}</b></div><p class="btl-lab-note">${esc(lab.note || "")}</p>`;
    $("#btlStepPrev").addEventListener("click", () => { ui.labStep = Math.max(0, i - 1); labStepper(lab); });
    $("#btlStepNext").addEventListener("click", () => { ui.labStep = Math.min(steps.length - 1, i + 1); labStepper(lab); });
  }

  function labMatch(lab) {
    const items = lab.items || [];
    const cats = lab.categories || [];
    const result = ui.matchResult || (ui.matchResult = {});
    const picked = ui.matchPick;
    const score = Object.keys(result).filter((k) => result[k]).length;
    const catBoxes = cats.map((c) => `<div class="btl-bucket"><h5>${esc(c.label)}</h5><div class="drop">${Object.keys(result).filter((k) => result[k] === c.id).map((k) => `<span>${esc(items[k].text)}</span>`).join("") || '<span style="background:transparent;color:var(--faint)">thả vào đây</span>'}</div></div>`).join("");
    $("#btlLabCanvas").innerHTML = `<div style="width:100%;display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:6px"><div class="btl-match-items">${items.map((it, i) => { const done = result[i] != null; return `<button class="btl-match-item ${picked === i ? "is-picked" : ""} ${done ? "ok" : ""}" data-mi="${i}" type="button" ${done ? "disabled" : ""}><span>${esc(it.text)}</span><span>${done ? icon("check") : ""}</span></button>`; }).join("")}</div><div class="btl-buckets">${catBoxes}</div></div>`;
    $("#btlLabControls").innerHTML = `<div class="btl-kicker">PHÂN LOẠI</div><h4 class="btl-h3">${picked == null ? "Chọn một mục bên trái" : "Chọn nhóm phù hợp"}</h4><p class="btl-small btl-muted" style="margin-top:6px">${esc(lab.controlNote || "Chọn mục rồi chọn nhóm để phân loại.")}</p><div class="btl-readout" style="margin-top:12px"><span>Đúng</span><b>${score}/${items.length}</b></div>${picked != null ? `<div class="btl-row" style="margin-top:10px;flex-wrap:wrap">${cats.map((c) => `<button class="btl-preset" data-cat="${esc(c.id)}" type="button">${esc(c.label)}</button>`).join("")}</div>` : ""}<button class="btl-btn small" id="btlMatchReset" type="button" style="margin-top:12px">${icon("reset")} Làm lại</button><p class="btl-lab-note">${esc(lab.note || "")}</p>`;
    $$("[data-mi]").forEach((b) => b.addEventListener("click", () => { ui.matchPick = Number(b.dataset.mi); labMatch(lab); }));
    $$("[data-cat]").forEach((b) => b.addEventListener("click", () => {
      const i = picked; const it = items[i]; const ok = it.category === b.dataset.cat;
      ui.matchFeedback = { ok, text: ok ? (it.why || "Chính xác.") : (it.why || "Chưa đúng, thử lại.") };
      if (ok) { result[i] = b.dataset.cat; ui.matchPick = null; } else { delete result[i]; }
      labMatch(lab);
      if (ui.matchFeedback) { const n = $("#btlLabControls"); if (n) { const d = document.createElement("div"); d.className = "btl-note"; d.style.marginTop = "10px"; d.textContent = ui.matchFeedback.text; n.appendChild(d); } }
      if (Object.keys(result).filter((k) => result[k]).length === items.length) toast("Đã phân loại đúng toàn bộ");
    }));
    $("#btlMatchReset").addEventListener("click", () => { ui.matchResult = {}; ui.matchPick = null; ui.matchFeedback = null; labMatch(lab); });
  }

  function parseFormula(f) {
    const out = {};
    let i = 0;
    const stack = [out];
    while (i < f.length) {
      const ch = f[i];
      if (ch === "(") { stack.push({}); i++; }
      else if (ch === ")") { const g = stack.pop(); i++; let n = ""; while (/[0-9]/.test(f[i] || "")) n += f[i++]; const mult = Number(n || 1); const top = stack[stack.length - 1]; Object.keys(g).forEach((k) => { top[k] = (top[k] || 0) + g[k] * mult; }); }
      else if (/[A-Z]/.test(ch)) { let el = ch; i++; while (/[a-z]/.test(f[i] || "")) el += f[i++]; let n = ""; while (/[0-9]/.test(f[i] || "")) n += f[i++]; const top = stack[stack.length - 1]; top[el] = (top[el] || 0) + Number(n || 1); }
      else i++;
    }
    return out;
  }
  function labEquation(lab) {
    const sp = lab.species || { left: [], right: [] };
    const coef = ui.eqCoef || (ui.eqCoef = {});
    sp.left.forEach((_, i) => { if (coef["l" + i] == null) coef["l" + i] = 1; });
    sp.right.forEach((_, i) => { if (coef["r" + i] == null) coef["r" + i] = 1; });
    function count() {
      const total = {};
      sp.left.forEach((f, i) => { const c = Number(coef["l" + i] || 0); const p = parseFormula(f); Object.keys(p).forEach((k) => total[k] = (total[k] || 0) + p[k] * c); });
      const right = {};
      sp.right.forEach((f, i) => { const c = Number(coef["r" + i] || 0); const p = parseFormula(f); Object.keys(p).forEach((k) => right[k] = (right[k] || 0) + p[k] * c); });
      return { total, right };
    }
    function draw() {
      const { total, right } = count();
      const els = Array.from(new Set([...Object.keys(total), ...Object.keys(right)])).sort();
      const balanced = els.length && els.every((k) => (total[k] || 0) === (right[k] || 0));
      const leftHTML = sp.left.map((f, i) => `<span class="btl-row" style="gap:4px;display:inline-flex"><input class="btl-input" style="width:52px;text-align:center;padding:4px" type="number" min="1" max="9" value="${coef["l" + i]}" data-eq="l${i}">${esc(f)}</span>`).join(' <span style="opacity:.4">+</span> ');
      const rightHTML = sp.right.map((f, i) => `<span class="btl-row" style="gap:4px;display:inline-flex"><input class="btl-input" style="width:52px;text-align:center;padding:4px" type="number" min="1" max="9" value="${coef["r" + i]}" data-eq="r${i}">${esc(f)}</span>`).join(' <span style="opacity:.4">+</span> ');
      $("#btlLabCanvas").innerHTML = `<div style="width:100%;padding:10px"><div style="font-size:15px;line-height:2.4;display:flex;flex-wrap:wrap;align-items:center;gap:4px">${leftHTML} <span style="color:var(--a);font-weight:700">→</span> ${rightHTML}</div><div class="btl-table-wrap" style="margin-top:18px"><table class="btl-table" style="min-width:0"><thead><tr><th>Nguyên tố</th><th>Vế trái</th><th>Vế phải</th><th></th></tr></thead><tbody>${els.map((k) => `<tr><td>${esc(k)}</td><td class="num">${total[k] || 0}</td><td class="num">${right[k] || 0}</td><td>${(total[k] || 0) === (right[k] || 0) ? '<span class="btl-chip ok">Khớp</span>' : '<span class="btl-chip warn">Lệch</span>'}</td></tr>`).join("")}</tbody></table></div><div class="btl-note" style="margin-top:14px">${balanced ? "Phương trình đã cân bằng: số nguyên tử mỗi nguyên tố ở hai vế bằng nhau." : "Chưa cân bằng. Điều chỉnh hệ số để bảo toàn nguyên tố."}</div></div>`;
      $("#btlLabControls").innerHTML = `<div class="btl-kicker">CÂN BẰNG PHƯƠNG TRÌNH</div><h4 class="btl-h3">${esc(lab.title)}</h4><p class="btl-small btl-muted" style="margin-top:6px">${esc(lab.controlNote || "Nhập hệ số vào ô trước mỗi chất.")}</p><div class="btl-readout" style="margin-top:12px"><span>Trạng thái</span><b>${balanced ? "Cân bằng" : "Chưa cân bằng"}</b></div><button class="btl-btn small primary" id="btlEqHint" type="button" style="margin-top:12px">Điền hệ số đúng</button><p class="btl-lab-note">${esc(lab.note || "")}</p>`;
      $$("[data-eq]").forEach((inp) => inp.addEventListener("change", () => { coef[inp.dataset.eq] = clamp(Number(inp.value) || 1, 1, 9); draw(); }));
      $("#btlEqHint").addEventListener("click", () => { (lab.correct || []).forEach((v, i) => { const key = i < sp.left.length ? "l" + i : "r" + (i - sp.left.length); coef[key] = v; }); draw(); toast("Đã điền bộ hệ số mẫu"); });
    }
    draw();
  }

  function labLedger(lab) {
    const accounts = lab.accounts || [];
    const entries = ui.ledgerEntries || (ui.ledgerEntries = (lab.entries || []).map((e) => Object.assign({}, e)));
    function draw() {
      const bal = {};
      accounts.forEach((a) => { bal[a.code] = 0; });
      const sign = (a) => (a && (a.type === "asset" || a.type === "expense") ? 1 : -1);
      entries.forEach((e) => {
        const d = accounts.find((a) => a.code === e.debit), c = accounts.find((a) => a.code === e.credit);
        if (d) bal[d.code] += Number(e.amount) * sign(d);
        if (c) bal[c.code] -= Number(e.amount) * sign(c);
      });
      const debitTotal = entries.reduce((s, e) => s + Number(e.amount), 0), creditTotal = debitTotal;
      $("#btlLabCanvas").innerHTML = `<div style="width:100%;padding:6px"><div class="btl-ledger-grid"><div class="btl-ledger"><h5>Nhật ký phát sinh</h5><div class="btl-table-wrap" style="border:0"><table class="btl-table" style="min-width:0"><thead><tr><th>Diễn giải</th><th>Nợ</th><th>Có</th><th class="num">Số tiền</th></tr></thead><tbody>${entries.map((e) => `<tr><td>${esc(e.desc)}</td><td class="num">${esc(e.debit)}</td><td class="num">${esc(e.credit)}</td><td class="num">${fmt(e.amount, 0)}</td></tr>`).join("") || '<tr><td colspan="4" class="btl-empty">Chưa có bút toán</td></tr>'}</tbody></table></div></div><div class="btl-ledger"><h5>Số dư tài khoản</h5><div class="btl-table-wrap" style="border:0"><table class="btl-table" style="min-width:0"><thead><tr><th>Tài khoản</th><th>Loại</th><th class="num">Số dư</th></tr></thead><tbody>${accounts.map((a) => `<tr><td>${esc(a.code)} · ${esc(a.name)}</td><td class="btl-small">${esc(a.type)}</td><td class="num">${fmt(Math.abs(bal[a.code] || 0), 0)}</td></tr>`).join("")}</tbody></table></div></div></div><div class="btl-note" style="margin-top:14px">Tổng Nợ = Tổng Có = ${fmt(debitTotal, 0)} · Bảng cân đối tạm thời ${debitTotal === creditTotal ? "cân đối" : "đang lệch"}.</div></div>`;
      $("#btlLabControls").innerHTML = `<div class="btl-kicker">SỔ NHẬT KÝ</div><h4 class="btl-h3">Ghi bút toán mới</h4><form class="btl-form" id="btlLedgerForm" style="margin-top:10px"><label>Diễn giải<input class="btl-input" name="desc" required maxlength="70" placeholder="Mua vật liệu trả tiền mặt"></label><label>Tài khoản Nợ<select class="btl-select" name="debit">${accounts.map((a) => `<option value="${esc(a.code)}">${esc(a.code)} · ${esc(a.name)}</option>`).join("")}</select></label><label>Tài khoản Có<select class="btl-select" name="credit">${accounts.map((a) => `<option value="${esc(a.code)}">${esc(a.code)} · ${esc(a.name)}</option>`).join("")}</select></label><label>Số tiền<input class="btl-input" name="amount" type="number" min="1" required value="1000000"></label><button class="btl-btn small primary" type="submit">Ghi sổ</button></form><button class="btl-btn small" id="btlLedgerReset" type="button" style="margin-top:10px">${icon("reset")} Xóa bút toán tự thêm</button><p class="btl-lab-note">${esc(lab.note || "")}</p>`;
      $("#btlLedgerForm").addEventListener("submit", (e) => {
        e.preventDefault(); const f = new FormData(e.target);
        if (f.get("debit") === f.get("credit")) { toast("Tài khoản Nợ và Có phải khác nhau"); return; }
        entries.push({ desc: String(f.get("desc")), debit: f.get("debit"), credit: f.get("credit"), amount: Number(f.get("amount")) }); draw(); toast("Đã ghi bút toán");
      });
      $("#btlLedgerReset").addEventListener("click", () => { ui.ledgerEntries = (lab.entries || []).map((e) => Object.assign({}, e)); draw(); });
    }
    draw();
  }

  function labCode(lab) {
    const steps = lab.steps || [];
    ui.codeStep = clamp(ui.codeStep, 0, Math.max(0, steps.length - 1));
    const st = steps[ui.codeStep] || {};
    const lines = lab.lines || [];
    const code = lines.map((l, i) => `<div class="ln ${st.line === i + 1 ? "hot" : ""}"><em>${i + 1}</em><span>${esc(l)}</span></div>`).join("");
    const vars = Object.entries(st.vars || {}).map(([k, v]) => `<div class="btl-var"><b>${esc(k)}</b> = ${esc(v)}</div>`).join("");
    $("#btlLabCanvas").innerHTML = `<div style="width:100%;padding:4px"><div class="btl-code">${code}</div><div style="margin-top:14px"><div class="btl-kicker">BIẾN &amp; KẾT QUẢ</div><div class="btl-vars" style="margin-top:8px">${vars || '<span class="btl-small btl-muted">Chưa có biến</span>'}</div>${st.output ? `<div class="btl-note" style="margin-top:10px"><b>Xuất:</b> ${esc(st.output)}</div>` : ""}</div></div>`;
    $("#btlLabControls").innerHTML = `<div class="btl-kicker">CHẠY TỪNG BƯỚC</div><h4 class="btl-h3">${esc(lab.title)}</h4><p class="btl-small btl-muted" style="margin-top:6px">${esc(lab.controlNote || "Bấm Tiếp để trace luồng thực thi.")}</p><div class="btl-readout" style="margin-top:10px"><span>Dòng đang chạy</span><b>${st.line || "—"}</b></div><div class="btl-readout"><span>Bước</span><b>${ui.codeStep + 1}/${steps.length}</b></div><div class="btl-row" style="margin-top:10px"><button class="btl-btn small" id="btlCodePrev" ${ui.codeStep === 0 ? "disabled" : ""}>${icon("back")}</button><button class="btl-btn small primary" id="btlCodeNext" ${ui.codeStep === steps.length - 1 ? "disabled" : ""}>Tiếp ${icon("arrow")}</button></div>${lab.tests ? `<h4 class="btl-h3" style="font-size:13px;margin-top:16px">Ca kiểm thử</h4><div class="btl-stack" style="margin-top:8px">${lab.tests.map((t) => `<div class="btl-readout"><span>${esc(t.input)}</span><b style="color:${t.pass ? "var(--ok)" : "var(--bad)"}">${t.pass ? "Đạt" : "Lỗi"}</b></div>`).join("")}</div>` : ""}<p class="btl-lab-note">${esc(lab.note || "")}</p>`;
    $("#btlCodePrev").addEventListener("click", () => { ui.codeStep--; labCode(lab); });
    $("#btlCodeNext").addEventListener("click", () => { ui.codeStep++; labCode(lab); });
  }

  function labSql(lab) {
    const queries = lab.queries || [];
    ui.sqlIndex = ui.sqlIndex || 0;
    const q = queries[ui.sqlIndex] || {};
    const rows = (q.result && q.result.rows) || [];
    const cols = (q.result && q.result.cols) || [];
    $("#btlLabCanvas").innerHTML = `<div style="width:100%;padding:4px"><div class="btl-row" style="margin-bottom:10px">${queries.map((x, i) => `<button class="btl-preset ${i === ui.sqlIndex ? "is-on" : ""}" data-sql="${i}" type="button">${esc(x.label || "Truy vấn " + (i + 1))}</button>`).join("")}</div><div class="btl-code"><div class="ln"><em>SQL</em><span>${esc(q.sql || "")}</span></div></div><div class="btl-note" style="margin-top:12px">${esc(q.explain || "")}</div><div class="btl-table-wrap" style="margin-top:14px"><table class="btl-table"><thead><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="${cols.length || 1}" class="btl-empty">Không có dòng dữ liệu</td></tr>`}</tbody></table></div><p class="btl-small btl-muted" style="margin-top:8px">${rows.length} dòng trả về.</p></div>`;
    $("#btlLabControls").innerHTML = `<div class="btl-kicker">SQL PLAYGROUND</div><h4 class="btl-h3">${esc(lab.title)}</h4><p class="btl-small btl-muted" style="margin-top:6px">${esc(lab.controlNote || "Chọn một truy vấn mẫu để xem kết quả và giải thích.")}</p><div class="btl-readout" style="margin-top:12px"><span>Truy vấn</span><b>${ui.sqlIndex + 1}/${queries.length}</b></div><div class="btl-readout"><span>Số dòng</span><b>${rows.length}</b></div><p class="btl-lab-note">${esc(lab.note || "")}</p>`;
    $$("[data-sql]").forEach((b) => b.addEventListener("click", () => { ui.sqlIndex = Number(b.dataset.sql); labSql(lab); }));
  }

  function labCrypto(lab) {
    const txt = ui.cryptoText != null ? ui.cryptoText : (lab.sample || "Học an toàn thông tin");
    const shift = ui.cryptoShift != null ? ui.cryptoShift : 3;
    const caesar = (s, k) => s.replace(/[a-zA-Z]/g, (ch) => { const base = ch <= "Z" ? 65 : 97; return String.fromCharCode((ch.charCodeAt(0) - base + k + 26) % 26 + base); });
    const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16).padStart(8, "0"); };
    const strength = (s) => { let sc = 0; if (s.length >= 8) sc += 1; if (s.length >= 12) sc += 1; if (/[A-Z]/.test(s) && /[a-z]/.test(s)) sc += 1; if (/[0-9]/.test(s)) sc += 1; if (/[^A-Za-z0-9]/.test(s)) sc += 1; return Math.min(4, sc); };
    const pw = ui.password || "MatKhau@2026";
    const score = strength(pw);
    const labels = ["Rất yếu", "Yếu", "Trung bình", "Mạnh", "Rất mạnh"];
    $("#btlLabCanvas").innerHTML = `<div style="width:100%;padding:4px" class="btl-stack"><div><div class="btl-kicker">MÃ HÓA CAESAR</div><div class="btl-row" style="margin-top:8px"><input class="btl-input" id="btlCryptoInput" value="${esc(txt)}" style="flex:1" maxlength="80"><input class="btl-input" id="btlCryptoShift" type="number" min="1" max="25" value="${shift}" style="width:70px"></div><div class="btl-note" style="margin-top:10px;font-family:var(--font-mono)">${esc(caesar(txt, shift))}</div><div class="btl-small btl-muted" style="margin-top:6px">Băm mô phỏng: <b style="font-family:var(--font-mono)">${hash(txt)}</b></div></div><div><div class="btl-kicker">ĐỘ MẠNH MẬT KHẨU</div><div class="btl-row" style="margin-top:8px"><input class="btl-input" id="btlPwInput" value="${esc(pw)}" style="flex:1" maxlength="60"><span class="btl-chip ${score >= 3 ? "ok" : "warn"}">${labels[score]}</span></div><div class="btl-bar" style="margin-top:10px"><span style="width:${score / 4 * 100}%"></span></div></div></div>`;
    $("#btlLabControls").innerHTML = `<div class="btl-kicker">PHÒNG LAB MÃ HÓA</div><h4 class="btl-h3">${esc(lab.title)}</h4><p class="btl-small btl-muted" style="margin-top:6px">${esc(lab.controlNote || "Thử mã hóa một câu và kiểm tra độ mạnh mật khẩu.")}</p><div class="btl-readout" style="margin-top:12px"><span>Ký tự đầu vào</span><b>${txt.length}</b></div><div class="btl-readout"><span>Độ mạnh</span><b>${labels[score]}</b></div><p class="btl-lab-note">${esc(lab.note || "")}</p>`;
    $("#btlCryptoInput").addEventListener("change", (e) => { ui.cryptoText = e.target.value; labCrypto(lab); });
    $("#btlCryptoShift").addEventListener("change", (e) => { ui.cryptoShift = clamp(Number(e.target.value) || 1, 1, 25); labCrypto(lab); });
    $("#btlPwInput").addEventListener("change", (e) => { ui.password = e.target.value; labCrypto(lab); });
  }

  function labChart(lab) {
    const labels = lab.labels || [];
    const series = lab.series || [];
    const points = ui.chartPoints || (ui.chartPoints = series.map((s) => s.data.slice()));
    const W = 600, H = 300, padL = 42, padB = 28;
    const all = points.flat();
    const max = Math.max.apply(null, all.concat([1])) * 1.15;
    const min = Math.min.apply(null, all.concat([0]));
    const mapX = (i) => padL + i / Math.max(labels.length - 1, 1) * (W - padL - 16);
    const mapY = (v) => H - padB - (v - min) / (max - min || 1) * (H - padB - 18);
    let grid = "";
    for (let i = 0; i <= 4; i++) { const y = min + (max - min) * i / 4; grid += `<line x1="${padL}" y1="${mapY(y)}" x2="${W - 16}" y2="${mapY(y)}" stroke="currentColor" stroke-opacity=".1"/><text x="8" y="${mapY(y) + 3}" font-size="9" fill="currentColor" opacity=".5">${fmt(y, 0)}</text>`; }
    const paths = points.map((data, si) => {
      if (lab.mode === "bar") return data.map((v, i) => `<rect x="${mapX(i) - 9}" y="${mapY(v)}" width="18" height="${Math.max(1, mapY(0) - mapY(v))}" rx="4" fill="${esc(series[si].color || "var(--a)")}" opacity=".78"/>`).join("");
      return `<path d="${data.map((v, i) => (i ? "L" : "M") + mapX(i).toFixed(1) + " " + mapY(v).toFixed(1)).join(" ")}" fill="none" stroke="${esc(series[si].color || "var(--a)")}" stroke-width="2.6" stroke-linecap="round"/>` + data.map((v, i) => `<circle cx="${mapX(i)}" cy="${mapY(v)}" r="3" fill="${esc(series[si].color || "var(--a)")}"/>`).join("");
    }).join("");
    $("#btlLabCanvas").innerHTML = `<div style="width:100%;padding:4px"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ dữ liệu">${grid}${paths}${labels.map((l, i) => `<text x="${mapX(i)}" y="${H - 8}" text-anchor="middle" font-size="9" fill="currentColor" opacity=".55">${esc(l)}</text>`).join("")}</svg><div class="btl-row" style="margin-top:6px">${series.map((s) => `<span class="btl-tag" style="border-left:3px solid ${esc(s.color || "var(--a)")}">${esc(s.label)}</span>`).join("")}</div></div>`;
    $("#btlLabControls").innerHTML = `<div class="btl-kicker">DỮ LIỆU</div><h4 class="btl-h3">${esc(lab.title)}</h4><p class="btl-small btl-muted" style="margin-top:6px">${esc(lab.controlNote || "")}</p>${lab.add ? `<form class="btl-form" id="btlChartForm" style="margin-top:12px"><label>${esc(lab.add.label || "Thêm số liệu")}<input class="btl-input" name="value" type="number" min="${lab.add.min || 0}" max="${lab.add.max || 200}" required></label><button class="btl-btn small primary" type="submit">Thêm điểm</button></form>` : ""}<div class="btl-readout" style="margin-top:12px"><span>Điểm dữ liệu</span><b>${labels.length}</b></div><div class="btl-readout"><span>Cao nhất</span><b>${fmt(Math.max.apply(null, all), 1)}</b></div><div class="btl-readout"><span>Thấp nhất</span><b>${fmt(Math.min.apply(null, all), 1)}</b></div><p class="btl-lab-note">${esc(lab.note || "")}</p>`;
    if (lab.add) $("#btlChartForm").addEventListener("submit", (e) => {
      e.preventDefault(); const v = Number(new FormData(e.target).get("value"));
      series.forEach((s, i) => { points[i].push(v); }); labels.push("M" + labels.length); labChart(lab); toast("Đã thêm điểm dữ liệu");
    });
  }

  function labPiano(lab) {
    if (!ui.audio) { try { ui.audio = new (window.AudioContext || window.webkitAudioContext)(); } catch (err) { ui.audio = null; } }
    const notes = lab.notes || ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"];
    const freq = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88, C5: 523.25, "C#4": 277.18, "D#4": 311.13, "F#4": 369.99, "G#4": 415.3, "A#4": 466.16 };
    function play(n) {
      if (!ui.audio) return;
      const o = ui.audio.createOscillator(), g = ui.audio.createGain();
      o.type = lab.timbre || "sine"; o.frequency.value = freq[n] || 440;
      g.gain.setValueAtTime(.0001, ui.audio.currentTime); g.gain.exponentialRampToValueAtTime(.24, ui.audio.currentTime + .02); g.gain.exponentialRampToValueAtTime(.0001, ui.audio.currentTime + .55);
      o.connect(g).connect(ui.audio.destination); o.start(); o.stop(ui.audio.currentTime + .6);
      const el = $('[data-note="' + n + '"]'); if (el) { el.classList.add("is-play"); setTimeout(() => el.classList.remove("is-play"), 180); }
    }
    const melody = lab.melody || [];
    $("#btlLabCanvas").innerHTML = `<div style="width:100%;padding:8px"><div class="btl-piano"><div class="btl-keys">${notes.map((n) => `<button class="btl-key ${n.includes("#") ? "black" : ""}" data-note="${esc(n)}" type="button">${esc(n)}</button>`).join("")}</div><div class="btl-sheet" id="btlSheet">${esc(lab.sheetText || "Nhấn phím để nghe và ghi tên nốt.")}</div></div></div>`;
    $("#btlLabControls").innerHTML = `<div class="btl-kicker">PIANO TƯƠNG TÁC</div><h4 class="btl-h3">${esc(lab.title)}</h4><p class="btl-small btl-muted" style="margin-top:6px">${esc(lab.controlNote || "Nhấn phím để nghe cao độ. Âm thanh do trình duyệt tổng hợp.")}</p><button class="btl-btn small primary" id="btlPlayMelody" type="button" style="margin-top:12px">${icon("play")} Phát giai điệu mẫu</button><button class="btl-btn small" id="btlMetronome" type="button" style="margin-top:6px">Bật nhịp 80 BPM</button><div class="btl-readout" style="margin-top:12px"><span>Số phím</span><b>${notes.length}</b></div><p class="btl-lab-note">${esc(lab.note || "")}</p>`;
    $$("[data-note]").forEach((b) => b.addEventListener("click", () => { play(b.dataset.note); ui.lastNote = b.dataset.note; const sh = $("#btlSheet"); if (sh) sh.innerHTML = "Nốt vừa chơi: <b>" + esc(b.dataset.note) + "</b>"; }));
    $("#btlPlayMelody").addEventListener("click", () => { let t = 0; melody.forEach((n) => { setTimeout(() => { play(typeof n === "string" ? n : n.note); const sh = $("#btlSheet"); if (sh) sh.innerHTML = "Đang phát: <b>" + esc(typeof n === "string" ? n : n.note) + "</b>"; }, t); t += (typeof n === "string" ? 450 : (n.beat || 1) * 420); }); });
    let metro = null;
    $("#btlMetronome").addEventListener("click", (e) => {
      if (metro) { clearInterval(metro); metro = null; e.target.textContent = "Bật nhịp 80 BPM"; return; }
      e.target.textContent = "Tắt nhịp"; let beat = 0;
      metro = setInterval(() => { play(beat % 4 === 0 ? "C5" : "G4"); beat++; }, 750);
    });
  }

  function labPaint(lab) {
    const W = 660, H = 400;
    const wrap = document.createElement("div");
    wrap.style.cssText = "position:relative;width:100%;max-width:660px;aspect-ratio:660/400;border-radius:12px;overflow:hidden;background:#fffdf8";
    const c = document.createElement("canvas"); c.width = W; c.height = H; c.style.cssText = "position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair";
    const over = document.createElement("canvas"); over.width = W; over.height = H; over.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
    wrap.appendChild(c); wrap.appendChild(over);
    $("#btlLabCanvas").appendChild(wrap);
    const ctx = c.getContext("2d"), octx = over.getContext("2d");
    ctx.fillStyle = "#fffdf8"; ctx.fillRect(0, 0, W, H);
    let drawing = false, color = ui.paintColor || "#1f2937", size = ui.paintSize || 4;
    let guide = ui.paintGuide || "thirds";
    function guides() {
      octx.clearRect(0, 0, W, H);
      octx.save(); octx.strokeStyle = "rgba(239,68,68,.42)"; octx.lineWidth = 1; octx.setLineDash([5, 5]);
      if (guide === "thirds") {
        [W / 3, W * 2 / 3].forEach((x) => { octx.beginPath(); octx.moveTo(x, 0); octx.lineTo(x, H); octx.stroke(); });
        [H / 3, H * 2 / 3].forEach((y) => { octx.beginPath(); octx.moveTo(0, y); octx.lineTo(W, y); octx.stroke(); });
      }
      if (guide === "grid") { for (let x = 0; x < W; x += 33) { octx.beginPath(); octx.moveTo(x, 0); octx.lineTo(x, H); octx.stroke(); } for (let y = 0; y < H; y += 33) { octx.beginPath(); octx.moveTo(0, y); octx.lineTo(W, y); octx.stroke(); } }
      if (guide === "diagonal") { octx.beginPath(); octx.moveTo(0, 0); octx.lineTo(W, H); octx.moveTo(W, 0); octx.lineTo(0, H); octx.stroke(); }
      octx.restore();
    }
    function pos(e) { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; }
    c.addEventListener("pointerdown", (e) => { drawing = true; c.setPointerCapture(e.pointerId); const [x, y] = pos(e); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + .01, y); ctx.strokeStyle = color; ctx.lineWidth = size; ctx.lineCap = "round"; ctx.stroke(); });
    c.addEventListener("pointermove", (e) => { if (!drawing) return; const [x, y] = pos(e); ctx.strokeStyle = color; ctx.lineWidth = size; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineTo(x, y); ctx.stroke(); });
    c.addEventListener("pointerup", () => { drawing = false; });
    guides();
    $("#btlLabControls").innerHTML = `<div class="btl-kicker">CANVAS VẼ</div><h4 class="btl-h3">${esc(lab.title)}</h4><p class="btl-small btl-muted" style="margin-top:6px">${esc(lab.controlNote || "Chọn màu, cỡ cọ và lớp hướng dẫn bố cục.")}</p><div class="btl-form" style="margin-top:12px"><label>Màu<select class="btl-select" id="btlPaintColor">${["#1f2937", "#dc2626", "#ea580c", "#ca8a04", "#16a34a", "#0891b2", "#2563eb", "#7c3aed", "#db2777", "#f8fafc"].map((x) => `<option value="${x}" ${x === color ? "selected" : ""}>${x}</option>`).join("")}</select></label><label>Cỡ cọ<input class="btl-input" id="btlPaintSize" type="range" min="1" max="30" value="${size}"></label><label>Lớp hướng dẫn<select class="btl-select" id="btlPaintGuide"><option value="thirds" ${guide === "thirds" ? "selected" : ""}>Quy tắc một phần ba</option><option value="grid" ${guide === "grid" ? "selected" : ""}>Lưới ô vuông</option><option value="diagonal" ${guide === "diagonal" ? "selected" : ""}>Đường chéo</option><option value="none" ${guide === "none" ? "selected" : ""}>Không hiện</option></select></label></div><div class="btl-row" style="margin-top:10px"><button class="btl-btn small" id="btlPaintClear" type="button">Xóa tranh</button><button class="btl-btn small" id="btlPaintSave" type="button">Lưu ảnh</button></div><p class="btl-lab-note">${esc(lab.note || "")}</p>`;
    $("#btlPaintColor").addEventListener("change", (e) => { color = e.target.value; });
    $("#btlPaintSize").addEventListener("input", (e) => { size = Number(e.target.value); });
    $("#btlPaintGuide").addEventListener("change", (e) => { guide = e.target.value; guides(); });
    $("#btlPaintClear").addEventListener("click", () => { ctx.fillStyle = "#fffdf8"; ctx.fillRect(0, 0, W, H); guides(); });
    $("#btlPaintSave").addEventListener("click", () => {
      const out = document.createElement("canvas"); out.width = W; out.height = H;
      const octx2 = out.getContext("2d"); octx2.drawImage(c, 0, 0); octx2.drawImage(over, 0, 0);
      const a = document.createElement("a"); a.href = out.toDataURL("image/png"); a.download = D.id + "-tranh.png"; a.click(); toast("Đã lưu ảnh");
    });
    labStatus("Vẽ bằng chuột hoặc cảm ứng");
  }

  function labCalendar(lab) {
    const crops = lab.crops || [];
    const months = ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"];
    const pick = ui.calPick || 0;
    $("#btlLabCanvas").innerHTML = `<div style="width:100%;overflow-x:auto"><div style="min-width:640px"><div class="btl-calendar" style="margin-bottom:4px">${months.map((m) => `<div class="btl-cal-cell" style="min-height:20px;border:0;background:transparent;text-align:center"><b>${m}</b></div>`).join("")}</div>${crops.map((c, ci) => `<div class="btl-calendar" style="margin-bottom:4px">${months.map((m, mi) => { const act = (c.months || {})[mi + 1]; return `<div class="btl-cal-cell" data-cal="${ci}:${mi + 1}" title="${esc(act || "")}"><span style="background:${esc(c.color || "var(--a)")};opacity:${act ? 1 : 0}">${esc(act || "")}</span></div>`; }).join("")}</div>`).join("")}</div></div>`;
    const c = crops[pick] || {};
    $("#btlLabControls").innerHTML = `<div class="btl-kicker">LỊCH MÙA VỤ</div><h4 class="btl-h3">${esc(c.name || "Chọn một cây trồng")}</h4><p class="btl-small btl-muted" style="margin-top:6px">${esc(c.note || lab.controlNote || "Nhấn vào ô tháng để xem hoạt động.")}</p><div class="btl-readout" style="margin-top:12px"><span>Giai đoạn</span><b>${esc(c.stage || "—")}</b></div><div class="btl-readout"><span>Thời vụ</span><b>${esc(c.season || "—")}</b></div><div class="btl-stack" style="margin-top:12px">${crops.map((x, i) => `<button class="btl-preset" type="button" data-crop="${i}" style="text-align:left">${esc(x.name)}</button>`).join("")}</div><p class="btl-lab-note">${esc(lab.note || "")}</p>`;
    $$("[data-crop]").forEach((b) => b.addEventListener("click", () => { ui.calPick = Number(b.dataset.crop); labCalendar(lab); }));
    $$("[data-cal]").forEach((cell) => cell.addEventListener("click", () => { const [ci, m] = cell.dataset.cal.split(":"); const crop = crops[ci]; const act = (crop.months || {})[m]; toast(act ? `${crop.name} · tháng ${m}: ${act}` : `${crop.name} · tháng ${m}: không có hoạt động`); }));
  }

  function labTree(lab) {
    const nodes = lab.nodes || {};
    const cur = nodes[ui.tree] || nodes[lab.start] || {};
    const isResult = cur.result;
    const path = ui.treePath || [];
    $("#btlLabCanvas").innerHTML = `<div style="width:100%;padding:6px"><div class="btl-tree"><div class="btl-kicker">${isResult ? "KẾT LUẬN" : "CÂU HỎI " + (path.length + 1)}</div><div class="btl-step-panel" style="min-height:170px"><div class="btl-tree-q">${esc(cur.q || cur.title || "")}</div>${cur.body ? `<p style="margin-top:10px">${esc(cur.body)}</p>` : ""}${cur.explain ? `<div class="btl-note" style="margin-top:12px">${esc(cur.explain)}</div>` : ""}${isResult ? "" : `<div class="btl-tree-opts" style="margin-top:16px"><button class="btl-btn small primary" data-tree="${esc(cur.yes)}" type="button">${esc(cur.yesLabel || "Có")}</button><button class="btl-btn small" data-tree="${esc(cur.no)}" type="button">${esc(cur.noLabel || "Không")}</button></div>`}</div><div class="btl-row" style="margin-top:10px"><button class="btl-btn small" id="btlTreeReset" type="button">${icon("reset")} Làm lại từ đầu</button><span class="btl-small btl-muted">Đã đi ${path.length} nhánh</span></div></div></div>`;
    $("#btlLabControls").innerHTML = `<div class="btl-kicker">CÂY QUYẾT ĐỊNH</div><h4 class="btl-h3">${esc(lab.title)}</h4><p class="btl-small btl-muted" style="margin-top:6px">${esc(lab.controlNote || "Trả lời từng câu để đi đến kết luận.")}</p><div class="btl-readout" style="margin-top:12px"><span>Nhánh đã chọn</span><b>${path.length}</b></div><div class="btl-readout"><span>Trạng thái</span><b>${isResult ? "Có kết luận" : "Đang hỏi"}</b></div><p class="btl-lab-note">${esc(lab.note || "")}</p>`;
    $$("[data-tree]").forEach((b) => b.addEventListener("click", () => { ui.tree = b.dataset.tree; path.push(b.dataset.tree); labTree(lab); }));
    $("#btlTreeReset").addEventListener("click", () => { ui.tree = lab.start || Object.keys(nodes)[0]; ui.treePath = []; labTree(lab); });
  }

  function labDialogue(lab) {
    const steps = lab.steps || [];
    ui.dialogueStep = clamp(ui.dialogueStep, 0, Math.max(steps.length - 1, 0));
    const s = steps[ui.dialogueStep] || {};
    $("#btlLabCanvas").innerHTML = `<div style="width:100%;padding:8px"><div class="btl-stack"><div class="btl-note" style="background:var(--panel-2)"><b>${esc(s.speaker || "Đối tác")}:</b> ${esc(s.line || "")}</div><div class="btl-small btl-muted">Chọn câu trả lời phù hợp:</div><div class="btl-stack">${(s.options || []).map((o, i) => `<button class="btl-opt" data-dlg="${i}" type="button">${esc(o.text)}</button>`).join("")}</div><div id="btlDlgFeedback"></div></div></div>`;
    $("#btlLabControls").innerHTML = `<div class="btl-kicker">HỘI THOẠI</div><h4 class="btl-h3">${esc(lab.title)}</h4><p class="btl-small btl-muted" style="margin-top:6px">${esc(lab.controlNote || "")}</p><div class="btl-readout" style="margin-top:12px"><span>Lượt</span><b>${ui.dialogueStep + 1}/${steps.length}</b></div><p class="btl-lab-note">${esc(lab.note || "")}</p>`;
    $$("[data-dlg]").forEach((b) => b.addEventListener("click", () => {
      const o = s.options[Number(b.dataset.dlg)];
      const fb = $("#btlDlgFeedback");
      fb.innerHTML = `<div class="btl-note" style="margin-top:10px">${esc(o.feedback || (o.correct ? "Chính xác." : "Thử lại."))}</div>`;
      if (o.correct) setTimeout(() => {
        if (route.name !== "lab" || !$("#btlLabCanvas")) return;
        if (ui.dialogueStep < steps.length - 1) { ui.dialogueStep++; labDialogue(lab); } else toast("Hoàn thành hội thoại mẫu");
      }, 900);
    }));
  }

  function labBuilder(lab) {
    const sections = lab.sections || [];
    const draft = ui.builderDraft || (ui.builderDraft = {});
    const checked = ui.builderChecks || (ui.builderChecks = {});
    $("#btlLabCanvas").innerHTML = `<div style="width:100%;padding:4px" class="btl-stack">${sections.map((s, i) => `<label class="btl-form"><span style="font-size:12.5px;font-weight:600">${esc(s.title)}</span><span class="btl-small btl-muted">${esc(s.prompt || "")}</span><textarea class="btl-textarea" data-builder="${i}" placeholder="${esc(s.placeholder || "")}">${esc(draft[i] || "")}</textarea></label>`).join("")}<div class="btl-row"><button class="btl-btn small primary" id="btlBuilderSave" type="button">Lưu bản nháp</button><button class="btl-btn small" id="btlBuilderSample" type="button">Điền bản mẫu</button></div></div>`;
    $("#btlLabControls").innerHTML = `<div class="btl-kicker">STUDIO</div><h4 class="btl-h3">${esc(lab.title)}</h4><p class="btl-small btl-muted" style="margin-top:6px">${esc(lab.controlNote || "")}</p><div class="btl-stack" style="margin-top:12px">${(lab.criteria || []).map((c, i) => `<label class="btl-check"><input type="checkbox" data-crit="${i}" ${checked[i] ? "checked" : ""}>${esc(c)}</label>`).join("")}</div><div class="btl-readout" style="margin-top:12px"><span>Tiêu chí đạt</span><b>${Object.keys(checked).filter((k) => checked[k]).length}/${(lab.criteria || []).length}</b></div><p class="btl-lab-note">${esc(lab.note || "")}</p>`;
    $$("[data-builder]").forEach((t) => t.addEventListener("input", () => { draft[t.dataset.builder] = t.value; }));
    $$("[data-crit]").forEach((c) => c.addEventListener("change", () => { checked[c.dataset.crit] = c.checked; labBuilder(lab); }));
    $("#btlBuilderSave").addEventListener("click", () => { ui.savedBuilder = Object.assign({}, draft); toast("Đã lưu bản nháp trên phiên này"); });
    $("#btlBuilderSample").addEventListener("click", () => { (lab.sample || []).forEach((v, i) => { draft[i] = v; }); labBuilder(lab); toast("Đã điền bản mẫu"); });
  }

  /* ---------------- mount ---------------- */
  function mountPage() {
    applyIdentity();
    shell();
    mountThemeEvents();
    window.addEventListener("hashchange", render);
    render();
  }
  window.BTL36Studio = {
    mount(data) {
      if (!data) { console.error("BTL36Studio: thiếu BTL_DATA"); return; }
      D = data;
      D.teacher = D.teacher || { students: [], submissions: [] };
      KEY = "btl36." + D.id + ".v1";
      const q = new URLSearchParams(location.search);
      if (q.get("reset") === "1") { try { localStorage.removeItem(KEY); } catch (err) { } }
      initStore();
      if (store.theme == null) store.theme = "";
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountPage);
      else mountPage();
    },
    go
  };
})();
