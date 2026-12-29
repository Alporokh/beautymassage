/* Medový SPA rituál pro obličej „Zlatá záře“. Keywords: medová masáž obličeje
   praha, medový rituál obličej, spa rituál obličeje, medový lifting

   Cena a délka: data/services.json (editovat v /admin/). Text od klientky (ru),
   přeloženo do cs a en. */
module.exports = {
  slug: 'medovy-spa-ritual-obliceje',
  hero: '30-medovy-spa-ritual-obliceje-photo.webp',
  heroW: 1376,
  heroH: 768,
  kind: 'service',
  group: 'face',
  related: ['autorska-masaz-obliceje', 'liftingova-masaz-obliceje', 'masaz-obliceje', 'medova-masaz'],

  meta: {
    cs: {
      title: 'Medový SPA rituál pro obličej Praha - {{price}} Kč | Massage 4 Beauty',
      desc: 'Medový SPA rituál pro obličej „Zlatá záře“ v Praze 4: ruční masáž, bylinné obklady, medová maska, medovou liftingovou masáž a jemný peeling. {{min}} minut za {{price}} Kč.',
      ogTitle: 'Medový SPA rituál pro obličej „Zlatá záře“ | Massage 4 Beauty',
      ogDesc: 'Ruční masáž, teplé bylinné obklady a med pro hladkou, svěží a zářivou pleť. {{min}} minut za {{price}} Kč, Praha 4.'
    },
    en: {
      title: 'Honey SPA Facial Ritual Prague | Massage 4 Beauty',
      desc: 'The "Golden Glow" honey SPA facial ritual in Prague 4: manual massage, warm herbal compresses, a honey mask, honey lifting massage and a gentle scrub. {{min}} minutes, {{price}} CZK.',
      ogTitle: 'Honey SPA Facial Ritual "Golden Glow" | Massage 4 Beauty',
      ogDesc: 'Manual massage, warm herbal compresses and honey for smooth, fresh, glowing skin. {{min}} minutes, {{price}} CZK, Prague 4.'
    },
    ru: {
      title: 'Медовый SPA-ритуал для лица Прага | Massage 4 Beauty',
      desc: 'Медовый SPA-ритуал для лица «Золотое сияние» в Праге 4: ручной массаж, тёплые травяные компрессы, медовая маска, медовый лифтинг-массаж и мягкий скраб. {{min}} минут, {{price}} Kč.',
      ogTitle: 'Медовый SPA-ритуал для лица «Золотое сияние» | Massage 4 Beauty',
      ogDesc: 'Ручной массаж, тёплые травяные компрессы и мёд для гладкой, свежей и сияющей кожи. {{min}} минут, {{price}} Kč, Прага 4.'
    }
  },

  schema: {
    name: 'Medový SPA rituál pro obličej „Zlatá záře“',
    alternateName: ['Medová masáž obličeje', 'Medový lifting obličeje', 'SPA rituál pro obličej'],
    serviceType: 'Masáž obličeje',
    description: 'Komplexní péče o obličej: ruční masáž, teplé bylinné obklady, medová maska, medová liftingová masáž a jemný medový peeling.'
  },

  strings: {
    cs: {
      crumb: 'Medový SPA rituál pro obličej',
      eyebrow: 'Péče o obličej · Praha 4',
      h1: 'Medový SPA rituál pro obličej „Zlatá záře“',
      lead: 'Ruční masáž, teplo bylinných obkladů a přírodní med v jednom rituálu. Pleť je hladší, jemnější a vyživená a obličej vypadá svěže, odpočatě a zářivě.',
      photoAlt: 'Medový SPA rituál pro obličej: medová maska a masáž obličeje ve studiu Massage 4 Beauty v Praze 4',
      photoCaption: 'Medový SPA rituál - medová maska a liftingová masáž obličeje.',
      factDurationV: '{{min}} minut',
      factPlaceV: 'Praha 4 - Nusle',

      h2What: 'Co je medový SPA rituál pro obličej',
      what: [
        'Medový SPA rituál je komplexní péče o obličej, která spojuje ruční masážní techniky, léčivé teplo bylinných obkladů a přírodní vlastnosti medu. Je zaměřený na uvolnění obličejových svalů, expresní lifting, lepší mikrocirkulaci, jemné čištění a výživu pleti.',
        'Díky spojení ruční masáže, medové masky, speciální techniky medové liftingové masáže a jemného peelingu je pleť hladší, jemnější a upravenější a obličej vypadá svěže, odpočatě a zářivě.',
        'Rituál probíhá v atmosféře tepla a klidu. Je to péče o krásu pleti i chvíle jen pro vás, kdy si můžete dopřát odpočinek.'
      ],

      h2How: 'Jak medový SPA rituál probíhá',
      steps: [
        { t: 'Ruční masáž obličeje', d: 'Začínáme ruční prací se svaly obličeje. Jemné masážní pohyby uvolní svalové napětí, mimické partie a připraví pleť na další péči.' },
        { t: 'Teplý bylinný obklad', d: 'Obličej přikryjeme teplým obkladem s vůní léčivých bylin. Příjemné teplo pomáhá uvolnit se, změkčuje pleť a připravuje ji na další kroky.' },
        { t: 'Medová maska', d: 'Na pleť naneseme přírodní medovou masku, která ji vyživí a změkčí a připraví na další část rituálu.' },
        { t: 'Medová liftingová masáž', d: 'Speciální technika masáže s přírodním medem. Rytmické pohyby a jemné přisávání dlaní k pleti intenzivně prokrví tkáně, podpoří mikrocirkulaci a dodají obličeji vypnutější a svěží vzhled.' },
        { t: 'Jemný medový peeling', d: 'Šetrný peeling s medem odstraní odumřelé buňky, jemně obnoví povrch pleti a udělá ji hladší a jemnější.' },
        { t: 'Závěrečný zklidňující bylinný obklad', d: 'Rituál končí teplým zklidňujícím obkladem s vůní bylin. Pleti dodá komfort, uvolní pocit napětí a zanechá příjemný pocit uvolnění.' }
      ],

      h2Effects: 'Účinky medového SPA rituálu',
      effects: [
        'hladší, jemnější a měkčí pleť',
        'pocit výživy a hydratace',
        'lepší mikrocirkulace',
        'uvolnění obličejových svalů',
        'viditelný liftingový efekt',
        'výraznější a svěžejší kontura obličeje',
        'jemné čištění a obnova pleti',
        'svěží, odpočatý a zářivý vzhled',
        'expresní efekt upravené a vypnuté pleti',
        'hluboké uvolnění a požitek ze SPA péče'
      ],

      h2Who: 'Pro koho je rituál vhodný',
      who: 'Medový SPA rituál se hodí pro každého, kdo chce spojit účinnou péči o pleť obličeje s příjemnou relaxační masáží a expresním liftingem. Zvlášť si ho oblíbí ti, kdo mají rádi přírodní péči, teplo bylinných obkladů a neobvyklé masážní techniky. Není to jen procedura pro obličej, ale skutečný SPA rituál krásy s liftingovým efektem.',
      h3Contra: 'Kdy rituál neprovádíme',
      contra: [
        'alergie na med, včelí produkty nebo byliny',
        'akutní zánět, akné v aktivní fázi nebo poraněná pleť v oblasti obličeje',
        'rozšířené žilky nebo výrazná citlivost pleti v ošetřované oblasti',
        'oparová infekce nebo jiné infekční onemocnění kůže',
        'horečka a akutní onemocnění'
      ],
      contraNote: 'Nejste si jistí? Zavolejte nám před rezervací na {{phone}} a probereme to.',

      h2Price: 'Cena medového SPA rituálu',
      priceName: 'Medový SPA rituál pro obličej „Zlatá záře“',
      priceDesc: 'Ruční masáž, bylinné obklady, medová maska, medová liftingová masáž a peeling. Cena je konečná - nejsme plátci DPH.',
      priceMin: '{{min}} min',

      h2Faq: 'Časté dotazy',
      faq: [
        { q: 'Je medová liftingová masáž obličeje nepříjemná?', a: 'Ne. Na obličeji pracujeme mnohem jemněji než při medové masáži těla. Přisávání dlaní je cítit, ale intenzitu vždy přizpůsobíme vaší pleti.' },
        { q: 'Zůstane mi med na obličeji?', a: 'Ne. Med na konci odstraníme a rituál zakončíme teplým bylinným obkladem, takže odcházíte s čistou a zklidněnou pletí.' },
        { q: 'Mohu se po rituálu nalíčit?', a: 'Doporučujeme dopřát pleti zbytek dne odpočinek bez make-upu, ať si péči užije naplno.' },
        { q: 'Jak často rituál opakovat?', a: 'Jako péče pro radost kdykoli. Pro výraznější a trvalejší efekt se osvědčuje série několika rituálů s odstupem jednoho až dvou týdnů.' }
      ],

      h2Book: 'Objednejte se na medový SPA rituál',
      bookText: 'Studio najdete v Praze 4 - Nusle, kousek od Pankráce a Vyšehradu. Online rezervace zabere minutu.',
      h2Related: 'Další péče o obličej'
    },

    en: {
      crumb: 'Honey SPA Facial Ritual',
      eyebrow: 'Facial care · Prague 4',
      h1: 'Honey SPA Facial Ritual "Golden Glow"',
      lead: 'Manual massage, the warmth of herbal compresses and natural honey in one ritual. The skin becomes smoother, softer and nourished, and the face looks fresh, rested and radiant.',
      photoAlt: 'Honey SPA facial ritual: honey mask and facial massage at the Massage 4 Beauty studio in Prague 4',
      photoCaption: 'Honey SPA ritual - honey mask and lifting facial massage.',
      factDurationV: '{{min}} minutes',
      factPlaceV: 'Prague 4 - Nusle',

      h2What: 'What the honey SPA facial ritual is',
      what: [
        'The honey SPA ritual is a complete facial treatment that combines manual massage techniques, the soothing warmth of herbal compresses and the natural properties of honey. It relaxes the facial muscles, gives an express lifting effect, improves microcirculation, and gently cleanses and nourishes the skin.',
        'Manual massage, a honey mask, a special honey lifting massage technique and a gentle scrub work together to leave the skin smoother, softer and well cared for, and the face fresh, rested and glowing.',
        'The ritual takes place in an atmosphere of warmth and calm. It looks after your skin and gives you a few special minutes of pleasure and rest.'
      ],

      h2How: 'How the ritual works',
      steps: [
        { t: 'Manual facial massage', d: 'We start by working the facial muscles by hand. Gentle massage movements release muscle tension, relax the expression areas and prepare the skin for the care that follows.' },
        { t: 'Warm herbal compress', d: 'The face is covered with a warm compress scented with healing herbs. The gentle warmth helps you relax, softens the skin and prepares it for the next steps.' },
        { t: 'Honey mask', d: 'A natural honey mask is applied to nourish and soften the skin and prepare it for the next stage of the ritual.' },
        { t: 'Honey lifting massage', d: 'A special massage technique with natural honey. Rhythmic movements and the gentle pull of the palms on the skin work the tissues intensively, stimulate microcirculation and leave the face looking firmer and fresher.' },
        { t: 'Gentle honey scrub', d: 'A soft scrub with honey removes dead skin cells, gently renews the skin surface and makes it smoother and softer.' },
        { t: 'Final soothing herbal compress', d: 'The ritual ends with a warm, soothing herbal compress. It comforts the skin, eases any feeling of tension and leaves a pleasant sense of relaxation.' }
      ],

      h2Effects: 'What the honey SPA ritual does',
      effects: [
        'smoother, softer and more delicate skin',
        'a feeling of nourishment and hydration',
        'better microcirculation',
        'relaxed facial muscles',
        'a visible lifting effect',
        'a more defined, fresher facial contour',
        'gentle cleansing and renewal of the skin',
        'a fresh, rested and radiant look',
        'an express effect of firm, well-groomed skin',
        'deep relaxation and the pleasure of SPA care'
      ],

      h2Who: 'Who it suits',
      who: 'The honey SPA ritual suits anyone who wants to combine effective facial skin care with a pleasant relaxing massage and an express lift. It is especially loved by those who appreciate natural care, the warmth of herbal compresses and unusual massage techniques. It is not just a facial treatment, but a true SPA beauty ritual with a lifting effect.',
      h3Contra: 'When we do not perform the ritual',
      contra: [
        'allergy to honey, bee products or herbs',
        'acute inflammation, active acne or broken skin on the face',
        'broken capillaries or very sensitive skin in the treated area',
        'cold sores or another infectious skin condition',
        'fever and acute illness'
      ],
      contraNote: 'Not sure? Call us before booking on {{phone}} and we will talk it through.',

      h2Price: 'Price of the honey SPA ritual',
      priceName: 'Honey SPA Facial Ritual "Golden Glow"',
      priceDesc: 'Manual massage, herbal compresses, honey mask, honey lifting massage and scrub. The price is final - we are not VAT payers.',
      priceMin: '{{min}} min',

      h2Faq: 'Frequently asked questions',
      faq: [
        { q: 'Is the honey lifting massage unpleasant on the face?', a: 'No. On the face we work much more gently than in a honey body massage. You can feel the palms pulling away, but we always adjust the intensity to your skin.' },
        { q: 'Will honey stay on my face?', a: 'No. We remove the honey at the end and finish with a warm herbal compress, so you leave with clean, calm skin.' },
        { q: 'Can I wear make-up afterwards?', a: 'We recommend letting your skin rest without make-up for the rest of the day so it gets the full benefit of the care.' },
        { q: 'How often should I repeat the ritual?', a: 'As a treat, any time. For a stronger, longer-lasting effect, a course of several rituals one to two weeks apart works well.' }
      ],

      h2Book: 'Book the honey SPA ritual',
      bookText: 'The studio is in Prague 4 - Nusle, a short walk from Pankrác and Vyšehrad. Booking online takes a minute.',
      h2Related: 'Other facial treatments'
    },

    ru: {
      crumb: 'Медовый SPA-ритуал для лица',
      eyebrow: 'Уход за лицом · Прага 4',
      h1: 'Медовый SPA-ритуал для лица «Золотое сияние»',
      lead: 'Ручной массаж, тепло травяных компрессов и натуральный мёд в одном ритуале. Кожа становится более гладкой, мягкой и ухоженной, а лицо приобретает свежий, отдохнувший и сияющий вид.',
      photoAlt: 'Медовый SPA-ритуал для лица: медовая маска и массаж лица в студии Massage 4 Beauty в Праге 4',
      photoCaption: 'Медовый SPA-ритуал - медовая маска и лифтинг-массаж лица.',
      factDurationV: '{{min}} минут',
      factPlaceV: 'Прага 4 - Нусле',

      h2What: 'Что такое медовый SPA-ритуал для лица',
      what: [
        'Медовый SPA-ритуал - это комплексная процедура для лица, сочетающая ручные массажные техники, целебное тепло травяных компрессов и натуральные свойства мёда. Это особенный ритуал красоты, направленный на расслабление мышц лица, экспресс-лифтинг, улучшение микроциркуляции, мягкое очищение и питание кожи.',
        'Благодаря сочетанию ручного массажа, медовой маски, специальной техники медового лифтинг-массажа и деликатного скрабирования кожа становится более гладкой, мягкой и ухоженной, а лицо приобретает свежий, отдохнувший и сияющий вид.',
        'Процедура проходит в атмосфере тепла и расслабления, позволяя не только позаботиться о красоте кожи, но и подарить себе особенные минуты наслаждения и отдыха.'
      ],

      h2How: 'Как проходит медовый SPA-ритуал',
      steps: [
        { t: 'Ручной массаж лица', d: 'Процедура начинается с ручной проработки мышц лица. Мягкие массажные движения помогают снять мышечное напряжение, расслабить мимические зоны и подготовить кожу к дальнейшему уходу.' },
        { t: 'Тёплый травяной компресс', d: 'Лицо укрывается тёплым компрессом с ароматом целебных трав. Мягкое тепло помогает расслабиться, смягчает кожу и подготавливает её к последующим этапам ухода.' },
        { t: 'Медовая маска', d: 'На кожу наносится натуральная медовая маска, которая питает и смягчает её, обеспечивая дополнительный уход и подготавливая к следующему этапу ритуала.' },
        { t: 'Медовый лифтинг-массаж', d: 'Выполняется особая техника массажа с использованием натурального мёда. Ритмичные движения и мягкое сцепление ладоней с кожей позволяют интенсивно проработать ткани, стимулировать микроциркуляцию и придать лицу более подтянутый и свежий вид.' },
        { t: 'Деликатное медовое скрабирование', d: 'Мягкое скрабирование с мёдом помогает удалить ороговевшие клетки, деликатно обновить поверхность кожи и сделать её более гладкой и нежной.' },
        { t: 'Завершающий успокаивающий травяной компресс', d: 'Ритуал завершается тёплым успокаивающим компрессом с ароматом трав. Он дарит коже комфорт, помогает снять ощущение напряжения и оставляет приятное чувство расслабления.' }
      ],

      h2Effects: 'Эффекты медового SPA-ритуала',
      effects: [
        'более гладкая, мягкая и нежная кожа',
        'ощущение питания и увлажнённости',
        'улучшение микроциркуляции',
        'расслабление мышц лица',
        'визуальный лифтинг-эффект',
        'более чёткий и свежий контур лица',
        'мягкое очищение и обновление кожи',
        'свежий, отдохнувший и сияющий вид',
        'экспресс-эффект ухоженной и подтянутой кожи',
        'глубокое расслабление и удовольствие от SPA-ухода'
      ],

      h2Who: 'Кому подойдёт',
      who: 'Медовый SPA-ритуал подойдёт тем, кто хочет совместить эффективный уход за кожей лица с приятным расслабляющим массажем и экспресс-лифтингом. Особенно понравится тем, кто ценит натуральные средства ухода, тепло травяных компрессов и необычные массажные техники. Это не просто процедура для лица, а настоящий SPA-ритуал красоты с лифтинг-эффектом, после которого хочется наслаждаться ощущением свежести, мягкости и гармонии.',
      h3Contra: 'Когда ритуал не проводится',
      contra: [
        'аллергия на мёд, продукты пчеловодства или травы',
        'острое воспаление, акне в активной стадии или повреждённая кожа лица',
        'расширенные сосуды или повышенная чувствительность кожи в зоне ухода',
        'герпес или другое инфекционное заболевание кожи',
        'высокая температура и острые заболевания'
      ],
      contraNote: 'Сомневаетесь? Позвоните нам до записи по номеру {{phone}}, и мы всё обсудим.',

      h2Price: 'Цена медового SPA-ритуала',
      priceName: 'Медовый SPA-ритуал для лица «Золотое сияние»',
      priceDesc: 'Ручной массаж, травяные компрессы, медовая маска, медовый лифтинг-массаж и скраб. Цена окончательная - мы не плательщики НДС.',
      priceMin: '{{min}} мин',

      h2Faq: 'Частые вопросы',
      faq: [
        { q: 'Не неприятен ли медовый лифтинг-массаж для лица?', a: 'Нет. На лице мы работаем гораздо мягче, чем при медовом массаже тела. Сцепление ладоней с кожей ощущается, но интенсивность всегда подбираем под вашу кожу.' },
        { q: 'Останется ли мёд на лице?', a: 'Нет. В конце мы снимаем мёд и завершаем ритуал тёплым травяным компрессом, так что вы уходите с чистой и спокойной кожей.' },
        { q: 'Можно ли после ритуала нанести макияж?', a: 'Рекомендуем дать коже отдохнуть без макияжа до конца дня, чтобы уход подействовал в полную силу.' },
        { q: 'Как часто повторять ритуал?', a: 'Для удовольствия - в любое время. Для более заметного и стойкого эффекта хорошо работает курс из нескольких ритуалов с интервалом в одну-две недели.' }
      ],

      h2Book: 'Запишитесь на медовый SPA-ритуал',
      bookText: 'Студия находится в Праге 4 - Нусле, недалеко от Панкраца и Вышеграда. Запись онлайн займёт минуту.',
      h2Related: 'Другие процедуры для лица'
    }
  }
};
