/* Google reviews shown on the homepages.
   Texts are copied from the studio's Google Business Profile; do not reword
   them. `tr` holds Google's own translation and is shown with a label.
   When the number of reviews changes on Google, update SUMMARY.
   No Review/AggregateRating schema on purpose: Google does not allow star
   snippets for reviews a business shows about itself. */
const PLACE_ID = 'ChIJRSlzEwSVC0cRx21OefaxjJg';
const REVIEWS_URL = 'https://search.google.com/local/reviews?placeid=' + PLACE_ID;

const SUMMARY = {
  cs: { score: '5,0', line: 'z 5 na Googlu, 14 recenzí (prosinec 2026)' },
  en: { score: '5.0', line: 'out of 5 on Google, 14 reviews (December 2026)' },
  ru: { score: '5,0', line: 'из 5 в Google, 14 отзывов (декабрь 2026)' }
};

const UI = {
  cs: { eyebrow: 'Recenze', h2: 'Co říkají klientky', all: 'Všechny recenze na Googlu', stars: '5 z 5 hvězdiček',
        note: 'Vybrané recenze z našeho profilu na Googlu, v původním znění. Google je zveřejňuje sám, my neověřujeme, že autoři ve studiu byli.' },
  en: { eyebrow: 'Reviews', h2: 'What clients say', all: 'All reviews on Google', stars: '5 out of 5 stars',
        note: 'Selected reviews from our Google profile, translated by Google. Google publishes them, and we do not verify that the authors visited the studio.' },
  ru: { eyebrow: 'Отзывы', h2: 'Что говорят клиентки', all: 'Все отзывы в Google', stars: '5 из 5 звёзд',
        note: 'Избранные отзывы из нашего профиля в Google, без изменений. Их публикует Google, мы не проверяем, что авторы были в студии.' }
};

const REVIEWS = {
  cs: [
    { name: 'Kristýna H.', date: '2026-03', when: 'březen 2026', text: 'Velmi milá, spolehlivá, empatická. Masáže skvělé,naprosto se vždy uvolním a odpočinu si. Většinou chodím na liftingovou masáž obličeje,trvá 60 min a promasíruje mi Ljuda i krk,šíji, krátce záda i dekolt. Určitě doporučuji.' },
    { name: 'Maryana S.', date: '2026-12', when: 'prosinec 2026', text: 'Byla jsem u Ludmily na masáži poprvé, ale rozhodně ne naposledy. Skvělý přístup, příjemná atmosféra a opravdu viditelný efekt. Moc doporučuji!' },
    { name: 'Barbara Č.', date: '2026-03', when: 'březen 2026', text: 'Krásný relax, díky 😊' }
  ],
  en: [
    { name: 'Kristýna H.', date: '2026-03', when: 'March 2026', tr: 'Translated from Czech', text: 'Very nice, reliable, empathetic. Great massages, I always completely relax and unwind. I usually go for a lifting facial massage, it lasts 60 minutes and Ljuda massages my neck, nape, briefly my back and décolleté. I definitely recommend it.' },
    { name: 'Maryana S.', date: '2026-12', when: 'December 2026', tr: 'Translated from Czech', text: 'I had a massage with Ludmila for the first time, but definitely not the last. Great approach, pleasant atmosphere and really visible effect. Highly recommend!' },
    { name: 'Love Li', date: '2026-11', when: 'November 2026', tr: 'Translated from Russian', text: "I've been going to Lyudmila for facial massages for almost a year now, and I must say she's an excellent specialist. Always professional and attentive, plus a very pleasant person. I highly recommend her. 🫶" }
  ],
  ru: [
    { name: 'Elena M.', date: '2026-03', when: 'март 2026', text: 'Массаж у Людмилы был чудесный!! Я ходила несколько раз и еще пойду. Мнеочень понравился массаж лица 60 минут, я была в восторге. Также массаж тела я делала 3 раза и еще пойду. Также я прошла у нее курс по самомассажу для лица, чтобы делать каждое утро и учитывать ее подсказки. Всë супер!!' },
    { name: 'Love Li', date: '2026-11', when: 'ноябрь 2026', text: 'Хожу к Людмиле уже почти год на массаж лица и хочу сказать, что это прекрасный специалист. Всегда профессиональный подход и внимательность + очень приятный человек. От души рекомендую🫶' },
    { name: 'Anastasiia P.', date: '2026-11', when: 'ноябрь 2026', text: 'Масаж супер! Мне всё нравится, была не один раз' }
  ]
};

function reviewsSection(lang, esc, attr) {
  const ui = UI[lang], sum = SUMMARY[lang];
  const cards = REVIEWS[lang].map(r => `        <figure class="review-card">
          <p class="review-stars" role="img" aria-label="${attr(ui.stars)}">★★★★★</p>
          <blockquote><p>${esc(r.text)}</p></blockquote>
          <figcaption><strong>${esc(r.name)}</strong><span><time datetime="${r.date}">${esc(r.when)}</time>${r.tr ? ', ' + esc(r.tr.charAt(0).toLowerCase() + r.tr.slice(1)) : ''}</span></figcaption>
        </figure>`).join('\n');
  return `    <!-- ============ GOOGLE REVIEWS ============ -->
    <section class="reviews" id="reviews">
      <div class="reviews-head">
        <div>
          <p class="eyebrow">${esc(ui.eyebrow)}</p>
          <h2>${esc(ui.h2)}</h2>
        </div>
        <p class="reviews-score"><strong>${esc(sum.score)}</strong><span>${esc(sum.line)}</span></p>
      </div>
      <div class="reviews-grid">
${cards}
      </div>
      <p class="reviews-more"><a href="${attr(REVIEWS_URL)}" class="link-underline" target="_blank" rel="noopener">${esc(ui.all)}</a></p>
      <p class="reviews-note">${esc(ui.note)}</p>
    </section>`;
}

module.exports = { reviewsSection, REVIEWS_URL, SUMMARY };
