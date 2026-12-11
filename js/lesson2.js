/* الدرس الثاني: سورة المسد — كتاب قصصي مصوّر ومِحراب التلاوة */
'use strict';
const SURA = {
  basmala: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
  ayat: ['تَبَّتْ يَدَآ أَبِى لَهَبٍۢ وَتَبَّ', 'مَآ أَغْنَىٰ عَنْهُ مَالُهُۥ وَمَا كَسَبَ', 'سَيَصْلَىٰ نَارًۭا ذَاتَ لَهَبٍۢ', 'وَٱمْرَأَتُهُۥ حَمَّالَةَ ٱلْحَطَبِ', 'فِى جِيدِهَا حَبْلٌۭ مِّن مَّسَدٍۭ'],
  // حدود المقاطع في ملف التلاوة الأصلي (بالثواني) — مأخوذة من مواضع الوقف بين الآيات في الموجة الصوتية
  t: [[0.2, 4.3], [4.5, 9.75], [10.1, 15.55], [15.85, 19.75], [19.95, 24.6], [25.0, 30.5]],
};
const AYA_NUM = ['١', '٢', '٣', '٤', '٥'];
function playAya(i, btn, onend, rate = 1) { const [s, e] = SURA.t[i]; Audio2.play('audio/masad.mp3', { btn, start: s, end: e, onend, rate }); }
const ayaHTML = (j, words = false) => `<span class="aya" data-j="${j}">${words ? SURA.ayat[j].split(' ').map(w => `<span class="w">${w}</span>`).join(' ') : SURA.ayat[j]} <span class="num">\u06DD${AYA_NUM[j]}</span></span>`;

/* صفحات الكتاب القصصي: لكلّ صفحة رسمة مستقلّة لا تتكرّر. لا يُجسَّد النبيّ ﷺ في أيّ رسمة. */
const STORY = [
  { img: ['img/l2_p0.webp', 'img/chars.webp'], cover: true, title: 'قصّة سورة المسد', text: 'كتابٌ مصوّر عن سبب نزول السورة. اقرأ كلّ صفحة، واستمع إلى الراوي، ثم اضغط <b>اقلب الصفحة</b>.' },
  { img: ['img/l2_p1.webp', 'img/l3_mecca.webp'], cap: 'في مكّة المكرّمة', a: 'l2_s1', qa: 'audio/q_anzir.mp3', text: `في مكّةَ المكرّمة، أمر اللهُ تعالى نبيَّه محمّدًا ${SAW} أن يُنذرَ أقاربَه، ويدعوَهم إلى الإسلام، فنزل قولُه تعالى: <span class="q-inline">﴿وَأَنذِرْ عَشِيرَتَكَ ٱلْأَقْرَبِينَ﴾</span>` },
  { img: ['img/l2_p2.webp', 'img/l2_safa.webp'], cap: 'عند جبل الصَّفا', a: 'l2_s2', text: `صعِدَ رسولُ الله ${SAW} جبلَ ${T('الصَّفا')}، ونادى أقاربَه، فاجتمع عمُّه أبو لهبٍ وقريش. فقال لهم: أرأيتُم لو أخبرتُكم أنّ خيلًا بالوادي تريد أن تُغيرَ عليكم، أكنتم مُصدِّقيَّ؟ قالوا: نعم، ما جرّبنا عليك إلا صدقًا.` },
  { img: ['img/l2_p3.webp', 'img/l2_cloud.webp'], cap: 'كلمةٌ قاسية', a: 'l2_s3', text: `قال ${SAW}: فإنّي ${T('نذير')} لكم بين يدَي عذابٍ شديد. فغضب أبو لهب وقال: تبًّا لك، ألهذا جمعتنا؟ فأنزل اللهُ تعالى سورةَ المسد.` },
  { img: ['img/l2_p4.webp'], cap: 'نزلت سورة المسد', sura: true },
  { img: ['img/l2_p5.webp', 'img/l2_door.webp'], cap: 'أيُّ جِوارٍ هذا؟!', a: 'l2_s4', thorns: true, iread: true, text: `كان أبو لهبٍ جارًا لرسول الله ${SAW}، وكان يرمي على باب بيته الشوكَ والحجارة، ورسولُ الله ${SAW} يُبعدها صابرًا ويقول: يا بني عبد مناف، أيُّ ${T('جِوار', 'الجِوار')} هذا؟! ساعدني في إبعاد الأشواك عن الباب.` },
  { img: ['img/l2_p6.webp', 'img/l2_wood.webp'], cap: 'أمّ جميل', a: 'l2_s5', iread: true, text: `وكانت زوجتُه أمُّ جميلٍ تُشاركه في الأذى، تحمل الشوكَ والحطب وتضعه في طريق النبيّ ${SAW}، وكثيرًا ما كانت تسبّه. فأدخل اللهُ أبا لهبٍ وزوجتَه النار، وهذا جزاءُ الكافرين.` },
  { img: ['img/l2_p7.webp'], cap: 'ماذا تعلّمنا؟', a: 'l2_s6', text: `تعلّمنا أنّ رسول الله ${SAW} صبر على الأذى، وأنّ مَن يُعادي رسولَ الله خاسر؛ فلم ينفع أبا لهبٍ مالُه ولا ما كسب.` },
];

/* تقسيم المفردات إلى مقاطع صوتية صحيحة (المقطع = حرف متحرّك وما بعده من ساكن أو مدّ)
   نستخدم <b>الواصلة الصفرية</b> حتى تبقى أشكال الحروف المتّصلة سليمة عند الفصل بين المقاطع. */
const ZWJ = '‍';
const VOCAB = [
  { w: 'وَتَبَّ', aya: 1, syl: ['وَ', 'تَبْ' + ZWJ, ZWJ + 'بَ'], note: 'الباء مشدّدة: نقرؤها بباءين، الأولى ساكنة والثانية مفتوحة.', rec: 'audio/q_w_watabba.mp3' },
  { w: 'وَٱمْرَأَتُهُۥ', aya: 4, syl: ['وَٱمْ' + ZWJ, ZWJ + 'رَ', 'أَ', 'تُ' + ZWJ, ZWJ + 'هُۥ'], note: 'الألف بعد الواو لا تُنطق (همزة وصل)، فنقرأ: وَمْ – رَ – أَ – تُ – هُو.', rec: 'audio/q_w_wamraatuhu.mp3' },
  { w: 'جِيدِهَا', aya: 5, syl: ['جِي' + ZWJ, ZWJ + 'دِ', 'هَا'], note: 'الياء بعد الجيم حرفُ مدّ، فنمدّ الجيم: جِي – دِ – هَا.', rec: 'audio/q_w_jidiha.mp3' },
];

function L2(P) {
  P.push({ id: 'l2-open', les: 2, section: 'الدرس ٢', title: 'سورة المسد', tip: 'سنقرأ معًا كتابًا مصوّرًا عن سورة المسد. اضغط «هيّا نبدأ».', pose: 'read', render: opener(2) });

  /* ---------- الكتاب القصصي ---------- */
  P.push({ id: 'l2-story', les: 2, section: 'الدرس ٢', title: 'الكتاب القصصي', tip: 'شاهد الكتاب ينفتح، واستمع إلى الراوي، ثم اضغط «اقلب الصفحة».', pose: 'read', render: (el) => {
    el.innerHTML = `${partTitle('quran', 'قصّةُ نزول سورة المسد', 'الهدف الأول: سبب النزول')}
      <div class="sbook-stage"><div class="sbook" dir="rtl"><div class="spread"><div class="pg pr"></div><div class="pg pl"></div><div class="spine"></div></div></div>
        <div class="sb-nav"><button class="btn ghost small sb-prev">الصفحة السابقة</button><span class="sb-no"></span><button class="btn primary sb-next">اقلب الصفحة <span class="arr">←</span></button></div></div>
      <div class="sb-after"></div>`;
    const book = $('.sbook', el), pr = $('.pg.pr', el), pl = $('.pg.pl', el); let k = 0, busy = false; const seen = new Set([0]);
    const art = (i) => { const s = STORY[i]; const src = pickImg(...s.img); return src; };
    const rightHTML = (i) => { const s = STORY[i]; const src = art(i);
      if (s.sura) return `<div class="pg-art sura-art">${src ? `<img src="${src}" alt="">` : ''}<div class="sura-glow"><span>سورة</span><b>المَسَد</b><small>مكّيّة • خمسُ آيات</small></div></div>`;
      return `<div class="pg-art">${src ? `<img src="${src}" alt="">` : ''}${s.cap ? `<span class="pg-cap">${s.cap}</span>` : ''}${s.thorns ? '<span class="thorn-layer"></span>' : ''}</div>`; };
    const leftHTML = (i) => { const s = STORY[i];
      if (s.cover) return `<div class="pg-text cover-txt"><span class="kick">الدرس الثاني</span><h2>${s.title}</h2><p>${s.text}</p><div class="orn"></div></div>`;
      if (s.sura) return `<div class="pg-text"><div class="mini-mushaf"><div class="basmala">${SURA.basmala}</div><div class="ayat">${SURA.ayat.map((a, j) => ayaHTML(j)).join(' ')}</div></div><button class="btn honey sura-play">استمع إلى التلاوة</button><p class="pg-note">هيّا نستمع إلى السورة بصوت القارئ، ونتابع الآيات.</p></div>`;
      return `<div class="pg-text">${s.iread ? '<span class="iread-tag">أقرأ وأفهم</span>' : ''}<div class="narr-row">${sayBtn(s.a, 'big')}</div><p class="story-text">${s.text}</p>${s.qa && has(s.qa) ? `<button class="btn small ghost qa-play">${ic('listen')}استمع إلى الآية بصوت القارئ</button>` : ''}<span class="pg-folio">${AR(i)}</span></div>`; };
    const wire = () => {
      termify(book);
      const s = STORY[k];
      const sp = $('.sura-play', pl); if (sp) sp.onclick = () => { const btn = sp; if (!Audio2.el.paused && Audio2.btn === btn) { Audio2.stop(); return; } const ay = $$('.aya', pl); const tick = setInterval(() => { const t = Audio2.el.currentTime; ay.forEach((a, j) => a.classList.toggle('now', t >= SURA.t[j + 1][0] && t < SURA.t[j + 1][1])); }, 150); Audio2.play('audio/masad.mp3', { btn, start: 0, onend: () => { clearInterval(tick); ay.forEach(a => a.classList.remove('now')); } }); };
      if (s.thorns) { Qabas.say('ساعد النبيّ ﷺ: اضغط على الأشواك لتُبعدها عن الباب.', 'point', 7000); const layer = $('.thorn-layer', pr); const pos = [[18, 72], [32, 84], [47, 76], [62, 86], [76, 74], [40, 90]]; let left = pos.length; const cnt = h(`<span class="thorn-count">الأشواك: <b>${AR(left)}</b></span>`); layer.append(cnt);
        pos.forEach(([x, y], j) => { const th = h(`<img class="thorn" src="${pickImg('img/l2_thorn.png', 'img/thorn.svg')}" alt="شوك" style="left:${x}%;top:${y}%;--r:${j * 47 - 60}deg">`); th.onclick = () => { th.classList.add('gone'); left--; $('b', cnt).textContent = AR(left); if (!left) { cnt.textContent = 'الباب نظيف'; Qabas.say('كان النبيّ ﷺ يصبر على أذى جاره ويُبعد الشوك عن بابه.', 'talk', 6000); } }; layer.append(th); }); }
      $('.sb-prev', el).disabled = k === 0; $('.sb-no', el).textContent = k ? `الصفحة ${AR(k)} من ${AR(STORY.length - 1)}` : 'الغلاف';
      $('.sb-next', el).innerHTML = k === STORY.length - 1 ? 'أنهيت القصّة <span class="arr">←</span>' : 'اقلب الصفحة <span class="arr">←</span>';
      const qb = $('.qa-play', pl); if (qb) qb.onclick = () => Audio2.play(s.qa, { btn: qb });
      if (s.a && !Audio2.muted) setTimeout(() => { const b = $('.say', pl); if (b && STORY[k] === s) Audio2.play(A(s.a), { btn: b, onend: () => { if (qb && STORY[k] === s) setTimeout(() => Audio2.play(s.qa, { btn: qb }), 300); } }); }, 700);
    };
    const set = (i) => { pr.innerHTML = rightHTML(i); pl.innerHTML = leftHTML(i); };
    const single = () => matchMedia('(max-width: 760px)').matches;
    const turn = (to) => {
      if (busy || to < 0 || to >= STORY.length) return; Audio2.stop();
      const fwd = to > k; seen.add(to);
      if (REDUCED || single()) { book.classList.remove('fade'); void book.offsetWidth; book.classList.add('fade'); k = to; set(k); wire(); SFX.paper(); return; }
      busy = true; SFX.paper();
      const leaf = h(`<div class="leaf ${fwd ? 'fwd' : 'bwd'}"><div class="face front pg ${fwd ? 'pl' : 'pr'}"></div><div class="face back pg ${fwd ? 'pr' : 'pl'}"></div></div>`);
      if (fwd) { $('.front', leaf).innerHTML = leftHTML(k); $('.back', leaf).innerHTML = rightHTML(to); pl.innerHTML = leftHTML(to); }
      else { $('.front', leaf).innerHTML = rightHTML(k); $('.back', leaf).innerHTML = leftHTML(to); pr.innerHTML = rightHTML(to); }
      $('.spread', book).append(leaf); requestAnimationFrame(() => requestAnimationFrame(() => leaf.classList.add('go')));
      setTimeout(() => { k = to; set(k); leaf.remove(); busy = false; wire(); }, 950);
    };
    $('.sb-prev', el).onclick = () => turn(k - 1);
    $('.sb-next', el).onclick = () => { if (k < STORY.length - 1) turn(k + 1); else finish(); };
    let sx = null; book.addEventListener('pointerdown', e => sx = e.clientX); book.addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 60) turn(dx > 0 ? k + 1 : k - 1); });
    const COVER_ART = 'img/l2_cover_book.webp'; /* رسمة الغلاف (Gemini) بأسلوب رسومات الكتاب */
    /* افتتاحية: الكتاب مغلقٌ يأتي بنفسه مع لحنٍ هادئ، ثم ينفتح غلافه على أوّل صفحة من القصّة */
    const intro = () => {
      const cover = STORY[0];
      book.classList.add('intro', 'closed'); busy = true;
      pl.innerHTML = leftHTML(1); pr.innerHTML = rightHTML(1); k = 1;
      const leaf = h(`<div class="leaf fwd sb-cover"><div class="face front">${has(COVER_ART) ? `<img class="sbc-art" src="${COVER_ART}" alt="غلاف كتاب قصّة سورة المسد">` : ''}<b class="sbc-title">${cover.title}</b></div><div class="face back pg pr">${rightHTML(1)}</div></div>`);
      $('.spread', book).append(leaf);
      $('.sb-prev', el).disabled = true; $('.sb-no', el).textContent = '';
      SFX.tune();
      const timers = [];
      const done = () => { timers.forEach(clearTimeout); leaf.remove(); book.classList.remove('intro', 'closed', 'opening'); busy = false; k = 1; set(1); wire(); };
      const open = () => { book.classList.add('opening'); book.classList.remove('closed'); leaf.classList.add('go'); SFX.paper(); timers.push(setTimeout(done, 1300)); };
      timers.push(setTimeout(open, 2300));
      /* لمسة على الكتاب تتخطّى الافتتاحية */
      book.addEventListener('click', () => { if (!book.classList.contains('intro')) return; if (book.classList.contains('closed')) { timers.forEach(clearTimeout); timers.length = 0; open(); } }, { once: false });
    };
    if (REDUCED) { set(0); wire(); } else intro();
    const finish = () => { const box = $('.sb-after', el); if (box.childElementCount) { box.scrollIntoView({ behavior: 'smooth' }); return; }
      box.append(Graded({ id: 'l2f1', obj: 1, objKey: 'l2o1', title: 'ما سببُ نزول سورة المسد؟', levels: [
        { t: MCQ, q: 'مَن الذي قال للنبيّ ﷺ: تبًّا لك، ألهذا جمعتنا؟', options: ['أبو لهب', 'أبو بكر الصدّيق', 'النجاشيّ'], answer: 0,
          wrongHints: { 1: 'ارجع إلى صفحة جبل الصفا. ابحث عمّن ردّ على النبيّ ﷺ بغضب عندما دعا أقاربه.', 2: 'قارن مكان القصّتين: نزلت السورة بعد موقف وقع في مكّة، والنجاشيّ هو ملك الحبشة.' },
          why: 'أبو لهب عمُّ النبيّ ﷺ هو الذي قال ذلك.', back: 'ارجع إلى الصفحة الثالثة من الكتاب.' },
        { t: MCQ, q: 'بعد أن قرأتَ القصّة: ما سببُ نزول سورة المسد؟', options: ['قال أبو لهب للنبيّ ﷺ: تبًّا لك، ألهذا جمعتنا؟ لمّا أنذر قومه عند الصفا.', 'سأل أهلُ مكّة النبيَّ ﷺ عن موعد المطر.', 'هاجر المسلمون إلى بلاد الحبشة.'], answer: 0,
          why: 'لمّا جمع الرسول ﷺ أقاربه عند الصفا وأنذرهم، قال أبو لهب: تبًّا لك، ألهذا جمعتنا؟ فنزلت سورة المسد.', back: 'ارجع إلى الصفحة الثالثة من الكتاب.' },
        { t: SelfAssess, q: 'اكتب بأسلوبك سبب نزول سورة المسد في جملتين أو ثلاث.', sub: 'اكتب إجابتك، ثم قارنها بنموذج الإجابة، وضع علامة على المعايير التي تحقّقت. يراجع المعلّم إجابتك.', model: 'أمر اللهُ نبيَّه ﷺ أن يُنذر أقاربه، فصعد جبل الصفا ونادى قومه وأنذرهم. فقال أبو لهب: تبًّا لك، ألهذا جمعتنا؟ فأنزل اللهُ تعالى سورة المسد.', criteria: ['ذكرتُ أنّ النبيّ ﷺ نادى أقاربه وأنذرهم عند الصفا.', 'ذكرتُ ما قاله أبو لهب.', 'ذكرتُ أنّ سورة المسد نزلت بعد ذلك.'] },
      ] }));
      box.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  } });

  /* ---------- محراب التلاوة ---------- */
  P.push({ id: 'l2-tilawa', les: 2, section: 'الدرس ٢', title: 'أتلو وأحفظ', tip: 'استمع إلى الآية، ثم ردّدها خلف القارئ.', pose: 'read', render: (el) => {
    el.innerHTML = `${partTitle('listen', 'مِحرابُ التلاوة: أتلو وأحفظ', 'الهدف الثاني: التلاوة الصحيحة والحفظ')}
      <div class="mushaf"><div class="sura-name">سُورَةُ المَسَد</div><div class="basmala">${SURA.basmala}</div>
        <div class="ayat">${SURA.ayat.map((a, j) => ayaHTML(j, true)).join(' ')}</div>
        <div class="player"><button class="btn primary" id="all">تشغيل السورة</button><div class="bar" role="progressbar"><i></i></div>
          <div class="seg" id="spd"><button data-r="0.8">بطيء</button><button class="on" data-r="1">عادي</button></div>
          <div class="seg" id="mode"><button class="on" data-m="read">قراءة</button><button data-m="mem">حفظ</button></div></div>
        <p class="center m-note">اضغط على أيّ آية لتسمعها وحدها. في وضع <b>حفظ</b> تختفي الكلمات تدريجيًّا بعد كلّ تلاوة، فاقرأ من ذاكرتك.</p></div>
      ${partTitle('listen', 'أتدرّبُ على قراءة المفردات', 'استمع، ثم ردّد الكلمة مقطعًا مقطعًا، ثم اقرأها كاملة')}
      <div class="vocab">${VOCAB.map((v, i) => `<div class="vword" data-i="${i}"><span class="w">${v.w}</span>
          <div class="syl">${v.syl.map((s, j) => `<span class="s" data-j="${j}">${s}</span>`).join('')}</div><p class="vnote">${v.note}</p>
          <div class="row" style="justify-content:center"><button class="btn small honey vplay">${has(v.rec) ? 'استمع إلى الكلمة' : 'استمع إلى الآية'}</button><button class="btn small ghost vsyl">ردّد المقاطع</button></div>
          <span class="cnt">ردّدتُها: <b>٠</b> مرّات</span></div>`).join('')}</div>
      <div id="act"></div>
      ${partTitle('teacher', 'مهمّة التلاوة: أُسجّل تلاوتي وأرسلها لمعلّمي', 'تقويم أدائي للهدف الثاني عبر Microsoft Teams')}
      <div class="grid2"><div class="steps">
        <div class="step">أتدرّب على تلاوة السورة مع القارئ حتى أحفظها.</div>
        <div class="step">أفتح تطبيق <b>Microsoft Teams</b> وأدخل إلى فريق التربية الإسلامية.</div>
        <div class="step">أفتح <b>الواجبات</b>، ثم مهمّة <b>تلاوة سورة المسد</b>.</div>
        <div class="step">أضغط <b>إرفاق</b> ثم <b>تسجيل صوت</b>، وأتلو السورة من حفظي بصوتٍ واضح.</div>
        <div class="step">أستمع إلى تسجيلي، ثم أضغط <b>تسليم</b>.</div></div>
        <div class="card tint-honey selfcheck"><h3>قائمة تقييمي الذاتي قبل الإرسال</h3>
          ${['قرأتُ البسملة في أوّل السورة.', 'نطقتُ الحروف نطقًا صحيحًا.', 'وقفتُ عند نهاية كلّ آية.', 'قرأتُ السورة كاملة من حفظي.', 'كان صوتي واضحًا وهادئًا.'].map((t, i) => `<label class="crit"><input type="checkbox" data-i="${i}"><span class="box"></span><span>${t}</span></label>`).join('')}
          <p id="scMsg" class="sc-msg"></p></div></div>
      <div id="tcard"></div>`;
    let mem = false, rate = 1, tick = null;
    const ay = $$('.mushaf .aya', el), bar = $('.bar i', el);
    const hl = () => { const t = Audio2.el.currentTime; ay.forEach((a, j) => a.classList.toggle('now', t >= SURA.t[j + 1][0] && t < SURA.t[j + 1][1] && Audio2.el.src.includes('masad'))); bar.style.width = Math.min(100, 100 * t / 30.5) + '%'; };
    const startTick = () => { clearInterval(tick); tick = setInterval(hl, 120); };
    $('#all', el).onclick = (e) => { startTick(); Audio2.play('audio/masad.mp3', { btn: e.currentTarget, start: 0, rate, onend: () => { clearInterval(tick); ay.forEach(a => a.classList.remove('now')); bar.style.width = '0'; if (mem) memStep(); } }); };
    ay.forEach((a, j) => a.onclick = () => { startTick(); playAya(j + 1, null, () => { clearInterval(tick); a.classList.remove('now'); if (mem) memStep(); }, rate); });
    $('.bar', el).onclick = (e) => { const r = e.currentTarget.getBoundingClientRect(); const f = (r.right - e.clientX) / r.width; if (Audio2.el.src.includes('masad')) Audio2.el.currentTime = f * 30.5; };
    $$('#spd button', el).forEach(b => b.onclick = () => { $$('#spd button', el).forEach(x => x.classList.remove('on')); b.classList.add('on'); rate = +b.dataset.r; Audio2.el.playbackRate = rate; });
    let hidden = 0; const words = $$('.mushaf .w', el);
    const memStep = () => { if (!mem) return; hidden++; words.forEach((w, i) => w.classList.toggle('h', (i % 3) < hidden)); };
    $$('#mode button', el).forEach(b => b.onclick = () => { $$('#mode button', el).forEach(x => x.classList.remove('on')); b.classList.add('on'); mem = b.dataset.m === 'mem'; hidden = 0; words.forEach(w => w.classList.remove('h')); ay.forEach(a => a.classList.toggle('hidew', mem)); if (mem) { memStep(); Qabas.say('بعد كلّ تلاوة تختفي كلمات أكثر. هل تستطيع القراءة من حفظك؟', 'think'); } });
    $$('.vword', el).forEach(v => { let c = 0; const V = VOCAB[+v.dataset.i];
      const done = () => { v.classList.remove('playing'); c++; $('.cnt b', v).textContent = AR(c); if (c === 3) toast('أحسنت! ردّدتَ الكلمة ثلاث مرّات.'); };
      $('.vplay', v).onclick = (e) => { v.classList.add('playing'); if (has(V.rec)) Audio2.play(V.rec, { btn: e.currentTarget, onend: done }); else playAya(V.aya, e.currentTarget, done, .9); };
      $('.vsyl', v).onclick = () => { const ss = $$('.s', v); let j = 0; const step = () => { ss.forEach(x => x.classList.remove('on')); if (j < ss.length) { ss[j++].classList.add('on'); setTimeout(step, 900); } else { $('.w', v).classList.add('on'); setTimeout(() => $('.w', v).classList.remove('on'), 1200); } }; step(); };
    });
    $$('.selfcheck input', el).forEach(i => i.onchange = () => { const n = $$('.selfcheck input:checked', el).length; $('#scMsg', el).textContent = n === 5 ? 'أنت جاهز لإرسال تلاوتك إلى معلّمك.' : `أكملتَ ${AR(n)} من ٥`; });
    $('#act', el).append(Graded({ id: 'l2f2', obj: 2, objKey: 'l2o2', title: 'أتلو سورة المسد وأحفظها', levels: [
      { t: MCQ, q: 'ما الآيةُ الأولى في سورة المسد؟', options: SURA.ayat.slice(0, 3).map(a => `<span class="quran-word">${a}</span>`), answer: 0,
        wrongHints: { 1: 'الآية التي اخترتَها تتحدّث عمّا كسبه أبو لهب. شغّل بداية السورة واسمع الآية التي تسبقها.', 2: 'الآية التي اخترتَها تتحدّث عن النار. استمع إلى أوّل آية بعد البسملة من جديد.' },
        why: 'أوّل السورة: تَبَّتْ يَدَآ أَبِى لَهَبٍۢ وَتَبَّ', back: 'استمع إلى السورة مرّة أخرى.' },
      { t: Fill, quran: true, q: 'اسحب الكلمة القرآنية إلى مكانها الصحيح في الآية.', sub: 'بعد الإجابة استمع إلى السورة لتتأكّد من حفظك.',
        bank: ['وَتَبَّ', 'ٱلْحَطَبِ', 'مَّسَدٍۭ', 'نَارًۭا'],
        blankHints: ['اضغط الآية الأولى في المصحف واستمع إلى آخر كلمة.', 'استمع إلى الآية الرابعة وركّز على ما كانت تحمله امرأة أبي لهب.', 'استمع إلى الآية الخامسة وركّز على الكلمة التي تصف الحبل.'],
        lines: ['تَبَّتْ يَدَآ أَبِى لَهَبٍۢ [وَتَبَّ]', 'وَٱمْرَأَتُهُۥ حَمَّالَةَ [ٱلْحَطَبِ]', 'فِى جِيدِهَا حَبْلٌۭ مِّن [مَّسَدٍۭ]'],
        why: 'تَبَّتْ يَدَآ أَبِى لَهَبٍۢ وَتَبَّ • وَٱمْرَأَتُهُۥ حَمَّالَةَ ٱلْحَطَبِ • فِى جِيدِهَا حَبْلٌۭ مِّن مَّسَدٍۭ', back: 'استمع إلى السورة مرّة أخرى في وضع <b>قراءة</b>.' },
      { t: SelfAssess, q: 'اكتب سورة المسد من حفظك، ثم تلُها غيبًا على معلّمك أو أحد والديك.', sub: 'اكتب إجابتك، ثم قارنها بنموذج الإجابة، وضع علامة على المعايير التي تحقّقت. يراجع المعلّم إجابتك.', model: `<div class="quran-word" style="line-height:2.4">${SURA.ayat.join(' ۝ ')}</div>`, criteria: ['كتبتُ الآيات الخمس بترتيبها.', 'كتبتُ كلمات الآيات صحيحةً دون نقصٍ أو زيادة.', 'تلوتُ السورة غيبًا على معلّمي أو أحد والديّ.'], rows: 6, minWords: 12 },
    ] }));
    $('#tcard', el).append(TeacherCard({ id: 'l2-recite', title: 'التلاوة التبادلية في مجموعات', tag: 'نشاط جماعي علاجي وتعزيزي',
      steps: ['تجلس المجموعة في دائرة، ويتلو كلّ طالب آيةً واحدة بالترتيب.', 'يستمع الزميل التالي ويصحّح بلطف إن وجد خطأ.', 'يساعد الطالب المتقن زميله الذي يحتاج إلى تدريب.', 'تتلو المجموعة السورة كاملة معًا في النهاية.'],
      note: 'كوّن مجموعات غير متجانسة (طالب متقن مع طالب يحتاج إلى دعم). استخدم مقياس التقدير أدناه لتقييم تسجيلات الطلاب في Teams، وقدّم تغذية راجعة صوتية قصيرة لكلّ طالب.',
      criteria: ['صحّة النطق ومخارج الحروف.', 'الحفظ دون النظر إلى المصحف.', 'الوقف عند رؤوس الآيات.', 'حُسن الأداء ومحاكاة القارئ.'] }));
    $('#tcard', el).append(h(`<details class="rubric-wrap"><summary>مقياس التقدير المتدرّج لتسجيل التلاوة (للمعلّم)</summary><table class="rubric"><tr><th>المعيار</th><th>ممتاز (٣)</th><th>جيد (٢)</th><th>يحتاج إلى تدريب (١)</th></tr>
        <tr><td>صحّة النطق ومخارج الحروف</td><td>دون أخطاء</td><td>خطأ أو خطآن</td><td>أكثر من خطأين</td></tr>
        <tr><td>الحفظ</td><td>يتلو السورة كاملة من حفظه</td><td>يتوقّف قليلًا ويُكمل</td><td>يحتاج إلى النظر في المصحف</td></tr>
        <tr><td>الوقف عند رؤوس الآيات</td><td>يقف عند كلّ آية</td><td>يقف عند معظمها</td><td>لا يراعي الوقف</td></tr>
        <tr><td>حُسن الأداء ومحاكاة القارئ</td><td>أداءٌ هادئ مطابق للنموذج</td><td>أداء جيد</td><td>يحتاج إلى مزيد من الاستماع</td></tr></table></details>`));
  } });

  /* ---------- المعاني ---------- */
  P.push({ id: 'l2-meanings', les: 2, section: 'الدرس ٢', title: 'معاني الكلمات', tip: 'اقلب البطاقة لترى معنى الكلمة.', pose: 'point', render: (el) => {
    const W = [['تَبَّتْ', 'هلكت، أو خسرت', 'l2_m1', 1], ['مَآ أَغْنَىٰ عَنْهُ', 'ما دفع العذابَ عنه', 'l2_m2', 2], ['سَيَصْلَىٰ نَارًۭا', 'سيدخلها، أو يُقاسي حرَّها', 'l2_m3', 3], ['جِيدِهَا', 'عُنُقُها', 'l2_m4', 5], ['مِّن مَّسَدٍۭ', 'من ليف؛ ممّا يُفتَل قويًّا من الحبال', 'l2_m5', 5]];
    el.innerHTML = `${partTitle('glossary', 'أتعرّفُ معانيَ الكلمات في السورة', 'الهدف الثالث: المعاني والمعنى الإجمالي')}
      <div class="flips">${W.map(([w, m, a, j], i) => `<div class="flip" data-i="${i}" tabindex="0"><div class="in"><div class="f"><span class="w">${w}</span><span class="tip">اضغط لترى المعنى</span></div>
        <div class="b"><span class="m">${m}</span><div class="row" style="justify-content:center">${sayBtn(a)}<button class="btn small ghost ay" data-j="${j}">الآية</button></div></div></div></div>`).join('')}</div>
      <div class="card tint-honey mt"><h3>المعنى الإجمالي</h3><p>خسر أبو لهب وهلك، ولم ينفعه مالُه ولا ما كسب، وسيدخل نارًا ذات لهب، وكذلك زوجتُه التي كانت تؤذي النبيّ ${SAW}، وفي عنقها حبلٌ من ليف.</p></div>
      <div id="acts"></div>`;
    $$('.flip', el).forEach(f => f.onclick = (e) => { if (e.target.closest('button')) return; f.classList.toggle('on'); });
    $$('.ay', el).forEach(b => b.onclick = () => playAya(+b.dataset.j, b));
    $('#acts', el).append(Graded({ id: 'l2f3', obj: 3, objKey: 'l2o3', title: 'أفهم معاني كلمات السورة', levels: [
      { t: MCQ, q: 'معنى كلمة <span class="quran-word">جِيدِهَا</span>:', options: ['عُنُقُها', 'يدُها', 'بيتُها'], answer: 0,
        wrongHints: { 1: 'الحبل في الآية في موضع يُلبَس فيه العِقد عادةً. أيّ جزءٍ من الجسم هو؟', 2: 'تحدّثت الآية عن جزءٍ من جسم المرأة. اقلب بطاقة الكلمة وتأمّل معناها.' },
        why: 'جِيدِهَا: عنقها.', back: 'اقلب بطاقة جِيدِهَا.' },
      { t: Match, quranA: true, q: 'صِل كلَّ كلمة بمعناها: اضغط الكلمة، ثم اضغط معناها.', pairs: [['تَبَّتْ', 'هلكت، أو خسرت'], ['جِيدِهَا', 'عُنُقُها'], ['مِّن مَّسَدٍۭ', 'من ليفٍ يُفتَل قويًّا']],
        why: 'تبّت: هلكت أو خسرت • جيدها: عنقها • من مسد: من ليف يُفتل قويًّا.', back: 'اقلب بطاقات المعاني مرّة أخرى.' },
      { t: SelfAssess, q: 'فسّر معاني تَبَّتْ، وجِيدِهَا، ومَسَدٍ، ثم لخّص المعنى العامّ للسورة بجملةٍ من صياغتك.', sub: 'اكتب إجابتك، ثم قارنها بالنموذج. يراجع المعلّم إجابتك.', model: 'تَبَّتْ: خسرت. جِيدِهَا: عُنُقُها. المَسَد: ليفٌ يُفتل منه الحبل. والمعنى العامّ: خسر أبو لهب وامرأتُه بسبب أذاهما للنبيّ ﷺ، ولم ينفع أبا لهب مالُه.', criteria: ['فسّرتُ المفردات الثلاث تفسيرًا صحيحًا.', 'لخّصتُ المعنى العامّ للسورة بجملةٍ من صياغتي.'] },
    ] }));
  } });

  /* ---------- التقويم الختامي: تحدٍّ واحد ---------- */
  P.push({ id: 'l2-sum', les: 2, section: 'الدرس ٢', title: 'التقويم الختامي', tip: 'سؤال واحد يلخّص الدرس.', pose: 'think', render: (el) => {
    el.innerHTML = partTitle('medal', 'التقويم الختامي', 'سؤال واحد يلخّص الدرس');
    el.append(Fill({ id: 'l2s', kind: 'summative', tag: 'سؤال واحد يلخّص الدرس',
      q: 'أكمل الفقرة التي تلخّص درس سورة المسد بسحب الكلمة المناسبة إلى كلّ فراغ.', sub: 'في الكلمات كلمةٌ زائدة لا مكان لها.',
      bank: ['أبي لهب', 'مالُه', 'نارًا', 'عُنُقِها', 'صبر', 'النجاشيّ'],
      blankHints: ['عُد إلى مشهد الصفا: مَن قال «تبًّا لك»؟', 'استمع إلى الآية الثانية: ما الذي لم ينفعه ممّا كسب؟', 'استمع إلى الآية الثالثة، وابحث عمّا وصفه الله بأنّه ذو لهب.', 'تذكّر معنى كلمة «جيدها».', 'ما الخُلُق الذي أظهره النبيّ ﷺ حين واجه الأذى؟'],
      lines: ['نزلت سورة المسد في [أبي لهب] حين قال للنبيّ ﷺ عند الصفا: تبًّا لك، ألهذا جمعتنا؟', 'ولم ينفعه [مالُه] ولا ما كسب، وسيدخل [نارًا] ذات لهب.', 'وكذلك زوجته التي كانت تؤذي النبيّ ﷺ، وفي [عُنُقِها] حبلٌ من ليف.', 'ونتعلّم أنّ رسول الله ﷺ [صبر] على الأذى.'],
      why: 'سبب النزول: قول أبي لهب للنبيّ ﷺ • لم ينفعه ماله، وسيدخل نارًا ذات لهب • وزوجته في عنقها حبل من مسد • وصبر النبيّ ﷺ على الأذى.',
      back: 'راجع الكتاب القصصي وبطاقات المعاني، ثم حاول مرّة أخرى.' }));
  } });

  /* ---------- النشاط الإثرائي: بطاقة الجار الطيّب ---------- */
  P.push({ id: 'l2-enrich', les: 2, section: 'الدرس ٢', title: 'بطاقة الجار الطيّب', tip: 'صمّم بطاقة لجارك، عكس ما فعله أبو لهب.', pose: 'cheer', render: (el) => {
    const deeds = ['أُلقي عليكم السلام كلّما رأيتكم', 'أُبعد الأذى عن بابكم وطريقكم', 'أُهديكم من طعامنا', 'أزوركم إذا مرضتم', 'لا أُزعجكم بالصوت المرتفع'];
    const themes = [['t1', 'حديقة'], ['t2', 'سماء'], ['t3', 'ذهبي']];
    el.innerHTML = `${partTitle('heart', 'نشاطٌ إثرائيّ: بطاقةُ الجار الطيّب', 'كان أبو لهب جارًا مؤذيًا، أمّا أنا فأكون جارًا طيّبًا')}
      <div class="nb-wrap"><div class="nb-form">
        <label class="lbl">اسم جاري</label><input class="inp" id="nbTo" placeholder="مثال: جيراننا الأعزّاء">
        <label class="lbl">اختر وعدين أو ثلاثة تَعِد بها جارك</label><div class="nb-deeds">${deeds.map((d, i) => `<button class="pill" data-i="${i}">${d}</button>`).join('')}</div>
        <label class="lbl">رسالتي (جملة من تأليفي)</label><textarea class="inp" id="nbMsg" rows="2" placeholder="اكتب جملة لطيفة لجارك…"></textarea>
        <label class="lbl">تصميم البطاقة</label><div class="seg" id="nbTheme">${themes.map(([t, n], i) => `<button class="${i ? '' : 'on'}" data-t="${t}">${n}</button>`).join('')}</div>
        <label class="lbl">اسمي</label><input class="inp" id="nbFrom" value="${Store.d.name || ''}"></div>
        <div class="nb-card t1" id="nbCard"><div class="nb-in"><span class="nb-h">إلى <b id="pTo">جاري العزيز</b></span><p class="nb-salam">السلام عليكم ورحمة الله</p><ul id="pDeeds"></ul><p id="pMsg" class="nb-msg"></p><span class="nb-f">من جارك المحبّ: <b id="pFrom"></b></span></div></div></div>
      <div class="row mt" style="justify-content:center"><button class="btn primary" id="nbDone">أنهيت البطاقة</button><button class="btn ghost" onclick="window.print()">${ic('print')}اطبع البطاقة</button></div><div class="feedback" id="nbFb"></div>`;
    const sel = new Set();
    const upd = () => { $('#pTo', el).textContent = $('#nbTo', el).value || 'جاري العزيز'; $('#pFrom', el).textContent = $('#nbFrom', el).value; $('#pMsg', el).textContent = $('#nbMsg', el).value; $('#pDeeds', el).innerHTML = [...sel].map(i => `<li>${deeds[i]}</li>`).join(''); };
    $$('.pill', el).forEach(b => b.onclick = () => { const i = +b.dataset.i; sel.has(i) ? sel.delete(i) : sel.add(i); b.classList.toggle('on', sel.has(i)); upd(); });
    $$('#nbTheme button', el).forEach(b => b.onclick = () => { $$('#nbTheme button', el).forEach(x => x.classList.remove('on')); b.classList.add('on'); $('#nbCard', el).className = 'nb-card ' + b.dataset.t; });
    ['#nbTo', '#nbMsg', '#nbFrom'].forEach(s => $(s, el).oninput = upd); upd();
    $('#nbDone', el).onclick = () => { const fb = $('#nbFb', el); const miss = []; if (sel.size < 2) miss.push('اختر وعدين على الأقل'); if ($('#nbMsg', el).value.trim().split(/\s+/).filter(Boolean).length < 3) miss.push('اكتب رسالة من ثلاث كلمات على الأقل'); if (!$('#nbFrom', el).value.trim()) miss.push('اكتب اسمك');
      if (miss.length) { fb.className = 'feedback info show'; fb.innerHTML = `<b class="t">بطاقتك لم تكتمل بعد</b>${miss.join('، ')}.`; return; }
      fb.className = 'feedback ok show'; fb.innerHTML = '<b class="t">بطاقة رائعة!</b>اطبعها وأهدها لجارك، وكن جارًا طيّبًا كما علّمنا رسول الله ﷺ.'; award('l2e'); confetti(); };
  } });
}
