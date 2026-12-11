/* Blog post: Czech only for now (a Russian version comes after review).
   Body blocks are rendered by tools/render-blog.js:
     p, note        paragraph (note = small italic)
     h2, h3         headings
     ul, warn       bullet lists (warn = the contraindication style)
     steps          numbered steps: [title, text]
   Inline [label](/path/) becomes a link; {{min:Name}} / {{price:Name}} read
   the treatment's minutes / CZK from content.js, so the post never drifts
   from the price list. FAQ answers stay plain text: the FAQPage schema must
   repeat the visible copy word for word. */
module.exports = {
  slug: 'lymfaticka-masaz-nezadouci-ucinky',
  published: '2026-12-11',
  modified: '2026-12-11',
  title: 'Lymfatická masáž: nežádoucí účinky a kdy ji nedělat',
  description: 'Po lymfatické masáži častěji močíte, máte žízeň nebo jste unavení – během dne to odezní. Kdy masáž nedělat a jak se na ni připravit.',
  h1: 'Lymfatická masáž: nežádoucí účinky, kdy ji nedělat a co čekat po první návštěvě',
  crumb: 'Nežádoucí účinky lymfatické masáže',
  eyebrow: 'Blog · Lymfatická masáž',
  hero: { src: '29-lymfaticka-masaz-photo.webp', w: 1376, h: 768, alt: 'Lymfatická masáž zad ve studiu Massage 4 Beauty v Praze 4' },
  ogImage: 'liudmila-massage-blog-article.jpeg',
  // the CS service pages that link to this post ("Přečtěte si také")
  services: ['lymfaticka-masaz', 'lymfaticka-masaz-obliceje', 'presoterapie'],
  bookTreatment: 'Lymfodrenážní masáž',

  lead: 'Lymfatická masáž je velmi jemná a u zdravého člověka šetrná. Po ní můžete častěji chodit na záchod, mít větší žízeň nebo cítit mírnou únavu – je to přirozená reakce těla a během dne odezní. Masáž ale nedělám při horečce a akutním zánětu, trombóze, nádorovém onemocnění v aktivní léčbě, srdečním či ledvinovém selhávání a v prvním trimestru těhotenství.',

  body: [
    { p: 'Klientky se mě před první lymfodrenáží ptají pořád na totéž: co se bude dít, jestli to bolí a kdy je lepší přijít jindy. Odpovídám tady stejně, jako to vysvětluji ve svém studiu v Praze 4 – Nusle.' },

    { h2: 'Co je lymfatická masáž' },
    { p: 'Lymfatická masáž, nazývaná také lymfodrenáž, je jemná ruční technika. Pomalými rytmickými tahy podporuje přirozený odtok lymfy k mízním uzlinám. Na rozdíl od klasické masáže se nepracuje silným tlakem do svalu, ale těsně pod kůží, kde vedou lymfatické cévy. Proto je masáž příjemná a nebolí.' },

    { h2: 'Nežádoucí účinky: co je po lymfatické masáži normální' },
    { p: 'Po lymfodrenáži se mohou objevit tři reakce. Jsou přirozenou odpovědí těla na rozproudění lymfy a během dne odezní:' },
    { ul: [
      'častější močení – tělo odvádí tekutinu, kterou masáž uvolnila,',
      'žízeň – tělo potřebuje doplnit vodu, kterou vylučuje,',
      'mírná únava nebo ospalost – masáž je pomalá a hluboce zklidňuje nervový systém.'
    ] },
    { p: 'Po masáži vám doporučuji vypít během dne alespoň dva litry vody. Pokud vás po masáži cokoli znepokojí, zavolejte mi na +420 721 761 411. Při horečce, bolesti nebo náhlém otoku jedné nohy vyhledejte lékaře.' },

    { h2: 'Kdy lymfatickou masáž nedělat' },
    { p: 'Před první masáží se vždy ptám na zdravotní stav. Při některých onemocněních lymfatickou masáž nedělám vůbec, při jiných jen se souhlasem vašeho lékaře.' },
    { h3: 'Lymfatickou masáž těla nedělám' },
    { warn: [
      'při akutním zánětu nebo horečce',
      'při trombóze a zánětech žil',
      'při nádorovém onemocnění v aktivní léčbě',
      'při srdečním nebo ledvinovém selhávání',
      'v prvním trimestru těhotenství'
    ] },
    { h3: 'Jen se souhlasem vašeho lékaře' },
    { ul: [
      'těhotenství od druhého trimestru – šetrná masáž nohou často pomáhá při otocích',
      'onemocnění lymfatického systému',
      'období po operaci nebo estetickém zákroku – souhlas dává lékař, který zákrok prováděl'
    ] },
    { p: 'U [lymfatické masáže obličeje](/masaze/lymfaticka-masaz-obliceje/) k tomu přibývá opar nebo zánět na pleti a zvýšená činnost štítné žlázy bez konzultace s lékařem. [Přístrojová lymfodrenáž nohou](/masaze/presoterapie/) má vlastní seznam – navíc například závažná onemocnění cév, otevřené rány na nohách a těhotenství bez konzultace s lékařem.' },
    { note: 'Nejste si jistí? Zavolejte mi před rezervací na +420 721 761 411 a probereme to.' },

    { h2: 'Jak probíhá první návštěva' },
    { p: '[Lymfatická masáž těla](/masaze/lymfaticka-masaz/) trvá {{min:Lymfodrenážní masáž}} minut a stojí {{price:Lymfodrenážní masáž}}. Před první masáží se vás zeptám na zdravotní stav a na to, co vás trápí.' },
    { steps: [
      ['Uvolnění mízních uzlin', 'Začínám vždy na krku a v podklíčkové oblasti, aby měla lymfa kam odtékat.'],
      ['Vlastní lymfodrenáž', 'Pomalými tahy vedu lymfu od končetin k srdci – nohy, břicho a paže podle vaší potřeby.'],
      ['Zklidnění', 'Na závěr chvíli odpočíváte. Během dne pak vypijte alespoň dva litry vody.']
    ] }
  ],

  faq: [
    { q: 'Jak často chodit na lymfatickou masáž?',
      a: 'Když řešíte otoky nebo těžké nohy, nejlépe funguje série 5 až 10 masáží, jedna až dvě týdně. Výsledek pak udrží jedna masáž za měsíc.' },
    { q: 'Kdy nechodit na lymfatickou masáž?',
      a: 'Máte-li horečku nebo akutní zánět, termín přesuňte. Při trombóze, nádorovém onemocnění v aktivní léčbě, srdečním či ledvinovém selhávání a v prvním trimestru těhotenství lymfatickou masáž nedělám.' },
    { q: 'Bolí lymfatická masáž?',
      a: 'Nebolí. Tlak je velmi lehký a působí jen těsně pod kůží, takže po masáži nebolí ani svaly.' },
    { q: 'Můžu na lymfatickou masáž v těhotenství?',
      a: 'V prvním trimestru ne. Později často pomáhá šetrná masáž nohou při otocích, ale jen s předchozím souhlasem vašeho lékaře.' },
    { q: 'Jaký je rozdíl mezi ruční a přístrojovou lymfodrenáží?',
      a: 'Ruční lymfodrenáž dělám rukama. U přístrojové máte na sobě kompresní kalhoty, které se rytmicky nafukují a vyfukují. Obě metody lze kombinovat.' }
  ],

  bookH: 'Objednejte se na lymfatickou masáž',
  bookText: 'Studio najdete v Praze 4 – Nusle, kousek od Pankráce a Vyšehradu. Termín si zarezervujete online za minutu nebo telefonicky.',
  disclaimer: 'Článek nenahrazuje radu lékaře. Máte-li chronické onemocnění, zeptejte se před první masáží svého lékaře.'
};
