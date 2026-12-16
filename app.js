// hr.superayiq.uz — путь кандидата: анкета → 3 урока → 20 ситуаций → контакты.
// Баллы считает сервер (функция hr-test): сайт отправляет только выбранные варианты и время ответов.
(function () {
  const CONFIG = {
    api: "https://uzivivmrixstxjvzkksz.supabase.co/functions/v1/hr-test",
    pixelId: "1904051207620596", // набор данных Meta «SUPER AYIQ HR — hr.superayiq.uz»; пусто — пиксель не загружается
    privacyUrl: "https://crm.superayiq.uz/maxfiylik-siyosati.html",
    instagramUrl: "https://www.instagram.com/superayiq/",
    storeKey: "superayiq-hr-v1"
  };
  const C = window.HR_CONTENT;
  const TR = window.HR_TRANSLIT;
  const root = document.getElementById("app");
  const now = () => Date.now();

  // ---------- состояние ----------
  const fresh = () => ({
    step: "welcome", a: 0, answers: {}, stopReason: null, l: 0, lessonMs: [0, 0, 0], q: 0, test: [], order: {},
    contact: { name: "", phone: "", time: "", consent: false }, started: 0, sid: Math.random().toString(36).slice(2, 10),
    script: "latn", src: readSource(), done: false, doneName: ""
  });
  let S = load() || fresh();
  let enteredAt = now(); // когда открыт текущий экран (урок, вопрос)
  let busy = false;

  function readSource() {
    try {
      const p = new URLSearchParams(location.search);
      const src = {};
      ["utm_source", "utm_medium", "utm_campaign", "utm_content", "fbclid", "ref"].forEach((k) => { const v = p.get(k); if (v) src[k] = v.slice(0, 120); });
      return src;
    } catch { return {}; }
  }
  function load() {
    try { const raw = localStorage.getItem(CONFIG.storeKey); return raw ? JSON.parse(raw) : null; } catch { return null; }
  }
  function save() {
    try { localStorage.setItem(CONFIG.storeKey, JSON.stringify(S)); } catch { /* приватный режим — работаем без сохранения */ }
  }

  // ---------- текст ----------
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  const T = (text) => (S.script === "cyrl" ? TR.toCyrillic(text) : String(text ?? ""));
  const H = (text) => esc(T(text));
  const fill = (text, vars) => String(text).replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ""));

  // ---------- пиксель Meta ----------
  function pixel(event, params) {
    if (!CONFIG.pixelId) return;
    try { window.fbq && window.fbq("track", event, params || {}); } catch { /* пиксель не должен ломать сайт */ }
  }
  function loadPixel() {
    if (!CONFIG.pixelId) return;
    /* eslint-disable */
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    /* eslint-enable */
    window.fbq("init", CONFIG.pixelId);
    window.fbq("track", "PageView");
  }

  // ---------- каркас ----------
  const LEVEL_OF = { welcome: -1, anketa: 0, stop: 0, lessons: 1, testIntro: 2, test: 2, contact: 3, done: 4 };
  function header() {
    return '<header class="top"><img class="wordmark" src="img/wordmark-light.svg" alt="SUPER AYIQ" width="132" height="25">' +
      '<div class="script" role="group" aria-label="Alifbo">' +
      '<button type="button" data-script="latn" class="' + (S.script === "latn" ? "on" : "") + '" aria-pressed="' + (S.script === "latn") + '">Lotin</button>' +
      '<button type="button" data-script="cyrl" class="' + (S.script === "cyrl" ? "on" : "") + '" aria-pressed="' + (S.script === "cyrl") + '">Кирилл</button></div></header>';
  }
  function path() {
    const cur = LEVEL_OF[S.step];
    if (cur < 0) return "";
    return '<ol class="path" aria-label="' + H(fill(C.ui.stage, { n: Math.min(cur + 1, 4) })) + '">' + C.ui.levels.map((name, i) => {
      const state = i < cur ? "done" : i === cur ? "now" : "next";
      return '<li class="' + state + '"><span class="dot" aria-hidden="true">' + (i < cur ? "✓" : i + 1) + '</span><span class="name">' + H(name) + "</span></li>";
    }).join("") + "</ol>";
  }
  function footer() {
    return '<footer class="foot"><a href="' + CONFIG.privacyUrl + '" target="_blank" rel="noopener">' + H(C.ui.privacy) + "</a><span>" + H(C.ui.footer) + "</span></footer>";
  }
  function paint(body) {
    root.innerHTML = header() + path() + '<main class="card" id="main" tabindex="-1">' + body + "</main>" + footer();
    enteredAt = now();
    busy = false;
    const main = document.getElementById("main");
    if (main && document.activeElement !== main) main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  function toast(text) {
    const el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    el.innerHTML = '<span class="star" aria-hidden="true">★</span><span><b>' + H(C.ui.achievement) + "</b><br>" + H(text) + "</span>";
    document.body.appendChild(el);
    setTimeout(() => el.classList.add("show"), 20);
    setTimeout(() => { el.classList.remove("show"); setTimeout(() => el.remove(), 400); }, 2600);
  }

  // ---------- экраны ----------
  function render() {
    save();
    if (S.step === "welcome") return renderWelcome();
    if (S.step === "anketa") return renderAnketa();
    if (S.step === "stop") return renderStop();
    if (S.step === "lessons") return renderLesson();
    if (S.step === "testIntro") return renderTestIntro();
    if (S.step === "test") return renderQuestion();
    if (S.step === "contact") return renderContact();
    return renderDone();
  }

  function renderWelcome() {
    const w = C.welcome;
    paint('<figure class="hero"><img src="img/hero.jpg?v=2" alt="" width="768" height="768"></figure>' +
      '<p class="chip">' + H(C.ui.tag) + "</p><h1>" + H(w.title) + '</h1><p class="lead">' + H(w.lead) + "</p><p>" + H(w.intro) + "</p>" +
      '<ol class="steps">' + w.steps.map((s, i) => '<li><span class="num">' + (i + 1) + "</span><span><b>" + H(s.title) + "</b><br>" + H(s.text) + "</span></li>").join("") + "</ol>" +
      '<p class="note">' + H(w.note) + "</p>" +
      '<button type="button" class="btn primary" data-act="start">' + H(w.button) + "</button>");
  }

  function fieldDone(field) {
    const v = S.answers[field.id];
    return field.optional || (field.type === "text" ? String(v || "").trim().length >= 2 : !!v);
  }
  function renderAnketa() {
    const item = C.anketa[S.a];
    const total = C.anketa.length;
    const single = item.fields.length === 1 && item.fields[0].type === "choice";
    let html = '<p class="kicker">' + H(fill(C.ui.stage, { n: 1 })) + " · " + H(fill(C.ui.question, { n: S.a + 1, total })) + "</p>" +
      '<div class="bar"><i style="width:' + Math.round((S.a / total) * 100) + '%"></i></div><h2>' + H(item.title) + "</h2>";
    item.fields.forEach((f) => {
      if (f.label) html += '<p class="label">' + H(f.label) + "</p>";
      if (f.type === "choice") {
        html += '<div class="options' + (f.grid ? " grid" : "") + '">' + f.options.map((o) => {
          const on = S.answers[f.id] === o.id;
          return '<button type="button" class="opt' + (on ? " on" : "") + '" data-field="' + f.id + '" data-opt="' + o.id + '" aria-pressed="' + on + '">' + H(o.text) + "</button>";
        }).join("") + "</div>";
      } else {
        html += '<input class="text" type="text" data-text="' + f.id + '" maxlength="' + (f.max || 80) + '" placeholder="' + H(f.placeholder || "") + '" value="' + esc(S.answers[f.id] || "") + '" autocomplete="off">';
      }
    });
    html += '<p class="err" id="err" hidden></p><div class="nav">' +
      '<button type="button" class="btn ghost" data-act="back">' + H(C.ui.back) + "</button>" +
      (single ? "" : '<button type="button" class="btn primary" data-act="anketa-next">' + H(C.ui.next) + "</button>") + "</div>";
    paint(html);
  }
  function chooseAnketa(fieldId, optId) {
    const item = C.anketa[S.a];
    const field = item.fields.find((f) => f.id === fieldId);
    const opt = field && field.options.find((o) => o.id === optId);
    if (!opt) return;
    S.answers[fieldId] = optId;
    if (opt.stop) {
      S.stopReason = opt.stop;
      S.step = "stop";
      return render();
    }
    const single = item.fields.length === 1;
    if (single) {
      busy = true;
      document.querySelectorAll('[data-field="' + fieldId + '"]').forEach((b) => { const on = b.dataset.opt === optId; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
      save();
      setTimeout(nextAnketa, 260);
    } else {
      save();
      renderAnketa();
    }
  }
  function nextAnketa() {
    const item = C.anketa[S.a];
    const missing = item.fields.find((f) => !fieldDone(f));
    if (missing) {
      const err = document.getElementById("err");
      if (err) { err.textContent = T(missing.type === "text" ? C.ui.fillText : C.ui.pickOne); err.hidden = false; }
      busy = false;
      return;
    }
    if (S.a < C.anketa.length - 1) { S.a += 1; return render(); }
    S.step = "lessons";
    S.l = 0;
    render();
    toast(C.ui.achievements[0]);
  }

  function renderStop() {
    const st = C.stop;
    paint('<h2>' + H(st.title) + '</h2><p class="lead">' + H(fill(st.text, { reason: st.reasons[S.stopReason] || "" })) + "</p>" +
      '<div class="nav column"><button type="button" class="btn ghost" data-act="unstop">' + H(st.change) + "</button>" +
      '<a class="btn primary" href="' + CONFIG.instagramUrl + '" target="_blank" rel="noopener">' + H(st.instagram) + "</a></div>");
  }

  function renderLesson() {
    const ls = C.lessons[S.l];
    const total = C.lessons.length;
    const last = S.l === total - 1;
    let html = '<figure class="pic"><img src="' + ls.image + '" alt="" width="768" height="576"></figure>' +
      '<p class="kicker">' + H(fill(C.ui.stage, { n: 2 })) + " · " + H(fill(C.ui.lesson, { n: S.l + 1, total })) + "</p><h2>" + H(ls.title) + "</h2>";
    ls.blocks.forEach((b) => {
      html += '<section class="block"><h3>' + H(b.h) + "</h3>";
      if (b.p) html += "<p>" + H(b.p) + "</p>";
      if (b.list) html += '<ul class="list">' + b.list.map((x) => "<li>" + H(x) + "</li>").join("") + "</ul>";
      if (b.note) html += '<p class="small">' + H(b.note) + "</p>";
      html += "</section>";
    });
    html += '<aside class="keys"><b>' + H(C.ui.remember) + "</b><ul>" + ls.keys.map((k) => "<li>" + H(k) + "</li>").join("") + "</ul></aside>" +
      '<div class="nav"><button type="button" class="btn ghost" data-act="back">' + H(C.ui.back) + "</button>" +
      '<button type="button" class="btn primary" data-act="lesson-next">' + H(last ? C.lessonLast : C.lessonNext) + "</button></div>";
    paint(html);
  }
  function lessonTime() { S.lessonMs[S.l] = (S.lessonMs[S.l] || 0) + Math.min(now() - enteredAt, 30 * 60 * 1000); }

  function renderTestIntro() {
    const t = C.test;
    paint('<figure class="pic"><img src="' + t.image + '" alt="" width="768" height="576"></figure><p class="kicker">' + H(fill(C.ui.stage, { n: 3 })) + "</p>" +
      "<h2>" + H(t.title) + '</h2><p class="lead">' + H(t.intro) + "</p>" +
      '<button type="button" class="btn primary" data-act="test-start">' + H(t.button) + "</button>");
  }
  function shuffled(ids) {
    const a = ids.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function renderQuestion() {
    const qs = C.test.questions;
    const q = qs[S.q];
    if (!S.order[q.id]) { S.order[q.id] = shuffled(q.options.map((o) => o.id)); save(); }
    const byId = Object.fromEntries(q.options.map((o) => [o.id, o]));
    paint('<p class="kicker">' + H(fill(C.ui.stage, { n: 3 })) + " · " + H(fill(C.ui.situation, { n: S.q + 1, total: qs.length })) + "</p>" +
      '<div class="bar"><i style="width:' + Math.round((S.q / qs.length) * 100) + '%"></i></div>' +
      '<h2 class="situation">' + H(q.text) + '</h2><div class="options">' +
      S.order[q.id].map((id, i) => '<button type="button" class="opt answer" data-q="' + q.id + '" data-opt="' + id + '"><span class="letter" aria-hidden="true">' + "ABCD"[i] + "</span><span>" + H(byId[id].text) + "</span></button>").join("") +
      "</div>");
  }
  function answer(qid, optId, btn) {
    if (busy) return;
    const q = C.test.questions[S.q];
    if (!q || q.id !== qid) return;
    busy = true;
    S.test.push({ q: qid, o: optId, ms: Math.min(now() - enteredAt, 10 * 60 * 1000) });
    if (btn) btn.classList.add("on");
    save();
    setTimeout(() => {
      if (S.q < C.test.questions.length - 1) { S.q += 1; render(); return; }
      S.step = "contact";
      render();
      toast(C.ui.achievements[2]);
    }, 280);
  }

  function phoneDigits(v) {
    let d = String(v || "").replace(/\D/g, "");
    if (d.startsWith("998") && d.length > 9) d = d.slice(3);
    return d.slice(0, 9);
  }
  function phoneView(d) {
    const p = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean);
    return p.join(" ");
  }
  function renderContact() {
    const c = C.contact;
    paint('<p class="kicker">' + H(fill(C.ui.stage, { n: 4 })) + "</p><h2>" + H(c.title) + '</h2><p class="lead">' + H(c.lead) + "</p>" +
      '<label class="label" for="f-name">' + H(c.name) + '</label><input class="text" id="f-name" type="text" autocomplete="name" maxlength="80" placeholder="' + H(c.namePlaceholder) + '" value="' + esc(S.contact.name) + '">' +
      '<label class="label" for="f-phone">' + H(c.phone) + '</label><div class="phone"><span>+998</span><input class="text" id="f-phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="' + H(c.phonePlaceholder) + '" value="' + esc(phoneView(S.contact.phone)) + '"></div>' +
      '<p class="label">' + H(c.time) + '</p><div class="options grid">' + c.times.map((t) => '<button type="button" class="opt' + (S.contact.time === t.id ? " on" : "") + '" data-time="' + t.id + '" aria-pressed="' + (S.contact.time === t.id) + '">' + H(t.text) + "</button>").join("") + "</div>" +
      '<label class="consent"><input type="checkbox" id="f-consent"' + (S.contact.consent ? " checked" : "") + "><span>" + H(c.consent) + ' <a href="' + CONFIG.privacyUrl + '" target="_blank" rel="noopener">' + H(C.ui.privacy) + "</a></span></label>" +
      '<p class="err" id="err" hidden></p><button type="button" class="btn primary" data-act="submit">' + H(c.submit) + "</button>");
  }
  function showErr(text) {
    const err = document.getElementById("err");
    if (err) { err.textContent = T(text); err.hidden = false; err.scrollIntoView({ block: "center", behavior: "smooth" }); }
  }
  async function submit(btn) {
    if (busy) return;
    const c = C.contact;
    const name = String(document.getElementById("f-name").value || "").replace(/\s+/g, " ").trim();
    const phone = phoneDigits(document.getElementById("f-phone").value);
    const consent = document.getElementById("f-consent").checked;
    S.contact.name = name; S.contact.phone = phone; S.contact.consent = consent;
    save();
    if (name.length < 2) return showErr(c.errName);
    if (phone.length !== 9) return showErr(c.errPhone);
    if (!consent) return showErr(c.errConsent);
    busy = true;
    btn.disabled = true;
    btn.textContent = T(c.sending);
    const payload = {
      v: 1, vacancy: C.vacancy, sid: S.sid, script: S.script, started: S.started, finished: now(),
      anketa: S.answers, lessonsMs: S.lessonMs, test: S.test,
      contact: { name, phone: "+998" + phone, time: S.contact.time || "" }, consent: true, src: S.src
    };
    try {
      const res = await fetch(CONFIG.api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) throw new Error(body.error || "http " + res.status);
      if (!body.repeat) pixel("Lead", { content_name: C.vacancy });
      S.step = "done"; S.done = true; S.doneName = name.split(" ")[0]; S.repeat = !!body.repeat;
      S.tg = body.tg && body.tg.id && body.tg.t ? body.tg : null; S.tgState = ""; S.tgName = ""; // необязательный Telegram — уже после заявки
      if (body.preview) S.preview = body.preview; // только при проверке с localhost
      render();
    } catch {
      busy = false;
      btn.disabled = false;
      btn.textContent = T(c.submit);
      showErr(c.errNetwork);
    }
  }
  function renderDone() {
    const d = C.done;
    const needTg = !!S.tg && S.tgState !== "saved"; // Telegram обязателен, но заявка с номером уже сохранена
    let html = '<figure class="pic"><img src="' + d.image + '" alt="" width="768" height="576"></figure><h2>' + H(fill(needTg ? C.tg.doneTitle : d.title, { name: S.doneName || "" })) + '</h2><p class="lead">' + H(needTg ? C.tg.doneText : (S.repeat ? C.contact.errRepeat : d.text)) + "</p>" +
      tgBlock() +
      (needTg ? "" : '<a class="btn ghost" href="' + CONFIG.instagramUrl + '" target="_blank" rel="noopener">' + H(d.instagram) + "</a>");
    if (S.preview) html += '<pre class="preview">' + esc(JSON.stringify(S.preview, null, 2)) + "</pre>";
    paint(html);
  }

  // ---------- Telegram после заявки (обязательно, но номер уже сохранён) ----------
  function tgName(v) {
    const n = String(v || "").replace(/\s/g, "").replace(/^https?:\/\//i, "").replace(/^(www\.)?(t|telegram)\.me\//i, "").replace(/^@+/, "").replace(/[/?#].*$/, "");
    return /^[a-z][a-z0-9_]{3,31}$/i.test(n) ? n : "";
  }
  function tgBlock() {
    const g = C.tg;
    if (!S.tg) return "";
    if (S.tgState === "saved") return '<p class="tgok">' + H(fill(g.saved, { name: "" })) + "<b>@" + esc(S.tgName) + "</b></p>";
    return '<div class="tgbox"><p class="label">' + H(g.title) + '</p><p class="hint">' + H(g.text) + "</p>" +
      '<div class="phone"><span>@</span><input class="text" id="f-tg" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="64" placeholder="' + H(g.placeholder) + '" value="' + esc(S.tgName) + '"></div>' +
      '<p class="err" id="err" hidden></p><div class="nav column"><button type="button" class="btn primary" data-act="tg-save">' + H(g.save) + "</button></div></div>";
  }
  async function saveTg(btn) {
    if (busy || !S.tg) return;
    const g = C.tg;
    const input = document.getElementById("f-tg");
    const tg = tgName(input && input.value);
    if (!tg) return showErr(g.err);
    busy = true; btn.disabled = true; btn.textContent = T(g.saving);
    try {
      const res = await fetch(CONFIG.api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "telegram", id: S.tg.id, t: S.tg.t, tg }) });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) throw new Error(body.error || "http " + res.status);
      busy = false; S.tgName = tg; S.tgState = "saved"; render();
    } catch {
      busy = false; btn.disabled = false; btn.textContent = T(g.save);
      showErr(C.contact.errNetwork);
    }
  }

  // ---------- продолжить с места ----------
  function renderResume() {
    paint("<h2>" + H(C.ui.resumeTitle) + '</h2><div class="nav column"><button type="button" class="btn primary" data-act="resume">' + H(C.ui.resumeYes) + "</button>" +
      '<button type="button" class="btn ghost" data-act="restart">' + H(C.ui.resumeNo) + "</button></div>");
  }

  // ---------- события ----------
  root.addEventListener("click", (e) => {
    const t = e.target.closest("button, a");
    if (!t || !root.contains(t)) return;
    if (t.dataset.script) {
      if (S.script !== t.dataset.script) { S.script = t.dataset.script; document.documentElement.lang = S.script === "cyrl" ? "uz-Cyrl" : "uz-Latn"; render(); }
      return;
    }
    if (t.dataset.field && t.dataset.opt) { if (!busy) chooseAnketa(t.dataset.field, t.dataset.opt); return; }
    if (t.dataset.q && t.dataset.opt) { answer(t.dataset.q, t.dataset.opt, t); return; }
    if (t.dataset.time) { S.contact.time = t.dataset.time; S.contact.name = document.getElementById("f-name").value; S.contact.phone = phoneDigits(document.getElementById("f-phone").value); S.contact.consent = document.getElementById("f-consent").checked; return render(); }
    const act = t.dataset.act;
    if (!act || busy) return;
    if (act === "start") { S.step = "anketa"; S.a = 0; S.started = S.started || now(); pixel("ViewContent", { content_name: C.vacancy }); return render(); }
    if (act === "anketa-next") return nextAnketa();
    if (act === "back") {
      if (S.step === "anketa") { if (S.a > 0) { S.a -= 1; } else { S.step = "welcome"; } return render(); }
      if (S.step === "lessons") { lessonTime(); if (S.l > 0) { S.l -= 1; } else { S.step = "anketa"; S.a = C.anketa.length - 1; } return render(); }
      return;
    }
    if (act === "unstop") { const reason = S.stopReason; const idx = C.anketa.findIndex((i) => i.fields.some((f) => f.id === reason)); delete S.answers[reason]; S.stopReason = null; S.step = "anketa"; S.a = Math.max(0, idx); return render(); }
    if (act === "lesson-next") {
      lessonTime();
      if (S.l < C.lessons.length - 1) { S.l += 1; return render(); }
      S.step = "testIntro"; render(); toast(C.ui.achievements[1]); return;
    }
    if (act === "test-start") { S.step = "test"; S.q = S.test.length; return render(); }
    if (act === "submit") { submit(t); return; }
    if (act === "tg-save") { saveTg(t); return; }
    if (act === "resume") { return render(); }
    if (act === "restart") { const script = S.script; S = fresh(); S.script = script; return render(); }
  });
  root.addEventListener("input", (e) => {
    const t = e.target;
    if (t.dataset && t.dataset.text) { S.answers[t.dataset.text] = t.value; save(); const err = document.getElementById("err"); if (err) err.hidden = true; }
    if (t.id === "f-phone") { const d = phoneDigits(t.value); const v = phoneView(d); if (t.value !== v) t.value = v; }
  });
  root.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches("input.text") && S.step === "anketa") { e.preventDefault(); nextAnketa(); }
  });

  // ---------- старт ----------
  document.documentElement.lang = S.script === "cyrl" ? "uz-Cyrl" : "uz-Latn";
  loadPixel();
  if (S.done) { const script = S.script; S = fresh(); S.script = script; }
  if (S.step !== "welcome" && S.step !== "done") renderResume(); else render();
})();
