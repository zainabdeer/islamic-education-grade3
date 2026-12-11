/* الحقيبة الرقمية للتربية الإسلامية — المحتوى والصفحات */
'use strict';

/* ===== كشّاف المصطلحات ===== */
const GLOSSARY = [
  { t: 'الإيمان', d: 'أن نؤمن بقلوبنا، ونقول بألسنتنا ما نؤمن به، ويظهر إيماننا في أعمالنا.', l: 'أُحبُّ الرسولَ ﷺ' },
  { t: 'كمال الإيمان', d: 'أن يكونَ إيمانُ المسلم تامًّا، ومن علاماته أن يكون الرسولُ ﷺ أحبَّ إليه من الناس جميعًا.', l: 'أُحبُّ الرسولَ ﷺ' },
  { t: 'الصحابة', d: 'مَن لَقُوا النبيَّ ﷺ مؤمنين به، وماتوا على الإسلام، رضي الله عنهم.', l: 'أُحبُّ الرسولَ ﷺ' },
  { t: 'السُّنّة', d: 'ما قاله النبيّ ﷺ أو فعله أو وافق عليه.', l: 'أُحبُّ الرسولَ ﷺ' },
  { t: 'الصِّدِّيق', d: 'لقبُ أبي بكرٍ رضي الله عنه؛ لكثرة تصديقه للنبيّ ﷺ.', l: 'أُحبُّ الرسولَ ﷺ' },
  { t: 'الزهراء', d: 'لقبُ فاطمةَ بنتِ رسول الله ﷺ ورضي الله عنها.', l: 'أُحبُّ الرسولَ ﷺ' },
  { t: 'يَفْدونه بأرواحهم', d: 'يُقدّمون أنفسَهم لحمايته ﷺ من كلّ أذى.', l: 'أُحبُّ الرسولَ ﷺ' },
  { t: 'سبب النزول', d: 'الحادثةُ التي نزلت الآياتُ أو السورةُ بسببها.', l: 'سورة المسد' },
  { t: 'الصَّفا', d: 'جبلٌ صغير قريب من الكعبة في مكة المكرّمة.', l: 'سورة المسد' },
  { t: 'نذير', d: 'مَن يُحذّر الناسَ من خطرٍ أو عذابٍ قادم.', l: 'سورة المسد' },
  { t: 'تبّت', d: 'هلكت، أو خسرت.', l: 'سورة المسد' },
  { t: 'ما أغنى عنه', d: 'ما دفع العذابَ عنه.', l: 'سورة المسد' },
  { t: 'سيصلى نارًا', d: 'سيدخلها، أو يُقاسي حرّها.', l: 'سورة المسد' },
  { t: 'جيدها', d: 'عُنُقُها.', l: 'سورة المسد' },
  { t: 'مسد', d: 'ليف، وهو ممّا يُفتَلُ قويًّا من الحبال.', l: 'سورة المسد' },
  { t: 'الجِوار', d: 'السَّكَنُ بالقرب من الآخرين، والجارُ هو مَن يسكن بجوارك.', l: 'سورة المسد' },
  { t: 'الهجرة', d: 'الفِرارُ بالدّين من مكانٍ إلى مكانٍ آخرَ آمن.', l: 'الهجرة إلى الحبشة' },
  { t: 'الحبشة', d: 'بلادٌ تقع في قارّة أفريقيا، هاجر إليها المسلمون مرتين.', l: 'الهجرة إلى الحبشة' },
  { t: 'النجاشي', d: 'ملكُ الحبشة الصالح، الذي سمح للمسلمين أن يعيشوا في بلاده بأمنٍ وسلام.', l: 'الهجرة إلى الحبشة' },
  { t: 'معزَّزين مكرَّمين', d: 'محترَمين، يعيشون في عزّةٍ وكرامة.', l: 'الهجرة إلى الحبشة' },
  { t: 'الأخلاق الحميدة', d: 'الصفاتُ الحسنةُ في الإنسان، مثل: الصدق والأمانة والرحمة.', l: 'الهجرة إلى الحبشة' },
  { t: 'الثبات على الحق', d: 'الاستمرارُ على الدين الصحيح وعدمُ تركه مهما اشتدّ الأذى.', l: 'الهجرة إلى الحبشة' },
  { t: 'تقدير الكبير', d: 'احترامُ مَن هو أكبرُ منّا سِنًّا، ومعاملتُه بأدبٍ ولطف.', l: 'تقدير الكبير' },
  { t: 'يُوقّر', d: 'يحترمُ ويُعظّمُ ويُقدِّر.', l: 'تقدير الكبير' },
  { t: 'يبادره بالسلام', d: 'يسبقه بإلقاء السلام عليه.', l: 'تقدير الكبير' },
  { t: 'المجلس', d: 'المكانُ الذي يجلس فيه الناسُ للحديث واستقبال الضيوف.', l: 'تقدير الكبير' },
];
const T = (word, term) => `<span data-term="${term || word}">${word}</span>`;
const SAW = 'ﷺ';

/* ===== الدروس والأهداف (الأهداف القابلة للقياس) ===== */
const LESSONS = {
  1: { title: 'أُحِبُّ الرسولَ ﷺ', domain: 'المجال الأول: العقيدة', mode: 'أبواب المحبّة: جولة في المسجد النبويّ', ic: 'mosque', img: ['img/l1_cover.webp', 'img/l1_mosque.webp'], first: 'l1-open', tone: 'coral',
    obj: ['أن يذكرَ التلميذُ سببين لمحبّة الرسول ﷺ، ويستدلَّ بالحديث الشريف على وجوب محبّته.', 'أن يذكرَ التلميذُ مظهرين من مظاهر محبّة الصحابة للرسول ﷺ.', 'أن يقترحَ التلميذُ ثلاثة أعمالٍ تُعبّر عن محبّته للرسول ﷺ ويمكنه تطبيقها في أسبوعه.'] },
  2: { title: 'سُورةُ المَسَد', domain: 'المجال الثاني: السيرة النبوية', mode: 'كتابٌ قصصيّ مصوّر ومِحراب التلاوة', ic: 'quran', img: ['img/l2_cover.webp', 'img/l2_p4.webp'], first: 'l2-open', tone: 'honey',
    obj: ['أن يشرحَ التلميذُ سببَ نزول سورة المسد في جملتين أو ثلاث.', 'أن يتلوَ التلميذُ آياتِ سورة المسد الخمس من حفظه، مراعيًا صحّة النطق والوقف عند نهايات الآيات.', 'أن يفسّرَ التلميذُ ثلاث مفرداتٍ من سورة المسد، ويلخّصَ معناها العامّ بجملةٍ من صياغته.'] },
  3: { title: 'الهِجْرةُ إلى الحَبَشة', domain: 'المجال الثاني: السيرة النبوية', mode: 'رحلةٌ على الخريطة وجواز سفر المهاجر', ic: 'ship', img: ['img/l3_cover.webp', 'img/l3_st5.webp'], first: 'l3-open', tone: 'sage',
    obj: ['أن يرتّبَ التلميذُ الأحداثَ الرئيسة للهجرة إلى الحبشة وفق تسلسلها الزمني.', 'أن يذكرَ التلميذُ سببَ الهجرة إلى الحبشة ويصفَ موقفَ النجاشيّ من المسلمين.'] },
  4: { title: 'تقديرُ الكبير', domain: 'المجال الثالث: الأخلاق والتهذيب', mode: 'مسرح الدُّمى', ic: 'theatre', img: ['img/l4_cover.webp', 'img/l4_stage.webp'], first: 'l4-open', tone: 'slate',
    obj: ['أن يعدّدَ التلميذُ ثلاثةَ مظاهرَ لتقدير الكبير.', 'أن يميّزَ التلميذُ بين التصرّف الصحيح والخاطئ في مواقف مصوّرة من مسرح الدُّمى.', 'أن يُسمّعَ التلميذُ حديثَ توقير الكبير من حفظه، ويطبّقَ معناه في موقف يوميّ.'] },
};
const limg = (n) => pickImg(...LESSONS[n].img);
function objBlock(n) { return `<ol class="objectives">${LESSONS[n].obj.map((o, i) => `<li class="obj ${Store.d.obj['l' + n + 'o' + (i + 1)] ? 'ok' : ''}" data-obj="l${n}o${i + 1}"><span class="n">${AR(i + 1)}</span><span class="t">${o}</span><span class="done" aria-label="تحقّق"></span></li>`).join('')}</ol>`; }
function partTitle(icn, t, sub = '') { const i = ic(icn); return `<div class="part-title">${i ? `<span class="ic">${i}</span>` : ''}<div><h2>${t}</h2>${sub ? `<small>${sub}</small>` : ''}</div></div>`; }
function narr(id, text, extra = '') { return `<div class="narr">${id ? sayBtn(id, 'big') : ''}<div><p class="story-text">${text}</p>${extra}</div></div>`; }
function objMark(n, k) { return `<div class="obj-mark"><span>الهدف ${AR(k)}</span>${LESSONS[n].obj[k - 1]}</div>`; }
function opener(n) {
  return (el) => {
    const L = LESSONS[n];
    el.innerHTML = `<div class="chapter tone-${L.tone}">
      <div class="ch-art">${limg(n) ? `<img src="${limg(n)}" alt="">` : ''}<span class="ch-no"><small>الدرس</small>${AR(n)}</span></div>
      <div class="ch-text"><span class="chip ${L.tone}">${L.domain}</span><h1>${L.title}</h1><p class="lead">${L.mode}</p>
        <h3 class="mt">${ic('target')}ماذا سأتعلّم في هذا الدرس؟</h3>${objBlock(n)}
        <div class="path"><span>أثناء الدرس: تقويم تكوينيّ</span><span>في النهاية: تحدٍّ ختاميّ واحد</span><span>ثمّ: نشاطٌ إثرائيّ إبداعيّ</span></div>
        <div class="row mt"><button class="btn primary" onclick="next()">هيّا نبدأ <span class="arr">←</span></button></div></div></div>`;
  };
}

/* ======================================================================= */
function buildPages() {
  const P = [];
  /* ---------- الغلاف ---------- */
  P.push({ id: 'cover', title: 'الغلاف', full: true, cls: 'cover-page hero-page', render: (el) => {
    el.innerHTML = `<div class="hero">
      <img class="hero-bg wide" src="img/cover_hero.webp" alt="مريم ويوسف وقَبَس على كتابٍ مفتوح تخرج منه مشاهد الدروس">
      <img class="hero-bg tall" src="img/cover_B.webp" alt="">
      <div class="hero-txt">
        <span class="hero-kicker">حقيبةٌ تعليميّة رقميّة تفاعليّة</span>
        <h1 class="hero-title">التربية الإسلامية</h1>
        <div class="hero-grade">الصف الثالث الابتدائي<i></i>الفصل الدراسي الأول</div>
        <p class="hero-lead">أربعة دروس نتعلّم فيها محبّة رسولنا ﷺ، ونتلو سورة المسد، ونُبحر مع المهاجرين إلى الحبشة، ونتعلّم تقدير الكبير.</p>
        <button class="btn honey hero-open" onclick="next()">افتح الموقع <span class="arr">←</span></button>
      </div>
      <div class="hero-credits">
        <div><span>إعداد الطالبة</span><b>زينب عامر علي البقالي</b><small>الرقم الجامعي: ٢٠٢٢٠٩٦٧٠</small></div>
        <div><span>إشراف</span><b>د. مهند مصطفى</b><small>مقرر TCIS416</small></div>
        <div><span>كلية محمد جابر الأنصاري للمعلمين</span><b>جامعة البحرين</b><small>الفصل الدراسي الأول</small></div>
      </div></div>`;
  } });
  /* ---------- الترحيب ---------- */
  P.push({ id: 'welcome', title: 'مرحبًا بك', tip: 'اضغط زرّ الصوت لتسمعني، ثم اقرأ كيف تستخدم الموقع واضغط التالي.', pose: 'wave', render: (el) => {
    /* كلّ تعليمة: شكل الزرّ كما يظهر في الموقع + ماذا يفعل */
    const guide = [
      [`<span class="say">${ic('sound') || '<i class="bars"><b></b><b></b><b></b></i>'}</span>`, 'أستمع', 'أضغط زرّ الصوت لأسمع الراوي، وأضغطه مرّة أخرى لأوقفه.'],
      ['<span class="btn primary small">تحقّق من إجابتي</span>', 'أتحقّق', 'بعد كلّ نشاط أضغط هذا الزرّ لأعرف هل إجابتي صحيحة.'],
      ['<span class="btn ghost small">حاول مرة أخرى</span>', 'أستفيد من التلميح', 'إذا أخطأتُ، أقرأ التلميح، ثم أضغط <strong>حاول مرة أخرى</strong>.'],
      [`<span class="tb-btn stars-pill">${ic('star') || '<i class="star-css"></i>'}<b>٣</b></span>`, 'أجمع النجوم', 'أحصل على نجمة عن كلّ نشاط أُنجزه إنجازًا صحيحًا.'],
      ['<span class="term">الهِجْرة</span>', 'أعرف المعنى', 'الكلمة الملوّنة التي تحتها نقاط أضغطها فيظهر معناها.'],
      ['<span class="g-nav"><span class="nav-btn prev"><span class="arr">→</span></span><span class="nav-btn next"><span class="arr">←</span></span></span>', 'أقلّب الصفحات', 'زرّا التالي والسابق في الأسفل، أو أسهم لوحة المفاتيح.'],
      [`<span class="tb-btn">${ic('toc')}<span>فهرس الحقيبة</span></span>`, 'أنتقل إلى درس', 'من فهرس الحقيبة في الأعلى أختار أيّ درس أريده.'],
      [`<img class="g-lantern" src="${LANTERN('point')}" alt="">`, 'قَبَس يرشدني', 'أضغطه ليكلّمني، وأسحبه إلى أيّ طرفٍ من الشاشة.']];
    el.innerHTML = `<div class="welcome"><div class="wl-lantern"><img src="${LANTERN('wave')}" alt="قَبَس"></div>
      <div><h1>أهلًا بك يا صديقي</h1>
      ${narr('a_welcome', 'أنا <b>قَبَس</b>، الفانوس الصغير، وسأرافقك مع <b>مريم</b> و<b>يوسف</b> في رحلةٍ جميلة، نتعلّم فيها محبّةَ رسولِنا محمّدٍ ﷺ، ونسمع قصصًا من سيرته، ونتخلّق بأخلاقه.')}
      <div class="kids">${has('img/maryam.png') ? '<img src="img/maryam.png" alt="مريم">' : ''}${has('img/yousef.png') ? '<img src="img/yousef.png" alt="يوسف">' : ''}</div></div></div>
      <section class="card tint-honey mt2" aria-labelledby="unitJourney">
        <h2 id="unitJourney">مقدّمة الوحدة: قَبَسٌ من هَدْيِهِ ﷺ</h2>
        <p>نبدأ بمحبّة رسول الله ﷺ، ثم نقرأ سورة المسد ونتعرّف كيف صبر على الأذى. وفي رحلة الهجرة إلى الحبشة نرى كيف صبر أصحابُه وحافظوا على أخلاقهم. ونختم بتطبيق ما تعلّمناه في موقف قريب من حياتنا: كيف نُقدّر الكبير؟</p>
      </section>
      <section class="howto mt2"><h3>${ic('hint')}كيف أستخدم الموقع؟</h3>
      <ol class="howto-list">${guide.map(([demo, t, d], k) => `<li class="ht-row" style="--k:${k}"><span class="ht-demo" aria-hidden="true">${demo}</span><span class="ht-txt"><strong>${t}</strong><span>${d}</span></span></li>`).join('')}</ol></section>`;
  } });
  /* ---------- الفهرس ---------- */
  P.push({ id: 'toc', title: 'فهرس الحقيبة', tip: 'اختر الدرس الذي تريد أن تبدأ به.', pose: 'point', render: (el) => {
    const prog = (n) => { const ids = ACT_IDS[n]; const d = ids.filter(i => Store.d.stars[i]).length; return Math.round(100 * d / ids.length); };
    el.innerHTML = `<div class="section-head"><h1>فهرس الحقيبة</h1><span class="chip">٤ دروس • ٣ مجالات</span></div>
      <p class="lead">اضغط على أيّ درس للانتقال إليه. يمتلئ الشريط كلّما أنجزتَ أنشطة الدرس.</p>
      <div class="toc-grid">${[1, 2, 3, 4].map(n => { const L = LESSONS[n]; return `
        <button class="toc-card tone-${L.tone}" onclick="go('${L.first}')"><div class="ph" ${limg(n) ? `style="background-image:url('${limg(n)}')"` : ''}><span class="num">${AR(n)}</span></div>
          <div class="body"><span class="chip ${L.tone}">${L.domain}</span><h3>${L.title}</h3><div class="mode">${L.mode}</div>
          <div class="prog" aria-label="نسبة الإنجاز"><i style="width:${prog(n)}%"></i></div></div></button>`; }).join('')}</div>
      <div class="toc-extra"><button class="btn ghost" onclick="go('welcome', -1)">${ic('book')}مقدّمة الوحدة</button><button class="btn ghost" onclick="go('finale')">${ic('medal')}الخاتمة وشهادة الإتمام</button><button class="btn ghost" onclick="go('glossary')">${ic('glossary')}كشّاف المصطلحات</button><button class="btn ghost" onclick="go('refs')">${ic('toc')}المصادر والمراجع</button></div>`;
  } });

  L1(P); L2(P); L3(P); L4(P);

  /* ---------- الخاتمة ---------- */
  P.push({ id: 'finale', title: 'الخاتمة', tip: 'اكتب اسمك لتحصل على شهادتك.', pose: 'cheer', render: (el) => {
    const s = totalStars();
    el.innerHTML = `<h1>ختامُ الرحلة: ماذا تعلّمتُ؟</h1>
      <div class="sum-grid mt">
        <div class="sum-card tone-coral">${ic('heart')}<h3>أُحبُّ الرسولَ ${SAW}</h3><p>حبُّ الرسول ${SAW} واجبٌ ومن كمال الإيمان، وأعبّر عنه بالصلاة عليه، واتّباع سنّته، والاقتداء بأخلاقه.</p></div>
        <div class="sum-card tone-honey">${ic('quran')}<h3>سورة المسد</h3><p>نزلت في أبي لهب الذي آذى النبيَّ ${SAW}، فصبر النبيّ ${SAW}، وكانت عاقبةُ المعادي الخسارةَ والنار.</p></div>
        <div class="sum-card tone-sage">${ic('ship')}<h3>الهجرة إلى الحبشة</h3><p>هاجر المسلمون مرّتين فرارًا بدينهم، فأكرمهم النجاشيّ لحسن أخلاقهم، وتعلّمنا الصبر والثبات على الحقّ.</p></div>
        <div class="sum-card tone-slate">${ic('theatre')}<h3>تقدير الكبير</h3><p>أبادر الكبيرَ بالسلام، وأدعوه بأحبّ الأسماء، ولا أرفع صوتي عليه، وأقوم ليجلس، وأستمع إليه.</p></div></div>
      ${Object.values(ACT_IDS).every(ids => ids.every(id => Store.d.stars[id])) ? `<div class="cert mt2"><div class="cert-seal">${ic('medal')}</div><h2>شهادة إتمام الحقيبة</h2>
        <p>تُمنح هذه الشهادة للطالب / الطالبة</p><input id="certName" placeholder="اكتب اسمك هنا" value="${Store.d.name || ''}">
        <p class="mt">لإتمامه دروسَ التربية الإسلامية للصفّ الثالث (الفصل الأول)، وجمعه <b id="certStars">${AR(s)}</b> نجمة.</p>
        <p class="cert-h">قال رسول الله ${SAW}: ليس منّا مَن لم يرحمْ صغيرَنا ويُوقّرْ كبيرَنا.</p>
        <div class="row" style="justify-content:center"><button class="btn honey" onclick="window.print()">${ic('print')}اطبع الشهادة</button><button class="btn ghost" onclick="go('toc')">العودة إلى الفهرس</button></div></div>` : `<div class="card mt2"><strong>شهادة الإتمام</strong><p>أكمل أنشطة الدروس الأربعة لفتح شهادتك.</p><button class="btn ghost" onclick="go('toc')">فهرس الحقيبة</button></div>`}`;
    const inp = $('#certName', el); if (inp) inp.oninput = () => { Store.d.name = inp.value; Store.save(); };
    if (s >= 10) setTimeout(confetti, 700);
  } });
  /* ---------- الكشّاف ---------- */
  P.push({ id: 'glossary', title: 'كشّاف المصطلحات', render: (el) => {
    el.innerHTML = `<h1>كشّاف المصطلحات</h1><p class="lead">أهمّ المصطلحات الواردة في الحقيبة مرتّبةً حسب الدروس، مع تعريفٍ موجز لكلٍّ منها.</p>
      <input class="gloss-search" placeholder="ابحث عن مصطلح…" aria-label="ابحث عن مصطلح"><div class="gloss"></div>`;
    const box = $('.gloss', el); const draw = (q = '') => { box.innerHTML = GLOSSARY.filter(g => !q || g.t.includes(q) || g.d.includes(q)).map(g => `<div class="gl"><b>${g.t}</b>${g.d}<small>درس: ${g.l}</small></div>`).join('') || '<p>لا توجد نتائج.</p>'; };
    draw(); $('.gloss-search', el).oninput = (e) => draw(e.target.value.trim());
  } });
  /* ---------- المصادر ---------- */
  P.push({ id: 'refs', title: 'المصادر والمراجع', render: (el) => {
    el.innerHTML = `<h1>المصادر والمراجع</h1><p class="lead">وُثّقت المراجع وفق نظام APA (الإصدار السابع)، ورُتّبت هجائيًّا.</p><div class="card"><ol class="refs apa">
      <li>القرآن الكريم. رواية حفص عن عاصم.</li>
      <li>ابن كثير، إ. ع. (١٩٩٩). <i>تفسير القرآن العظيم</i> (س. م. سلامة، محقّق؛ ط. ٢). دار طيبة.</li>
      <li>ابن هشام، ع. م. (١٩٥٥). <i>السيرة النبوية</i> (م. السقا، إ. الأبياري، وع. شلبي، محقّقون؛ ط. ٢). شركة مكتبة ومطبعة مصطفى البابي الحلبي.</li>
      <li>الألباني، م. ن. (١٩٩٥). <i>سلسلة الأحاديث الصحيحة وشيء من فقهها وفوائدها</i>. مكتبة المعارف.</li>
      <li>البخاري، م. إ. (١٤٢٢هـ). <i>صحيح البخاري</i> (م. ز. الناصر، محقّق). دار طوق النجاة.</li>
      <li>الترمذي، م. ع. (١٩٧٥). <i>سنن الترمذي</i> (أ. م. شاكر وآخرون، محقّقون؛ ط. ٢). شركة مكتبة ومطبعة مصطفى البابي الحلبي.</li>
      <li>الدوسري، ي. [القرآن الكريم]. (٢٠٢٥، ٨ أكتوبر). <i>وأنذر عشيرتك الأقربين، واخفض جناحك لمن اتبعك من المؤمنين</i> [فيديو]. يوتيوب. <span class="url">https://youtu.be/X1wEooPHgeg</span></li>
      <li>الكردي، ب. ق. [Peshawa Qadir Al-Kurdi]. (٢٠٢٢، ٣ أبريل). <i>سورة المسد كاملة</i> [فيديو]. يوتيوب. <span class="url">https://youtu.be/S2-vPCPeirg</span></li>
      <li>وزارة التربية والتعليم. (٢٠١٥). <i>التربية الإسلامية: الصف الثالث الابتدائي، الجزء الأول</i> (ط. ١). مملكة البحرين.</li>
      <li>ElevenLabs. (٢٠٢٦). <i>ElevenLabs</i> [أداة ذكاء اصطناعي لتحويل النصّ إلى كلام]. <span class="url">https://elevenlabs.io</span></li>
      <li>Google. (٢٠٢٦). <i>Gemini</i> [نموذج ذكاء اصطناعي توليدي]. <span class="url">https://gemini.google.com</span></li></ol></div>
      <div class="card mt tint-honey"><h3>بيان الاستعانة بالذكاء الاصطناعي</h3><p>تمّت الاستعانة بالذكاء الاصطناعي في توليد الصور والأصوات في هذه الحقيبة: الرسوم التوضيحية والأيقونات ووضعيّات دمى المسرح مولَّدة بأداة Gemini، مع الالتزام بعدم تجسيد النبيّ ${SAW} بأيّ صورة أو هيئة. وصوت الراوي والشخصيات، ونطق كلمتَي <span class="q-inline">وَتَبَّ</span> و<span class="q-inline">وَٱمْرَأَتُهُۥ</span> في نشاط التكرار، مولَّدة بأداة ElevenLabs. أمّا تلاوة سورة المسد (ومنها كلمة <span class="q-inline">جِيدِهَا</span> في نشاط التكرار) وآية <span class="q-inline">﴿وَأَنذِرْ عَشِيرَتَكَ ٱلْأَقْرَبِينَ﴾</span> فبصوت القارئين الموثَّقين أعلاه.</p></div>`;
  } });
  return P;
}
const COVER_V = 'B'; /* تصميم الغلاف المختار */
const ACT_IDS = { 1: ['l1f1', 'l1f2', 'l1f3', 'l1color', 'l1s', 'l1e'], 2: ['l2f1', 'l2f2', 'l2f3', 'l2s', 'l2e'], 3: ['l3f1', 'l3f2', 'l3s', 'l3e'], 4: ['l4f1', 'l4f2', 'l4f3', 'l4s', 'l4e'] };
