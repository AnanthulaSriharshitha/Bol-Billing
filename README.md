# Bol Billing: voice-first billing counter for kirana stores

**Theme:** Livelihoods and small business

A kirana shopkeeper taps the mic once and speaks the order in Telugu, Hindi or English,
e.g. "రెండు కేజీల షుగర్… మూడు మ్యాగీ…" or "do kilo cheeni, teen Maggi".
The bill builds itself, and the customer pays by cash or a UPI QR with the amount filled in.
The app announces "₹245 received via UPI" out loud and sends the bill to the customer's WhatsApp.
Stock goes down with every sale, and a day and month summary shows sales, UPI, cash and profit.

## Run it

### With Docker (one command)
```
docker compose up --build
```
Open **http://localhost:3000** in **Google Chrome** (or Edge), tap the mic, and click **Allow**.

### Without Docker
You need Node.js 18 or newer. No `npm install` is needed.
```
node server.js
```
Then open http://localhost:3000.

**No keys are needed to start.** Billing, voice input, UPI QR, announcements, stock and the day and month summaries all work out of the box.
WhatsApp auto-send and the monthly Gmail report are optional. Until their keys are set, they show
"key not set", and the app offers a **Send manually** WhatsApp link instead.

> Voice input uses the browser's built-in speech recognition (Web Speech API), so it needs Chrome or Edge,
> an internet connection, and the page opened on `localhost` or `https`.

## Optional keys (.env)
Copy `.env.example` to `.env`, fill in what you want, and restart.

| Key | What it does |
|---|---|
| `SHOP_NAME` | Shop name used in emails and PDF bills |
| `PUBLIC_URL` | The app's public address once hosted: adds a PDF bill link to WhatsApp messages |
| `WA_TOKEN`, `WA_PHONE_NUMBER_ID` | Send bills automatically through the WhatsApp Cloud API |
| `WA_TEMPLATE`, `WA_TEMPLATE_LANG` | Approved template name (leave empty for plain text) |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | Email the monthly report through Gmail (needs a Google App Password) |
| `REPORT_TO` | Where to send the report (defaults to `GMAIL_USER`) |

The shop's UPI ID is set in the app under **⚙ Settings**, or in `public/index.html` (`SHOP_UPI`).

## How it works

**Bill (middle tab)**
1. Choose the language: **Telugu, Hindi or English**. The mic listens in that language, and the whole interface (buttons, messages, item names, announcements) switches to it.
2. Tap the mic once and say items one after another. The mic keeps listening until you tap it again.
3. The parser turns each phrase into item + quantity + unit:
   - number words in every language
   - "aadha" = 0.5, "dedh" = 1.5, "paav" = 0.25, "darjan" = ×12
   - grams converted to kg
   - English loanwords written in local scripts (షుగర్, शुगर)
   - fuzzy matching and inflected forms (కిలోలు, কেজির)
   - the best of up to 4 recognition alternatives
4. Unknown words get a teach box: pick the item once and the word is remembered.
5. **Take payment**: the customer's WhatsApp number is optional (only needed to send the bill). Then choose **Cash**, or **UPI** to show a QR (`upi://pay`) with the amount filled in.
6. The payment is announced with text-to-speech in the same language, and a **PDF bill** is made by the server (no libraries).
   With WhatsApp keys, it is sent to the customer automatically as a document, with no taps. Without them, **Send on WhatsApp** opens the customer's chat directly with the bill written out (plus a link to the PDF when `PUBLIC_URL` is set). Stock is reduced.

**Records (left tab): Day / Month**
- **Day:** total sales, bills, UPI credited, cash in drawer, profit, top items, every bill.
- **Month:** one row per day plus a **month total** row, the customer list with phone numbers, and **Email report**.

**Stock (right tab)**
Left, sold and % finished. Low-stock alerts, restock by voice ("20 packet Maggi aaya"), and edit selling and buying prices plus local names.

**Monthly email**
On the 1st of every month, or the first time the server runs after it, the server emails last month's report: a day-by-day table, the month total, customers, and a CSV attachment.

## Project structure
```
server.js            Node server: serves the app, stores bills, WhatsApp + Gmail (no dependencies)
public/index.html    The whole app: UI, voice parser, billing, stock, summaries
public/i18n.js       Telugu / Hindi / English interface text
data/bills.json      Saved bills (created automatically)
docker-compose.yml   One-command start on port 3000
.env.example         Optional keys with placeholder values
```

## Setting up the optional services

**WhatsApp Cloud API**
1. On developers.facebook.com, create an app and add WhatsApp.
2. Under **API Setup**, copy the temporary token and the phone number ID, and verify up to 5 test recipients.
3. Bills are sent as a **PDF document**. Without a template, each recipient must message the test number first (24-hour window).
   To send at any time, submit a Utility template with a **Document header** and this body, then set `WA_TEMPLATE`:
   `Thank you for shopping at {{1}}! Bill #{{2}}: {{3}}. Total paid: Rs. {{4}} by {{5}}.`

**Gmail**
1. In your Google Account, turn on 2-Step Verification.
2. Go to **Security → App passwords**, create one, and put it in `GMAIL_APP_PASSWORD`.
