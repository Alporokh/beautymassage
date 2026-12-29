# Advent calendar 2026

From 1 to 24 December one door opens on beautymassage.cz each day, with one discounted treatment. A client opens today's door, leaves a name, phone and email, and gets a personal code such as `M4B-07-K3PX`. The code is valid for 14 days.

For each code:

- you get a Telegram message in the Order chat
- a new row appears at the top of the **Kódy** tab in the Google Sheet "Adventní kalendář 2026"
- the client gets an email with the code

Everything switches on by itself on 1 December and off on 25 December. You don't need to do anything on those days.

## One-time setup (about 15 minutes)

Do this once, signed in to the studio's Google account (beautymassage.prague@gmail.com).

1. Create a new Google Sheet and name it **Adventní kalendář 2026**.
2. In the Sheet, open **Extensions › Apps Script**. Delete what is there, paste the whole of `functions/api/_advent-apps-script.gs` from the website code, and save.
3. At the top, choose the function **setup** and click **Run**. Google asks for permission. Allow it: the script needs to edit this Sheet and send the code emails from your Gmail.
   - setup creates the three tabs, fills in the 24 offers and turns on the nightly check for expired codes.
   - Open **Execution log** and copy the long line after `SECRET`. Keep it private.
4. Click **Deploy › New deployment**, choose the type **Web app** and set:
   - Execute as: **Me**
   - Who has access: **Anyone**
   Click **Deploy** and copy the **Web app URL** (it ends with `/exec`).
5. In Cloudflare, open **Workers & Pages › the site › Settings › Variables and secrets** and add three variables to **Production**:
   - `ADVENT_SCRIPT_URL`: the Web app URL from step 4
   - `ADVENT_SECRET`: the SECRET from step 3 (choose the type **Secret**)
   - `ADVENT_SHEET_URL`: the address of the Sheet from your browser, so the Telegram message can link to it
6. Redeploy the site (**Deployments › latest › Retry deployment**) so the variables take effect.

Until this is done, the calendar still works and you still get every code in Telegram, with a note that it was not written to the Sheet. Without the Sheet, clients get no email, and one person can claim several codes on the same day.

## Editing the offers

Open the **Nabídky** tab. Each of the 24 rows is one day.

- **procedura_cs / _en / _ru**: the treatment name shown on the website in each language
- **cena_kc**: the full price; the site works out the discounted price and rounds it to 10 Kč
- **sleva_pct**: the discount, chosen from the list (0, 10, 15 or 20 %)
- **url_sluzby**: the treatment page the offer links to
- **darek_cs / _en / _ru**: a gift instead of a discount, such as "alginátová maska jako dárek". When filled in, the door shows 🎁 and the client pays the full price
- **cena_akce**: a set offer price in Kč, such as 950. When filled in, it replaces the discount

For a gift or a set price, set **sleva_pct** to 0.

Changes appear on the website within 10 minutes. Keep all 24 rows and don't change the **den** column. If a row is missing or broken, the site quietly goes back to the original 24 offers until it is fixed.

Visitors only ever see today's door and the days already past, so you can still change future days.

Codes that were already issued keep the treatment and price they were issued with.

## Reading the Sheet

**Kódy** has one row per code, newest at the top. When a client books or comes in, search for the code with Ctrl+F and set **stav**:

| stav | meaning |
|---|---|
| Vydáno | issued, not used yet (set automatically) |
| Rezervováno | the client has booked an appointment |
| Využito | the treatment is done |
| Vypršelo | 14 days passed without use (set automatically every night) |

Use **poznamka** for your own notes.

The script stops a client getting two codes on the same day: if the same phone number claims again that day, they get their earlier code back.

**Přehled** counts codes by state and by day and shows the five most popular days. It updates by itself.

## Turning the campaign off early

The campaign ends on its own on 25 December. To stop it sooner:

1. In Cloudflare, add the variable `ADVENT_TODAY` with the value `2026-12-25`.
2. Redeploy as in step 6 above.

The calendar page then shows the closing state, the banners disappear from the rest of the site, and no new codes can be claimed. Codes already issued stay valid. To turn the campaign back on, delete the variable and redeploy.

Delete `ADVENT_TODAY` (and redeploy) once 25 December has passed. While it is set, the site believes it is 25 December 2026 forever, so the winter state would never end.

## After the campaign

- Honour codes until their **plati_do** date. The last ones expire on 7 January 2027.
- The privacy policy promises that the advent data is deleted **by 30 June 2027**. Delete the rows in **Kódy** by then (or the whole Sheet).

## For the developer

- The pages are built by `tools/render-advent.js`. Run it before the other render scripts, because it also writes `advent-site.js`.
- The home page hero is chosen by `HERO` in `tools/render-home.js`: `'map'` (photo with dots, "What is bothering you today?", texts in `tools/hero-map.js`), `'winter'` (the window scene) or `'video'` (the oil video). Rebuild after changing it. With `'winter'`, the sign leads to the calendar block from 1 to 24 December and to the booking form afterwards. With `'map'`, visitors reach the calendar through the bar above the header, the menu and the block on the home page.
- For a 2027 calendar, update `YEAR` and `OFFERS` in `functions/api/_advent.js`, the dates in the strings, and the deletion date in the privacy policy.
