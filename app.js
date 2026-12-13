(function () {
  'use strict';

  // ================= Tiện ích =================
  const KEY = 'nihongo-app-v1';
  const SYNC_KEY = 'nihongo-sync';        // token + gist id: chỉ lưu trên thiết bị này, không đồng bộ
  const NOTI_KEY = 'nihongo-notified';
  const DEV_KEY = 'nihongo-device';
  const GIST_FILE = 'nihongo-progress.json';
  const DAY = 86400000;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');
  const dateStr = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parseDate = (s) => new Date(s + 'T00:00:00');
  const startOfDay = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const daysBetween = (a, b) => Math.round((startOfDay(b) - startOfDay(a)) / DAY);
  const toKata = (s) => s.replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmtDate = (d) => pad(d.getDate()) + '/' + pad(d.getMonth() + 1);
  const hrs = (min) => (Math.round(min / 6) / 10).toLocaleString('vi-VN') + ' giờ';
  const DEV = localStorage.getItem(DEV_KEY) || (() => { const id = Math.random().toString(36).slice(2, 8); localStorage.setItem(DEV_KEY, id); return id; })();

  // ================= Dữ liệu & lưu trữ =================
  const DEFAULTS = {
    settings: {
      newPerDay: 20, weekdayMin: PLAN.weekdayMin, weekendMin: PLAN.weekendMin, pomo: 50,
      rate: 0.9, autoSpeak: true, notify: false, furigana: true, voiceName: '',
    },
    blocks: DEFAULT_BLOCKS,
    cards: {},      // id -> {ivl, ease, reps, lapses, due, t}
    log: {},        // 'YYYY-MM-DD' -> {sec, rev, new: {deck: n}, by: {device: sec}}
    kana: {},       // chữ -> {c, w}
    weekly: {},     // 'w3:1' -> true
    daily: { date: '', done: {} },
    mood: {},       // ngày -> great | ok | tired | no
    lessons: {},    // bài -> {open, best, done}
    reviews: {},    // tuần -> {words, kanji, good, block, next}
    why: '', ifthen: DEFAULT_IFTHEN, rewards: 'Xong N5 (tuần 8): …\nXong N4 (tuần 14): …\nĐạt N3 (30/4): …',
    custom: [], deleted: [],
    updatedAt: 0,
  };
  const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
  function merge(a, b) {
    for (const k in b) { if (isObj(a[k]) && isObj(b[k])) merge(a[k], b[k]); else a[k] = b[k]; }
    return a;
  }
  function normalize(s) {
    const out = merge(structuredClone(DEFAULTS), s || {});
    delete out.roadmap; // dữ liệu phiên bản cũ
    return out;
  }
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) return normalize(s); } catch (e) { /* bỏ qua */ }
    return structuredClone(DEFAULTS);
  }
  let S = load();
  // Lịch v2 (6:00–7:00 + 19:00–22:00 ngày thường): tự cập nhật nếu bạn chưa tự sửa lịch cũ
  (function migrateSchedule() {
    if ((S.schedV || 1) >= 2) return;
    const sig = (bs) => bs.map((b) => b.time + '/' + b.min + '/' + b.days).sort().join(',');
    const OLD = '06:30/60/weekday,07:30/45/weekend,09:00/120/weekend,12:15/30/weekday,14:00/60/weekend,15:30/90/weekend,20:00/105/weekday,20:00/45/weekend,21:00/15/sun,21:45/15/weekday';
    if (sig(S.blocks) === OLD) S.blocks = structuredClone(DEFAULT_BLOCKS);
    if (S.settings.weekdayMin === 210) S.settings.weekdayMin = PLAN.weekdayMin;
    S.ifthen = S.ifthen.map((t, i) => (OLD_IFTHEN[i] === t ? DEFAULT_IFTHEN[i] : t));
    S.schedV = 2; S.updatedAt = Date.now(); // để bản mới thắng khi đồng bộ Gist
    localStorage.setItem(KEY, JSON.stringify(S));
  })();
  function save() {
    S.updatedAt = Date.now();
    localStorage.setItem(KEY, JSON.stringify(S));
    scheduleSync();
  }
  function logDay(d = dateStr()) {
    const L = S.log[d] || (S.log[d] = { sec: 0, rev: 0, new: {} });
    if (!L.by) L.by = L.sec ? { old: L.sec } : {};
    if (!L.new) L.new = {};
    return L;
  }
  function addSec(n, d = dateStr()) {
    if (!(n > 0)) return;
    const L = logDay(d);
    L.by[DEV] = (L.by[DEV] || 0) + Math.round(n);
    L.sec = Object.values(L.by).reduce((a, b) => a + b, 0);
  }
  const minOn = (d) => Math.round(((S.log[dateStr(d)] || {}).sec || 0) / 60);

  // Ghi thời gian khi ôn thẻ / luyện kana (không tính khi đồng hồ đang chạy)
  let lastAct = 0;
  function tick() {
    const now = Date.now();
    if (!T.running && lastAct && now - lastAct < 90000) addSec((now - lastAct) / 1000);
    lastAct = now;
  }

  // ================= Kế hoạch =================
  const planStart = parseDate(PLAN.start);
  function weekNo(d = new Date()) { const n = daysBetween(planStart, d); return n < 0 ? 0 : Math.floor(n / 7) + 1; }
  const weekStart = (n) => addDays(planStart, (n - 1) * 7);
  function getWeek(n) {
    if (WEEKS[n]) return WEEKS[n];
    if (n >= 21 && n <= 29) return { title: n === 29 ? 'Tuần thi JLPT N3 🎌' : 'Luyện đề N3 · tuần ' + (n - 20), vocab: 3750, kanji: 650, tasks: PHASE_E_TASKS };
    return null;
  }
  const phaseOf = (n) => PHASES.find((p) => n >= p.weeks[0] && n <= p.weeks[1]);
  const isWeekend = (d) => d.getDay() === 0 || d.getDay() === 6;
  function blocksFor(d = new Date()) {
    const w = isWeekend(d);
    return S.blocks.filter((b) => b.days === 'daily' || (b.days === 'weekday' && !w) || (b.days === 'weekend' && w) || (b.days === 'sun' && d.getDay() === 0))
      .sort((a, b) => a.time.localeCompare(b.time));
  }
  const targetMin = (d) => (startOfDay(d) < planStart.getTime() ? 0 : isWeekend(d) ? S.settings.weekendMin : S.settings.weekdayMin);
  // Tiến độ so với kế hoạch: tính từ ngày bắt đầu đến hôm qua (hôm nay vẫn đang diễn ra)
  function pace() {
    let need = 0, done = 0;
    const today = new Date();
    for (let d = new Date(planStart); startOfDay(d) < startOfDay(today); d = addDays(d, 1)) { need += targetMin(d); done += minOn(d); }
    return { need, done, diff: done - need, totalDone: done + minOn(today) };
  }
  function planTotalMin() { let t = 0; for (let d = new Date(planStart); startOfDay(d) <= startOfDay(parseDate(PLAN.skillDate)); d = addDays(d, 1)) t += targetMin(d); return t; }
  function weekMinutes(n) {
    let need = 0, done = 0;
    for (let i = 0; i < 7; i++) { const d = addDays(weekStart(n), i); need += targetMin(d); done += minOn(d); }
    return { need, done };
  }

  // ================= Phát âm =================
  let jaVoice = null;
  const HAS_TTS = 'speechSynthesis' in window;
  const jaVoices = () => (HAS_TTS ? speechSynthesis.getVoices().filter((v) => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith('ja')) : []);
  function pickVoice() {
    const vs = jaVoices();
    jaVoice = vs.find((v) => v.name === S.settings.voiceName)
      || vs.find((v) => /Kyoko/.test(v.name) && v.localService)
      || vs.find((v) => /Kyoko|O-ren|Otoya|Google/.test(v.name)) || vs[0] || null;
  }
  if (HAS_TTS) { pickVoice(); speechSynthesis.addEventListener?.('voiceschanged', () => { pickVoice(); if (tab === 'settings') renderSoft(); }); }
  let speakToken = 0;
  const liveUtterances = new Set();   // giữ tham chiếu để Chrome không thu hồi câu đang đọc
  const tts = { started: 0, failed: 0, lastError: '' };
  let ttsDiagMsg = '';
  // Tạo và phát 1 câu. Chrome hay "nuốt" câu nếu speak() ngay sau cancel(), nên đợi một nhịp.
  function utter(text, onend, delay = 80, waited = 0) {
    if (!HAS_TTS || !text) { if (onend) onend(); return; }
    if (!jaVoice) pickVoice();
    // Chrome tải danh sách giọng không đồng bộ: chờ tối đa ~2 giây để có giọng tiếng Nhật
    if (!jaVoice && waited < 2000) { setTimeout(() => utter(text, onend, delay, waited + 150), 150); return; }
    const u = new SpeechSynthesisUtterance(text.replace(/〇〇/g, 'まるまる'));
    u.lang = 'ja-JP'; u.rate = +S.settings.rate || 0.9; u.volume = 1;
    if (jaVoice) u.voice = jaVoice;
    let started = false, done = false;
    const finish = () => { if (done) return; done = true; liveUtterances.delete(u); if (onend) onend(); };
    u.onstart = () => { started = true; tts.started++; };
    u.onend = finish;
    u.onerror = (e) => { tts.lastError = e.error || 'unknown'; if (e.error !== 'interrupted' && e.error !== 'canceled') tts.failed++; finish(); };
    liveUtterances.add(u);
    setTimeout(() => {
      if (speechSynthesis.paused) speechSynthesis.resume();
      speechSynthesis.speak(u);
      // Chrome đôi khi bị treo: không bắt đầu đọc → đánh thức và thử lại 1 lần
      setTimeout(() => {
        if (started || done) return;
        speechSynthesis.cancel(); speechSynthesis.resume();
        setTimeout(() => {
          speechSynthesis.speak(u);
          setTimeout(() => {
            if (!started && !done) {
              tts.failed++;
              toast('Không phát được âm thanh. Vào Cài đặt → "Kiểm tra âm thanh", hoặc thử chọn giọng đọc khác.');
              finish();
            }
          }, 2500);
        }, 120);
      }, 1500);
    }, delay);
  }
  function speak(text) {
    speakToken++;
    if (!HAS_TTS || !text) return;
    if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
    utter(text);
  }

  // ================= Thẻ & SRS =================
  const DECKS = [
    { id: 'mn', name: 'Từ vựng theo bài', desc: 'Tự thêm khi bạn mở một bài học (Minna 1–50)' },
    { id: 'n5', name: 'Từ vựng N5', desc: 'Nhật → Việt, kèm âm Hán Việt' },
    { id: 'it', name: 'Từ vựng IT / công việc', desc: 'Từ dùng hằng ngày trong công ty IT' },
    { id: 'ph', name: 'Câu giao tiếp công ty', desc: 'Việt → Nhật: nhìn nghĩa, tự nói câu tiếng Nhật' },
    { id: 'my', name: 'Thẻ của tôi', desc: 'Từ bạn tự thêm (nghe được ở công ty…)' },
  ];
  function deckCards(deck) {
    const fromVocab = (arr) => arr.map((v) => ({ id: deck + ':' + v[0], deck, front: v[0], reading: v[1], vi: v[2], hv: v[3], dir: 'jp' }));
    if (deck === 'n5') return fromVocab(VOCAB_N5);
    if (deck === 'it') return fromVocab(VOCAB_IT);
    if (deck === 'ph') return PHRASES.map((p) => ({ id: 'ph:' + p.jp, deck, front: p.jp, reading: p.kana, vi: p.vi, note: p.note, dir: 'vi' }));
    if (deck === 'mn') {
      const seen = new Set();
      return LESSONS.filter((L) => S.lessons[L.n] && S.lessons[L.n].open).flatMap((L) => lessonVocab(L).map((v) => ({ id: 'mn:' + jpPlain(v.w), deck, front: jpPlain(v.w), reading: jpRead(v.w), vi: v.vi, hv: v.hv, note: 'Bài ' + L.n, dir: 'jp' })))
        .filter((c) => (seen.has(c.id) ? false : seen.add(c.id)));
    }
    if (deck === 'my') return S.custom.map((c) => ({ id: 'my:' + c.id, deck, front: c.jp, reading: c.kana, vi: c.vi, hv: c.hv, note: c.note, dir: 'jp', cid: c.id }));
    return [];
  }
  function deckStats(deck) {
    const cs = deckCards(deck), now = Date.now();
    let due = 0, fresh = 0, learned = 0;
    for (const c of cs) { const st = S.cards[c.id]; if (!st) fresh++; else { learned++; if (st.due <= now) due++; } }
    const usedToday = (((S.log[dateStr()] || {}).new || {})[deck]) || 0;
    const newLeft = Math.max(0, (+S.settings.newPerDay || 0) - usedToday);
    return { total: cs.length, due, fresh, learned, newToday: Math.min(fresh, newLeft) };
  }
  const totalDue = () => DECKS.reduce((a, d) => a + deckStats(d.id).due, 0);
  // Thuật toán kiểu SM-2 rút gọn. g: 0 = Quên, 1 = Khó, 2 = Được, 3 = Dễ
  function nextState(st, g) {
    const s = st ? { ...st } : { ivl: 0, ease: 2.5, reps: 0, lapses: 0, due: 0 };
    s.t = Date.now();
    if (g === 0) {
      if (st && st.reps > 0) s.lapses++;
      s.reps = 0; s.ivl = 0; s.ease = Math.max(1.3, s.ease - 0.2); s.due = Date.now() + 60000;
      return s;
    }
    s.reps++;
    if (s.reps === 1) s.ivl = [0, 1, 1, 3][g];
    else if (s.reps === 2) s.ivl = [0, 2, 3, 6][g];
    else s.ivl = Math.max(s.ivl + 1, Math.round(s.ivl * (g === 1 ? 1.2 : g === 2 ? s.ease : s.ease * 1.3)));
    if (g === 1) s.ease = Math.max(1.3, s.ease - 0.15);
    if (g === 3) s.ease += 0.15;
    s.due = startOfDay() + s.ivl * DAY;
    return s;
  }
  const ivlLabel = (s) => (s.ivl === 0 ? '<1 phút' : s.ivl < 30 ? s.ivl + ' ngày' : (s.ivl / 30).toFixed(1) + ' tháng');

  let sess = null;
  function startSession(deck) {
    const cs = deckCards(deck), now = Date.now(), st = deckStats(deck);
    const due = cs.filter((c) => S.cards[c.id] && S.cards[c.id].due <= now).sort((a, b) => S.cards[a.id].due - S.cards[b.id].due);
    const fresh = cs.filter((c) => !S.cards[c.id]).slice(0, st.newToday);
    const q = [...due];
    fresh.forEach((c, i) => q.splice(Math.min(q.length, i * 3 + 2), 0, c));
    if (!q.length) { toast('Bộ này không còn thẻ nào cần học hôm nay 🎉'); return; }
    sess = { deck, q, shown: false, done: 0 };
    lastAct = Date.now();
    render();
  }
  function grade(g) {
    if (!sess || !sess.shown) return;
    tick();
    const c = sess.q[0], prev = S.cards[c.id];
    const L = logDay();
    if (!prev) L.new[c.deck] = (L.new[c.deck] || 0) + 1;
    L.rev++;
    S.cards[c.id] = nextState(prev, g);
    sess.q.shift();
    if (g === 0) sess.q.splice(Math.min(sess.q.length, 3), 0, c);
    else sess.done++;
    sess.shown = false;
    save(); render();
  }
  function reveal() {
    if (!sess || sess.shown || !sess.q.length) return;
    sess.shown = true; render();
    const c = sess.q[0];
    if (S.settings.autoSpeak) speak(c.reading || c.front);
  }

  // ================= Kana =================
  const K = { opts: { hira: true, kata: false, basic: true, daku: false, yoon: false, n: 20 }, q: null, i: 0, score: 0, wrong: [], fb: null, view: 'quiz' };
  function kanaItems(o) {
    const items = [];
    const groups = [].concat(o.basic ? KANA.basic : [], o.daku ? KANA.daku : [], o.yoon ? KANA.yoon : []);
    for (const [chars, roms] of groups) {
      const cs = chars.split(' '), rs = roms.split(' ');
      cs.forEach((h, i) => { if (o.hira) items.push({ k: h, r: rs[i] }); if (o.kata) items.push({ k: toKata(h), r: rs[i] }); });
    }
    return items;
  }
  function kanaStart() {
    const items = kanaItems(K.opts);
    if (!items.length) { toast('Hãy chọn ít nhất 1 bảng chữ và 1 nhóm.'); return; }
    const weight = (it) => { const s = S.kana[it.k] || { c: 0, w: 0 }; return Math.max(0.3, 1 + s.w * 2 - s.c * 0.3); };
    const q = [], n = Math.min(+K.opts.n || 20, 200), pool = shuffle(items.slice());
    while (q.length < n) {
      const total = pool.reduce((a, it) => a + weight(it), 0);
      let r = Math.random() * total;
      const pick = pool.find((it) => (r -= weight(it)) <= 0) || pool[0];
      if (q.length && q[q.length - 1].k === pick.k && pool.length > 1) continue;
      q.push(pick);
    }
    Object.assign(K, { q, i: 0, score: 0, wrong: [], fb: null });
    lastAct = Date.now();
    render();
  }
  function kanaCheck(ans) {
    const it = K.q[K.i];
    ans = ans.trim().toLowerCase();
    if (!ans) return;
    tick();
    const ok = ans === it.r || (KANA_ALT[it.r] || []).includes(ans);
    const s = S.kana[it.k] || (S.kana[it.k] = { c: 0, w: 0 });
    if (ok) { s.c++; K.score++; K.fb = { ok: true, msg: '✓ ' + it.r }; K.i++; }
    else { s.w++; K.wrong.push(it); K.fb = { ok: false, msg: '✗ ' + it.k + ' = ' + it.r + '  (Enter để tiếp)' }; speak(it.k); }
    save(); render();
  }

  // ================= Đồng hồ Pomodoro & Chế độ tập trung =================
  const T = { mode: 'focus', len: 0, left: 0, running: false, t0: 0, left0: 0, h: null, label: '', open: false };
  const pomoSec = () => (+S.settings.pomo || 25) * 60;
  T.len = T.left = pomoSec();
  const fmtT = (s) => pad(Math.floor(s / 60)) + ':' + pad(s % 60);
  function tAccount() {
    if (T.running && T.mode === 'focus') addSec((Date.now() - T.t0) / 1000);
    T.t0 = Date.now(); T.left0 = T.left;
  }
  function tStart(label, minutes) {
    if (T.running) return;
    if (minutes) { T.mode = 'focus'; T.len = T.left = minutes * 60; }
    if (label !== undefined) T.label = label;
    T.running = true; T.t0 = Date.now(); T.left0 = T.left;
    T.h = setInterval(tTick, 500);
    render();
  }
  function tTick() {
    T.left = Math.max(0, T.left0 - Math.floor((Date.now() - T.t0) / 1000));
    document.querySelectorAll('.js-timer').forEach((e) => { e.textContent = fmtT(T.left); });
    document.title = (T.mode === 'focus' ? '📖 ' : '☕ ') + fmtT(T.left) + ' · Nihongo';
    if (T.left === 0) tDone();
  }
  function tStop() { tAccount(); clearInterval(T.h); T.running = false; document.title = 'Nihongo cấp tốc'; save(); }
  function tPause() { if (!T.running) return; tStop(); render(); }
  function tDone() {
    const wasFocus = T.mode === 'focus', wasShort = T.len <= 300;
    tStop();
    if (wasFocus && wasShort) {
      T.mode = 'focus'; T.len = T.left = pomoSec();
      toast('Bạn đã bắt đầu được rồi đấy! Học tiếp 1 Pomodoro nhé? 💪');
      notify('5 phút xong rồi!', 'Phần khó nhất (bắt đầu) đã qua. Học tiếp 1 Pomodoro nhé?');
      render();
    } else if (wasFocus) {
      const br = S.settings.pomo >= 50 ? 10 : 5;
      T.mode = 'break'; T.len = T.left = br * 60;
      notify('Xong 1 Pomodoro 🎉', 'Nghỉ ' + br + ' phút: đứng dậy, uống nước, đừng cầm điện thoại.');
      toast('Xong 1 Pomodoro 🎉 Nghỉ ' + br + ' phút nhé.');
      tStart();
    } else {
      T.mode = 'focus'; T.len = T.left = pomoSec();
      notify('Hết giờ nghỉ ⏰', 'Quay lại bàn học nào!');
      toast('Hết giờ nghỉ — quay lại học nào!');
      render();
    }
  }
  function tReset() { if (T.running) tStop(); T.mode = 'focus'; T.len = T.left = pomoSec(); render(); }
  function openFocus(label) {
    T.open = true;
    if (label !== undefined) T.label = label;
    document.documentElement.requestFullscreen?.().catch(() => {});
    if (!T.running) tStart();
    else render();
  }
  function closeFocus() {
    if (T.running && T.mode === 'focus') {
      const msg = 'Còn ' + Math.ceil(T.left / 60) + ' phút nữa thôi. Bạn chắc chắn muốn dừng?' + (S.why ? '\n\nLý do của bạn: ' + S.why : '');
      if (!confirm(msg)) return;
      tPause();
    }
    T.open = false;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    render();
  }
  window.addEventListener('pagehide', () => { if (T.running) { tAccount(); save(); } });

  // ================= Thống kê & huấn luyện viên =================
  const active = (d) => { const l = S.log[dateStr(d)]; return !!l && ((l.sec || 0) >= 60 || (l.rev || 0) > 0); };
  function streak() {
    const d = new Date(); let n = 0;
    if (!active(d)) d.setDate(d.getDate() - 1);
    while (active(d)) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function ensureDaily() { if (S.daily.date !== dateStr()) { S.daily = { date: dateStr(), done: {} }; } }
  const MOODS = [
    ['great', '🔋', 'Tràn năng lượng'],
    ['ok', '🙂', 'Bình thường'],
    ['tired', '🪫', 'Mệt / bận'],
    ['no', '😣', 'Không muốn học'],
  ];
  function coachMsgs() {
    const msgs = [], now = new Date(), mood = S.mood[dateStr()], todayMin = minOn(now);
    const yesterday = addDays(now, -1), st = streak();
    if (weekNo() >= 1 && !active(yesterday) && !active(now) && startOfDay(yesterday) >= planStart.getTime())
      msgs.push(['warn', 'Hôm qua bạn đã nghỉ. Quy tắc vàng: <b>không bỏ 2 ngày liên tiếp</b>. Hôm nay chỉ cần làm "ngày tối thiểu" (ôn thẻ + nghe 15 phút).']);
    if (now.getHours() >= 20 && todayMin < 20 && st > 0)
      msgs.push(['warn', `🔥 Chuỗi <b>${st} ngày</b> sắp mất! Còn vài tiếng nữa là hết ngày — 20 phút thôi là giữ được.`]);
    if (weekNo() >= 1) {
      const p = pace();
      if (p.diff < -180) msgs.push(['warn', `Bạn đang <b>chậm ${hrs(-p.diff)}</b> so với kế hoạch. Gợi ý: thêm 1 khối 90 phút vào cuối tuần này, hoặc thêm 20 phút mỗi tối trong tuần.`]);
      else if (p.diff >= 0 && p.need > 0) msgs.push(['ok', `Bạn đang <b>đúng hoặc vượt tiến độ</b> (+${hrs(p.diff)}). Giữ nhịp này là đạt N3 vào 30/4! 🎯`]);
    }
    const due = totalDue();
    if (due > 0) msgs.push(['info', `Có <b>${due} thẻ đến hạn</b> — ôn ngay khi rảnh, mỗi thẻ chỉ vài giây.`]);
    const next = blocksFor(now).find((b) => { const [h, m] = b.time.split(':').map(Number); return h * 60 + m > now.getHours() * 60 + now.getMinutes(); });
    if (next) msgs.push(['info', `Khối học tiếp theo: <b>${esc(next.time)}</b> · ${esc(next.label)} (${next.min} phút).`]);
    if (mood === 'tired' || mood === 'no') {
      if (S.why) msgs.unshift(['why', `<b>Nhớ lý do của bạn:</b> ${esc(S.why)}`]);
    }
    return msgs;
  }

  // ================= Thông báo & lịch nhắc =================
  async function notify(title, body) {
    if (!S.settings.notify || !('Notification' in window) || Notification.permission !== 'granted') return;
    try {
      const reg = navigator.serviceWorker && (await navigator.serviceWorker.getRegistration());
      if (reg) reg.showNotification(title, { body, icon: 'icon-192.png', badge: 'icon-192.png', tag: title });
      else new Notification(title, { body, icon: 'icon-192.png' });
    } catch (e) { /* bỏ qua */ }
  }
  function checkReminders() {
    const now = new Date(), today = dateStr(), nt = now.getHours() * 60 + now.getMinutes();
    let N; try { N = JSON.parse(localStorage.getItem(NOTI_KEY)) || {}; } catch (e) { N = {}; }
    if (N.date !== today) N = { date: today, k: {} };
    for (const b of blocksFor(now)) {
      const [h, m] = b.time.split(':').map(Number), bt = h * 60 + m;
      if (nt >= bt && nt < bt + 3 && !N.k[b.time]) {
        N.k[b.time] = 1;
        notify('⏰ ' + b.time + ' · ' + b.label, b.min + ' phút. Mở app → bấm "Bắt đầu" ở khối này.');
        toast('⏰ Đến giờ: ' + b.label);
      }
    }
    if (nt >= 21 * 60 && !N.k.streak && minOn(now) < 20 && weekNo() >= 1) {
      N.k.streak = 1;
      notify('🔥 Đừng để mất chuỗi ' + streak() + ' ngày', 'Chỉ cần "ngày tối thiểu": ôn thẻ + nghe 15 phút.');
    }
    localStorage.setItem(NOTI_KEY, JSON.stringify(N));
  }
  setInterval(checkReminders, 30000);

  // Xuất file lịch .ics để điện thoại tự nhắc (kể cả khi không mở app)
  function buildICS() {
    const enc = new TextEncoder();
    const fold = (line) => {
      const out = []; let cur = '', bytes = 0;
      for (const ch of line) {
        const b = enc.encode(ch).length;
        if (bytes + b > 73) { out.push(cur); cur = ' '; bytes = 1; }
        cur += ch; bytes += b;
      }
      out.push(cur); return out.join('\r\n');
    };
    const icsEsc = (s) => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
    const local = (d) => d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00';
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const BYDAY = { daily: 'MO,TU,WE,TH,FR,SA,SU', weekday: 'MO,TU,WE,TH,FR', weekend: 'SA,SU', sun: 'SU' };
    const until = PLAN.examDate.replace(/-/g, '') + 'T235900';
    const url = location.href.split('#')[0];
    const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//nihongo-app//VI', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Học tiếng Nhật'];
    S.blocks.forEach((b, i) => {
      let d = new Date(); d.setHours(0, 0, 0, 0);
      for (let k = 0; k < 7; k++) { const t = addDays(d, k); if (blocksFor(t).includes(b)) { d = t; break; } }
      const [h, m] = b.time.split(':').map(Number);
      const st = new Date(d); st.setHours(h, m, 0, 0);
      const en = new Date(st.getTime() + b.min * 60000);
      L.push('BEGIN:VEVENT', 'UID:nihongo-' + i + '-' + b.time.replace(':', '') + '-' + b.days + '@nihongo-app', 'DTSTAMP:' + stamp,
        'DTSTART:' + local(st), 'DTEND:' + local(en), 'RRULE:FREQ=WEEKLY;BYDAY=' + BYDAY[b.days] + ';UNTIL=' + until,
        'SUMMARY:' + icsEsc('🇯🇵 ' + b.label), 'DESCRIPTION:' + icsEsc(b.min + ' phút. Mở app: ' + url), 'URL:' + url,
        'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc('🇯🇵 ' + b.label), 'TRIGGER:-PT0M', 'END:VALARM', 'END:VEVENT');
    });
    // Mốc quan trọng
    [[PLAN.skillDate, '🎯 Mốc: đạt trình độ N3'], [PLAN.examDate, '🎌 Thi JLPT N3 (kiểm tra lại ngày trên jlpt.jp)']].forEach(([ds, t], i) => {
      const dd = ds.replace(/-/g, '');
      L.push('BEGIN:VEVENT', 'UID:nihongo-milestone-' + i + '@nihongo-app', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + dd, 'SUMMARY:' + icsEsc(t),
        'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(t), 'TRIGGER:-P7D', 'END:VALARM', 'END:VEVENT');
    });
    L.push('END:VCALENDAR');
    return L.map(fold).join('\r\n') + '\r\n';
  }
  function download(name, text, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  // ================= Đồng bộ qua GitHub Gist =================
  let sync = (() => { try { return JSON.parse(localStorage.getItem(SYNC_KEY)) || {}; } catch (e) { return {}; } })();
  let syncState = { status: sync.token ? 'idle' : 'off', msg: '' };
  const saveSync = () => localStorage.setItem(SYNC_KEY, JSON.stringify(sync));
  async function ghApi(path, method = 'GET', body) {
    const r = await fetch('https://api.github.com' + path, {
      method, cache: 'no-store',
      headers: { Authorization: 'Bearer ' + sync.token, Accept: 'application/vnd.github+json', ...(body ? { 'Content-Type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (r.status === 401) throw new Error('Token không hợp lệ hoặc đã hết hạn');
    if (r.status === 404) throw new Error('Không tìm thấy Gist (token có quyền "gist" chưa?)');
    if (!r.ok) throw new Error('GitHub lỗi ' + r.status);
    return r.json();
  }
  function mergeStates(a, b) {
    const newer = (b.updatedAt || 0) > (a.updatedAt || 0) ? b : a, older = newer === a ? b : a;
    const out = normalize(structuredClone(newer));
    for (const [id, c] of Object.entries(older.cards || {})) { const o = out.cards[id]; if (!o || (c.t || 0) > (o.t || 0)) out.cards[id] = c; }
    for (const [d, l] of Object.entries(older.log || {})) {
      const o = out.log[d] || (out.log[d] = { sec: 0, rev: 0, new: {}, by: {} });
      o.by = o.by || (o.sec ? { old: o.sec } : {}); o.new = o.new || {};
      const lb = l.by || (l.sec ? { old: l.sec } : {});
      for (const k in lb) o.by[k] = Math.max(o.by[k] || 0, lb[k]);
      o.sec = Object.values(o.by).reduce((x, y) => x + y, 0);
      o.rev = Math.max(o.rev || 0, l.rev || 0);
      for (const k in l.new || {}) o.new[k] = Math.max(o.new[k] || 0, l.new[k]);
    }
    for (const [k, v] of Object.entries(older.kana || {})) { const o = out.kana[k] || (out.kana[k] = { c: 0, w: 0 }); o.c = Math.max(o.c, v.c); o.w = Math.max(o.w, v.w); }
    out.deleted = [...new Set([...(out.deleted || []), ...(older.deleted || [])])];
    const ids = new Set(out.custom.map((c) => c.id));
    for (const c of older.custom || []) if (!ids.has(c.id)) out.custom.push(c);
    out.custom = out.custom.filter((c) => !out.deleted.includes(c.id));
    out.mood = { ...(older.mood || {}), ...(out.mood || {}) };
    for (const [n, l] of Object.entries(older.lessons || {})) {
      const o = out.lessons[n] || (out.lessons[n] = {});
      o.open = Math.min(o.open || Infinity, l.open || Infinity); if (o.open === Infinity) delete o.open;
      o.best = Math.max(o.best || 0, l.best || 0); o.done = !!(o.done || l.done);
      if (l.seen) { o.seen = o.seen || {}; for (const k in l.seen) o.seen[k] = Math.max(o.seen[k] || 0, l.seen[k]); }
      if (l.ex) { o.ex = o.ex || {}; for (const k in l.ex) o.ex[k] = Math.max(o.ex[k] || 0, l.ex[k]); }
    }
    out.reviews = { ...(older.reviews || {}), ...(out.reviews || {}) };
    out.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
    return out;
  }
  let syncBusy = false, syncAgain = false, syncTimer = null;
  function scheduleSync() { if (!sync.token) return; clearTimeout(syncTimer); syncTimer = setTimeout(syncNow, 4000); }
  function setSync(status, msg = '') { syncState = { status, msg }; const el = $('#syncBadge'); if (el) el.outerHTML = syncBadge(); }
  async function syncNow() {
    if (!sync.token || !sync.gistId) return;
    if (syncBusy) { syncAgain = true; return; }
    syncBusy = true; setSync('busy');
    try {
      const g = await ghApi('/gists/' + sync.gistId);
      const f = g.files[GIST_FILE];
      let remote = null;
      if (f) remote = JSON.parse(f.truncated ? await (await fetch(f.raw_url, { cache: 'no-store' })).text() : f.content || 'null');
      const merged = remote ? mergeStates(S, remote) : S;
      const mergedTxt = JSON.stringify(merged);
      if (mergedTxt !== JSON.stringify(S)) { S = merged; localStorage.setItem(KEY, mergedTxt); renderSoft(); }
      if (!remote || mergedTxt !== JSON.stringify(normalize(remote))) await ghApi('/gists/' + sync.gistId, 'PATCH', { files: { [GIST_FILE]: { content: mergedTxt } } });
      sync.last = Date.now(); saveSync(); setSync('ok');
    } catch (e) { setSync('err', e.message); }
    finally { syncBusy = false; if (syncAgain) { syncAgain = false; syncNow(); } }
  }
  async function syncConnect(token) {
    sync = { token: token.trim() };
    setSync('busy');
    try {
      const list = await ghApi('/gists?per_page=100');
      const g = list.find((x) => x.files && x.files[GIST_FILE]);
      if (g) sync.gistId = g.id;
      else {
        const c = await ghApi('/gists', 'POST', { description: 'Nihongo app — tiến độ học (tự động đồng bộ)', public: false, files: { [GIST_FILE]: { content: JSON.stringify(S) } } });
        sync.gistId = c.id;
      }
      saveSync(); await syncNow(); toast('Đã kết nối đồng bộ ☁️'); render();
    } catch (e) { sync = {}; saveSync(); setSync('off'); toast('Kết nối thất bại: ' + e.message); render(); }
  }
  function syncBadge() {
    const m = { off: ['', ''], idle: ['☁️', 'Chưa đồng bộ'], busy: ['🔄', 'Đang đồng bộ…'], ok: ['☁️', 'Đã đồng bộ ' + (sync.last ? new Date(sync.last).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) : '')], err: ['⚠️', 'Lỗi đồng bộ: ' + syncState.msg] }[syncState.status] || ['', ''];
    return `<span id="syncBadge" class="sync ${syncState.status}" title="${esc(m[1])}" data-act="syncNow">${m[0]} <small>${esc(m[1])}</small></span>`;
  }
  document.addEventListener('visibilitychange', () => { if (sync.token && authed()) syncNow(); });
  setInterval(() => { if (sync.token && authed() && document.visibilityState === 'visible') syncNow(); }, 5 * 60000);


  // ================= Đăng nhập: chỉ chủ tài khoản GitHub mới mở được app — 1 lần / thiết bị =================
  const AUTH_KEY = 'nihongo-auth';   // chỉ lưu tên tài khoản + thời điểm; token nằm ở SYNC_KEY như trước
  const OWNERS = (window.APP_OWNERS || []).map((x) => x.toLowerCase());
  let auth = (() => { try { return JSON.parse(localStorage.getItem(AUTH_KEY)) || null; } catch (e) { return null; } })();
  let authBusy = false, authErr = '', authDraft = ''; // authDraft: chỉ giữ trong bộ nhớ để khỏi phải dán lại khi lỗi
  const authed = () => !!(auth && auth.login && OWNERS.includes(String(auth.login).toLowerCase()));
  async function ghWho(token) {
    const r = await fetch('https://api.github.com/user', { cache: 'no-store', headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' } });
    if (r.status === 401) throw new Error('Token không đúng hoặc đã hết hạn.');
    if (!r.ok) throw new Error('GitHub trả lỗi ' + r.status + '. Thử lại sau.');
    const u = await r.json();
    return { login: u.login, scopes: r.headers.get('x-oauth-scopes') };
  }
  async function authLogin(token) {
    token = String(token || '').trim();
    if (!token) { authErr = 'Hãy dán GitHub token vào ô trên.'; render(); return; }
    authDraft = token; authBusy = true; authErr = ''; render();
    try {
      const u = await ghWho(token);
      if (!OWNERS.includes(u.login.toLowerCase())) throw new Error(`Tài khoản @${u.login} không có quyền dùng app này.`);
      auth = { login: u.login, at: Date.now() }; authDraft = '';
      localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
      authBusy = false; render();
      // Cùng token này dùng luôn cho đồng bộ Gist (nếu token có quyền gist)
      if (!sync.token) { if (u.scopes == null || /\bgist\b/.test(u.scopes)) await syncConnect(token); else toast('Đã đăng nhập. Token này không có quyền "gist" nên chưa bật đồng bộ.'); }
      afterAuth();
    } catch (e) {
      authBusy = false;
      authErr = e.message === 'Failed to fetch' || e.name === 'TypeError' ? 'Không kết nối được GitHub — kiểm tra mạng rồi thử lại.' : e.message;
      render();
    }
  }
  function vLock() {
    const owner = (window.APP_OWNERS || [])[0] || '';
    return `<div class="lock"><div class="card">
      <div class="lock-logo">日本語</div>
      <h2>🔒 Đăng nhập</h2>
      <p class="muted">Trang này công khai trên Internet nên cần xác thực. Chỉ tài khoản GitHub <b>@${esc(owner)}</b> mới mở được. Mỗi thiết bị chỉ cần đăng nhập <b>1 lần</b>.</p>
      <input id="authIn" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Dán GitHub token (ghp_…)" value="${esc(authDraft)}" ${authBusy ? 'disabled' : ''}>
      <button class="primary" data-act="authGo" ${authBusy ? 'disabled' : ''}>${authBusy ? 'Đang kiểm tra với GitHub…' : 'Đăng nhập'}</button>
      ${authErr ? `<p class="neg">⚠️ ${esc(authErr)}</p>` : ''}
      <details><summary>Lấy token ở đâu?</summary><ol class="steps">
        <li>Dùng lại token đồng bộ Gist bạn đã tạo (nếu có), hoặc mở <a href="https://github.com/settings/tokens/new?scopes=gist&description=Nihongo%20app" target="_blank" rel="noopener">GitHub → Tạo token (Classic)</a>, đăng nhập GitHub.</li>
        <li>Chỉ tích quyền <b>gist</b>, chọn thời hạn (VD: 1 năm) → <b>Generate token</b> → sao chép.</li>
        <li>Dán vào ô trên. Cùng token này sẽ bật luôn đồng bộ tiến độ giữa điện thoại và máy tính.</li></ol>
        <p class="muted">Token chỉ lưu trên thiết bị này, không gửi đi đâu ngoài GitHub.</p></details>
    </div></div>`;
  }
  function afterAuth() { checkReminders(); if (sync.token) syncNow(); }

  // ================= Giao diện =================
  let tab = (location.hash || '#home').slice(1);
  let browseDeck = null, toastMsg = '', toastT = null, reviewWeek = null, showAllWeeks = false;
  function toast(m) { toastMsg = m; renderSoft(); clearTimeout(toastT); toastT = setTimeout(() => { toastMsg = ''; renderSoft(); }, 3500); }

  function vCoach() {
    const mood = S.mood[dateStr()];
    const moodBox = !mood
      ? `<div class="coach-q"><b>Trước khi học: hôm nay bạn thấy thế nào?</b>
          <div class="row-gap" style="margin-top:8px">${MOODS.map(([k, e, l]) => `<button data-act="mood" data-arg="${k}">${e} ${l}</button>`).join('')}</div></div>`
      : (() => {
        const m = MOODS.find((x) => x[0] === mood);
        const plan = {
          great: 'Tuyệt! Hôm nay làm <b>đủ kế hoạch</b>, nếu còn sức thì thêm 1 Pomodoro cho phần yếu nhất.',
          ok: 'Ổn rồi — làm theo <b>kế hoạch bình thường</b>, từng khối một, không cần nghĩ xa.',
          tired: 'Hôm nay chọn <b>"ngày tối thiểu"</b>: ôn thẻ + nghe 15 phút. Làm xong mà thấy ổn thì học thêm 1 khối.',
          no: 'Không sao, ai cũng có ngày như vậy. Chỉ cần <b>5 phút</b> thôi — bấm nút dưới đây, hết 5 phút muốn dừng thì cứ dừng.',
        }[mood];
        return `<div class="coach-q"><span class="muted">${m[1]} ${m[2]}</span> · ${plan}
          ${mood === 'no' ? '<div style="margin-top:8px"><button class="primary" data-act="five">▶ Chỉ 5 phút thôi</button></div>' : ''}
          <a class="small-link" data-act="mood" data-arg="">đổi</a></div>`;
      })();
    return `<div class="card coach">${moodBox}${coachMsgs().map(([t, h]) => `<div class="msg ${t}">${h}</div>`).join('')}</div>`;
  }

  function vHome() {
    ensureDaily();
    const now = new Date(), wk = weekNo(), W = getWeek(wk), ph = phaseOf(wk);
    const todayMin = minOn(now), target = targetMin(now) || S.settings.weekdayMin, p = pace();
    const goalPct = Math.min(100, Math.round((todayMin / target) * 100));
    const toSkill = daysBetween(now, parseDate(PLAN.skillDate)), toExam = daysBetween(now, parseDate(PLAN.examDate));
    const minimal = ['tired', 'no'].includes(S.mood[dateStr()]) && !S.daily.full;
    const items = minimal ? MIN_DAY.map((m) => ({ id: m.id, t: m.t }))
      : blocksFor(now).map((b) => ({ id: 'b' + b.time, t: b.label, time: b.time, min: b.min })).concat(DAILY_EXTRA);
    const doneN = items.filter((i) => S.daily.done[i.id]).length;
    const phrase = PHRASES[Math.floor(startOfDay() / DAY) % PHRASES.length];
    const decks = DECKS.map((d) => ({ ...d, s: deckStats(d.id) }));
    const na = nextAction();
    return `${vCoach()}
      <div class="card next-card">
        <div><small class="muted">👉 Việc nên làm ngay bây giờ</small><div class="nx-t">${esc(na.t)}</div><div class="muted">${esc(na.why)}</div></div>
        <div class="row-gap"><button class="primary big" data-act="${na.act}" data-arg="${esc(na.arg)}">▶ Học tiếp</button>
          <button data-act="${PV.on ? 'passiveStop' : 'passive'}">${PV.on ? '■ Dừng nghe' : '🎧 Nghe thụ động'}</button></div>
      </div>
      ${vInstallTip()}
      <div class="stats">
        <div class="stat"><small>Chuỗi ngày học</small><b>🔥 ${streak()}</b></div>
        <div class="stat"><small>Hôm nay / mục tiêu</small><b>${todayMin}<span class="unit"> / ${target} phút</span></b>
          <div class="bar"><i style="width:${goalPct}%"></i></div></div>
        <div class="stat"><small>So với kế hoạch</small><b class="${p.diff < -180 ? 'neg' : 'pos'}">${wk >= 1 ? (p.diff >= 0 ? '+' : '−') + hrs(Math.abs(p.diff)) : '—'}</b></div>
        <div class="stat"><small>Đến mốc N3 (30/4)</small><b>${toSkill >= 0 ? toSkill + '<span class="unit"> ngày</span>' : '✓'}</b></div>
        <div class="stat"><small>Đến JLPT N3 (4/7)</small><b>${toExam >= 0 ? toExam + '<span class="unit"> ngày</span>' : '✓'}</b></div>
      </div>
      <div class="grid">
        <div class="card">
          <h3>${minimal ? 'Ngày tối thiểu' : 'Lịch học hôm nay'} <span class="muted" style="font-weight:400">· ${doneN}/${items.length}</span></h3>
          ${items.map((t) => `<div class="check ${S.daily.done[t.id] ? 'done' : ''}">
            <input type="checkbox" data-act="toggleDaily" data-arg="${esc(t.id)}" ${S.daily.done[t.id] ? 'checked' : ''}>
            <span data-act="toggleDaily" data-arg="${esc(t.id)}">${t.time ? `<b>${esc(t.time)}</b> · ` : ''}${esc(t.t)}${t.min ? ` <span class="muted">(${t.min}')</span>` : ''}</span>
            ${t.time ? `<button class="small" data-act="focus" data-arg="${esc(t.t)}" title="Bật đồng hồ tập trung cho khối này">⏱</button>` : ''}
            ${(() => { const ls = blockLinks(t.t, t.id); return ls.length && !S.daily.done[t.id] ? `<div class="blinks">${ls.map((l) => `<button class="small ${l.main ? 'primary' : ''}" data-act="${l.act}" data-arg="${esc(l.arg)}">${esc(l.t)}</button>`).join('')}</div>` : ''; })()}</div>`).join('')}
          <p class="muted" style="margin-bottom:0;font-size:13px">Bấm nút dưới mỗi khối để vào thẳng nội dung cần học · ⏱ = bật đồng hồ tập trung · tick ô vuông khi xong khối.</p>
          ${minimal ? '<p><a class="small-link" data-act="fullDay">Thấy ổn hơn rồi? Hiện lịch đầy đủ</a></p>' : ''}
        </div>
        <div class="card">
          <h3>Tuần ${wk}${W ? ': ' + esc(W.title) : ''}</h3>
          ${ph ? `<div class="muted" style="margin-top:-6px;margin-bottom:6px">Giai đoạn ${esc(ph.name)}</div>` : ''}
          ${W ? W.tasks.map((t, i) => { const k = 'w' + wk + ':' + i; return `<label class="check ${S.weekly[k] ? 'done' : ''}">
            <input type="checkbox" data-act="toggleWeek" data-arg="${k}" ${S.weekly[k] ? 'checked' : ''}><span>${esc(t)}</span>
            ${(() => { const ls = S.weekly[k] ? [] : taskLinks(t); return ls.length ? `<span class="blinks">${ls.map((l) => `<button class="small" data-act="${l.act}" data-arg="${esc(l.arg)}">${esc(l.t)}</button>`).join('')}</span>` : ''; })()}</label>`; }).join('') : '<p>Đã hết kế hoạch 🎉</p>'}
          ${(WEEK_LESSONS[wk] || []).length ? `<div class="row-gap" style="margin:8px 0"><span class="muted">📖 Bài học tuần này:</span>${WEEK_LESSONS[wk].filter(lessonByN).map((n) => `<button class="small ${(S.lessons[n] || {}).done ? '' : 'primary'}" data-act="openLesson" data-arg="${n}">Bài ${n}${(S.lessons[n] || {}).done ? ' ✓' : ''}</button>`).join('')}</div>` : ''}
          ${W && W.vocab ? `<p class="muted" style="margin-bottom:0">Mục tiêu cuối tuần: ~${W.vocab.toLocaleString('vi-VN')} từ · ${W.kanji} kanji</p>` : ''}
        </div>
        <div class="card">
          <h3>Ôn thẻ</h3>
          ${decks.map((d) => `<div class="deck"><div><b>${esc(d.name)}</b><br>
            <span class="pill due">${d.s.due} đến hạn</span><span class="pill new">${d.s.newToday} mới</span></div>
            <button class="primary" data-act="startDeck" data-arg="${d.id}" ${d.s.due + d.s.newToday ? '' : 'disabled'}>Học</button></div>`).join('')}
          <p class="muted" style="margin-bottom:0">Kho từ chính (N5→N3) học bằng Anki; app này dùng cho từ công việc và câu giao tiếp.</p>
        </div>
        <div class="card">
          <h3>Đồng hồ tập trung</h3>
          <div class="timer"><span class="js-timer">${fmtT(T.left)}</span> <small class="muted">${T.mode === 'focus' ? 'học' : 'nghỉ'}</small></div>
          <div class="row-gap" style="margin-top:8px">
            <button class="primary" data-act="focus" data-arg="">⛶ Chế độ tập trung</button>
            ${T.running ? '<button data-act="tPause">Tạm dừng</button>' : '<button data-act="tStart">Bắt đầu</button>'}
            <button data-act="tReset">Đặt lại</button>
          </div>
          <p class="muted">Học bằng sách / video / italki? <b>Luôn bật đồng hồ</b> để thời gian được tính vào tiến độ. Quên bật thì ghi nhanh:</p>
          <div class="row-gap">${[15, 30, 60].map((m) => `<button class="small" data-act="addMin" data-arg="${m}">+${m} phút</button>`).join('')}</div>
        </div>
        <div class="card">
          <h3>Câu của ngày</h3>
          <div class="jp" style="font-size:22px;font-weight:600">${esc(phrase.jp)}</div>
          ${phrase.kana ? `<div class="jp muted">${esc(phrase.kana)}</div>` : ''}
          <div style="margin:8px 0">${esc(phrase.vi)}</div>
          ${phrase.note ? `<div class="muted">💡 ${esc(phrase.note)}</div>` : ''}
          <div style="margin-top:10px"><button data-act="speak" data-arg="${esc(phrase.kana || phrase.jp)}">🔊 Nghe</button></div>
          <p class="muted" style="margin-bottom:0">Thử nói câu này với đồng nghiệp hôm nay!</p>
        </div>
      </div>`;
  }

  function vFocus() {
    return `<div class="focus-overlay ${T.mode}">
      <div class="focus-label">${T.mode === 'focus' ? esc(T.label || 'Đang học tiếng Nhật') : '☕ Giờ nghỉ — đứng dậy, uống nước, không cầm điện thoại'}</div>
      <div class="focus-timer js-timer">${fmtT(T.left)}</div>
      <div class="row-gap" style="justify-content:center">
        ${T.running ? '<button data-act="tPause">Tạm dừng</button>' : '<button class="primary" data-act="tStart">Tiếp tục</button>'}
        <button data-act="closeFocus">Thoát</button>
      </div>
      ${S.why ? `<div class="focus-why">“${esc(S.why)}”</div>` : ''}
      <div class="focus-tip">📵 Điện thoại để xa · Chỉ mở tài liệu tiếng Nhật · Hôm nay đã học ${minOn(new Date())} phút</div>
    </div>`;
  }

  function vPlan() {
    const wk = weekNo(), p = pace();
    const weeks = []; for (let n = 0; n <= 29; n++) weeks.push(n);
    const weekCard = (n) => {
      const W = getWeek(n), ph = phaseOf(n);
      const done = W.tasks.filter((_, i) => S.weekly['w' + n + ':' + i]).length;
      const range = n === 0 ? '12–13/12' : fmtDate(weekStart(n)) + ' – ' + fmtDate(addDays(weekStart(n), 6));
      const wm = n >= 1 ? weekMinutes(n) : null;
      return `<details class="week ${n === wk ? 'current' : ''}" ${n === wk ? 'open' : ''} style="border-left-color:${ph ? ph.color : '#999'}">
        <summary><b>Tuần ${n}</b> <span class="muted">${range}</span> · ${esc(W.title)} <span class="muted">· ${done}/${W.tasks.length}</span>${n === wk ? ' <span class="pill due">tuần này</span>' : ''}</summary>
        ${W.tasks.map((t, i) => { const k = 'w' + n + ':' + i; return `<label class="check ${S.weekly[k] ? 'done' : ''}"><input type="checkbox" data-act="toggleWeek" data-arg="${k}" ${S.weekly[k] ? 'checked' : ''}><span>${esc(t)}</span></label>`; }).join('')}
        <p class="muted" style="margin:6px 0 0">${W.vocab ? `Mục tiêu tích luỹ: ~${W.vocab.toLocaleString('vi-VN')} từ · ${W.kanji} kanji. ` : ''}${wm && wm.done + (n <= wk ? 1 : 0) ? `Thời gian: ${hrs(wm.done)} / ${hrs(wm.need)}` : wm ? `Cần: ${hrs(wm.need)}` : ''}</p>
      </details>`;
    };
    const visible = showAllWeeks ? weeks : weeks.filter((n) => n >= wk - 1 && n <= wk + 3);
    return `<h2>Kế hoạch 20 tuần: 0 → trình độ N3 (30/4/2027) → thi JLPT N3 (4/7/2027)</h2>
      <div class="card">
        <div class="phases">${PHASES.map((ph) => `<div class="phase ${phaseOf(wk) === ph ? 'on' : ''}" style="flex:${ph.weeks[1] - ph.weeks[0] + 1};background:${ph.color}">${esc(ph.name)}<small>T${ph.weeks[0]}–${ph.weeks[1]}</small></div>`).join('')}</div>
        <p style="margin-bottom:0">Đang ở <b>tuần ${wk}</b>. Tổng đã học: <b>${hrs(p.totalDone)}</b>.
          Mục tiêu ~${Math.round(planTotalMin() / 60)} giờ đến 30/4 (ngày thường ${S.settings.weekdayMin}', cuối tuần ${S.settings.weekendMin}').
          ${wk >= 1 ? `So với kế hoạch: <b class="${p.diff < 0 ? 'neg' : 'pos'}">${p.diff >= 0 ? '+' : '−'}${hrs(Math.abs(p.diff))}</b>.` : ''}</p>
      </div>
      <div class="card tip"><b>Vì sao kế hoạch trông như vậy?</b>
        <ul class="principles">
          <li>JLPT chỉ thi tháng 7 và 12. Vì vậy: đạt <b>trình độ</b> N3 vào 30/4, dùng tháng 5–6 luyện đề, rồi lấy <b>bằng</b> ngày 4/7 (ngày dự kiến — kiểm tra jlpt.jp).</li>
          <li>Theo JLPT, N3 là mức hiểu tiếng Nhật trong tình huống hằng ngày ở một mức độ nhất định: đọc bài viết về chủ đề quen thuộc, nghe hội thoại gần tốc độ tự nhiên. Các nguồn tham khảo ước tính cần khoảng 550–800+ giờ từ con số 0; người Việt có lợi thế nhờ âm Hán Việt.</li>
          <li>Từ vựng là phần nặng nhất (~3.700 từ cho N3): mỗi ngày ~25 từ mới bằng Anki, không bỏ ngày nào.</li>
          <li>Từ tuần 3 học nói 2 buổi/tuần + nói thật ở công ty, để <b>giao tiếp được</b> chứ không chỉ thi đỗ.</li>
        </ul></div>
      ${visible.map(weekCard).join('')}
      <p><button data-act="allWeeks">${showAllWeeks ? 'Chỉ hiện các tuần gần đây' : 'Xem toàn bộ 30 tuần'}</button></p>`;
  }

  function vSession() {
    const c = sess.q[0], deck = DECKS.find((d) => d.id === sess.deck);
    if (!c) {
      const s = deckStats(sess.deck);
      return `<div class="card flash"><h2>Xong bộ "${esc(deck.name)}" hôm nay 🎉</h2>
        <p>Đã học ${sess.done} thẻ. Còn ${s.fresh} thẻ chưa học trong bộ.</p>
        <button data-act="endSess">Quay lại</button>${nextBtn()}</div>`;
    }
    const prev = S.cards[c.id];
    const front = c.dir === 'vi'
      ? `<div class="front vi">${esc(c.vi)}</div><div class="muted">Hãy nói to câu này bằng tiếng Nhật</div>`
      : `<div class="front">${esc(c.front)}</div>`;
    const back = !sess.shown ? '' : (c.dir === 'vi'
      ? `<div class="back"><div class="big-jp">${esc(c.front)}</div>
          ${c.reading ? `<div class="reading muted">${esc(c.reading)}</div>` : ''}
          ${c.note ? `<p class="muted">💡 ${esc(c.note)}</p>` : ''}
          <button data-act="speak" data-arg="${esc(c.reading || c.front)}">🔊 Nghe lại</button></div>`
      : `<div class="back"><div class="reading">${esc(c.reading)}</div>
          <div style="font-size:20px;margin:6px 0">${esc(c.vi)}</div>
          ${c.hv ? `<div class="muted">Hán Việt: <b>${esc(c.hv)}</b></div>` : ''}
          ${c.note ? `<p class="muted">💡 ${esc(c.note)}</p>` : ''}
          <button data-act="speak" data-arg="${esc(c.reading || c.front)}">🔊 Nghe lại</button></div>`);
    const labels = ['Quên', 'Khó', 'Được', 'Dễ'];
    const btns = sess.shown
      ? `<div class="grades">${labels.map((l, g) => `<button ${g === 2 ? 'class="primary"' : ''} data-act="grade" data-arg="${g}">${l}<small>${ivlLabel(nextState(prev, g))}</small></button>`).join('')}</div>
         <div class="kbd">Phím tắt: 1 · 2 · 3 · 4</div>`
      : `<div class="grades"><button class="primary" data-act="reveal">Xem đáp án</button></div><div class="kbd">Phím tắt: Space</div>`;
    return `<div class="row-gap" style="justify-content:space-between;margin-bottom:10px">
        <div><b>${esc(deck.name)}</b> <span class="muted">· còn ${sess.q.length} thẻ · đã xong ${sess.done}</span></div>
        <button class="small" data-act="endSess">Dừng</button></div>
      <div class="card flash">${!prev ? '<span class="pill new">Thẻ mới</span>' : ''}${front}${back}${btns}</div>`;
  }

  function vCards() {
    if (sess) return vSession();
    const list = browseDeck ? deckCards(browseDeck) : [];
    return `<h2>Thẻ ghi nhớ (SRS)</h2>
      <p class="muted">Lặp lại ngắt quãng: thẻ nhớ tốt sẽ xuất hiện thưa dần, thẻ hay quên sẽ gặp lại sớm. Mỗi ngày chỉ cần ôn hết thẻ "đến hạn".</p>
      <div class="card">${DECKS.map((d) => { const s = deckStats(d.id); return `<div class="deck">
        <div><b>${esc(d.name)}</b> <span class="muted">— ${esc(d.desc)}</span><br>
        <span class="pill due">${s.due} đến hạn</span><span class="pill new">${s.newToday} mới hôm nay</span>
        <span class="muted" style="font-size:13px">${s.learned}/${s.total} đã học</span></div>
        <div class="row-gap"><button class="small" data-act="browse" data-arg="${d.id}">Xem danh sách</button>
        <button class="primary" data-act="startDeck" data-arg="${d.id}" ${s.due + s.newToday ? '' : 'disabled'}>Học</button></div></div>`; }).join('')}</div>
      <div class="card"><h3>Thêm thẻ của tôi</h3>
        <p class="muted" style="margin-top:0">Nghe đồng nghiệp nói từ nào lạ? Tra Mazii/Jisho rồi thêm vào đây — từ "thật" ở công ty nhớ lâu nhất.</p>
        <form class="add" id="addForm">
          <input name="jp" placeholder="Từ tiếng Nhật (VD: 打ち合わせ)" required>
          <input name="kana" placeholder="Cách đọc (VD: うちあわせ)">
          <input name="vi" placeholder="Nghĩa tiếng Việt" required>
          <input name="hv" placeholder="Hán Việt (tuỳ chọn)">
          <input name="note" placeholder="Ghi chú / câu ví dụ (tuỳ chọn)">
          <button class="primary" type="submit">Thêm thẻ</button>
        </form></div>
      ${browseDeck ? `<div class="card"><div class="row-gap" style="justify-content:space-between"><h3>${esc(DECKS.find((d) => d.id === browseDeck).name)} (${list.length})</h3>
        <button class="small" data-act="browse" data-arg="">Đóng</button></div>
        <div class="table-wrap"><table class="list"><tr><th></th><th>Tiếng Nhật</th><th>Đọc</th><th>Nghĩa</th><th>Hán Việt</th><th>Lần ôn tới</th>${browseDeck === 'my' ? '<th></th>' : ''}</tr>
        ${list.map((c) => { const st = S.cards[c.id]; return `<tr>
          <td><button class="small" data-act="speak" data-arg="${esc(c.reading || c.front)}">🔊</button></td>
          <td class="jp">${esc(c.front)}</td><td class="jp muted">${esc(c.reading)}</td><td>${esc(c.vi)}</td><td class="muted">${esc(c.hv)}</td>
          <td class="muted">${st ? (st.due <= Date.now() ? 'Đến hạn' : dateStr(new Date(st.due))) : 'Chưa học'}</td>
          ${browseDeck === 'my' ? `<td><button class="small" data-act="delCustom" data-arg="${esc(c.cid)}">Xoá</button></td>` : ''}</tr>`; }).join('')}
        </table></div>${!list.length ? '<p class="muted">Chưa có thẻ nào.</p>' : ''}</div>` : ''}`;
  }

  function vKana() {
    const o = K.opts;
    const opt = (k, l) => `<label class="row" style="display:inline-flex;margin-right:14px"><input type="checkbox" data-kopt="${k}" ${o[k] ? 'checked' : ''}> ${l}</label>`;
    const tabs = `<div class="row-gap" style="margin-bottom:12px">
      <button class="${K.view === 'quiz' ? 'primary' : ''}" data-act="kanaView" data-arg="quiz">Luyện tập</button>
      <button class="${K.view === 'chart' ? 'primary' : ''}" data-act="kanaView" data-arg="chart">Bảng chữ cái</button></div>`;
    if (K.view === 'chart') return `<h2>Kana</h2>${tabs}${vKanaChart()}`;
    let body;
    if (K.q && K.i < K.q.length && !(K.fb && !K.fb.ok)) {
      const it = K.q[K.i];
      body = `<div class="card"><div class="muted" style="text-align:center">${K.i + 1} / ${K.q.length}</div>
        <div class="kana-big">${esc(it.k)}</div>
        <input class="kana-input" id="kanaIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="romaji…">
        <div class="fb ${K.fb ? (K.fb.ok ? 'ok' : 'bad') : ''}">${K.fb ? esc(K.fb.msg) : ''}</div></div>`;
    } else if (K.q && K.fb && !K.fb.ok) {
      const it = K.q[K.i];
      body = `<div class="card"><div class="muted" style="text-align:center">${K.i + 1} / ${K.q.length}</div>
        <div class="kana-big">${esc(it.k)}</div>
        <input class="kana-input" id="kanaIn" data-next="1" autocomplete="off" placeholder="Enter để tiếp">
        <div class="fb bad">${esc(K.fb.msg)}</div></div>`;
    } else if (K.q) {
      const wrongUniq = [...new Map(K.wrong.map((w) => [w.k, w])).values()];
      body = `<div class="card flash"><h2>Kết quả: ${K.score} / ${K.q.length} (${Math.round((K.score / K.q.length) * 100)}%)</h2>
        ${wrongUniq.length ? `<p>Chữ cần ôn thêm:</p><div class="jp" style="font-size:26px">${wrongUniq.map((w) => `<span style="margin:0 6px">${esc(w.k)}<small class="muted" style="font-size:13px">${esc(w.r)}</small></span>`).join('')}</div>` : '<p>Hoàn hảo! 🎉</p>'}
        <div class="grades"><button class="primary" data-act="kanaStart">Làm lượt mới</button></div></div>`;
    } else {
      body = `<div class="card"><p class="muted" style="margin-top:0">Nhìn chữ, gõ cách đọc bằng romaji rồi Enter. Chữ hay sai sẽ xuất hiện nhiều hơn.</p>
        <button class="primary" data-act="kanaStart">Bắt đầu</button></div>`;
    }
    return `<h2>Kana</h2>${tabs}
      <div class="card"><div>${opt('hira', 'Hiragana')}${opt('kata', 'Katakana')}</div>
        <div>${opt('basic', 'Cơ bản (46)')}${opt('daku', 'Biến âm が, ぱ…')}${opt('yoon', 'Âm ghép きゃ…')}</div>
        <label class="row">Số câu mỗi lượt <input type="number" min="5" max="200" data-kopt="n" value="${o.n}" style="width:80px"></label></div>
      ${body}`;
  }
  function vKanaChart() {
    const cell = (k, r) => {
      const s = S.kana[k]; let cls = '';
      if (s && s.c + s.w >= 3) cls = s.w / (s.c + s.w) > 0.25 ? 'weak' : 'good';
      return `<td class="${cls}" data-act="speak" data-arg="${esc(k)}"><span class="k">${esc(k)}</span><small>${esc(r)}</small></td>`;
    };
    const table = (rows, conv) => `<table class="kana">${rows.map(([cs, rs]) => {
      const c = cs.split(' '), r = rs.split(' ');
      return `<tr>${c.map((k, i) => cell(conv(k), r[i])).join('')}</tr>`; }).join('')}</table>`;
    const id = (x) => x;
    return `<p class="muted">Bấm vào chữ để nghe. Nền xanh = đã thuộc, nền đỏ = hay sai (theo kết quả luyện tập).</p>
      <div class="grid">
        <div class="card"><h3>Hiragana</h3>${table(KANA.basic, id)}${table(KANA.daku, id)}${table(KANA.yoon, id)}</div>
        <div class="card"><h3>Katakana</h3>${table(KANA.basic, toKata)}${table(KANA.daku, toKata)}${table(KANA.yoon, toKata)}</div>
      </div>`;
  }

  function vMotivation() {
    const wk = Math.max(0, weekNo()), rw = reviewWeek ?? (new Date().getDay() === 1 && wk > 1 ? wk - 1 : wk);
    const R = S.reviews[rw] || {}, W = getWeek(rw) || {};
    const last14 = []; for (let i = 13; i >= 0; i--) { const d = addDays(new Date(), -i); last14.push([d, S.mood[dateStr(d)], minOn(d)]); }
    const moodIcon = (m) => (MOODS.find((x) => x[0] === m) || [, '·'])[1];
    const cmp = (v, t) => (v === undefined || v === '' || !t ? '' : +v >= t ? ' <span class="pos">✓ đạt</span>' : ` <span class="neg">thiếu ${t - v}</span>`);
    return `<h2>Động lực & tâm lý</h2>
      <div class="grid">
        <div class="card"><h3>Lý do của tôi</h3>
          <p class="muted" style="margin-top:0">Vì sao bạn cần tiếng Nhật? Viết thật cụ thể (VD: "Tháng 5 tự báo cáo với khách hàng Nhật không cần phiên dịch"). App sẽ nhắc lại câu này khi bạn mệt hoặc định bỏ dở.</p>
          <textarea data-field="why" rows="3" placeholder="Tôi học tiếng Nhật vì…">${esc(S.why)}</textarea></div>
        <div class="card"><h3>Kế hoạch Nếu–Thì</h3>
          <p class="muted" style="margin-top:0">Gắn việc học vào thời điểm cụ thể trong ngày. Sửa cho đúng với lịch của bạn.</p>
          ${S.ifthen.map((t, i) => `<input class="wide" data-ifthen="${i}" value="${esc(t)}">`).join('')}</div>
        <div class="card"><h3>Phần thưởng khi đạt mốc</h3>
          <textarea data-field="rewards" rows="4">${esc(S.rewards)}</textarea></div>
        <div class="card"><h3>14 ngày gần đây</h3>
          <div class="days14">${last14.map(([d, m, mi]) => `<div class="d ${mi >= targetMin(d) && mi > 0 ? 'full' : mi > 0 ? 'part' : ''}" title="${dateStr(d)}: ${mi} phút"><span>${moodIcon(m)}</span><small>${mi || ''}</small><em>${d.getDate()}</em></div>`).join('')}</div>
          <p class="muted" style="margin-bottom:0">Biểu tượng = tâm trạng; số = phút học. Xanh đậm = đạt mục tiêu ngày.</p></div>
      </div>
      <div class="card"><div class="row-gap" style="justify-content:space-between"><h3>Tổng kết tuần ${rw}${W.title ? ' · ' + esc(W.title) : ''}</h3>
        <span class="row-gap"><button class="small" data-act="revWeek" data-arg="${rw - 1}" ${rw <= 0 ? 'disabled' : ''}>←</button><button class="small" data-act="revWeek" data-arg="${rw + 1}" ${rw >= wk ? 'disabled' : ''}>→</button></span></div>
        <p class="muted" style="margin-top:0">Làm vào tối Chủ nhật, 10–15 phút. Nhìn lại để điều chỉnh, không phải để tự trách.</p>
        <div class="form2">
          <label>Tổng số từ đã thuộc (Anki + app)${cmp(R.words, W.vocab)}<input type="number" data-rev="words" value="${esc(R.words)}" placeholder="mục tiêu ~${W.vocab || 0}"></label>
          <label>Tổng số kanji${cmp(R.kanji, W.kanji)}<input type="number" data-rev="kanji" value="${esc(R.kanji)}" placeholder="mục tiêu ~${W.kanji || 0}"></label>
          <label>Điều làm tốt tuần này<textarea data-rev="good" rows="2">${esc(R.good)}</textarea></label>
          <label>Điều gì làm mình sao nhãng / cản trở?<textarea data-rev="block" rows="2">${esc(R.block)}</textarea></label>
          <label>Tuần sau thay đổi 1 điều gì?<textarea data-rev="next" rows="2">${esc(R.next)}</textarea></label>
        </div></div>
      <div class="card"><h3>Bộ công cụ chống sao nhãng</h3>
        ${PSYCH.map((p) => `<div class="res"><b>${esc(p.t)}</b><br><span class="muted">${esc(p.d)}</span></div>`).join('')}</div>`;
  }

  // ================= Bài học (50 bài theo trình tự ngữ pháp Minna no Nihongo, nội dung tự biên soạn) =================
  const KANJI_RUBY = /([㐀-鿿々〆ヶ]+)\[([^\]]+)\]/g;
  const jpHTML = (s) => esc(s).replace(KANJI_RUBY, '<ruby>$1<rt>$2</rt></ruby>').replace(/ /g, '');
  const jpRead = (s) => s.replace(KANJI_RUBY, '$2').replace(/ /g, '');
  const jpPlain = (s) => s.replace(KANJI_RUBY, '$1').replace(/ /g, '');
  const lessonByN = (n) => LESSONS.find((l) => l.n === +n);
  function lessonVocab(L) {
    return L.v.trim().split('\n').map((x) => x.trim()).filter(Boolean).map((line) => { const [w, vi, hv] = line.split('|'); return { w: w.trim(), vi: (vi || '').trim(), hv: (hv || '').trim() }; });
  }
  function lessonSents(L) {
    const g = L.g.flatMap((p) => p[3].map((x) => { const [jp, vi] = x.split('|'); return { jp: jp.trim(), vi: (vi || '').trim(), src: 'g' }; }));
    const d = L.d.map((x) => { const [sp, jp, vi] = x.split('|'); return { jp: jp.trim(), vi: (vi || '').trim(), sp, src: 'd' }; });
    const x = ((window.XTRA || {})[L.n] || []).map((line) => { const [jp, vi] = line.split('|'); return { jp: jp.trim(), vi: (vi || '').trim(), src: 'x' }; });
    return g.concat(x, d);
  }
  const LV = { n: null, step: 'vocab', showVi: true, role: null, rev: {}, quiz: null, heard: null, listening: false, playing: -1 };

  // Phát nhiều câu liên tiếp (nghe cả bài / shadowing)
  function speakQueue(texts, gap, onEach) {
    if (!HAS_TTS) return;
    if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
    const tok = ++speakToken; let i = 0;
    const next = () => {
      if (tok !== speakToken || i >= texts.length) { if (tok === speakToken && onEach) onEach(-1); return; }
      const idx = i++; if (onEach) onEach(idx);
      utter(texts[idx], () => { if (tok === speakToken) setTimeout(next, typeof gap === 'function' ? gap(texts[idx]) : gap); });
    };
    next();
  }
  function markPlaying(idx) {
    LV.playing = idx;
    document.querySelectorAll('[data-line]').forEach((el) => el.classList.toggle('playing', +el.dataset.line === idx));
  }

  // Nhận giọng nói (Chrome / Safari)
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const normJ = (s) => s.replace(/[。、？！?!.,\s「」『』〜～]/g, '');
  function similarity(a, b) {
    if (!a.length && !b.length) return 1;
    const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return 1 - dp[a.length][b.length] / Math.max(a.length, b.length);
  }
  function listen(target) {
    if (!SR) { toast('Trình duyệt này chưa hỗ trợ nhận giọng nói — hãy dùng Chrome hoặc Safari, hoặc tự chấm.'); return; }
    const r = new SR(); r.lang = 'ja-JP'; r.interimResults = false; r.maxAlternatives = 3;
    LV.listening = true; LV.heard = null; render();
    r.onresult = (e) => {
      const alts = [...e.results[0]].map((a) => a.transcript);
      const scored = alts.map((a) => ({ a, s: Math.max(similarity(normJ(a), normJ(jpPlain(target))), similarity(normJ(a), normJ(jpRead(target)))) }));
      LV.heard = scored.sort((x, y) => y.s - x.s)[0]; LV.listening = false; render();
    };
    r.onerror = (e) => { LV.listening = false; toast('Không nghe được (' + e.error + '). Kiểm tra quyền micro.'); render(); };
    r.onend = () => { if (LV.listening) { LV.listening = false; render(); } };
    r.start();
  }

  // ================= Luyện tập: nhiều dạng bài tự sinh từ dữ liệu bài học =================
  const PARTICLES = ['は', 'が', 'を', 'に', 'で', 'へ', 'と', 'も', 'の', 'から', 'まで', 'や', 'より', 'か'];
  const stripP = (t) => t.replace(/[。、？！]+$/, '');
  const isPart = (t) => PARTICLES.includes(stripP(t));
  const hasKanji = (s) => /[㐀-鿿々]/.test(s);
  const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
  const sentEnd = (jp) => (jp.match(/[。？！]+$/) || [''])[0];
  // Chọn k phương án nhiễu (khác đáp án, không trùng nhau), giữ thứ tự ưu tiên của pool
  function distract(ans, pool, k = 3, key = (x) => x) {
    const seen = new Set([key(ans)]), out = [];
    for (const x of pool) { const kx = key(x); if (!kx || seen.has(kx)) continue; seen.add(kx); out.push(x); if (out.length >= k) break; }
    return out;
  }
  function makeMC(o, correct, wrongs) {
    if (!wrongs.length) return null;
    const opts = shuffle([correct, ...wrongs]);
    return { t: 'mc', ...o, opts, ans: opts.indexOf(correct) };
  }
  const jpOpt = (w) => `<span class="jp">${jpHTML(w)}</span>`;

  // ---------- Gõ romaji → kana ----------
  const RK = {};
  (() => {
    const VW = 'aiueo', rows = { '': 'あいうえお', k: 'かきくけこ', g: 'がぎぐげご', s: 'さしすせそ', z: 'ざじずぜぞ', t: 'たちつてと', d: 'だぢづでど', n: 'なにぬねの', h: 'はひふへほ', b: 'ばびぶべぼ', p: 'ぱぴぷぺぽ', m: 'まみむめも', r: 'らりるれろ', x: 'ぁぃぅぇぉ', l: 'ぁぃぅぇぉ' };
    for (const [c, ks] of Object.entries(rows)) [...ks].forEach((k, i) => { RK[c + VW[i]] = k; });
    Object.assign(RK, { ya: 'や', yu: 'ゆ', yo: 'よ', wa: 'わ', wo: 'を', wi: 'うぃ', we: 'うぇ', shi: 'し', chi: 'ち', tsu: 'つ', fu: 'ふ', ji: 'じ', fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ', je: 'じぇ', she: 'しぇ', che: 'ちぇ', ti: 'ち', thi: 'てぃ', dhi: 'でぃ', vu: 'ゔ', xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ', xtu: 'っ', ltu: 'っ', xtsu: 'っ' });
    const SM = { a: 'ゃ', u: 'ゅ', o: 'ょ' };
    for (const [c, i] of Object.entries({ k: 'き', g: 'ぎ', s: 'し', z: 'じ', j: 'じ', t: 'ち', c: 'ち', d: 'ぢ', n: 'に', h: 'ひ', b: 'び', p: 'ぴ', m: 'み', r: 'り' })) for (const v of 'auo') RK[c + 'y' + v] = i + SM[v];
    for (const [c, i] of Object.entries({ sh: 'し', ch: 'ち', j: 'じ' })) for (const v of 'auo') RK[c + v] = i + SM[v];
  })();
  function romaToKana(input) {
    const s = input.toLowerCase(); let out = '', i = 0;
    while (i < s.length) {
      const c = s[i], nx = s[i + 1];
      if (c === '-') { out += 'ー'; i++; continue; }
      if (c === 'n') {
        if (nx === "'") { out += 'ん'; i += 2; continue; }
        if (nx === 'n' && !/[aiueoy]/.test(s[i + 2] || '')) { out += 'ん'; i += 2; continue; }
        if (!nx || !/[aiueoy]/.test(nx)) { out += 'ん'; i++; continue; }
      }
      if (/[bcdfghjkmpqrstvwxyz]/.test(c) && (nx === c || (c === 't' && nx === 'c'))) { out += 'っ'; i++; continue; }
      let hit = false;
      for (const L of [4, 3, 2, 1]) { const k = s.substr(i, L); if (RK[k]) { out += RK[k]; i += L; hit = true; break; } }
      if (!hit) { out += input[i]; i++; }
    }
    return out;
  }
  const toHira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  const VOWEL = {};
  'あかがさざただなはばぱまやらわゃ|いきぎしじちぢにひびぴみり|うくぐすずつづぬふぶぷむゆるゅゔ|えけげせぜてでねへべぺめれ|おこごそぞとどのほぼぽもよろをょ'.split('|').forEach((g, i) => { for (const ch of g) VOWEL[ch] = 'あいうえお'[i]; });
  function normKana(s) {
    s = toHira(s).replace(/[\s　。、？！?!.,「」『』〜～・()（）]/g, '');
    s = s.replace(/(.)ー/g, (m, c) => c + (VOWEL[c] || ''));
    return s.replace(/は/g, 'わ').replace(/を/g, 'お').replace(/へ/g, 'え').replace(/づ/g, 'ず').replace(/ぢ/g, 'じ');
  }
  const cleanWord = (w) => w.replace(/[（(][^）)]*[）)]/g, '').replace(/〜/g, '').trim();

  // ---------- Chia động từ / tính từ ----------
  const G1 = { 'い': 'わうえお', 'き': 'かくけこ', 'ぎ': 'がぐげご', 'し': 'さすせそ', 'ち': 'たつてと', 'に': 'なぬねの', 'び': 'ばぶべぼ', 'み': 'まむめも', 'り': 'らるれろ' };
  const TE = { 'い': 'って', 'ち': 'って', 'り': 'って', 'に': 'んで', 'び': 'んで', 'み': 'んで', 'き': 'いて', 'ぎ': 'いで', 'し': 'して' };
  const E_ROW = 'えけげせぜてでねへべぺめれ';
  const ICHIDAN_I = new Set(['起きます', '借ります', '浴びます', 'できます', '降ります', '下ります', '生きます', '足ります', '信じます', '感じます', '閉じます', '落ちます', '過ぎます', '伸びます', '飽きます', 'います', '似ます', '着ます', '見ます', '居ます', '煮ます', '用います', '満ちます', 'おきます', 'かります', 'あびます', 'たります']);
  // Động từ không dùng cho thể khả năng / ý chí / mệnh lệnh / bị động / sai khiến (tự động từ chỉ hiện tượng, động từ đã ở thể khả năng, kính/khiêm ngữ…)
  const NONVOL = new Set(('あります できます 分かります わかります 要ります いります 足ります います 見えます 聞こえます 違います 似合います かかります 読めます 書けます 話せます 売れます '
    + '始まります 終わります 閉まります 止まります つきます 曇ります 止みます 続きます 咲きます 届きます 減ります 増えます 上がります 下がります 亡くなります なくなります 乾きます 集まります 変わります 動きます 間に合います 役に立ちます 気がつきます 開きます '
    + '消えます 壊れます 割れます 落ちます 外れます 汚れます 晴れます 焼けます 切れます とれます 濡れます 生まれます 表示されます 疲れます '
    + 'おります 参ります 申します いたします 伺います いただきます 召し上がります ご覧になります お休みになります お目にかかります 拝見します くれます').split(' '));
  const VFORMS = {
    masen: ['Phủ định lịch sự (〜ません)', 4], mashita: ['Quá khứ lịch sự (〜ました)', 4], masendeshita: ['Phủ định quá khứ lịch sự (〜ませんでした)', 4], mashou: ['Rủ rê (〜ましょう)', 6],
    te: ['Thể て', 14], nai: ['Thể ない', 17], dict: ['Thể từ điển', 18], ta: ['Thể た', 19], nakatta: ['Phủ định quá khứ thông thường (〜なかった)', 20], tara: ['Điều kiện 〜たら', 25],
    pot: ['Thể khả năng', 27], vol: ['Thể ý chí (〜よう)', 31], imp: ['Thể mệnh lệnh', 33], proh: ['Thể cấm chỉ (〜な)', 33], ba: ['Thể điều kiện 〜ば', 35], pass: ['Thể bị động', 37], caus: ['Thể sai khiến', 48],
  };
  const AFORMS = { aNeg: ['Phủ định (〜くない／〜じゃない)', 8], aPast: ['Quá khứ (〜かった／〜だった)', 12], aPastNeg: ['Phủ định quá khứ (〜くなかった／〜じゃなかった)', 12], aTe: ['Thể nối câu (〜くて／〜で)', 16], aAdv: ['Trạng từ / なります (〜く／〜に)', 19] };
  const VOLONLY = new Set(['pot', 'vol', 'imp', 'proh', 'pass', 'caus']);
  const GNAME = { g1: 'Động từ nhóm 1', g2: 'Động từ nhóm 2', g3s: 'Động từ nhóm 3 (する)', g3k: 'Động từ nhóm 3 (来る)', ai: 'Tính từ đuôi い', na: 'Tính từ đuôi な' };

  function verbInfo(w) {
    if (/[〜／(（、]/.test(w)) return null;
    const toks = w.split(' ');
    if (toks.length > 2) return null;
    const last = toks[toks.length - 1], head = toks.length > 1 ? toks[0] + ' ' : '';
    const pl = jpPlain(last);
    if (/[てで](い|お)ります$|[てで]います$/.test(jpPlain(w))) return null;
    if (!/ます$/.test(last) || /(いらっしゃい|おっしゃい|なさい|ござい|ください)ます$/.test(pl)) return null;
    if (/^[おご]/.test(pl) && /します$/.test(pl)) return null;
    const mstem = last.slice(0, -2), x = { kind: 'v', head, mstem, nonvol: NONVOL.has(pl) || /が $/.test(head) };
    const k = mstem.match(/^(.*)来\[き\]$/);
    if (k) return { ...x, g: 'g3k', pre: k[1] };
    if (mstem.endsWith('し')) {
      // する-verb: danh từ Hán ≥ 2 chữ (勉強, 買い物, 長生き), katakana, ≥ 3 hiragana (びっくり), hoặc 〜に/〜を します
      const base = mstem.slice(0, -1), bp = jpPlain(base), nk = (bp.match(/[㐀-鿿々]/g) || []).length;
      const suru = base === '' || /[ァ-ヶー]$/.test(bp) || nk >= 2 || (nk === 0 && bp.length >= 3) || /[にをが]$/.test(bp);
      if (suru) return { ...x, g: 'g3s', pre: base };
    }
    const c = mstem.slice(-1);
    if (/できます$/.test(pl)) return { ...x, g: 'g2', nonvol: true };
    if (c === ']' || E_ROW.includes(c) || (ICHIDAN_I.has(pl) && jpRead(last) !== 'ふります')) return { ...x, g: 'g2' };
    if (G1[c]) return { ...x, g: 'g1', iku: /行き$/.test(jpPlain(mstem)) || jpPlain(mstem) === 'いき' };
    return null;
  }
  const ADJ_STOP = new Set(['はい', 'ぐらい', 'くらい', 'だいたい', 'どんな', 'こんな', 'そんな', 'あんな', 'みんな', 'ない', 'お祝い', '二日酔い', 'におい', '間違い', '違い', '手伝い', 'お見舞い']);
  function adjInfo(w) {
    if (/[〜／(（]/.test(w)) return null;
    const toks = w.split(' ');
    if (toks.length > 2) return null;
    if (toks.length === 2 && !/[がはも]$/.test(toks[0]) && toks[0] !== 'ちょうど') return null;
    const last = toks[toks.length - 1], head = toks.length > 1 ? toks[0] + ' ' : '', pl = jpPlain(last);
    if (ADJ_STOP.has(pl) || ADJ_STOP.has(jpPlain(w)) || /ください$/.test(pl) || pl.length < 2) return null;
    if (/な$/.test(last) && !/^(大き|小さ|おかし)な$/.test(pl)) return { kind: 'a', g: 'na', head, stem: last.slice(0, -1) };
    if (/い$/.test(last) && /[ぁ-ん]い$|\]い$/.test(last)) return { kind: 'a', g: 'ai', head, stem: /いい$/.test(pl) ? last.slice(0, -2) + 'よ' : last.slice(0, -1), ii: /いい$/.test(pl) };
    return null;
  }
  // Trả về { a: dạng đúng (có furigana), acc: các cách viết được chấp nhận khi gõ }
  function conj(x, f, gOverride) {
    const g = gOverride || x.g, h = x.head;
    if (x.kind === 'a') {
      const s = x.stem;
      const T = g === 'ai'
        ? { aNeg: [s + 'くない', s + 'くないです', s + 'くありません'], aPast: [s + 'かった', s + 'かったです'], aPastNeg: [s + 'くなかった', s + 'くなかったです', s + 'くありませんでした'], aTe: [s + 'くて'], aAdv: [s + 'く'] }
        : { aNeg: [s + 'じゃない', s + 'ではない', s + 'じゃありません', s + 'ではありません'], aPast: [s + 'だった', s + 'でした'], aPastNeg: [s + 'じゃなかった', s + 'ではなかった', s + 'じゃありませんでした', s + 'ではありませんでした'], aTe: [s + 'で'], aAdv: [s + 'に'] };
      return T[f] ? { a: h + T[f][0], acc: T[f].map((v) => h + v) } : null;
    }
    const P = { masen: 'ません', mashita: 'ました', masendeshita: 'ませんでした', mashou: 'ましょう' };
    if (P[f]) return { a: h + x.mstem + P[f], acc: [h + x.mstem + P[f]] };
    if (VOLONLY.has(f) && x.nonvol) return null;
    let r;
    if (g === 'g1') {
      const s = x.mstem.slice(0, -1), c = x.mstem.slice(-1);
      if (!G1[c]) return null;
      const [A, U, E, O] = G1[c], te = x.iku ? 'って' : TE[c], ta = te.slice(0, -1) + (te.endsWith('で') ? 'だ' : 'た');
      r = { nai: s + A + 'ない', dict: s + U, te: s + te, ta: s + ta, nakatta: s + A + 'なかった', tara: s + ta + 'ら', pot: s + E + 'る', vol: s + O + 'う', imp: s + E, proh: s + U + 'な', ba: s + E + 'ば', pass: s + A + 'れる', caus: s + A + 'せる' };
      if (jpPlain(x.mstem) === 'あり') { r.nai = 'ない'; r.nakatta = 'なかった'; }
    } else if (g === 'g2') {
      const s = x.mstem;
      r = { nai: s + 'ない', dict: s + 'る', te: s + 'て', ta: s + 'た', nakatta: s + 'なかった', tara: s + 'たら', pot: s + 'られる', vol: s + 'よう', imp: s + 'ろ', proh: s + 'るな', ba: s + 'れば', pass: s + 'られる', caus: s + 'させる' };
    } else if (g === 'g3s') {
      const b = x.pre ?? x.mstem.slice(0, -1);
      r = { nai: b + 'しない', dict: b + 'する', te: b + 'して', ta: b + 'した', nakatta: b + 'しなかった', tara: b + 'したら', pot: b + 'できる', vol: b + 'しよう', imp: b + 'しろ', proh: b + 'するな', ba: b + 'すれば', pass: b + 'される', caus: b + 'させる' };
    } else if (g === 'g3k') {
      const p = x.pre;
      r = { nai: p + '来[こ]ない', dict: p + '来[く]る', te: p + '来[き]て', ta: p + '来[き]た', nakatta: p + '来[こ]なかった', tara: p + '来[き]たら', pot: p + '来[こ]られる', vol: p + '来[こ]よう', imp: p + '来[こ]い', proh: p + '来[く]るな', ba: p + '来[く]れば', pass: p + '来[こ]られる', caus: p + '来[こ]させる' };
    }
    if (!r || !r[f]) return null;
    const acc = [h + r[f]];
    if (f === 'pot' && g === 'g2') acc.push(h + x.mstem + 'れる'); // ら抜き (văn nói) vẫn chấp nhận khi gõ
    return { a: h + r[f], acc };
  }
  // Phương án sai "hợp lý": chia nhầm nhóm, nhầm đuôi て, hoặc dạng khác của cùng từ
  function conjWrongs(x, f, correct, n = 50) {
    const c1 = [], c2 = [], c3 = [];
    if (x.kind === 'a') {
      const other = { ...x, stem: x.g === 'ai' ? x.stem : x.stem, g: x.g === 'ai' ? 'na' : 'ai' };
      if (x.g === 'ai' && !x.ii) { const y = { ...x, g: 'na', stem: x.stem + 'い' }; const r = conj(y, f); if (r) c1.push(r.a); }
      if (x.g === 'na') { const r = conj(other, f); if (r) c1.push(r.a); }
      if (x.ii) { const s = x.stem.slice(0, -1) + 'い'; c1.push(...{ aNeg: [s + 'くない'], aPast: [s + 'かった'], aPastNeg: [s + 'くなかった'], aTe: [s + 'くて'], aAdv: [s + 'く'] }[f]); }
      const s = x.head + (x.ii ? x.stem.slice(0, -1) + 'い' : x.stem); // lỗi sai điển hình của người học
      const TYP = x.g === 'ai'
        ? { aNeg: ['いくない', 'じゃない', 'いじゃありません'], aPast: ['いでした', 'いだった', 'かったでした'], aPastNeg: ['くないでした', 'いじゃなかった', 'いくなかった'], aTe: ['いで', 'くで', 'いくて'], aAdv: ['いに', 'に', 'いく'] }
        : { aNeg: ['なじゃない', 'くない', 'なくない'], aPast: ['かった', 'なだった', 'なでした'], aPastNeg: ['くなかった', 'なじゃなかった', 'じゃないでした'], aTe: ['くて', 'なで', 'なくて'], aAdv: ['く', 'なに', 'なく'] };
      c2.push(...(TYP[f] || []).map((e) => s + e));
      for (const k of Object.keys(AFORMS)) if (k !== f && AFORMS[k][1] <= n) { const r = conj(x, k); if (r) c3.push(r.a); }
    } else {
      for (const g of ['g1', 'g2', 'g3s']) {
        if (g === x.g || x.g === 'g3k') continue;
        if (g === 'g3s' && !x.mstem.endsWith('し')) continue;
        const r = conj(x, f, g); if (r) c1.push(r.a);
      }
      if (['te', 'ta', 'tara'].includes(f) && x.g === 'g1') {
        const s = x.mstem.slice(0, -1);
        for (const te of ['って', 'んで', 'いて', 'して']) { const t = f === 'te' ? te : te.slice(0, -1) + (te.endsWith('で') ? 'だ' : 'た') + (f === 'tara' ? 'ら' : ''); c2.push(x.head + s + t); }
      }
      if (['masen', 'mashita', 'masendeshita', 'mashou'].includes(f)) c2.push(x.head + x.mstem + 'ます', x.head + x.mstem + 'ませんだった');
      if (x.g === 'g3k') for (const rd of ['き', 'く', 'こ']) { const r = conj(x, f); if (r) c2.push(r.a.replace(/来\[[きくこ]\]/, '来[' + rd + ']')); }
      for (const k of Object.keys(VFORMS)) if (k !== f && VFORMS[k][1] <= n) { const r = conj(x, k); if (r) c3.push(r.a); }
    }
    return distract(correct, [...shuffle(c1), ...shuffle(c2), ...shuffle(c3)], 3, jpPlain);
  }
  function conjPool(n) {
    const out = [];
    for (let k = 1; k <= n; k++) {
      const L = lessonByN(k); if (!L) continue;
      for (const v of lessonVocab(L)) { const i = verbInfo(v.w) || adjInfo(v.w); if (i) out.push({ ...v, ...i, n: k }); }
    }
    return uniqBy(out, (x) => jpPlain(x.w));
  }
  function uniqBy(a, f) { const s = new Set(); return a.filter((x) => { const k = f(x); if (s.has(k)) return false; s.add(k); return true; }); }
  function formsAt(n, kind) {
    const F = kind === 'a' ? AFORMS : VFORMS, all = Object.keys(F).filter((k) => F[k][1] <= n), now = all.filter((k) => F[k][1] === n);
    return { all, now };
  }
  function conjSummary(x, n) {
    const F = x.kind === 'a' ? AFORMS : VFORMS;
    const ks = x.kind === 'a' ? Object.keys(F).filter((k) => F[k][1] <= n) : ['dict', 'nai', 'te', 'ta', 'pot', 'vol', 'ba', 'pass', 'caus'].filter((k) => F[k][1] <= n);
    const parts = ks.map((k) => { const r = conj(x, k); return r ? `${F[k][0].replace(/ \(.*\)$/, '')}: <span class="jp">${jpHTML(r.a)}</span>` : ''; }).filter(Boolean);
    return `<b>${GNAME[x.g]}</b>${parts.length ? ' · ' + parts.join(' · ') : ''}`;
  }
  function genConj(L, typed) {
    const n = L.n, pool = conjPool(n); if (!pool.length) return [];
    const own = pool.filter((x) => x.n === n), items = [];
    for (let tries = 0; items.length < 14 && tries < 200; tries++) {
      const x = own.length && Math.random() < 0.6 ? pickOne(own) : pickOne(pool);
      const { all, now } = formsAt(n, x.kind); if (!all.length) continue;
      const f = now.length && Math.random() < 0.7 ? pickOne(now) : pickOne(all);
      const r = conj(x, f); if (!r) continue;
      const id = (typed ? 'cT:' : 'cP:') + jpPlain(x.w) + ':' + f;
      if (items.some((i) => i.id === id)) continue;
      const label = (x.kind === 'a' ? AFORMS : VFORMS)[f][0];
      const q = `<div class="jp qbig">${jpHTML(x.w)}</div><div class="muted">${esc(x.vi)}</div><div class="ask">→ ${esc(label)}</div>`;
      const ex = conjSummary(x, n);
      if (typed) items.push({ t: 'type', id, n, lab: 'Chia thể (gõ)', q, acc: r.acc.flatMap((a) => [normKana(jpRead(a)), normKana(jpPlain(a))]), show: jpHTML(r.a), pl: jpRead(r.a), ex });
      else { const it = makeMC({ id, n, lab: 'Chia thể (chọn)', q, pl: jpRead(r.a), ex }, jpOpt(r.a), conjWrongs(x, f, r.a, n).map(jpOpt)); if (it) items.push(it); }
    }
    return items;
  }

  // ---------- Kho dữ liệu ----------
  const vocabOf = (n) => { const L = lessonByN(n); return L ? lessonVocab(L).map((v) => ({ ...v, n })) : []; };
  function vocabNear(n, span = 4) { let a = []; for (let k = Math.max(1, n - span); k <= Math.min(n + 1, 50); k++) if (k !== n) a = a.concat(vocabOf(k)); return a; }
  const prio = (own, near) => [...shuffle(own.slice()), ...shuffle(near.slice())];
  function sentsNear(n, span = 3) { let a = []; for (let k = Math.max(1, n - span); k <= Math.min(n + 1, 50); k++) { const L = lessonByN(k); if (L && k !== n) a = a.concat(lessonSents(L)); } return a; }

  // ---------- Từ vựng ----------
  function genVMean(L) {
    const vs = vocabOf(L.n), near = vocabNear(L.n);
    return vs.map((v) => makeMC({ id: 'vM:' + jpPlain(v.w), n: L.n, lab: 'Từ → nghĩa', q: `<div class="jp qbig">${jpHTML(v.w)}</div>`, pl: jpRead(v.w), ex: v.hv ? 'Hán Việt: ' + esc(v.hv) : '' },
      esc(v.vi), distract(v, prio(vs, near), 3, (x) => x.vi.toLowerCase()).map((x) => esc(x.vi)))).filter(Boolean);
  }
  function genVWord(L) {
    const vs = vocabOf(L.n), near = vocabNear(L.n);
    return vs.map((v) => makeMC({ id: 'vW:' + jpPlain(v.w), n: L.n, lab: 'Nghĩa → từ', q: `<div class="qvi">${esc(v.vi)}</div>`, pl: jpRead(v.w), ex: v.hv ? 'Hán Việt: ' + esc(v.hv) : '' },
      jpOpt(v.w), distract(v, prio(vs, near), 3, (x) => jpPlain(x.w)).map((x) => jpOpt(x.w)))).filter(Boolean);
  }
  const DAK = { か: 'が', き: 'ぎ', く: 'ぐ', け: 'げ', こ: 'ご', さ: 'ざ', し: 'じ', す: 'ず', せ: 'ぜ', そ: 'ぞ', た: 'だ', て: 'で', と: 'ど', は: 'ば', ひ: 'び', ふ: 'ぶ', へ: 'べ', ほ: 'ぼ' };
  const UNDAK = Object.fromEntries(Object.entries(DAK).map(([a, b]) => [b, a]));
  function mutateReading(r) {
    const ch = [...r], out = new Set(), put = (i, del, ins) => out.add([...ch.slice(0, i), ...ins, ...ch.slice(i + del)].join(''));
    ch.forEach((c, i) => {
      if (DAK[c]) put(i, 1, [DAK[c]]);
      if (UNDAK[c]) put(i, 1, [UNDAK[c]]);
      if ('ゃゅょ'.includes(c)) put(i, 1, ['やゆよ'['ゃゅょ'.indexOf(c)]]);
      if (c === 'う' && i > 0 && 'うお'.includes(VOWEL[ch[i - 1]] || '')) put(i, 1, []);
      if (c === 'っ') put(i, 1, []);
      if (i > 0 && 'かきくけこさしすせそたちつてとぱぴぷぺぽ'.includes(c) && ch[i - 1] !== 'っ' && ch[i - 1] !== 'ん') put(i, 0, ['っ']);
      if (i < ch.length - 1 && VOWEL[c] === 'お' && ch[i + 1] !== 'う' && !'ゃゅょ'.includes(ch[i + 1])) put(i + 1, 0, ['う']);
      if (c === 'い' && i > 0 && VOWEL[ch[i - 1]] === 'え') put(i, 1, []);
    });
    out.delete(r);
    return shuffle([...out]);
  }
  function genVRead(L) {
    const vs = vocabOf(L.n).filter((v) => hasKanji(jpPlain(cleanWord(v.w))));
    const near = vocabNear(L.n, 6).filter((v) => hasKanji(v.w));
    return vs.map((v) => {
      const w = cleanWord(v.w), r = jpRead(w);
      const muts = mutateReading(r).slice(0, 3), others = shuffle([...vs, ...near].map((x) => jpRead(cleanWord(x.w))).filter((x) => Math.abs(x.length - r.length) <= 2));
      return makeMC({ id: 'vR:' + jpPlain(w), n: L.n, lab: 'Cách đọc kanji', q: `<div class="jp qbig">${esc(jpPlain(w))}</div><div class="muted">${esc(v.vi)}</div>`, pl: r, ex: `<span class="jp">${jpHTML(w)}</span>${v.hv ? ' · Hán Việt: ' + esc(v.hv) : ''}` },
        `<span class="jp">${esc(r)}</span>`, distract(r, [...muts, ...others], 3).map((x) => `<span class="jp">${esc(x)}</span>`));
    }).filter(Boolean);
  }
  function genVListen(L) {
    const vs = vocabOf(L.n), near = vocabNear(L.n);
    return vs.map((v) => makeMC({ id: 'vL:' + jpPlain(v.w), n: L.n, lab: 'Nghe → nghĩa', au: jpRead(v.w), q: '<button class="big-audio" data-act="qAudio">🔊 Nghe lại</button>', ex: `<span class="jp">${jpHTML(v.w)}</span>` },
      esc(v.vi), distract(v, prio(vs, near), 3, (x) => x.vi.toLowerCase()).map((x) => esc(x.vi)))).filter(Boolean);
  }
  function genVType(L) {
    return vocabOf(L.n).filter((v) => !/[／]/.test(v.w)).map((v) => {
      const w = cleanWord(v.w);
      return { t: 'type', id: 'vT:' + jpPlain(w), n: L.n, lab: 'Gõ từ (romaji/kana)', q: `<div class="qvi">${esc(v.vi)}</div>${v.hv ? `<div class="muted">Hán Việt: ${esc(v.hv)}</div>` : ''}`, acc: [normKana(jpRead(w)), normKana(jpPlain(w))], show: jpHTML(w), pl: jpRead(w) };
    });
  }
  function genVMatch(L) {
    const vs = shuffle(vocabOf(L.n)), items = [];
    for (let i = 0; i + 3 <= vs.length; i += 5) {
      const grp = vs.slice(i, i + 5); if (grp.length < 3) break;
      const pairs = grp.map((v) => [jpHTML(v.w), v.vi, jpRead(v.w)]);
      items.push({ t: 'match', id: 'vX:' + L.n + ':' + i, n: L.n, lab: 'Ghép từ với nghĩa', pairs, left: shuffle(pairs.map((_, k) => k)), right: shuffle(pairs.map((_, k) => k)), sel: null, done: [], miss: 0 });
    }
    return items;
  }

  // ---------- Ngữ pháp & câu ----------
  function genGPart(L) {
    return shuffle(lessonSents(L).filter((s) => s.jp.split(' ').some(isPart))).map((s) => {
      const toks = s.jp.split(' '), idxs = toks.map((t, i) => (isPart(t) && i > 0 ? i : -1)).filter((i) => i >= 0);
      if (!idxs.length) return null;
      const idx = pickOne(idxs), ans = stripP(toks[idx]), punct = (toks[idx].match(/[。、？！]+$/) || [''])[0];
      const q = `<div class="jp quiz-s">${toks.map((t, j) => (j === idx ? `<span class="blank">（　）</span>${punct}` : jpHTML(t))).join('')}</div><div class="muted">${esc(s.vi)}</div>`;
      const wrong = shuffle(PARTICLES.filter((p) => p !== ans && (p !== 'か' || ans === 'か'))).slice(0, 3);
      return makeMC({ id: 'gP:' + jpPlain(s.jp) + ':' + idx, n: L.n, lab: 'Điền trợ từ', q, pl: jpRead(s.jp), ex: `<span class="jp">${jpHTML(s.jp)}</span>` }, esc(ans), wrong.map(esc));
    }).filter(Boolean);
  }
  function genGWord(L) {
    const sents = lessonSents(L);
    const tokPool = uniqBy([...sents, ...sentsNear(L.n, 2)].flatMap((s) => s.jp.split(' ').map(stripP)).filter((t) => t && !isPart(t) && !/^(です|ます|か|ね|よ)$/.test(jpPlain(t))), jpPlain);
    return shuffle(sents).map((s) => {
      const toks = s.jp.split(' '), cand = toks.map((t, i) => (!isPart(t) && stripP(t) && jpPlain(stripP(t)).length >= 2 ? i : -1)).filter((i) => i >= 0);
      if (!cand.length || toks.length < 3) return null;
      const idx = pickOne(cand), ans = stripP(toks[idx]), punct = toks[idx].slice(ans.length), tail = jpPlain(ans).slice(-1);
      const pool = [...shuffle(tokPool.filter((t) => jpPlain(t).slice(-1) === tail)), ...shuffle(tokPool.slice())];
      const q = `<div class="jp quiz-s">${toks.map((t, j) => (j === idx ? `<span class="blank">（　　）</span>${esc(punct)}` : jpHTML(t))).join('')}</div><div class="muted">${esc(s.vi)}</div>`;
      return makeMC({ id: 'gW:' + jpPlain(s.jp) + ':' + idx, n: L.n, lab: 'Điền từ thích hợp', q, pl: jpRead(s.jp), ex: `<span class="jp">${jpHTML(s.jp)}</span>` }, jpOpt(ans), distract(ans, pool, 3, jpPlain).map(jpOpt));
    }).filter(Boolean);
  }
  const REP = { は: 'で', が: 'で', を: 'に', に: 'を', で: 'に', へ: 'で', と: 'を', も: 'を', の: 'を', から: 'を', まで: 'を', より: 'を', や: 'を' };
  function corrupt(toks) {
    const out = [], P = toks.map((t, i) => (PARTICLES.includes(t) && t !== 'か' && i > 0 ? i : -1)).filter((i) => i >= 0);
    for (const i of shuffle(P.slice())) { const c = toks.slice(); [c[i - 1], c[i]] = [c[i], c[i - 1]]; out.push(c); break; }
    if (P.length >= 2) { const [i, j] = shuffle(P.slice()); if (toks[i] !== toks[j]) { const c = toks.slice(); [c[i], c[j]] = [c[j], c[i]]; out.push(c); } }
    for (const i of shuffle(P.slice())) { if (REP[toks[i]]) { const c = toks.slice(); c[i] = REP[toks[i]]; out.push(c); break; } }
    if (toks.length >= 3) out.push([toks[toks.length - 1], ...toks.slice(0, -1)]);
    return out;
  }
  function genGPick(L) {
    return shuffle(lessonSents(L)).map((s) => {
      const toks = s.jp.split(' ').map(stripP).filter(Boolean), end = sentEnd(s.jp);
      if (toks.length < 3) return null;
      const ok = toks.join(' ') + end, bad = distract(ok, shuffle(corrupt(toks)).map((c) => c.join(' ') + end), 3, jpPlain);
      if (bad.length < 2) return null;
      return makeMC({ id: 'gK:' + jpPlain(s.jp), n: L.n, lab: 'Chọn câu đúng', q: `<div class="qvi">${esc(s.vi)}</div>`, pl: jpRead(s.jp) }, jpOpt(ok), bad.map(jpOpt));
    }).filter(Boolean);
  }
  function genGMean(L) {
    const own = L.g.map((p) => ({ p: p[0], m: p[1] })), near = [];
    for (let k = Math.max(1, L.n - 6); k <= L.n; k++) { const M = lessonByN(k); if (M && k !== L.n) M.g.forEach((p) => near.push({ p: p[0], m: p[1] })); }
    const items = [];
    for (const g of own) {
      const pool = prio(own, near);
      items.push(makeMC({ id: 'gM:' + g.p, n: L.n, lab: 'Mẫu ngữ pháp → nghĩa', q: `<div class="jp pattern">${jpHTML(g.p)}</div>` }, esc(g.m), distract(g, pool, 3, (x) => x.m).map((x) => esc(x.m))));
      items.push(makeMC({ id: 'gN:' + g.p, n: L.n, lab: 'Nghĩa → mẫu ngữ pháp', q: `<div class="qvi">${esc(g.m)}</div>` }, jpOpt(g.p), distract(g, pool, 3, (x) => x.p).map((x) => jpOpt(x.p))));
    }
    return shuffle(items.filter(Boolean));
  }
  function orderItem(s, n, listen) {
    const toks = s.jp.split(' ').map(stripP).filter(Boolean);
    if (toks.length < 3 || toks.length > 9) return null;
    let pool = toks.map((t, i) => ({ t, i }));
    for (let k = 0; k < 6 && pool.map((p) => p.i).join() === toks.map((_, i) => i).join(); k++) pool = shuffle(pool);
    return { t: 'order', id: (listen ? 'lD:' : 'gO:') + jpPlain(s.jp), n, lab: listen ? 'Nghe rồi sắp xếp' : 'Sắp xếp thành câu', toks, pool, end: sentEnd(s.jp), vi: s.vi, au: listen ? jpRead(s.jp) : '', hideVi: !!listen, picked: [] };
  }
  const genGOrder = (L) => shuffle(lessonSents(L)).map((s) => orderItem(s, L.n, false)).filter(Boolean);
  const genLDict = (L) => shuffle(lessonSents(L)).map((s) => orderItem(s, L.n, true)).filter(Boolean);
  function genSMean(L, listen) {
    const own = lessonSents(L), near = sentsNear(L.n);
    return shuffle(own.slice()).map((s) => makeMC(listen
      ? { id: 'lS:' + jpPlain(s.jp), n: L.n, lab: 'Nghe câu → nghĩa', au: jpRead(s.jp), q: '<button class="big-audio" data-act="qAudio">🔊 Nghe lại</button>', ex: `<span class="jp">${jpHTML(s.jp)}</span>` }
      : { id: 'sM:' + jpPlain(s.jp), n: L.n, lab: 'Đọc câu → nghĩa', q: `<div class="jp quiz-s">${jpHTML(s.jp)}</div>`, pl: jpRead(s.jp) },
    esc(s.vi), distract(s, prio(own, near), 3, (x) => x.vi.toLowerCase()).map((x) => esc(x.vi)))).filter(Boolean);
  }
  function genDResp(L) {
    const d = L.d.map((x) => { const [sp, jp, vi] = x.split('|'); return { sp, jp: jp.trim(), vi: (vi || '').trim() }; });
    let others = []; for (let k = Math.max(1, L.n - 3); k <= Math.min(50, L.n + 2); k++) { const M = lessonByN(k); if (M && k !== L.n) others = others.concat(M.d.map((x) => ({ jp: x.split('|')[1].trim() }))); }
    const items = [];
    for (let i = 0; i < d.length - 1; i++) {
      if (d[i].sp === d[i + 1].sp) continue;
      const same = d.filter((_, j) => j !== i && j !== i + 1);
      const pool = [...shuffle(same).slice(0, 1), ...shuffle(others)];
      items.push(makeMC({ id: 'dR:' + L.n + ':' + i, n: L.n, lab: 'Hội thoại: chọn câu đáp', q: `<div class="dprompt"><b>${esc(d[i].sp)}:</b> <span class="jp">${jpHTML(d[i].jp)}</span>${LV.showVi ? `<div class="muted">${esc(d[i].vi)}</div>` : ''}</div><div class="ask">${esc(d[i + 1].sp)} trả lời thế nào?</div>`, pl: jpRead(d[i + 1].jp), ex: esc(d[i + 1].vi) },
        jpOpt(d[i + 1].jp), distract(d[i + 1], pool, 3, (x) => jpPlain(x.jp)).map((x) => jpOpt(x.jp))));
    }
    return shuffle(items.filter(Boolean));
  }
  const genSpeak = (L) => shuffle(lessonSents(L).filter((s) => s.src !== 'd')).map((s) => ({ t: 'speak', id: 'sp:' + jpPlain(s.jp), n: L.n, lab: 'Nói bằng tiếng Nhật', jp: s.jp, vi: s.vi }));

  // ---------- Danh sách dạng bài ----------
  const MODES = [
    { g: 'Từ vựng', k: 'vMean', t: 'Từ → nghĩa', i: '📖', gen: genVMean, max: 25 },
    { g: 'Từ vựng', k: 'vWord', t: 'Nghĩa → từ', i: '🔁', gen: genVWord, max: 25 },
    { g: 'Từ vựng', k: 'vRead', t: 'Cách đọc kanji', i: '漢', gen: genVRead, max: 20 },
    { g: 'Từ vựng', k: 'vListen', t: 'Nghe → nghĩa', i: '👂', gen: genVListen, max: 20 },
    { g: 'Từ vựng', k: 'vType', t: 'Gõ từ (nhớ chủ động)', i: '⌨️', gen: genVType, max: 20 },
    { g: 'Từ vựng', k: 'vMatch', t: 'Ghép cặp', i: '🧩', gen: genVMatch, max: 6 },
    { g: 'Ngữ pháp', k: 'gMean', t: 'Hiểu mẫu ngữ pháp', i: '📐', gen: genGMean, max: 12 },
    { g: 'Ngữ pháp', k: 'gPart', t: 'Điền trợ từ', i: 'は', gen: genGPart, max: 12 },
    { g: 'Ngữ pháp', k: 'gWord', t: 'Điền từ thích hợp', i: '✏️', gen: genGWord, max: 12 },
    { g: 'Ngữ pháp', k: 'gPick', t: 'Chọn câu đúng', i: '✅', gen: genGPick, max: 12 },
    { g: 'Ngữ pháp', k: 'gOrder', t: 'Sắp xếp câu', i: '🔀', gen: genGOrder, max: 10 },
    { g: 'Ngữ pháp', k: 'cPick', t: 'Chia thể (chọn)', i: '🔧', gen: (L) => genConj(L, false), max: 12, min: 4 },
    { g: 'Ngữ pháp', k: 'cType', t: 'Chia thể (gõ)', i: '🛠', gen: (L) => genConj(L, true), max: 12, min: 4 },
    { g: 'Đọc · Nghe · Nói', k: 'sMean', t: 'Đọc câu → nghĩa', i: '👀', gen: (L) => genSMean(L, false), max: 12 },
    { g: 'Đọc · Nghe · Nói', k: 'lSent', t: 'Nghe câu → nghĩa', i: '🎧', gen: (L) => genSMean(L, true), max: 12 },
    { g: 'Đọc · Nghe · Nói', k: 'lDict', t: 'Nghe rồi sắp xếp', i: '📝', gen: genLDict, max: 10 },
    { g: 'Đọc · Nghe · Nói', k: 'dResp', t: 'Hội thoại: chọn câu đáp', i: '💬', gen: genDResp, max: 10 },
    { g: 'Đọc · Nghe · Nói', k: 'speak', t: 'Nói (Việt → Nhật)', i: '🎤', gen: genSpeak, max: 8 },
  ];
  const modeBy = (k) => MODES.find((m) => m.k === k);
  const modesFor = (L) => MODES.filter((m) => !m.min || L.n >= m.min);
  const MODE_LAB = { test: 'Kiểm tra tổng hợp', cumul: 'Ôn tích lũy', wrong: 'Ôn câu sai' };
  function genTest(L) {
    const plan = [['vMean', 3], ['vRead', 2], ['vListen', 1], ['vType', 1], ['gMean', 1], ['gPart', 2], ['gPick', 2], ['gWord', 1], ['gOrder', 2], ['cPick', 2], ['sMean', 1], ['lSent', 1], ['dResp', 1], ['speak', 1]];
    return plan.flatMap(([k, c]) => { const m = modeBy(k); return !m.min || L.n >= m.min ? m.gen(L).slice(0, c) : []; });
  }
  function genCumul(L) {
    const ks = ['vMean', 'vWord', 'vRead', 'vListen', 'gPart', 'gPick', 'gWord', 'gOrder', 'cPick', 'sMean', 'lSent', 'dResp'], items = [];
    for (let tries = 0; items.length < 20 && tries < 80; tries++) {
      const n = 1 + Math.floor(Math.random() * L.n), M = lessonByN(n), m = modeBy(pickOne(ks));
      if (!M || (m.min && n < m.min)) continue;
      const it = shuffle(m.gen(M))[0];
      if (it && !items.some((x) => x.id === it.id)) items.push({ ...it, lab: it.lab + ' · Bài ' + n });
    }
    return items;
  }

  // ---------- Phiên luyện tập ----------
  const curItem = () => (LV.quiz ? LV.quiz.items[LV.quiz.i] : null);
  function autoPlay() { const it = curItem(); if (it && it.au && !LV.quiz.fb) setTimeout(() => speak(it.au), 250); }
  function startEx(k) {
    const L = lessonByN(LV.n); if (!L) return;
    let items;
    if (k === 'test') items = genTest(L);
    else if (k === 'cumul') items = genCumul(L);
    else if (k === 'wrong') items = shuffle(structuredClone((S.lessons[L.n] || {}).wrong || [])).slice(0, 20);
    else { const m = modeBy(k); items = m.gen(L).slice(0, m.max); }
    if (!items.length) { toast('Bài này chưa có đủ dữ liệu cho dạng bài này.'); return; }
    LV.quiz = { k, items, i: 0, score: 0, fb: null, missed: 0 };
    LV.rev = {}; LV.heard = null; lastAct = Date.now();
    render(); window.scrollTo(0, 0); autoPlay();
  }
  function resetItem(it) { const c = structuredClone(it); if (c.t === 'order') c.picked = []; if (c.t === 'match') Object.assign(c, { sel: null, done: [], miss: 0, bad: null }); delete c.typed; return c; }
  function recordWrong(it, ok) {
    const st = lessonState(it.n), w = st.wrong || (st.wrong = []);
    const i = w.findIndex((x) => x.id === it.id);
    if (ok) { if (i >= 0) w.splice(i, 1); } else if (i < 0) { w.unshift(resetItem(it)); if (w.length > 60) w.length = 60; }
  }
  function quizAnswer(ok) {
    const Q = LV.quiz; if (Q.fb) return;
    const it = curItem();
    Q.fb = { ok }; if (ok) Q.score++; else Q.missed++;
    recordWrong(it, ok); save(); tick(); render();
    if (it.pl && it.t !== 'speak') setTimeout(() => speak(it.pl), 150);
  }
  function quizNext() {
    const Q = LV.quiz; if (!Q) return;
    Q.i++; Q.fb = null; LV.heard = null; LV.rev = {};
    if (Q.i >= Q.items.length) {
      const pct = Math.round((Q.score / Q.items.length) * 100), st = lessonState(LV.n);
      if (Q.k === 'test') { st.best = Math.max(st.best || 0, pct); if (pct >= 80) st.done = true; }
      if (Q.k === 'wrong') st.wrongDay = dateStr();
      else if (Q.k !== 'wrong' && Q.k !== 'cumul') { st.ex = st.ex || {}; st.ex[Q.k] = Math.max(st.ex[Q.k] || 0, pct); }
      save();
    }
    render(); autoPlay();
  }
  function typeCheck(v) {
    const it = curItem(); if (!it || it.t !== 'type' || LV.quiz.fb) return;
    const raw = v.trim(); if (!raw) return;
    it.typed = raw;
    const a1 = normKana(romaToKana(raw)), a2 = normKana(raw);
    quizAnswer(it.acc.includes(a1) || it.acc.includes(a2));
  }
  function lessonMastery(L) {
    const ms = modesFor(L), ex = (S.lessons[L.n] || {}).ex || {};
    return { ok: ms.filter((m) => (ex[m.k] || 0) >= 80).length, total: ms.length };
  }

  function lessonState(n) { return S.lessons[n] || (S.lessons[n] = {}); }
  function openLesson(n) {
    const L = lessonByN(n); if (!L) return;
    const st = lessonState(n), first = !st.open;
    if (first) st.open = Date.now();
    Object.assign(LV, { n: +n, step: 'vocab', role: null, rev: {}, quiz: null, heard: null });
    tab = 'lessons'; location.hash = 'lessons';
    save(); render(); window.scrollTo(0, 0);
    if (first) toast('Đã thêm ' + lessonVocab(L).length + ' từ của bài ' + n + ' vào bộ thẻ "Từ vựng theo bài".');
  }

  function vLessonList() {
    const wk = weekNo(), thisWeek = (WEEK_LESSONS[wk] || []);
    const row = (L) => {
      const st = S.lessons[L.n] || {}, ms = lessonMastery(L);
      const status = st.done ? '<span class="pill okp">✓ Xong</span>' : st.open ? `<span class="pill new">Đang học${st.best ? ' · ' + st.best + '%' : ''}</span>` : '';
      return `<div class="lesson-row ${thisWeek.includes(L.n) ? 'thisweek' : ''}" data-act="openLesson" data-arg="${L.n}">
        <b class="ln">${L.n}</b><div><span class="jp">${jpHTML(L.t)}</span> <span class="muted">· ${esc(L.vt)}</span><br><small class="muted">${esc(L.goal)}</small></div>
        <div class="rs">${thisWeek.includes(L.n) ? '<span class="pill due">tuần này</span>' : ''}${status}${ms.ok ? `<small class="muted" title="Số dạng bài đã đạt ≥ 80%">💪 ${ms.ok}/${ms.total}</small>` : ''}</div></div>`;
    };
    const doneN = LESSONS.filter((L) => (S.lessons[L.n] || {}).done).length;
    return `<h2>Bài học (${doneN}/${LESSONS.length} bài đã xong)</h2>
      <div class="card tip">Học theo đúng <b>trình tự ngữ pháp của Minna no Nihongo</b> (bài 1–25 ≈ N5, bài 26–50 ≈ N4). Từ vựng, giải thích, câu ví dụ và hội thoại do app biên soạn riêng, đặt trong bối cảnh công ty IT, không chép từ sách gốc. Bạn vẫn có thể học song song với sách Minna bản tiếng Việt để có thêm bài tập và audio gốc.
        <br><br><b>Cách học mỗi bài (~2–3 giờ, chia 2–3 buổi):</b> Từ vựng → Ngữ pháp → Hội thoại (nghe, shadowing, đóng vai) → Luyện tập: làm từng dạng bài đến khi đạt ≥ 80% (💪), rồi làm <b>Kiểm tra tổng hợp</b> ≥ 80% để hoàn thành bài → ôn từ vựng mỗi ngày ở tab Thẻ.</div>
      <div class="card"><h3>Sơ cấp 1 (bài 1–25) · N5</h3>${LESSONS.filter((L) => L.n <= 25).map(row).join('')}</div>
      <div class="card"><h3>Sơ cấp 2 (bài 26–50) · N4</h3>${LESSONS.filter((L) => L.n > 25).map(row).join('') || '<p class="muted">Đang cập nhật…</p>'}</div>`;
  }

  function vLesson() {
    const L = lessonByN(LV.n); if (!L) { LV.n = null; return vLessonList(); }
    const prev = lessonByN(L.n - 1), next = lessonByN(L.n + 1);
    const steps = [['vocab', '① Từ vựng'], ['grammar', '② Ngữ pháp'], ['dialog', '③ Hội thoại'], ['quiz', '④ Luyện tập']];
    const toolbar = `<div class="row-gap lesson-tools">
      <button class="small" data-act="toggleFuri">${S.settings.furigana ? 'Ẩn' : 'Hiện'} furigana</button>
      <button class="small" data-act="toggleVi">${LV.showVi ? 'Ẩn' : 'Hiện'} tiếng Việt</button></div>`;
    let body = '';
    if (LV.step === 'vocab') {
      const vs = lessonVocab(L);
      body = `<div class="card"><div class="row-gap" style="justify-content:space-between"><h3>Từ vựng (${vs.length})</h3>
          <button data-act="playVocab">▶ Nghe tất cả</button></div>
        <div class="table-wrap"><table class="list vocab">${vs.map((v, i) => `<tr data-line="${i}">
          <td><button class="small" data-act="speak" data-arg="${esc(jpRead(v.w))}">🔊</button></td>
          <td class="jp big">${jpHTML(v.w)}</td><td class="vi-col">${esc(v.vi)}</td><td class="muted">${esc(v.hv)}</td></tr>`).join('')}</table></div>
        <p class="muted" style="margin-bottom:0">Các từ này đã có trong bộ thẻ <b>"Từ vựng theo bài"</b> (tab Thẻ). Cột cuối là âm Hán Việt — hãy dùng nó để đoán nghĩa kanji.</p></div>`;
    } else if (LV.step === 'grammar') {
      body = L.g.map((p, gi) => `<div class="card grammar"><div class="pattern jp">${jpHTML(p[0])}</div>
        <div class="gm"><b>${esc(p[1])}</b></div><p>${esc(p[2])}</p>
        ${p[3].map((x, xi) => { const [jp, vi] = x.split('|'); return `<div class="ex">
          <button class="small" data-act="speak" data-arg="${esc(jpRead(jp))}">🔊</button>
          <div><div class="jp exj">${jpHTML(jp)}</div>${LV.showVi ? `<div class="muted">${esc(vi)}</div>` : ''}</div></div>`; }).join('')}</div>`).join('');
    } else if (LV.step === 'dialog') {
      const speakers = [...new Set(L.d.map((x) => x.split('|')[0]))];
      body = `<div class="card"><div class="row-gap" style="justify-content:space-between;align-items:flex-start">
          <div><h3>Hội thoại</h3>${L.scene ? `<p class="muted" style="margin-top:-6px">${esc(L.scene)}</p>` : ''}</div>
          <div class="row-gap"><button data-act="playDialog">▶ Nghe cả bài</button><button data-act="shadow">🎧 Shadowing</button><button data-act="stopAudio">■</button></div></div>
        <div class="row-gap" style="margin-bottom:8px"><span class="muted">Đóng vai:</span>
          ${speakers.map((sp) => `<button class="small ${LV.role === sp ? 'primary' : ''}" data-act="role" data-arg="${esc(sp)}">${esc(sp)}</button>`).join('')}
          ${LV.role ? '<button class="small" data-act="role" data-arg="">Bỏ đóng vai</button>' : ''}</div>
        ${L.d.map((x, i) => { const [sp, jp, vi] = x.split('|'); const hide = LV.role === sp && !LV.rev[i];
          return `<div class="dline" data-line="${i}"><b class="sp">${esc(sp)}</b><div class="dl">
            ${hide ? `<div class="muted">🗣 Bạn nói: <i>${esc(vi)}</i></div><button class="small" data-act="revLine" data-arg="${i}">Hiện đáp án</button>`
              : `<div class="jp exj">${jpHTML(jp)}</div>${LV.showVi ? `<div class="muted">${esc(vi)}</div>` : ''}`}</div>
            <button class="small" data-act="speak" data-arg="${esc(jpRead(jp))}">🔊</button></div>`; }).join('')}
        <p class="muted" style="margin-bottom:0"><b>Shadowing:</b> app đọc từng câu rồi dừng một lúc để bạn nói đuổi theo, bắt chước cả ngữ điệu. <b>Đóng vai:</b> chọn 1 nhân vật, tự nói lời thoại của họ rồi bấm "Hiện đáp án".</p></div>`;
    } else {
      body = vQuiz(L);
    }
    return `<div class="row-gap" style="justify-content:space-between;margin-bottom:8px">
        <button class="small" data-act="lessonList">← Danh sách bài</button>
        <span class="row-gap">${prev ? `<button class="small" data-act="openLesson" data-arg="${prev.n}">‹ Bài ${prev.n}</button>` : ''}${next ? `<button class="small" data-act="openLesson" data-arg="${next.n}">Bài ${next.n} ›</button>` : ''}</span></div>
      <h2>Bài ${L.n} · <span class="jp">${jpHTML(L.t)}</span> <span class="muted" style="font-weight:400">${esc(L.vt)}</span></h2>
      <p class="muted" style="margin-top:-6px">🎯 Sau bài này bạn có thể: ${esc(L.goal)}</p>
      <div class="steps-nav">${steps.map(([k, l]) => `<button class="${LV.step === k ? 'primary' : ''}" data-act="lstep" data-arg="${k}">${l}</button>`).join('')}</div>
      ${toolbar}${body}
      ${LV.step !== 'quiz' ? `<div class="next-box"><button class="primary" data-act="stepDone">✓ Xong ${STEP_NAME[LV.step]} → ${STEP_NAME[STEP_ORDER[STEP_ORDER.indexOf(LV.step) + 1]]}</button></div>` : ''}`;
  }

  function vQuiz(L) {
    const Q = LV.quiz, st = S.lessons[L.n] || {}, ex = st.ex || {};
    if (!Q) {
      const ms = modesFor(L), mast = lessonMastery(L), wrongN = (st.wrong || []).length;
      const chip = (k) => (ex[k] != null ? `<span class="pill ${ex[k] >= 80 ? 'okp' : 'new'}">${ex[k]}%</span>` : '<span class="pill">mới</span>');
      const groups = [...new Set(ms.map((m) => m.g))], nxs = lessonNext(L.n), sug = nxs && nxs.step === 'quiz' ? nxs.mode : null;
      return `<div class="card">
          <div class="row-gap" style="justify-content:space-between"><h3 style="margin:0">Luyện tập bài ${L.n}</h3><span class="muted">💪 Thành thạo ${mast.ok}/${mast.total} dạng</span></div>
          <div class="bar" style="margin:10px 0"><i style="width:${Math.round((mast.ok / mast.total) * 100)}%"></i></div>
          <p class="muted" style="margin:0">Mỗi lần bấm vào một dạng, app sinh một bộ câu hỏi mới và xáo trộn đáp án, nên làm lại bao nhiêu lần cũng không trùng nhau. Mục tiêu: mọi dạng đều đạt <b>≥ 80%</b>, sau đó làm <b>Kiểm tra tổng hợp</b>. Phím tắt: <kbd>1</kbd>–<kbd>4</kbd> để chọn, <kbd>Enter</kbd> để sang câu tiếp.</p></div>
        <div class="ex-top">
          <button class="ex-mode primary-ish ${sug === 'test' ? 'suggest' : ''}" data-act="exStart" data-arg="test"><span class="ei">🏁</span><b>Kiểm tra tổng hợp</b><small>~22 câu trộn mọi dạng · ≥ 80% là hoàn thành bài${st.best ? ' · cao nhất ' + st.best + '%' : ''}</small></button>
          <button class="ex-mode" data-act="exStart" data-arg="wrong" ${wrongN ? '' : 'disabled'}><span class="ei">🔁</span><b>Ôn câu sai (${wrongN})</b><small>${wrongN ? 'Làm lại các câu bạn từng sai; đúng thì câu đó được xoá khỏi danh sách' : 'Chưa có câu sai nào'}</small></button>
          ${L.n > 1 ? `<button class="ex-mode" data-act="exStart" data-arg="cumul"><span class="ei">📚</span><b>Ôn tích lũy bài 1–${L.n}</b><small>20 câu trộn từ tất cả các bài trước, giúp chống quên</small></button>` : ''}
        </div>
        ${groups.map((g) => `<div class="card"><h3>${esc(g)}</h3><div class="ex-grid">${ms.filter((m) => m.g === g).map((m) => `
          <button class="ex-mode ${sug === m.k ? 'suggest' : ''}" data-act="exStart" data-arg="${m.k}"><span class="ei">${m.i}</span><b>${esc(m.t)}</b>${sug === m.k ? '<small>👉 làm dạng này tiếp</small>' : ''}${chip(m.k)}</button>`).join('')}</div></div>`).join('')}`;
    }
    if (Q.i >= Q.items.length) {
      const pct = Math.round((Q.score / Q.items.length) * 100), name = MODE_LAB[Q.k] || modeBy(Q.k).t;
      const msg = Q.k === 'test'
        ? (pct >= 80 ? '🎉 Hoàn thành bài ' + L.n + '!' : 'Kết quả: ' + pct + '%')
        : (pct >= 80 ? '💪 Tốt lắm! ' + pct + '%' : 'Kết quả: ' + pct + '%');
      const advice = pct >= 80
        ? (Q.k === 'test' ? 'Ôn từ vựng bài này mỗi ngày ở tab Thẻ nhé.' : 'Dạng này đã thành thạo. Chuyển sang dạng khác hoặc làm Kiểm tra tổng hợp.')
        : 'Xem lại phần Từ vựng / Ngữ pháp rồi làm lại. Các câu sai đã được lưu vào "Ôn câu sai".';
      return `<div class="card flash"><div class="muted">${esc(name)}</div><h2>${msg}</h2>
        <p>${Q.score}/${Q.items.length} câu đúng. ${advice}</p>
        <div class="row-gap" style="justify-content:center">
          <button data-act="exStart" data-arg="${Q.k}">${Q.k === 'wrong' ? 'Ôn tiếp câu sai' : 'Làm bộ mới'}</button>
          <button data-act="exHub">← Chọn dạng khác</button>
          ${Q.missed && Q.k !== 'wrong' ? '<button data-act="exStart" data-arg="wrong">🔁 Ôn câu sai</button>' : ''}
          ${Q.k === 'test' && pct >= 80 && lessonByN(L.n + 1) ? `<button class="primary" data-act="openLesson" data-arg="${L.n + 1}">Sang bài ${L.n + 1} →</button>` : ''}</div>
        ${pct >= 80 || Q.k === 'wrong' || Q.k === 'cumul' ? nextBtn() : ''}</div>`;
    }
    const it = Q.items[Q.i], fb = Q.fb;
    const head = `<div class="row-gap" style="justify-content:space-between"><span class="muted">${esc(MODE_LAB[Q.k] || modeBy(Q.k).t)} · Câu ${Q.i + 1}/${Q.items.length}${MODE_LAB[Q.k] ? ' · ' + esc(it.lab) : ''}</span>
      <button class="small" data-act="exHub">✕ Thoát</button></div><div class="bar thin"><i style="width:${Math.round((Q.i / Q.items.length) * 100)}%"></i></div>`;
    const after = fb ? `<div class="fb ${fb.ok ? 'ok' : 'bad'}">${fb.ok ? '✓ Chính xác!' : '✗ Chưa đúng'}</div>
      ${it.ex ? `<div class="exp">${it.ex}</div>` : ''}${it.pl ? `<button class="small" data-act="speak" data-arg="${esc(it.pl)}">🔊 Nghe lại</button>` : ''}
      <div class="grades"><button class="primary" data-act="quizNext">Tiếp → <small>Enter</small></button></div>` : '';
    let body = '';
    if (it.t === 'mc') {
      body = `<div class="qbox">${it.q}</div>
        <div class="opts">${it.opts.map((o, j) => `<button data-act="qPick" data-arg="${j}" ${fb ? 'disabled' : ''} class="opt ${fb && j === it.ans ? 'right' : ''} ${fb && !fb.ok && j === it.pick ? 'wrong' : ''}"><kbd>${j + 1}</kbd>${o}</button>`).join('')}</div>`;
    } else if (it.t === 'type') {
      body = `<div class="qbox">${it.q}</div>
        ${fb ? `<p>Bạn gõ: <span class="jp">${esc(romaToKana(it.typed || ''))}</span></p><div class="jp quiz-s">${it.show}</div>`
          : `<div class="typein"><input id="exIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ romaji (vd: taberu) hoặc kana rồi Enter">
             <div id="exPrev" class="jp muted"></div>
             <div class="row-gap" style="justify-content:center"><button class="primary" data-act="qType">Kiểm tra</button><button data-act="qGiveUp">Không nhớ</button></div></div>`}`;
    } else if (it.t === 'order') {
      const pickedSet = new Set(it.picked);
      body = `${it.hideVi && !fb ? '<button class="big-audio" data-act="qAudio">🔊 Nghe lại</button>' : `<div class="qvi">${esc(it.vi)}</div>`}
        <div class="tiles answer">${it.picked.map((pi, k) => `<button class="tile" data-act="qUnpick" data-arg="${k}" ${fb ? 'disabled' : ''}>${jpHTML(it.toks[pi])}</button>`).join('') || '<span class="muted">Bấm các ô bên dưới theo đúng thứ tự…</span>'}${it.picked.length ? it.end : ''}</div>
        <div class="tiles">${it.pool.filter((p) => !pickedSet.has(p.i)).map((p) => `<button class="tile" data-act="qTile" data-arg="${p.i}" ${fb ? 'disabled' : ''}>${jpHTML(p.t)}</button>`).join('')}</div>
        ${fb && !fb.ok ? `<p>Đáp án: <span class="jp">${jpHTML(it.toks.join(' ') + it.end)}</span></p>` : ''}
        ${!fb ? `<div class="grades"><button class="primary" data-act="qCheck" ${it.picked.length === it.toks.length ? '' : 'disabled'}>Kiểm tra</button></div>` : ''}`;
    } else if (it.t === 'match') {
      body = `<p class="muted">Bấm một từ bên trái rồi bấm nghĩa tương ứng bên phải.${it.miss ? ` Sai: <b class="neg">${it.miss}</b>` : ''}</p>
        <div class="match"><div>${it.left.map((k) => `<button class="tile ${it.done.includes(k) ? 'gone' : ''} ${it.sel === k ? 'sel' : ''}" data-act="mL" data-arg="${k}" ${it.done.includes(k) || fb ? 'disabled' : ''}>${it.pairs[k][0]}</button>`).join('')}</div>
        <div>${it.right.map((k) => `<button class="mvi ${it.done.includes(k) ? 'gone' : ''} ${it.bad === k ? 'shake' : ''}" data-act="mR" data-arg="${k}" ${it.done.includes(k) || fb ? 'disabled' : ''}>${esc(it.pairs[k][1])}</button>`).join('')}</div></div>`;
    } else {
      const shown = LV.rev.quiz === Q.i;
      body = `<div class="qvi">${esc(it.vi)}</div>
        <div class="row-gap" style="justify-content:center">
          ${SR ? `<button data-act="listen" ${LV.listening ? 'disabled' : ''}>${LV.listening ? '🎙 Đang nghe…' : '🎤 Nói vào micro'}</button>` : ''}
          ${!shown ? '<button class="primary" data-act="qReveal">Xem đáp án</button>' : ''}</div>
        ${LV.heard ? `<p>Máy nghe được: <span class="jp">${esc(LV.heard.a)}</span> — khớp <b class="${LV.heard.s >= 0.8 ? 'pos' : 'neg'}">${Math.round(LV.heard.s * 100)}%</b></p>` : ''}
        ${shown ? `<div class="jp quiz-s">${jpHTML(it.jp)}</div><button class="small" data-act="speak" data-arg="${esc(jpRead(it.jp))}">🔊 Nghe</button>
          ${!fb ? '<div class="grades"><button data-act="qSelf" data-arg="0">Mình nói chưa đúng</button><button class="primary" data-act="qSelf" data-arg="1">Mình nói đúng ✓</button></div>' : ''}` : ''}`;
    }
    return `<div class="card flash quiz">${head}${body}${after}</div>`;
  }
  // ================= Dẫn dắt: hôm nay học gì — bấm vào là học =================
  const STEP_NAME = { vocab: '① Từ vựng', grammar: '② Ngữ pháp', dialog: '③ Hội thoại', quiz: '④ Luyện tập' };
  const STEP_ORDER = ['vocab', 'grammar', 'dialog', 'quiz'];
  // Lộ trình luyện tập chính của mỗi bài (theo thứ tự dễ → khó); các dạng còn lại là luyện thêm
  const CORE_MODES = ['vMean', 'vListen', 'vRead', 'gMean', 'gPart', 'gOrder', 'cPick', 'lSent'];
  function curLessonN() {
    const wk = Math.max(1, weekNo()), planned = [];
    for (let w = 1; w <= wk; w++) planned.push(...(WEEK_LESSONS[w] || []));
    const notDone = (n) => lessonByN(n) && !(S.lessons[n] || {}).done;
    return planned.find(notDone) || LESSONS.map((L) => L.n).sort((a, b) => a - b).find(notDone) || null;
  }
  function lessonNext(n) {
    const st = S.lessons[n] || {}, seen = st.seen || {}, ex = st.ex || {};
    for (const k of ['vocab', 'grammar', 'dialog']) if (!seen[k]) return { n, step: k, t: `Bài ${n} · ${STEP_NAME[k]}` };
    const m = CORE_MODES.map(modeBy).find((m) => (!m.min || n >= m.min) && (ex[m.k] || 0) < 80);
    if (m) return { n, step: 'quiz', mode: m.k, t: `Bài ${n} · Luyện: ${m.t}${ex[m.k] != null ? ` (đang ${ex[m.k]}%)` : ''}` };
    if (!st.done) return { n, step: 'quiz', mode: 'test', t: `Bài ${n} · 🏁 Kiểm tra tổng hợp` };
    return null;
  }
  const nxArg = (x) => [x.n, x.step, x.mode || ''].join(':');
  const kanaKnown = () => Object.values(S.kana || {}).filter((v) => v.c >= 3 && v.w <= v.c / 4).length;
  // Việc nên làm NGAY BÂY GIỜ (nút "Học tiếp")
  function nextAction() {
    const mood = S.mood[dateStr()], tiredDay = ['tired', 'no'].includes(mood) && !S.daily.full;
    const decks = DECKS.map((d) => ({ d, s: deckStats(d.id) }));
    const due = decks.filter((x) => x.s.due > 0).sort((a, b) => b.s.due - a.s.due)[0];
    if (due) return { act: 'gDeck', arg: due.d.id, t: `Ôn ${due.s.due} thẻ đến hạn · ${due.d.name}`, why: 'Luôn ôn thẻ đến hạn trước: để qua ngày là quên và thẻ dồn lại.' };
    if (tiredDay) return { act: 'passive', arg: '', t: '🎧 Nghe thụ động 15 phút', why: 'Ngày mệt: chỉ cần ngồi nghe, không phải làm gì thêm. Vẫn giữ được chuỗi ngày học.' };
    if (weekNo() <= 2 && kanaKnown() < 40 && !(S.lessons[2] || {}).open) return { act: 'go', arg: 'kana', t: 'Luyện bảng chữ Kana', why: 'Tuần đầu: thuộc chắc hiragana/katakana trước, mọi thứ sau sẽ nhanh hơn nhiều.' };
    const n = curLessonN();
    if (n) {
      const wrong = ((S.lessons[n] || {}).wrong || []).length;
      if (wrong >= 8 && (S.lessons[n] || {}).wrongDay !== dateStr()) return { act: 'gLesson', arg: `${n}:quiz:wrong`, t: `Bài ${n} · 🔁 Ôn ${wrong} câu đã làm sai`, why: 'Câu sai là chỗ bạn đang hổng — sửa ngay khi còn nhớ là hiệu quả nhất.' };
      const nx = lessonNext(n);
      if (nx) return { act: 'gLesson', arg: nxArg(nx), t: nx.t, why: nx.step === 'quiz' ? 'Luyện đến khi đạt ≥ 80% rồi app tự chuyển sang dạng tiếp theo.' : 'Đọc kỹ, bấm 🔊 nghe và đọc to theo. Xong thì bấm nút "Xong" ở cuối trang.' };
    }
    const fresh = decks.find((x) => x.s.newToday > 0);
    if (fresh) return { act: 'gDeck', arg: fresh.d.id, t: `Học ${fresh.s.newToday} thẻ mới · ${fresh.d.name}`, why: 'Bài hôm nay đã xong — thêm vài từ mới để tích lũy vốn từ.' };
    if (n) return { act: 'gLesson', arg: `${n}:quiz:cumul`, t: `📚 Ôn tích lũy bài 1–${n}`, why: 'Mọi việc chính đã xong 🎉 Ôn lại bài cũ để không quên.' };
    return { act: 'passive', arg: '', t: '🎧 Nghe thụ động', why: 'Mọi việc chính đã xong 🎉' };
  }
  // Liên kết tới đúng nội dung cho từng khối trong lịch hôm nay (dựa vào nội dung khối)
  function blockLinks(label, id) {
    const s = (label || '').toLowerCase(), n = curLessonN(), out = [], add = (t, act, arg = '', main) => out.push({ t, act, arg, main });
    const wk = weekNo();
    if (id === 'words') { add('➕ Thêm từ vào "Thẻ của tôi"', 'go', 'cards'); return out; }
    if (id === 'talk') { add('🃏 Ôn "Câu giao tiếp công ty"', 'gDeck', 'ph'); return out; }
    if (/srs|thẻ|anki/.test(s)) {
      const ds = DECKS.map((d) => ({ d, s: deckStats(d.id) })).filter((x) => x.s.due + x.s.newToday > 0);
      ds.forEach((x, i) => add(`🃏 ${x.d.name}: ${x.s.due} đến hạn${x.s.newToday ? ' · ' + x.s.newToday + ' mới' : ''}`, 'gDeck', x.d.id, i === 0));
      if (!ds.length) add('✓ Hết thẻ cần ôn hôm nay', 'go', 'cards');
      if (wk <= 2) add('あ Luyện kana', 'go', 'kana');
    }
    if (/kanji/.test(s) && n) add(`漢 Cách đọc kanji bài ${n}`, 'gLesson', `${n}:quiz:vRead`);
    if (/nghe(?! hiểu)|shadow/.test(s) && n) {
      add(`🎧 Shadowing hội thoại bài ${n}`, 'gLesson', `${n}:dialog:shadow`, true);
      add('👂 Nghe câu → nghĩa', 'gLesson', `${n}:quiz:lSent`);
      add('📝 Nghe rồi sắp xếp', 'gLesson', `${n}:quiz:lDict`);
      add('🎧 Nghe thụ động', 'passive');
    }
    if (/giáo trình|ngữ pháp|bài mới/.test(s) && n) {
      const nx = lessonNext(n);
      if (nx) add('📖 ' + nx.t, 'gLesson', nxArg(nx), true);
      const st = S.lessons[n] || {}, seen = st.seen || {};
      STEP_ORDER.filter((k) => !(nx && nx.step === k && nx.step !== 'quiz')).forEach((k) => add(`${k === 'quiz' ? (st.done ? '✓ ' : '') : seen[k] ? '✓ ' : ''}${STEP_NAME[k]}`, 'gLesson', `${n}:${k}`));
      if (/ôn/.test(s)) add(`📚 Ôn tích lũy bài 1–${n}`, 'gLesson', `${n}:quiz:cumul`);
    }
    if (/nói|italki/.test(s) && n) {
      add(`🎭 Đóng vai hội thoại bài ${n}`, 'gLesson', `${n}:dialog`, true);
      add('🎤 Nói Việt → Nhật', 'gLesson', `${n}:quiz:speak`);
      add('🃏 Câu giao tiếp công ty', 'gDeck', 'ph');
    }
    if (/bài tập|đề|nghe hiểu/.test(s) && n) {
      const st = S.lessons[n] || {}, wrong = (st.wrong || []).length;
      if (wrong) add(`🔁 Ôn ${wrong} câu sai`, 'gLesson', `${n}:quiz:wrong`, true);
      const nx = lessonNext(n), weak = nx && nx.step === 'quiz' && nx.mode !== 'test' ? modeBy(nx.mode) : null;
      if (weak) add(`💪 Dạng cần luyện: ${weak.t}`, 'gLesson', `${n}:quiz:${weak.k}`, !wrong);
      add('🏁 Kiểm tra tổng hợp', 'gLesson', `${n}:quiz:test`, !wrong && !weak);
      add(`📚 Ôn tích lũy bài 1–${n}`, 'gLesson', `${n}:quiz:cumul`);
      add('👂 Nghe câu → nghĩa', 'gLesson', `${n}:quiz:lSent`);
    }
    if (/đọc|xem/.test(s)) {
      if (n) add(`👀 Đọc câu → nghĩa (bài ${n})`, 'gLesson', `${n}:quiz:sMean`, true);
      add('📚 Nguồn đọc / xem (NHK Easy…)', 'go', 'resources');
      add('🎧 Nghe thụ động', 'passive');
    }
    if (/tổng kết|nhật ký/.test(s)) add('✍️ Mở trang Tổng kết & nhật ký', 'go', 'motivation', true);
    if (/min_srs/.test(id)) DECKS.map((d) => ({ d, s: deckStats(d.id) })).filter((x) => x.s.due).forEach((x) => add(`🃏 ${x.d.name}: ${x.s.due}`, 'gDeck', x.d.id));
    if (/min_listen/.test(id)) add('🎧 Nghe thụ động', 'passive', '', true);
    const seenArg = new Set();
    return out.filter((l) => { const k = l.act + ':' + l.arg; if (seenArg.has(k) && l.act !== 'go') return false; seenArg.add(k); return true; });
  }
  // Liên kết cho các việc trong kế hoạch tuần
  function taskLinks(t) {
    const s = t.toLowerCase(), out = [], add = (x, act, arg = '') => out.push({ t: x, act, arg });
    const m = t.match(/Minna\s*(I{1,2})?\s*bài\s*(\d+)(?:\s*[–-]\s*(\d+))?/i);
    if (m) { const off = m[1] === 'II' && +m[2] <= 25 ? 25 : 0; for (let k = +m[2]; k <= +(m[3] || m[2]) && k - +m[2] < 6; k++) if (lessonByN(k + off)) add('📖 Bài ' + (k + off), 'gLesson', `${k + off}:vocab`); }
    if (/hiragana|katakana|kana/.test(s)) add('あ Luyện Kana', 'go', 'kana');
    if (/lý do|nếu–thì|nếu-thì|tổng kết|phần thưởng/.test(s)) add('✍️ Tab Động lực', 'go', 'motivation');
    if (/\.ics|lịch nhắc|đồng bộ|thông báo/.test(s)) add('⚙️ Cài đặt', 'go', 'settings');
    if (/câu giao tiếp/.test(s)) add('🃏 Câu giao tiếp công ty', 'gDeck', 'ph');
    if (/anki|giáo trình|sách|irodori|soumatome|shin kanzen|nhk|podcast|tài liệu/.test(s)) add('📚 Tài liệu', 'go', 'resources');
    if (/đề|thi thử/.test(s) && !/đề thi thật/.test(s)) { const n = curLessonN(); if (n) add('🏁 Kiểm tra tổng hợp', 'gLesson', `${n}:quiz:test`); }
    return out;
  }
  function goLesson(arg) {
    const [n, step, mode] = String(arg).split(':');
    if (!lessonByN(n)) return;
    openLesson(n);
    if (step) { LV.step = step; markSeen(+n, step); }
    if (step === 'quiz' && mode) startEx(mode);
    else { render(); window.scrollTo(0, 0); if (step === 'dialog' && mode === 'shadow') setTimeout(() => ACT.shadow(), 300); }
  }
  function markSeen(n, step) {
    // Mở một phần = phần TRƯỚC đó coi như đã xem xong (để app biết bạn đang ở bước nào)
    const st = lessonState(n), seen = st.seen || (st.seen = {}), i = STEP_ORDER.indexOf(step);
    for (let k = 0; k < i && k < 3; k++) if (!seen[STEP_ORDER[k]]) seen[STEP_ORDER[k]] = Date.now();
    save();
  }
  function nextBtn(label = 'Bước tiếp theo') {
    const a = nextAction();
    return `<div class="next-box"><span class="muted">${esc(label)}:</span> <button class="primary" data-act="${a.act}" data-arg="${esc(a.arg)}">▶ ${esc(a.t)}</button></div>`;
  }

  // ---------- Nghe thụ động: app tự đọc từ & câu của bài đang học ----------
  const PV = { on: false, tok: -1, items: [], cur: null };
  let wakeLock = null;
  function passiveItems() {
    const n = curLessonN() || 1, items = [];
    for (let k = n; k >= Math.max(1, n - 2); k--) {
      const L = lessonByN(k); if (!L) continue;
      const vs = lessonVocab(L).map((v) => ({ jp: v.w, vi: v.vi, n: k, kind: 'w' }));
      const ss = lessonSents(L).map((s) => ({ jp: s.jp, vi: s.vi, n: k, kind: 's' }));
      items.push(...(k === n ? [...vs, ...ss] : shuffle([...vs, ...ss]).slice(0, 15)));
    }
    return items;
  }
  function passiveStart() {
    PV.items = passiveItems(); if (!PV.items.length || !HAS_TTS) { toast('Không phát được âm thanh trên trình duyệt này.'); return; }
    const texts = PV.items.flatMap((it) => [jpRead(it.jp), jpRead(it.jp)]); // mỗi câu đọc 2 lần
    PV.on = true; PV.cur = null; lastAct = Date.now();
    if ('wakeLock' in navigator) navigator.wakeLock.request('screen').then((w) => { wakeLock = w; }).catch(() => {});
    speakQueue(texts, (t) => 900 + t.length * 120, (idx) => {
      if (idx < 0) { PV.on = false; wakeLock?.release?.(); render(); return; }
      PV.cur = PV.items[Math.floor(idx / 2)]; tick();
      const el = $('#pvNow'); if (el) el.innerHTML = passiveNow(); else render();
    });
    PV.tok = speakToken; render();
  }
  function passiveStop() { PV.on = false; speakToken++; if (HAS_TTS) speechSynthesis.cancel(); wakeLock?.release?.(); wakeLock = null; render(); }
  const passiveNow = () => (PV.cur ? `<span class="jp">${jpHTML(PV.cur.jp)}</span> <span class="muted">— ${esc(PV.cur.vi)} · Bài ${PV.cur.n}</span>` : '<span class="muted">Đang bắt đầu…</span>');
  function vPassiveBar() {
    if (!PV.on || PV.tok !== speakToken) return '';
    return `<div class="passive-bar">🎧 <div id="pvNow">${passiveNow()}</div><button class="small" data-act="passiveStop">■ Dừng</button></div>`;
  }

  function vLessons() { return LV.n ? vLesson() : vLessonList(); }

  function vResources() {
    return `<h2>Tài liệu được khuyên dùng</h2>
      ${RESOURCES.map((g) => `<div class="card"><h3>${esc(g.group)}</h3>${g.items.map(([n, u, d]) => `<div class="res">
        ${u ? `<a href="${esc(u)}" target="_blank" rel="noopener"><b>${esc(n)}</b></a>` : `<b>${esc(n)}</b>`}<br><span class="muted">${esc(d)}</span></div>`).join('')}</div>`).join('')}`;
  }

  const DAYS_VI = { daily: 'hằng ngày', weekday: 'T2-T6', weekend: 'T7-CN', sun: 'CN' };
  function blocksToText() { return S.blocks.map((b) => `${b.time} | ${b.min} | ${DAYS_VI[b.days]} | ${b.label}`).join('\n'); }
  function parseBlocks(txt) {
    const rev = { 'hằng ngày': 'daily', 'hang ngay': 'daily', 't2-t6': 'weekday', 't7-cn': 'weekend', 'cn': 'sun' };
    const out = [];
    for (const line of txt.split('\n')) {
      const p = line.split('|').map((x) => x.trim());
      if (p.length < 4 || !/^\d{1,2}:\d{2}$/.test(p[0])) continue;
      const days = rev[p[2].toLowerCase()];
      if (!days) continue;
      out.push({ time: p[0].padStart(5, '0'), min: Math.max(5, +p[1] || 30), days, label: p.slice(3).join(' | ') });
    }
    return out;
  }

  function vSettings() {
    const st = S.settings;
    const perm = 'Notification' in window ? Notification.permission : 'unsupported';
    return `<h2>Cài đặt</h2>
      <div class="card"><div class="row-gap" style="justify-content:space-between"><div><h3 style="margin:0">🔒 Tài khoản</h3>
        <span class="muted">Đã đăng nhập trên thiết bị này: <b>@${esc(auth ? auth.login : '')}</b>${auth && auth.at ? ' · từ ' + dateStr(new Date(auth.at)) : ''}</span></div>
        <button data-act="logout">Đăng xuất thiết bị này</button></div></div>
      <div class="card"><h3>☁️ Đồng bộ giữa các thiết bị (GitHub Gist)</h3>
        ${sync.token ? `<p>Đã kết nối. ${syncBadge()}</p>
          <div class="row-gap"><button data-act="syncNow">Đồng bộ ngay</button><button data-act="syncOff">Ngắt kết nối trên máy này</button></div>`
        : `<ol class="steps">
            <li>Mở <a href="https://github.com/settings/tokens/new?scopes=gist&description=Nihongo%20app" target="_blank" rel="noopener">GitHub → Tạo token</a> (Classic), chỉ tích quyền <b>gist</b>, chọn thời hạn (VD: 1 năm), bấm Generate.</li>
            <li>Dán token vào ô dưới đây và bấm Kết nối. App tự tạo một Gist <b>bí mật</b> để lưu tiến độ.</li>
            <li>Trên điện thoại: mở trang web này, vào Cài đặt, dán <b>cùng token</b> → tiến độ tự đồng bộ.</li>
          </ol>
          <div class="row-gap"><input id="tokenIn" type="password" placeholder="ghp_…" style="flex:1;min-width:220px" autocomplete="off"><button class="primary" data-act="syncConnect">Kết nối</button></div>
          <p class="muted">Token chỉ lưu trong trình duyệt của thiết bị này, không bị đưa vào file sao lưu.</p>`}
      </div>
      <div class="card"><h3>⏰ Nhắc nhở</h3>
        <p><b>Cách chắc chắn nhất:</b> tải lịch học vào Google Calendar / lịch iPhone. Điện thoại sẽ báo đúng giờ kể cả khi không mở app.</p>
        <div class="row-gap"><button class="primary" data-act="ics">📅 Tải file lịch (.ics)</button></div>
        <p class="muted">iPhone: mở file .ics → Thêm tất cả. Google Calendar (trên máy tính): Cài đặt → Nhập & xuất → Nhập. Sửa lịch học bên dưới thì tải lại file mới (xoá lịch cũ trước).</p>
        <label class="row"><input type="checkbox" data-set="notify" ${st.notify ? 'checked' : ''}> Thông báo trên trình duyệt khi app đang mở (đến giờ học, chuỗi sắp mất, hết Pomodoro)
          <span class="muted">— quyền: ${esc(perm)}</span></label>
        <p class="muted">Mẹo: cài app lên màn hình chính điện thoại (Safari → Chia sẻ → Thêm vào MH chính; Chrome → Cài đặt ứng dụng) để mở nhanh như app thật.</p>
      </div>
      <div class="card"><h3>Lịch học hằng ngày</h3>
        <p class="muted" style="margin-top:0">Mỗi dòng: <code>giờ | số phút | T2-T6 / T7-CN / hằng ngày / CN | nội dung</code></p>
        <textarea id="blocksIn" rows="11" class="mono">${esc(blocksToText())}</textarea>
        <div class="row-gap"><button class="primary" data-act="saveBlocks">Lưu lịch</button><button data-act="resetBlocks">Khôi phục mặc định</button></div>
      </div>
      <div class="card"><h3>Mục tiêu & học</h3>
        <label class="row">Mục tiêu phút/ngày (T2–T6) <input type="number" min="10" max="900" data-set="weekdayMin" value="${st.weekdayMin}" style="width:90px"></label>
        <label class="row">Mục tiêu phút/ngày (T7, CN) <input type="number" min="10" max="900" data-set="weekendMin" value="${st.weekendMin}" style="width:90px"></label>
        <label class="row">Độ dài Pomodoro <select data-set="pomo">${[25, 50].map((m) => `<option value="${m}" ${+st.pomo === m ? 'selected' : ''}>${m} phút</option>`).join('')}</select></label>
        <label class="row">Số thẻ mới mỗi ngày (mỗi bộ) <input type="number" min="0" max="100" data-set="newPerDay" value="${st.newPerDay}" style="width:90px"></label>
        <label class="row">Tốc độ đọc <input type="range" min="0.5" max="1.2" step="0.05" data-set="rate" value="${st.rate}"> <span>${st.rate}</span></label>
        <label class="row"><input type="checkbox" data-set="autoSpeak" ${st.autoSpeak ? 'checked' : ''}> Tự phát âm khi lật thẻ</label>
        <label class="row">Giọng đọc tiếng Nhật
          <select data-set="voiceName">${jaVoices().map((v) => `<option value="${esc(v.name)}" ${jaVoice && v.name === jaVoice.name ? 'selected' : ''}>${esc(v.name)}${v.localService ? '' : ' (online)'}</option>`).join('') || '<option value="">(chưa tìm thấy giọng tiếng Nhật)</option>'}</select></label>
        <div class="row-gap"><button class="primary" data-act="ttsTest">🔊 Kiểm tra âm thanh</button></div>
        <div id="ttsDiag" class="muted" style="margin-top:6px">${ttsDiagMsg}</div>
      </div>
      <div class="card"><h3>Sao lưu dữ liệu</h3>
        <div class="row-gap"><button data-act="exportData">Xuất file sao lưu</button>
        <label class="btn">Nhập từ file <input type="file" id="importFile" accept=".json" hidden></label>
        <button data-act="resetAll">Xoá toàn bộ dữ liệu</button></div></div>`;
  }

  let pendingRender = false;
  // ---------- Giao diện điện thoại ----------
  let moreOpen = false, installEvt = null;
  const isPhone = () => window.matchMedia('(max-width: 640px)').matches;
  const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; renderSoft(); });
  function vMoreSheet() {
    const items = [['kana', 'あ', 'Kana'], ['motivation', '🔥', 'Động lực'], ['resources', '📚', 'Tài liệu'], ['settings', '⚙️', 'Cài đặt']];
    return `<div class="sheet-bg" data-act="more"></div><div class="sheet">
      ${items.map(([k, i, t]) => `<a class="${tab === k ? 'on' : ''}" data-act="go" data-arg="${k}"><i>${i}</i>${t}</a>`).join('')}
      <a data-act="focus" data-arg=""><i>⛶</i>Chế độ tập trung</a>
      <a data-act="${PV.on ? 'passiveStop' : 'passive'}"><i>🎧</i>${PV.on ? 'Dừng nghe thụ động' : 'Nghe thụ động'}</a></div>`;
  }
  // Gợi ý cài app ra màn hình chính (chỉ hiện trên điện thoại, khi chưa cài)
  function vInstallTip() {
    if (!isPhone() || isStandalone() || S.settings.hideInstall) return '';
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    return `<div class="card install-tip"><b>📲 Cài app ra màn hình chính</b>
      <p class="muted" style="margin:6px 0">Mở như app thật, toàn màn hình, học được cả khi mất mạng.</p>
      ${installEvt ? '<button class="primary" data-act="installApp">Cài đặt ngay</button>'
        : ios ? '<p style="margin:6px 0">Trên iPhone: mở trang này bằng <b>Safari</b> → bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên ↑) → <b>Thêm vào MH chính</b>.</p>'
        : '<p style="margin:6px 0">Trên Android (Chrome): bấm <b>⋮</b> ở góc trên → <b>Thêm vào màn hình chính</b> / <b>Cài đặt ứng dụng</b>.</p>'}
      <a class="small-link" data-act="hideInstall">Ẩn gợi ý này</a></div>`;
  }
  function isTyping() {
    const a = document.activeElement;
    return a && $('#app').contains(a) && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && /^(text|password|number|)$/.test(a.type) && a.id !== 'kanaIn'));
  }
  // Render nền (đồng bộ, thông báo): không phá ô đang gõ
  function renderSoft() { if (isTyping()) { pendingRender = true; return; } render(); }
  function render() {
    pendingRender = false;
    document.body.classList.toggle('locked', !authed());
    if (!authed()) { $('#app').innerHTML = vLock() + (toastMsg ? `<div class="toast">${esc(toastMsg)}</div>` : ''); const ai = $('#authIn'); if (ai && !authBusy) ai.focus(); return; }
    document.querySelectorAll('#nav a, #tabbar a').forEach((a) => a.classList.toggle('on', a.dataset.arg === tab));
    const MORE_TABS = ['kana', 'motivation', 'resources', 'settings'];
    const tm = $('#tabMore'); if (tm) tm.classList.toggle('on', MORE_TABS.includes(tab) || moreOpen);
    const td = $('#tabDue'); if (td) { const n = totalDue(); td.textContent = n > 99 ? '99+' : n || ''; }
    const sb = $('#syncSlot'); if (sb) sb.innerHTML = sync.token ? syncBadge() : '';
    document.body.classList.toggle('no-furi', !S.settings.furigana);
    const views = { lessons: vLessons, home: vHome, plan: vPlan, cards: vCards, kana: vKana, motivation: vMotivation, resources: vResources, settings: vSettings };
    $('#app').innerHTML = (views[tab] || vHome)()
      + (moreOpen ? vMoreSheet() : '') + (T.open ? vFocus() : '') + vPassiveBar()
      + (toastMsg ? `<div class="toast">${esc(toastMsg)}</div>` : '');
    const ki = $('#kanaIn'); if (ki && !T.open) ki.focus();
    const ei = $('#exIn'); if (ei && !T.open) ei.focus();
    if ('setAppBadge' in navigator) { const d = totalDue(); (d ? navigator.setAppBadge(d) : navigator.clearAppBadge()).catch?.(() => {}); }
  }
  document.addEventListener('focusout', () => setTimeout(() => { if (pendingRender && !isTyping()) render(); }, 50));

  // ================= Sự kiện =================
  const ACT = {
    go: (t) => { tab = t; moreOpen = false; location.hash = t; render(); window.scrollTo(0, 0); },
    more: () => { moreOpen = !moreOpen; render(); },
    installApp: () => { if (installEvt) { installEvt.prompt(); installEvt.userChoice.finally(() => { installEvt = null; render(); }); } },
    hideInstall: () => { S.settings.hideInstall = true; save(); render(); },
    startDeck: (d) => { tab = 'cards'; location.hash = 'cards'; startSession(d); },
    reveal, grade: (g) => grade(+g),
    endSess: () => { sess = null; render(); },
    speak: (t) => speak(t),
    toggleDaily: (id) => { ensureDaily(); S.daily.done[id] = !S.daily.done[id]; save(); render(); },
    toggleWeek: (k) => { S.weekly[k] = !S.weekly[k]; if (!S.weekly[k]) delete S.weekly[k]; save(); render(); },
    fullDay: () => { ensureDaily(); S.daily.full = true; save(); render(); },
    mood: (m) => { if (m) S.mood[dateStr()] = m; else delete S.mood[dateStr()]; ensureDaily(); S.daily.full = false; save(); render(); },
    five: () => {
      if (T.running) tStop();
      T.mode = 'focus'; T.len = T.left = 300;
      openFocus('Chỉ 5 phút thôi — bắt đầu là thắng rồi');
    },
    focus: (label) => openFocus(label || T.label),
    closeFocus,
    tStart: () => tStart(), tPause, tReset,
    allWeeks: () => { showAllWeeks = !showAllWeeks; render(); },
    revWeek: (n) => { reviewWeek = Math.max(0, +n); render(); },
    browse: (d) => { browseDeck = d || null; render(); },
    openLesson: (n) => openLesson(n),
    lessonList: () => { LV.n = null; speakToken++; speechSynthesis?.cancel(); render(); window.scrollTo(0, 0); },
    lstep: (k) => { LV.step = k; markSeen(LV.n, k); if (k !== 'quiz') LV.quiz = null; speakToken++; speechSynthesis?.cancel(); render(); },
    toggleFuri: () => { S.settings.furigana = !S.settings.furigana; save(); render(); },
    toggleVi: () => { LV.showVi = !LV.showVi; render(); },
    playVocab: () => { const L = lessonByN(LV.n); speakQueue(lessonVocab(L).map((v) => jpRead(v.w)), 700, markPlaying); },
    playDialog: () => { const L = lessonByN(LV.n); speakQueue(L.d.map((x) => jpRead(x.split('|')[1])), 500, markPlaying); },
    shadow: () => { const L = lessonByN(LV.n); speakQueue(L.d.map((x) => jpRead(x.split('|')[1])), (t) => Math.max(1800, t.length * 330), markPlaying); },
    stopAudio: () => { speakToken++; speechSynthesis.cancel(); markPlaying(-1); },
    role: (sp) => { LV.role = sp || null; LV.rev = {}; render(); },
    revLine: (i) => { LV.rev[i] = true; render(); const L = lessonByN(LV.n); speak(jpRead(L.d[+i].split('|')[1])); },
    exStart: (k) => startEx(k),
    gLesson: (a) => { sess = null; goLesson(a); },
    gDeck: (d) => { tab = 'cards'; location.hash = 'cards'; startSession(d); window.scrollTo(0, 0); },
    passive: () => passiveStart(),
    passiveStop: () => passiveStop(),
    stepDone: () => {
      const i = STEP_ORDER.indexOf(LV.step), nx = STEP_ORDER[i + 1];
      const st = lessonState(LV.n); (st.seen || (st.seen = {}))[LV.step] = Date.now(); save();
      if (nx) ACT.lstep(nx); window.scrollTo(0, 0);
    },
    exHub: () => { LV.quiz = null; speakToken++; render(); window.scrollTo(0, 0); },
    quizNext,
    qPick: (j) => { const it = curItem(); if (!it || LV.quiz.fb) return; it.pick = +j; quizAnswer(+j === it.ans); },
    qType: () => { const el = $('#exIn'); if (el) typeCheck(el.value); },
    qGiveUp: () => { const it = curItem(); if (it) { it.typed = '—'; quizAnswer(false); } },
    qAudio: () => { const it = curItem(); if (it && it.au) speak(it.au); },
    qTile: (i) => { const it = curItem(); it.picked.push(+i); render(); },
    qUnpick: (k) => { const it = curItem(); it.picked.splice(+k, 1); render(); },
    qCheck: () => { const it = curItem(); quizAnswer(it.picked.map((i) => jpPlain(it.toks[i])).join('') === it.toks.map(jpPlain).join('')); },
    qReveal: () => { LV.rev.quiz = LV.quiz.i; render(); speak(jpRead(curItem().jp)); },
    qSelf: (v) => quizAnswer(v === '1'),
    mL: (k) => { const it = curItem(); it.sel = +k; it.bad = null; render(); speak(it.pairs[+k][2]); },
    mR: (k) => {
      const it = curItem(); if (it.sel == null) { toast('Chọn một từ ở cột trái trước.'); return; }
      if (it.sel === +k) { it.done.push(+k); it.sel = null; it.bad = null; } else { it.miss++; it.bad = +k; }
      if (it.done.length === it.pairs.length) quizAnswer(it.miss <= 1); else render();
    },
    listen: () => listen(curItem().jp),
    delCustom: (id) => {
      if (!confirm('Xoá thẻ này?')) return;
      S.custom = S.custom.filter((c) => String(c.id) !== id); delete S.cards['my:' + id];
      S.deleted.push(id); save(); render();
    },
    kanaStart, kanaView: (v) => { K.view = v; render(); },
    addMin: (m) => { addSec(+m * 60); save(); toast('Đã ghi thêm ' + m + ' phút'); },
    ics: () => download('lich-hoc-tieng-nhat.ics', buildICS(), 'text/calendar'),
    saveBlocks: () => {
      const b = parseBlocks($('#blocksIn').value);
      if (!b.length) { toast('Không đọc được dòng nào — kiểm tra lại định dạng.'); return; }
      S.blocks = b; save(); toast('Đã lưu ' + b.length + ' khối học. Nhớ tải lại file lịch .ics.'); render();
    },
    resetBlocks: () => { S.blocks = structuredClone(DEFAULT_BLOCKS); save(); render(); },
    syncConnect: () => { const v = $('#tokenIn').value; if (v.trim()) syncConnect(v); },
    syncNow: () => syncNow(),
    authGo: () => { const el = $('#authIn'); if (el) authLogin(el.value); },
    logout: () => {
      if (!confirm('Đăng xuất trên thiết bị này?\nToken sẽ bị xoá khỏi máy này; lần sau cần dán lại token. Tiến độ học vẫn còn trên Gist.')) return;
      localStorage.removeItem(AUTH_KEY); auth = null; sync = {}; saveSync(); setSync('off'); render();
    },
    syncOff: () => { if (confirm('Ngắt đồng bộ trên thiết bị này? (Dữ liệu vẫn còn trên máy và trên Gist.)')) { sync = {}; saveSync(); setSync('off'); render(); } },
    ttsTest: () => {
      const show = (h) => { ttsDiagMsg = h; const out = $('#ttsDiag'); if (out) out.innerHTML = h; };
      if (!HAS_TTS) { show('❌ Trình duyệt này không hỗ trợ đọc văn bản. Hãy dùng Chrome hoặc Safari bản mới.'); return; }
      pickVoice();
      const before = tts.started, nVoices = speechSynthesis.getVoices().length, nJa = jaVoices().length;
      show('Đang phát thử…');
      speak('こんにちは。よろしくおねがいします。');
      setTimeout(() => {
        const ok = tts.started > before;
        show((ok ? '✅ Đã phát âm thanh. Nếu vẫn không nghe thấy: kiểm tra âm lượng máy, tai nghe/Bluetooth, và biểu tượng loa trên tab Chrome (không bị "Tắt tiếng trang web").'
          : '❌ Trình duyệt không phát được. Hãy thử: (1) chọn giọng khác ở ô trên (ưu tiên Kyoko); (2) tải lại trang; (3) mở app bằng Safari; (4) khởi động lại Chrome.')
          + `<br>Giọng tiếng Nhật tìm thấy: ${nJa}/${nVoices} · Đang dùng: ${esc(jaVoice ? jaVoice.name : 'mặc định')}${tts.lastError ? ' · Lỗi gần nhất: ' + esc(tts.lastError) : ''}`);
      }, 4500);
    },
    exportData: () => download('nihongo-backup-' + dateStr() + '.json', JSON.stringify(S, null, 2), 'application/json'),
    resetAll: () => { if (confirm('Xoá toàn bộ tiến độ trên thiết bị này? Không thể hoàn tác.')) { localStorage.removeItem(KEY); S = load(); render(); } },
  };
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    if (!authed() && el.dataset.act !== 'authGo') return;
    if (el.tagName !== 'INPUT') e.preventDefault();
    if (tab === 'lessons') tick();
    ACT[el.dataset.act] && ACT[el.dataset.act](el.dataset.arg, el);
  });
  document.addEventListener('change', async (e) => {
    const t = e.target;
    if (t.dataset.set) {
      const k = t.dataset.set;
      S.settings[k] = t.type === 'checkbox' ? t.checked : t.type === 'number' || t.type === 'range' || k === 'pomo' ? +t.value : t.value;
      if (k === 'notify' && t.checked && 'Notification' in window && Notification.permission !== 'granted') {
        const p = await Notification.requestPermission();
        if (p !== 'granted') { S.settings.notify = false; toast('Trình duyệt chưa cho phép thông báo.'); }
      }
      if (k === 'voiceName') { pickVoice(); speak('こんにちは'); }
      if (k === 'pomo' && !T.running && T.mode === 'focus') T.len = T.left = pomoSec();
      save(); render();
    } else if (t.dataset.kopt) {
      K.opts[t.dataset.kopt] = t.type === 'checkbox' ? t.checked : +t.value;
      K.q = null; render();
    } else if (t.dataset.field) {
      S[t.dataset.field] = t.value; save();
    } else if (t.dataset.ifthen) {
      S.ifthen[+t.dataset.ifthen] = t.value; save();
    } else if (t.dataset.rev) {
      const rw = reviewWeek ?? (new Date().getDay() === 1 && weekNo() > 1 ? weekNo() - 1 : Math.max(0, weekNo()));
      S.reviews[rw] = { ...(S.reviews[rw] || {}), [t.dataset.rev]: t.value }; save();
    } else if (t.id === 'importFile' && t.files[0]) {
      t.files[0].text().then((txt) => {
        try { const d = JSON.parse(txt); if (!d.settings || !d.cards) throw 0; S = normalize(d); save(); toast('Đã nhập dữ liệu'); }
        catch (err) { toast('File không hợp lệ'); }
      });
    }
  });
  document.addEventListener('submit', (e) => {
    if (e.target.id !== 'addForm') return;
    e.preventDefault();
    const f = new FormData(e.target), v = (k) => String(f.get(k) || '').trim();
    if (!v('jp') || !v('vi')) return;
    S.custom.push({ id: Date.now().toString(36), jp: v('jp'), kana: v('kana'), vi: v('vi'), hv: v('hv'), note: v('note') });
    save(); e.target.reset(); toast('Đã thêm "' + v('jp') + '" vào Thẻ của tôi');
  });
  document.addEventListener('keydown', (e) => {
    if (e.target.id === 'authIn' && e.key === 'Enter') { e.preventDefault(); authLogin(e.target.value); return; }
    if (!authed()) return;
    if (e.target.id === 'kanaIn' && e.key === 'Enter') {
      e.preventDefault();
      if (e.target.dataset.next) { K.i++; K.fb = null; render(); } else kanaCheck(e.target.value);
      return;
    }
    if (e.key === 'Escape' && T.open) { closeFocus(); return; }
    if (tab === 'lessons' && LV.quiz && !T.open) {
      const Q = LV.quiz, it = curItem();
      if (e.target.id === 'exIn' && e.key === 'Enter') { e.preventDefault(); tick(); typeCheck(e.target.value); return; }
      if (it && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) {
        if (e.key === 'Enter' && Q.fb) { e.preventDefault(); tick(); quizNext(); return; }
        if (!Q.fb && it.t === 'mc' && /^[1-9]$/.test(e.key) && +e.key <= it.opts.length) { e.preventDefault(); tick(); ACT.qPick(String(+e.key - 1)); return; }
      }
    }
    if (tab !== 'cards' || !sess || T.open || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); sess.shown ? grade(2) : reveal(); }
    else if (sess.shown && ['1', '2', '3', '4'].includes(e.key)) grade(+e.key - 1);
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'exIn') { const p = $('#exPrev'); if (p) p.textContent = /[a-z]/i.test(e.target.value) ? romaToKana(e.target.value) : ''; }
  });
  window.addEventListener('hashchange', () => { const t = location.hash.slice(1); if (t && t !== tab) { tab = t; render(); } });

  // PWA: chạy offline + cài lên màn hình chính
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});

  render();
  if (authed()) afterAuth();
  else if (sync.token) authLogin(sync.token); // máy đã kết nối đồng bộ từ trước: tự đăng nhập bằng token sẵn có
})();
