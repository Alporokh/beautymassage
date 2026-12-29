# Admin panel (/admin/)

The studio edits a few facts; the site is rebuilt and published by itself in 1-2 minutes.

## What can be changed

| Tab | What | File |
|---|---|---|
| Цены | price and duration of each massage | `data/services.json` |
| Часы работы | opening hours, holidays and closed days | `data/hours.json`, `data/closures.json` |
| Контакты | phone, WhatsApp, e-mail, Instagram | `data/contacts.json` |
| Объявление | one short line above the header, in 3 languages, with dates | `data/notice.json` |
| Заявки | booking requests from the form (kept 12 months) | Cloudflare D1 |
| История | every save, with a button to go back | git history of `data/` |

Not editable on purpose: address, business name, massage names, page addresses, titles, headings,
page texts, Google data, tracking, legal texts, adding or removing pages.

## How a save works

`/admin/` -> check in `functions/admin/_site.js` -> one commit to `data/*.json` on `main` ->
`.github/workflows/build.yml` runs `tools/build.js` (rebuild + checks) -> commit -> Cloudflare publishes.
If the checks fail, nothing is published and the live site stays as it was.

## Set up once

1. **Cloudflare Zero Trust > Access > Applications**: self-hosted app for `beautymassage.cz/admin`
   (path `admin`). Policy: Allow, only the listed e-mails. Copy the application's AUD tag.
2. **GitHub > Fine-grained token**: only this repository; Contents: read and write, Actions: read.
   Note its expiry date: the panel stops saving on that day.
3. **Cloudflare D1**: create a database with EU jurisdiction (the privacy policy says EU data centres).
4. **Pages project > Settings**, Production:
   - `ACCESS_TEAM` = the name before `.cloudflareaccess.com`
   - `ACCESS_AUD` = the AUD tag
   - `GH_REPO` = `Alporokh/beautymassage`
   - `GH_TOKEN` = the token, as a secret
   - D1 binding `DB` = the database
5. Redeploy, open `/admin/`, change one price, check the site, then restore it in История.

Without steps 1 and 4 the panel answers "Access denied" to everybody.
Do step 3 before publishing the privacy policy text about the booking inbox.

## Not covered by the panel

- The e-mails sent by the advent calendar (`functions/api/_advent-apps-script.gs`) contain the phone number,
  and the calendar offers (`functions/api/_advent.js`) contain prices. Update both by hand before December.
- The Google profile: phone and hours have to be changed there as well.
- `sitemap.xml`: run `node tools/render-sitemap.js` only when pages are added or texts really change.
