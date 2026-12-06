// functions/api/advent.js
// Advent calendar 2026.
//
//   GET  /api/advent?lang=cs     today's offer and the past ones, by the Prague
//                                 date on the server; never a future offer
//   POST /api/advent             claim today's code (JSON body, see onRequestPost)
//
// The Google Sheet is reached through its Apps Script web app
// (functions/api/_advent-apps-script.gs), which stores the code, keeps one code per
// phone per day and e-mails the visitor. This file sends the Telegram message,
// so the bot token stays where /api/inquiry already uses it.
//
// Settings on the Pages project:
//   BOT_TOKEN, CHAT_ID, TURNSTILE_SECRET   shared with /api/inquiry
//   ADVENT_SCRIPT_URL   the Apps Script web app URL (…/exec)
//   ADVENT_SECRET       the same random string as the script's SECRET property
//   ADVENT_SHEET_URL    link to the sheet, for the Telegram message
//   ADVENT_TODAY        optional, YYYY-MM-DD, only to test other days on a preview
import {
  CAMPAIGN, CODE_DAYS, LANGS, loadOffers, pragueDate, phaseOf, discounted, czk,
  plusDays, makeCode, codeFits, normPhone, json, esc, dealOf } from "./_advent.js";

export async function onRequestGet({ request, env, waitUntil }) {
  const url = new URL(request.url);
  const lang = LANGS.includes(url.searchParams.get("lang")) ? url.searchParams.get("lang") : "cs";
  const date = pragueDate(env);
  const phase = phaseOf(date);
  const out = { phase, day: phase === "live" ? date.d : null, today: null, past: [] };

  if (phase === "live") {
    const offers = await loadOffers(env, { waitUntil });
    const pick = o => ({ day: o.day, name: o[lang], pct: o.pct, slug: o.slug, ...dealOf(o, lang) });
    out.past = offers.filter(o => o.day < date.d).map(pick);
    const t = offers.find(o => o.day === date.d);
    if (t) out.today = { ...pick(t), price: t.price, newPrice: t.price ? discounted(t) : 0 };
  }
  // Short cache: the answer changes at midnight, a minute late is fine.
  return json(out, 200, { "Cache-Control": "public, max-age=60" });
}

export async function onRequestPost({ request, env, waitUntil }) {
  try {
    const b = await request.json();
    if (b.website) return json({ ok: true, code: "" });   // honeypot

    const name = String(b.name || "").trim().slice(0, 100);
    const phone = String(b.phone || "").trim().slice(0, 40);
    const email = String(b.email || "").trim().slice(0, 120);
    const lang = LANGS.includes(b.lang) ? b.lang : "cs";
    const placement = String(b.placement || "calendar_page").replace(/[^a-z_]/g, "").slice(0, 30);

    if (!name || !phone || !email) return json({ ok: false, error: "missing" }, 400);
    if (normPhone(phone).length < 11) return json({ ok: false, error: "phone" }, 400);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ ok: false, error: "email" }, 400);
    if (!b.consent) return json({ ok: false, error: "consent" }, 400);

    const captcha = await verifyTurnstile(b.turnstile, env, request);
    if (!captcha) return json({ ok: false, error: "captcha" }, 403);

    const date = pragueDate(env);
    if (phaseOf(date) !== "live") return json({ ok: false, error: "closed" }, 409);
    const offers = await loadOffers(env, { waitUntil });
    const offer = offers.find(o => o.day === date.d);
    if (!offer) return json({ ok: false, error: "closed" }, 409);

    // The page shows a code before the form is sent; keep it if it is well
    // formed for today, the sheet still checks that it is unique.
    let code = codeFits(b.code, date.d) ? String(b.code) : makeCode(date.d);
    let expires = plusDays(date, CODE_DAYS);
    let existing = false, sheetOk = false;
    const price = offer.price ? discounted(offer) : 0;

    if (env.ADVENT_SCRIPT_URL && env.ADVENT_SECRET) {
      try {
        const res = await fetch(env.ADVENT_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain" },
          body: JSON.stringify({
            key: env.ADVENT_SECRET, action: "claim", code, day: date.d,
            procedura: offer.cs, procedura_lang: offer[lang], pct: offer.pct,
            akce: dealOf(offer, "cs").deal, akce_lang: dealOf(offer, lang).deal,
            cena: offer.price, cena_po_sleve: price,
            jmeno: name, telefon: phone, telefon_norm: normPhone(phone), email, jazyk: lang,
            vydano: plusDays(date, 0).iso, plati_do: expires.iso, plati_do_text: expires.text,
          }),
        });
        const r = await res.json();
        if (r && r.ok) {
          code = r.code; existing = !!r.existing; sheetOk = true;
          if (r.plati_do_text) expires = { text: r.plati_do_text, iso: r.plati_do };
        }
      } catch (e) { /* the lead still goes to Telegram below */ }
    }

    // A repeat request from the same phone gets the same code and no new message.
    if (!existing) {
      const d = dealOf(offer, "cs");
      const deal = d.kind === "gift" ? `${offer.cs} (${czk(offer.price)}) + ${d.deal}`
        : d.kind === "fixed" ? `${offer.cs} ${d.deal} místo ${czk(offer.price)}`
        : offer.price ? `${offer.cs} −${offer.pct} %, ${czk(price)} místo ${czk(offer.price)}`
        : `${offer.cs}, −${offer.pct} %`;
      const text =
        `🎄 <b>Adventní kalendář, den ${date.d}</b>\n` +
        `${esc(deal)}\n` +
        `Kód: <b>${esc(code)}</b>, platí do ${expires.text}\n` +
        `${esc(name)}, ${esc(phone)}, ${esc(email)}\n` +
        `Jazyk: ${lang.toUpperCase()}\n` +
        (env.ADVENT_SHEET_URL ? `Tabulka: ${esc(env.ADVENT_SHEET_URL)}` :
          "") +
        (sheetOk ? "" : `\n⚠️ Do tabulky se kód nezapsal, doplňte ho ručně.`);
      const tg = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: env.CHAT_ID, text, parse_mode: "HTML", disable_web_page_preview: true }),
      });
      // Without the sheet and without Telegram the lead would be lost.
      if (!tg.ok && !sheetOk) return json({ ok: false, error: "send" }, 502);
    }

    return json({
      ok: true, code, expires: expires.text, existing,
      treatment: offer.slug || "any", value: price || undefined, campaign: CAMPAIGN, placement,
    });
  } catch (e) {
    return json({ ok: false, error: "server" }, 500);
  }
}

// Same check as /api/inquiry: a token counts only once Cloudflare confirms it.
const TURNSTILE_TEST_SECRET = "1x0000000000000000000000000000000AA";
async function verifyTurnstile(token, env, request) {
  if (!token) return false;
  // The test secret accepts any token, so it is only allowed on a local dev server.
  const local = /^(localhost|127\.0\.0\.1)$/.test(new URL(request.url).hostname);
  const secret = env.TURNSTILE_SECRET || (local ? TURNSTILE_TEST_SECRET : "");
  if (!secret) return false;
  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  const ip = request.headers.get("CF-Connecting-IP");
  if (ip) body.append("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    return !!(await res.json()).success;
  } catch (e) {
    return false;
  }
}
