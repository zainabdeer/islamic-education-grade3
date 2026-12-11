/* الدرس الأول: أُحِبُّ الرسولَ ﷺ — أبواب المحبة */
'use strict';
const GATES = [
  { k: 1, name: 'باب السلام', sub: 'لماذا نحبّ رسولَ الله ﷺ؟', tone: 'g1', scene: 'img/l1_scene1.webp', door: 'img/l1_gate1.png', r: [1012, 386, 128, 259] },
  { k: 2, name: 'باب أبي بكر الصدّيق', sub: 'كيف أحبّ الصحابةُ رسولَ الله ﷺ؟', tone: 'g2', scene: 'img/l1_scene2.webp', door: 'img/l1_gate2.png', r: [624, 386, 131, 259] },
  { k: 3, name: 'باب الرحمة', sub: 'كيف أُعبّر عن حبّي لرسولي ﷺ؟', tone: 'g3', scene: 'img/l1_my.webp', door: 'img/l1_gate3.png', r: [241, 386, 126, 259] },
];
const MOSQUE = 'img/l1_mosque.webp', MW = 1376, MH = 768;
/* مظاهر حبّ الصحابة: كلّ مظهر له مشهد مرسوم مستقلّ (دون تجسيد النبيّ ﷺ) */
const SAHABA = [
  { t: 'يُطيعون أوامره', d: 'إذا أمرهم بأمرٍ أسرعوا إلى تنفيذه.', img: 'img/l1_love1.webp' },
  { t: 'يتحدّثون معه بصوتٍ منخفض', d: 'يخفضون أصواتهم أدبًا واحترامًا له.', img: 'img/l1_love2.webp' },
  { t: 'يحرصون على الصلاة معه في المسجد', d: 'يتسابقون إلى الصفّ الأول في مسجده.', img: 'img/l1_love3.webp' },
  { t: 'يجلسون معه ويتعلّمون منه أمور الدين', d: 'يجلسون في حِلَق العلم وينصتون.', img: 'img/l1_love4.webp' },
  { t: 'يَفْدونه بأرواحهم', d: 'يحمونه من كلّ أذى ولو بأنفسهم.', img: 'img/l1_love5.webp' },
];
function L1(P) {
  P.push({ id: 'l1-open', les: 1, section: 'الدرس ١', title: 'أُحِبُّ الرسولَ ﷺ', tip: 'سنزور المسجد النبويّ ونفتح أبوابه معًا. اضغط «هيّا نبدأ».', pose: 'point', render: opener(1) });

  /* ---------- الأبواب الثلاثة ---------- */
  P.push({ id: 'l1-gates', les: 1, section: 'الدرس ١', title: 'أبواب المحبّة', tip: 'اضغط الباب الذي يلمع لتدخل منه.', pose: 'point', render: (el) => {
    el.innerHTML = `${partTitle('mosque', 'أبوابُ المحبّة', 'خلف كلّ بابٍ من أبواب المسجد النبويّ كنزٌ من محبّة رسول الله ﷺ')}
      ${narr('l1_intro', 'مرحبًا بكم عند المسجد النبويّ الشريف في المدينة المنوّرة. أمامنا ثلاثةُ أبواب، وخلف كلّ بابٍ كنزٌ من محبّة رسول الله ﷺ. اضغط على الباب الأول لنبدأ.')}
      <div class="gates-view mt ${has(MOSQUE) ? 'has-mosque' : ''}">${has(MOSQUE) ? mosqueHTML() : `<div class="gate-wall">${GATES.map(g => gateHTML(g)).join('')}</div>`}</div>
      <div class="room-view" hidden></div>`;
    const view = $('.gates-view', el), roomV = $('.room-view', el);
    const done = (k) => !!Store.d.stars['l1f' + k];
    const refresh = () => $$('.gate', el).forEach(g => { const k = +g.dataset.k; const un = k === 1 || done(k - 1); g.classList.toggle('locked', !un); g.classList.toggle('next', un && !done(k)); g.classList.toggle('done', done(k)); g.setAttribute('aria-label', `${GATES[k - 1].name}${un ? '' : ' (مغلق)'}`); });
    refresh();
    const ROOMS = { 1: room1, 2: room2, 3: room3 };
    const enter = (g) => {
      const k = +g.dataset.k;
      if (g.classList.contains('locked')) { g.classList.remove('shake'); void g.offsetWidth; g.classList.add('shake'); Qabas.say('أنهِ تقويم الباب السابق أولًا ليُفتح هذا الباب.', 'think'); return; }
      g.classList.add('open'); SFX.page();
      const r = g.getBoundingClientRect(), vr = view.getBoundingClientRect();
      view.style.setProperty('--ox', ((r.left + r.width / 2 - vr.left) / vr.width * 100) + '%');
      view.style.setProperty('--oy', ((r.top + r.height * .6 - vr.top) / vr.height * 100) + '%');
      setTimeout(() => view.classList.add('walk'), REDUCED ? 0 : 750);
      setTimeout(() => {
        view.hidden = true; view.classList.remove('walk'); $$('.gate', el).forEach(x => x.classList.remove('open'));
        const G = GATES[k - 1], sc = has(G.scene) ? G.scene : '';
        roomV.innerHTML = `<div class="room ${G.tone}"><div class="room-hero">${sc ? `<img src="${sc}" alt="">` : ''}<div class="room-title"><span>الهدف ${AR(k)}</span><h2>${G.name}</h2><p>${G.sub}</p></div>
          <button class="btn ghost small back-gates">العودة إلى الأبواب</button></div><div class="room-body"></div></div>`;
        roomV.hidden = false; roomV.classList.remove('arrive'); void roomV.offsetWidth; roomV.classList.add('arrive');
        $('.back-gates', roomV).onclick = leave;
        ROOMS[k]($('.room-body', roomV), () => { refresh(); const nb = h(`<div class="center mt"><button class="btn primary">${k < 3 ? 'إلى الباب التالي' : 'إلى النشاط الجماعي'} <span class="arr">←</span></button></div>`); nb.firstChild.onclick = () => k < 3 ? leave() : go('l1-group'); $('.room-body', roomV).append(nb); });
        termify(roomV); window.scrollTo({ top: roomV.getBoundingClientRect().top + scrollY - 80, behavior: 'smooth' });
      }, REDUCED ? 50 : 1450);
    };
    const leave = () => { Audio2.stop(); roomV.hidden = true; roomV.innerHTML = ''; view.hidden = false; view.classList.remove('back'); void view.offsetWidth; view.classList.add('back'); refresh(); window.scrollTo({ top: view.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' }); };
    $$('.gate', el).forEach(g => g.onclick = () => enter(g));
  } });

  /* مشهد المسجد النبويّ (رسم Gemini) مع أبوابه الثلاثة القابلة للنقر؛ مصراعا كلّ باب مقتطعان من الرسم نفسه */
  function mosqueHTML() {
    return `<img class="mosque-bg" src="${MOSQUE}" alt="المسجد النبويّ الشريف وأبوابه">${GATES.map(g => { const [x, y, w, hh] = g.r; const half = w / 2;
      const slice = (dx) => `<img src="${MOSQUE}" alt="" style="width:${100 * MW / half}%;height:${100 * MH / hh}%;left:${-100 * (x + dx) / half}%;top:${-100 * y / hh}%">`;
      return `<button class="gate door-hot ${g.tone}" data-k="${g.k}" style="left:${100 * x / MW}%;top:${100 * y / MH}%;width:${100 * w / MW}%;height:${100 * hh / MH}%">
        <span class="g-light">${has(g.scene) ? `<img src="${g.scene}" alt="">` : ''}</span>
        <span class="leaf l">${slice(0)}</span><span class="leaf r">${slice(half)}</span>
        <span class="g-plaque">${g.name}</span><span class="g-state"></span></button>`; }).join('')}`;
  }
  function gateHTML(g) {
    const door = has(g.door);
    return `<button class="gate ${g.tone} ${door ? 'has-art' : ''}" data-k="${g.k}">
      <span class="g-plaque">${g.name}</span>
      <span class="g-arch">
        <span class="g-light">${has(g.scene) ? `<img src="${g.scene}" alt="">` : ''}</span>
        <span class="leaf l">${door ? `<img src="${g.door}" alt="">` : ''}</span><span class="leaf r">${door ? `<img src="${g.door}" alt="">` : ''}</span>
      </span>
      <span class="g-step"></span><span class="g-state"></span></button>`;
  }

  function room1(r, after) {
    r.innerHTML = `<div class="grid2"><div>
        <div class="hadith"><span class="lbl">قال رسول الله ${SAW}</span>لا يُؤمنُ أحدُكم حتى أكونَ أحبَّ إليه من والدِه وولدِه والنّاسِ أجمعين<span class="src">رواه البخاري</span></div>
        <div class="row mt">${sayBtn('l1_d1', 'big')}<b>استمع إلى الحديث وشرحه</b></div></div>
        <div class="iread"><div class="lbl">أقرأ وأفهم</div><ul>
          <li>الرسولُ ${SAW} أحبَّ أمّته، وأحبَّ الخيرَ لجميع الناس.</li>
          <li>المسلمون يحبّون الرسولَ ${SAW} أكثرَ من أنفسهم.</li>
          <li>حبُّ الرسول ${SAW} واجبٌ، ومن ${T('كمال الإيمان')}.</li></ul></div></div>`;
    r.append(Graded({ id: 'l1f1', obj: 1, objKey: 'l1o1', title: 'لماذا نحبّ رسولَ الله ﷺ؟', onDone: after, levels: [
      { t: MCQ, q: 'حبُّ رسولِ الله ﷺ:', options: ['واجبٌ على كلّ مسلم، ومن كمال الإيمان', 'ليس واجبًا على المسلم', 'خاصٌّ بالكبار فقط'], answer: 0,
        wrongHints: { 1: 'في الحديث شرطٌ يأتي بعد كلمة «حتى». استمع إليه وفكّر: بمَ يرتبط حبّ الرسول ﷺ؟', 2: 'استمع إلى بداية الحديث. من يشمله قول النبيّ ﷺ «أحدكم»؟ هل ذكر عمرًا محدّدًا؟' },
        why: 'حبّ الرسول ﷺ واجب على كلّ مسلم، وهو من كمال الإيمان.', back: 'ارجع إلى <b>أقرأ وأفهم</b>.' },
      { t: Fill, q: 'أكمل العبارتين بسحب الكلمة المناسبة إلى الفراغ.', sub: 'يمكنك أيضًا الضغط على الكلمة ثم على الفراغ.',
        bank: ['أمّتَه', 'الناس', 'أحبَّ', 'المال'],
        blankHints: ['فكّر: مَن أحبَّهم الرسول ﷺ وحرص على هدايتهم؟', 'مَن أراد الرسول ﷺ لهم الخير؟ ابحث عن كلمة تشمل الجميع.', 'استمع إلى الحديث وركّز على الكلمة التي تأتي بعد «أكون».'],
        lines: ['نحبّ رسولَ الله ﷺ لأنّه أحبَّ [أمّتَه]، وأحبَّ الخيرَ لجميع [الناس].', 'والدليل قوله ﷺ: لا يؤمن أحدُكم حتى أكونَ [أحبَّ] إليه من والده وولده والناس أجمعين.'],
        why: 'نحبّ الرسول ﷺ لأنّه أحبّ أمّته وأحبّ الخير للناس جميعًا، وحبّه من كمال الإيمان.', back: 'استمع إلى الحديث وشرحه مرّة أخرى.' },
      { t: SelfAssess, q: 'اكتب سببين لحبّنا رسولَ الله ﷺ، ثم اكتب الحديث الذي يدلّ على وجوب حبّه.', sub: 'اكتب إجابتك، ثم قارنها بنموذج الإجابة، وضع علامة على المعايير التي تحقّقت. يراجع المعلّم إجابتك.', model: 'نحبّ رسول الله ﷺ لأنّه أحبّ أمّته، وأحبّ الخير للناس جميعًا. والدليل قوله ﷺ: لا يؤمن أحدُكم حتى أكونَ أحبَّ إليه من والده وولده والناس أجمعين.', criteria: ['ذكرتُ سببًا أوّل لحبّ الرسول ﷺ.', 'ذكرتُ سببًا ثانيًا.', 'كتبتُ الحديث الشريف أو معناه.'] },
    ] }));
  }
  function room2(r, after) {
    r.innerHTML = `${narr('l1_d2', `كان ${T('الصحابة')} رضي الله عنهم يحبّون رسولَ الله ${SAW} حبًّا عظيمًا. اضغط على كلّ بطاقة لتكتشف مظهرًا من مظاهر حبّهم.`)}
      <div class="love-cards mt" data-guide="اضغط كلّ بطاقة لتكتشف كيف أحبّ الصحابةُ رسولَ الله ﷺ.">${SAHABA.map((s, i) => `<button class="love-card" data-i="${i}"><span class="lc-art">${has(s.img) ? `<img src="${s.img}" alt="">` : ''}<span class="lc-no">${AR(i + 1)}</span></span><span class="lc-tx"><b>${s.t.replace('يَفْدونه بأرواحهم', T('يَفْدونه بأرواحهم'))}</b><small>${s.d}</small></span></button>`).join('')}</div>
      <p class="center mt lit-count"><b>اكتشفتَ <span>٠</span> من ٥</b></p><div class="hold"></div>`;
    termify(r);
    let n = 0; const holder = $('.hold', r);
    $$('.love-card', r).forEach(c => c.onclick = (e) => { if (e.target.closest('[data-term]') || c.classList.contains('lit')) return; c.classList.add('lit'); n++; $('.lit-count span', r).textContent = AR(n);
      if (c.dataset.i === '1') hushVoice(c);
      if (n === 5) { Qabas.say('اكتشفتَ مظاهر المحبّة الخمسة. هيّا نصنّفها.', 'cheer'); holder.append(Graded({ id: 'l1f2', obj: 2, objKey: 'l1o2', title: 'كيف أحبّ الصحابةُ رسولَ الله ﷺ؟', onDone: after, levels: [
        { t: MCQ, noShuffle: true, cols: true, q: 'صح أم خطأ؟ كان الصحابة يرفعون أصواتهم عند رسول الله ﷺ.', options: ['صح', 'خطأ'], answer: 1,
          wrongHints: { 0: 'ارجع إلى البطاقة الثانية وجرّب خفض مؤشّر الصوت. أيُّ صوت يدلّ على الأدب عند الحديث؟' },
          why: 'خطأ؛ كان الصحابة يتحدّثون مع رسول الله ﷺ بصوتٍ منخفض أدبًا وحبًّا.', back: 'اقرأ البطاقة الثانية مرّة أخرى.' },
        { t: Sort, q: 'صنّف البطاقات: اسحب كلّ بطاقة إلى الصندوق المناسب.', bins: ['كان الصحابة يفعلونه حبًّا للرسول ﷺ', 'لم يكن الصحابة يفعلونه'],
          items: [{ t: 'يُطيعون أوامره', b: '0' }, { t: 'يتحدّثون معه بصوتٍ منخفض', b: '0' }, { t: 'يرفعون أصواتهم عنده', b: '1' }, { t: 'يَفْدونه بأرواحهم', b: '0' }, { t: 'يتركونه وحده عند الخطر', b: '1' }],
          why: 'كان الصحابة يُطيعونه، ويتحدّثون معه بصوتٍ منخفض، ويفدونه بأرواحهم؛ ولم يكونوا يرفعون أصواتهم عنده أو يتركونه عند الخطر.', back: 'ارجع إلى البطاقات الخمس واقرأها مرّة أخرى.' },
        { t: SelfAssess, q: 'اكتب مظهرين من مظاهر حبّ الصحابة لرسول الله ﷺ، ثم اذكر موقفًا يوضّح أحدهما.', sub: 'اكتب إجابتك، ثم قارنها بنموذج الإجابة، وضع علامة على المعايير التي تحقّقت. يراجع المعلّم إجابتك.', model: 'كان الصحابة يُطيعون رسول الله ﷺ، ويتحدّثون معه بصوتٍ منخفض، ويفدونه بأرواحهم؛ فقد وقفوا حوله يحمونه بأجسادهم في المعركة.', criteria: ['ذكرتُ مظهرًا أوّل من مظاهر حبّ الصحابة.', 'ذكرتُ مظهرًا ثانيًا.', 'ذكرتُ موقفًا يوضّح أحدهما.'] },
      ] })); holder.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  }
  /* نشاط لمسي: «يتحدّثون معه بصوتٍ منخفض» — يُنزل الطالب مؤشّر الصوت حتى يصير الكلام هادئًا مؤدّبًا */
  function hushVoice(card) {
    if (card.parentElement.parentElement.querySelector('.hush')) return;
    const kid = pickImg('img/yousef.png');
    const w = h(`<div class="hush mt" role="group" aria-label="جرّب خفض الصوت" data-guide="اسحب الدائرة نحو «صوتٌ هادئ» حتى يصير كلام يوسف هادئًا.">
      <div class="hush-hd"><b>جرّب مع يوسف:</b> كان الصحابة يخفضون أصواتهم أدبًا. أنزِل مؤشّر الصوت حتى يصير كلام يوسف هادئًا.</div>
      <div class="hush-row">${kid ? `<img class="hush-kid" src="${kid}" alt="يوسف">` : ''}<div class="hush-bubble"><span>السلامُ عليكم ورحمةُ الله</span></div></div>
      <label class="hush-ctl"><span>صوتٌ مرتفع</span><input type="range" min="0" max="100" value="100" aria-label="مستوى الصوت"><span>صوتٌ هادئ</span></label></div>`);
    card.parentElement.after(w);
    const rng = $('input', w), bub = $('.hush-bubble', w); let done = false;
    const set = () => { const v = +rng.value; w.style.setProperty('--v', v / 100); bub.classList.toggle('loud', v > 60);
      if (v <= 15 && !done) { done = true; w.classList.add('ok'); SFX.ok(); Qabas.say('أحسنت! هكذا نتأدّب في الكلام، كما كان الصحابة مع رسول الله ﷺ.', 'cheer', 5000); } };
    rng.oninput = set; set(); w.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function room3(r, after) {
    const my = [['أُصلّي وأُسلّم عليه كثيرًا', 'img/l1_my1.webp'], ['أتّبعه في عبادته', 'img/l1_my2.webp'], ['أُقلّده في أخلاقه', 'img/l1_my3.webp'], [`أستمع لسيرته ${SAW}`, 'img/l1_my4.webp'], [`أحبّ ${T('السُّنّة')} وأعمل بها`, 'img/l1_my5.webp']];
    r.innerHTML = `${narr('l1_d3', `وأنا أيضًا أحبّ رسولي محمّدًا ${SAW}. فكيف أُعبّر عن حبّي له؟`)}
      <div class="lanterns mt" data-guide="اضغط الزرّ الذهبيّ وقُل: اللهمّ صلِّ على محمّد، فيضيء قنديل."><div class="ln-hd"><b>أُصلّي على النبيّ ${SAW} فتضيء قناديل المسجد</b><small>اضغط الزرّ، وقُلها بلسانك في كلّ مرّة.</small></div>
        <div class="ln-row" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<span class="ln" style="--i:${i}"><i class="ln-chain"></i><svg viewBox="0 0 40 70"><path class="ln-cap" d="M14 6h12l-2 6H16z"/><path class="ln-body" d="M10 14h20l4 10-4 30H10L6 24z"/><path class="ln-glass" d="M12 18h16l3 8-3 24H12l-3-24z"/><ellipse class="ln-flame" cx="20" cy="38" rx="4" ry="7"/><path class="ln-cap" d="M12 54h16l-3 6H15z"/></svg></span>`).join('')}</div>
        <div class="center"><button class="btn honey ln-btn">اللهمّ صلِّ وسلِّم على نبيّنا محمّد</button><span class="ln-count">٠ / ٥</span></div></div>
      <div class="grid2 mt"><div class="card tint-honey"><h3>من مظاهر حبّي لرسولي ${SAW}</h3><ul class="my-list">${my.map(([t, im]) => `<li>${has(im) ? `<img src="${im}" alt="">` : '<i></i>'}<span>${t}</span></li>`).join('')}</ul></div>
        <div class="card tint-sage"><h3>أحبُّ ما يحبّه ${SAW}</h3><p>إذا أحببتُ رسولَ الله ${SAW} أحببتُ: <b>أصحابه</b> ومنهم أبو بكر ${T('الصِّدِّيق')}، و<b>أهل بيته</b> ومنهم فاطمة ${T('الزهراء')}، و<b>أخلاقه</b> ومنها الصدق والأمانة.</p></div></div>`;
    termify(r);
    { let k = 0; const lns = $$('.ln', r), lb = $('.ln-btn', r);
      lb.onclick = () => { if (k >= lns.length) return; lns[k].classList.add('lit'); SFX.tone([523, 587, 659, 698, 784][k], .9, .05); k++; $('.ln-count', r).textContent = `${AR(k)} / ٥`;
        if (k === lns.length) { lb.disabled = true; lb.textContent = 'أضاءت القناديل كلّها'; $('.lanterns', r).classList.add('all'); Qabas.say('ما أجمل الصلاة على النبيّ ﷺ! أكثِر منها كلّ يوم.', 'cheer', 5000); } }; }
    r.append(Graded({ id: 'l1f3', obj: 3, objKey: 'l1o3', title: 'كيف أُعبّر عن حبّي لرسولي ﷺ؟', onDone: () => { after(); toast('فتحتَ الأبواب الثلاثة.'); }, levels: [
      { t: MCQ, q: 'بأيّ هذه الأعمال يُعبّر المسلم عن حبّه لرسول الله ﷺ؟', options: ['الصلاة والسلام عليه', 'النوم وقتَ الصلاة', 'الكذب على الأصدقاء'], answer: 0,
        wrongHints: { 1: 'فكّر: عندما يحين وقت الصلاة، كيف نقتدي بالرسول ﷺ؟', 2: 'تذكّر خُلُق الصدق. هل كان الرسول ﷺ يعلِّمنا أن نصدق أم أن نكذب؟' },
        why: 'من مظاهر حبّ الرسول ﷺ أن نُكثر من الصلاة والسلام عليه.', back: 'راجع بطاقة <b>من مظاهر حبّي لرسولي ﷺ</b>.' },
      { t: Situation, q: 'انظر إلى المواقف الثلاثة، واختر الموقف الذي يُعبّر فيه يوسف عن حبّه للرسول ﷺ.',
        cards: [
          { img: 'img/l1_sit_a.webp', cap: 'سمع يوسف اسم النبيّ فقال: صلّى الله عليه وسلّم', ok: true },
          { img: 'img/l1_sit_b.webp', cap: 'يوسف يرفع صوته على أخيه الصغير', wrongHint: 'انظر إلى طريقة حديث يوسف مع أخيه. هل رفع الصوت عليه يدلّ على الرحمة؟' },
          { img: 'img/l1_sit_c.webp', cap: 'يوسف يواصل اللعب وقتَ الصلاة', wrongHint: 'انتبه إلى وقت الموقف. ماذا يفعل المسلم عندما يحين وقت الصلاة؟' }],
        why: 'الصلاة على النبيّ ﷺ عند ذكر اسمه من مظاهر حبّه. أمّا رفع الصوت وترك الصلاة فلا يحبّهما رسول الله ﷺ.', back: 'راجع بطاقة <b>من مظاهر حبّي لرسولي ﷺ</b>.' },
      { t: SelfAssess, q: 'اكتب ثلاثة أعمال ستقوم بها هذا الأسبوع لتُعبّر عن حبّك لرسول الله ﷺ.', sub: 'اكتب إجابتك، ثم قارنها بنموذج الإجابة، وضع علامة على المعايير التي تحقّقت. يراجع المعلّم إجابتك.', model: 'سأُكثر من الصلاة والسلام على رسول الله ﷺ، وسأحافظ على الصلاة كما كان يصلّي، وسأصدُق في كلامي وأقرأ قصّةً من سيرته.', criteria: ['كتبتُ ثلاثة أعمال.', 'كلّ عمل يُعبّر عن حبّ الرسول ﷺ واتّباعه.', 'كتبتُ الأعمال بجملٍ واضحة.'] },
    ] }));
    r.append(Coloring({ id: 'l1color' }));
  }

  /* ---------- النشاط الجماعي ---------- */
  P.push({ id: 'l1-group', les: 1, section: 'الدرس ١', title: 'نشاط جماعي', tip: 'نعمل معًا في مجموعات.', pose: 'point', render: (el) => {
    el.innerHTML = partTitle('group', 'نشاطٌ جماعيّ في الصفّ: سلسلة المحبّة', 'تطبيق الهدف الثالث بالتعاون مع الزملاء');
    el.append(TeacherCard({ id: 'l1-chain', title: 'نصنع معًا سلسلة المحبّة', tag: 'نشاط جماعي • ١٥ دقيقة',
      steps: ['تتوزّع المجموعة: كلّ طالب يأخذ شريطًا ورقيًّا ملوّنًا.', 'يكتب كلّ طالب على شريطه عملًا يُعبّر به عن حبّه للرسول ﷺ، مثل: أُصلّي عليه، أصدُق في كلامي.', 'يقرأ كلّ طالب عمله لمجموعته، وتتأكّد المجموعة أنّه من سنّة النبيّ ﷺ وأخلاقه.', 'تربط المجموعة الأشرطة حلقةً حلقة لتصنع سلسلةً واحدة، وتعلّقها في الصفّ.'],
      note: 'وزّع الطلاب في مجموعات من ٤–٥، وجهّز أشرطة ورقية ملوّنة ولاصقًا. تجوّل بين المجموعات وصحّح الأعمال التي لا ترتبط بحبّ النبيّ ﷺ (مثل: آكل، أنام). يُفضَّل أن يختار كلّ طالب عملًا مختلفًا عن زملائه، ثم تُعرض السلاسل وتُقارن بينها في نهاية الحصّة.',
      criteria: ['كتب كلّ فرد عملًا صحيحًا يُعبّر عن حبّ الرسول ﷺ.', 'ارتبطت الأعمال بسنّة النبيّ ﷺ وأخلاقه.', 'لم تتكرّر الأعمال داخل المجموعة.', 'تعاون أفراد المجموعة وتبادلوا الأدوار بهدوء.', 'عرضت المجموعة سلسلتها وشرحت عملًا واحدًا منها.'] }));
  } });

  /* ---------- التقويم الختامي: تحدٍّ واحد ---------- */
  P.push({ id: 'l1-sum', les: 1, section: 'الدرس ١', title: 'التقويم الختامي', tip: 'سؤال واحد يلخّص الدرس.', pose: 'think', render: (el) => {
    el.innerHTML = partTitle('medal', 'التقويم الختامي', 'سؤال واحد يلخّص الدرس');
    el.append(Fill({ id: 'l1s', kind: 'summative', tag: 'سؤال واحد يلخّص الدرس',
      q: 'أكمل الفقرة التي تلخّص درس أُحبّ الرسول ﷺ بسحب الكلمة المناسبة إلى كلّ فراغ.', sub: 'في الكلمات كلمةٌ زائدة لا مكان لها.',
      bank: ['أحبَّ', 'الإيمان', 'أصواتهم', 'أُصلّي', 'المال'],
      blankHints: ['ابحث عن فعلٍ يبيّن شعور النبيّ ﷺ تجاه أمّته.', 'تذكّر الصفة التي يكتمل بها حبّ المسلم لرسوله، كما تعلّمت في باب السلام.', 'تذكّر ما خفضه الصحابة عندما تحدّثوا معه.', 'ماذا تقول وتفعل عند ذكر اسم النبيّ ﷺ؟'],
      lines: ['نحبّ رسولَ الله ﷺ لأنّه [أحبَّ] أمّتَه، وحبُّه من كمال [الإيمان].', 'وكان الصحابة رضي الله عنهم يُطيعونه، ويخفضون [أصواتهم] عنده.', 'وأنا أُعبّر عن حبّي له؛ إذ [أُصلّي] وأُسلّم عليه كثيرًا، وأتّبعه في عبادته وأخلاقه.'],
      why: 'نحبّ الرسول ﷺ لأنّه أحبّ أمّته وحبّه من كمال الإيمان • أحبّه الصحابة فأطاعوه وخفضوا أصواتهم عنده • وأُعبّر عن حبّي له بالصلاة عليه واتّباعه.',
      back: 'راجع أبواب المحبّة الثلاثة، ثم حاول مرّة أخرى.' }));
  } });

  /* ---------- النشاط الإثرائي: حديقة محبّتي ---------- */
  P.push({ id: 'l1-enrich', les: 1, section: 'الدرس ١', title: 'حديقة محبّتي', tip: 'اختر عملًا، ثم اضغط على التربة لتزرع زهرته.', pose: 'cheer', render: (el) => {
    const deeds = ['صلّيتُ على النبيّ ﷺ عشر مرّات', 'ابتسمتُ في وجه أخي', 'صدقتُ في كلامي', 'ساعدتُ أمّي في البيت', 'استمعتُ إلى قصّة من سيرته ﷺ', 'رحمتُ حيوانًا أو طائرًا'];
    el.innerHTML = `${partTitle('heart', 'نشاطٌ إثرائيّ: حديقةُ محبّتي', 'أُحوّل حبّي للرسول ﷺ إلى أعمالٍ تُزهر في حديقتي')}
      <div class="garden-wrap"><div class="seeds"><p><b>١.</b> اختر عملًا قمتَ به هذا الأسبوع:</p>${deeds.map((t, i) => `<button class="seed" data-i="${i}">${has(`img/garden/f${i + 1}.png`) ? `<img src="img/garden/f${i + 1}.png" alt="">` : `<i class="bud f${i + 1}"></i>`}<span>${t}</span></button>`).join('')}
        <p class="mt"><b>٢.</b> اضغط على التربة في المكان الذي تريد أن تزرع فيه زهرتك.</p></div>
        <div class="garden" id="garden" aria-label="حديقتي">${has('img/garden/bg.webp') ? '<img class="g-bg" src="img/garden/bg.webp" alt="">' : '<div class="g-sky"></div><div class="g-sun"></div><div class="g-soil"></div>'}
          <div class="g-sign"><span>حديقة</span><input id="gName" placeholder="اسمي" value="${Store.d.name || ''}" aria-label="اسمي"></div><div class="g-count"></div></div></div>
      <div class="row mt" style="justify-content:center"><button class="btn ghost small" id="gUndo">أزل آخر زهرة</button><button class="btn honey" id="gPrint">${ic('print')}اطبع حديقتي</button></div>`;
    const g = $('#garden', el); let chosen = null; const plants = Store.d.garden.filter(p => p && typeof p === 'object');
    const flower = (p, anim) => { const src = `img/garden/f${p.i + 1}.png`; const f = h(`<span class="plant ${anim ? 'grow' : ''}" style="left:${p.x}%;top:${p.y}%;--s:${.8 + p.y / 250}" title="${deeds[p.i]}">${has(src) ? `<img src="${src}" alt="">` : `<i class="bud f${p.i + 1}"></i>`}</span>`); g.append(f); };
    const draw = () => { $$('.plant', g).forEach(x => x.remove()); plants.forEach(p => flower(p)); const n = new Set(plants.map(p => p.i)).size; $('.g-count', g).textContent = `أزهار حديقتي: ${AR(plants.length)} • أعمال مختلفة: ${AR(n)}`; };
    $$('.seed', el).forEach(b => b.onclick = () => { $$('.seed', el).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); chosen = +b.dataset.i; });
    g.addEventListener('click', (e) => {
      if (e.target.closest('.g-sign')) return;
      const r = g.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
      if (chosen === null) { Qabas.say('اختر عملًا من القائمة أولًا.', 'point'); return; }
      if (y < 52) { Qabas.say('ازرع زهرتك في التربة أسفل الحديقة.', 'point'); return; }
      const p = { i: chosen, x: Math.max(4, Math.min(96, x)), y: Math.min(94, y) }; plants.push(p); Store.d.garden = plants; Store.save(); flower(p, true); draw();
      if (new Set(plants.map(p => p.i)).size >= 3 && !Store.d.stars.l1e) { award('l1e'); confetti(); Qabas.say('حديقتك تُزهر! أنت تحبّ رسولك ﷺ بالأفعال.', 'cheer'); }
    });
    $('#gUndo', el).onclick = () => { plants.pop(); Store.d.garden = plants; Store.save(); draw(); };
    $('#gPrint', el).onclick = () => window.print();
    $('#gName', el).oninput = (e) => { Store.d.name = e.target.value; Store.save(); };
    draw();
  } });
}

/* ===== التلوين الإلكتروني: قلم، دلو تعبئة، ممحاة، تراجع، حفظ ===== */
function Coloring(cfg) {
  const box = h(`<section class="activity practice coloring" id="${cfg.id}">
    <div class="act-head"><span class="chip slate">نشاط تدريبي • التلوين</span><span class="act-star">${ic('star')}</span></div>
    <div class="act-q">لوّن بطاقة محبّتي، ثم احفظها أو اطبعها.</div>
    <div class="color-ui"><div class="tools" role="toolbar" aria-label="أدوات التلوين">
        <button class="tool on" data-t="fill" title="تعبئة">تعبئة</button><button class="tool" data-t="pen" title="قلم">قلم</button><button class="tool" data-t="erase" title="ممحاة">ممحاة</button>
        <span class="sizes"><button class="sz" data-s="6" aria-label="رفيع"><i style="width:6px;height:6px"></i></button><button class="sz on" data-s="14" aria-label="متوسط"><i style="width:12px;height:12px"></i></button><button class="sz" data-s="28" aria-label="عريض"><i style="width:20px;height:20px"></i></button></span>
        <button class="tool" data-a="undo">تراجع</button><button class="tool" data-a="clear">امسح الكلّ</button></div>
      <div class="swatches">${['#E25B5B', '#F28482', '#F6BD60', '#F2D57E', '#84A59D', '#4E9A6E', '#5F9FD3', '#3D5A99', '#9C7BB5', '#B07A4F', '#2F3E46', '#FFFFFF'].map((c, i) => `<button class="sw ${i === 2 ? 'on' : ''}" data-c="${c}" style="background:${c}" aria-label="لون"></button>`).join('')}</div>
      <div class="canvas-wrap"><canvas class="paint" width="1000" height="700"></canvas><canvas class="lines" width="1000" height="700"></canvas></div></div>
    <div class="act-foot"><button class="btn primary fin">أنهيت التلوين</button><button class="btn ghost small save">احفظ صورة البطاقة</button></div><div class="feedback"></div></section>`);
  const paint = $('.paint', box), lines = $('.lines', box), pc = paint.getContext('2d', { willReadFrequently: true }), lc = lines.getContext('2d', { willReadFrequently: true });
  let tool = 'fill', color = '#F6BD60', size = 14, hist = [], lineData = null;
  pc.fillStyle = '#fff'; pc.fillRect(0, 0, 1000, 700);
  const art = pickImg('img/l1_color.png');
  const drawLines = () => {
    if (art) { const im = new Image(); im.onload = () => { const s = Math.min(1000 / im.width, 700 / im.height); lc.drawImage(im, (1000 - im.width * s) / 2, (700 - im.height * s) / 2, im.width * s, im.height * s); lineData = lc.getImageData(0, 0, 1000, 700); }; im.src = art; return; }
    // رسم خطّي بديل: إطار مزخرف + قبّة ومئذنتان + عبارة <b>أُحِبُّ رسولي ﷺ</b> بخطّ مفرّغ
    lc.lineWidth = 6; lc.strokeStyle = '#2F3E46'; lc.lineJoin = 'round'; lc.lineCap = 'round';
    lc.strokeRect(18, 18, 964, 664); lc.strokeRect(40, 40, 920, 620);
    for (let i = 0; i < 4; i++) { const [x, y] = [[40, 40], [960, 40], [40, 660], [960, 660]][i]; lc.beginPath(); lc.arc(x, y, 34, 0, Math.PI * 2); lc.stroke(); lc.beginPath(); lc.arc(x, y, 16, 0, Math.PI * 2); lc.stroke(); }
    // المسجد
    const base = 600; lc.beginPath(); lc.moveTo(330, base); lc.lineTo(330, 470); lc.lineTo(670, 470); lc.lineTo(670, base); lc.closePath(); lc.stroke();
    lc.beginPath(); lc.moveTo(380, 470); lc.bezierCurveTo(380, 360, 500, 330, 500, 300); lc.bezierCurveTo(500, 330, 620, 360, 620, 470); lc.stroke();
    lc.beginPath(); lc.moveTo(500, 300); lc.lineTo(500, 268); lc.stroke(); lc.beginPath(); lc.arc(500, 258, 10, 0, Math.PI * 2); lc.stroke();
    lc.beginPath(); lc.moveTo(460, base); lc.lineTo(460, 530); lc.quadraticCurveTo(500, 490, 540, 530); lc.lineTo(540, base); lc.stroke();
    [[255, 300], [745, 300]].forEach(([x]) => { lc.beginPath(); lc.rect(x - 24, 340, 48, base - 340); lc.stroke(); lc.beginPath(); lc.moveTo(x - 30, 340); lc.lineTo(x, 280); lc.lineTo(x + 30, 340); lc.closePath(); lc.stroke(); lc.beginPath(); lc.rect(x - 32, 420, 64, 18); lc.stroke(); });
    lc.beginPath(); lc.moveTo(60, base); lc.lineTo(940, base); lc.stroke();
    for (let x = 90; x < 930; x += 80) { if (x > 200 && x < 800) continue; lc.beginPath(); lc.arc(x, base - 26, 22, Math.PI, 0); lc.stroke(); }
    // العبارة
    lc.font = '700 120px Amiri, serif'; lc.textAlign = 'center'; lc.textBaseline = 'middle'; lc.lineWidth = 4;
    lc.strokeText('أُحِبُّ رسولي ﷺ', 500, 165);
    lineData = lc.getImageData(0, 0, 1000, 700);
  };
  document.fonts && document.fonts.load('700 120px Amiri').then(drawLines, drawLines) || drawLines();
  const snap = () => { hist.push(pc.getImageData(0, 0, 1000, 700)); if (hist.length > 25) hist.shift(); };
  const pos = (e) => { const r = paint.getBoundingClientRect(); return [Math.round((e.clientX - r.left) * 1000 / r.width), Math.round((e.clientY - r.top) * 700 / r.height)]; };
  const hex = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  const fill = (x0, y0) => {
    if (!lineData) return; const W = 1000, H = 700, img = pc.getImageData(0, 0, W, H), d = img.data, L = lineData.data;
    const wall = (i) => L[i * 4 + 3] > 90; const i0 = y0 * W + x0; if (wall(i0)) return;
    const [r, g, b] = hex(color), tr = d[i0 * 4], tg = d[i0 * 4 + 1], tb = d[i0 * 4 + 2];
    if (tr === r && tg === g && tb === b) return;
    const same = (i) => !wall(i) && Math.abs(d[i * 4] - tr) < 24 && Math.abs(d[i * 4 + 1] - tg) < 24 && Math.abs(d[i * 4 + 2] - tb) < 24;
    const seen = new Uint8Array(W * H), st = [i0];
    while (st.length) { let i = st.pop(); if (seen[i]) continue; let x = i % W; const y = (i - x) / W; while (x > 0 && same(i - 1) && !seen[i - 1]) { i--; x--; } let up = false, dn = false;
      while (x < W && same(i) && !seen[i]) { seen[i] = 1; d[i * 4] = r; d[i * 4 + 1] = g; d[i * 4 + 2] = b; d[i * 4 + 3] = 255;
        if (y > 0) { const u = i - W; if (same(u) && !seen[u]) { if (!up) { st.push(u); up = true; } } else up = false; }
        if (y < H - 1) { const v = i + W; if (same(v) && !seen[v]) { if (!dn) { st.push(v); dn = true; } } else dn = false; }
        i++; x++; } }
    // تلوين حوافّ الخطوط المضادّة للتعرّج
    pc.putImageData(img, 0, 0);
  };
  let drawing = false, last = null;
  paint.addEventListener('pointerdown', (e) => { e.preventDefault(); paint.setPointerCapture(e.pointerId); const [x, y] = pos(e); snap(); box.dataset.used = 1;
    if (tool === 'fill') { fill(x, y); return; } drawing = true; last = [x, y]; stroke(x, y); });
  paint.addEventListener('pointermove', (e) => { if (!drawing) return; const [x, y] = pos(e); stroke(x, y); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => paint.addEventListener(t, () => drawing = false));
  function stroke(x, y) { pc.strokeStyle = tool === 'erase' ? '#fff' : color; pc.lineWidth = tool === 'erase' ? size * 1.8 : size; pc.lineCap = pc.lineJoin = 'round'; pc.beginPath(); pc.moveTo(last[0], last[1]); pc.lineTo(x, y); pc.stroke(); last = [x, y]; }
  $$('.tool[data-t]', box).forEach(b => b.onclick = () => { $$('.tool[data-t]', box).forEach(x => x.classList.remove('on')); b.classList.add('on'); tool = b.dataset.t; box.dataset.tool = tool; });
  $$('.sz', box).forEach(b => b.onclick = () => { $$('.sz', box).forEach(x => x.classList.remove('on')); b.classList.add('on'); size = +b.dataset.s; });
  $$('.sw', box).forEach(b => b.onclick = () => { $$('.sw', box).forEach(x => x.classList.remove('on')); b.classList.add('on'); color = b.dataset.c; if (tool === 'erase') $('.tool[data-t="fill"]', box).click(); });
  $('[data-a="undo"]', box).onclick = () => { const s = hist.pop(); if (s) pc.putImageData(s, 0, 0); };
  $('[data-a="clear"]', box).onclick = () => { snap(); pc.fillStyle = '#fff'; pc.fillRect(0, 0, 1000, 700); };
  const merged = () => { const c = document.createElement('canvas'); c.width = 1000; c.height = 700; const x = c.getContext('2d'); x.drawImage(paint, 0, 0); x.drawImage(lines, 0, 0); return c; };
  $('.save', box).onclick = () => { const a = document.createElement('a'); a.download = 'بطاقة محبتي.png'; a.href = merged().toDataURL('image/png'); a.click(); };
  $('.fin', box).onclick = () => {
    const d = pc.getImageData(0, 0, 1000, 700).data; let c = 0; for (let i = 0; i < d.length; i += 40) if (d[i] < 245 || d[i + 1] < 245 || d[i + 2] < 245) c++;
    const fb = $('.feedback', box);
    if (c < 300) { fb.className = 'feedback info show'; fb.innerHTML = '<b class="t">لم تُلوّن بعد</b>اختر لونًا، ثم اضغط داخل الأشكال لتلوينها.'; return; }
    fb.className = 'feedback ok show'; fb.innerHTML = '<b class="t">بطاقة جميلة!</b>يمكنك حفظها صورةً أو طباعتها وإهداؤها لأسرتك.'; award(cfg.id); SFX.ok();
  };
  return box;
}
