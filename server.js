// Bol Billing server
//  - serves the app (public/index.html)
//  - saves every bill to data/bills.json
//  - sends bills on WhatsApp automatically (optional: WhatsApp Cloud API keys)
//  - emails a monthly report to Gmail on the 1st of every month (optional: Gmail App Password)
// Run:  node server.js   (Node 18+, no npm install needed)   or   docker compose up
const http = require('http'), fs = require('fs'), path = require('path'), tls = require('tls');

// ---------- settings from .env (all optional: the app starts without them) ----------
for (const name of ['.env', 'config.env']) {
  const f = path.join(__dirname, name);
  if (!fs.existsSync(f)) continue;
  for (const line of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
// placeholder values copied from .env.example ("your-...") count as not set
const env = k => { const v = (process.env[k] || '').trim(); return /^your[-@a-z]/i.test(v) ? '' : v; };
const PORT = +env('PORT') || 3000;
const WA_TOKEN = env('WA_TOKEN'), WA_PHONE_ID = env('WA_PHONE_NUMBER_ID');
const WA_TEMPLATE = env('WA_TEMPLATE'), WA_LANG = env('WA_TEMPLATE_LANG') || 'en', WA_VER = env('WA_API_VERSION') || 'v23.0';
const GMAIL_USER = env('GMAIL_USER'), GMAIL_PASS = env('GMAIL_APP_PASSWORD').replace(/\s+/g, '');
const REPORT_TO = env('REPORT_TO') || GMAIL_USER;
const SMTP_HOST = env('SMTP_HOST') || 'smtp.gmail.com', SMTP_PORT = +env('SMTP_PORT') || 465;
const TZ = env('REPORT_TZ') || 'Asia/Kolkata';
const SHOP = env('SHOP_NAME') || 'My Kirana Store';
const PUBLIC_URL = env('PUBLIC_URL').replace(/\/+$/, ''); // e.g. https://bol-billing.onrender.com: adds a PDF link to WhatsApp bills
const waOn = !!(WA_TOKEN && WA_PHONE_ID);
const emailOn = !!(GMAIL_USER && GMAIL_PASS);

// ---------- bill storage ----------
const DATA = path.join(__dirname, 'data');
fs.mkdirSync(DATA, { recursive: true });
const BILLS = path.join(DATA, 'bills.json'), STATE = path.join(DATA, 'state.json');
const readJSON = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
const writeJSON = (f, v) => { fs.writeFileSync(f + '.tmp', JSON.stringify(v)); fs.renameSync(f + '.tmp', f); };
let bills = readJSON(BILLS, []);
if (!Array.isArray(bills)) bills = [];

const num = v => (Number.isFinite(+v) ? +v : 0);
const str = (v, n = 120) => String(v ?? '').slice(0, n);
function cleanBill(b) {
  if (!b || !Number.isFinite(+b.id) || !Number.isFinite(+b.ts) || !Array.isArray(b.lines)) return null;
  return {
    id: +b.id, no: num(b.no), ts: +b.ts, mode: b.mode === 'upi' ? 'upi' : 'cash', total: num(b.total),
    phone: str(b.phone, 15).replace(/\D/g, ''), name: str(b.name, 60), wa: str(b.wa, 10), waVia: str(b.waVia, 10), key: str(b.key, 32).replace(/[^a-f0-9]/g, ''),
    lines: b.lines.slice(0, 200).map(l => ({ id: str(l.id, 40), name: str(l.name, 60), unit: str(l.unit, 6),
      price: num(l.price), cost: num(l.cost), qty: num(l.qty) }))
  };
}
function saveBill(raw) {
  const b = cleanBill(raw);
  if (!b) return false;
  const i = bills.findIndex(x => x.id === b.id);
  if (i >= 0) bills[i] = b; else bills.push(b);
  writeJSON(BILLS, bills);
  return true;
}

// ---------- monthly report ----------
const dayFmt = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });
const dayOf = ts => dayFmt.format(new Date(ts)); // "2026-11-30"
const r2 = n => Math.round(n * 100) / 100;
const rupees = n => { n = r2(n); return '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const monthName = m => MONTHS[+m.slice(5) - 1] + ' ' + m.slice(0, 4);

function monthReport(month) {
  const list = bills.filter(b => dayOf(b.ts).startsWith(month + '-'));
  const days = {}, cust = {};
  const tot = { n: 0, sales: 0, upi: 0, cash: 0, cost: 0 };
  for (const b of list) {
    const d = dayOf(b.ts);
    const s = days[d] || (days[d] = { n: 0, sales: 0, upi: 0, cash: 0, cost: 0 });
    const cost = b.lines.reduce((a, l) => a + l.qty * l.cost, 0);
    for (const t of [s, tot]) { t.n++; t.sales += b.total; t[b.mode] += b.total; t.cost += cost; }
    if (b.phone) {
      const c = cust[b.phone] || (cust[b.phone] = { phone: b.phone, name: '', n: 0, total: 0 });
      c.n++; c.total += b.total; if (b.name) c.name = b.name;
    }
  }
  const rows = Object.keys(days).sort().map(d => ({ day: d, ...days[d], profit: days[d].sales - days[d].cost }));
  tot.profit = tot.sales - tot.cost;
  return { month, rows, tot, customers: Object.values(cust).sort((a, b) => b.total - a.total) };
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
function reportHtml(r) {
  const td = 'style="padding:6px 10px;border-bottom:1px solid #eee;text-align:right"';
  const tdl = 'style="padding:6px 10px;border-bottom:1px solid #eee;text-align:left"';
  const th = 'style="padding:8px 10px;background:#d9480f;color:#fff;text-align:right"';
  const row = (cells, bold) => `<tr${bold ? ' style="font-weight:bold;background:#fff1e6"' : ''}>${cells.map((c, i) => `<td ${i ? td : tdl}>${c}</td>`).join('')}</tr>`;
  const t = r.tot;
  return `<div style="font-family:Arial,sans-serif;color:#1d1a16;max-width:720px">
<h2 style="color:#d9480f;margin:0 0 4px">${esc(SHOP)}: ${monthName(r.month)} report</h2>
<p style="margin:0 0 16px">Total sales <b>${rupees(t.sales)}</b> from <b>${t.n}</b> bills · ${t.profit >= 0 ? 'Profit' : 'Loss'} <b>${rupees(Math.abs(t.profit))}</b></p>
<h3>Day by day</h3>
<table style="border-collapse:collapse;width:100%;font-size:14px"><tr><th ${th.replace('right', 'left')}>Date</th><th ${th}>Bills</th><th ${th}>Sales</th><th ${th}>UPI</th><th ${th}>Cash</th><th ${th}>Profit</th></tr>
${r.rows.map(x => row([fmtDate(x.day), x.n, rupees(x.sales), rupees(x.upi), rupees(x.cash), rupees(x.profit)])).join('')}
${row(['MONTH TOTAL', t.n, rupees(t.sales), rupees(t.upi), rupees(t.cash), rupees(t.profit)], true)}</table>
<h3>Customers (${r.customers.length})</h3>
<table style="border-collapse:collapse;width:100%;font-size:14px"><tr><th ${th.replace('right', 'left')}>Name</th><th ${th}>Phone</th><th ${th}>Bills</th><th ${th}>Total spent</th></tr>
${r.customers.map(c => row([esc(c.name || '-'), '+' + c.phone, c.n, rupees(c.total)])).join('') || row(['No customers with phone numbers', '', '', ''])}</table>
<p style="color:#6b645a;font-size:12px;margin-top:16px">Profit = sales minus buying prices set in Stock. The same data is attached as a CSV file you can open in Excel.<br>Sent by Bol Billing.</p></div>`;
}
function reportCsv(r) {
  const q = v => /[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v);
  const lines = [[`${SHOP} - ${monthName(r.month)}`], [], ['Date', 'Bills', 'Sales', 'UPI', 'Cash', 'Profit']];
  for (const x of r.rows) lines.push([x.day, x.n, r2(x.sales), r2(x.upi), r2(x.cash), r2(x.profit)]);
  const t = r.tot;
  lines.push(['MONTH TOTAL', t.n, r2(t.sales), r2(t.upi), r2(t.cash), r2(t.profit)], [], ['Customer name', 'Phone', 'Bills', 'Total spent']);
  for (const c of r.customers) lines.push([c.name, '+' + c.phone, c.n, r2(c.total)]);
  return '﻿' + lines.map(l => l.map(q).join(',')).join('\r\n');
}

// ---------- minimal SMTP client (Gmail, TLS on port 465) ----------
function smtpSend({ to, subject, html, fileName, fileText }) {
  const b64 = s => Buffer.from(s, 'utf8').toString('base64');
  const wrap = s => s.replace(/.{1,76}/g, '$&\r\n');
  const bnd = 'bol' + Date.now().toString(36);
  const message = [
    `From: Bol Billing <${GMAIL_USER}>`, `To: <${to}>`, `Subject: =?UTF-8?B?${b64(subject)}?=`,
    `Date: ${new Date().toUTCString()}`, 'MIME-Version: 1.0', `Content-Type: multipart/mixed; boundary="${bnd}"`, '',
    `--${bnd}`, 'Content-Type: text/html; charset=UTF-8', 'Content-Transfer-Encoding: base64', '', wrap(b64(html)),
    `--${bnd}`, `Content-Type: text/csv; charset=UTF-8; name="${fileName}"`, `Content-Disposition: attachment; filename="${fileName}"`,
    'Content-Transfer-Encoding: base64', '', wrap(b64(fileText)), `--${bnd}--`
  ].join('\r\n');
  const steps = [[null, 220], ['EHLO bolbilling', 250], ['AUTH LOGIN', 334], [b64(GMAIL_USER), 334], [b64(GMAIL_PASS), 235],
    [`MAIL FROM:<${GMAIL_USER}>`, 250], [`RCPT TO:<${to}>`, 250], ['DATA', 354], [message + '\r\n.', 250], ['QUIT', 221]];
  return new Promise((resolve, reject) => {
    let step = 0, buf = '', done = false;
    const finish = err => { if (done) return; done = true; clearTimeout(timer); err ? (sock.destroy(), reject(err)) : (sock.end(), resolve()); };
    const sock = tls.connect({ host: SMTP_HOST, port: SMTP_PORT, servername: SMTP_HOST });
    const timer = setTimeout(() => finish(new Error('Email server did not answer (timeout)')), 20000);
    sock.setEncoding('utf8');
    sock.on('error', e => finish(new Error('Could not reach the email server: ' + e.message)));
    sock.on('data', d => {
      buf += d;
      let i;
      while ((i = buf.indexOf('\r\n')) >= 0) {
        const line = buf.slice(0, i); buf = buf.slice(i + 2);
        if (/^\d{3}-/.test(line)) continue; // multi-line reply continues
        if (+line.slice(0, 3) !== steps[step][1]) {
          const hint = step === 4 ? ' (check GMAIL_USER and GMAIL_APP_PASSWORD)' : '';
          return finish(new Error('Email server said: ' + line.slice(0, 160) + hint));
        }
        if (++step >= steps.length) return finish();
        sock.write(steps[step][0] + '\r\n');
      }
    });
  });
}
async function sendMonthReport(month) {
  const r = monthReport(month);
  await smtpSend({
    to: REPORT_TO, subject: `${SHOP}: ${monthName(month)} sales ${rupees(r.tot.sales)}, ${r.tot.n} bills`,
    html: reportHtml(r), fileName: `bol-billing-${month}.csv`, fileText: reportCsv(r)
  });
  console.log(`✓ ${monthName(month)} report emailed to ${REPORT_TO}`);
  return r;
}
// On the 1st (or the first time the server runs after it), email last month's report once.
function previousMonth() {
  let [y, m] = dayOf(Date.now()).split('-').map(Number);
  if (--m === 0) { m = 12; y--; }
  return `${y}-${String(m).padStart(2, '0')}`;
}
async function monthlyCheck() {
  if (!emailOn) return;
  const pm = previousMonth(), st = readJSON(STATE, {});
  if (st.lastReport === pm || !monthReport(pm).tot.n) return;
  try { await sendMonthReport(pm); st.lastReport = pm; writeJSON(STATE, st); }
  catch (e) { console.error('✗ Monthly report failed: ' + e.message); }
}

// ---------- PDF bill (no libraries: a small hand-written PDF with built-in Helvetica) ----------
const pdfClean = s => String(s ?? '').replace(/₹/g, 'Rs.').replace(/[×]/g, 'x').replace(/[^\x20-\x7E]/g, '').trim();
const pdfEsc = s => s.replace(/[\\()]/g, '\\$&');
const CW = { ' ': 278, '.': 278, ',': 278, ':': 278, '/': 278, '-': 333, '(': 333, ')': 333, '#': 556, '+': 584, 'R': 722, 's': 500, 'x': 500, 'k': 500, 'g': 556, 'L': 556, 'p': 556, 'c': 500, 't': 278 };
const textWidth = (s, size) => [...s].reduce((a, c) => a + (CW[c] || (/[0-9]/.test(c) ? 556 : /[A-Z]/.test(c) ? 667 : /[a-z]/.test(c) ? 500 : 556)), 0) * size / 1000;
const pdfMoney = n => 'Rs. ' + r2(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const qtyText = q => String(Math.round(q * 1000) / 1000);
function billPdf(b, shop) {
  const lines = Array.isArray(b.lines) ? b.lines.slice(0, 200) : [];
  const W = 420, H = Math.max(440, 330 + lines.length * 20), m = 32, ops = [];
  const ink = '0.11 0.10 0.09 rg', grey = '0.42 0.39 0.35 rg';
  const text = (s, x, y, size, bold, align) => {
    const t = pdfClean(s); if (!t) return;
    const xx = align === 'right' ? x - textWidth(t, size) : x;
    ops.push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf ${xx.toFixed(1)} ${y.toFixed(1)} Td (${pdfEsc(t)}) Tj ET`);
  };
  const rule = (y, w = 0.8) => ops.push(`0.85 0.82 0.78 RG ${w} w ${m} ${y} m ${W - m} ${y} l S`);
  // header band
  ops.push(`0.85 0.28 0.06 rg 0 ${H - 84} ${W} 84 re f`, '1 1 1 rg');
  text(shop || 'My Kirana Store', m, H - 46, 20, true);
  text('BILL', W - m, H - 46, 14, true, 'right');
  text('Thank you for shopping with us', m, H - 66, 10);
  ops.push(ink);
  let y = H - 112;
  const when = new Date(+b.ts || Date.now()).toLocaleString('en-IN', { timeZone: TZ, day: '2-digit', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
  text('Bill #' + (b.no || ''), m, y, 12, true); text(when, W - m, y, 10, false, 'right');
  y -= 18;
  const cust = [pdfClean(b.name), b.phone ? '+' + String(b.phone).replace(/\D/g, '') : ''].filter(Boolean).join('   ');
  if (cust) { ops.push(grey); text('Customer: ' + cust, m, y, 10); ops.push(ink); y -= 18; }
  y -= 8;
  const cQty = 236, cRate = 306, cAmt = W - m;
  text('Item', m, y, 10, true); text('Qty', cQty, y, 10, true, 'right'); text('Rate', cRate, y, 10, true, 'right'); text('Amount', cAmt, y, 10, true, 'right');
  y -= 8; rule(y, 1.2); y -= 16;
  for (const l of lines) {
    const name = pdfClean(l.name).slice(0, 26) || 'Item';
    text(name, m, y, 11); text(qtyText(+l.qty || 0) + ' ' + pdfClean(l.unit), cQty, y, 11, false, 'right');
    text(pdfMoney(+l.price || 0), cRate, y, 11, false, 'right'); text(pdfMoney((+l.qty || 0) * (+l.price || 0)), cAmt, y, 11, false, 'right');
    y -= 20;
  }
  y += 6; rule(y, 1.2); y -= 24;
  text('Total', m, y, 15, true); text(pdfMoney(+b.total || 0), cAmt, y, 15, true, 'right');
  y -= 22;
  text('Paid by ' + (b.mode === 'upi' ? 'UPI' : 'Cash'), m, y, 11);
  ops.push(grey); text('Generated by Bol Billing', W / 2 + textWidth('Generated by Bol Billing', 9) / 2, 24, 9, false, 'right');
  const content = ops.join('\n');
  const objs = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    `<< /Length ${Buffer.byteLength(content, 'latin1')} >>\nstream\n${content}\nendstream`,
    `<< /Title (${pdfEsc(pdfClean((shop || '') + ' Bill ' + (b.no || '')))}) /Producer (Bol Billing) >>`
  ];
  let out = '%PDF-1.4\n';
  const offs = objs.map((o, i) => { const at = Buffer.byteLength(out, 'latin1'); out += `${i + 1} 0 obj\n${o}\nendobj\n`; return at; });
  const xref = Buffer.byteLength(out, 'latin1');
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('') +
    `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info ${objs.length} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(out, 'latin1');
}
const pdfName = b => `Bill-${b.no || 'x'}-${dayOf(+b.ts || Date.now())}.pdf`;

// ---------- WhatsApp ----------
const clean = s => String(s ?? '').replace(/[\r\n\t]+/g, ' | ').replace(/ {4,}/g, '   ').trim().slice(0, 900) || '-';
async function sendWhatsApp(b) {
  const to = String(b.phone || '').replace(/\D/g, '');
  if (!/^91[6-9]\d{9}$/.test(to)) throw new Error('Invalid phone number');
  let doc = null;
  if (b.bill && Array.isArray(b.bill.lines)) {
    const buf = billPdf(b.bill, b.shop), filename = pdfName(b.bill);
    const fd = new FormData();
    fd.append('messaging_product', 'whatsapp'); fd.append('type', 'application/pdf');
    fd.append('file', new Blob([buf], { type: 'application/pdf' }), filename);
    const u = await fetch(`https://graph.facebook.com/${WA_VER}/${WA_PHONE_ID}/media`, { method: 'POST', headers: { Authorization: 'Bearer ' + WA_TOKEN }, body: fd });
    const uj = await u.json().catch(() => ({}));
    if (!u.ok || !uj.id) throw new Error('PDF upload failed: ' + ((uj.error && uj.error.message) || u.status));
    doc = { id: uj.id, filename };
  }
  const caption = clean(`${b.shop} - Bill #${b.no} - Total Rs. ${b.total} - Paid by ${b.mode}. Thank you!`);
  const body = WA_TEMPLATE
    ? { messaging_product: 'whatsapp', to, type: 'template', template: { name: WA_TEMPLATE, language: { code: WA_LANG },
        components: [...(doc ? [{ type: 'header', parameters: [{ type: 'document', document: doc }] }] : []),
          { type: 'body', parameters: [b.shop, b.no, b.items, b.total, b.mode].map(v => ({ type: 'text', text: clean(v) })) }] } }
    : doc ? { messaging_product: 'whatsapp', to, type: 'document', document: { ...doc, caption } }
      : { messaging_product: 'whatsapp', to, type: 'text', text: { body: String(b.text || '').slice(0, 4000) } };
  const r = await fetch(`https://graph.facebook.com/${WA_VER}/${WA_PHONE_ID}/messages`, {
    method: 'POST', headers: { Authorization: 'Bearer ' + WA_TOKEN, 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error((j.error && (j.error.error_user_msg || j.error.message)) || 'WhatsApp error ' + r.status);
  return j;
}

// ---------- HTTP ----------
async function readBody(req) {
  let raw = '';
  for await (const c of req) { raw += c; if (raw.length > 200000) throw new Error('too large'); }
  return JSON.parse(raw || '{}');
}
const mask = e => e ? e.replace(/^(.).*(@.*)$/, '$1•••$2') : '';

http.createServer(async (req, res) => {
  const json = (code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };
  const url = req.url.split('?')[0];
  try {
    if (req.method === 'GET' && url === '/api/status')
      return json(200, { whatsapp: waOn, mode: WA_TEMPLATE ? 'template' : 'text', email: emailOn, reportTo: mask(REPORT_TO), publicUrl: PUBLIC_URL });
    if (req.method === 'GET' && url === '/api/bills') return json(200, bills);
    if (req.method === 'POST' && url === '/api/bills') {
      const b = await readBody(req);
      return saveBill(b) ? json(200, { ok: true }) : json(400, { ok: false, error: 'Bad bill' });
    }
    if (req.method === 'POST' && url === '/api/send-report') {
      const { month } = await readBody(req);
      if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month || '')) return json(400, { ok: false, error: 'Bad month' });
      if (!emailOn) return json(503, { ok: false, error: 'Email not set up: add GMAIL_USER and GMAIL_APP_PASSWORD to .env and restart' });
      try { await sendMonthReport(month); return json(200, { ok: true, to: mask(REPORT_TO) }); }
      catch (e) { return json(502, { ok: false, error: e.message }); }
    }
    const pm = req.method === 'GET' && url.match(/^\/b\/(\d{10,16})-([a-f0-9]{16})\.pdf$/);
    if (pm) { // PDF link inside the WhatsApp message: needs the bill's secret key, so bills can't be guessed
      const b = bills.find(x => String(x.id) === pm[1] && x.key === pm[2]);
      if (!b) { res.writeHead(404); return res.end('Bill not found'); }
      const buf = billPdf(b, SHOP);
      res.writeHead(200, { 'Content-Type': 'application/pdf', 'Content-Disposition': `inline; filename="${pdfName(b)}"`, 'Content-Length': buf.length });
      return res.end(buf);
    }
    if (req.method === 'POST' && url === '/api/bill-pdf') {
      const { bill, shop } = await readBody(req);
      if (!bill || !Array.isArray(bill.lines)) return json(400, { ok: false, error: 'Bad bill' });
      const buf = billPdf(bill, shop || SHOP);
      res.writeHead(200, { 'Content-Type': 'application/pdf', 'Content-Disposition': `inline; filename="${pdfName(bill)}"`, 'Content-Length': buf.length });
      return res.end(buf);
    }
    if (req.method === 'POST' && url === '/api/send-bill') {
      const b = await readBody(req);
      if (!waOn) return json(503, { ok: false, error: 'WhatsApp is not set up yet (add keys to .env and restart)' });
      try {
        const j = await sendWhatsApp(b);
        console.log(`✓ Bill #${b.no} sent to +${b.phone}`);
        return json(200, { ok: true, id: j.messages && j.messages[0] && j.messages[0].id });
      } catch (e) { console.error(`✗ Bill #${b.no} to +${b.phone}: ${e.message}`); return json(502, { ok: false, error: e.message }); }
    }
    if (req.method === 'GET' && url === '/i18n.js') {
      res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache' });
      return fs.createReadStream(path.join(__dirname, 'public', 'i18n.js')).pipe(res);
    }
    if (req.method === 'GET' && (url === '/' || url === '/index.html')) {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
      return fs.createReadStream(path.join(__dirname, 'public', 'index.html')).pipe(res);
    }
    res.writeHead(404); res.end('Not found');
  } catch (e) { json(400, { ok: false, error: 'Bad request' }); }
}).listen(PORT, '0.0.0.0', () => {
  console.log(`Bol Billing is running → open http://localhost:${PORT} in Chrome`);
  console.log(`WhatsApp auto-send: ${waOn ? 'ON (' + (WA_TEMPLATE ? 'template ' + WA_TEMPLATE : 'text') + ')' : 'OFF (key not set)'}`);
  console.log(`Monthly email report: ${emailOn ? 'ON → ' + REPORT_TO : 'OFF (Gmail not set)'}`);
  setTimeout(monthlyCheck, 5000);
  setInterval(monthlyCheck, 60 * 60 * 1000);
});
