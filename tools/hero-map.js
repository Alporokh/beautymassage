/* ============================================================
   Homepage hero: "What is bothering you today?"
   A photo with dots (face / body). Each point leads to one treatment.
   Names, times and prices come from content.js by position in the Czech
   list, so a price change there follows here after a rebuild.
   Used by tools/render-home.js. Styles: hero.css, behaviour: hero.js.
   ============================================================ */

const { SUMMARY } = require('./reviews.js');

const UI = {
  cs: {
    sub: 'Řekněte nám, co vás trápí, a masáž vybereme podle toho, co vaše tělo právě potřebuje.',
    who: 'Masíruje vás Liudmyla', whoMore: 'více než 10 let zkušeností.',
    q: 'Co vás dnes trápí?', face: 'Obličej', body: 'Tělo',
    tabs: 'Obličej nebo tělo', pick: 'Vyberte, co vás trápí', book: 'Objednat',
    back: 'Masáž zad a šíje'
  },
  en: {
    sub: 'Tell us what is bothering you, and we will choose the massage your body needs right now.',
    who: 'Your therapist is Liudmyla', whoMore: 'over 10 years of experience.',
    q: 'What’s bothering you today?', face: 'Face', body: 'Body',
    tabs: 'Face or body', pick: 'Choose what is bothering you', book: 'Book',
    back: 'Back and neck massage'
  },
  ru: {
    sub: 'Расскажите, что вас беспокоит, и мы подберём массаж, который сейчас нужен вашему телу.',
    who: 'Массаж делает Людмила', whoMore: 'опыт более 10 лет.',
    q: 'Что вас сегодня беспокоит?', face: 'Лицо', body: 'Тело',
    tabs: 'Лицо или тело', pick: 'Выберите, что вас беспокоит', book: 'Записаться',
    back: 'Массаж спины и шеи'
  }
};

/* at: dot position on the photo, in % of its width and height (null = button
   without a dot). turned: the same spot once the head is turned to the side.
   treat: treatment name in the Czech price list.
   title: optional key in UI, shown instead of the price-list name. */
const POINTS = {
  face: {
    first: 1, jaw: 3,
    items: [
      { at: [65, 30], turned: [61.6, 27.5], treat: 'Masáž hlavy',
        cs: ['Těžká hlava', 'Uvolňuje nervový systém a snižuje stres.'],
        en: ['Heavy head', 'Relaxes the nervous system and lowers stress.'],
        ru: ['Тяжёлая голова', 'Расслабляет нервную систему и снижает стресс.'] },
      { at: [61.8, 42.6], turned: [60.4, 38], treat: 'Lymfatická masáž obličeje',
        cs: ['Otoky pod očima', 'Velmi jemná lymfodrenáž, která odvede otoky a zmenší váčky pod očima.'],
        en: ['Puffy eyes', 'Very gentle drainage that clears puffiness and reduces under-eye bags.'],
        ru: ['Отёки у глаз', 'Очень мягкий дренаж, который убирает отёки и уменьшает мешки под глазами.'] },
      { at: [70, 46.5], turned: [62.6, 43], treat: 'Liftingová masáž',
        cs: ['Unavená pleť', 'Dodává obličeji lehčí, vypnutější vzhled.'],
        en: ['Tired skin', 'Gives the face a lighter, more lifted appearance.'],
        ru: ['Усталая кожа', 'Придаёт лицу более лёгкий, подтянутый вид.'] },
      { at: [59.6, 53.5], turned: [64.8, 49.5], treat: 'Bukální masáž',
        cs: ['Ztuhlá čelist', 'Pomáhá uvolnit napětí svalů obličeje, zvenčí i přes ústní dutinu.'],
        en: ['Tight jaw', 'Helps relieve facial muscle tension, from the outside and through the mouth.'],
        ru: ['Зажатая челюсть', 'Помогает снять напряжение мышц лица, снаружи и через ротовую полость.'] },
      { at: [67, 75], turned: [66.3, 72], treat: 'Masáž krku, dekoltu a rukou',
        cs: ['Krk a dekolt', 'Zlepšuje prokrvení a uvolňuje svaly krku a hrudníku.'],
        en: ['Neck and décolleté', 'Improves circulation and relaxes the muscles of the neck and chest.'],
        ru: ['Шея и декольте', 'Улучшает кровоток и расслабляет мышцы шеи и груди.'] }
    ]
  },
  body: {
    first: 2, jaw: -1,
    items: [
      { at: [76, 27], treat: 'Aroma masáž',
        cs: ['Potřebuji vypnout', 'Klasické techniky s esenciálními oleji. Hluboce uvolňuje a snižuje stres.'],
        en: ['I need to switch off', 'Classic techniques with essential oils. Deeply relaxing, lowers stress.'],
        ru: ['Хочу расслабиться', 'Классические техники с эфирными маслами. Глубоко расслабляет и снижает стресс.'] },
      { at: [67, 43.5], treat: 'Masáž zad', title: 'back',
        cs: ['Ztuhlá šíje a ramena', 'Cílená masáž šíje, ramen a místa mezi lopatkami.'],
        en: ['Stiff neck and shoulders', 'Targeted massage of the neck, shoulders and the area between the shoulder blades.'],
        ru: ['Зажатые шея и плечи', 'Точечный массаж шеи, плеч и области между лопатками.'] },
      { at: [59.5, 47], treat: 'Masáž zad', title: 'back',
        cs: ['Ztuhlá záda', 'Uvolňuje napětí ve svalech zad a přináší pocit lehkosti v těle.'],
        en: ['Stiff back', 'Releases tension in the back muscles and brings a feeling of lightness.'],
        ru: ['Скованная спина', 'Снимает напряжение в мышцах спины и приносит ощущение лёгкости в теле.'] },
      { at: [76, 62], treat: 'Sportovní masáž',
        cs: ['Svaly po sportu', 'Regenerace svalů po fyzické zátěži a intenzivním tréninku.'],
        en: ['Muscles after sport', 'Muscle recovery after exertion and intense training.'],
        ru: ['Мышцы после спорта', 'Восстановление мышц после нагрузок и интенсивных тренировок.'] },
      { at: [41, 65], treat: 'Klasická masáž',
        cs: ['Napětí v bedrech', 'Masáž celého těla. Na začátku řekněte, že chcete víc propracovat bedra.'],
        en: ['Lower back tension', 'Full-body massage. Say at the start that you want more work on the lower back.'],
        ru: ['Напряжение в пояснице', 'Массаж всего тела. В начале скажите, что пояснице нужно уделить больше времени.'] },
      { at: null, treat: 'Přístrojová lymfodrenáž nohou',
        cs: ['Pocit těžkých nohou', 'Kompresní kalhoty a ruční masáž nohou. Zmírňuje pocit těžkých a unavených nohou.'],
        en: ['Heavy legs', 'Compression trousers and a manual leg massage. Eases heavy, tired legs.'],
        ru: ['Тяжесть в ногах', 'Компрессионные штаны и ручной массаж ног. Снимает тяжесть и усталость в ногах.'] }
    ]
  }
};

function points(kind, lang, CONTENT) {
  const list = kind === 'face' ? 'facial' : 'body';
  return POINTS[kind].items.map(p => {
    const i = CONTENT.cs[list].findIndex(t => t.name === p.treat);
    const t = CONTENT[lang][list][i], c = CONTENT.cs[list][i];
    if (!t) throw new Error('hero-map: no treatment "' + p.treat + '" in content.js');
    if (t.price !== c.price || t.min !== c.min)
      throw new Error('hero-map: "' + p.treat + '" and "' + t.name + '" (' + lang + ') do not match in content.js');
    return {
      label: p[lang][0], text: p[lang][1], at: p.at, turned: p.turned,
      value: t.name, title: p.title ? UI[lang][p.title] : t.name,
      meta: `${t.min} ${CONTENT[lang].minLabel} · ${CONTENT[lang].currency(t.price)}`
    };
  });
}

const chips = (list, on, esc) => list.map((p, i) =>
  `            <button type="button" data-i="${i}" aria-pressed="${i === on}">${esc(p.label)}</button>`).join('\n');
const dots = (list, on) => list.map((p, i) => p.at
  ? `              <button type="button" class="hm-pin" data-i="${i}" aria-pressed="${i === on}" tabindex="-1" aria-hidden="true" style="left:${p.at[0]}%;top:${p.at[1]}%"></button>`
  : '').filter(Boolean).join('\n');

function heroMap(lang, up, CONTENT, esc, attr) {
  const u = UI[lang], s = CONTENT[lang].strings, r = SUMMARY[lang];
  const face = points('face', lang, CONTENT), body = points('body', lang, CONTENT);
  const on = POINTS.face.first, a = face[on];
  const data = {
    face: { first: on, jaw: POINTS.face.jaw, items: face },
    body: { first: POINTS.body.first, jaw: POINTS.body.jaw, items: body }
  };
  return `    <!-- ============ HERO (texts and dots: tools/hero-map.js) ============ -->
    <section class="hm">
      <div class="hero-text">
        <p class="eyebrow">${esc(s.heroEyebrow)}</p>
        <h1>${esc(s.heroH1)}</h1>
        <p class="hero-sub">${esc(u.sub)}</p>
        <p class="first-offer"><span class="first-offer-pct">−10 %</span><span>${esc(s.firstVisit)}</span></p>
        <div class="cta-row">
          <a href="#contact" class="btn-solid">${esc(s.ctaBook)}</a>
          <a href="#prices" class="link-underline">${esc(s.ctaPrices)}</a>
        </div>
        <div class="hm-who">
          <img src="${up}assets/hero/liudmyla.webp" alt="" width="64" height="64" />
          <p><b>${esc(u.who)}</b>, ${esc(u.whoMore)}<br /><b>${esc(r.score)}</b> ${esc(r.line.replace(/ \(.*\)$/, ''))}</p>
        </div>
      </div>
      <div class="hm-map" id="heroMap" data-view="face">
        <div class="hm-win">
          <div class="hm-stage">
            <img class="hm-face" src="${up}assets/hero/face.webp" alt="" width="1376" height="768" fetchpriority="high" />
            <img class="hm-turned" data-src="${up}assets/hero/face-turned.webp" alt="" width="1376" height="768" />
            <video class="hm-go" data-src="${up}assets/hero/turn.mp4" muted playsinline preload="none" tabindex="-1" aria-hidden="true"></video>
            <video class="hm-back" data-src="${up}assets/hero/turn-back.mp4" muted playsinline preload="none" tabindex="-1" aria-hidden="true"></video>
            <img class="hm-body" data-src="${up}assets/hero/body.webp" alt="" width="1376" height="768" />
            <div class="hm-pins" data-for="face">
${dots(face, on)}
            </div>
            <div class="hm-pins" data-for="body">
${dots(body, data.body.first)}
            </div>
          </div>
        </div>
        <div class="hm-top">
          <h2>${esc(u.q)}</h2>
          <div class="hm-tabs" role="group" aria-label="${attr(u.tabs)}">
            <button type="button" data-view="face" aria-pressed="true">${esc(u.face)}</button>
            <button type="button" data-view="body" aria-pressed="false">${esc(u.body)}</button>
          </div>
        </div>
        <div class="hm-card">
          <div class="hm-chips" data-for="face" role="group" aria-label="${attr(u.pick)}">
${chips(face, on, esc)}
          </div>
          <div class="hm-chips" data-for="body" role="group" aria-label="${attr(u.pick)}">
${chips(body, data.body.first, esc)}
          </div>
          <div class="hm-ans">
            <div class="hm-say" aria-live="polite">
              <h3>${esc(a.title)}</h3>
              <p class="hm-meta">${esc(a.meta)}</p>
              <p class="hm-text">${esc(a.text)}</p>
            </div>
            <a class="btn-solid" href="?treatment=${encodeURIComponent(a.value)}#contact" data-treatment="${attr(a.value)}">${esc(u.book)}</a>
          </div>
        </div>
        <script type="application/json" id="heroMapData">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
      </div>
    </section>`;
}

module.exports = { heroMap };
