/* Firemní benefity: masáže pro zaměstnance.
   Keywords: firemní benefity, zaměstnanecké benefity, benefity pro zaměstnance,
   nejlepší benefity pro zaměstnance, masáže pro firmy, firemní masáže, masáže pro
   zaměstnance, dárky pro zaměstnance, vánoční dárky pro zaměstnance, firemní dárky,
   masáž zad a šíje, ztuhlá šíje, bolest zad, syndrom vyhoření (FAQ, bez léčebných slibů).
   Brand terms (Benefit Plus, Multisport, cafeterie) and on-site massage are left out
   until the studio confirms it accepts / offers them.

   kind: 'corporate' - no fixed price: the renderer skips the price block, shows
   factPriceV, adds an e-mail link to the CTA and emits a Service with a business audience. */
module.exports = {
  slug: 'firemni-benefity',
  hero: '15-masaz-zad-a-sije-photo.webp',
  heroW: 1920,
  heroH: 823,
  kind: 'corporate',
  group: 'other',
  price: 0,
  minutes: 0,
  related: ['masaz-zad', 'masaz-krku-dekoltu-a-rukou', 'masaz-hlavy', 'klasicka-masaz', 'darkovy-poukaz'],

  meta: {
    cs: {
      title: 'Firemní benefity: masáže pro zaměstnance Praha | Massage 4 Beauty',
      desc: 'Masáže jako zaměstnanecký benefit pro firmy v Praze: zvýhodněné masáže pro zaměstnance, příspěvky na masáže i firemní dárkové poukazy. Nabídka na míru.',
      ogTitle: 'Masáže jako firemní benefit pro zaměstnance | Massage 4 Beauty',
      ogDesc: 'Zvýhodněné masáže pro zaměstnance, příspěvky na masáže a firemní dárkové poukazy. Studio v Praze 4, nabídka podle velikosti týmu.'
    },
    en: {
      title: 'Corporate Massage Benefits for Employees in Prague | Massage 4 Beauty',
      desc: 'Massage as an employee benefit for companies in Prague: discounted massages for your team, regular massage allowances and corporate gift vouchers. Tailored offer.',
      ogTitle: 'Massage as a Corporate Employee Benefit | Massage 4 Beauty',
      ogDesc: 'Discounted massages for employees, massage allowances and corporate gift vouchers. Studio in Prague 4, offer tailored to your team.'
    },
    ru: {
      title: 'Корпоративные бенефиты: массаж для сотрудников, Прага | Massage 4 Beauty',
      desc: 'Массаж как бенефит для сотрудников компаний в Праге: массаж по корпоративным условиям, регулярные доплаты на массаж и подарочные сертификаты. Индивидуальное предложение.',
      ogTitle: 'Массаж как корпоративный бенефит | Massage 4 Beauty',
      ogDesc: 'Массаж для сотрудников по корпоративным условиям, доплаты на массаж и подарочные сертификаты. Студия в Праге 4.'
    }
  },

  schema: {
    name: 'Firemní benefity: masáže pro zaměstnance',
    alternateName: ['Masáže pro firmy', 'Firemní masáže', 'Masáže pro zaměstnance', 'Zaměstnanecké benefity'],
    serviceType: 'Firemní benefity',
    description: 'Masáže jako zaměstnanecký benefit pro firmy v Praze: zvýhodněné masáže, příspěvky na masáže a firemní dárkové poukazy.'
  },

  strings: {
    cs: {
      crumb: 'Firemní benefity',
      eyebrow: 'Pro firmy · Praha 4',
      h1: 'Firemní benefity: masáže pro zaměstnance',
      lead: 'Dopřejte svému týmu chvíli odpočinku a péče. Firmám v Praze nabízím masáže jako zaměstnanecký benefit: zvýhodněné masáže pro zaměstnance, pravidelné příspěvky na masáže nebo firemní dárkové poukazy. Nabídku připravím podle velikosti vašeho týmu.',
      photoAlt: 'Masáž zad a šíje jako firemní benefit pro zaměstnance ve studiu Massage 4 Beauty v Praze 4',
      photoCaption: 'Masáž zad a šíje, příjemná protiváha dne stráveného u počítače.',
      factPriceV: 'nabídka na míru',
      factPlaceV: 'Praha 4 - Nusle',
      email: 'beautymassage.prague@gmail.com',

      h2What: 'Masáže jako benefit pro zaměstnance',
      what: [
        'Spokojení a odpočatí zaměstnanci jsou základem každé úspěšné firmy. Dlouhé hodiny u počítače se ale podepíšou na každém: ztuhlá šíje, bolest zad a hlava, která nevypne ani po práci. Mezi nejlepší benefity pro zaměstnance patří ty, které lidé opravdu využijí a hned cítí jejich účinek. Masáž je přesně takový benefit.',
        'V Massage 4 Beauty věřím, že péče o tělo a duševní pohodu má být přirozenou součástí moderního pracovního života. Proto firmám nabízím spolupráci formou zvýhodněných masáží a wellness benefitů. Vaši zaměstnanci si sami vyberou masáž obličeje nebo těla i termín, který jim vyhovuje.'
      ],

      h2Offer: 'Co nabízím firmám',
      offers: [
        { t: 'Zvýhodněné masáže pro zaměstnance', d: 'Zaměstnanci vaší společnosti mohou využívat vybrané masáže obličeje i těla za speciálních firemních podmínek.' },
        { t: 'Firemní benefity na míru', d: 'Nabídku připravím podle vašich potřeb: od zvýhodněných jednotlivých návštěv až po pravidelné příspěvky na masáže v rámci zaměstnaneckých benefitů.' },
        { t: 'Dárkové poukazy pro zaměstnance', d: 'Elegantní firemní dárek k narozeninám, pracovnímu výročí nebo jako poděkování za dobře odvedenou práci. Oblíbené jsou i jako vánoční dárky pro zaměstnance.' }
      ],

      h2How: 'Jak spolupráce funguje',
      steps: [
        { t: 'Ozvěte se mi', d: 'Zavolejte na +420 721 761 411 nebo napište na beautymassage.prague@gmail.com, co si představujete.' },
        { t: 'Připravím nabídku', d: 'Sestavím individuální nabídku podle velikosti vašeho týmu a rozsahu benefitů.' },
        { t: 'Zaměstnanci získají výhody', d: 'Vaši zaměstnanci dostanou zvýhodněné podmínky nebo firemní dárkové poukazy.' },
        { t: 'Vyberou si masáž a termín', d: 'Každý si sám zvolí masáž a zarezervuje termín, který mu vyhovuje.' }
      ],

      h2Effects: 'Proč si vybrat Massage 4 Beauty',
      effects: [
        'více než 10 let zkušeností s masážemi obličeje i těla',
        'individuální a profesionální přístup ke každému klientovi',
        'široký výběr masáží, od masáže zad a šíje po lymfatickou masáž',
        'klidné a příjemné prostředí v Praze 4 - Nusle, daleko od ruchu kanceláře',
        'flexibilní spolupráce podle potřeb vaší společnosti',
        'benefit, který si zaměstnanci opravdu užijí'
      ],

      h2Who: 'Pro které firmy se masáže hodí',
      who: 'Masáže pro firmy dávají smysl všude, kde lidé tráví většinu dne v sedě: v kanceláři, na home office, za volantem nebo na telefonu. Ztuhlá šíje a bolest zad patří k nejčastějším potížím sedavé práce a pravidelná masáž zad a šíje pomáhá uvolnit napětí, které se během týdne hromadí. Firemní masáže se hodí pro malé týmy i větší společnosti v Praze.',
      h3Contra: 'Dobré vědět',
      contra: [
        'rozsah i podmínky benefitu domlouváme individuálně',
        'termín masáže je potřeba rezervovat předem',
        'dárkové poukazy platí 12 měsíců od vystavení',
        'před první masáží se každého klienta ptám na zdravotní stav',
        'masáž nenahrazuje lékařskou péči'
      ],
      contraNote: 'Nevíte, jaký rozsah benefitů zvolit? Zavolejte na +420 721 761 411 a vše společně probereme.',

      h2Faq: 'Časté dotazy',
      faq: [
        { q: 'Jak fungují masáže jako zaměstnanecký benefit?', a: 'Domluvíme si podmínky spolupráce a vaši zaměstnanci pak mohou čerpat vybrané masáže za zvýhodněných firemních podmínek. Každý si sám vybere masáž i termín.' },
        { q: 'Kolik firemní benefit stojí?', a: 'Cenu připravím individuálně podle velikosti týmu a rozsahu benefitů. Ceny jednotlivých masáží najdete v ceníku, firemní podmínky jsou zvýhodněné.' },
        { q: 'Hodí se masáž jako vánoční dárek pro zaměstnance?', a: 'Ano. Dárkový poukaz na masáž je oblíbený vánoční dárek pro zaměstnance i poděkování k pracovnímu výročí. Poukaz platí 12 měsíců, takže si ho každý vyčerpá, až se mu to hodí.' },
        { q: 'Pomůže masáž při bolesti zad a ztuhlé šíji z kanceláře?', a: 'Masáž zad a šíje uvolňuje svalové napětí, které vzniká dlouhým sezením u počítače, a mnoho klientů po ní cítí úlevu. Při dlouhodobé nebo silné bolesti zad je ale vždy na místě nejdřív návštěva lékaře.' },
        { q: 'Může masáž pomoci proti syndromu vyhoření?', a: 'Masáž není léčba syndromu vyhoření. Pravidelná chvíle klidu a odpočinku ale pomáhá lépe zvládat stres. Při příznacích vyhoření je na místě obrátit se na odborníka.' },
        { q: 'Pro jak velké firmy je spolupráce vhodná?', a: 'Pro malé týmy i větší společnosti. Rozsah benefitů přizpůsobím počtu zaměstnanců a vašim představám.' }
      ],

      h2Book: 'Máte zájem o spolupráci?',
      bookText: 'Ráda pro vás připravím individuální nabídku podle velikosti vašeho týmu a požadovaného rozsahu benefitů. Dopřejte svým zaměstnancům benefit, který si opravdu užijí.',
      h2Related: 'Masáže vhodné pro zaměstnance'
    },

    en: {
      crumb: 'Corporate benefits',
      eyebrow: 'For companies · Prague 4',
      h1: 'Corporate Benefits: Massage for Your Employees',
      lead: 'Give your team a moment of rest and care. I offer companies in Prague massage as an employee benefit: discounted massages for employees, regular massage allowances or corporate gift vouchers. The offer is tailored to the size of your team.',
      photoAlt: 'Back and neck massage as a corporate employee benefit at the Massage 4 Beauty studio in Prague 4',
      photoCaption: 'Back and neck massage, a welcome counterweight to a day at the computer.',
      factPriceV: 'tailored offer',
      factPlaceV: 'Prague 4 - Nusle',
      email: 'beautymassage.prague@gmail.com',

      h2What: 'Massage as an employee benefit',
      what: [
        'Happy, well-rested employees are the foundation of every successful company. Long hours at the computer take their toll on everyone, though: a stiff neck, back pain and a head that will not switch off after work. The best employee benefits are the ones people actually use and feel straight away. Massage is exactly that kind of benefit.',
        'At Massage 4 Beauty I believe that caring for the body and for wellbeing belongs naturally in modern working life. That is why I offer companies cooperation in the form of discounted massages and wellness benefits. Your employees choose their own facial or body massage and a time that suits them.'
      ],

      h2Offer: 'What I offer companies',
      offers: [
        { t: 'Discounted massages for employees', d: 'Your employees can enjoy selected facial and body massages on special corporate terms.' },
        { t: 'Tailored corporate benefits', d: 'I prepare the offer around your needs: from discounted single visits to regular massage allowances as part of your employee benefits.' },
        { t: 'Gift vouchers for employees', d: 'An elegant corporate gift for birthdays, work anniversaries or as a thank you for a job well done. Popular as Christmas gifts for employees, too.' }
      ],

      h2How: 'How it works',
      steps: [
        { t: 'Get in touch', d: 'Call +420 721 761 411 or write to beautymassage.prague@gmail.com with what you have in mind.' },
        { t: 'I prepare an offer', d: 'I put together an individual offer based on the size of your team and the scope of benefits.' },
        { t: 'Your team gets the perks', d: 'Your employees receive discounted terms or corporate gift vouchers.' },
        { t: 'They choose and book', d: 'Everyone picks their own massage and books a time that suits them.' }
      ],

      h2Effects: 'Why Massage 4 Beauty',
      effects: [
        'more than 10 years of experience with facial and body massage',
        'an individual, professional approach to every client',
        'a wide choice of massages, from back and neck massage to lymphatic drainage',
        'a calm, pleasant setting in Prague 4 - Nusle, away from the office bustle',
        'flexible cooperation shaped around your company',
        'a benefit your employees will genuinely enjoy'
      ],

      h2Who: 'Which companies it suits',
      who: 'Corporate massage makes sense wherever people spend most of the day sitting: in the office, working from home, behind the wheel or on the phone. A stiff neck and back pain are among the most common complaints of desk work, and regular back and neck massage helps release the tension that builds up over the week. It suits small teams and larger companies in Prague alike.',
      h3Contra: 'Good to know',
      contra: [
        'the scope and terms of the benefit are agreed individually',
        'massage appointments need to be booked in advance',
        'gift vouchers are valid for 12 months from issue',
        'before the first massage I ask every client about their health',
        'massage does not replace medical care'
      ],
      contraNote: 'Not sure what scope of benefits to choose? Call +420 721 761 411 and we will talk it through.',

      h2Faq: 'Frequently asked questions',
      faq: [
        { q: 'How does massage work as an employee benefit?', a: 'We agree on the terms of cooperation, and your employees can then use selected massages on discounted corporate terms. Everyone chooses their own massage and appointment.' },
        { q: 'How much does the corporate benefit cost?', a: 'I price it individually according to the size of your team and the scope of benefits. Prices of individual massages are in the price list; corporate terms are discounted.' },
        { q: 'Is a massage a good Christmas gift for employees?', a: 'Yes. A massage gift voucher is a popular Christmas gift for employees and a thank you for work anniversaries. The voucher is valid for 12 months, so everyone can use it when it suits them.' },
        { q: 'Does massage help with back pain and a stiff neck from office work?', a: 'Back and neck massage releases the muscle tension that builds up from long hours at the computer, and many clients feel relief afterwards. For long-lasting or severe back pain, though, a visit to a doctor should always come first.' },
        { q: 'Can massage help with burnout?', a: 'Massage is not a treatment for burnout. Regular moments of calm and rest do help people cope with stress better. If there are signs of burnout, it is right to turn to a specialist.' },
        { q: 'What size of company is this for?', a: 'Small teams and larger companies alike. I adapt the scope of benefits to the number of employees and to what you have in mind.' }
      ],

      h2Book: 'Interested in working together?',
      bookText: 'I will gladly prepare an individual offer based on the size of your team and the scope of benefits you want. Give your employees a benefit they will genuinely enjoy.',
      h2Related: 'Massages that suit employees'
    },

    ru: {
      crumb: 'Корпоративные бенефиты',
      eyebrow: 'Для компаний · Прага 4',
      h1: 'Корпоративные бенефиты: массаж для сотрудников',
      lead: 'Подарите своей команде время для отдыха и заботы о себе. Компаниям в Праге я предлагаю массаж как бенефит для сотрудников: массаж по корпоративным условиям, регулярные доплаты на массаж или подарочные сертификаты. Предложение подготовлю под размер вашей команды.',
      photoAlt: 'Массаж спины и шеи как корпоративный бенефит для сотрудников в студии Massage 4 Beauty в Праге 4',
      photoCaption: 'Массаж спины и шеи, приятный противовес дню за компьютером.',
      factPriceV: 'индивидуальное предложение',
      factPlaceV: 'Прага 4 - Нусле',
      email: 'beautymassage.prague@gmail.com',

      h2What: 'Массаж как бенефит для сотрудников',
      what: [
        'Довольные и отдохнувшие сотрудники лежат в основе любой успешной компании. Но долгие часы за компьютером сказываются на каждом: затёкшая шея, боль в спине и голова, которая не отключается даже после работы. Лучшие бенефиты для сотрудников это те, которыми люди действительно пользуются и эффект от которых чувствуют сразу. Массаж как раз такой бенефит.',
        'В Massage 4 Beauty я считаю, что забота о теле и душевном равновесии должна быть естественной частью современной рабочей жизни. Поэтому я предлагаю компаниям сотрудничество в форме массажа по льготным условиям и wellness-бенефитов. Ваши сотрудники сами выбирают массаж лица или тела и удобное время.'
      ],

      h2Offer: 'Что я предлагаю компаниям',
      offers: [
        { t: 'Массаж для сотрудников по льготным условиям', d: 'Сотрудники вашей компании могут пользоваться выбранными видами массажа лица и тела на специальных корпоративных условиях.' },
        { t: 'Корпоративные бенефиты под ваши задачи', d: 'Предложение подготовлю под ваши потребности: от льготных разовых визитов до регулярных доплат на массаж в рамках бенефитов для сотрудников.' },
        { t: 'Подарочные сертификаты для сотрудников', d: 'Элегантный корпоративный подарок ко дню рождения, к годовщине работы в компании или как благодарность за хорошую работу. Популярны и как новогодние подарки сотрудникам.' }
      ],

      h2How: 'Как проходит сотрудничество',
      steps: [
        { t: 'Свяжитесь со мной', d: 'Позвоните по номеру +420 721 761 411 или напишите на beautymassage.prague@gmail.com, что вы хотели бы предложить команде.' },
        { t: 'Я готовлю предложение', d: 'Составлю индивидуальное предложение с учётом размера команды и объёма бенефитов.' },
        { t: 'Сотрудники получают бонусы', d: 'Ваши сотрудники получают льготные условия или корпоративные подарочные сертификаты.' },
        { t: 'Выбирают массаж и время', d: 'Каждый сам выбирает массаж и записывается на удобное время.' }
      ],

      h2Effects: 'Почему Massage 4 Beauty',
      effects: [
        'более 10 лет опыта в массаже лица и тела',
        'индивидуальный и профессиональный подход к каждому клиенту',
        'широкий выбор массажа, от массажа спины и шеи до лимфодренажа',
        'спокойная и приятная обстановка в Праге 4 - Нусле, вдали от офисной суеты',
        'гибкие условия сотрудничества под нужды вашей компании',
        'бенефит, который сотрудникам действительно понравится'
      ],

      h2Who: 'Каким компаниям это подходит',
      who: 'Массаж для компаний имеет смысл везде, где люди проводят большую часть дня сидя: в офисе, на удалёнке, за рулём или на телефоне. Затёкшая шея и боль в спине относятся к самым частым проблемам сидячей работы, а регулярный массаж спины и шеи помогает снять напряжение, которое накапливается за неделю. Подходит как небольшим командам, так и крупным компаниям в Праге.',
      h3Contra: 'Полезно знать',
      contra: [
        'объём и условия бенефита согласуем индивидуально',
        'на массаж нужно записываться заранее',
        'подарочные сертификаты действуют 12 месяцев с даты выдачи',
        'перед первым массажем я расспрашиваю каждого клиента о здоровье',
        'массаж не заменяет медицинскую помощь'
      ],
      contraNote: 'Не знаете, какой объём бенефитов выбрать? Позвоните по номеру +420 721 761 411, и мы всё обсудим.',

      h2Faq: 'Частые вопросы',
      faq: [
        { q: 'Как работает массаж в качестве бенефита для сотрудников?', a: 'Мы согласуем условия сотрудничества, после чего ваши сотрудники могут пользоваться выбранными видами массажа на льготных корпоративных условиях. Каждый сам выбирает массаж и время.' },
        { q: 'Сколько стоит корпоративный бенефит?', a: 'Стоимость рассчитываю индивидуально с учётом размера команды и объёма бенефитов. Цены на отдельные виды массажа есть в прайс-листе, корпоративные условия льготные.' },
        { q: 'Подойдёт ли массаж как новогодний подарок сотрудникам?', a: 'Да. Подарочный сертификат на массаж является популярным новогодним подарком для сотрудников и благодарностью к годовщине работы. Сертификат действует 12 месяцев, так что каждый воспользуется им, когда ему удобно.' },
        { q: 'Помогает ли массаж при боли в спине и затёкшей шее от офисной работы?', a: 'Массаж спины и шеи снимает мышечное напряжение, которое возникает от долгого сидения за компьютером, и многие клиенты чувствуют после него облегчение. Но при длительной или сильной боли в спине всегда стоит сначала обратиться к врачу.' },
        { q: 'Может ли массаж помочь при эмоциональном выгорании?', a: 'Массаж не является лечением выгорания. Но регулярные минуты покоя и отдыха помогают лучше справляться со стрессом. При признаках выгорания стоит обратиться к специалисту.' },
        { q: 'Для компаний какого размера подходит сотрудничество?', a: 'Как для небольших команд, так и для крупных компаний. Объём бенефитов подстрою под количество сотрудников и ваши пожелания.' }
      ],

      h2Book: 'Хотите сотрудничать?',
      bookText: 'С удовольствием подготовлю для вас индивидуальное предложение с учётом размера команды и нужного объёма бенефитов. Подарите сотрудникам бенефит, который им действительно понравится.',
      h2Related: 'Массаж, который подойдёт сотрудникам'
    }
  }
};
