/* ============================================================
   Adventní kalendář 2026 - Google Apps Script for the sheet
   "Adventní kalendář 2026" (owned by the studio's Google account).

   Only the site's server (functions/api/advent.js) calls this script, with
   the shared SECRET. Visitors never reach it directly.

   One-time setup (see ADVENT-README.md):
     1. Extensions › Apps Script, paste this file, save.
     2. Run setup() once and allow access. It creates the tabs, fills the
        24 offers, adds the daily expiry trigger and logs the SECRET.
     3. Deploy › New deployment › Web app: execute as Me, access Anyone.
        The /exec URL goes to ADVENT_SCRIPT_URL on Cloudflare, the SECRET
        to ADVENT_SECRET.
   ============================================================ */

var TABS = { offers: 'Nabídky', codes: 'Kódy', stats: 'Přehled' };
var OFFER_HEAD = ['den', 'procedura_cs', 'procedura_en', 'procedura_ru', 'cena_kc', 'sleva_pct', 'url_sluzby', 'darek_cs', 'darek_en', 'darek_ru', 'cena_akce'];
var CODE_HEAD = ['kod', 'den', 'procedura', 'cena_po_sleve', 'jmeno', 'telefon', 'email', 'jazyk', 'vydano', 'plati_do', 'stav', 'poznamka'];
var STATES = ['Vydáno', 'Rezervováno', 'Využito', 'Vypršelo'];
var STATE_COLOURS = { 'Vydáno': '#FFF4D6', 'Rezervováno': '#DCEBFA', 'Využito': '#DDF2E1', 'Vypršelo': '#EEEEEE' };
var ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
var SITE = 'https://beautymassage.cz';

var SEED = [
  [1, 'Bukální masáž', 'Buccal Massage', 'Буккальный массаж', 800, 10, 'bukalni-masaz'],
  [2, 'Masáž Gua Sha', 'Gua Sha Massage', 'Массаж гуаша', 800, 10, 'gua-sha-masaz-obliceje'],
  [3, 'Medová masáž', 'Honey Massage', 'Медовый массаж', 1500, 15, 'medova-masaz'],
  [4, 'Lymfatická masáž obličeje', 'Facial Lymphatic Massage', 'Лимфодренажный массаж лица', 1000, 10, 'lymfaticka-masaz-obliceje'],
  [5, 'Masáž zad', 'Back Massage', 'Массаж спины', 700, 10, 'masaz-zad'],
  [6, 'Autorská masáž od Liudmyly', 'Signature Massage by Liudmyla', 'Авторский массаж от Людмилы', 1600, 0, 'autorska-masaz-obliceje', 'alginátová maska jako dárek', 'an alginate mask as a gift', 'альгинатная маска в подарок'],
  [7, 'Bukální masáž', 'Buccal Massage', 'Буккальный массаж', 800, 0, 'bukalni-masaz', 'masáž Gua Sha jako dárek', 'a Gua Sha massage as a gift', 'массаж гуаша в подарок'],
  [8, 'Vakuová masáž obličeje + alginátová maska', 'Vacuum (Cupping) Facial Massage + alginate mask', 'Вакуумный массаж лица + альгинатная маска', 1050, 0, 'vakuova-masaz-obliceje', '', '', '', 950],
  [9, 'Libovolná masáž', 'Any massage', 'Любой массаж', 0, 10, ''],
  [10, 'Autorská masáž od Liudmyly', 'Signature Massage by Liudmyla', 'Авторский массаж от Людмилы', 1600, 15, 'autorska-masaz-obliceje'],
  [11, 'Masáž hlavy', 'Head Massage', 'Массаж головы', 600, 10, 'masaz-hlavy'],
  [12, 'Vakuová masáž obličeje', 'Vacuum (Cupping) Facial Massage', 'Вакуумный массаж лица', 800, 15, 'vakuova-masaz-obliceje'],
  [13, 'Klasická masáž', 'Classic Massage', 'Классический массаж', 1300, 10, 'klasicka-masaz'],
  [14, 'Masáž krku, dekoltu a rukou', 'Neck, Décolleté & Hands Massage', 'Массаж шеи, декольте и рук', 1200, 10, 'masaz-krku-dekoltu-a-rukou'],
  [15, 'Lymfodrenážní masáž', 'Lymphatic Drainage Massage', 'Лимфодренажный массаж', 1500, 15, 'lymfaticka-masaz'],
  [16, 'Masáž bambusovými metličkami', 'Massage with Bamboo Whisks', 'Массаж бамбуковыми вениками', 1200, 10, 'masaz-bambusovymi-metlickami'],
  [17, 'Vakuová masáž těla', 'Vacuum (Cupping) Body Massage', 'Вакуумный массаж тела', 1200, 15, 'vakuova-masaz-tela'],
  [18, 'Sportovní masáž', 'Sports Massage', 'Спортивный массаж', 1600, 10, 'sportovni-masaz'],
  [19, 'Autorská masáž od Liudmyly', 'Signature Massage by Liudmyla', 'Авторский массаж от Людмилы', 1600, 10, 'autorska-masaz-obliceje'],
  [20, 'Dárkový poukaz', 'Gift voucher', 'Подарочный сертификат', 2000, 10, 'darkovy-poukaz'],
  [21, 'Lymfatická masáž obličeje + alginátová maska', 'Facial Lymphatic Massage + alginate mask', 'Лимфодренажный массаж лица + альгинатная маска', 1250, 15, 'lymfaticka-masaz-obliceje'],
  [22, 'Autorská masáž od Liudmyly + masáž hlavy', 'Signature Massage by Liudmyla + head massage', 'Авторский массаж от Людмилы + массаж головы', 2200, 10, 'autorska-masaz-obliceje'],
  [23, 'Medová masáž + masáž zad', 'Honey Massage + back massage', 'Медовый массаж + массаж спины', 2200, 10, 'medova-masaz'],
  [24, 'Libovolná procedura v lednu', 'Any treatment in January', 'Любая процедура в январе', 0, 20, '']
];

/* ---------------- web app ---------------- */

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.key !== secret_()) return out_({ ok: false, error: 'key' });
  if (p.action === 'offers') return out_({ ok: true, offers: offers_() });
  return out_({ ok: false, error: 'action' });
}

function doPost(e) {
  var b;
  try { b = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'json' }); }
  if (b.key !== secret_()) return out_({ ok: false, error: 'key' });
  if (b.action !== 'claim') return out_({ ok: false, error: 'action' });

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    return out_(claim_(b));
  } finally {
    lock.releaseLock();
  }
}

function claim_(b) {
  var sh = sheet_(TABS.codes);
  var tz = 'Europe/Prague';
  var today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  var phone = normPhone_(b.telefon_norm || b.telefon);
  var rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, CODE_HEAD.length).getValues() : [];

  // One code per phone per day: a repeat request gets its earlier code back.
  for (var i = 0; i < rows.length; i++) {
    var issued = rows[i][8] instanceof Date ? Utilities.formatDate(rows[i][8], tz, 'yyyy-MM-dd') : String(rows[i][8]);
    if (issued === today && normPhone_(rows[i][5]) === phone) {
      var until = rows[i][9] instanceof Date ? rows[i][9] : new Date(rows[i][9]);
      return {
        ok: true, existing: true, code: rows[i][0],
        plati_do: Utilities.formatDate(until, tz, 'yyyy-MM-dd'),
        plati_do_text: Utilities.formatDate(until, tz, 'd. M. yyyy')
      };
    }
  }

  var taken = {};
  rows.forEach(function (r) { taken[r[0]] = true; });
  var code = /^M4B-\d{2}-[A-Z0-9]{4}$/.test(b.code || '') && !taken[b.code] ? b.code : '';
  while (!code || taken[code]) code = makeCode_(b.day);

  var issuedOn = parseIso_(b.vydano) || new Date();
  var until = parseIso_(b.plati_do) || new Date(issuedOn.getTime() + 14 * 864e5);

  // Newest on top.
  sh.insertRowBefore(2);
  sh.getRange(2, 1, 1, CODE_HEAD.length).setValues([[
    code, +b.day, b.procedura, +b.cena_po_sleve || '', b.jmeno, b.telefon, b.email,
    String(b.jazyk || 'cs').toUpperCase(), issuedOn, until, 'Vydáno', ''
  ]]);
  sh.getRange(2, 9, 1, 2).setNumberFormat('d. M. yyyy');

  try { mail_(b, code, until); } catch (err) { sh.getRange(2, 12).setValue('E-mail se neodeslal'); }

  return {
    ok: true, existing: false, code: code,
    plati_do: Utilities.formatDate(until, tz, 'yyyy-MM-dd'),
    plati_do_text: Utilities.formatDate(until, tz, 'd. M. yyyy')
  };
}

/* ---------------- e-mail to the visitor ---------------- */

var MAIL = {
  cs: {
    subject: 'Váš adventní kód {code}',
    body: 'Dobrý den, {name},\n\nděkujeme, že jste si otevřeli dnešní okénko adventního kalendáře.\n\n' +
      'Váš kód: {code}\nNabídka: {offer}, {deal}\nRezervujte do: {until}\n\n' +
      'Děkujeme za váš zájem. V nejbližší době se vám ozveme a domluvíme si společný termín. Můžete nám také zavolat na +420 721 761 411.\n\n' +
      'Kód nelze kombinovat s dárkovými poukazy ani jinými slevami.\n\n' +
      'Massage 4 Beauty\nDěkanská vinice I 819/16, Praha 4 - Nusle\n' + SITE
  },
  en: {
    subject: 'Your advent code {code}',
    body: 'Hello {name},\n\nthank you for opening today\'s door of our advent calendar.\n\n' +
      'Your code: {code}\nOffer: {offer}, {deal}\nBook by: {until}\n\n' +
      'Thank you for your interest. We will be in touch shortly to agree a time that suits you. You can also call us on +420 721 761 411.\n\n' +
      'The code cannot be combined with gift vouchers or other discounts.\n\n' +
      'Massage 4 Beauty\nDěkanská vinice I 819/16, Prague 4 - Nusle\n' + SITE + '/en/'
  },
  ru: {
    subject: 'Ваш адвент-код {code}',
    body: 'Здравствуйте, {name}!\n\nСпасибо, что открыли сегодняшнее окошко адвент-календаря.\n\n' +
      'Ваш код: {code}\nПредложение: {offer}, {deal}\nЗапишитесь до: {until}\n\n' +
      'Спасибо за интерес. Мы свяжемся с вами в ближайшее время и договоримся об удобном времени. Можно также позвонить нам: +420 721 761 411.\n\n' +
      'Код не суммируется с подарочными сертификатами и другими скидками.\n\n' +
      'Massage 4 Beauty\nDěkanská vinice I 819/16, Прага 4 - Нусле\n' + SITE + '/ru/'
  }
};

function mail_(b, code, until) {
  var t = MAIL[b.jazyk] || MAIL.cs;
  var fill = function (s) {
    return s.replace(/\{code\}/g, code).replace(/\{name\}/g, String(b.jmeno).split(' ')[0])
      .replace(/\{offer\}/g, b.procedura_lang || b.procedura).replace(/\{pct\}/g, b.pct).replace(/\{deal\}/g, b.akce_lang || b.akce || '')
      .replace(/\{until\}/g, Utilities.formatDate(until, 'Europe/Prague', 'd. M. yyyy'));
  };
  MailApp.sendEmail({ to: b.email, subject: fill(t.subject), body: fill(t.body), name: 'Massage 4 Beauty' });
}

/* ---------------- daily expiry (trigger at 00:05) ---------------- */

function expireCodes() {
  var sh = sheet_(TABS.codes);
  if (sh.getLastRow() < 2) return;
  var range = sh.getRange(2, 10, sh.getLastRow() - 1, 2);   // plati_do, stav
  var vals = range.getValues();
  // Compare Prague calendar dates as text, whatever the script's own time zone is.
  var tz = 'Europe/Prague';
  var today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  var changed = false;
  vals.forEach(function (r) {
    var until = r[0] instanceof Date ? r[0] : new Date(r[0]);
    if (isNaN(until)) return;
    if (r[1] === 'Vydáno' && Utilities.formatDate(until, tz, 'yyyy-MM-dd') < today) { r[1] = 'Vypršelo'; changed = true; }
  });
  if (changed) sh.getRange(2, 11, vals.length, 1).setValues(vals.map(function (r) { return [r[1]]; }));
}

/* ---------------- one-time setup ---------------- */

function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone('Europe/Prague');

  // Nabídky
  var off = sheet_(TABS.offers, true);
  if (off.getLastRow() < 2) {
    off.getRange(1, 1, 1, OFFER_HEAD.length).setValues([OFFER_HEAD]);
    off.getRange(2, 1, SEED.length, OFFER_HEAD.length).setValues(SEED.map(function (r) {
      return [r[0], r[1], r[2], r[3], r[4], r[5], r[6] ? SITE + '/masaze/' + r[6] + '/' : '',
        r[7] || '', r[8] || '', r[9] || '', r[10] || ''];
    }));
  }
  styleHeader_(off, OFFER_HEAD.length);
  off.getRange('F2:F25').setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(['0', '10', '15', '20'], true).setAllowInvalid(false).build());

  // Kódy
  var codes = sheet_(TABS.codes, true);
  codes.getRange(1, 1, 1, CODE_HEAD.length).setValues([CODE_HEAD]);
  styleHeader_(codes, CODE_HEAD.length);
  var stav = codes.getRange('K2:K');
  stav.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATES, true).setAllowInvalid(false).build());
  codes.setConditionalFormatRules(STATES.map(function (s) {
    return SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(s)
      .setBackground(STATE_COLOURS[s]).setRanges([stav]).build();
  }));
  codes.getRange('I2:J').setNumberFormat('d. M. yyyy');
  if (!codes.getFilter()) codes.getRange(1, 1, Math.max(codes.getMaxRows(), 2), CODE_HEAD.length).createFilter();

  // Přehled: formulas only
  var st = sheet_(TABS.stats, true);
  st.clear();
  st.getRange('A1:B1').setValues([['Stav', 'Počet']]);
  st.getRange('A2:B7').setFormulas([
    ['="Vydáno celkem"', '=COUNTA(Kódy!A2:A)'],
    ['="Vydáno"', '=COUNTIF(Kódy!K2:K,"Vydáno")'],
    ['="Rezervováno"', '=COUNTIF(Kódy!K2:K,"Rezervováno")'],
    ['="Využito"', '=COUNTIF(Kódy!K2:K,"Využito")'],
    ['="Vypršelo"', '=COUNTIF(Kódy!K2:K,"Vypršelo")'],
    ['="Konverze"', '=IFERROR((B4+B5)/B2,0)']
  ]);
  st.getRange('B7').setNumberFormat('0 %');
  st.getRange('D1:F1').setValues([['Den', 'Procedura', 'Kódů']]);
  var perDay = [];
  for (var d = 1; d <= 24; d++) {
    perDay.push([d, '=IFERROR(INDEX(Nabídky!B:B,MATCH(' + d + ',Nabídky!A:A,0)),"")', '=COUNTIF(Kódy!B2:B,' + d + ')']);
  }
  st.getRange(2, 4, 24, 3).setValues(perDay);
  st.getRange('H1').setValue('Top 5 okének');
  st.getRange('H2').setFormula('=IFERROR(SORTN(FILTER(D2:F25,F2:F25>0),5,0,3,FALSE),"Zatím žádné kódy")');
  [st.getRange('A1:B1'), st.getRange('D1:F1'), st.getRange('H1')].forEach(function (r) { r.setFontWeight('bold'); });
  st.setFrozenRows(1);

  // Order: Kódy first, it is where the studio works.
  ss.setActiveSheet(codes); ss.moveActiveSheet(1);
  ss.setActiveSheet(off); ss.moveActiveSheet(2);
  ss.setActiveSheet(st); ss.moveActiveSheet(3);
  var def = ss.getSheetByName('List 1') || ss.getSheetByName('Sheet1') || ss.getSheetByName('Лист1');
  if (def && ss.getSheets().length > 3 && def.getLastRow() === 0) ss.deleteSheet(def);

  // Daily expiry at about 00:05 Prague time.
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'expireCodes') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('expireCodes').timeBased().everyDays(1).atHour(0).nearMinute(5).inTimezone('Europe/Prague').create();

  Logger.log('SECRET (paste into Cloudflare as ADVENT_SECRET): ' + secret_());
}

/* ---------------- helpers ---------------- */

function secret_() {
  var props = PropertiesService.getScriptProperties();
  var s = props.getProperty('SECRET');
  if (!s) { s = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''); props.setProperty('SECRET', s); }
  return s;
}

function offers_() {
  var sh = sheet_(TABS.offers);
  var v = sh.getDataRange().getValues();
  var head = v.shift();
  return v.filter(function (r) { return r[0] !== ''; }).map(function (r) {
    var o = {}; head.forEach(function (h, i) { o[h] = r[i]; }); return o;
  });
}

function sheet_(name, create) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(name) || (create ? ss.insertSheet(name) : null);
}

function styleHeader_(sh, n) {
  sh.getRange(1, 1, 1, n).setFontWeight('bold').setBackground('#1E3A2B').setFontColor('#F6F1E7');
  sh.setFrozenRows(1);
}

function normPhone_(p) {
  var n = String(p || '').replace(/\D/g, '');
  if (n.indexOf('00') === 0) n = n.slice(2);
  if (n.length === 9) n = '420' + n;
  return n;
}

function makeCode_(day) {
  var s = 'M4B-' + ('0' + day).slice(-2) + '-';
  for (var i = 0; i < 4; i++) s += ABC.charAt(Math.floor(Math.random() * ABC.length));
  return s;
}

function parseIso_(s) {
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
  // Noon, so the date stays the same in Prague whatever the script time zone is.
  return m ? new Date(+m[1], +m[2] - 1, +m[3], 12) : null;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
