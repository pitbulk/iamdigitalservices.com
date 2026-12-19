// Page shell: <head>, header, footer, and the floating day/night switch.
import { company, nav, site } from '../content/company.mjs';
import { landings } from '../content/landings.mjs';
import { esc, icon, join, mailto } from './html.mjs';
import { graph } from './seo.mjs';

export const themes = {
  halo: { label: 'Halo', mode: 'Day', color: '#f6f7fb' },
  terminal: { label: 'Terminal', mode: 'Night', color: '#0b0f14' },
};

// Runs before the first paint: the saved choice, else the system preference.
const themeBoot = `(function(){var d=document.documentElement,t;try{t=localStorage.getItem('theme')}catch(e){}
if(t!=='halo'&&t!=='terminal')t=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'terminal':'halo';d.setAttribute('data-theme',t)})();`;

const year = new Date().getFullYear();

// Brand suffix only while the title stays short enough for search results (about 65 characters).
export const fullTitle = (page) => {
  if (page.title.includes(company.name)) return page.title;
  const t = `${page.title} | ${company.name}`;
  return t.length <= 65 ? t : page.title;
};

// Cookieless Matomo, only when configured in company.mjs (site.analytics).
const analytics = () => {
  const { matomoUrl, matomoSiteId } = site.analytics;
  if (!matomoUrl || !matomoSiteId) return '';
  const u = matomoUrl.endsWith('/') ? matomoUrl : `${matomoUrl}/`;
  return `<script>var _paq=window._paq=window._paq||[];_paq.push(['disableCookies']);_paq.push(['trackPageView']);_paq.push(['enableLinkTracking']);
(function(){var u=${JSON.stringify(u)};_paq.push(['setTrackerUrl',u+'matomo.php']);_paq.push(['setSiteId',${JSON.stringify(String(matomoSiteId))}]);
var g=document.createElement('script');g.async=true;g.src=u+'matomo.js';document.head.appendChild(g)})();</script>`;
};

export function layout(page) {
  const url = `${site.url}${page.path}`;
  const title = fullTitle(page);
  const image = `${site.url}${page.image || '/og/default.png'}`;
  const indexable = page.id !== 'notfound';
  const v = site.verification;
  return `<!doctype html>
<html lang="en" data-theme="halo">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>${themeBoot}</script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.desc)}">
${indexable ? `<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<link rel="alternate" type="text/markdown" href="${page.path}index.md" title="This page in Markdown">` : '<meta name="robots" content="noindex">'}
<link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt">
${v.google ? `<meta name="google-site-verification" content="${esc(v.google)}">\n` : ''}${v.bing ? `<meta name="msvalidate.01" content="${esc(v.bing)}">\n` : ''}<meta name="author" content="${esc(company.legal)}">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="${themes.halo.color}" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="${themes.terminal.color}" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="${page.id === 'product' ? 'product' : 'website'}">
<meta property="og:site_name" content="${esc(company.name)}">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(page.title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.desc)}">
<meta name="twitter:image" content="${image}">
<link rel="icon" href="/assets/favicon-48.png" type="image/png" sizes="48x48">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
${page.videos?.length ? '<link rel="preconnect" href="https://i.ytimg.com">\n' : ''}<link rel="stylesheet" href="/assets/site.css">
${indexable ? `<script type="application/ld+json">${graph(page)}</script>` : ''}
<script src="/assets/site.js" defer></script>
${analytics()}
</head>
<body class="page-${page.id}">
<a class="skip" href="#main">Skip to content</a>
<header class="site-head"><div class="wrap">
<a class="brand" href="/"><span class="brand-mark" aria-hidden="true"></span><span>${esc(company.name)}</span></a>
<div class="head-tools">
<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
</div>
<nav class="nav" id="nav" aria-label="Main">${join(nav, (n) => `<a href="${n.href}"${n.id === page.section ? ' aria-current="page"' : ''}>${esc(n.label)}</a>`)}</nav>
</div></header>
<main id="main">
${page.body}
</main>
${footer()}
${themeSwitch()}
</body>
</html>
`;
}

// Day/night switch, floating in the corner: Halo by day, Terminal on the night shift.
// Hidden until site.js runs, so it never shows as a button that does nothing.
const themeSwitch = () => `<button class="theme-switch" type="button" role="switch" aria-checked="false" aria-label="Night shift (dark theme)" hidden>
<span class="ts-tip" aria-hidden="true"><span class="tip-halo">Clock in for the night shift</span><span class="tip-terminal">$ sudo lights --on</span></span>
<span class="ts-track" aria-hidden="true"><span class="ts-sky"><i></i><i></i><i></i><i></i></span><span class="ts-knob">${icon('sun', 'i ts-sun')}${icon('moon', 'i ts-moon')}</span></span>
</button>`;

function footer() {
  return `<footer class="site-foot"><div class="wrap">
<div class="foot-brand"><a class="brand" href="/"><span class="brand-mark" aria-hidden="true"></span><span>${esc(company.name)}</span></a>
<p>${esc(company.tagline)}. ${esc(company.city)}, since ${company.founded}.</p>
<p class="foot-social"><a href="${company.github}" rel="noopener" aria-label="GitHub">${icon('github')}</a><a href="${company.youtube}" rel="noopener" aria-label="YouTube">${icon('youtube')}</a><a href="${mailto('Enquiry')}" aria-label="Email">${icon('mail')}</a></p></div>
<div><h2>Magento solutions</h2><ul>${join(landings, (l) => `<li><a href="/${l.slug}/">${esc(l.menu)}</a></li>`)}</ul></div>
<div><h2>Products</h2><ul><li><a href="/products/#commercial">Commercial extensions</a></li><li><a href="/products/#open-source">Open source</a></li><li><a href="/videos/">Videos</a></li><li><a href="${company.marketplace}" rel="noopener">Adobe Marketplace</a></li></ul></div>
<div><h2>Company</h2><ul><li><a href="/services/">Services</a></li><li><a href="/about/">Sixto Martín</a></li><li><a href="${mailto('Enquiry')}">${esc(company.email)}</a></li><li><a href="${company.sponsor}" rel="noopener">Sponsor the toolkits</a></li></ul></div>
<p class="foot-legal">© ${year} ${esc(company.legal)}</p>
</div></footer>`;
}
