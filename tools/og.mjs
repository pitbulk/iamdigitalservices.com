// Renders the social preview images (1200x630) and the PNG icons with local Google Chrome:
//   node tools/og.mjs
// Writes static/og/<slug>.png, src/assets/logo-512.png, src/assets/apple-touch-icon.png and
// src/assets/favicon-48.png, all with the company mark src/assets/brand-mark.png.
// Run it again after adding a product or a landing page, and commit the images: the build in
// GitHub Actions only copies them.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { company } from '../src/content/company.mjs';
import { allProducts, bySlug, platforms } from '../src/content/products.mjs';
import { landings } from '../src/content/landings.mjs';
import { compareIndex, comparisons } from '../src/content/comparisons.mjs';
import { esc, icon, money } from '../src/render/html.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!existsSync(CHROME)) throw new Error(`Chrome not found at ${CHROME}: set CHROME=/path/to/chrome`);

// Stop Chrome if this script dies, when the shared test-runs helper of this machine is there.
let guard = () => {};
const helper = join(process.env.HOME || '', '.test-runs/test-runs.mjs');
if (existsSync(helper)) ({ guard } = await import(helper));

const font = 'ui-rounded,"SF Pro Rounded","Nunito",system-ui,-apple-system,"Segoe UI",sans-serif';
// The official product icon, inlined as a data URL (the card page is loaded from memory).
const dataUrl = (logo) => `data:${logo.endsWith('.svg') ? 'image/svg+xml' : 'image/png'};base64,${readFileSync(join(root, 'src', logo)).toString('base64')}`;
// The company mark: a white cut-out of the fingerprint, used as a mask and filled with a colour.
const mark = `data:image/png;base64,${readFileSync(join(root, 'src/assets/brand-mark.png')).toString('base64')}`;
const maskCss = `-webkit-mask:url(${mark}) center/contain no-repeat;mask:url(${mark}) center/contain no-repeat`;
const card = ({ kicker, title, sub, chip, iconName, logo, tile }) => `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;font-family:${font};color:#171a2b;background:#f6f7fb;
background-image:radial-gradient(620px 420px at 95% 0,#d9f5ef,transparent 65%),radial-gradient(560px 380px at 0 0,#e4e1ff,transparent 65%);
padding:64px 72px;display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:16px;font-weight:800;font-size:30px}
.top .mark{width:46px;height:46px;background:linear-gradient(135deg,#4f46e5,#0d9488);${maskCss}}
.main{flex:1;display:flex;flex-direction:column;justify-content:center;gap:22px;max-width:870px}
.kicker{font-size:22px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#4f46e5}
h1{font-size:${title.length > 48 ? 58 : 68}px;line-height:1.06;letter-spacing:-.03em;font-weight:800}
p{font-size:28px;line-height:1.35;color:#5a6078}
.foot{display:flex;justify-content:space-between;align-items:center}
.chip{font-size:26px;font-weight:800;color:#fff;background:linear-gradient(90deg,#4f46e5,#0d9488);padding:12px 26px;border-radius:99px}
.url{font-size:24px;color:#5a6078;font-weight:700}
.badge{position:absolute;right:72px;top:150px;width:150px;height:150px;border-radius:36px;background:#fff;display:grid;place-items:center;color:#4f46e5;box-shadow:0 30px 60px -30px rgba(23,26,43,.35)}
.badge svg{width:84px;height:84px}
.badge.logo{overflow:hidden;background:none}.badge.logo img{width:100%;height:100%;display:block}
.badge.logo.tile{background:#fff;padding:24px;box-sizing:border-box}.badge.logo.tile img{object-fit:contain}
</style></head><body>
<div class="top"><span class="mark"></span><span>${esc(company.name)}</span></div>
${logo ? `<div class="badge logo${tile ? ' tile' : ''}"><img src="${dataUrl(logo)}" alt=""></div>` : iconName ? `<div class="badge">${icon(iconName)}</div>` : ''}
<div class="main"><div class="kicker">${esc(kicker)}</div><h1>${esc(title)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</div>
<div class="foot">${chip ? `<span class="chip">${esc(chip)}</span>` : '<span></span>'}<span class="url">iamdigitalservices.com</span></div>
</body></html>`;

const logo = (size) => `<!doctype html><html><head><style>*{margin:0}body{width:${size}px;height:${size}px;display:grid;place-items:center;
background:linear-gradient(135deg,#4f46e5,#0d9488)}.mark{width:64%;height:64%;background:#fff;${maskCss}}</style></head><body><span class="mark"></span></body></html>`;

const chipOf = (p) => (p.price ? `${money(p.price, p.currency)} · one-time` : p.source ? 'Open source' : p.status === 'soon' ? 'Coming soon' : p.platform === 'matomo' && p.buy ? 'Matomo Marketplace' : 'On request');
const jobs = [
  { file: 'static/og/default.png', w: 1200, h: 630, html: card({ kicker: 'Identity · Security · Compliance', title: 'Secure sign-in for Magento, from the maintainer of the SAML toolkits', sub: 'SAML and OpenID Connect SSO, SCIM provisioning and passkeys. php-saml, python3-saml, ruby-saml.', chip: 'Pay once, own it' }) },
  ...landings.map((l) => ({ file: `static/og/${l.slug}.png`, w: 1200, h: 630, html: card({ kicker: l.kicker, title: l.h1, sub: null, chip: l.price.from ? `From ${money(l.price.from)} · one-time` : 'Coming soon', iconName: l.icon, logo: bySlug[l.products[0]]?.logo }) })),
  { file: 'static/og/compare.png', w: 1200, h: 630, html: card({ kicker: compareIndex.kicker, title: compareIndex.h1, sub: 'SAML SSO, OpenID Connect SSO and SCIM provisioning: price, editions and checks, with sources.', chip: compareIndex.chip }) },
  ...comparisons.map((cmp) => ({ file: `static/og/${cmp.slug}.png`, w: 1200, h: 630, html: card({ kicker: cmp.kicker, title: cmp.h1, sub: null, chip: cmp.chip, logo: bySlug[cmp.primary]?.logo }) })),
  ...allProducts.map((p) => ({ file: `static/og/${p.slug}.png`, w: 1200, h: 630, html: card({ kicker: platforms[p.platform].label, title: p.name, sub: p.short.length > 140 ? `${p.short.slice(0, 137).replace(/\s+\S*$/, '')}…` : p.short, chip: chipOf(p), iconName: p.icon, logo: p.logo, tile: p.logoTile }) })),
  { file: 'src/assets/logo-512.png', w: 512, h: 512, html: logo(512) },
  { file: 'src/assets/apple-touch-icon.png', w: 180, h: 180, html: logo(180) },
  { file: 'src/assets/favicon-48.png', w: 48, h: 48, html: logo(48) },
];

const port = 9300 + Math.floor(Math.random() * 400);
const profile = mkdtempSync(join(tmpdir(), 'og-chrome-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
guard(chrome, { profile, removeProfile: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  for (let i = 0; i < 50; i++) { try { await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); break; } catch { await sleep(200); } }
  const tab = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const pending = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Page.enable');
  const frame = (await send('Page.getFrameTree')).result.frameTree.frame.id;
  for (const j of jobs) {
    await send('Emulation.setDeviceMetricsOverride', { width: j.w, height: j.h, deviceScaleFactor: 1, mobile: false });
    await send('Page.setDocumentContent', { frameId: frame, html: j.html });
    await sleep(120);
    const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: j.w, height: j.h, scale: 1 } });
    const file = join(root, j.file);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
  }
  ws.close();
  console.log(`Wrote ${jobs.length} images.`);
} finally {
  const exited = new Promise((r) => chrome.once('exit', r));
  chrome.kill();
  await Promise.race([exited, sleep(5000)]);
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
