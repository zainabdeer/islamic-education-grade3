/* الحقيبة الرقمية للتربية الإسلامية — الصف الثالث — محرك الكتاب التفاعلي */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const AR = (n) => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ===== الصور والأيقونات المخصّصة (Gemini) =====
   HAVE (في assets.js) يحوي أسماء الملفات الموجودة فعلًا؛ لا نعرض صورة غير موجودة أبدًا. */
const has = (p) => typeof HAVE !== 'undefined' && HAVE.has(p);
const pickImg = (...c) => c.find(p => p && has(p)) || '';
function ic(name, cls = '') { const p = `img/ic/${name}.png`; return has(p) ? `<img class="ic-img ${cls}" src="${p}" alt="" aria-hidden="true" draggable="false">` : ''; }
const LANTERN = (pose = 'talk') => pickImg(`img/lantern/${pose}.png`, 'img/lantern/talk.png', 'img/qabas.png');

/* ===== الحفظ ===== */
const Store = {
  k: 'tarbiya3-v2',
  d: { stars: {}, obj: {}, seen: {}, name: '', stamps: {}, garden: [], week: {}, crit: {}, self: {}, gl: {} },
  load() { try { Object.assign(this.d, JSON.parse(localStorage.getItem(this.k) || '{}')); } catch (e) { } },
  save() { try { localStorage.setItem(this.k, JSON.stringify(this.d)); } catch (e) { } },
};
Store.load();

/* ===== الصوت ===== */
const Audio2 = {
  el: new Audio(), btn: null, stopAt: null, onend: null, muted: false,
  init() {
    this.el.preload = 'auto';
    this.el.addEventListener('timeupdate', () => { if (this.stopAt != null && this.el.currentTime >= this.stopAt) { this.el.pause(); this._end(); } });
    this.el.addEventListener('ended', () => this._end());
  },
  _end() {
    const cb = this.onend; this.stopAt = null; this.onend = null;
    if (this.btn) { this.btn.classList.remove('playing'); this.btn = null; }
    $$('.puppet.talk').forEach(p => p.classList.remove('talk'));
    if (cb) cb();
  },
  stop() { this.el.pause(); this.onend = null; this._end(); if (typeof SFX !== 'undefined') SFX.hush(); },
  play(src, { btn = null, start = 0, end = null, onend = null, rate = 1 } = {}) {
    if (this.btn === btn && btn && !this.el.paused) { this.stop(); return; }
    this.stop();
    if (this.muted) { if (onend) setTimeout(onend, 400); return; }
    this.btn = btn; this.onend = onend; this.stopAt = end;
    if (btn) btn.classList.add('playing');
    const go = () => { try { this.el.currentTime = start; } catch (e) { } this.el.playbackRate = rate; this.el.play().catch(() => this._end()); };
    if (!this.el.src.endsWith(src)) { this.el.src = src; this.el.addEventListener('loadedmetadata', go, { once: true }); this.el.load(); }
    else go();
  }
};
Audio2.init();
const A = (id) => `audio/${id}.mp3`;
function sayBtn(id, cls = '') { return `<button class="say ${cls}" data-say="${id}" aria-label="استمع">${ic('sound') || '<i class="bars"><b></b><b></b><b></b></i>'}</button>`; }
document.addEventListener('click', (e) => { const b = e.target.closest('[data-say]'); if (!b) return; Audio2.play(A(b.dataset.say), { btn: b }); });

/* مؤثرات صوتية خفيفة مولّدة (دون ملفات): ختم، نجاح، تقليب صفحة */
const SFX = {
  ctx: null,
  /* صوت قلب الورق الحقيقيّ (لكتاب سورة المسد) */
  paper() { if (Audio2.muted) return; if (!has('audio/sfx_page.mp3')) return this.page(); try { const a = new Audio('audio/sfx_page.mp3'); a.volume = .85; a.play().catch(() => { }); } catch (e) { } },
  c() { if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } return this.ctx; },
  noise(dur, f, q, gain) { const c = this.c(); if (!c || Audio2.muted) return; const n = c.sampleRate * dur, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); const s = c.createBufferSource(); s.buffer = b; const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = q; const g = c.createGain(); g.gain.value = gain; s.connect(bp).connect(g).connect(c.destination); s.start(); },
  tone(fr, dur, gain = .08, type = 'sine', when = 0) { const c = this.c(); if (!c || Audio2.muted) return; const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = fr; g.gain.setValueAtTime(0, c.currentTime + when); g.gain.linearRampToValueAtTime(gain, c.currentTime + when + .01); g.gain.exponentialRampToValueAtTime(.0001, c.currentTime + when + dur); o.connect(g).connect(c.destination); o.start(c.currentTime + when); o.stop(c.currentTime + when + dur + .05); },
  stamp() { this.noise(.18, 180, .8, .9); this.tone(70, .2, .25, 'sine'); },
  /* تقليب صفحة: حفيف ورقٍ ناعم (ضجيج دافئ يرتفع ويخفت بنعومة) بدل الصوت الحادّ */
  page() {
    const c = this.c(); if (!c || Audio2.muted) return; if (c.state === 'suspended') c.resume();
    const t = c.currentTime, dur = .55, n = c.sampleRate * dur | 0, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    let last = 0; for (let i = 0; i < n; i++) { last = last * .82 + (Math.random() * 2 - 1) * .18; d[i] = last * 3; }
    const s = c.createBufferSource(); s.buffer = b;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = .6;
    bp.frequency.setValueAtTime(600, t); bp.frequency.exponentialRampToValueAtTime(1900, t + .2); bp.frequency.exponentialRampToValueAtTime(900, t + dur);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200;
    const g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.22, t + .14); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(bp).connect(lp).connect(g).connect(c.destination); s.start(t); s.stop(t + dur + .05);
  },
  ok() { this.tone(660, .18, .06); this.tone(880, .25, .06, 'sine', .12); },
  no() { this.tone(260, .22, .05, 'triangle'); },
  /* لحنٌ قصير هادئ بطابع شرقيّ (مقام الحجاز على ري) لافتتاحية الكتاب القصصي:
     نغمة قرار خافتة + نقرات وتريّة ناعمة + دفّ خفيف. يُولَّد في المتصفّح بلا ملفّات، ويخفت عند بدء الراوي. */
  tune() {
    const c = this.c(); if (!c || Audio2.muted || REDUCED) return; if (c.state === 'suspended') c.resume();
    this.hush(true);
    const t0 = c.currentTime + .05, out = c.createGain(); out.gain.setValueAtTime(.0001, t0); out.gain.exponentialRampToValueAtTime(.9, t0 + .6);
    const rev = c.createConvolver(), rl = c.sampleRate * 2.2 | 0, ir = c.createBuffer(2, rl, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < rl; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / rl, 3.2); }
    rev.buffer = ir; const wet = c.createGain(); wet.gain.value = .35; out.connect(c.destination); out.connect(rev).connect(wet).connect(c.destination);
    this._mus = { out, end: t0 + 7.5 };
    /* قرار: ري + لا منخفضتان */
    [[73.42, .05], [110, .03]].forEach(([f, g]) => { const o = c.createOscillator(), lp = c.createBiquadFilter(), v = c.createGain(); o.type = 'triangle'; o.frequency.value = f; lp.type = 'lowpass'; lp.frequency.value = 500;
      v.gain.setValueAtTime(.0001, t0); v.gain.exponentialRampToValueAtTime(g, t0 + 1.2); v.gain.setValueAtTime(g, t0 + 5.6); v.gain.exponentialRampToValueAtTime(.0001, t0 + 7.4); o.connect(lp).connect(v).connect(out); o.start(t0); o.stop(t0 + 7.5); });
    /* نقرة وتريّة (كاربلس-سترونغ) */
    const pluck = (f, t, g = .16, dur = 1.6) => { const n = c.sampleRate * dur | 0, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0), p = Math.round(c.sampleRate / f);
      for (let i = 0; i < p; i++) d[i] = Math.random() * 2 - 1; for (let i = p; i < n; i++) d[i] = (d[i - p] + d[i - p + 1 < i ? i - p + 1 : i - p]) * .497;
      const s = c.createBufferSource(), lp = c.createBiquadFilter(), v = c.createGain(); s.buffer = b; lp.type = 'lowpass'; lp.frequency.value = 2600; v.gain.value = g; s.connect(lp).connect(v).connect(out); s.start(t); };
    /* مقام الحجاز على ري: ري مي♭ فا♯ صول لا سي♭ دو ري */
    const N = { D: 293.66, Eb: 311.13, Fs: 369.99, G: 392, A: 440, Bb: 466.16, C: 523.25, D2: 587.33, A3: 220 };
    const mel = [['D', 0, .5], ['Eb', .38], ['Fs', .76], ['G', 1.14], ['A', 1.52, .5], ['Bb', 2.1], ['A', 2.3], ['G', 2.68], ['Fs', 3.06], ['G', 3.44], ['A', 3.82, .45], ['Fs', 4.4], ['Eb', 4.78], ['D', 5.16, .6], ['A3', 5.16, .35], ['D2', 5.9, .25]];
    mel.forEach(([k, t, d = 1]) => { pluck(N[k], t0 + .5 + t, .15 * (d > .9 ? 1 : d * 1.6), 1.8); if (d < .9 && k !== 'A3') pluck(N[k] * 2, t0 + .5 + t + .01, .05, 1.2); });
    /* دفّ خفيف: دُم . تَك تَك */
    const dum = (t, g = .22) => { const o = c.createOscillator(), v = c.createGain(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(55, t + .18); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0001, t + .3); o.connect(v).connect(out); o.start(t); o.stop(t + .32); };
    const tek = (t, g = .06) => { const n = c.sampleRate * .08 | 0, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 4);
      const s = c.createBufferSource(), bp = c.createBiquadFilter(), v = c.createGain(); s.buffer = b; bp.type = 'bandpass'; bp.frequency.value = 3200; bp.Q.value = 1.2; v.gain.value = g; s.connect(bp).connect(v).connect(out); s.start(t); };
    for (let bar = 0; bar < 4; bar++) { const b = t0 + .5 + bar * 1.52; dum(b); tek(b + .57); tek(b + .76); dum(b + 1.14, .14); tek(b + 1.33, .04); }
    out.gain.setValueAtTime(.9, t0 + 6); out.gain.exponentialRampToValueAtTime(.0001, t0 + 7.5);
  },
  /* إخفات اللحن بنعومة (عند بدء الراوي أو مغادرة الصفحة) */
  hush(now) { const m = this._mus, c = this.ctx; if (!m || !c) return; this._mus = null; const t = c.currentTime; try { m.out.gain.cancelScheduledValues(t); m.out.gain.setValueAtTime(Math.max(m.out.gain.value, .0001), t); m.out.gain.exponentialRampToValueAtTime(.0001, t + (now ? .05 : 1.2)); setTimeout(() => m.out.disconnect(), now ? 100 : 1300); } catch (e) { } },
};

/* ===== مؤثرات ===== */
function toast(msg) { let t = $('.toast'); if (!t) { t = h('<div class="toast" role="status"></div>'); document.body.append(t); } t.textContent = msg; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2400); }
function confetti() {
  if (REDUCED) return;
  const c = h('<canvas class="confetti"></canvas>'); document.body.append(c);
  const x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const cols = ['#F6BD60', '#F28482', '#84A59D', '#2F3E46', '#F7EDE2'];
  const P = Array.from({ length: 110 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .4, r: 4 + Math.random() * 6, c: cols[Math.random() * 5 | 0], vy: 2 + Math.random() * 3, vx: -1.5 + Math.random() * 3, a: Math.random() * 6 }));
  let t = 0; (function f() { x.clearRect(0, 0, c.width, c.height); P.forEach(p => { p.y += p.vy; p.x += p.vx; p.a += .1; x.fillStyle = p.c; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); x.restore(); }); if (++t < 140) requestAnimationFrame(f); else c.remove(); })();
}

/* ===== قَبَس: الفانوس المرشد ===== */
const Qabas = {
  el: null, tip: '',
  init() {
    this.el = h(`<div class="qabas" aria-live="polite"><button class="lantern" aria-label="قَبَس، الفانوس المرشد"><img alt=""></button><div class="bubble"><b>قَبَس</b><span></span></div></div>`);
    document.body.append(this.el); this.pose('idle');
    $('.lantern', this.el).onclick = () => { if (this._dragged) return; this.say(this.tip || 'أنا قَبَس، أرافقك في رحلتك وأدلّك على الطريق.', 'point'); };
    this.drag();
  },
  /* سحب قَبَس إلى أيّ مكان على حواف الصفحة، ويُحفظ مكانه */
  drag() {
    /* السحب بالـ transform وrequestAnimationFrame فيتبع الإصبع بسلاسة، وعند الإفلات يرتدّ بنابض إلى أقرب حافة */
    const el = this.el, L = $('.lantern', el), M = 8, TOP = 64;
    const BOT = () => (($('.navbar') || {}).offsetHeight || 78) + 6;
    let x = 0, y = 0, sx, sy, ox, oy, on = false, raf = 0, vx = 0, vy = 0, lt = 0, lx = 0, ly = 0;
    /* منع سحب الصورة الأصليّ في المتصفّح: كان يقطع السحب (pointercancel) فيتوقّف قَبَس في منتصف الطريق */
    $('img', L).draggable = false; L.addEventListener('dragstart', (e) => e.preventDefault());
    const size = () => { const r = L.getBoundingClientRect(); return [r.width, r.height]; };
    const apply = (tilt = 0) => { el.style.transform = `translate3d(${x}px,${y}px,0) rotate(${tilt}deg)`; };
    /* حوّل قَبَس من موضعه الافتراضيّ في CSS إلى موضعٍ نتحكّم فيه بالـ transform */
    const adopt = () => { if (el.dataset.free) return; const r = L.getBoundingClientRect(); el.style.cssText += ';left:0;top:0;right:auto;bottom:auto'; el.dataset.free = 1; x = r.left; y = r.top; apply(); };
    const side = (e, cx) => { el.classList.toggle('on-left', e === 'l' || (e !== 'r' && cx < innerWidth / 2)); el.classList.toggle('on-top', e === 't'); };
    /* ألصِق مركز الفانوس (cx, cy) بالحافة e أو بأقربها */
    const settle = (cx, cy, { animate = true, save = true, edge } = {}) => {
      const W = innerWidth, H = innerHeight, [w, h] = size(), bot = BOT();
      const d = { l: cx, r: W - cx, t: cy - TOP, b: H - bot - cy };
      const e = edge || Object.keys(d).reduce((a, k) => d[k] < d[a] ? k : a, 'r');
      let nx = cx - w / 2, ny = cy - h / 2;
      if (e === 'l') nx = M; else if (e === 'r') nx = W - M - w; else if (e === 't') ny = TOP; else ny = H - bot - h;
      nx = Math.max(M, Math.min(W - M - w, nx)); ny = Math.max(TOP, Math.min(H - bot - h, ny));
      side(e, nx + w / 2); x = nx; y = ny;
      el.classList.toggle('snap', animate); apply();
      if (animate) { clearTimeout(this._snapT); this._snapT = setTimeout(() => el.classList.remove('snap'), 650); }
      if (save) try { localStorage.setItem('qabas-pos', JSON.stringify({ e, fx: (nx + w / 2) / W, fy: (ny + h / 2) / H })); } catch (_) { }
    };
    L.addEventListener('pointerdown', (ev) => {
      if (ev.button > 0) return; adopt(); on = true; this._dragged = false;
      sx = ev.clientX; sy = ev.clientY; ox = x; oy = y; vx = vy = 0; lt = performance.now(); lx = sx; ly = sy;
      el.classList.remove('snap'); try { L.setPointerCapture(ev.pointerId); } catch (_) { }
    });
    L.addEventListener('pointermove', (ev) => {
      if (!on) return; const dx = ev.clientX - sx, dy = ev.clientY - sy;
      if (!this._dragged && Math.hypot(dx, dy) < 6) return;
      if (!this._dragged) { this._dragged = true; el.classList.add('dragging'); }
      const now = performance.now(), dt = Math.max(1, now - lt);
      vx = vx * .6 + ((ev.clientX - lx) / dt) * .4; vy = vy * .6 + ((ev.clientY - ly) / dt) * .4; lt = now; lx = ev.clientX; ly = ev.clientY;
      x = ox + dx; y = oy + dy;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; apply(Math.max(-14, Math.min(14, vx * 9))); });
    });
    const end = () => {
      if (!on) return; on = false; el.classList.remove('dragging');
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      if (this._dragged) {
        const [w, h] = size();
        /* اتجاه الرمية يرجّح الحافة: نُسقط المركز قليلًا في اتجاه الحركة */
        settle(x + w / 2 + vx * 70, y + h / 2 + vy * 70);
        setTimeout(() => this._dragged = false, 60);
      }
    };
    L.addEventListener('pointerup', end); L.addEventListener('pointercancel', end);
    L.title = 'اسحبني وأفلتني، وسأذهب إلى أقرب طرف';
    const restore = () => { try { const p = JSON.parse(localStorage.getItem('qabas-pos') || 'null'); if (p && p.fx > 0 && p.fy > 0) { adopt(); settle(p.fx * innerWidth, p.fy * innerHeight, { animate: false, save: false, edge: p.e }); } } catch (_) { } };
    restore(); addEventListener('resize', () => { if (el.dataset.free) { const [w, h] = size(); settle(x + w / 2, y + h / 2, { animate: false }); } });
  },
  pose(p) { const src = LANTERN(p === 'idle' ? 'point' : p); const img = $('img', this.el); if (img.getAttribute('src') !== src) img.src = src; this.el.dataset.pose = p; },
  say(msg, pose = 'talk', ms = 4600) {
    this._at = Date.now(); $('.bubble span', this.el).textContent = msg; this.pose(pose); this.el.classList.add('talk');
    clearTimeout(this._t); this._t = setTimeout(() => { this.el.classList.remove('talk'); this.pose('idle'); }, ms);
  }
};

/* ===== النجوم والأهداف ===== */
function award(id, n = 1) { if (!Store.d.stars[id]) { Store.d.stars[id] = n; Store.save(); updateStars(true); } }
function totalStars() { return Object.values(Store.d.stars).reduce((a, b) => a + b, 0); }
function updateStars(bump) { const s = $('#starCount'); if (!s) return; s.textContent = AR(totalStars()); if (bump) { const p = s.closest('.stars-pill'); p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); } }
function objDone(key) { if (!Store.d.obj[key]) { Store.d.obj[key] = 1; Store.save(); } $$(`[data-obj="${key}"]`).forEach(o => o.classList.add('ok')); }

/* ===== قَبَس يشرح المطلوب: كلّ عنصر فيه data-guide يقول قَبَس تعليمته أوّل ما يظهر على الشاشة ===== */
const Guide = {
  io: null, done: new WeakSet(), after: 0,
  init() {
    if (!('IntersectionObserver' in window)) return;
    this.io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) this.hit(e.target); }), { threshold: .45 });
    const scan = () => $$('[data-guide]').forEach(el => { if (!el._g) { el._g = 1; this.io.observe(el); } });
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true }); scan();
  },
  visible(el) { if (!el.isConnected) return false; const r = el.getBoundingClientRect(); return r.height > 0 && r.top < innerHeight * .8 && r.bottom > innerHeight * .2; },
  hit(el) {
    if (this.done.has(el) || el.classList.contains('was-done') || !this.visible(el)) return;
    /* لا نقاطع قَبَس إن كان يتكلّم الآن: ننتظر حتى ينهي جملته */
    const wait = Math.max(Qabas._at ? 3800 - (Date.now() - Qabas._at) : 0, (this.after || 0) - Date.now());
    if (wait > 0) { clearTimeout(el._gt); el._gt = setTimeout(() => this.hit(el), wait + 50); return; }
    this.done.add(el); this.io.unobserve(el); Qabas.say(el.dataset.guide, 'point', 7000);
  },
};

/* ===== الكشاف (المصطلحات) ===== */
function termify(root) { $$('[data-term]', root).forEach(el => { el.classList.add('term'); el.setAttribute('tabindex', '0'); }); }
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-term]'); const pop = $('.pop-term');
  if (!t) { if (pop) pop.classList.remove('show'); return; }
  const g = GLOSSARY.find(x => x.t === t.dataset.term); if (!g) return;
  const r = t.getBoundingClientRect();
  pop.innerHTML = `<b>${g.t}</b>${g.d}`; pop.classList.add('show');
  pop.style.top = Math.min(innerHeight - 130, r.bottom + 10) + 'px';
  pop.style.left = Math.max(8, Math.min(innerWidth - 310, r.left + r.width / 2 - 150)) + 'px';
});

/* ===== السحب والإفلات (لمس + فأرة) مع بديل النقر ===== */
const DnD = {
  picked: null,
  make(chip, zonesSel, onDrop) {
    chip.addEventListener('pointerdown', (e) => {
      if (chip.closest('.locked')) return;
      e.preventDefault();
      const sx = e.clientX, sy = e.clientY; let moved = false; let ghost = null;
      const rect = chip.getBoundingClientRect();
      const mv = (ev) => {
        if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
        if (!moved) { moved = true; ghost = chip.cloneNode(true); ghost.classList.add('dragging'); ghost.style.width = rect.width + 'px'; document.body.append(ghost); chip.classList.add('ghosted'); }
        ghost.style.left = (ev.clientX - rect.width / 2) + 'px'; ghost.style.top = (ev.clientY - rect.height / 2) + 'px';
        $$(zonesSel).forEach(z => { const r = z.getBoundingClientRect(); z.classList.toggle('over', ev.clientX > r.left && ev.clientX < r.right && ev.clientY > r.top && ev.clientY < r.bottom); });
      };
      const up = () => {
        document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up);
        if (moved) {
          ghost.remove(); chip.classList.remove('ghosted');
          const z = $$(zonesSel).find(z => z.classList.contains('over')); $$(zonesSel).forEach(z => z.classList.remove('over'));
          if (z) { onDrop(chip, z); chip.classList.add('landed'); setTimeout(() => chip.classList.remove('landed'), 400); }
        } else {
          const zoneOf = (c) => c.closest('.bin, .blank, .pool');
          if (DnD.picked === chip) { chip.classList.remove('picked'); DnD.picked = null; }
          else if (DnD.picked && zoneOf(DnD.picked) !== zoneOf(chip) && DnD.picked.closest('[data-dz]') === chip.closest('[data-dz]')) {
            // بطاقة مختارة + نقر على بطاقة في مكانٍ آخر = إسقاط المختارة في ذلك المكان
            const c = DnD.picked; c.classList.remove('picked'); DnD.picked = null; DnD.justDropped = true; DnD.cb(c, zoneOf(chip));
          }
          else { $$('.dchip.picked').forEach(c => c.classList.remove('picked')); chip.classList.add('picked'); DnD.picked = chip; DnD.cb = onDrop; }
        }
      };
      document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up);
    });
  },
  zone(z) {
    z.addEventListener('click', (e) => {
      if (DnD.justDropped) { DnD.justDropped = false; return; }
      if (e.target.closest('.dchip') && !z.classList.contains('blank')) return;
      if (DnD.picked && z.closest('[data-dz]') === DnD.picked.closest('[data-dz]')) { const c = DnD.picked; c.classList.remove('picked'); DnD.picked = null; DnD.cb(c, z); }
    });
  }
};

/* ======================================================================
   مكوّنات التقويم
   كلّ مكوّن يقدّم: check() تُرجع null (لم تكتمل) أو {ok, got, total}
   show() يعرض الإجابة الصحيحة • clear() يزيل علامات التصحيح ويُبقي الإجابات • reset() يمسح كلّ شيء
   لا تُمنح النجمة إلا إذا تطابقت الإجابة كاملةً مع مفتاح الإجابة، ولا تُمنح بعد عرض الإجابة.
   ====================================================================== */
const KIND = { formative: ['تقويم تكويني', ''], summative: ['تقويم ختامي', 'coral'], enrich: ['نشاط إثرائي', 'honey'], practice: ['نشاط تدريبي', 'slate'] };
const PRAISE = ['أحسنت! إجابة صحيحة.', 'ممتاز، بارك الله فيك.', 'رائع! أصبت.', 'إجابة صحيحة، أحسنت.'];
const pick = (a) => a[Math.random() * a.length | 0];
const res = (got, total) => ({ ok: got === total, got, total });

function Activity(cfg, bodyEl, api) {
  const [kname, kcls] = KIND[cfg.kind || 'formative'];
  const box = h(`<section class="activity ${cfg.kind || 'formative'}" id="${cfg.id}" data-state="answering" ${cfg.how ? `data-guide="${cfg.how}"` : ''}>
    <div class="act-head"><span class="chip ${kcls}">${kname}${cfg.obj ? ' • الهدف ' + AR(cfg.obj) : ''}</span>${cfg.tag ? `<span class="chip slate">${cfg.tag}</span>` : ''}<span class="act-star" aria-hidden="true">${ic('star')}</span></div>
    <div class="act-q">${cfg.q}</div>${cfg.sub ? `<p class="act-sub">${cfg.sub}</p>` : ''}<div class="act-body"></div>
    ${cfg.hint ? `<div class="hint">${cfg.hint}</div>` : ''}
    <div class="act-foot"><button class="btn primary chk">تحقّق من إجابتي</button>${cfg.hint ? '<button class="btn ghost small hb">مساعدة</button>' : ''}<button class="btn ghost small rs" hidden>حاول مرة أخرى</button><button class="btn ghost small sh" hidden>اعرض الإجابة الصحيحة</button></div>
    <div class="feedback" aria-live="polite"></div></section>`);
  $('.act-body', box).append(bodyEl);
  const fb = $('.feedback', box), chk = $('.chk', box), rs = $('.rs', box), sh = $('.sh', box);
  const state = (s) => { box.dataset.state = s; box.classList.toggle('locked', s !== 'answering'); chk.hidden = s !== 'answering'; };
  if (Store.d.stars[cfg.id] || (cfg.noStar && Store.d.gl && Store.d.gl[cfg.id])) box.classList.add('was-done');
  chk.onclick = () => {
    let r = api.check();
    if (r === null) { fb.className = 'feedback info show'; fb.innerHTML = `<b class="t">أكمل إجابتك أولًا</b>${cfg.need || 'اختر إجابة، ثم اضغط زر التحقّق.'}`; Qabas.say(cfg.how || cfg.need || 'اختر إجابة، ثم اضغط زر التحقّق.', 'point', 6000); return; }
    if (typeof r === 'boolean') r = res(r ? 1 : 0, 1);
    if (r.ok) {
      state('correct'); fb.className = 'feedback ok show'; fb.innerHTML = `<b class="t">${pick(PRAISE)}</b>${cfg.why || ''}`;
      rs.hidden = sh.hidden = true; if (!cfg.noStar) award(cfg.id); box.classList.add('was-done'); if (cfg.objKey) objDone(cfg.objKey);
      SFX.ok(); confetti(); Qabas.say(pick(PRAISE), 'cheer'); cfg.onDone && cfg.onDone();
    } else {
      state('wrong'); SFX.no();
      const part = r.total > 1 ? `<span class="score">أجبتَ إجابةً صحيحة عن ${AR(r.got)} من ${AR(r.total)}</span>` : '';
      const clue = api.clue?.();
      const guidance = clue ? `<span class="back">${clue.html || ''}</span>` : (cfg.back ? `<span class="back">${cfg.back}</span>` : '');
      fb.className = 'feedback bad show'; fb.innerHTML = `<b class="t">${r.got > 0 && r.total > 1 ? 'إجابتك صحيحة جزئيًّا' : 'الإجابة غير صحيحة'}</b>${part}${cfg.whyWrong || 'راجع العلامات الحمراء، ثم حاول مرة أخرى.'}${guidance}`;
      rs.hidden = sh.hidden = false; Qabas.say(clue?.speech || 'لا بأس! انظر إلى العلامات الحمراء، ثم اضغط حاول مرة أخرى.', 'think', 7500);
    }
  };
  rs.onclick = () => { if (box.dataset.state === 'revealed') api.reset(); else api.clear(); state('answering'); fb.className = 'feedback'; rs.hidden = sh.hidden = true; };
  sh.onclick = () => { api.clear(); api.show(); state('revealed'); fb.className = 'feedback info show'; fb.innerHTML = `<b class="t">هذه هي الإجابة الصحيحة</b>${cfg.why || ''}<span class="back">اقرأها جيّدًا، ثم اضغط <b>حاول مرة أخرى</b> لتجيب بنفسك وتحصل على النجمة.</span>`; sh.hidden = true; rs.hidden = false; };
  const hb = $('.hb', box); if (hb) hb.onclick = () => $('.hint', box).classList.toggle('show');
  box._api = api;
  return box;
}

/* اختيار إجابة واحدة */
/* ماذا يفعل الطالب في كلّ نوع من الأنشطة: يقولها قَبَس حين يظهر النشاط */
const HOW = {
  mcq: 'اقرأ السؤال، واختر إجابةً واحدة، ثم اضغط تحقّق من إجابتي.',
  multi: 'اختر كلّ الإجابات الصحيحة، ثم اضغط تحقّق من إجابتي.',
  sort: 'اسحب كلّ بطاقة إلى الصندوق المناسب، أو اضغط البطاقة ثم الصندوق.',
  fill: 'اسحب كلّ كلمة إلى الفراغ المناسب، أو اضغط الكلمة ثم الفراغ.',
  order: 'رتّب البطاقات: اسحبها أو استخدم السهمين، ثم اضغط تحقّق من إجابتي.',
  match: 'اضغط كلمةً من العمود الأول، ثم اضغط ما يناسبها في العمود الثاني.',
  situation: 'انظر إلى الصور، واضغط الصورة التي فيها التصرّف الصحيح.',
  self: 'اكتب إجابتك في المربّع، ثم اضغط قارن إجابتك بنموذج الإجابة.',
  challenge: 'أجب عن أجزاء التحدّي كلّها بالترتيب، ثم اضغط سلّم المهمة.',
};
function MCQ(cfg) {
  const opts = cfg.noShuffle ? cfg.options.map((t, i) => ({ t, i })) : shuffle(cfg.options.map((t, i) => ({ t, i })));
  const wrap = h(`<div class="opts ${cfg.cols ? 'cols' : ''}" role="radiogroup"></div>`); let sel = null;
  opts.forEach(o => { const b = h(`<button class="opt" role="radio" aria-checked="false"><span class="mark"></span><span>${o.t}</span></button>`); b.dataset.i = o.i;
    b.onclick = () => { $$('.opt', wrap).forEach(x => { x.classList.remove('sel'); x.setAttribute('aria-checked', 'false'); }); b.classList.add('sel'); b.setAttribute('aria-checked', 'true'); sel = o.i; }; wrap.append(b); });
  return Activity({ how: HOW.mcq, ...cfg }, wrap, {
    clue: () => { const hint = cfg.wrongHints?.[sel]; return hint ? { html: hint, speech: hint } : null; },
    check: () => { if (sel === null) return null; const ok = sel === cfg.answer; $$('.opt', wrap).forEach(b => { if (+b.dataset.i === sel) b.classList.add(ok ? 'right' : 'wrong'); }); return res(ok ? 1 : 0, 1); },
    show: () => $$('.opt', wrap).forEach(b => { b.classList.toggle('sel', +b.dataset.i === cfg.answer); if (+b.dataset.i === cfg.answer) b.classList.add('right'); }),
    clear: () => $$('.opt', wrap).forEach(b => b.classList.remove('right', 'wrong')),
    reset: () => { sel = null; $$('.opt', wrap).forEach(b => b.classList.remove('sel', 'right', 'wrong')); },
  });
}
/* اختيار أكثر من إجابة: الإجابة صحيحة فقط إذا اختير كلّ الصحيح ولم يُختر أيّ خطأ */
function Multi(cfg) {
  const wrap = h('<div class="opts"></div>');
  shuffle(cfg.items.map((it, i) => ({ ...it, i }))).forEach(o => { const b = h(`<button class="opt multi" aria-pressed="false"><span class="mark"></span><span>${o.t}</span></button>`); b.dataset.c = o.c ? 1 : 0;
    b.onclick = () => { b.classList.toggle('sel'); b.setAttribute('aria-pressed', b.classList.contains('sel')); }; wrap.append(b); });
  const all = () => $$('.opt', wrap);
  return Activity({ need: 'اختر إجابة واحدة على الأقل.', how: HOW.multi, ...cfg }, wrap, {
    check: () => { if (!all().some(b => b.classList.contains('sel'))) return null; let got = 0; all().forEach(b => { const want = b.dataset.c === '1', has = b.classList.contains('sel'); if (want === has) got++; if (has) b.classList.add(want ? 'right' : 'wrong'); else if (want) b.classList.add('missed'); }); return res(got, all().length); },
    show: () => all().forEach(b => { b.classList.toggle('sel', b.dataset.c === '1'); if (b.dataset.c === '1') b.classList.add('right'); }),
    clear: () => all().forEach(b => b.classList.remove('right', 'wrong', 'missed')),
    reset: () => all().forEach(b => b.classList.remove('sel', 'right', 'wrong', 'missed')),
  });
}
/* التصنيف: سحب البطاقات إلى السلال */
function Sort(cfg) {
  const wrap = h(`<div class="sorter" data-dz="${cfg.id}"><div class="chips pool" aria-label="البطاقات"></div><div class="bins">${cfg.bins.map((b, i) => `<div class="bin b${i}" data-b="${i}"><h4>${b}</h4><div class="slot"></div></div>`).join('')}</div></div>`);
  const pool = $('.pool', wrap);
  const chips = shuffle(cfg.items).map(it => { const c = h(`<div class="dchip" tabindex="0">${it.t}</div>`); c.dataset.b = it.b; return c; });
  const drop = (c, z) => { (z.classList.contains('bin') ? $('.slot', z) : z).append(c); c.classList.remove('right', 'wrong'); };
  chips.forEach(c => { pool.append(c); DnD.make(c, `[data-dz="${cfg.id}"] .bin, [data-dz="${cfg.id}"] .pool`, drop); });
  setTimeout(() => { $$('.bin', wrap).forEach(DnD.zone); DnD.zone(pool); });
  return Activity({ need: 'ضع جميع البطاقات في أماكنها أولًا.', how: HOW.sort, ...cfg }, wrap, {
    check: () => { if ($$('.dchip', pool).length) return null; let got = 0; $$('.bin', wrap).forEach(b => $$('.dchip', b).forEach(c => { const g = c.dataset.b === b.dataset.b; c.classList.add(g ? 'right' : 'wrong'); if (g) got++; })); return res(got, chips.length); },
    show: () => chips.forEach(c => { $(`.bin[data-b="${c.dataset.b}"] .slot`, wrap).append(c); c.classList.add('right'); }),
    clear: () => chips.forEach(c => { c.classList.remove('right'); if (c.classList.contains('wrong')) { c.classList.remove('wrong'); pool.append(c); } }),
    reset: () => chips.forEach(c => { c.classList.remove('right', 'wrong'); pool.append(c); }),
  });
}
/* إكمال عبارة: سحب الكلمة إلى الفراغ (أو النقر عليها ثم على الفراغ) */
function Fill(cfg) {
  const wrap = h(`<div data-dz="${cfg.id}"><div class="chips pool"></div><div class="fill-lines mt ${cfg.quran ? 'quran-lines' : ''}"></div></div>`);
  const pool = $('.pool', wrap), lines = $('.fill-lines', wrap);
  cfg.lines.forEach(l => lines.append(h(`<div class="fill-line">${l.replace(/\[(.+?)\]/g, (m, w) => `<span class="blank" data-w="${w}"></span>`)}</div>`)));
  const chips = shuffle(cfg.bank).map(w => { const c = h(`<div class="dchip ${cfg.quran ? 'qchip' : ''}" tabindex="0">${w}</div>`); c.dataset.w = w; return c; });
  const drop = (c, z) => { if (z.classList.contains('blank')) { const old = $('.dchip', z); if (old && old !== c) pool.append(old); z.append(c); } else pool.append(c); c.classList.remove('right', 'wrong'); };
  chips.forEach(c => { pool.append(c); DnD.make(c, `[data-dz="${cfg.id}"] .blank, [data-dz="${cfg.id}"] .pool`, drop); });
  setTimeout(() => { $$('.blank', wrap).forEach(DnD.zone); DnD.zone(pool); });
  const blanks = () => $$('.blank', wrap);
  return Activity({ need: 'املأ جميع الفراغات أولًا.', how: HOW.fill, ...cfg }, wrap, {
    clue: () => {
      const index = blanks().findIndex(b => $('.dchip.wrong', b));
      const hint = cfg.blankHints?.[index];
      if (!hint) return null;
      const message = `تلميح للفراغ ${AR(index + 1)}: ${hint}`;
      return { html: message, speech: message };
    },
    check: () => { if (blanks().some(b => !$('.dchip', b))) return null; let got = 0; blanks().forEach(b => { const c = $('.dchip', b); const g = c.dataset.w === b.dataset.w; c.classList.add(g ? 'right' : 'wrong'); if (g) got++; }); return res(got, blanks().length); },
    show: () => { chips.forEach(c => { c.classList.remove('right', 'wrong'); pool.append(c); }); blanks().forEach(b => { const c = chips.find(c => c.dataset.w === b.dataset.w && c.parentElement === pool); if (c) { b.append(c); c.classList.add('right'); } }); },
    clear: () => chips.forEach(c => { c.classList.remove('right'); if (c.classList.contains('wrong')) { c.classList.remove('wrong'); pool.append(c); } }),
    reset: () => chips.forEach(c => { c.classList.remove('right', 'wrong'); pool.append(c); }),
  });
}
/* ترتيب الأحداث: السحب لإعادة الترتيب، أو أزرار التحريك */
function Order(cfg) {
  const wrap = h(`<ol class="order-list"></ol>`);
  let items = cfg.items.map((t, i) => ({ t, i }));
  do { items = shuffle(items); } while (items.length > 1 && items.every((o, k) => o.i === k));
  items.forEach(o => { const li = h(`<li class="order-item" data-i="${o.i}"><span class="badge"></span><span class="tx">${o.t}</span><span class="mv"><button class="up" aria-label="إلى الأعلى">▲</button><button class="dn" aria-label="إلى الأسفل">▼</button></span><span class="grip" aria-hidden="true"></span></li>`); wrap.append(li); });
  const num = () => $$('.order-item', wrap).forEach((li, k) => $('.badge', li).textContent = AR(k + 1));
  const clearMarks = () => $$('.order-item', wrap).forEach(li => li.classList.remove('right', 'wrong'));
  wrap.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || wrap.closest('.locked')) return; const li = b.closest('li'); if (b.classList.contains('up') && li.previousElementSibling) wrap.insertBefore(li, li.previousElementSibling); if (b.classList.contains('dn') && li.nextElementSibling) wrap.insertBefore(li.nextElementSibling, li); li.classList.add('moved'); setTimeout(() => li.classList.remove('moved'), 300); clearMarks(); num(); });
  // سحب عمودي
  wrap.addEventListener('pointerdown', (e) => {
    const li = e.target.closest('.order-item'); if (!li || e.target.closest('button') || wrap.closest('.locked')) return;
    e.preventDefault(); li.classList.add('lift'); const move = (ev) => { const after = $$('.order-item', wrap).find(x => x !== li && ev.clientY < x.getBoundingClientRect().top + x.offsetHeight / 2); after ? wrap.insertBefore(li, after) : wrap.append(li); num(); };
    const up = () => { li.classList.remove('lift'); document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); clearMarks(); };
    document.addEventListener('pointermove', move); document.addEventListener('pointerup', up);
  });
  num(); let touched = false; wrap.addEventListener('pointerup', () => touched = true); wrap.addEventListener('click', () => touched = true);
  return Activity({ need: 'رتّب البطاقات أولًا: اسحبها أو استخدم السهمين.', how: HOW.order, ...cfg }, wrap, {
    check: () => { if (!touched) return null; let got = 0; $$('.order-item', wrap).forEach((li, k) => { const g = +li.dataset.i === k; li.classList.add(g ? 'right' : 'wrong'); if (g) got++; }); return res(got, cfg.items.length); },
    show: () => { $$('.order-item', wrap).sort((a, b) => a.dataset.i - b.dataset.i).forEach(li => { wrap.append(li); li.classList.add('right'); }); num(); },
    clear: clearMarks,
    reset: () => { clearMarks(); touched = false; shuffle($$('.order-item', wrap)).forEach(li => wrap.append(li)); num(); },
  });
}
/* المطابقة: اختر من العمود الأول ثم ما يقابله */
function Match(cfg) {
  const COL = ['#5F8279', '#DB6563', '#C98A26', '#4F6E8E', '#8A6AA6'];
  const wrap = h(`<div class="match"><div class="col a"></div><div class="col b"></div></div>`);
  let selA = null; const pairs = new Map();
  cfg.pairs.forEach((p, i) => { const a = h(`<button class="mi ${cfg.quranA ? 'quran-word' : ''}">${p[0]}</button>`); a.dataset.i = i; a._c = COL[i % COL.length]; $('.a', wrap).append(a); });
  shuffle(cfg.pairs.map((p, i) => ({ t: p[1], i }))).forEach(o => { const b = h(`<button class="mi">${o.t}</button>`); b.dataset.i = o.i; $('.b', wrap).append(b); });
  const paint = () => { $$('.mi', wrap).forEach(m => { m.style.removeProperty('--pc'); m.classList.remove('paired'); }); pairs.forEach((b, a) => { a.style.setProperty('--pc', a._c); b.style.setProperty('--pc', a._c); a.classList.add('paired'); b.classList.add('paired'); }); };
  $$('.a .mi', wrap).forEach(a => a.onclick = () => { $$('.mi', wrap).forEach(m => m.classList.remove('right', 'wrong')); pairs.delete(a); paint(); $$('.a .mi', wrap).forEach(m => m.classList.remove('sel')); a.classList.add('sel'); selA = a; });
  $$('.b .mi', wrap).forEach(b => b.onclick = () => { if (!selA) { toast('اختر أولًا من العمود الأول'); return; } for (const [k, v] of pairs) if (v === b) pairs.delete(k); pairs.set(selA, b); selA.classList.remove('sel'); selA = null; paint(); });
  return Activity({ need: 'صِل جميع البطاقات أولًا.', how: HOW.match, ...cfg }, wrap, {
    check: () => { if (pairs.size < cfg.pairs.length) return null; let got = 0; pairs.forEach((b, a) => { const g = a.dataset.i === b.dataset.i; a.classList.add(g ? 'right' : 'wrong'); b.classList.add(g ? 'right' : 'wrong'); if (g) got++; }); return res(got, cfg.pairs.length); },
    show: () => { pairs.clear(); $$('.a .mi', wrap).forEach(a => pairs.set(a, $(`.b .mi[data-i="${a.dataset.i}"]`, wrap))); paint(); $$('.mi', wrap).forEach(m => m.classList.add('right')); },
    clear: () => { pairs.forEach((b, a) => { if (a.classList.contains('wrong')) pairs.delete(a); }); $$('.mi', wrap).forEach(m => m.classList.remove('right', 'wrong')); paint(); },
    reset: () => { pairs.clear(); selA = null; paint(); $$('.mi', wrap).forEach(m => m.classList.remove('right', 'wrong', 'sel')); },
  });
}
/* موقف مصوّر: اختر الصورة التي تُظهر السلوك الصحيح */
function Situation(cfg) {
  const wrap = h(`<div class="sit-grid n${cfg.cards.length}" role="radiogroup"></div>`); let sel = null;
  cfg.cards.forEach((c, i) => {
    const art = c.html || (c.img && has(c.img) ? `<img src="${c.img}" alt="">` : `<div class="sit-ph">${c.ph || ''}</div>`);
    const b = h(`<button class="sit-card" role="radio" aria-checked="false"><div class="sit-art">${art}</div><div class="sit-cap"><span class="mark"></span>${c.cap}</div></button>`); b.dataset.i = i;
    b.onclick = () => { $$('.sit-card', wrap).forEach(x => { x.classList.remove('sel'); x.setAttribute('aria-checked', 'false'); }); b.classList.add('sel'); b.setAttribute('aria-checked', 'true'); sel = i; }; wrap.append(b);
  });
  const ans = cfg.cards.findIndex(c => c.ok);
  return Activity({ how: HOW.situation, ...cfg }, wrap, {
    clue: () => { const hint = cfg.cards[sel]?.wrongHint; return hint ? { html: hint, speech: hint } : null; },
    check: () => { if (sel === null) return null; const ok = sel === ans; $$('.sit-card', wrap)[sel].classList.add(ok ? 'right' : 'wrong'); return res(ok ? 1 : 0, 1); },
    show: () => $$('.sit-card', wrap).forEach((b, i) => { b.classList.toggle('sel', i === ans); if (i === ans) b.classList.add('right'); }),
    clear: () => $$('.sit-card', wrap).forEach(b => b.classList.remove('right', 'wrong')),
    reset: () => { sel = null; $$('.sit-card', wrap).forEach(b => b.classList.remove('sel', 'right', 'wrong')); },
  });
}

/* الإجابة المكتوبة: لا حكم آليّ عليها.
   الطالب يكتب، ثم يقارن إجابته بنموذج الإجابة، ثم يقيّم نفسه بمعايير واضحة، وتبقى الإجابة للمعلّم. */
function SelfAssess(cfg) {
  const k = 'sa_' + cfg.id, saved = Store.d.self[k] || { text: '', crit: [] };
  const [kname, kcls] = KIND[cfg.kind || 'formative'];
  const box = h(`<section class="activity ${cfg.kind || 'formative'} self-assess" id="${cfg.id}" data-guide="${HOW.self}">
    <div class="act-head"><span class="chip ${kcls}">${kname}${cfg.obj ? ' • الهدف ' + AR(cfg.obj) : ''}</span><span class="chip slate">إجابة مكتوبة • تقييم ذاتي</span></div>
    <div class="act-q">${cfg.q}</div>${cfg.sub ? `<p class="act-sub">${cfg.sub}</p>` : ''}
    <textarea rows="${cfg.rows || 4}" placeholder="${cfg.ph || 'اكتب إجابتك هنا…'}"></textarea>
    <div class="act-foot"><button class="btn primary cmp">قارن إجابتك بنموذج الإجابة</button></div>
    <div class="model" hidden><div class="model-ans"><b>نموذج الإجابة</b><div>${cfg.model}</div></div>
      <div class="crit-box"><b>ضع علامة على كلّ معيار تحقّق في إجابتك:</b>${cfg.criteria.map((c, i) => `<label class="crit"><input type="checkbox" data-i="${i}"><span class="box"></span><span>${c}</span></label>`).join('')}</div>
      <div class="act-foot"><button class="btn honey fin">أنهيت تقييم إجابتي</button></div></div>
    <div class="feedback" aria-live="polite"></div></section>`);
  const ta = $('textarea', box), fb = $('.feedback', box), model = $('.model', box);
  ta.value = saved.text; const persist = () => { Store.d.self[k] = { text: ta.value, crit: $$('.crit input', box).map(i => i.checked) }; Store.save(); };
  ta.oninput = persist;
  $$('.crit input', box).forEach((inp, i) => { inp.checked = !!saved.crit[i]; inp.onchange = persist; });
  $('.cmp', box).onclick = () => {
    const words = ta.value.trim().split(/\s+/).filter(Boolean).length;
    if (words < (cfg.minWords || 3)) { fb.className = 'feedback info show'; fb.innerHTML = `<b class="t">اكتب إجابتك أولًا</b>اكتب ${AR(cfg.minWords || 3)} كلمات على الأقل، ثم قارنها بنموذج الإجابة.`; return; }
    fb.className = 'feedback'; model.hidden = false; model.classList.add('reveal');
  };
  $('.fin', box).onclick = () => {
    const n = $$('.crit input:checked', box).length, t = cfg.criteria.length;
    fb.className = 'feedback info show';
    fb.innerHTML = `<b class="t">تقييمك الذاتي: ${AR(n)} من ${AR(t)} معايير</b>${n === t ? 'إجابتك مكتملة بحسب تقييمك. ' : 'أضف إلى إجابتك ما ينقصها من المعايير غير المحدّدة. '}هذه الإجابة لا تُصحَّح آليًّا؛ سيطّلع عليها المعلّم ويقيّمها.`;
    if (n === t) { if (!cfg.noStar) award(cfg.id); box.classList.add('was-done'); if (cfg.objKey) objDone(cfg.objKey); }
    persist(); if (cfg.onDone && (!cfg.noStar || n === t)) cfg.onDone();
  };
  if (saved.text) { model.hidden = false; }
  return box;
}

/* بطاقة المعلّم: ملاحظة إرشادية منفصلة + قائمة معايير قابلة للتأشير */
function TeacherCard(cfg) {
  const k = 'tc_' + cfg.id, st = Store.d.crit[k] || [];
  const box = h(`<section class="teacher-card" id="${cfg.id}">
    <div class="tc-student"><div class="tc-tag">للطلاب • ${cfg.tag || 'نشاط جماعي'}</div><h3>${cfg.title}</h3><div class="tc-steps">${cfg.steps.map((s, i) => `<div class="tc-step"><span>${AR(i + 1)}</span><p>${s}</p></div>`).join('')}</div></div>
    <aside class="tc-teacher"><div class="tc-head"><span class="tc-tag t">ملاحظات المعلّم</span><button class="tc-toggle" aria-expanded="true">إخفاء</button></div>
      <div class="tc-body"><div class="tc-note"><b>ملاحظة إرشادية</b>${cfg.note}</div>
      <div class="tc-crit"><b>معايير التقييم</b><p class="tc-hint">اضغط على المعيار عند تحقّقه لدى المجموعة.</p>
        ${cfg.criteria.map((c, i) => `<button class="tc-c ${st[i] ? 'on' : ''}" data-i="${i}" aria-pressed="${!!st[i]}"><span class="tick"></span><span>${c}</span></button>`).join('')}
        <div class="tc-sum"></div><button class="btn ghost small tc-reset">مجموعة جديدة: امسح العلامات</button></div></div></aside></section>`);
  const sum = () => { const n = $$('.tc-c.on', box).length; $('.tc-sum', box).textContent = `تحقّق ${AR(n)} من ${AR(cfg.criteria.length)} معايير`; Store.d.crit[k] = $$('.tc-c', box).map(b => b.classList.contains('on')); Store.save(); };
  $$('.tc-c', box).forEach(b => b.onclick = () => { b.classList.toggle('on'); b.setAttribute('aria-pressed', b.classList.contains('on')); sum(); });
  $('.tc-reset', box).onclick = () => { $$('.tc-c', box).forEach(b => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); }); sum(); };
  $('.tc-toggle', box).onclick = (e) => { const t = $('.tc-teacher', box); t.classList.toggle('closed'); const c = t.classList.contains('closed'); e.target.textContent = c ? 'إظهار' : 'إخفاء'; e.target.setAttribute('aria-expanded', !c); };
  sum(); return box;
}

/* تحدٍّ ختامي: تجربة واحدة متكاملة من عدّة محطّات، تُصحَّح معًا */
function Challenge(cfg) {
  const box = h(`<section class="activity summative challenge" id="${cfg.id}" data-state="answering" data-guide="${HOW.challenge}">
    <div class="act-head"><span class="chip coral">تقويم ختامي</span><span class="chip slate">${cfg.tag || 'تحدٍّ واحد شامل'}</span><span class="act-star">${ic('star')}</span></div>
    <div class="ch-intro">${cfg.intro}</div><div class="ch-steps"></div>
    <div class="act-foot"><button class="btn primary chk">سلّم المهمة</button><button class="btn ghost small rs" hidden>عدّل إجاباتي</button><button class="btn ghost small sh" hidden>اعرض الإجابات الصحيحة</button></div>
    <div class="feedback" aria-live="polite"></div></section>`);
  const steps = $('.ch-steps', box);
  const parts = cfg.parts.map((p, i) => { const el = p.make(); const wrap = h(`<div class="ch-part"><div class="ch-num">${AR(i + 1)}</div><div class="ch-body"><h4>${p.title}</h4></div></div>`); $('.ch-body', wrap).append(el.body); steps.append(wrap); return { ...p, ...el, wrap }; });
  const fb = $('.feedback', box), chk = $('.chk', box), rs = $('.rs', box), sh = $('.sh', box);
  const state = (s) => { box.dataset.state = s; box.classList.toggle('locked', s !== 'answering'); chk.hidden = s !== 'answering'; };
  chk.onclick = () => {
    const rr = parts.map(p => p.check());
    const missing = rr.map((r, i) => r === null ? i : -1).filter(i => i >= 0);
    if (missing.length) { fb.className = 'feedback info show'; fb.innerHTML = `<b class="t">المهمة لم تكتمل بعد</b>أكمل الجزء ${missing.map(i => AR(i + 1)).join(' و')} ثم سلّم.`; parts[missing[0]].wrap.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    parts.forEach((p, i) => { p.wrap.classList.toggle('p-ok', rr[i].ok); p.wrap.classList.toggle('p-bad', !rr[i].ok); });
    const okN = rr.filter(r => r.ok).length;
    if (okN === parts.length) { state('correct'); fb.className = 'feedback ok show'; fb.innerHTML = `<b class="t">${cfg.win}</b>${cfg.why || ''}`; rs.hidden = sh.hidden = true; award(cfg.id); SFX.ok(); confetti(); Qabas.say('أنجزت التحدّي كاملًا!', 'cheer'); }
    else { state('wrong'); SFX.no(); fb.className = 'feedback bad show'; fb.innerHTML = `<b class="t">أنجزتَ ${AR(okN)} من ${AR(parts.length)} أجزاء</b>${parts.map((p, i) => rr[i].ok ? '' : `<span class="back">الجزء ${AR(i + 1)}: ${p.back || 'راجع إجابتك.'}</span>`).join('')}`; rs.hidden = sh.hidden = false; }
  };
  rs.onclick = () => { const rev = box.dataset.state === 'revealed'; parts.forEach(p => { rev ? p.reset() : p.clear(); p.wrap.classList.remove('p-ok', 'p-bad'); }); state('answering'); fb.className = 'feedback'; rs.hidden = sh.hidden = true; };
  sh.onclick = () => { parts.forEach(p => { p.clear(); p.show(); p.wrap.classList.add('p-ok'); p.wrap.classList.remove('p-bad'); }); state('revealed'); fb.className = 'feedback info show'; fb.innerHTML = `<b class="t">هذه هي الإجابات الصحيحة</b>${cfg.why || ''}<span class="back">اضغط <b>عدّل إجاباتي</b> لتحاول بنفسك.</span>`; sh.hidden = true; rs.hidden = false; };
  return box;
}
/* تقويم تكوينيّ متدرّج لكلّ هدف: ثلاثة أسئلة (سهل ← متوسط ← متقدّم).
   ينفتح كلّ سؤال بعد الإجابة الصحيحة عن الذي قبله، وتُمنح نجمة الهدف بعد الأسئلة الثلاثة. */
const LEVELS = ['سهل', 'متوسط', 'متقدّم • كتابيّ'];
function Graded(cfg) {
  Store.d.gl = Store.d.gl || {};
  const box = h(`<section class="graded" id="${cfg.id}">
    <div class="gr-head"><span class="chip">تقويم تكوينيّ متدرّج • الهدف ${AR(cfg.obj)}</span><span class="act-star" aria-hidden="true">${ic('star')}</span></div>
    ${cfg.title ? `<h3 class="gr-title">${cfg.title}</h3>` : ''}
    <ol class="gr-ladder">${LEVELS.map((l, i) => `<li data-i="${i}"><span class="n">${AR(i + 1)}</span><b>${l}</b></li>`).join('')}</ol>
    <div class="gr-levels"></div></section>`);
  const holder = $('.gr-levels', box), lis = $$('.gr-ladder li', box), done = () => !!Store.d.stars[cfg.id];
  const wraps = cfg.levels.map((L, i) => {
    const subId = L.id || `${cfg.id}_${i + 1}`;
    const a = L.t({ ...L, id: subId, kind: 'formative', obj: null, tag: null, noStar: true, onDone: () => { L.onDone && L.onDone(); pass(i, subId); } });
    $('.act-head .chip', a).textContent = `السؤال ${AR(i + 1)} من ٣ • ${LEVELS[i]}`;
    const w = h(`<div class="gr-lv" data-i="${i}"><div class="gr-wait"><span class="n">${AR(i + 1)}</span>أجب عن السؤال ${AR(i)} إجابةً صحيحة لينفتح هذا السؤال.</div></div>`);
    w.append(a); holder.append(w); return w;
  });
  const open = (i) => { wraps[i].classList.add('open'); lis[i].classList.add('open'); };
  const pass = (i, subId) => {
    Store.d.gl[subId] = 1; Store.save(); lis[i].classList.add('ok');
    if (i < wraps.length - 1) { open(i + 1); setTimeout(() => wraps[i + 1].scrollIntoView({ behavior: 'smooth', block: 'center' }), 900); }
    else { award(cfg.id); box.classList.add('was-done'); if (cfg.objKey) objDone(cfg.objKey); Qabas.say('أنجزتَ الأسئلة الثلاثة! تحقّق الهدف.', 'cheer'); cfg.onDone && cfg.onDone(); }
  };
  open(0);
  cfg.levels.forEach((L, i) => { const subId = L.id || `${cfg.id}_${i + 1}`; if (done() || Store.d.gl[subId]) { lis[i].classList.add('ok'); open(i); if (i < wraps.length - 1) open(i + 1); } });
  if (done()) box.classList.add('was-done');
  return box;
}

/* أجزاء التحدّي: نستخدم مكوّنات التقويم نفسها ثم نأخذ جسمها وواجهتها البرمجية فقط */
function part(builder) { return () => { const a = builder(); return { body: $('.act-body', a), ...a._api }; }; }

/* ===== الصفحات والتنقل وتقليب الصفحة ===== */
let PAGES = [], cur = 0, turning = false;
function pageIndex(id) { return PAGES.findIndex(p => p.id === id); }
function go(i, dir = 1) {
  if (typeof i === 'string') i = pageIndex(i);
  if (i < 0 || i >= PAGES.length || turning) return;
  if (['l1-group', 'l1-sum', 'l1-enrich'].includes(PAGES[i].id) && ![1, 2, 3].every(k => Store.d.stars['l1f' + k])) {
    toast('أكمل أنشطة الأبواب الثلاثة أولًا.');
    i = pageIndex('l1-gates');
    if (cur === i && $('#book .page')) { history.replaceState(null, '', '#l1-gates'); return; }
  }
  Audio2.stop(); $$('body > .modal').forEach(m => m.remove()); $('.pop-term') && $('.pop-term').classList.remove('show');
  const book = $('#book'), old = $('.page', book), first = !old;
  window.scrollTo(0, 0);
  cur = i; const P = PAGES[i];
  const page = h(`<article class="page ${P.cls || ''}" data-id="${P.id}"></article>`);
  const inner = P.full ? page : h('<div class="page-inner"></div>');
  if (!P.full) page.append(inner);
  if (old && !REDUCED) {
    turning = true;
    const r = old.getBoundingClientRect(), br = book.getBoundingClientRect();
    old.style.cssText += `;position:absolute;top:${r.top - br.top}px;left:${r.left - br.left}px;width:${r.width}px;height:${Math.min(r.height, innerHeight - 120)}px;margin:0`;
    /* الصفحة الجديدة جاهزة تحت القديمة دائمًا، والقديمة تنقلب: للأمام نحو اليمين، وللخلف نحو اليسار */
    old.classList.add('turn', dir > 0 ? 'turn-fwd' : 'turn-bwd');
    book.insertBefore(page, old);
    SFX.page();
    const done = () => { old.remove(); turning = false; };
    setTimeout(done, 820);
  } else { if (old) old.remove(); book.append(page); }
  page.classList.add('enter');
  P.render(inner, page);
  termify(page);
  Store.d.seen[P.id] = 1; Store.save();
  if (location.hash.slice(1) !== P.id) history.replaceState(null, '', '#' + P.id);
  $('#prevBtn').disabled = i === 0; $('#nextBtn').disabled = i === PAGES.length - 1;
  $('#pgTitle').textContent = `${P.section ? P.section + ' • ' : ''}${P.title}`;
  $('#pgNum').textContent = `${AR(i + 1)} / ${AR(PAGES.length)}`;
  $('#dots').innerHTML = PAGES.map((p, k) => `<span class="${p.les ? 'l' + p.les : ''} ${k === i ? 'on' : ''}"></span>`).join('');
  document.body.dataset.les = P.les || 0;
  if (P.tip) { Qabas.tip = P.tip; setTimeout(() => Qabas.say(P.tip, P.pose || 'talk'), first ? 1400 : 900); }
  Guide.after = Date.now() + (P.tip ? (first ? 1400 : 900) + 3800 : 0); /* تعليمات الأنشطة تأتي بعد تلميح الصفحة */
}
function next() { go(cur + 1, 1); } function prev() { go(cur - 1, -1); }

/* تموّج خفيف عند الضغط على الأزرار */
document.addEventListener('pointerdown', (e) => {
  const b = e.target.closest('.btn, .nav-btn, .tb-btn, .opt, .sit-card'); if (!b || REDUCED) return;
  const r = b.getBoundingClientRect(), s = h('<span class="ripple"></span>');
  const d = Math.max(r.width, r.height); s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  b.append(s); setTimeout(() => s.remove(), 600);
});

function boot() {
  PAGES = buildPages();
  document.body.insertAdjacentHTML('afterbegin', `
  <header class="topbar">
    <a class="brand" href="#cover" onclick="go('cover',-1);return false"><span class="brand-mark">${ic('book') || '<i></i>'}</span><span>التربية الإسلامية<small>الصف الثالث الابتدائي • الفصل الدراسي الأول</small></span></a>
    <span class="grow"></span>
    <button class="tb-btn" aria-label="فهرس الحقيبة" onclick="go('toc')">${ic('toc')}<span class="lbl">فهرس الحقيبة</span></button>
    <button class="tb-btn" aria-label="كشّاف المصطلحات" onclick="go('glossary')">${ic('glossary')}<span class="lbl">كشّاف المصطلحات</span></button>
    <button class="tb-btn" id="muteBtn" aria-label="كتم الصوت" aria-pressed="false">${ic('sound')}<span class="lbl">الصوت</span></button>
    <span class="tb-btn stars-pill" title="نجومي">${ic('star') || '<i class="star-css"></i>'}<b id="starCount">٠</b></span>
  </header>
  <main class="book" id="book"></main>
  <nav class="navbar" aria-label="التنقّل بين الصفحات">
    <button class="nav-btn prev" id="prevBtn"><span class="arr">→</span><span class="lbl">السابق</span></button>
    <div class="pager"><div class="pg-title"><span id="pgTitle"></span><span class="pg-num" id="pgNum"></span></div><div class="dots" id="dots"></div></div>
    <button class="nav-btn next" id="nextBtn"><span class="lbl">التالي</span><span class="arr">←</span></button>
  </nav><div class="pop-term" role="tooltip"></div>`);
  $('#prevBtn').onclick = prev; $('#nextBtn').onclick = next;
  $('#muteBtn').onclick = (e) => { Audio2.muted = !Audio2.muted; if (Audio2.muted) Audio2.stop(); const b = e.currentTarget; b.setAttribute('aria-pressed', Audio2.muted); b.classList.toggle('muted', Audio2.muted); $('.lbl', b).textContent = Audio2.muted ? 'الصوت مغلق' : 'الصوت'; };
  document.addEventListener('keydown', (e) => { if (e.target.matches('input,textarea,[contenteditable]')) return; if (e.key === 'ArrowLeft') next(); if (e.key === 'ArrowRight') prev(); });
  Qabas.init(); updateStars(); Guide.init();
  const start = pageIndex(location.hash.slice(1)); go(start >= 0 ? start : 0);
  window.addEventListener('hashchange', () => { const i = pageIndex(location.hash.slice(1)); if (i >= 0 && i !== cur) go(i, i > cur ? 1 : -1); });
}
window.addEventListener('DOMContentLoaded', boot);
