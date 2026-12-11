/* الدرس الثالث: الهجرة إلى الحبشة — رحلة الخريطة وجواز سفر المهاجر */
'use strict';
const ST = [
  { n: 'مكّة المكرّمة', short: 'مكّة', x: 57.4, y: 50.8, img: ['img/l3_st1.webp', 'img/l3_mecca.webp'], a: 'l3_s1', ink: '#B23A3A', shape: 'circle', title: 'المحطة الأولى: في مكّة، اشتدّ الأذى',
    t: 'في مكّة، اشتدّ أذى الكفّار للمسلمين وتعذيبُهم، فلم يكونوا يستطيعون أن يعبدوا ربَّهم بأمان.',
    q: c => MCQ({ ...c, q: 'لماذا كان المسلمون في مكّة حزينين؟', options: ['لأنّ الكفّار كانوا يؤذونهم ويعذّبونهم', 'لأنّهم لم يجدوا طعامًا'], answer: 0, wrongHints: { 1: 'ارجع إلى نصّ المحطّة. ما الذي منع المسلمين من عبادة ربّهم بأمان؟' }, why: 'اشتدّ أذى الكفّار للمسلمين، فلم يستطيعوا أن يعبدوا الله بأمان.' }) },
  { n: 'الإذن بالهجرة', short: 'الإذن', x: 53.6, y: 57, img: ['img/l3_st2.webp', 'img/l3_ship.webp'], a: 'l3_s2', ink: '#2F5D8A', shape: 'rect', title: 'المحطة الثانية: الإذن بالهجرة',
    t: 'فأذِن رسولُ الله ﷺ لجماعةٍ من المسلمين في الهجرة إلى الحبشة، منهم: <b>عثمانُ بنُ عفّان</b>، وزوجتُه <b>رقيّةُ بنتُ رسول الله ﷺ</b>، و<b>جعفرُ بنُ أبي طالب</b>.',
    q: c => MCQ({ ...c, q: 'مَن هاجر إلى الحبشة من هؤلاء؟', options: ['عثمان بن عفّان وزوجته رقيّة رضي الله عنهما', 'أبو لهب وزوجته'], answer: 0, why: 'من المهاجرين: عثمان بن عفّان، وزوجته رقيّة بنت رسول الله ﷺ، وجعفر بن أبي طالب.' }) },
  { n: 'الوصول إلى الحبشة', short: 'الحبشة', x: 37.8, y: 76, img: ['img/l3_st3.webp', 'img/l3_throne.webp'], a: 'l3_s3', ink: '#2E7D5B', shape: 'oct', title: 'المحطة الثالثة: الوصول إلى الحبشة',
    t: 'وصل المهاجرون إلى <span data-term="الحبشة">الحبشة</span> في قارّة أفريقيا، وكان فيها ملكٌ صالح يُدعى <span data-term="النجاشي">النجاشيّ</span>، سمح للمسلمين أن يعيشوا في بلاده بأمنٍ وسلام.',
    q: c => MCQ({ ...c, q: 'انظر إلى الخريطة: في أيّ قارّة تقع الحبشة؟', options: ['أفريقيا', 'آسيا'], answer: 0, noShuffle: true, why: 'تقع الحبشة في قارّة أفريقيا، على الضفّة الأخرى من البحر الأحمر.' }) },
  { n: 'العودة الأولى', short: 'العودة', x: 48.5, y: 63, img: ['img/l3_st4.webp'], a: 'l3_s4', ink: '#7A4E9C', shape: 'circle', title: 'المحطة الرابعة: العودة الأولى',
    t: 'بعد ثلاثة أشهر، سمع المهاجرون أنّ قريشًا أسلمت، فعادوا إلى مكّة، لكنّهم وجدوا قريشًا باقيةً على الكفر، ومستمرّةً في تعذيب المسلمين.',
    q: c => MCQ({ ...c, q: 'ماذا وجد المهاجرون عندما عادوا إلى مكّة؟', options: ['وجدوا قريشًا قد أسلمت', 'وجدوا قريشًا باقيةً على الكفر'], answer: 1, noShuffle: true, why: 'كان الخبر غير صحيح؛ فقريشٌ بقيت على الكفر واستمرّت في تعذيب المسلمين.' }) },
  { n: 'الهجرة الثانية', short: 'الثانية', x: 44, y: 70.5, img: ['img/l3_st5.webp'], a: 'l3_s5', ink: '#A8641E', shape: 'rect', title: 'المحطة الخامسة: الهجرة الثانية',
    t: 'تعرّض المسلمون لأنواعٍ كثيرة من الأذى، فأذِن النبيّ ﷺ لأصحابه بالهجرة إلى الحبشة مرّةً ثانية، فهاجر إليها كثيرٌ من المسلمين، وأقاموا فيها <span data-term="معزَّزين مكرَّمين">معزَّزين مكرَّمين</span>.',
    q: c => MCQ({ ...c, q: 'كم مرّة هاجر المسلمون إلى الحبشة؟', options: ['مرّة واحدة', 'مرّتين'], answer: 1, noShuffle: true, why: 'هاجر المسلمون إلى الحبشة مرّتين.' }) },
  { n: 'موقف النجاشي', short: 'النجاشي', x: 33.5, y: 84, img: ['img/l3_st6.webp'], a: 'l3_s6', ink: '#1F6E7A', shape: 'oct', title: 'المحطة السادسة: موقف النجاشي',
    t: 'أحبّ النجاشيُّ المسلمين؛ لأنه رأى منهم الأفعالَ الحميدة و<span data-term="الأخلاق الحميدة">الأخلاقَ الحسنة</span>، فرفض طلبَ قريشٍ بإعادتهم إلى مكّة.',
    q: c => MCQ({ ...c, q: 'لماذا أحبّ النجاشيّ المسلمين؟', options: ['لأنّه رأى منهم الأخلاق الحسنة والأفعال الحميدة', 'لأنّهم أعطوه مالًا كثيرًا'], answer: 0, why: 'أخلاق المسلمين الحسنة جعلت النجاشيّ يحبّهم ويحميهم.' }) },
  { n: 'المدينة المنوّرة', short: 'المدينة', x: 53.4, y: 33.2, img: ['img/l3_st7.webp', 'img/l3_madina.webp'], a: 'l3_s7', ink: '#3C7A3A', shape: 'circle', title: 'المحطة السابعة: إلى المدينة المنوّرة',
    t: 'بقي المسلمون في الحبشة مدّةً طويلة، ثمّ لحِقوا برسول الله ﷺ في المدينة المنوّرة بعد هجرته إليها.',
    q: c => MCQ({ ...c, q: 'أين لحِق المهاجرون برسول الله ﷺ؟', options: ['في المدينة المنوّرة', 'في الطائف'], answer: 0, why: 'لحِق المسلمون بالرسول ﷺ في المدينة المنوّرة بعد هجرته إليها.' }) },
];

/* ختم المحطة: SVG بحبر حقيقيّ الملمس (تموّج خفيف وحواف غير منتظمة) */
function stampSVG(i) {
  const s = ST[i], c = s.ink, id = 'ink' + i, rot = [-9, 7, -4, 11, -12, 5, -7][i];
  const shape = s.shape === 'circle' ? `<circle cx="60" cy="60" r="52" fill="none" stroke="${c}" stroke-width="5"/><circle cx="60" cy="60" r="43" fill="none" stroke="${c}" stroke-width="2"/>`
    : s.shape === 'rect' ? `<rect x="8" y="16" width="104" height="88" rx="10" fill="none" stroke="${c}" stroke-width="5"/><rect x="16" y="24" width="88" height="72" rx="6" fill="none" stroke="${c}" stroke-width="2"/>`
      : `<polygon points="38,6 82,6 114,38 114,82 82,114 38,114 6,82 6,38" fill="none" stroke="${c}" stroke-width="5"/><polygon points="41,14 79,14 106,41 106,79 79,106 41,106 14,79 14,41" fill="none" stroke="${c}" stroke-width="2"/>`;
  return `<svg class="stamp-svg" viewBox="0 0 120 120" style="transform:rotate(${rot}deg)" aria-label="ختم ${s.n}">
    <defs><filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${i + 3}"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.6"/><feComposite in="SourceGraphic" operator="in"/><feMorphology operator="dilate" radius=".25"/></filter></defs>
    <g filter="url(#${id})" opacity=".9">${shape}
      <text x="60" y="${s.shape === 'rect' ? 44 : 42}" text-anchor="middle" font-size="11" font-weight="800" fill="${c}" font-family="Tajawal">المحطة ${AR(i + 1)}</text>
      <text x="60" y="68" text-anchor="middle" font-size="${s.short.length > 5 ? 17 : 21}" font-weight="800" fill="${c}" font-family="Baloo Bhaijaan 2, Tajawal">${s.short}</text>
      <text x="60" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="${c}" font-family="Tajawal">رحلة الأمان</text></g></svg>`;
}

/* نشاط لمسي في محطة «الإذن بالهجرة»: يجهّز الطالب صُرّة المهاجر قبل الإبحار (اسحب أو اضغط) */
function PackBundle() {
  const IC = {
    water: '<svg viewBox="0 0 60 60"><path d="M22 8h16v6l8 10c4 6 4 22-2 28-4 4-24 4-28 0-6-6-6-22-2-28l8-10z" fill="#9C6B3C"/><path d="M22 8h16v6H22z" fill="#6E4524"/><path d="M18 30c6 3 18 3 24 0" stroke="#7B5230" stroke-width="2" fill="none"/></svg>',
    dates: '<svg viewBox="0 0 60 60"><ellipse cx="30" cy="44" rx="24" ry="9" fill="#C9A26A"/><ellipse cx="22" cy="36" rx="6" ry="9" fill="#7A3B1E" transform="rotate(-20 22 36)"/><ellipse cx="32" cy="33" rx="6" ry="9" fill="#8E4524"/><ellipse cx="41" cy="37" rx="6" ry="9" fill="#6E3018" transform="rotate(18 41 37)"/></svg>',
    clothes: '<svg viewBox="0 0 60 60"><path d="M20 10l10 6 10-6 12 8-5 9-5-3v26H18V24l-5 3-5-9z" fill="#E8DCC4" stroke="#B9A47E" stroke-width="2"/><path d="M30 16v34" stroke="#B9A47E" stroke-width="2"/></svg>',
    phone: '<svg viewBox="0 0 60 60"><rect x="18" y="6" width="24" height="48" rx="5" fill="#2F3E46"/><rect x="21" y="11" width="18" height="34" rx="2" fill="#7FB8D6"/><circle cx="30" cy="49" r="2" fill="#8A979D"/></svg>',
  };
  const items = [['water', 'قِربةُ ماء', 1], ['phone', 'هاتفٌ ذكيّ', 0], ['dates', 'تمرٌ للطريق', 1], ['clothes', 'ثيابٌ', 1]];
  const w = h(`<div class="pack mt" data-guide="اسحب ما يحتاجه المهاجر في سفره إلى الصُّرّة البنّية."><div class="pack-hd"><b>قبل الإبحار: جهّز صُرّة المهاجر</b><small>اسحب ما يحتاجه المهاجر في سفره إلى الصُّرّة (أو اضغط عليه).</small></div>
    <div class="pack-row"><div class="pack-items">${items.map(([k, t, ok]) => `<button class="pk" data-k="${k}" data-ok="${ok}">${IC[k]}<span>${t}</span></button>`).join('')}</div>
      <div class="bundle" aria-label="صُرّة المهاجر"><svg viewBox="0 0 120 112"><path class="b-cloth" d="M18 74c0-24 16-38 42-38s42 14 42 38c0 22-16 34-42 34S18 96 18 74z"/><path class="b-fold" d="M28 66c18 7 46 7 64 0M24 84c20 7 52 7 72 0" fill="none"/><path class="b-cloth b-top" d="M42 38c-8-10-4-24 4-30 4 7 8 7 10 0 3 7 7 7 10 0 3 7 7 7 10 0 8 6 12 20 4 30z"/><path class="b-knot" d="M40 38c12 5 28 5 40 0"/><path class="b-knot thin" d="M74 40c6 6 8 14 4 20"/></svg><b class="b-n">٠ / ٣</b></div></div></div>`);
  const bag = $('.bundle', w); let n = 0;
  const pack = (b) => {
    if (b.dataset.ok !== '1') { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); SFX.no(); Qabas.say('لم تكن الهواتف موجودةً في ذلك الزمان! اختر ما يحتاجه المهاجر حقًّا.', 'think', 4500); return; }
    b.classList.add('in'); b.disabled = true; n++; $('.b-n', w).textContent = `${AR(n)} / ٣`; bag.classList.remove('bump'); void bag.offsetWidth; bag.classList.add('bump'); SFX.ok();
    if (n === 3) { w.classList.add('ready'); $('.pack-hd small', w).textContent = 'الصُّرّة جاهزة! أجب عن سؤال المحطة لنُبحر.'; Qabas.say('أحسنت! تجهّز المهاجرون بالقليل، وتركوا بيوتهم فرارًا بدينهم.', 'cheer', 5000); }
  };
  $$('.pk', w).forEach(b => {
    let sx, sy, moved = false, on = false;
    b.addEventListener('pointerdown', (e) => { if (b.disabled) return; on = true; moved = false; sx = e.clientX; sy = e.clientY; try { b.setPointerCapture(e.pointerId); } catch (_) { } });
    b.addEventListener('pointermove', (e) => { if (!on) return; const dx = e.clientX - sx, dy = e.clientY - sy; if (!moved && Math.hypot(dx, dy) < 6) return; moved = true; b.classList.add('drag'); b.style.transform = `translate(${dx}px,${dy}px) rotate(-4deg) scale(1.06)`;
      const r = bag.getBoundingClientRect(); bag.classList.toggle('hover', e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom); });
    const up = (e) => { if (!on) return; on = false; b.classList.remove('drag'); b.style.transform = ''; const over = bag.classList.contains('hover'); bag.classList.remove('hover');
      if (!moved || over) pack(b); };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', () => { on = false; b.classList.remove('drag'); b.style.transform = ''; bag.classList.remove('hover'); });
    b.addEventListener('dragstart', (e) => e.preventDefault());
  });
  return w;
}

/* جواز السفر: غلاف • صفحة بيانات • صفحتا أختام. يتغيّر شكله تدريجيًّا مع كلّ ختم. */
function Passport(root) {
  const stamps = Store.d.stamps;
  const count = () => ST.filter((s, i) => stamps[i]).length;
  root.innerHTML = `<div class="pass" data-page="cover">
    <div class="pass-tabs" role="tablist"><button data-p="cover">الغلاف</button><button data-p="data">صفحة البيانات</button><button data-p="s1">الأختام ١</button><button data-p="s2">الأختام ٢</button></div>
    <div class="pass-book">
      <section class="pp cover-pp" data-p="cover"><div class="pp-emblem">${ic('passport') || '<i class="emb"></i>'}</div><h3>جواز سفر المهاجر</h3><p>رحلة الأمان: من مكّة إلى الحبشة</p><div class="pp-chip"></div><div class="pp-seal">رحلة مكتملة</div><div class="pp-ribbons"></div></section>
      <section class="pp data-pp" data-p="data"><div class="pp-hd">صفحة البيانات</div>
        <div class="pp-data"><div class="pp-side"><div class="pp-photo"><img alt="الصورة الشخصية"></div><div class="pp-pick" role="radiogroup" aria-label="الجنس"><button data-k="yousef">ذكر</button><button data-k="maryam">أنثى</button></div></div>
          <dl><dt>الاسم</dt><dd><input class="pp-name" placeholder="اكتب اسمك" value="${Store.d.name || ''}"></dd><dt>الجنس</dt><dd class="pp-sex"></dd><dt>جهة السفر</dt><dd>الحبشة</dd><dt>سبب السفر</dt><dd>الفرار بالدين إلى مكانٍ آمن</dd><dt>زمن الرحلة</dt><dd>السنة الخامسة من البعثة</dd><dt>الأختام</dt><dd class="pp-count"></dd></dl></div>
        <div class="pp-mrz">جواز&gt;&gt;مهاجر&gt;&gt;مكة&gt;الحبشة&gt;المدينة&gt;&gt;&gt;&gt;&gt;&gt;</div></section>
      <section class="pp stamp-pp" data-p="s1"><div class="pp-hd">التأشيرات والأختام</div><div class="slots">${[0, 1, 2, 3].map(slot).join('')}</div><span class="pp-no">٢</span></section>
      <section class="pp stamp-pp" data-p="s2"><div class="pp-hd">التأشيرات والأختام</div><div class="slots">${[4, 5, 6].map(slot).join('')}</div><span class="pp-no">٣</span></section>
      <div class="stamp-hand"><img alt="" hidden><i class="rubber"><b></b><s></s><u></u></i></div></div></div>`;
  function slot(i) { return `<div class="slot" data-i="${i}"><span class="sl-lbl">${ST[i].short}</span><div class="ink">${stamps[i] ? stampSVG(i) : ''}</div></div>`; }
  const pass = $('.pass', root);
  const hand = pickImg('img/l3_hand.png'); if (hand) { const im = $('.stamp-hand img', root); im.src = hand; im.hidden = false; $('.rubber', root).remove(); }
  const show = (p) => { pass.dataset.page = p; $$('.pass-tabs button', root).forEach(b => b.classList.toggle('on', b.dataset.p === p)); $$('.pp', root).forEach(x => x.classList.toggle('on', x.dataset.p === p)); };
  const status = () => { const n = count(); $('.pp-count', root).textContent = `${AR(n)} من ${AR(ST.length)}`; pass.style.setProperty('--prog', n / ST.length); pass.classList.toggle('complete', n === ST.length); $('.pp-ribbons', root).innerHTML = ST.map((s, i) => stamps[i] ? `<i style="background:${s.ink}"></i>` : '').join(''); };
  const av = Store.d.seen.avatar || 'yousef'; const setAv = (k) => { const src = pickImg(`img/pp_${k}.png`, `img/${k}.png`); const im = $('.pp-photo img', root); if (src) im.src = src; Store.d.seen.avatar = k; Store.save(); $('.pp-sex', root).textContent = k === 'maryam' ? 'أنثى' : 'ذكر'; $$('.pp-pick button', root).forEach(b => b.classList.toggle('on', b.dataset.k === k)); };
  setAv(av); $$('.pp-pick button', root).forEach(b => b.onclick = () => setAv(b.dataset.k));
  $('.pp-name', root).oninput = (e) => { Store.d.name = e.target.value; Store.save(); };
  $$('.pass-tabs button', root).forEach(b => b.onclick = () => { show(b.dataset.p); SFX.page(); });
  show(count() ? 'data' : 'cover'); status();
  return {
    stamp(i, done) {
      show(i < 4 ? 's1' : 's2'); root.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const sl = $(`.slot[data-i="${i}"]`, root), H = $('.stamp-hand', root);
      setTimeout(() => {
        const br = $('.pass-book', root).getBoundingClientRect(), sr = sl.getBoundingClientRect();
        H.style.left = (sr.left - br.left + sr.width / 2) + 'px'; H.style.top = (sr.top - br.top + sr.height / 2) + 'px';
        H.className = 'stamp-hand go'; H.style.setProperty('--ink', ST[i].ink);
        setTimeout(() => { SFX.stamp(); $('.ink', sl).innerHTML = stampSVG(i); sl.classList.add('fresh'); $('.pass-book', root).classList.add('thump'); setTimeout(() => $('.pass-book', root).classList.remove('thump'), 300); }, REDUCED ? 0 : 820);
        setTimeout(() => { H.className = 'stamp-hand'; status(); done && done(); }, REDUCED ? 100 : 1700);
      }, REDUCED ? 0 : 650);
    }, status,
  };
}

function L3(P) {
  P.push({ id: 'l3-open', les: 3, section: 'الدرس ٣', title: 'الهجرة إلى الحبشة', tip: 'استعدّ للإبحار وجهّز جواز سفرك. اضغط «هيّا نبدأ».', pose: 'point', render: opener(3) });

  P.push({ id: 'l3-map', les: 3, section: 'الدرس ٣', title: 'رحلة الخريطة', tip: 'اضغط المحطة الذهبية التي فوقها «اضغط هنا» على الخريطة.', pose: 'point', render: (el) => {
    const stamps = Store.d.stamps;
    el.innerHTML = `${partTitle('compass', 'رحلةُ الأمان: من مكّة إلى الحبشة', 'الهدفان الأول والثاني: أحداث الهجرة، وسببها، وموقف النجاشي')}
      ${narr('l3_s0', 'هيّا نُبحر مع مريم ويوسف، لنتعرّف قصّة الهجرة إلى الحبشة. افتح كلّ محطة على الخريطة، وأجب عن سؤالها لتحصل على ختمها في جواز سفرك.')}
      <div class="voyage mt"><div class="map"><img class="mapbg" src="${pickImg('img/l3_map2.webp', 'img/l3_map.webp')}" alt="خريطة البحر الأحمر">
        <svg viewBox="0 0 1376 768" preserveAspectRatio="none" aria-hidden="true"><path class="route" d="M790,390 C740,410 700,440 660,470 S560,545 520,585"/><path class="route back" d="M520,585 C600,515 700,455 790,392"/><path class="route" d="M520,585 C555,450 640,330 735,255"/></svg>
        <div class="waves" aria-hidden="true"></div>
        <span class="place" style="left:66%;top:53%">مكّة المكرّمة</span><span class="place" style="left:62%;top:30%">المدينة المنوّرة</span><span class="place" style="left:24%;top:70%">الحبشة</span>
        <span class="place land" style="left:79%;top:43%">جزيرة العرب</span><span class="place land" style="left:15%;top:52%">قارّة أفريقيا</span><span class="place sea" style="left:44%;top:38%">البحر الأحمر</span>
        ${ST.map((s, i) => `<button class="station" data-i="${i}" style="left:${s.x}%;top:${s.y}%" aria-label="${s.title}"><span>${AR(i + 1)}</span></button>`).join('')}
        <div class="ship"><img src="${pickImg('img/l3_ship.png', 'img/ship.svg')}" alt="السفينة"></div></div>
        <div class="pass-holder"></div></div>
      <div id="afterMap"></div>`;
    const PS = Passport($('.pass-holder', el));
    const ship = $('.ship', el);
    const moveShip = (i) => { const s = ST[Math.max(0, i)]; const prevX = parseFloat(ship.style.left) || s.x; ship.classList.toggle('face-l', s.x < prevX); ship.style.left = s.x + '%'; ship.style.top = s.y + '%'; };
    const nextIdx = () => ST.findIndex((s, i) => !stamps[i]);
    const refresh = () => { const n = nextIdx(); $$('.station', el).forEach((b, i) => { b.classList.toggle('done', !!stamps[i]); b.classList.toggle('cur', i === n); b.classList.toggle('lock', n !== -1 && i > n); }); moveShip(n === -1 ? ST.length - 1 : Math.max(0, n - 1)); if (n === -1) afterMap(); };
    const modal = h(`<div class="modal" role="dialog" aria-modal="true"><div class="box"><button class="x" aria-label="إغلاق">×</button><div class="m-art"><img alt=""></div><div class="pad"></div></div></div>`); document.body.append(modal);
    const close = () => { modal.classList.remove('show'); Audio2.stop(); };
    $('.x', modal).onclick = close; modal.onclick = (e) => { if (e.target === modal) close(); };
    $$('.station', el).forEach(b => b.onclick = () => {
      const i = +b.dataset.i; if (b.classList.contains('lock')) { Qabas.say('أكمِل المحطة المضيئة أولًا.', 'point'); return; }
      const s = ST[i]; moveShip(i); const src = pickImg(...s.img); const im = $('.m-art img', modal); if (src) { im.src = src; im.hidden = false; } else im.hidden = true;
      const pad = $('.pad', modal); pad.innerHTML = `<h2>${s.title}</h2>${narr(s.a, s.t)}`; termify(pad);
      if (i === 1) pad.append(PackBundle());
      pad.append(s.q({ id: 'l3st' + (i + 1), kind: 'practice', tag: 'سؤال المحطة', onDone: () => { if (stamps[i]) return; stamps[i] = 1; Store.save(); setTimeout(() => { close(); PS.stamp(i, () => { toast(`حصلتَ على ختم محطة: ${s.n}`); refresh(); }); }, 1300); } }));
      if (stamps[i]) pad.append(h('<p class="center done-note">أنجزتَ هذه المحطة، وختمُها في جوازك.</p>'));
      modal.classList.add('show'); setTimeout(() => { const sb = $('.say', pad); if (sb) Audio2.play(A(s.a), { btn: sb }); }, 500);
    });
    function afterMap() {
      const box = $('#afterMap', el); if (box.childElementCount) return;
      box.append(h(`<div class="mt2">${partTitle('passport', 'اكتملت أختام جوازك!', 'الآن نتأكّد من تحقّق الهدفين الأول والثاني')}</div>`));
      box.append(Graded({ id: 'l3f1', obj: 1, objKey: 'l3o1', title: 'أرتّب أحداث الهجرة', levels: [
        { t: MCQ, q: 'كم مرّةً هاجر المسلمون إلى الحبشة؟', options: ['مرّتين', 'مرّة واحدة', 'ثلاث مرّات'], answer: 0,
          why: 'هاجر المسلمون إلى الحبشة مرّتين.', back: 'تتبّع المحطّات على الخريطة.' },
        { t: Order, q: 'رتّب الأحداث الثلاثة الأولى.', sub: 'اسحب البطاقة إلى مكانها، أو استخدم السهمين.', items: ['اشتدّ أذى الكفّار للمسلمين في مكّة', 'هاجر المسلمون إلى الحبشة أوّل مرّة', 'عادوا إلى مكّة بعد ثلاثة أشهر'],
          why: 'الأذى في مكّة ثم الهجرة الأولى ثم العودة بعد ثلاثة أشهر.', back: 'راجع المحطّات الثلاث الأولى.' },
        { t: SelfAssess, q: 'اكتب أحداث الهجرة إلى الحبشة مرتّبةً، مستخدمًا الكلمات: أوّلًا، ثمّ، وأخيرًا.', sub: 'اكتب إجابتك، ثم قارنها بنموذج الإجابة، وضع علامة على المعايير التي تحقّقت. يراجع المعلّم إجابتك.', model: 'أوّلًا: اشتدّ أذى الكفّار على المسلمين في مكّة. ثمّ هاجروا إلى الحبشة، وعادوا بعد ثلاثة أشهر، ثمّ هاجروا مرّةً ثانية. وأخيرًا: لحقوا بالرسول ﷺ في المدينة المنوّرة.', criteria: ['بدأتُ بسبب الهجرة: أذى الكفّار.', 'ذكرتُ الهجرتين الأولى والثانية بالترتيب.', 'ختمتُ باللحاق بالرسول ﷺ في المدينة.'], rows: 5 },
      ] }));
      box.append(Graded({ id: 'l3f2', obj: 2, objKey: 'l3o2', title: 'سبب الهجرة وموقف النجاشيّ', levels: [
        { t: MCQ, q: 'لماذا هاجر المسلمون إلى الحبشة؟', options: ['ليعبدوا ربّهم، ويتخلّصوا من أذى الكفّار', 'ليتاجروا ويجمعوا المال', 'ليتعلّموا لغةً جديدة'], answer: 0,
          wrongHints: { 1: 'تذكّر ما حدث للمسلمين في مكّة. هل كانوا يبحثون عن المال أم عن مكانٍ يأمنون فيه على دينهم؟', 2: 'راجع محطّة الإذن بالهجرة. ما الشيء الذي لم يستطع المسلمون فعله بأمان في مكّة؟' },
          why: 'هاجروا فرارًا بدينهم من أذى الكفّار.', back: 'راجع المحطّة الأولى.' },
        { t: Fill, q: 'أكمل العبارتين بسحب الكلمة المناسبة.', bank: ['أذى', 'أخلاقهم', 'أموالهم'],
          blankHints: ['تذكّر ما تعرّض له المسلمون في مكّة قبل هجرتهم.', 'فكّر فيما رآه النجاشيّ في تعامل المسلمين معه ومع أهل الحبشة.'],
          lines: ['هاجر المسلمون إلى الحبشة ليعبدوا ربّهم، ويتخلّصوا من [أذى] الكفّار.', 'أحبّ النجاشيُّ المسلمين لِما رأى من [أخلاقهم] الحسنة، فرفض أن يُعيدهم إلى قريش.'],
          why: 'سبب الهجرة: الفرار بالدين من أذى الكفّار • وموقف النجاشي: أكرمهم وحماهم لحسن أخلاقهم.', back: 'راجع المحطتين الأولى والسادسة.' },
        { t: SelfAssess, q: 'لماذا هاجر المسلمون إلى الحبشة؟ وكيف عاملهم النجاشيّ؟ ولماذا؟ اكتب إجابتك.', sub: 'اكتب إجابتك، ثم قارنها بنموذج الإجابة، وضع علامة على المعايير التي تحقّقت. يراجع المعلّم إجابتك.', model: 'هاجر المسلمون إلى الحبشة ليعبدوا ربّهم ويتخلّصوا من أذى الكفّار. وأكرمهم النجاشيّ وحماهم ورفض أن يُعيدهم إلى قريش، لِما رأى من أخلاقهم الحسنة.', criteria: ['ذكرتُ سبب الهجرة.', 'ذكرتُ كيف عاملهم النجاشيّ.', 'ذكرتُ سبب موقف النجاشيّ.'] },
      ] }));
      termify(box);
    }
    refresh();
  } });

  P.push({ id: 'l3-lessons', les: 3, section: 'الدرس ٣', title: 'خزانة العِبَر', tip: 'ماذا نتعلّم من هذه الرحلة؟', pose: 'think', render: (el) => {
    const L = [['shield', 'يجوز للمسلم الفرار بدينه إلى مكانٍ آمن.'], ['heart', 'الأخلاقُ الحميدة تُرغّب الناس في الإسلام.'], ['star', 'نقتدي برسول الله ﷺ وأصحابه في الصبر والثبات على الحقّ.']];
    el.innerHTML = `${partTitle('crown', 'خزانةُ العِبَر: ماذا نتعلّم من الهجرة؟', 'نتأمّل العِبَر المستفادة من الرحلة')}
      ${narr('l3_s8', 'ماذا نتعلّم من هذه الرحلة؟ هيّا نفتح خزانة العِبَر.')}
      <div class="lessons mt">${L.map(([i, t], k) => `<button class="lesson-gem" data-k="${k}">${ic(i, 'lg-ic')}<span class="lg-no">العبرة ${AR(k + 1)}</span><b>${t.replace('الثبات على الحقّ', '<span data-term="الثبات على الحق">الثبات على الحقّ</span>')}</b></button>`).join('')}</div>`;
    termify(el);
    $$('.lesson-gem', el).forEach(b => b.onclick = (e) => { if (!e.target.closest('[data-term]')) b.classList.add('open'); });
    el.append(TeacherCard({ id: 'l3-roles', title: 'مثّلوا الرحلة في دقيقتين', tag: 'نشاط جماعي • لعب أدوار',
      steps: ['توزّعوا الأدوار: راوٍ، ومهاجرون، والنجاشيّ، ورسولا قريش.', 'مثّلوا محطّات الرحلة بالترتيب الصحيح.', 'أظهروا في التمثيل أخلاق المسلمين الحسنة أمام النجاشيّ.', 'اختموا بالعبرة التي تعلّمتموها.'],
      note: 'لا يُمثَّل شخص النبيّ ﷺ في أيّ دور؛ يُذكر قوله على لسان الراوي فقط. امنح كلّ مجموعة ٥ دقائق للتحضير ودقيقتين للعرض، واطلب من بقيّة الطلاب أن يذكروا العبرة التي ظهرت في العرض.',
      criteria: ['عرضت المجموعة الأحداث بترتيب صحيح.', 'ذكرت سبب الهجرة بوضوح.', 'أبرزت أخلاق المسلمين وموقف النجاشيّ.', 'ختمت بعبرةٍ صحيحة من الهجرة.', 'تعاون جميع الأفراد والتزموا بالوقت.'] }));
    el.append(SelfAssess({ id: 'l3-lesson-reflection', obj: 3, objKey: 'l3o3', noStar: true,
      q: 'اكتب عبرةً واحدة تعلّمتها من الهجرة إلى الحبشة، واذكر موقفًا من الرحلة يدلّ عليها.',
      model: 'تعلّمتُ أن حسن الخُلُق يؤثّر في الآخرين. فقد رأى النجاشيّ أخلاق المسلمين الحسنة وأكرمهم، ورفض أن يعيدهم إلى قريش.',
      criteria: ['كتبتُ عبرةً من الرحلة.', 'ذكرتُ موقفًا يوضّح العبرة.'] }));
  } });

  P.push({ id: 'l3-sum', les: 3, section: 'الدرس ٣', title: 'التقويم الختامي', tip: 'سؤال واحد يلخّص الدرس.', pose: 'think', render: (el) => {
    el.innerHTML = partTitle('medal', 'التقويم الختامي', 'سؤال واحد يلخّص الدرس');
    el.append(Fill({ id: 'l3s', kind: 'summative', tag: 'سؤال واحد يلخّص الدرس',
      q: 'أكمل الفقرة التي تلخّص درس الهجرة إلى الحبشة بسحب الكلمة المناسبة إلى كلّ فراغ.', sub: 'في الكلمات كلمةٌ زائدة لا مكان لها.',
      bank: ['أذى', 'الحبشة', 'النجاشيّ', 'أخلاقهم', 'تُرغّب', 'الشام'],
      blankHints: ['ما الذي اشتدّ على المسلمين في مكّة ودفعهم للرحيل؟', 'تتبّع السفينة على الخريطة. إلى أيّ بلاد وصلت؟', 'ابحث عن لقب الملك الذي حمى المهاجرين.', 'ما الصفات الحسنة التي رآها الملك في المسلمين؟', 'افتح خزانة العِبَر. كيف تؤثّر الأخلاق الحسنة في الآخرين؟'],
      lines: ['اشتدّ [أذى] الكفّار على المسلمين في مكّة، فهاجروا إلى [الحبشة] مرّتين.', 'وأكرمهم [النجاشيّ] ورفض أن يُعيدهم إلى قريش، لِما رأى من [أخلاقهم] الحسنة.', 'ونتعلّم أنّ الأخلاق الحميدة [تُرغّب] الناس في الإسلام.'],
      why: 'سبب الهجرة: أذى الكفّار • هاجروا إلى الحبشة مرّتين • أكرمهم النجاشيّ لأخلاقهم • والأخلاق الحميدة تُرغّب في الإسلام.',
      back: 'راجع محطّات الخريطة وخزانة العِبَر، ثم حاول مرّة أخرى.' }));
  } });

  P.push({ id: 'l3-enrich', les: 3, section: 'الدرس ٣', title: 'بطاقة بريدية من الحبشة', tip: 'اكتب بطاقة إلى أهلك في مكّة.', pose: 'cheer', render: (el) => {
    const pics = ST.map(s => pickImg(...s.img)).filter((v, i, a) => v && a.indexOf(v) === i).slice(0, 3);
    el.innerHTML = `${partTitle('write', 'نشاطٌ إثرائيّ: بطاقةٌ بريديّة من الحبشة', 'تخيّل أنك أحد المهاجرين، واكتب إلى أهلك في مكّة')}
      <div class="postcard-wrap"><div class="postcard"><div class="pc-pic"><img id="pcImg" src="${pics[0] || ''}" alt=""></div>
        <div class="pc-back"><div class="pc-stamp">${stampSVG(2)}</div><div class="pc-to">إلى: أهلي الأحبّة في مكّة المكرّمة</div><div class="pc-lines" id="pcTxt">اكتب رسالتك في المربّع أدناه…</div></div></div>
        <div class="pc-pick">${pics.map((p, i) => `<button class="${i ? '' : 'on'}" data-s="${p}"><img src="${p}" alt=""></button>`).join('')}</div></div>`;
    $$('.pc-pick button', el).forEach(b => b.onclick = () => { $$('.pc-pick button', el).forEach(x => x.classList.remove('on')); b.classList.add('on'); $('#pcImg', el).src = b.dataset.s; });
    const sa = SelfAssess({ id: 'l3e', kind: 'enrich', q: 'رسالتي على البطاقة البريدية:', sub: 'اكتب لأهلك: كيف وصلت؟ وكيف عاملكم النجاشيّ؟ وما الخُلق الذي ستتعامل به مع أهل الحبشة؟', ph: 'السلام عليكم يا أهلي الأحبّة…', minWords: 12, rows: 5,
      model: 'السلام عليكم يا أهلي الأحبّة، وصلنا إلى الحبشة بعد أن اشتدّ علينا الأذى في مكّة، وجئنا لنعبد الله بأمان. استقبلنا الملك الصالح النجاشيّ وأكرمنا، ورفض أن يُعيدنا إلى قريش لأنّه رأى أخلاقنا الحسنة. وسأكون صادقًا أمينًا مع أهل الحبشة، حتى يحبّوا الإسلام.',
      criteria: ['ذكرتُ سبب الهجرة (الفرار بالدين من الأذى).', 'ذكرتُ موقف النجاشيّ وأنه أكرم المسلمين.', 'ذكرتُ خُلقًا حسنًا سأتعامل به.', 'كتبتُ بأسلوب رسالة: تحيّة وختام.'] });
    el.append(sa); const ta = $('textarea', sa); const upd = () => $('#pcTxt', el).textContent = ta.value || 'اكتب رسالتك في المربّع أدناه…'; ta.addEventListener('input', upd); upd();
    el.append(h(`<div class="row mt" style="justify-content:center"><button class="btn ghost" onclick="window.print()">${ic('print')}اطبع البطاقة</button></div>`));
  } });
}
