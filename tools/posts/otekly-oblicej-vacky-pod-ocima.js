/* Blog post: Czech only for now. Block types are described in
   lymfaticka-masaz-nezadouci-ucinky.js; this post also uses
     img            figure in the text: { src, w, h, alt, caption }
     sources        list under the article: [label, url]

   Keywords (Google Ads volume, Czechia, Dec 2026): váčky pod očima 390,
   otoky pod očima 320, oteklý obličej 210, lymfatická masáž obličeje 210,
   kortikoidy oteklý obličej 210, babské rady na váčky pod očima 140,
   otok obličeje 110, oteklé oči po ránu 90, tukové váčky pod očima 70,
   vodnaté váčky pod očima 50, oteklý obličej po alkoholu 50,
   oteklý obličej ledviny 50. */
module.exports = {
  slug: 'otekly-oblicej-vacky-pod-ocima',
  published: '2026-12-25',
  modified: '2026-12-25',
  title: 'Oteklý obličej a váčky pod očima po ránu: co pomáhá',
  description: 'Proč máte po ránu oteklý obličej a váčky pod očima, co pomůže hned, jak na jemnou masáž doma a při kterých příznacích jít k lékaři.',
  h1: 'Oteklý obličej a váčky pod očima po ránu: co pomáhá a kdy k lékaři',
  crumb: 'Oteklý obličej a váčky pod očima',
  eyebrow: 'Blog · Masáž obličeje',
  hero: { src: 'blog-otekly-oblicej-rano.webp', w: 1600, h: 900, alt: 'Žena v županu si ráno před zrcadlem prohlíží váčky pod očima' },
  ogImage: 'blog-otekly-oblicej-rano-og.jpg',
  services: ['lymfaticka-masaz-obliceje', 'masaz-obliceje', 'gua-sha-masaz-obliceje'],
  bookTreatment: 'Lymfatická masáž obličeje',

  lead: 'Oteklý obličej a váčky pod očima po ránu nejčastěji způsobuje tekutina, která se v noci vleže usadí v jemné tkáni kolem očí. Obvykle ustoupí během dopoledne. Pomáhá chlad, zvýšená poloha hlavy, méně soli večer a velmi jemná masáž směrem ke krku. K lékaři jděte, když otok trvá déle než 24 až 48 hodin, vrací se bez jasné příčiny, bolí nebo je jen na jedné straně.',

  body: [
    { warn: [
      'Volejte 155, když náhle otečou rty, jazyk, ústa nebo hrdlo, hůř se vám dýchá či polyká nebo je vám na omdlení. Může jít o těžkou alergickou reakci.'
    ] },

    { h2: 'Proč máte po ránu oteklý obličej a oči' },
    { p: 'Vleže se tekutina v těle rozloží jinak než ve stoje. Přes den ji gravitace táhne k nohám, v noci se jí víc usadí v horní části těla, hlavně ve víčkách, kde je kůže velmi tenká. Když vstanete a začnete se hýbat, otok se postupně zmenší. Zesílit ho může:' },
    { ul: [
      'slaná večeře, protože sůl v těle zadržuje vodu,',
      'alkohol a krátký nebo přerušovaný spánek,',
      'spánek vleže bez podložené hlavy,',
      'alergie, často spojená se svěděním a slzením,',
      'pláč, mnutí očí nebo kosmetika, která oční okolí dráždí,',
      'kontaktní čočky, pokud vám oči dráždí.'
    ] },
    { p: 'Svou roli hraje také věk, dědičnost a kouření. Kůže kolem očí s lety povoluje a otok je na ní lépe vidět.' },

    { h2: 'Vodnaté váčky, tukové váčky, nebo kruhy pod očima?' },
    { p: 'Než začnete něco zkoušet, podívejte se do zrcadla ráno a pak znovu odpoledne. Rozdíl vám napoví, o co jde:' },
    { ul: [
      'Vodnaté váčky jsou ráno větší a během dne se zmenší. Na ně má smysl zkusit chlad, úpravu večerních návyků a jemnou masáž.',
      'Tukové váčky vypadají ráno i večer podobně. Tvoří je tuk, který vystoupil dopředu, a povolená kůže. Masáž ani krém je neodstraní, možnosti s vámi probere dermatolog nebo plastický chirurg.',
      'Kruhy pod očima jsou změna barvy, ne otok. Mohou souviset s tenkou kůží, pigmentem nebo stínem pod okem a odtok tekutiny je sám nevyřeší.'
    ] },

    { h2: 'Co pomáhá na oteklý obličej hned ráno' },
    { img: { src: 'blog-studeny-obklad-lzicky.webp', w: 1200, h: 675, alt: 'Miska se studenou vodou a bavlněným obkladem, vychlazené lžičky a sklenice vody', caption: 'Na ranní otok stačí studený obklad nebo lžičky z lednice. Ilustrační obrázek.' } },
    { steps: [
      ['Vstaňte a rozhýbejte se', 'Už samotná svislá poloha pomáhá tekutině odtéct. Několikrát zakružte rameny a pomalu otočte hlavu ze strany na stranu.'],
      ['Přiložte chlad na pár minut', 'Použijte měkkou látku namočenou ve studené vodě nebo lžičky z lednice. Led nikdy nepokládejte přímo na kůži, vždy ho zabalte do látky.'],
      ['Udělejte jemnou masáž', 'Dvě až tři minuty stačí. Přesný postup najdete níže.'],
      ['Napijte se a dejte si méně slanou snídani', 'Běžný pitný režim je v pořádku. Vodu si naopak neodpírejte, pokud vám lékař příjem tekutin neomezil.']
    ] },
    { h3: 'Babské rady: okurka, čaj a studená lžička' },
    { p: 'Plátky okurky, vychlazené čajové sáčky i lžičky mají společné hlavně to, že chladí. Úleva je příjemná, ale krátkodobá. Do okolí očí nepatří citronová šťáva, která kůži i oko dráždí, ani masti na hemoroidy.' },

    { h2: 'Jemná masáž obličeje doma krok za krokem' },
    { p: 'Lymfatické cévy vedou těsně pod kůží, proto stačí tlak, při kterém se kůže sotva posune. Pokud tlačíte do svalu nebo pleť zčervená, je to moc. Umyjte si ruce a naneste trochu oleje nebo krému, který dobře snášíte. Každý tah pomalu opakujte asi pětkrát.' },
    { img: { src: 'blog-masaz-obliceje-smery.webp', w: 1200, h: 904, alt: 'Směry jemné masáže obličeje: krk dolů ke klíčním kostem, čelist a tváře k uším, pod očima od nosu ke spánkům', caption: 'Čísla ukazují pořadí tahů. Vždy začínejte na krku. Ilustrační obrázek.' } },
    { steps: [
      ['Krk', 'Dlaněmi lehce hlaďte boky krku od uší dolů ke klíčním kostem. Přední stranu krku vynechte.'],
      ['Čelist', 'Bříšky prstů veďte tahy od brady podél čelisti k uším.'],
      ['Tváře', 'Pokračujte od nosu přes tváře směrem k uším.'],
      ['Oční okolí', 'Prsteníčkem se jen dotýkejte kůže pod okem a jděte od nosu ke spánku. Netahejte za ni a nemněte si oči.']
    ] },
    { p: 'Nakonec ještě jednou zopakujte tahy na krku. Pomoci si můžete i [kamenem gua sha](/masaze/gua-sha-masaz-obliceje/), ale jen s lehkým tlakem.' },
    { p: 'Masáž vynechte při horečce, zánětu nebo oparu na pleti, při podezření na trombózu, po čerstvém zákroku bez souhlasu lékaře a vždy, když nevíte, proč obličej otekl.' },

    { h2: 'Jak váčkům pod očima předcházet' },
    { ul: [
      'večeřte méně slaně a pozor na uzeniny, chipsy a hotová jídla,',
      'večer omezte alkohol,',
      'spěte 7 až 9 hodin a hlavu si podložte o jeden polštář výš,',
      'před spaním se odličte a vyndejte si kontaktní čočky,',
      'nový oční krém na čas vysaďte, pokud se otok objevil krátce po něm,',
      'alergii řešte s lékařem, ne jen kosmetikou.'
    ] },
    { p: 'Zkuste si dva týdny zapisovat, co jste večer jedli, jak dlouho jste spali a jak vypadal obličej ráno. Příčinu tak často najdete rychleji než dalším krémem.' },

    { h2: 'Kdy s oteklým obličejem k lékaři' },
    { p: 'Občasný ranní otok po slané večeři nebo krátké noci většinou není důvod k obavám. Objednejte se k praktickému lékaři, když:' },
    { warn: [
      'otok trvá déle než 24 až 48 hodin, zhoršuje se nebo se vrací téměř každé ráno bez jasné příčiny',
      'k oteklým víčkům se přidají oteklé kotníky, pěnivá moč nebo celková únava, protože tak se mohou ozvat ledviny',
      'obličej otekl po nasazení nového léku nebo při léčbě kortikoidy, které ale nikdy nevysazujte sami',
      'máte další potíže, které mohou souviset se štítnou žlázou, například vystouplé oči, změnu hmotnosti nebo neobvyklou únavu'
    ] },
    { p: 'Ještě tentýž den vyhledejte pomoc, když:' },
    { warn: [
      'je otok jednostranný, bolestivý, horký nebo zarudlý, případně máte horečku',
      'otok souvisí s bolestí zubu nebo úrazem',
      'se zhorší vidění, bolí vás oko nebo s ním hůř hýbete',
      'jste těhotná nebo krátce po porodu a otekl vám obličej či ruce, zvlášť s bolestí hlavy, poruchou vidění nebo bolestí pod žebry, protože může jít o preeklampsii'
    ] },

    { h2: 'Kdy pomůže lymfatická masáž obličeje ve studiu' },
    { p: '[Lymfatická masáž obličeje](/masaze/lymfaticka-masaz-obliceje/) se hodí, když jste zdravá, otok je hlavně ráno a během dne ustupuje. Začínám na krku a za ušima, pak pokračuji přes čelist a tváře až k očnímu okolí. Většina klientek vidí rozdíl hned po ošetření a efekt zpravidla vydrží dva až tři dny.' },
    { p: 'Je fér dodat, že výzkumů o lymfatické masáži obličeje u zdravých lidí je zatím málo. Berte ji jako příjemnou péči s krátkodobým efektem, ne jako léčbu. Tukové váčky neodstraní a nemoc nevyřeší.' },
    { p: 'Ošetření trvá {{min:Lymfatická masáž obličeje}} minut a stojí {{price:Lymfatická masáž obličeje}}. Co je po lymfodrenáži běžné a kdy ji nedělám, popisuji v článku o [nežádoucích účincích lymfatické masáže](/blog/lymfaticka-masaz-nezadouci-ucinky/).' }
  ],

  faq: [
    { q: 'Proč mám ráno oteklý obličej?',
      a: 'Nejčastěji proto, že se tekutina v noci vleže usadí v jemné tkáni obličeje a víček. Přispívá k tomu slané jídlo, alkohol, málo spánku nebo alergie. Během dopoledne otok obvykle ustoupí.' },
    { q: 'Jak se rychle zbavit váčků pod očima?',
      a: 'Vstaňte, na pár minut přiložte studený obklad a jemně hlaďte kůži od nosu ke spánkům a po krku dolů. Pomůže to na váčky z tekutiny. Tukové váčky tím nezmizí.' },
    { q: 'Jak dlouho trvá oteklý obličej po alkoholu?',
      a: 'Je to individuální, většinou ustoupí během dne. Dejte si vodu, lehké jídlo a dopřejte si spánek. Pokud otok trvá déle než 24 až 48 hodin, poraďte se s lékařem.' },
    { q: 'Může oteklý obličej znamenat nemocné ledviny?',
      a: 'Může, ale samotný ranní otok to ještě neznamená. K lékaři jděte hlavně tehdy, když se k oteklým víčkům přidají oteklé kotníky nebo pěnivá moč. Pomůže vyšetření moči a krve.' },
    { q: 'Pomůže na váčky pod očima lymfatická masáž?',
      a: 'Ano, pokud jsou váčky z tekutiny. Efekt je dočasný, zpravidla dva až tři dny. Tukové váčky a povolenou kůži masáž neodstraní.' }
  ],

  sources: [
    ['Mayo Clinic: Bags under eyes', 'https://www.mayoclinic.org/diseases-conditions/bags-under-eyes/symptoms-causes/syc-20369927'],
    ['Cleveland Clinic: How to get rid of bags under your eyes', 'https://health.clevelandclinic.org/how-to-get-rid-of-bags-under-your-eyes'],
    ['MedlinePlus: Facial swelling', 'https://medlineplus.gov/ency/article/003105.htm'],
    ['NHS: Angioedema', 'https://www.nhs.uk/conditions/angioedema'],
    ['MSD Manual: Nephrotic syndrome', 'https://www.msdmanuals.com/home/kidney-disorders/kidney-filtering-disorders/nephrotic-syndrome'],
    ['VZP: Preeklampsie v těhotenství', 'https://www.vzp.cz/o-nas/tiskove-centrum/otazky-tydne/preeklampsie-v-tehotenstvi'],
    ['Marxen a kol., 2023: The Utility of Lymphatic Massage in Cosmetic Procedures', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10045879/']
  ],

  bookH: 'Objednejte se na lymfatickou masáž obličeje',
  bookText: 'Studio najdete v Praze 4 – Nusle, kousek od Pankráce a Vyšehradu. Termín si zarezervujete online za minutu nebo telefonicky.',
  disclaimer: 'Článek má informační charakter a nenahrazuje radu ani vyšetření lékaře.'
};
