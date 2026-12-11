/* الدرس الرابع: تقدير الكبير — مسرح الدُّمى */
'use strict';
/* لكلّ شخصية دميتها الخاصة؛ لا تؤدّي دميةٌ دورين. الوضعيّات صور مستقلّة مشتقّة من الدمية الأصلية (Gemini).
   إن لم تتوفّر صورة الوضعيّة بعد، نستخدم صورة الدمية الأصلية مع حركة جسم مناسبة. */
const CAST = {
  narrator: { name: 'الراوي', base: 'img/puppet_narrator.webp', h: 54 },
  grandpa: { name: 'الجدّ', base: 'img/puppet_grandpa.webp', h: 66 },
  child: { name: 'حَمَد', base: 'img/puppet_child.webp', h: 52 },
  father: { name: 'الأب', base: 'img/puppet_father.webp', h: 68 },
};
const POSE = (who, pose) => pickImg(`img/pp/${who}_${pose}.webp`, CAST[who].base);
const posed = (who, pose) => has(`img/pp/${who}_${pose}.webp`);
/* نسبة ارتفاع صورة الوضعيّة إلى ارتفاع الدمية واقفةً (الجلوس أقصر) */
const POSE_K = { grandpa_sit_happy: .84, grandpa_sit_story: .82, grandpa_rise: .85, child_sit_tablet: .885, child_sit_dismiss: .9, child_sit_listen: .93, child_sorry: .93, father_chest: .95, father_beckon: .95, narrator_tell: .93 };
const poseK = (who, pose) => posed(who, pose) ? (POSE_K[`${who}_${pose}`] || 1) : 1;

/* الإخراج: موضع كلّ دمية (x = مركزها بالنسبة المئوية من يسار المسرح) ووضعيّتها في كلّ جملة */
const ACTS = [
  { title: 'الفصل الأول: في المجلس', lines: [
    { w: 'narrator', a: 'l4_n1', t: 'في بيتٍ هادئ، جلس حَمَدٌ في المجلس منشغلًا بجهازه اللوحي، فدخل جدُّه.', set: { child: [50, 'sit_tablet'] }, chair: null },
    { w: 'grandpa', a: 'l4_g1', t: 'السلامُ عليكم ورحمةُ الله.', set: { child: [50, 'sit_tablet'], grandpa: [20, 'greet'] } },
    { w: 'child', a: 'l4_c1', t: 'وعليكم السلام! ماذا تريد؟ أنا مشغول!', set: { child: [50, 'sit_dismiss'], grandpa: [20, 'stand'] } },
    { w: 'grandpa', a: 'l4_g2', t: 'أردتُ أن أجلس معك قليلًا يا بُنيّ، وأحكي لك حكاية.', set: { child: [50, 'sit_tablet'], grandpa: [22, 'stand'] } },
    { w: 'child', a: 'l4_c2', t: 'ليس الآن يا جدّي! اجلس هناك.', set: { child: [50, 'sit_dismiss'], grandpa: [20, 'tired'] } },
  ] },
  { title: 'الفصل الثاني: الأب يُعلّم', lines: [
    { w: 'father', a: 'l4_f1', t: 'تعالَ يا حَمَد. أتعرف يا بُنيّ أنّ المسلم يُقدّر الكبير بأمورٍ كثيرة؟', set: { child: [42, 'stand'], father: [68, 'teach'] } },
    { w: 'child', a: 'l4_c3', t: 'ما هي يا أبي؟', set: { child: [42, 'listen'], father: [68, 'teach'] } },
    { w: 'father', a: 'l4_f2', t: 'يُبادره بالسلام، ويدعوه بأحبّ الأسماء إليه، ولا يرفع صوته عليه، ويقوم من مكانه ليُجلسه، ويستمع إليه ويهتمّ بكلامه. وقد قال رسول الله ﷺ: ليس منّا مَن لم يرحمْ صغيرَنا، ويُوقّرْ كبيرَنا.', set: { child: [42, 'listen'], father: [68, 'chest'] } },
    { w: 'child', a: 'l4_c4', t: 'أخطأتُ يا أبي، سأعتذر إلى جدّي الآن.', set: { child: [42, 'sorry'], father: [68, 'chest'] } },
  ] },
  { title: 'الفصل الثالث: التصرّف الصحيح', lines: [
    { w: 'child', a: 'l4_c5', t: 'السلامُ عليكم يا جدّي الحبيب! تفضّل، اجلس مكاني.', set: { child: [52, 'offer'], grandpa: [18, 'stand'] }, chair: 66, drag: 'chair' },
    { w: 'grandpa', a: 'l4_g3', t: 'وعليكم السلام يا قُرّة عيني، بارك الله فيك.', set: { child: [56, 'stand'], grandpa: [32, 'sit_happy'] } },
    { w: 'child', a: 'l4_c6', t: 'أعتذر يا جدّي عمّا فعلت. أخبِرني بالحكاية، فأنا أستمع إليك.', set: { child: [56, 'sit_listen'], grandpa: [32, 'sit_happy'] } },
    { w: 'grandpa', a: 'l4_g4', t: 'أحسنتَ يا حَمَد! هكذا يكون المسلمُ الصغير: يُوقّر الكبير، ويرحمه الكبير.', set: { child: [56, 'sit_listen'], grandpa: [32, 'sit_story'], father: [76, 'chest'] } },
    { w: 'narrator', a: 'l4_n3', t: 'وهكذا تعلّم حَمَدٌ أنّ تقديرَ الكبير خُلُقٌ يحبّه اللهُ ورسولُه ﷺ.', set: { child: [48, 'help'], grandpa: [32, 'rise'], father: [72, 'chest'] } },
  ] },
];
/* وضعيّات بديلة بالحركة فقط (عند غياب صورة الوضعيّة) */
const POSE_FX = { sit_tablet: 'fx-sit', sit_dismiss: 'fx-sit fx-turn', sit_happy: 'fx-sit', sit_story: 'fx-sit fx-nod', sit_listen: 'fx-floor', tired: 'fx-tired', sorry: 'fx-bow', offer: 'fx-lean', greet: 'fx-wave', teach: 'fx-nod', chest: 'fx-bow', rise: 'fx-rise', help: 'fx-lean', listen: '', stand: '' };
const HADITH4 = ['ليسَ', 'منّا', 'مَن', 'لم', 'يرحمْ', 'صغيرَنا،', 'ويُوقّرْ', 'كبيرَنا'];

function stageHTML(extra = '') {
  const bg = pickImg('img/l4_stage2.webp');
  return `<div class="theatre ${bg ? 'has-bg' : ''}">${bg ? `<img class="bg" src="${bg}" alt="">` : `<div class="st-back"></div><div class="st-floor"></div><div class="st-valance"></div><div class="st-side l"></div><div class="st-side r"></div>`}
    <div class="spot"></div><div class="actors"></div>${extra}</div>`;
}
function puppetEl(who) { return h(`<div class="puppet" data-k="${who}" style="--ph:${CAST[who].h}%"><img alt="${CAST[who].name}" draggable="false"><span class="nm">${CAST[who].name}</span></div>`); }
function setPose(p, who, pose, flip) {
  const img = $('img', p), src = POSE(who, pose); if (img.getAttribute('src') !== src) { img.src = src; p.classList.remove('swap'); void p.offsetWidth; p.classList.add('swap'); }
  p.className = p.className.replace(/\bfx-\S+/g, '').trim(); if (!posed(who, pose) && POSE_FX[pose]) POSE_FX[pose].split(' ').forEach(c => p.classList.add(c));
  p.classList.toggle('flip', !!flip); p.dataset.pose = pose; p.style.setProperty('--k', poseK(who, pose));
}
function chairEl() { const c = pickImg('img/pp/chair.webp'); return h(`<div class="prop chair">${c ? `<img src="${c}" alt="كرسي">` : '<i class="css-chair"><b></b><s></s><u></u></i>'}</div>`); }

function L4(P) {
  P.push({ id: 'l4-open', les: 4, section: 'الدرس ٤', title: 'تقدير الكبير', tip: 'المسرح جاهز! اضغط «هيّا نبدأ».', pose: 'point', render: opener(4) });

  P.push({ id: 'l4-theatre', les: 4, section: 'الدرس ٤', title: 'مسرح الدُّمى', tip: 'اضغط «ابدأ العرض»، وشاهد المسرحية جيّدًا، فسأسألك عن تصرّفات حَمَد.', pose: 'point', render: (el) => {
    el.innerHTML = `${partTitle('theatre', 'مسرحُ الدُّمى: حَمَد والجدّ', 'شاهد، ولاحظ، وفكّر: كيف نُقدّر الكبير؟')}
      ${stageHTML(`<div class="speech" aria-live="polite"></div><span class="act-label"></span><div class="curtain l"></div><div class="curtain r"></div><div class="th-start"><button class="btn honey">ابدأ العرض</button></div>`)}
      <div class="th-ctrl"><button class="btn ghost small" id="rep">أعِد الفصل</button><button class="btn ghost small" id="skip">الجملة التالية</button><span class="acts-dots">${ACTS.map((a, i) => `<i data-i="${i}"></i>`).join('')}</span></div>
      <div id="after"></div>`;
    const th = $('.theatre', el), act = $('.actors', th), sp = $('.speech', el), after = $('#after', el), spot = $('.spot', th); let cur = 0, run = 0;
    const P_ = {}; Object.keys(CAST).forEach(k => { P_[k] = puppetEl(k); act.append(P_[k]); });
    const chair = chairEl(); act.prepend(chair);
    // الراوي دمية على جانب المسرح الأيمن، تظهر طوال العرض
    P_.narrator.classList.add('on', 'narrator'); P_.narrator.style.left = '90%'; setPose(P_.narrator, 'narrator', 'idle');
    const stage = (L) => {
      ['grandpa', 'child', 'father'].forEach(k => { const p = P_[k], s = L.set[k];
        if (!s) { p.classList.remove('on'); return; }
        p.classList.add('on'); p.style.left = s[0] + '%'; setPose(p, k, s[1], s[2]); });
      const ch = L.chair !== undefined ? L.chair : null; chair.classList.toggle('on', ch !== null); if (ch !== null) chair.style.left = ch + '%';
      setPose(P_.narrator, 'narrator', L.w === 'narrator' ? 'tell' : 'idle');
      Object.values(P_).forEach(p => p.classList.toggle('speaking', p.dataset.k === L.w));
      const x = L.w === 'narrator' ? 90 : L.set[L.w][0]; spot.style.left = x + '%';
    };
    const playLine = (L, token) => new Promise(done => {
      if (token !== run) return done();
      stage(L);
      const x = L.w === 'narrator' ? 90 : L.set[L.w][0];
      sp.innerHTML = `<span class="who">${CAST[L.w].name}</span>${L.t}`; sp.classList.remove('show', 'r', 'l'); void sp.offsetWidth;
      sp.style.left = Math.max(3, Math.min(55, x > 55 ? x - 44 : x + 4)) + '%'; sp.classList.add('show', x > 55 ? 'r' : 'l'); sp.style.setProperty('--tail', (x > 55 ? 92 : 8) + '%');
      setTimeout(() => { if (token !== run) return done(); P_[L.w].classList.add('talk'); Audio2.play(A(L.a), { onend: () => setTimeout(done, 450) }); }, 550);
    });
    const runAct = async (i) => {
      const token = ++run; cur = i; $('.act-label', el).textContent = ACTS[i].title; after.innerHTML = '';
      $$('.acts-dots i', el).forEach((d, k) => d.classList.toggle('on', k <= i));
      for (const L of ACTS[i].lines) { await playLine(L, token); if (token !== run) return; if (L.drag === 'chair') { await dragChair(token); if (token !== run) return; } }
      sp.classList.remove('show');
      /* تُعرض المسرحية كاملةً بفصولها الثلاثة دون توقّف، ثم يأتي التقويم */
      if (i < ACTS.length - 1) {
        th.classList.remove('open'); SFX.page();
        await new Promise(r => setTimeout(r, REDUCED ? 200 : 1600)); if (token !== run) return;
        th.classList.add('open'); await new Promise(r => setTimeout(r, REDUCED ? 0 : 1200)); if (token !== run) return;
        return runAct(i + 1);
      }
      endAct(i);
    };
    th._runAct = runAct; th._stage = stage; // للاختبار الآلي
    /* نشاط لمسي: حين يقول حَمَد «تفضّل، اجلس مكاني» يسحب الطالبُ الكرسيَّ بنفسه إلى الجدّ */
    const CHAIR_TO = 34;
    const dragChair = (token) => new Promise(resolve => {
      const mark = h(`<span class="chair-target" style="left:${CHAIR_TO}%"></span>`); act.append(mark);
      chair.classList.add('drag-me'); sp.innerHTML = `<span class="who">قَبَس</span>ساعِد حَمَد: اسحب الكرسيَّ إلى الجدّ ليجلس.`; sp.classList.add('show');
      Qabas.say('اسحب الكرسيّ إلى الجدّ، فالمسلم يُجلس الكبير مكانه.', 'point', 5000);
      let on = false, ended = false;
      const pct = (x) => { const r = act.getBoundingClientRect(); return Math.max(4, Math.min(96, (x - r.left) / r.width * 100)); };
      const finish = (ok) => { if (ended) return; ended = true; clearInterval(watch); chair.classList.remove('drag-me', 'dragging'); mark.remove(); chair.onpointerdown = null; th._chairDone = null;
        if (ok) { chair.style.left = CHAIR_TO + '%'; SFX.ok(); Qabas.say('أحسنت! هكذا نُكرم الكبير ونُجلسه مكاننا.', 'cheer', 3500); }
        setTimeout(resolve, ok ? 900 : 0); };
      const watch = setInterval(() => { if (token !== run) finish(false); }, 300);
      th._chairDone = () => finish(true); /* زرّ «الجملة التالية» يُكمل السحب تلقائيًّا */
      chair.onpointerdown = (e) => { e.preventDefault(); on = true; chair.classList.add('dragging'); try { chair.setPointerCapture(e.pointerId); } catch (_) { } };
      chair.onpointermove = (e) => { if (on) chair.style.left = pct(e.clientX) + '%'; };
      chair.onpointerup = chair.onpointercancel = (e) => { if (!on) return; on = false; chair.classList.remove('dragging');
        const x = parseFloat(chair.style.left); if (Math.abs(x - CHAIR_TO) < 11) finish(true); else Qabas.say('قرّبه أكثر من الجدّ.', 'point', 2500); };
    });
    const nextBtn = (txt, fn) => { const b = h(`<div class="center mt"><button class="btn primary">${txt} <span class="arr">←</span></button></div>`); b.firstChild.onclick = fn; after.append(b); };
    const endAct = () => {
      confetti(); Qabas.say('مسرحية رائعة! هيّا نقيّم ما تعلّمناه منها.', 'cheer');
      after.append(h(`<div class="narr mt pause-card"><div class="pause-ic">${ic('hint')}</div><p class="story-text"><b>انتهت المسرحية.</b> فكّر: ما التصرّف الصحيح مع الكبير؟ أجب عن الأسئلة المتدرّجة الآتية.</p></div>`));
    after.append(Graded({ id: 'l4f2', obj: 2, objKey: 'l4o2', title: 'أُميّز التصرّف الصحيح مع الكبير', onDone: () => nextBtn('إلى أنشطة الدرس', next), levels: [
          { t: MCQ, noShuffle: true, cols: true, q: 'حين دخل الجدّ، بقي حَمَد منشغلًا بجهازه ولم يقم له. ما رأيك في تصرّفه؟', options: ['تصرّفٌ صحيح', 'تصرّفٌ خاطئ'], answer: 1,
            wrongHints: { 0: 'تخيّل شعور الجدّ وهو واقف وحَمَد ينظر إلى جهازه. هل انتبه حَمَد لجدّه حين دخل؟' },
            why: 'تصرّف خاطئ؛ فالانشغال عن الكبير ليس من تقديره.', back: 'تذكّر ماذا فعل حَمَد في الفصل الأول.' },
          { t: Situation, q: 'دخل الجدّ إلى المجلس. اختر الصورة التي يظهر فيها التصرّف الصحيح.',
            cards: [
              { html: mini([['child', 'sit_tablet', 58], ['grandpa', 'tired', 24]]), cap: 'يبقى جالسًا منشغلًا بجهازه، والجدّ واقف.', wrongHint: 'انظر إلى الجدّ في الصورة: ما الذي يحتاجه حين يبقى واقفًا؟' },
              { html: mini([['child', 'offer', 60], ['grandpa', 'stand', 24]], true), cap: 'يقوم ويُسلّم ويُجلس جدّه مكانه.', ok: true },
              { html: mini([['child', 'sit_dismiss', 58], ['grandpa', 'stand', 24]]), cap: 'يقول لجدّه: أنا مشغول، اجلس هناك.', wrongHint: 'فكّر في كلام حَمَد. أيّ صورة تُظهر كلامًا لطيفًا ومساعدةً للجدّ معًا؟' }],
            why: 'التصرّف الصحيح أن يُبادر حَمَد جدَّه بالسلام، ويقوم من مكانه ليُجلسه، ويستمع إليه. أمّا الانشغال بالجهاز وقول <b>أنا مشغول</b> فليس من تقدير الكبير.', back: 'تذكّر ماذا فعل حَمَد في الفصل الأول.' },
          { t: SelfAssess, q: 'في بداية المسرحية لم يقم حَمَد لجدّه. اكتب ماذا كان عليه أن يفعل ويقول عندما دخل الجدّ.', sub: 'اكتب إجابتك، ثم قارنها بنموذج الإجابة، وضع علامة على المعايير التي تحقّقت. يراجع المعلّم إجابتك.', model: 'كان على حَمَد أن يترك الجهاز، ويقوم لجدّه ويُسلّم عليه، ويقول: تفضّل يا جدّي، اجلس مكاني، ثم يستمع إليه باهتمام.', criteria: ['ذكرتُ أن يترك حَمَد الجهاز ويقوم لجدّه.', 'كتبتُ كلامًا مهذّبًا يقوله حَمَد لجدّه.', 'ذكرتُ أن يستمع إلى جدّه باهتمام.'] },
        ] }));
      after.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    $('.th-start button', el).onclick = () => { $('.th-start', el).remove(); th.classList.add('open'); SFX.page(); setTimeout(() => runAct(0), REDUCED ? 0 : 1500); };
    $('#rep', el).onclick = () => { if (!th.classList.contains('open')) return; Audio2.stop(); runAct(cur); };
    $('#skip', el).onclick = () => { if (th._chairDone) { th._chairDone(); return; } Audio2.el.pause(); Audio2._end(); };
  } });
  function mini(list, chair) {
    return `<div class="mini-stage">${chair ? (has('img/pp/chair.webp') ? '<img class="mini-chair img" src="img/pp/chair.webp" alt="">' : '<span class="mini-chair"></span>') : ''}${list.map(([w, p, x]) => `<img class="mp ${posed(w, p) ? '' : (POSE_FX[p] || '')}" src="${POSE(w, p)}" style="left:${x}%;--ph:${CAST[w].h * poseK(w, p)}%" alt="${CAST[w].name}">`).join('')}</div>`;
  }

  P.push({ id: 'l4-practice', les: 4, section: 'الدرس ٤', title: 'أتدرّب', tip: 'تذكّر ما قاله الأب لحَمَد.', pose: 'point', render: (el) => {
    const M = [['salam', 'يُبادره بالسلام'], ['heart', 'يدعوه بأحبّ الأسماء إليه'], ['quiet', 'لا يرفع صوته عليه'], ['chair', 'يقوم من مكانه ليُجلسه'], ['listen', 'يستمع إليه، ويهتمّ بكلامه']];
    el.innerHTML = `${partTitle('theatre', 'أتدرّبُ على مظاهر تقدير الكبير', 'تقويم تكوينيّ لكلّ هدف')}
      <div class="iread"><div class="lbl">أقرأ وأفهم: المسلمُ يُقدّر الكبيرَ بأمورٍ كثيرة، منها:</div>
      <div class="manners">${M.map(([i, t], k) => `<div class="manner">${ic(i, 'mn-ic') || `<span class="mn-no">${AR(k + 1)}</span>`}<b>${t}</b></div>`).join('')}</div></div>`;
    el.append(Graded({ id: 'l4f1', obj: 1, objKey: 'l4o1', title: 'مظاهر تقدير الكبير', levels: [
      { t: MCQ, q: 'من مظاهر تقدير الكبير:', options: ['أن أُبادره بالسلام', 'أن أُقاطعه وهو يتكلّم', 'أن أرفع صوتي عليه'], answer: 0,
        wrongHints: { 1: 'حين يتكلّم الكبير، كيف تُشعره بأنك تهتمّ بكلامه؟', 2: 'تذكّر نبرة الصوت المناسبة عندما نتحدّث إلى الكبير.' },
        why: 'المبادرة بالسلام من مظاهر تقدير الكبير.', back: 'اقرأ بطاقات <b>أقرأ وأفهم</b>.' },
      { t: Sort, q: 'صنّف التصرّفات: اسحب كلّ بطاقة إلى الصندوق المناسب.', bins: ['من تقدير الكبير', 'ليس من تقدير الكبير'],
        items: [{ t: 'أُبادره بالسلام', b: '0' }, { t: 'أقوم من مكاني ليجلس', b: '0' }, { t: 'أستمع إليه باهتمام', b: '0' }, { t: 'أقاطعه وهو يتكلّم', b: '1' }, { t: 'أنشغل بالهاتف عنه', b: '1' }],
        why: 'من تقدير الكبير: المبادرة بالسلام، والقيام ليجلس، والاستماع إليه. أمّا المقاطعة والانشغال عنه فليسا من التقدير.', back: 'اقرأ بطاقات <b>أقرأ وأفهم</b> مرّة أخرى.' },
      { t: SelfAssess, q: 'اكتب ثلاثة مظاهر لتقدير الكبير.', sub: 'اكتب إجابتك، ثم قارنها بنموذج الإجابة، وضع علامة على المعايير التي تحقّقت. يراجع المعلّم إجابتك.', model: 'أُبادره بالسلام، وأقوم من مكاني ليجلس، وأستمع إليه باهتمام ولا أرفع صوتي عليه.', criteria: ['كتبتُ مظهرًا أوّل.', 'كتبتُ مظهرًا ثانيًا.', 'كتبتُ مظهرًا ثالثًا.'] },
    ] }));
    const er = h(`<section class="activity practice"><div class="act-head"><span class="chip slate">نشاط تدريبي • الحفظ بالمحو التدريجي</span></div>
      <div class="act-q">اقرأ الحديث، ثم اضغط <b>امحُ كلمة</b> واقرأه من حفظك، حتى تختفي كلّ الكلمات.</div>
      <div class="erase">${HADITH4.map((w, i) => `<span class="w" data-i="${i}">${w}</span>`).join(' ')}</div>
      <div class="act-foot" style="justify-content:center"><button class="btn honey" id="er1">امحُ كلمة</button><button class="btn ghost small" id="er0">أظهر الحديث</button>${sayBtn('l4_hadith')}</div><div class="feedback"></div></section>`);
    el.append(er);
    const ws = $$('.erase .w', er); let order = shuffle(ws.map((w, i) => i)), k = 0;
    $('#er1', er).onclick = () => { if (k < order.length) ws[order[k++]].classList.add('h'); if (k === order.length) { const fb = $('.feedback', er); fb.className = 'feedback info show'; fb.innerHTML = '<b class="t">اختفى الحديث كلّه</b>هل تستطيع قراءته الآن من حفظك؟ اضغط على أيّ كلمة لتظهر إن احتجت.'; } };
    $('#er0', er).onclick = () => { ws.forEach(w => w.classList.remove('h')); order = shuffle(ws.map((w, i) => i)); k = 0; $('.feedback', er).className = 'feedback'; };
    ws.forEach(w => w.onclick = () => w.classList.toggle('h'));
    el.append(Graded({ id: 'l4f3', obj: 3, objKey: 'l4o3', title: 'أحفظ حديث توقير الكبير', levels: [
      { t: MCQ, q: 'أكمل الحديث: ليسَ منّا مَن لم يرحمْ صغيرَنا و…', options: ['يُوقّرْ كبيرَنا', 'يُحبَّ أصدقاءَنا', 'يزُرْ جيرانَنا'], answer: 0,
        why: 'قال رسول الله ﷺ: ليسَ منّا مَن لم يرحمْ صغيرَنا ويُوقّرْ كبيرَنا.', back: 'استمع إلى الحديث مرّة أخرى.' },
      { t: Order, q: 'رتّب أجزاء الحديث الشريف من حفظك.', items: ['ليسَ منّا', 'مَن لم يرحمْ', 'صغيرَنا', 'ويُوقّرْ كبيرَنا'],
        why: 'قال رسول الله ﷺ: ليسَ منّا مَن لم يرحمْ صغيرَنا ويُوقّرْ كبيرَنا. رواه الترمذي.', back: 'استخدم نشاط المحو التدريجي لتحفظ الحديث.' },
      { t: SelfAssess, q: 'أخفِ الحديث في نشاط المحو، ثم اكتب حديث توقير الكبير كاملًا من حفظك.', sub: 'قارن إجابتك بالنموذج، ثم راجعها مع المعلّم.', model: 'قال رسول الله ﷺ: ليسَ منّا مَن لم يرحمْ صغيرَنا ويُوقّرْ كبيرَنا.', criteria: ['كتبتُ الحديث كاملًا من حفظي.', 'كتبتُ كلمات الحديث بالترتيب الصحيح.'] },
    ] }));
    el.append(SelfAssess({ id: 'l4-apply-hadith', obj: 4, objKey: 'l4o4', noStar: true,
      q: 'رأيتَ رجلًا كبيرًا في السنّ واقفًا في الحافلة. ماذا ستفعل؟ وكيف يوافق تصرّفك حديث توقير الكبير؟',
      model: 'أعرض عليه مقعدي بأدب. فهذا تقديرٌ للكبير كما علّمنا النبيّ ﷺ في قوله: ويُوقّرْ كبيرَنا.',
      criteria: ['اقترحتُ تصرّفًا مناسبًا للموقف.', 'شرحتُ كيف يدلّ تصرّفي على توقير الكبير الوارد في الحديث.'] }));
  } });

  P.push({ id: 'l4-sum', les: 4, section: 'الدرس ٤', title: 'التقويم الختامي', tip: 'سؤال واحد يلخّص الدرس.', pose: 'think', render: (el) => {
    el.innerHTML = partTitle('medal', 'التقويم الختامي', 'سؤال واحد يلخّص الدرس');
    el.append(Fill({ id: 'l4s', kind: 'summative', tag: 'سؤال واحد يلخّص الدرس',
      q: 'أكمل الفقرة التي تلخّص درس تقدير الكبير بسحب الكلمة المناسبة إلى كلّ فراغ.', sub: 'في الكلمات كلمةٌ زائدة لا مكان لها.',
      bank: ['بالسلام', 'ليجلس', 'صوتي', 'كبيرَنا', 'الهاتف'],
      blankHints: ['تذكّر كيف نحيّي الكبير عندما نلتقيه.', 'لماذا قام حَمَد من مكانه حين رأى جدّه واقفًا؟', 'فكّر في نبرة كلامك عندما تتحدّث مع الكبير.', 'استمع إلى آخر الحديث وركّز على مَن نوقّره.'],
      lines: ['أُقدّر الكبير؛ إذ أُبادره [بالسلام]، وأقوم من مكاني [ليجلس].', 'وأستمع إليه باهتمام، ولا أرفع [صوتي] عليه.', 'قال رسول الله ﷺ: ليسَ منّا مَن لم يرحمْ صغيرَنا ويُوقّرْ [كبيرَنا].'],
      why: 'من مظاهر تقدير الكبير: المبادرة بالسلام، والقيام ليجلس، والاستماع إليه وعدم رفع الصوت عليه • والدليل: ليس منّا من لم يرحم صغيرنا ويوقّر كبيرنا.',
      back: 'راجع المسرحية وأنشطة أتدرّب، ثم حاول مرّة أخرى.' }));
  } });

  /* ---------- النشاط الإثرائي: مسرحي الصغير ---------- */
  P.push({ id: 'l4-enrich', les: 4, section: 'الدرس ٤', title: 'مسرحي الصغير', tip: 'أنت المخرج الآن: اصنع مشهدك.', pose: 'cheer', render: (el) => {
    const SIT = [{ t: 'الجدّ يحمل أكياسًا ثقيلة عند الباب', g: 'stand' }, { t: 'الجدّ يريد الجلوس ولا يوجد كرسيّ فارغ', g: 'tired' }, { t: 'الجدّ يتكلّم وحَمَد يلعب بالكرة', g: 'sit_story' }];
    const CP = [['offer', 'يُقدّم الكرسيّ'], ['help', 'يمدّ يده للمساعدة'], ['sit_listen', 'يجلس ويستمع']];
    el.innerHTML = `${partTitle('theatre', 'نشاطٌ إثرائيّ: مسرحي الصغير', 'أُخرج مشهدًا جديدًا يُظهر تقدير الكبير')}
      <div class="director"><div class="dir-form">
        <label class="lbl">١. اختر الموقف</label><div class="seg wrap" id="dSit">${SIT.map((s, i) => `<button data-i="${i}" class="${i ? '' : 'on'}">${s.t}</button>`).join('')}</div>
        <label class="lbl">٢. اختر وضعيّة حَمَد</label><div class="seg wrap" id="dPose">${CP.map(([p, t], i) => `<button data-p="${p}" class="${i ? '' : 'on'}">${t}</button>`).join('')}</div>
        <label class="lbl">٣. ماذا يقول حَمَد؟</label><input class="inp" id="dC" placeholder="مثال: تفضّل يا جدّي، دعني أحملها عنك.">
        <label class="lbl">٤. بماذا يردّ الجدّ؟</label><input class="inp" id="dG" placeholder="مثال: بارك الله فيك يا بُنيّ.">
        <div class="row mt"><button class="btn honey" id="dPlay">اعرض مشهدي</button></div></div>
        <div class="dir-stage">${stageHTML('<div class="speech"></div><div class="curtain l"></div><div class="curtain r"></div>')}<p class="dir-cap" id="dCap"></p></div></div>`;
    const th = $('.theatre', el), act = $('.actors', th), sp = $('.speech', el);
    const G = puppetEl('grandpa'), C = puppetEl('child'); act.append(G, C); G.classList.add('on'); C.classList.add('on'); G.style.left = '28%'; C.style.left = '62%';
    let si = 0, cp = 'offer';
    const draw = () => { setPose(G, 'grandpa', SIT[si].g); setPose(C, 'child', cp); $('#dCap', el).textContent = 'الموقف: ' + SIT[si].t; };
    $$('#dSit button', el).forEach(b => b.onclick = () => { $$('#dSit button', el).forEach(x => x.classList.remove('on')); b.classList.add('on'); si = +b.dataset.i; draw(); });
    $$('#dPose button', el).forEach(b => b.onclick = () => { $$('#dPose button', el).forEach(x => x.classList.remove('on')); b.classList.add('on'); cp = b.dataset.p; draw(); });
    draw();
    const bubble = (who, txt, x) => new Promise(r => { sp.innerHTML = `<span class="who">${CAST[who].name}</span>${txt}`; sp.classList.remove('show'); void sp.offsetWidth; sp.style.left = (x > 50 ? x - 44 : x + 4) + '%'; sp.classList.add('show', x > 50 ? 'r' : 'l'); (who === 'child' ? C : G).classList.add('talk'); setTimeout(() => { $$('.puppet', th).forEach(p => p.classList.remove('talk')); r(); }, 2600); });
    $('#dPlay', el).onclick = async () => {
      const c = $('#dC', el).value.trim(), g = $('#dG', el).value.trim();
      if (c.split(/\s+/).length < 2 || g.split(/\s+/).length < 2) { Qabas.say('اكتب جملة لحَمَد وجملة للجدّ أولًا.', 'point'); return; }
      th.classList.remove('open'); void th.offsetWidth; setTimeout(() => th.classList.add('open'), 50); SFX.page();
      await new Promise(r => setTimeout(r, 1300)); await bubble('child', c, 62); await bubble('grandpa', g, 28); sp.classList.remove('show');
      if (!$('#l4e', el)) { el.append(SelfAssess({ id: 'l4e', kind: 'enrich', q: 'قيّم مشهدك بنفسك:', sub: 'انسخ جملتي المشهد في المربّع، ثم قارنها بالنموذج وضع علامة على المعايير المتحقّقة.', rows: 3, minWords: 4,
        model: 'حَمَد: تفضّل يا جدّي، دعني أحمل عنك الأكياس. — الجدّ: بارك الله فيك يا بُنيّ، أنت ولدٌ بارّ.',
        criteria: ['اختار حَمَد تصرّفًا يدلّ على تقدير الكبير.', 'كان كلام حَمَد مهذّبًا وفيه نداءٌ لطيف (يا جدّي).', 'ناسب ردّ الجدّ تصرّفَ حَمَد.'] })); $('#l4e textarea', el).value = `حَمَد: ${c}\nالجدّ: ${g}`; }
    };
  } });
}
