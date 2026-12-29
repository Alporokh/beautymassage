/* Přístrojová lymfodrenáž nohou (presoterapie). Keywords: presoterapie praha,
   přístrojová lymfodrenáž nohou, lymfodrenážní kalhoty, těžké nohy

   Cena a délka: data/services.json (editovat v /admin/). Text od klientky (cs),
   přeloženo do en a ru. */
module.exports = {
  slug: 'presoterapie',
  hero: '31-presoterapie-photo.webp',
  heroW: 1280,
  heroH: 853,
  kind: 'service',
  group: 'body',
  related: ['lymfaticka-masaz', 'reflexni-masaz-chodidel', 'anticelulitidova-masaz', 'vakuova-masaz-tela'],

  meta: {
    cs: {
      title: 'Přístrojová lymfodrenáž nohou Praha - {{price}} Kč | Massage 4 Beauty',
      desc: 'Přístrojová lymfodrenáž nohou v Praze 4: kompresní kalhoty s jemným tlakem vzduchu a ruční masáž. Pomáhá při pocitu těžkých a unavených nohou. {{min}} minut za {{price}} Kč.',
      ogTitle: 'Přístrojová lymfodrenáž nohou | Massage 4 Beauty',
      ogDesc: 'Kompresní kalhoty, jemný rytmický tlak vzduchu a pocit lehkých nohou. {{min}} minut za {{price}} Kč, Praha 4.'
    },
    en: {
      title: 'Machine Lymphatic Drainage of the Legs Prague | Massage 4 Beauty',
      desc: 'Machine lymphatic drainage of the legs in Prague 4: compression trousers with gentle air pressure and a manual leg massage. Eases heavy, tired legs. {{min}} minutes, {{price}} CZK.',
      ogTitle: 'Machine Lymphatic Drainage of the Legs | Massage 4 Beauty',
      ogDesc: 'Compression trousers, gentle rhythmic air pressure and a feeling of light legs. {{min}} minutes, {{price}} CZK, Prague 4.'
    },
    ru: {
      title: 'Аппаратный лимфодренаж ног Прага | Massage 4 Beauty',
      desc: 'Аппаратный лимфодренаж ног в Праге 4: компрессионные штаны с мягким давлением воздуха и ручной массаж. Помогает при ощущении тяжёлых и уставших ног. {{min}} минут, {{price}} Kč.',
      ogTitle: 'Аппаратный лимфодренаж ног | Massage 4 Beauty',
      ogDesc: 'Компрессионные штаны, мягкое ритмичное давление воздуха и ощущение лёгкости в ногах. {{min}} минут, {{price}} Kč, Прага 4.'
    }
  },

  schema: {
    name: 'Přístrojová lymfodrenáž nohou',
    alternateName: ['Presoterapie', 'Přístrojová lymfodrenáž', 'Lymfodrenážní kalhoty', 'Pressotherapy'],
    serviceType: 'Přístrojová lymfodrenáž',
    description: 'Přístrojová procedura se speciálními kompresními kalhotami, které rytmickým tlakem vzduchu podporují lymfatický a žilní oběh v dolních končetinách.'
  },

  strings: {
    cs: {
      crumb: 'Přístrojová lymfodrenáž nohou',
      eyebrow: 'Péče o tělo · Praha 4',
      h1: 'Přístrojová lymfodrenáž nohou',
      lead: 'Příjemná přístrojová procedura se speciálními kompresními kalhotami, které vytvářejí rytmický tlak vzduchu. Jemné postupné stlačování podporuje žilní a lymfatický oběh a pomáhá zmírnit pocit těžkých a unavených nohou.',
      photoAlt: 'Přístrojová lymfodrenáž nohou v kompresních kalhotách ve studiu Massage 4 Beauty v Praze 4',
      photoCaption: 'Přístrojová lymfodrenáž nohou - kompresní kalhoty napojené na přístroj.',
      factDurationV: '{{min}} minut',
      factPlaceV: 'Praha 4 - Nusle',

      h2What: 'Co je přístrojová lymfodrenáž nohou',
      what: [
        'Přístrojová lymfodrenáž nohou je příjemná procedura zaměřená na podporu lymfatického a žilního oběhu v dolních končetinách. Probíhá pomocí speciálních kompresních kalhot, které se postupně nafukují a vyfukují.',
        'Jemný rytmický tlak vytváří masážní efekt, který podporuje proudění lymfy a pomáhá uvolnit pocit těžkých a unavených nohou.',
        'Procedura je vhodná pro ty, kteří tráví hodně času na nohou nebo naopak dlouho sedí, a pro všechny, kteří chtějí dopřát svým nohám odpočinek a pocit lehkosti.'
      ],

      h2How: 'Jak přístrojová lymfodrenáž nohou probíhá',
      steps: [
        { t: 'Konzultace', d: 'Nejprve společně probereme váš zdravotní stav, případné potíže s nohama a vaše očekávání. Ověříme, zda je pro vás procedura vhodná, a doporučíme optimální průběh ošetření.' },
        { t: 'Ruční masáž nohou', d: 'Před samotnou přístrojovou lymfodrenáží následuje jemná ruční masáž nohou, která pomáhá uvolnit dolní končetiny a příjemně vás připraví na další část procedury.' },
        { t: 'Příprava na proceduru', d: 'Pohodlně se uložíte a oblečete si speciální kompresní kalhoty, které jsou připojené k přístroji.' },
        { t: 'Přístrojová lymfodrenáž', d: 'Přístroj postupně naplňuje jednotlivé komory vzduchem a vytváří jemný rytmický tlak. Intenzitu a délku procedury nastavíme podle vašich potřeb a doporučení odborníka.' },
        { t: 'Ukončení procedury', d: 'Po skončení se tlak postupně uvolní, kalhoty se vyfouknou a vy si můžete dopřát chvíli odpočinku.' }
      ],

      h2Effects: 'Účinky přístrojové lymfodrenáže nohou',
      effects: [
        'podpora lymfatického a žilního oběhu',
        'podpora odvodu přebytečné tekutiny z tkání',
        'zmírnění pocitu těžkých a unavených nohou',
        'příjemné uvolnění dolních končetin',
        'podpora regenerace po fyzické zátěži',
        'pocit lehkosti a svěžesti v nohách'
      ],

      h2Who: 'Pro koho je vhodná',
      who: 'Přístrojová lymfodrenáž nohou je vhodná pro lidi, kteří tráví dlouhé hodiny vsedě nebo vestoje, mají pocit těžkých a unavených nohou nebo chtějí dopřát dolním končetinám příjemnou relaxaci. Vhodnost procedury je vždy potřeba posoudit individuálně podle zdravotního stavu.',
      h3Contra: 'Kdy přístrojovou lymfodrenáž nohou neprovádíme',
      contra: [
        'při hluboké žilní trombóze nebo podezření na ni',
        'při akutním zánětu nebo infekčním onemocnění',
        'při horečce a celkovém akutním onemocnění',
        'při závažném srdečním selhání',
        'při závažných onemocněních cév',
        'při otevřených ranách nebo akutním kožním onemocnění v oblasti nohou',
        'v těhotenství bez předchozí konzultace s lékařem',
        'při dalších zdravotních potížích, u kterých není kompresní terapie vhodná'
      ],
      contraNote: 'Nejste si jistí? Zavolejte nám před rezervací na {{phone}} a probereme to.',

      h2Price: 'Cena přístrojové lymfodrenáže nohou',
      priceName: 'Přístrojová lymfodrenáž nohou',
      priceDesc: 'Konzultace, ruční masáž nohou a přístrojová lymfodrenáž v kompresních kalhotách. Cena je konečná - nejsme plátci DPH.',
      priceMin: '{{min}} min',

      h2Faq: 'Časté dotazy',
      faq: [
        { q: 'Je přístrojová lymfodrenáž příjemná?', a: 'Ano. Kalhoty se postupně nafukují a vyfukují a jemný rytmický tlak působí jako masáž. Intenzitu nastavíme tak, aby vám byla příjemná.' },
        { q: 'Co si mám vzít s sebou?', a: 'Nic zvláštního. Kompresní kalhoty jsou připravené ve studiu, stačí pohodlné oblečení.' },
        { q: 'Jak často přístrojovou lymfodrenáž opakovat?', a: 'Pro výraznější a trvalejší pocit lehkosti se osvědčuje série několika procedur. Plán probereme společně při konzultaci.' },
        { q: 'Mohu přístrojovou lymfodrenáž spojit s jinou procedurou?', a: 'Ano, dobře doplňuje lymfodrenážní nebo anticelulitidovou masáž. Zavolejte nám a domluvíme kombinaci, která vám sedne.' }
      ],

      h2Book: 'Objednejte se na přístrojovou lymfodrenáž nohou',
      bookText: 'Studio najdete v Praze 4 - Nusle, kousek od Pankráce a Vyšehradu. Online rezervace zabere minutu.',
      h2Related: 'Další péče o tělo'
    },

    en: {
      crumb: 'Machine Lymphatic Drainage of the Legs',
      eyebrow: 'Body care · Prague 4',
      h1: 'Machine Lymphatic Drainage of the Legs',
      lead: 'A pleasant machine treatment using special compression trousers that create rhythmic air pressure. Gentle, gradual compression supports venous and lymphatic circulation and helps ease the feeling of heavy, tired legs.',
      photoAlt: 'Machine lymphatic drainage of the legs in compression trousers at the Massage 4 Beauty studio in Prague 4',
      photoCaption: 'Machine lymphatic drainage - compression trousers connected to the device.',
      factDurationV: '{{min}} minutes',
      factPlaceV: 'Prague 4 - Nusle',

      h2What: 'What machine lymphatic drainage is',
      what: [
        'Machine lymphatic drainage of the legs is a pleasant treatment that supports lymphatic and venous circulation in the legs. It uses special compression trousers that gradually inflate and deflate.',
        'The gentle rhythmic pressure has a massaging effect that supports the flow of lymph and helps relieve the feeling of heavy, tired legs.',
        'It suits people who spend a lot of time on their feet or, on the contrary, sit for long hours, and anyone who wants to give their legs a rest and a feeling of lightness.'
      ],

      h2How: 'How the treatment works',
      steps: [
        { t: 'Consultation', d: 'First we talk through your health, any problems with your legs and what you expect. We check that the treatment is right for you and recommend the best course.' },
        { t: 'Manual leg massage', d: 'Before the machine drainage comes a gentle manual leg massage, which relaxes the legs and prepares you for the next part of the treatment.' },
        { t: 'Getting ready', d: 'You lie down comfortably and put on the special compression trousers connected to the device.' },
        { t: 'Machine lymphatic drainage', d: 'The device fills the individual chambers with air one after another and creates gentle rhythmic pressure. We set the intensity and length to your needs and the specialist\'s recommendation.' },
        { t: 'Finishing', d: 'At the end the pressure is released gradually, the trousers deflate and you can take a moment to rest.' }
      ],

      h2Effects: 'What machine lymphatic drainage does',
      effects: [
        'supports lymphatic and venous circulation',
        'helps remove excess fluid from the tissues',
        'eases the feeling of heavy, tired legs',
        'pleasant relaxation of the legs',
        'supports recovery after physical effort',
        'a feeling of lightness and freshness in the legs'
      ],

      h2Who: 'Who it suits',
      who: 'Machine lymphatic drainage suits people who spend long hours sitting or standing, have heavy and tired legs, or simply want to give their legs a pleasant rest. Whether the treatment is right for you always needs to be judged individually, according to your health.',
      h3Contra: 'When we do not perform machine lymphatic drainage',
      contra: [
        'deep vein thrombosis or a suspicion of it',
        'acute inflammation or an infectious illness',
        'fever and acute general illness',
        'serious heart failure',
        'serious vascular disease',
        'open wounds or an acute skin condition on the legs',
        'pregnancy, without first consulting a doctor',
        'other health conditions for which compression therapy is not suitable'
      ],
      contraNote: 'Not sure? Call us before booking on {{phone}} and we will talk it through.',

      h2Price: 'Price of machine lymphatic drainage',
      priceName: 'Machine Lymphatic Drainage of the Legs',
      priceDesc: 'Consultation, manual leg massage and machine lymphatic drainage in compression trousers. The price is final - we are not VAT payers.',
      priceMin: '{{min}} min',

      h2Faq: 'Frequently asked questions',
      faq: [
        { q: 'Is machine lymphatic drainage pleasant?', a: 'Yes. The trousers gradually inflate and deflate, and the gentle rhythmic pressure feels like a massage. We set the intensity so that it is comfortable for you.' },
        { q: 'What should I bring?', a: 'Nothing special. The compression trousers are ready at the studio; comfortable clothes are enough.' },
        { q: 'How often should I repeat it?', a: 'For a stronger, longer-lasting feeling of lightness, a course of several sessions works well. We will plan it together at the consultation.' },
        { q: 'Can I combine it with another treatment?', a: 'Yes, it complements a lymphatic drainage or anti-cellulite massage well. Call us and we will put together a combination that suits you.' }
      ],

      h2Book: 'Book machine lymphatic drainage',
      bookText: 'The studio is in Prague 4 - Nusle, a short walk from Pankrác and Vyšehrad. Booking online takes a minute.',
      h2Related: 'Other body treatments'
    },

    ru: {
      crumb: 'Аппаратный лимфодренаж ног',
      eyebrow: 'Уход за телом · Прага 4',
      h1: 'Аппаратный лимфодренаж ног',
      lead: 'Приятная аппаратная процедура со специальными компрессионными штанами, которые создают ритмичное давление воздуха. Мягкое постепенное сжатие поддерживает венозный и лимфатический ток и помогает снять ощущение тяжёлых и уставших ног.',
      photoAlt: 'Аппаратный лимфодренаж ног в компрессионных штанах в студии Massage 4 Beauty в Праге 4',
      photoCaption: 'Аппаратный лимфодренаж ног - компрессионные штаны, подключённые к аппарату.',
      factDurationV: '{{min}} минут',
      factPlaceV: 'Прага 4 - Нусле',

      h2What: 'Что такое аппаратный лимфодренаж ног',
      what: [
        'Аппаратный лимфодренаж ног - приятная процедура, которая поддерживает лимфатический и венозный ток в ногах. Она проходит в специальных компрессионных штанах, которые постепенно наполняются воздухом и сдуваются.',
        'Мягкое ритмичное давление создаёт массажный эффект, который поддерживает отток лимфы и помогает снять ощущение тяжёлых и уставших ног.',
        'Процедура подходит тем, кто много времени проводит на ногах или, наоборот, долго сидит, и всем, кто хочет дать ногам отдых и ощущение лёгкости.'
      ],

      h2How: 'Как проходит аппаратный лимфодренаж',
      steps: [
        { t: 'Консультация', d: 'Сначала мы вместе обсудим ваше самочувствие, возможные проблемы с ногами и ваши ожидания. Проверим, подходит ли вам процедура, и порекомендуем оптимальный ход ухода.' },
        { t: 'Ручной массаж ног', d: 'Перед аппаратным лимфодренажем делаем мягкий ручной массаж ног, который помогает расслабить ноги и приятно подготовить вас к следующей части процедуры.' },
        { t: 'Подготовка к процедуре', d: 'Вы удобно ложитесь и надеваете специальные компрессионные штаны, подключённые к аппарату.' },
        { t: 'Аппаратный лимфодренаж', d: 'Аппарат поочерёдно наполняет камеры воздухом и создаёт мягкое ритмичное давление. Интенсивность и длительность настраиваем по вашим потребностям и рекомендации специалиста.' },
        { t: 'Завершение процедуры', d: 'В конце давление постепенно ослабевает, штаны сдуваются, и вы можете немного отдохнуть.' }
      ],

      h2Effects: 'Эффекты аппаратного лимфодренажа',
      effects: [
        'поддержка лимфатического и венозного тока',
        'помощь в выведении лишней жидкости из тканей',
        'уменьшение ощущения тяжёлых и уставших ног',
        'приятное расслабление ног',
        'поддержка восстановления после физических нагрузок',
        'ощущение лёгкости и свежести в ногах'
      ],

      h2Who: 'Кому подходит',
      who: 'Аппаратный лимфодренаж подходит тем, кто долгие часы проводит сидя или стоя, чувствует тяжесть и усталость в ногах или просто хочет подарить ногам приятное расслабление. Подходит ли вам процедура, всегда нужно оценивать индивидуально, с учётом состояния здоровья.',
      h3Contra: 'Когда аппаратный лимфодренаж не проводится',
      contra: [
        'тромбоз глубоких вен или подозрение на него',
        'острое воспаление или инфекционное заболевание',
        'высокая температура и острое общее заболевание',
        'тяжёлая сердечная недостаточность',
        'серьёзные заболевания сосудов',
        'открытые раны или острое кожное заболевание в области ног',
        'беременность без предварительной консультации с врачом',
        'другие проблемы со здоровьем, при которых компрессионная терапия не подходит'
      ],
      contraNote: 'Сомневаетесь? Позвоните нам до записи по номеру {{phone}}, и мы всё обсудим.',

      h2Price: 'Цена аппаратного лимфодренажа ног',
      priceName: 'Аппаратный лимфодренаж ног',
      priceDesc: 'Консультация, ручной массаж ног и аппаратный лимфодренаж в компрессионных штанах. Цена окончательная - мы не плательщики НДС.',
      priceMin: '{{min}} мин',

      h2Faq: 'Частые вопросы',
      faq: [
        { q: 'Приятен ли аппаратный лимфодренаж?', a: 'Да. Штаны постепенно наполняются воздухом и сдуваются, а мягкое ритмичное давление ощущается как массаж. Интенсивность настраиваем так, чтобы вам было комфортно.' },
        { q: 'Что взять с собой?', a: 'Ничего особенного. Компрессионные штаны есть в студии, достаточно удобной одежды.' },
        { q: 'Как часто повторять процедуру?', a: 'Для более заметного и стойкого ощущения лёгкости хорошо работает курс из нескольких процедур. План составим вместе на консультации.' },
        { q: 'Можно ли совместить аппаратный лимфодренаж с другой процедурой?', a: 'Да, он хорошо дополняет лимфодренажный или антицеллюлитный массаж. Позвоните нам, и мы подберём подходящую комбинацию.' }
      ],

      h2Book: 'Запишитесь на аппаратный лимфодренаж ног',
      bookText: 'Студия находится в Праге 4 - Нусле, недалеко от Панкраца и Вышеграда. Запись онлайн займёт минуту.',
      h2Related: 'Другие процедуры для тела'
    }
  }
};
