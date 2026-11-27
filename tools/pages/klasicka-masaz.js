/* Klasická masáž (celé tělo). Keywords: masáž celého těla, masáž celého těla cena,
   klasická masáž, masáž praha, hloubková masáž praha */
module.exports = {
  slug: 'klasicka-masaz',
  hero: '24-klasicka-masaz-photo.webp',
  heroW: 1376,
  heroH: 768,
  kind: 'service',
  group: 'body',
  price: 1300,
  minutes: 60,
  related: ['masaz-zad', 'aroma-masaz', 'lymfaticka-masaz', 'darkovy-poukaz'],

  meta: {
    cs: {
      title: 'Klasická masáž Praha - celé tělo, {{price}} Kč | Massage 4 Beauty',
      desc: 'Klasická masáž celého těla v Praze 4. Záda, nohy, paže i šíje během {{min}} minut za {{price}} Kč. Co masáž obsahuje, jak probíhá a online rezervace.',
      ogTitle: 'Klasická masáž Praha | Massage 4 Beauty',
      ogDesc: 'Klasická masáž celého těla v Praze 4 - {{min}} minut za {{price}} Kč.'
    },
    en: {
      title: "Classic Massage Prague - full body | Massage 4 Beauty",
      desc: "Classic full-body massage in Prague 4. Back, legs, arms and neck within the hour - {{price}} CZK. Deep tissue pressure adjusted to you.",
      ogTitle: "Classic Massage Prague - full body | Massage 4 Beauty",
      ogDesc: "Classic full-body massage in Prague 4. Back, legs, arms and neck within the hour - {{price}} CZK. Deep tissue pressure adjusted to you."
    },
    ru: {
      title: "Классический массаж Прага - всё тело | Massage 4 Beauty",
      desc: "Классический массаж всего тела в Праге 4. Спина, ноги, руки и шея за один час - {{price}} Kč. Давление подбирается под вас. Запись онлайн.",
      ogTitle: "Классический массаж Прага - всё тело | Massage 4 Beauty",
      ogDesc: "Классический массаж всего тела в Праге 4. Спина, ноги, руки и шея за один час - {{price}} Kč. Давление подбирается под вас. Запись онлайн."
    }
  },

  schema: {
    name: 'Klasická masáž',
    alternateName: ['Masáž celého těla', 'Celotělová masáž'],
    serviceType: 'Klasická masáž',
    description: 'Klasická masáž celého těla - zad, nohou, paží a šíje. Uvolnění svalového napětí, prokrvení a celková regenerace.'
  },

  strings: {
    cs: {
      crumb: 'Klasická masáž',
      eyebrow: 'Masáž těla · Praha 4',
      h1: 'Klasická masáž Praha',
      lead: 'Klasika, na kterou se nedá zapomenout. Hodina, během které projdu záda, nohy, paže i šíji a nezůstane jediné zapomenuté místo.',
      photoAlt: 'Klasická masáž celého těla ve studiu Massage 4 Beauty v Praze 4',
      photoCaption: 'Klasická masáž celého těla - hodina kompletní regenerace.',
      factDurationV: '{{min}} minut',
      factPlaceV: 'Praha 4 - Nusle',

      h2What: 'Co je klasická masáž',
      what: [
        'Masáž celého těla je klasická technika, která během jedné hodiny projde všechny hlavní svalové skupiny - záda, šíji, nohy i paže. Na rozdíl od cílených masáží neřeší jedno konkrétní bolavé místo, ale vrací do rovnováhy celé tělo najednou.',
        'Používám střední až hlubší tlak, který se přizpůsobuje tomu, co pod rukama najdu. Někde stačí prohřát a prokrvit, jinde je potřeba se zdržet déle. Právě proto se u masáže celého těla vyplatí říct na začátku, co vás nejvíc trápí.'
      ],

      h2How: 'Jak klasická masáž probíhá',
      steps: [
        { t: 'Krátká konzultace', d: 'Řekneme si, co vás trápí a jestli chcete někde přidat, nebo naopak vynechat.' },
        { t: 'Záda a šíje', d: 'Začínám u zad, kde bývá napětí největší. Zabere zhruba polovinu času.' },
        { t: 'Nohy a hýždě', d: 'Pokračuji na zadní i přední stranu nohou. Důležité hlavně u sportovců a při stání.' },
        { t: 'Paže a závěr', d: 'Končím pažemi a uklidňujícími tahy po celém těle.' }
      ],

      h2Effects: 'Účinky klasické masáže',
      effects: [
        'uvolnění svalového napětí v celém těle',
        'lepší prokrvení a rychlejší regenerace',
        'úleva od bolesti zad, ramen a nohou',
        'zvýšená pohyblivost kloubů a lepší držení těla',
        'odplavení únavy po sportu i po dlouhém dni',
        'zklidnění a výrazně lepší spánek'
      ],

      h2Who: 'Pro koho je vhodná',
      who: 'Masáž celého těla je ideální, pokud vás bolí víc míst najednou, jste po náročném období nebo si chcete jednoduše dopřát kompletní regeneraci. Vyhledávají ji sportovci, lidé se sedavým zaměstnáním i všichni, kdo dlouho stojí.',
      h3Contra: 'Kdy masáž neprovádíme',
      contra: [
        'horečka, akutní zánět nebo infekční onemocnění',
        'trombóza a záněty žil',
        'čerstvé poranění, zlomeniny nebo otevřené rány',
        'akutní výhřez ploténky',
        'onkologické onemocnění v aktivní léčbě'
      ],
      contraNote: 'Nejste si jistí? Zavolejte mi před rezervací na +420 721 761 411 a probereme to.',

      h2Price: 'Cena klasické masáže',
      priceName: 'Klasická masáž',
      priceDesc: 'Záda, šíje, nohy a paže během jedné hodiny. Cena je konečná - nejsme plátci DPH.',
      priceMin: '{{min}} min',

      h2Faq: 'Časté dotazy',
      faq: [
        { q: 'Kolik stojí klasická masáž?', a: 'Klasická masáž celého těla stojí {{price}} Kč za {{min}} minut. Kratší cílená masáž zad vyjde na {{price:masaz-zad}} Kč za {{min:masaz-zad}} minut.' },
        { q: 'Co masáž celého těla obsahuje?', a: 'Během hodiny projdu záda, šíji, zadní i přední stranu nohou a paže. Obličej ani břicho součástí nejsou - na ty máme samostatná ošetření.' },
        { q: 'Stihne se za hodinu opravdu celé tělo?', a: 'Ano, ale s rozmyslem. Zhruba polovina času patří zádům a šíji, zbytek nohám a pažím. Pokud chcete některou oblast propracovat víc, řekněte to na začátku.' },
        { q: 'Jak často chodit na masáž?', a: 'Pro udržení kondice svalů stačí jednou za tři až čtyři týdny. Při bolestech nebo intenzivním sportu klidně jednou týdně.' },
        { q: 'Mám před masáží něco jíst?', a: 'Nechoďte úplně nalačno ani bezprostředně po velkém jídle. Ideální je lehké jídlo zhruba hodinu a půl předem.' }
      ],

      h2Book: 'Objednejte se na klasickou masáž',
      bookText: 'Studio najdete v Praze 4 - Nusle, kousek od Pankráce a Vyšehradu. Online rezervace zabere minutu.',
      h2Related: 'Další masáže'
    },

    en: {
      crumb: 'Classic massage',
      eyebrow: 'Body massage · Prague 4',
      h1: 'Classic Massage in Prague',
      lead: 'The classic you cannot go wrong with. An hour in which I work through the back, legs, arms and neck, and not one spot is forgotten.',
      photoAlt: 'Classic full-body massage at the Massage 4 Beauty studio in Prague 4',
      photoCaption: 'Classic full-body massage - an hour of complete recovery.',
      factDurationV: '{{min}} minutes',
      factPlaceV: 'Prague 4 - Nusle',

      h2What: 'What classic massage is',
      what: [
        'Full-body massage is a classic technique that works through every major muscle group within a single hour - back, neck, legs and arms. Unlike targeted massages it does not address one particular painful spot; it brings the whole body back into balance at once.',
        'I use medium to deeper pressure, adjusted to whatever I find under my hands. Some places only need warming and circulation, others need me to stay longer. That is exactly why it pays to say at the start what is troubling you most.'
      ],

      h2How: 'How the massage works',
      steps: [
        { t: 'A short consultation', d: 'We agree what is troubling you and whether to add somewhere or skip somewhere.' },
        { t: 'Back and neck', d: 'I start at the back, where tension is usually greatest. It takes roughly half the time.' },
        { t: 'Legs and glutes', d: 'I continue to the back and front of the legs. Important for athletes and for standing work.' },
        { t: 'Arms and closing', d: 'I finish with the arms and calming strokes across the whole body.' }
      ],

      h2Effects: 'What classic massage does',
      effects: [
        'releases muscular tension throughout the body',
        'better circulation and faster recovery',
        'relieves pain in the back, shoulders and legs',
        'greater joint mobility and better posture',
        'washes away fatigue after sport or a long day',
        'calms you and markedly improves sleep'
      ],

      h2Who: 'Who it suits',
      who: 'Full-body massage is ideal if several places hurt at once, you are coming out of a demanding period, or you simply want complete recovery. It is sought out by athletes, people in desk jobs and anyone who spends long hours standing.',
      h3Contra: 'When we do not massage',
      contra: [
        'fever, acute inflammation or infectious illness',
        'thrombosis and vein inflammation',
        'fresh injury, fractures or open wounds',
        'acute disc herniation',
        'cancer under active treatment'
      ],
      contraNote: 'Not sure? Call me before booking on +420 721 761 411 and we will talk it through.',

      h2Price: 'Price of classic massage',
      priceName: 'Classic massage',
      priceDesc: 'Back, neck, legs and arms within one hour. The price is final - we are not VAT payers.',
      priceMin: '{{min}} min',

      h2Faq: 'Frequently asked questions',
      faq: [
        { q: 'How much does a classic massage cost?', a: 'A classic full-body massage is {{price}} CZK for {{min}} minutes. A shorter targeted back massage is {{price:masaz-zad}} CZK for {{min:masaz-zad}} minutes.' },
        { q: 'What does a full-body massage include?', a: 'Within the hour I work the back, neck, the back and front of the legs, and the arms. The face and abdomen are not included - we have separate treatments for those.' },
        { q: 'Is an hour really enough for the whole body?', a: 'Yes, with good judgement. Roughly half the time goes to the back and neck, the rest to legs and arms. If you want one area worked more, say so at the start.' },
        { q: 'How often should I come?', a: 'To keep the muscles in good shape, once every three to four weeks is enough. With pain or intense training, weekly is fine.' },
        { q: 'Should I eat before a massage?', a: 'Do not come completely on an empty stomach, nor straight after a large meal. A light meal about an hour and a half beforehand is ideal.' }
      ],

      h2Book: 'Book your classic massage',
      bookText: 'The studio is in Prague 4 - Nusle, a short walk from Pankrác and Vyšehrad. Booking online takes a minute.',
      h2Related: 'Other massages'
    },

    ru: {
      crumb: 'Классический массаж',
      eyebrow: 'Массаж тела · Прага 4',
      h1: 'Классический массаж в Праге',
      lead: 'Классика, с которой невозможно ошибиться. Час, за который я прорабатываю спину, ноги, руки и шею, и ни одно место не остаётся забытым.',
      photoAlt: 'Классический массаж всего тела в студии Massage 4 Beauty в Праге 4',
      photoCaption: 'Классический массаж всего тела - час полного восстановления.',
      factDurationV: '{{min}} минут',
      factPlaceV: 'Прага 4 - Нусле',

      h2What: 'Что такое классический массаж',
      what: [
        'Массаж всего тела - это классическая техника, которая за один час прорабатывает все основные группы мышц: спину, шею, ноги и руки. В отличие от точечных массажей он не решает одну конкретную проблему, а возвращает в равновесие всё тело сразу.',
        'Я использую среднее и более глубокое давление, подстраивая его под то, что нахожу под руками. Где-то достаточно разогреть и улучшить кровоток, а где-то нужно задержаться дольше. Именно поэтому в начале стоит сказать, что беспокоит вас больше всего.'
      ],

      h2How: 'Как проходит массаж',
      steps: [
        { t: 'Короткая консультация', d: 'Обсудим, что вас беспокоит и где стоит добавить или, наоборот, пропустить.' },
        { t: 'Спина и шея', d: 'Начинаю со спины, где напряжение обычно наибольшее. Занимает примерно половину времени.' },
        { t: 'Ноги и ягодицы', d: 'Продолжаю задней и передней поверхностью ног. Особенно важно для спортсменов и стоячей работы.' },
        { t: 'Руки и завершение', d: 'Заканчиваю руками и успокаивающими движениями по всему телу.' }
      ],

      h2Effects: 'Эффект классического массажа',
      effects: [
        'снятие мышечного напряжения во всём теле',
        'улучшение кровотока и более быстрое восстановление',
        'облегчение боли в спине, плечах и ногах',
        'повышение подвижности суставов и лучшая осанка',
        'снятие усталости после спорта и долгого дня',
        'успокоение и заметно лучший сон'
      ],

      h2Who: 'Кому подходит',
      who: 'Массаж всего тела идеален, если болит сразу в нескольких местах, вы выходите из напряжённого периода или просто хотите полного восстановления. Его выбирают спортсмены, люди с сидячей работой и все, кто подолгу стоит на ногах.',
      h3Contra: 'Когда массаж не проводится',
      contra: [
        'высокая температура, острое воспаление или инфекция',
        'тромбоз и воспаление вен',
        'свежая травма, переломы или открытые раны',
        'острая грыжа диска',
        'онкологическое заболевание в активном лечении'
      ],
      contraNote: 'Сомневаетесь? Позвоните мне до записи по номеру +420 721 761 411, и мы всё обсудим.',

      h2Price: 'Цена классического массажа',
      priceName: 'Классический массаж',
      priceDesc: 'Спина, шея, ноги и руки за один час. Цена окончательная - мы не плательщики НДС.',
      priceMin: '{{min}} мин',

      h2Faq: 'Частые вопросы',
      faq: [
        { q: 'Сколько стоит классический массаж?', a: 'Классический массаж всего тела стоит {{price}} Kč за {{min}} минут. Более короткий точечный массаж спины обойдётся в {{price:masaz-zad}} Kč за {{min:masaz-zad}} минут.' },
        { q: 'Что входит в массаж всего тела?', a: 'За час я прорабатываю спину, шею, заднюю и переднюю поверхность ног и руки. Лицо и живот не входят - для них есть отдельные процедуры.' },
        { q: 'Успеть за час всё тело - реально?', a: 'Да, при разумном распределении. Примерно половина времени уходит на спину и шею, остальное на ноги и руки. Если хотите проработать какую-то зону подробнее, скажите в начале.' },
        { q: 'Как часто ходить на массаж?', a: 'Для поддержания мышц в форме достаточно раза в три-четыре недели. При болях или интенсивных тренировках можно и раз в неделю.' },
        { q: 'Нужно ли есть перед массажем?', a: 'Не приходите совсем натощак и сразу после плотного обеда. Оптимально лёгкий приём пищи примерно за полтора часа.' }
      ],

      h2Book: 'Запишитесь на классический массаж',
      bookText: 'Студия находится в Праге 4 - Нусле, недалеко от Панкраца и Вышеграда. Запись онлайн займёт минуту.',
      h2Related: 'Другие массажи'
    }
  }
};
