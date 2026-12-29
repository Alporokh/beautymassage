// Partners section on the home page (from partners-kit). Texts for cs and en come from
// partners-kit/partners.json; ru is our own translation. To add a partner, add an entry
// to PARTNERS (logo goes in assets/partners/).
const { esc, attr } = require('./render.js');

const PARTNERS = [
  {
    name: 'Massage 4 You', url: 'https://massage-4-you.com/', domain: 'massage-4-you.com', logo: 'massage-4-you.webp',
    city: { cs: 'Poznaň', en: 'Poznań', ru: 'Познань' },
    cat: { cs: 'Masážní studio', en: 'Massage studio', ru: 'Массажная студия' },
    desc: {
      cs: 'Masážní studio v Poznani: masáže těla, obličeje a pro dva, také kurzy masáže.',
      en: 'Massage studio in Poznań: body, face and couples massages, plus massage courses.',
      ru: 'Массажная студия в Познани: массаж тела, лица и для двоих, а также курсы массажа.'
    }
  },
  {
    name: 'Permanent Guru Studio', url: 'https://permanentguru.com/', domain: 'permanentguru.com', logo: 'permanent-guru.webp',
    city: { cs: 'Poznaň', en: 'Poznań', ru: 'Познань' },
    cat: { cs: 'Permanentní make-up', en: 'Permanent makeup', ru: 'Перманентный макияж' },
    desc: {
      cs: 'Obočí chloupkovou metodou, rty a oční linky. Přirozený vzhled, konzultace zdarma.',
      en: 'Hair-stroke brows, lips and eyeliner with a natural look. Free consultation.',
      ru: 'Брови волосковым методом, губы и стрелки. Естественный результат, бесплатная консультация.'
    }
  },
  {
    name: 'STIN Tattoo Studio', url: 'https://stintattoostudio.com/', domain: 'stintattoostudio.com', logo: 'stin-tattoo.webp',
    city: { cs: 'Praha', en: 'Prague', ru: 'Прага' },
    cat: { cs: 'Tetovací studio', en: 'Tattoo studio', ru: 'Тату-студия' },
    desc: {
      cs: 'Jemná, minimalistická, ornamentální i autorská tetování na Malé Straně.',
      en: 'Fine, minimalist, ornamental and custom tattoos in Malá Strana, Prague.',
      ru: 'Тонкие, минималистичные, орнаментальные и авторские татуировки на Малой Стране.'
    }
  },
  {
    name: 'COSTAS Salon Urody', url: 'https://costas.pl/', domain: 'costas.pl', logo: 'costas.svg',
    city: { cs: 'Poznaň', en: 'Poznań', ru: 'Познань' },
    cat: { cs: 'Salon krásy', en: 'Beauty salon', ru: 'Салон красоты' },
    desc: {
      cs: 'Laserová epilace, kosmetologie, estetická medicína a kadeřnictví v Poznani.',
      en: 'Laser hair removal, cosmetology, aesthetic medicine and hairdressing in Poznań.',
      ru: 'Лазерная эпиляция, косметология, эстетическая медицина и парикмахерская в Познани.'
    }
  },
  {
    name: 'imarket2web', url: 'https://imarket2web.com/', domain: 'imarket2web.com', logo: 'imarket2web.webp',
    city: { cs: 'Poznaň', en: 'Poznań', ru: 'Познань' },
    cat: { cs: 'Internetový marketing', en: 'Internet marketing', ru: 'Интернет-маркетинг' },
    desc: {
      cs: 'Weby, lokální SEO, viditelnost v AI vyhledávání a automatizace pro firmy se službami.',
      en: 'Websites, local SEO, AI search visibility and automation for service businesses.',
      ru: 'Сайты, локальное SEO, видимость в AI-поиске и автоматизация для сферы услуг.'
    }
  },
  {
    name: 'Pasjonaci Rekrutacji', url: 'https://www.pasjonacirekrutacji.pl/', domain: 'pasjonacirekrutacji.pl', logo: 'pasjonaci-rekrutacji.svg',
    city: { cs: 'Poznaň', en: 'Poznań', ru: 'Познань' },
    cat: { cs: 'Personální agentura', en: 'Recruitment agency', ru: 'Кадровое агентство' },
    desc: {
      cs: 'Nábor stálých zaměstnanců pro firmy po celém Polsku.',
      en: 'Permanent recruitment for companies across Poland.',
      ru: 'Подбор сотрудников на постоянную работу по всей Польше.'
    }
  }
];

const UI = {
  title: { cs: 'Naši partneři', en: 'Our partners', ru: 'Наши партнёры' },
  logo: { cs: 'Logo', en: 'Logo', ru: 'Логотип' }
};

function partnersSection(lang, up) {
  const cards = PARTNERS.map(p => `      <a class="pt-card" href="${p.url}" target="_blank" rel="noopener">
        <span class="pt-card__top">
          <img class="pt-card__logo" src="${up}assets/partners/${p.logo}" width="40" height="40" alt="${attr(UI.logo[lang] + ' ' + p.name)}" loading="lazy" decoding="async" />
          <span class="pt-card__id">
            <span class="pt-card__name">${esc(p.name)}</span>
            <span class="pt-card__cat">${esc(p.cat[lang])}</span>
          </span>
          <span class="pt-card__pill"><span class="pt-card__dot" aria-hidden="true"></span>${esc(p.city[lang])}</span>
        </span>
        <span class="pt-card__desc">${esc(p.desc[lang])}</span>
        <span class="pt-card__url">${esc(p.domain)}</span>
      </a>`).join('\n');
  return `    <!-- ============ PARTNERS (partners-kit) ============ -->
    <section class="pt-section" id="partners">
      <div class="pt-head">
        <h2 class="pt-title">${esc(UI.title[lang])}</h2>
      </div>
      <div class="pt-grid">
${cards}
      </div>
    </section>`;
}

module.exports = { partnersSection, PARTNERS };
