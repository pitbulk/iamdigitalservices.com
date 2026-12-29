// Every page of the site. Each function returns
// { path, id, section, title, desc, body, crumbs, schema, videos, pageType, image }.
// crumbs, schema and videos feed the structured data (seo.mjs); the Markdown copy is in markdown.mjs.
import * as c from '../content/company.mjs';
import { allProducts, bySlug, commercial, openSource, platforms, statusLabel } from '../content/products.mjs';
import { landings } from '../content/landings.mjs';
import { CHECKED, CHECKED_ISO, COMPARE_PATH, compareIndex, comparisonFor, comparisonPath, comparisonScope, comparisons } from '../content/comparisons.mjs';
import { videos } from '../content/videos.mjs';
import { connectionGroups, connections, WAREHOUSE_DEMO, WAREHOUSE_SLUG, warehouseBase } from '../content/warehouse.mjs';
import { nbh, breadcrumbs, checks, cta, esc, ext, icon, join, mailto, money, pad, pageHead, section, tags } from './html.mjs';
import * as seo from './seo.mjs';
import { buyActions, connectionList, docsList, platformLabel, priceBox, productGrid, productIcon, productUrl, related, statusBadge, video, videoNote } from './components.mjs';

const cards = (items, cls = '') => `<div class="grid cards ${cls}">${join(items, (it, i) =>
  `<article class="card"><span class="num">${pad(i + 1)}</span><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p>${tags(it.tags)}</article>`)}</div>`;

/* ================================================================== Home */

// The platform in the headline is typed over in turn (site.js). The page itself says Magento, and the
// word sits on a line of its own so the rest of the headline never rewraps while it changes.
const HERO_PLATFORMS = ['Magento', 'WordPress', 'Moodle', 'Matomo', 'LimeSurvey', 'TikiWiki', 'OsTicket'];
const rotator = `<span class="rot-line"><span class="rot" data-words="${esc(HERO_PLATFORMS.join('|'))}"><span class="rot-w hl">${HERO_PLATFORMS[0]}</span></span>,</span>`;

function hero() {
  const term = `<div class="hero-visual v-terminal term" role="img" aria-label="Console showing a sign-in being verified: signature valid, audience matches, not replayed, user provisioned, event logged.">
<div class="term-bar"><i></i><i></i><i></i><span>iam ~ verify</span></div>
<pre><span class="c">$</span> iam verify --response saml.xml
<span class="ok">ok</span>  signature      RSA-SHA256, cert pinned
<span class="ok">ok</span>  audience       matches service provider
<span class="ok">ok</span>  replay         assertion not seen before
<span class="ok">ok</span>  provisioning   user created, role mapped
<span class="ok">ok</span>  audit log      event sent to SIEM
<span class="c">$</span> <b class="cur">_</b></pre></div>`;
  const panel = `<div class="hero-visual v-halo panel"><p class="panel-title">Covered in one engagement</p><ul>
<li><b>Authentication</b><span>SAML, OpenID Connect, passkeys</span></li>
<li><b>Authorization</b><span>Roles from your directory groups</span></li>
<li><b>Provisioning</b><span>SCIM 2.0 user lifecycle</span></li>
<li><b>Compliance</b><span>GDPR and PCI DSS evidence</span></li></ul></div>`;
  return `<section class="hero"><div class="wrap hero-grid">
<div><p class="pill">SAML · OpenID Connect · SCIM · Passkeys</p>
<h1>Secure <span class="hl">sign-in</span> for ${rotator} from the maintainer of the SAML toolkits</h1>
<p class="lead">${esc(c.company.legal)} maintains the SAML toolkits for PHP, Python and Ruby, and builds single sign-on, passkeys, provisioning and audit-ready controls for Magento, Matomo, LimeSurvey and OsTicket.</p>
<p class="actions"><a class="btn" href="/products/">Explore the products</a> <a class="btn ghost" href="${mailto('Enquiry')}">Talk to an engineer</a></p></div>
${panel}${term}
</div></section>`;
}

function suite() {
  return section('suite', { kicker: 'Magento identity suite', title: 'Sign-in for Magento, done to the standard', lead: 'Four extensions that work on their own or together, on Luma, Hyvä and headless storefronts. Pay once on the Adobe Commerce Marketplace.' },
    `<div class="grid suite">${join(landings, (l) => `<a class="card suite-card" href="/${l.slug}/">${productIcon({ icon: l.icon, logo: bySlug[l.products[0]]?.logo })}
<h3>${esc(l.menu)}</h3><p>${esc(l.h1)}</p><span class="card-price">${l.price.from ? `From ${money(l.price.from)} <small>one-time</small>` : 'Coming soon'}</span><span class="more">Learn more ${icon('arrow')}</span></a>`)}</div>`);
}

const stats = () => `<section class="sec sec-stats" id="stats"><div class="wrap">
<div class="stats">${join(c.stats, (s) => `<div class="stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`)}</div>
<p class="note">${esc(c.statsNote)}</p>
</div></section>`;

// The open source cards show the logos of other projects: say whose they are (the Ruby logo's
// license, CC BY-SA 2.5, asks for this credit).
const logoNote = '<p class="note small">The language and application logos belong to their owners and show what each project is for. Ruby logo © 2006 Yukihiro Matsumoto, <a href="https://creativecommons.org/licenses/by-sa/2.5/" rel="noopener">CC BY-SA 2.5</a>.</p>';

const toolkitTeaser = () => section('toolkits', { kicker: 'Open source', title: 'The SAML toolkits', lead: 'Libraries that add SAML single sign-on to an application. MIT licensed, maintained by IAM Digital Services.' },
  `${productGrid(openSource.filter((p) => p.platform === 'toolkit' && p.status === 'maintained'))}
<p class="note">${esc(c.statsNote)} <a href="${c.company.sponsor}" rel="noopener">Sponsor the toolkits</a>.</p>${logoNote}`);

const founderTeaser = () => `<section class="sec sec-founder" id="founder"><div class="wrap founder-teaser">
<div class="monogram" aria-hidden="true">SM</div>
<div><p class="kicker">${esc(c.founder.role)}</p><h2>${esc(c.founder.name)}</h2><p class="lead">${esc(c.founder.short)}</p>
<p><a class="btn ghost" href="/about/">Read his background</a></p></div>
</div></section>`;

const standards = () => section('standards', { kicker: 'Standards', title: 'Protocols and regulations we work with' },
  `<dl class="standards">${join(c.standards, ([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)}</dl>`);

const featuredVideo = () => section('watch', { kicker: 'See it working', title: 'Short demos of every extension', lead: 'Real stores, real identity providers. No slides.' },
  `<div class="video-row">${video('GUvcBEyFsWo')}${video('huignXf6eqM')}</div>${videoNote}<p><a class="btn ghost" href="/videos/">All videos</a></p>`);

export function home() {
  return {
    path: '/', id: 'home', section: 'home',
    title: 'SAML, OIDC, SCIM and passkeys for Magento | IAM Digital Services',
    desc: 'SAML and OpenID Connect SSO, SCIM provisioning and passkeys for Magento and Adobe Commerce, paid once. By the maintainer of php-saml, python3-saml and ruby-saml.',
    videos: ['GUvcBEyFsWo', 'huignXf6eqM'],
    schema: [seo.itemList({ path: '/' }, landings.map((l) => [l.title, `/${l.slug}/`]))],
    body: [hero(), suite(),
      section('pillars', { kicker: 'What we do', title: 'Identity, security and compliance', lead: c.company.intro }, cards(c.pillars, 'cols-3')),
      stats(), featuredVideo(), toolkitTeaser(),
      section('reasons', { kicker: 'Why us', title: 'A small company with a long record' }, cards(c.reasons, 'cols-3')),
      founderTeaser(), standards(), cta()].join('\n'),
  };
}

/* ================================================================== Products */

const filters = [
  ['all', 'All'],
  ['magento', 'Magento'],
  ['matomo', 'Matomo'],
  ['limesurvey', 'LimeSurvey'],
  ['osticket', 'OsTicket'],
  ['open', 'Open source'],
];

export function products() {
  const group = (key, list) => list.length
    ? `<div class="pgroup" data-group="${key}"><div class="pgroup-head"><h3>${esc(platforms[key].label)}</h3><p>${esc(platforms[key].note)}</p></div>${productGrid(list)}</div>`
    : '';
  const byPlatform = (list, key) => list.filter((p) => p.platform === key);
  const nC = commercial.length;
  const nO = openSource.length;
  const body = [
    pageHead({ kicker: 'Products', title: 'Identity and security extensions', lead: 'Commercial extensions for Magento, Matomo, LimeSurvey and OsTicket, and the open source SAML toolkits and plugins we publish. Pick one to see its features, videos, documentation and where to get it.' }),
    `<section class="sec sec-catalogue"><div class="wrap">
<header class="sec-head" id="commercial"><p class="kicker">Commercial · ${nC} products</p><h2>Extensions with support</h2><p class="lead">Licensed products with documentation, updates and direct support from the author. Magento extensions are a one-time purchase on the Adobe Commerce Marketplace. Matomo plugins have a yearly license, sold by InnoCraft Ltd on the Matomo Marketplace. LimeSurvey plugins are a one-time purchase, sold by Survey Consulting.</p></header>
<div class="filters" role="group" aria-label="Filter the products" hidden>${join(filters, ([k, l], i) => `<button type="button" data-filter="${k}" aria-pressed="${i === 0}">${esc(l)}</button>`)}</div>
<div class="catalogue-part" data-part="commercial" data-head="commercial">${group('magento', byPlatform(commercial, 'magento'))}${group('matomo', byPlatform(commercial, 'matomo'))}${group('limesurvey', byPlatform(commercial, 'limesurvey'))}${group('osticket', byPlatform(commercial, 'osticket'))}</div>
<div class="catalogue-part" id="open-source" data-part="open"><header class="sec-head"><p class="kicker">Open source · ${nO} projects</p><h2>Toolkits and plugins</h2><p class="lead">Free software we wrote and maintain for the community. The toolkits live in the <a href="${c.company.github}" rel="noopener">SAML-Toolkits</a> organization on GitHub.</p></header>
${group('toolkit', byPlatform(openSource, 'toolkit'))}${group('plugin', byPlatform(openSource, 'plugin'))}
<p class="note">${esc(c.statsNote)} Stars as shown on GitHub in December 2026. <a href="${c.company.sponsor}" rel="noopener">Sponsor the toolkits</a>.</p>${logoNote}</div>
<p class="empty" hidden>No product matches this filter.</p>
</div></section>`,
    cta('Not sure which extension fits?', 'Describe your setup and we will tell you what you need, and what you do not.', 'Which extension?'),
  ].join('\n');
  return {
    path: '/products/', id: 'products', section: 'products',
    title: 'Magento, Matomo, LimeSurvey and OsTicket SSO, and SAML toolkits',
    desc: 'SSO extensions for Magento, Matomo, LimeSurvey and OsTicket (SAML, OpenID Connect, SCIM, passkeys) and the open source SAML toolkits for PHP, Python and Ruby.',
    pageType: 'CollectionPage',
    crumbs: [['Home', '/'], ['Products', '/products/']],
    schema: [seo.itemList({ path: '/products/' }, allProducts.map((p) => [p.name, productUrl(p)]))],
    body,
  };
}

// The link to the comparison page, inside the product description (the only place that links to it).
// An add-on names the products it needs, with their price, before anything else.
function requiresBox(p) {
  const r = p.requires;
  if (!r) return '';
  const items = r.slugs.map((s) => bySlug[s]).filter(Boolean)
    .map((q) => `<li><a href="${productUrl(q)}">${esc(q.name)}</a>${q.price ? ` <small>${money(q.price, q.currency)} one-time</small>` : ''}</li>`);
  const head = r.any ? `Requires one of these extensions${r.note ? `, ${esc(r.note)}` : ''}` : `Requires${r.note ? ` (${esc(r.note)})` : ''}`;
  return `<div class="req-box"><b>${head}</b><ul>${items.join('')}${join(r.extra || [], (x) => `<li>${esc(x)}</li>`)}</ul></div>`;
}

// An unmaintained open source project points to the commercial product that replaces it.
function upgradeLink(p) {
  const q = p.upgrade && bySlug[p.upgrade.slug];
  if (!q) return '';
  return `<p class="compare-link"><a href="${productUrl(q)}"><b>Commercial version: ${esc(q.name)}</b><span>${esc(p.upgrade.note)}${q.price ? ` · ${money(q.price, q.currency)} one-time` : ''} ${icon('arrow')}</span></a></p>`;
}

function cmpLink(p) {
  const cmp = comparisonFor(p.slug);
  if (!cmp) return '';
  return `<p class="compare-link"><a href="${comparisonPath(cmp)}"><b>Compared with miniOrange</b><span>${esc(comparisonScope(cmp))} ${icon('arrow')}</span></a></p>`;
}

export function product(p) {
  const open = p.platform === 'toolkit' || p.platform === 'plugin';
  const crumbs = [['Products', '/products/'], [open ? 'Open source' : 'Commercial', open ? '/products/#open-source' : '/products/#commercial'], [p.name, productUrl(p)]];
  const glance = [
    ['Platform', open ? `${platformLabel(p)}${p.lang ? ` · ${p.lang}` : ''}` : platformLabel(p)],
    ['Status', statusLabel[p.status]],
    p.marketName && p.marketName !== p.name ? [p.store ? `Name on the ${p.store}` : 'Marketplace name', p.marketName] : null,
    p.version ? ['Marketplace version', p.version] : null,
    p.release ? ['Latest release', p.release] : null,
    p.stars ? ['GitHub stars', p.stars] : null,
    p.installs ? ['Active installations', p.installs] : null,
    p.downloads ? ['Downloads', p.downloads] : null,
    p.licenseName ? ['License', p.licenseName] : null,
    p.rating ? ['Rating', p.rating] : null,
  ].filter(Boolean);
  const vids = p.videos || [];
  const main = `<div class="pmain">
<div class="prose">${join(p.text, (t) => `<p>${esc(t)}</p>`)}</div>
${cmpLink(p)}${upgradeLink(p)}${requiresBox(p)}
${vids.length ? `<h2 class="h-sub" id="video">Video</h2><div class="video-row ${vids.length === 1 ? 'one' : ''}">${join(vids, (v) => video(v))}</div>${videoNote}` : ''}
${p.providerVideos?.length ? `<h2 class="h-sub" id="provider-videos">With your identity provider</h2><div class="video-grid">${join(p.providerVideos, (v) => `<article class="vcard">${video(v.id, { title: v.title, image: v.image })}</article>`)}</div>${vids.length ? '' : videoNote}` : ''}
<h2 class="h-sub">Features</h2>${checks(p.features)}
${p.compatibility?.length ? `<h2 class="h-sub">Compatibility</h2>${checks(p.compatibility)}` : ''}
${p.license ? `<h2 class="h-sub">License</h2><p>${esc(p.license)}</p>` : ''}
${connectionList(p)}
</div>`;
  const aside = `<aside class="pside">${priceBox(p)}
<div class="sidebox"><h2>At a glance</h2><dl class="glance">${join(glance, ([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)}</dl></div>
<div class="sidebox"><h2>Documentation</h2>${docsList(p)}</div>
${p.landing ? `<a class="sidebox landing-link" href="/${p.landing}/"><b>Why it is different</b><span>Comparison, use cases and FAQ ${icon('arrow')}</span></a>` : ''}
</aside>`;
  const rel = related(p.related);
  return {
    path: productUrl(p), id: 'product', section: 'products',
    title: p.seoTitle || p.name,
    ref: p,
    desc: describe(p),
    image: `/og/${p.slug}.png`,
    crumbs: [['Home', '/'], ['Products', '/products/'], [p.name, productUrl(p)]],
    schema: [seo.software(p, productUrl(p), platformLabel(p))],
    videos: p.videos || [],
    body: [
      `<header class="page-head product-head"><div class="wrap">${breadcrumbs(crumbs)}
<p class="kicker">${esc(platformLabel(p))}</p><div class="ph-title">${productIcon(p, { big: true, alt: `${p.name} icon` })}<h1>${esc(p.name)}</h1></div>
<p class="lead">${esc(p.short)}</p><p class="ph-meta">${statusBadge(p)}${tags(p.tags)}</p></div></header>`,
      `<section class="sec sec-product"><div class="wrap product-layout">${main}${aside}</div></section>`,
      rel ? section('related', { kicker: 'Related', title: 'Works well with' }, rel) : '',
      cta(`Questions about ${p.name}?`, 'Write to the engineer who built it. Pre-sales questions, installation help and custom work are welcome.', `Question: ${p.name}`),
    ].join('\n'),
  };
}

// Meta description: the summary, completed with the first sentence of the text when it is short.
function describe(p) {
  if (p.short.length >= 110) return p.short;
  const more = p.text[0].split(/(?<=\.)\s/)[0];
  const d = `${p.short} ${more}`;
  return d.length <= 165 ? d : `${d.slice(0, 160).replace(/\s+\S*$/, '')}…`;
}

/* ================================================================== Landing pages */

export function landing(l) {
  const main = bySlug[l.primary];
  const [firstVideo, ...moreVideos] = l.videos;
  const priceChip = l.price.from
    ? `<p class="price-chip"><b>From ${money(l.price.from)}</b><span>${esc(l.price.text)}</span></p>`
    : `<p class="price-chip"><span>${esc(l.price.text)}</span></p>`;
  const heroBlock = `<section class="hero landing-hero"><div class="wrap hero-grid">
<div>${breadcrumbs([['Home', '/'], [l.menu, `/${l.slug}/`]])}<p class="pill">${esc(l.kicker)}</p><h1>${nbh(esc(l.h1))}</h1><p class="lead">${esc(l.lead)}</p>${priceChip}
${buyActions(main, { landing: false })}</div>
<div class="hero-video">${video(firstVideo, { eager: true })}</div>
</div></section>`;

  const why = section('why', { kicker: 'Why it is different', title: l.why.title, lead: l.why.lead }, cards(l.why.items, 'cols-why'));

  const compare = l.compare ? section('compare', { kicker: 'Comparison', title: l.compare.title, lead: l.compare.lead },
    `<div class="table-wrap"><table class="compare"><thead><tr><th scope="col"><span class="sr">Feature</span></th>${join(l.compare.cols, (h, i) => `<th scope="col"${i === 0 ? ' class="ours"' : ''}>${esc(h)}</th>`)}</tr></thead>
<tbody>${join(l.compare.rows, ([k, a, b]) => `<tr><th scope="row">${esc(k)}</th><td class="ours" data-label="${esc(l.compare.cols[0])}">${esc(a)}</td><td data-label="${esc(l.compare.cols[1])}">${esc(b)}</td></tr>`)}</tbody></table></div>
<p class="note">${esc(l.compare.note)}</p>`) : '';

  const cost = l.cost ? section('cost', null, `<div class="cost"><h2>${esc(l.cost.title)}</h2><div class="cost-grid">
<div class="cost-ours"><span>${esc(l.cost.ours.label)}</span><b>${esc(l.cost.ours.value)}</b><small>${esc(l.cost.ours.text)}</small></div>
<div class="cost-theirs"><span>${esc(l.cost.theirs.label)}</span><b>${esc(l.cost.theirs.value)}</b><small>${esc(l.cost.theirs.text)}</small></div>
</div><p class="note">${esc(l.cost.note)}</p></div>`) : '';

  const proof = l.proof ? section('proof', { kicker: 'Proof', title: l.proof.title, lead: l.proof.lead },
    `<div class="proof">${join(l.proof.rows, ([k, v]) => `<div class="proof-row"><span>${esc(k)}</span><b>${esc(v)}</b></div>`)}</div><p class="note">${esc(l.proof.note)}</p>`) : '';

  const steps = l.steps ? section('steps', { kicker: 'Setup', title: l.steps.title },
    `<ol class="steps">${join(l.steps.items, ([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`)}</ol>`) : '';

  const checklist = l.checklist ? section('checklist', { kicker: 'Buyer\'s checklist', title: l.checklist.title },
    `<div class="table-wrap"><table class="compare checklist"><thead><tr><th scope="col">Question</th><th scope="col" class="ours">Our answer</th></tr></thead>
<tbody>${join(l.checklist.rows, ([q, a]) => `<tr><th scope="row">${esc(q)}</th><td class="ours" data-label="Our answer">${esc(a)}</td></tr>`)}</tbody></table></div>`) : '';

  const more = moreVideos.length ? section('more-videos', { kicker: 'Videos', title: 'See more' }, `<div class="video-row">${join(moreVideos, (v) => video(v))}</div>${videoNote}`) : '';

  const uses = section('use-cases', { kicker: 'Use cases', title: 'Where it fits' },
    `<div class="grid cards cols-4">${join(l.useCases, ([t, d]) => `<article class="card"><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`)}</div>`);

  const prods = section('extensions', { kicker: 'The extensions', title: 'What to install' }, productGrid(l.products.map((s) => bySlug[s])));

  const docs = section('docs', { kicker: 'Documentation', title: `${main.name}: documentation` },
    `<div class="docs-block">${docsList(main)}<p><a href="${productUrl(main)}">Product page, features and compatibility ${icon('arrow')}</a></p></div>`);

  const faq = section('faq', { kicker: 'FAQ', title: 'Questions buyers ask' },
    `<div class="faq">${join(l.faq, ([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`)}</div>`);

  return {
    path: `/${l.slug}/`, id: 'landing', section: 'products',
    title: l.title, desc: l.desc,
    ref: l,
    image: `/og/${l.slug}.png`,
    crumbs: [['Home', '/'], [l.menu, `/${l.slug}/`]],
    schema: [seo.faq({ path: `/${l.slug}/` }, l.faq)],
    videos: l.videos,
    body: [heroBlock, why, compare, cost, proof, steps, checklist, more, uses, prods, docs, faq,
      cta(`Ready for ${l.menu}?`, 'Questions before you buy, help with your identity provider, or a custom requirement: write to the engineer who built it.', `${l.menu} for Magento`)].join('\n'),
  };
}

/* ================================================================== Comparison pages */

// A table whose first column is ours: rows are [label, ours, theirs...].
const vsTable = (cols, rows) => `<div class="table-wrap"><table class="compare vs"><thead><tr><th scope="col"><span class="sr">Feature</span></th>${join(cols, (h, i) => `<th scope="col"${i === 0 ? ' class="ours"' : ''}>${esc(h)}</th>`)}</tr></thead>
<tbody>${join(rows, ([k, ...vals]) => `<tr><th scope="row">${esc(k)}</th>${join(vals, (v, i) => `<td${i === 0 ? ' class="ours"' : ''} data-label="${esc(cols[i])}">${esc(v)}</td>`)}</tr>`)}</tbody></table></div>`;

// Costs over the years: rows are [option, y1, y3, y5, ours?].
const costTable = (cols, rows) => `<div class="table-wrap"><table class="compare cost-table"><thead><tr>${join(cols, (h) => `<th scope="col">${esc(h)}</th>`)}</tr></thead>
<tbody>${join(rows, ([k, a, b, c5, ours]) => `<tr${ours ? ' class="ours-row"' : ''}><th scope="row">${esc(k)}</th>${join([a, b, c5], (v, i) => `<td data-label="${esc(cols[i + 1])}">${esc(v)}</td>`)}</tr>`)}</tbody></table></div>`;

export function comparison(cmp) {
  const main = bySlug[cmp.primary];
  const path = comparisonPath(cmp);
  const crumbs = [['Home', '/'], ['Products', '/products/'], [main.name, productUrl(main)], [cmp.menu, path]];
  const head = `<header class="page-head cmp-head"><div class="wrap">${breadcrumbs(crumbs)}
<p class="kicker">${esc(cmp.kicker)}</p><h1>${nbh(esc(cmp.h1))}</h1><p class="lead">${esc(cmp.lead)}</p>
<p class="checked">Checked on <time datetime="${CHECKED_ISO}">${esc(CHECKED)}</time> · <a href="#sources">Sources</a> · <a href="${COMPARE_PATH}">All comparisons</a> · Written by ${esc(c.company.name)}, the maker of the extension compared</p>
${buyActions(main, { landing: false })}</div></header>`;

  const keys = section('key-differences', { kicker: 'In short', title: 'Key differences' }, cards(cmp.keys, cmp.keys.length === 4 ? 'cols-pair' : 'cols-why'));
  const cost = section('cost', { kicker: 'Price', title: cmp.cost.title, lead: cmp.cost.lead }, `${costTable(cmp.cost.cols, cmp.cost.rows)}<p class="note">${esc(cmp.cost.note)}</p>`);
  const editions = section('editions', { kicker: 'Editions', title: cmp.editions.title, lead: cmp.editions.lead }, `${vsTable(cmp.editions.cols, cmp.editions.rows)}<p class="note">${esc(cmp.editions.note)}</p>`);
  const security = cmp.security ? section('security', { kicker: 'Security', title: cmp.security.title, lead: cmp.security.lead }, `${vsTable(cmp.security.cols, cmp.security.rows)}<p class="note">${esc(cmp.security.note)}</p>`) : '';
  const ours = cmp.ours ? section('ours', { kicker: 'Ours', title: cmp.ours.title, lead: cmp.ours.lead }, cards(cmp.ours.items, 'cols-why')) : '';
  const fit = section('fit', { kicker: 'To be fair', title: cmp.fit.title },
    `<div class="grid cards ${cmp.fit.items.length % 2 === 0 ? 'cols-pair' : 'cols-why'}">${join(cmp.fit.items, ([t, d]) => `<article class="card"><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`)}</div>`);
  const switching = cmp.switching ? section('switching', { kicker: 'Migration', title: cmp.switching.title },
    `<ol class="steps">${join(cmp.switching.steps, ([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`)}</ol>`) : '';
  const prods = section('extensions', { kicker: 'The extensions', title: 'What to install' }, productGrid(cmp.products.map((s) => bySlug[s])));
  const faq = section('faq', { kicker: 'FAQ', title: 'Questions buyers ask' },
    `<div class="faq">${join(cmp.faq, ([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`)}</div>`);
  const sources = section('sources', { kicker: 'Sources', title: 'Where these facts come from' },
    `<ol class="sources">${join(cmp.sources, ([label, url]) => `<li>${url ? `<a href="${url}"${ext(url)}>${esc(label)}</a>` : esc(label)}</li>`)}</ol><p class="note">${esc(cmp.disclaimer)}</p>`);

  return {
    path, id: 'comparison', section: 'products',
    title: cmp.title, desc: cmp.desc,
    ref: cmp,
    image: `/og/${cmp.slug}.png`,
    crumbs,
    schema: [seo.comparisonArticle({ path, title: cmp.title, desc: cmp.desc, image: `/og/${cmp.slug}.png` }, cmp, productUrl(main)), seo.faq({ path }, cmp.faq)],
    body: [head, keys, cost, editions, security, ours, fit, switching, prods, faq, sources,
      cta(`Questions about ${cmp.topic} for Magento?`, 'Tell us what you run today and what you need. You will get an answer from the engineer who built the extension.', `${cmp.topic}: switching from miniOrange`)].join('\n'),
  };
}

// The index of the comparisons (not in the navigation; the comparison pages link to it).
// The price table is built from each comparison's cost rows: our row, then the first miniOrange row.
const capital = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const inParens = (t) => capital(t.match(/\(([^)]*)\)\s*$/)?.[1] ?? t);
export const glanceRows = () => comparisons.map((cmp) => {
  const ours = cmp.cost.rows.find((r) => r[4]);
  const theirs = cmp.cost.rows.find((r) => !r[4]);
  return [cmp.topic, inParens(ours[0]), theirs[0].replace(/^miniOrange /, ''), theirs[3]];
});
export const GLANCE_COLS = ['IAM Digital Services', 'miniOrange plan with the same features', 'miniOrange over 5 years'];

function cmpCard(cmp) {
  const main = bySlug[cmp.primary];
  return `<a class="pcard cmp-card" href="${comparisonPath(cmp)}">
<span class="pcard-top">${productIcon(main)}<span class="badge">${esc(cmp.topic)}</span></span>
<h3>${esc(cmp.h1)}</h3><p>${esc(cmp.desc)}</p>${checks(cmp.keys.map((k) => k.title))}
<span class="pcard-foot"><span class="more">Read the comparison ${icon('arrow')}</span></span>
</a>`;
}

export function compareHub() {
  const ix = compareIndex;
  const crumbs = [['Home', '/'], ['Products', '/products/'], ['Comparisons', COMPARE_PATH]];
  const head = `<header class="page-head cmp-head"><div class="wrap">${breadcrumbs(crumbs)}
<p class="kicker">${esc(ix.kicker)}</p><h1>${nbh(esc(ix.h1))}</h1><p class="lead">${esc(ix.lead)}</p>
<p class="checked">Checked on <time datetime="${CHECKED_ISO}">${esc(CHECKED)}</time> · Written by ${esc(c.company.name)}, the maker of the extensions compared</p></div></header>`;
  const glance = section('at-a-glance', { kicker: 'At a glance', title: 'What it costs over five years', lead: 'One Magento site, list prices. Each comparison has the full table, with the other plans.' },
    vsTable(GLANCE_COLS, glanceRows()));
  const list = section('comparisons', { kicker: 'The comparisons', title: 'Pick an extension' },
    `<div class="pgrid cmp-grid">${join(comparisons, cmpCard)}</div>`);
  const method = section('method', { kicker: 'Method', title: 'How these comparisons are made' }, checks(ix.method));
  return {
    path: COMPARE_PATH, id: 'compare', section: 'products',
    title: ix.title, desc: ix.desc,
    pageType: 'CollectionPage',
    image: '/og/compare.png',
    crumbs,
    schema: [seo.itemList({ path: COMPARE_PATH }, comparisons.map((cmp) => [cmp.title, comparisonPath(cmp)]))],
    body: [head, glance, list, method,
      cta('Moving from miniOrange?', 'Tell us which extension you run today and what you need. You will get an answer from the engineer who built ours.', 'Switching from miniOrange')].join('\n'),
  };
}

/* ================================================================== Warehouse Export in action */

// Every connection of Warehouse Export with its video. The videos are unlisted on YouTube, so they are only
// embedded here: not in /videos/, the video sitemap or the structured data.
export function warehouseDemo() {
  const p = bySlug[WAREHOUSE_SLUG];
  const crumbs = [['Home', '/'], ['Products', '/products/'], [p.name, productUrl(p)], ['See it in action', WAREHOUSE_DEMO]];
  const b = warehouseBase;
  const base = section('base', { kicker: 'The base plugin', title: b.name },
    `<div class="hero-grid demo-base"><div class="prose">${join(b.text, (t) => `<p>${esc(t)}</p>`)}</div>${b.video ? `<div class="hero-video">${video(b.video, { title: `Matomo - ${b.name}`, eager: true })}</div>` : ''}</div>`);
  const card = (x) => `<article class="vcard" id="${x.id}">${video(x.video, { title: `Matomo - Warehouse Export: ${x.name}` })}<h3>${esc(x.name)}${x.included ? ' <small>included</small>' : ''}</h3><p>${esc(x.text)}</p></article>`;
  const shown = Object.entries(connectionGroups).map(([key, label]) => {
    const list = connections.filter((x) => x.group === key && x.video);
    return list.length ? section(`demo-${key}`, { kicker: 'Connections', title: label }, `<div class="video-grid">${join(list, card)}</div>`) : '';
  });
  const rest = connections.filter((x) => !x.video);
  const more = rest.length ? section('more', { kicker: 'Connections', title: 'More connections' },
    `<div class="grid cards cols-3">${join(rest, (x) => `<article class="card" id="${x.id}"><h3>${esc(x.name)}</h3><p>${esc(x.text)}</p></article>`)}</div>`) : '';
  return {
    path: WAREHOUSE_DEMO, id: 'warehouse', section: 'products',
    title: 'Matomo Warehouse Export in action: videos',
    desc: 'Watch Warehouse Export copy raw Matomo data to Snowflake, BigQuery, PostgreSQL, Databricks, Kafka, Power BI and more, one short video per connection.',
    image: `/og/${WAREHOUSE_SLUG}.png`,
    crumbs,
    body: [
      `<header class="page-head"><div class="wrap">${breadcrumbs(crumbs.slice(1))}
<p class="kicker">${esc(p.name)}</p><h1>See it in action</h1><p class="lead">First the base plugin, then each connection: from an empty destination to the first query or report.</p>
<p class="ph-meta">${statusBadge(p)}</p>${buyActions(p)}</div></header>`,
      base, ...shown, more,
      `<section class="sec"><div class="wrap">${videoNote}<p class="note">The accounts, addresses and IDs in the videos are examples. The names of other products belong to their owners.</p></div></section>`,
      cta('Do you need another connection?', 'Tell us where your data should go. Write to the engineer who built the plugin.', `Question: ${p.name}`),
    ].join('\n'),
  };
}

/* ================================================================== Videos */

export function videosPage() {
  return {
    path: '/videos/', id: 'videos', section: 'videos',
    title: 'Videos: Magento and LimeSurvey SSO, SCIM and passkey demos',
    pageType: 'CollectionPage',
    crumbs: [['Home', '/'], ['Videos', '/videos/']],
    videos: videos.map((v) => v.id),
    desc: 'Short demos of the IAM Digital Services extensions for Magento and LimeSurvey: SAML SSO, OpenID Connect, SCIM 2.0 provisioning and passkeys.',
    body: [
      pageHead({ kicker: 'Videos', title: 'See the extensions working', lead: 'Short demos recorded on real stores and LimeSurvey sites with real identity providers. More on our YouTube channel.', extra: `<p class="actions"><a class="btn ghost" href="${c.company.youtube}" rel="noopener">${icon('youtube')}<span>YouTube channel</span></a></p>` }),
      `<section class="sec"><div class="wrap"><div class="video-grid">${join(videos, (v) => {
        const p = bySlug[v.product];
        return `<article class="vcard">${video(v.id)}<p>${esc(v.text)}</p>${p ? `<p><a href="${productUrl(p)}">${esc(p.name)} ${icon('arrow')}</a></p>` : ''}</article>`;
      })}</div>${videoNote}</div></section>`,
      cta('Want a live demo?', 'We can show any extension with your own identity provider on a call.', 'Demo request'),
    ].join('\n'),
  };
}

/* ================================================================== Services */

export function services() {
  const list = `<section class="sec sec-services"><div class="wrap services">${join(c.services, (s, i) =>
    `<article class="service" id="${s.id}"><div class="s-head"><span class="num">${pad(i + 1)}</span><h2>${esc(s.title)}</h2><p class="lead">${esc(s.lead)}</p></div>
<div class="s-body"><p>${esc(s.text)}</p>${checks(s.items)}</div></article>`)}</div></section>`;
  return {
    path: '/services/', id: 'services', section: 'services',
    title: 'SSO, IAM and compliance consulting: SAML, OIDC, SCIM, GDPR',
    desc: 'Consulting and support for authentication, authorization, provisioning, security and compliance: SAML and OpenID Connect integrations, SCIM, passkeys, GDPR and PCI DSS.',
    crumbs: [['Home', '/'], ['Services', '/services/']],
    schema: c.services.map(seo.service),
    body: [
      pageHead({ kicker: 'Services', title: 'Authentication and authorization, done properly', lead: 'Consulting, implementation and support for single sign-on, access control, provisioning and the compliance work around them.' }),
      list,
      section('process', { kicker: 'How we work', title: 'Four steps, in writing' }, `<ol class="steps">${join(c.process, ([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`)}</ol>`),
      standards(),
      cta('Need help with an integration?', 'Tell us which application and which identity provider. We answer with a plan and a price.', 'Integration'),
    ].join('\n'),
  };
}

/* ================================================================== About */

export function about() {
  const f = c.founder;
  return {
    path: '/about/', id: 'about', section: 'about',
    title: `${f.name}: author of php-saml, python3-saml and ruby-saml`,
    desc: f.short,
    pageType: 'ProfilePage',
    crumbs: [['Home', '/'], [f.name, '/about/']],
    schema: [seo.person()],
    body: [
      pageHead({ kicker: 'The person behind the company', title: f.name, lead: f.short }),
      `<section class="sec sec-bio"><div class="wrap bio">
<aside class="bio-side"><div class="monogram" aria-hidden="true">SM</div><p class="bio-name">${esc(f.fullName)}</p><p class="bio-role">${esc(f.role)}<br>${esc(c.company.legal)}</p>
<ul class="links">${join(f.links, ([l, u]) => `<li><a href="${u}" rel="noopener">${esc(l)}</a></li>`)}</ul></aside>
<div class="bio-text">${join(f.bio, (p) => `<p>${esc(p)}</p>`)}</div>
</div></section>`,
      section('timeline', { kicker: 'Career', title: 'Experience' },
        `<ol class="timeline">${join(f.timeline, (t) => `<li><time>${esc(t.when)}</time><div><h3>${esc(t.role)}</h3><p class="org">${esc(t.org)}</p>${t.text ? `<p>${esc(t.text)}</p>` : ''}</div></li>`)}</ol>`),
      section('security', { kicker: 'Security', title: 'Responsible for the fixes' }, checks(f.security)),
      toolkitTeaser(),
      cta('Work with Sixto', 'For consulting, a review of your SAML integration, or support for the toolkits.', 'Work with Sixto'),
    ].join('\n'),
  };
}

/* ================================================================== 404 */

export function notFound() {
  return {
    path: '/404.html', id: 'notfound', section: '',
    title: 'Page not found',
    desc: 'The page you asked for does not exist.',
    body: `${pageHead({ kicker: '404', title: 'This page does not exist', lead: 'The link may be old, or the address mistyped.' })}
<section class="sec"><div class="wrap"><p class="actions"><a class="btn" href="/">Home</a> <a class="btn ghost" href="/products/">Products</a></p></div></section>`,
  };
}

export const allPages = () => [
  home(), products(), ...allProducts.map(product), ...landings.map(landing), ...comparisons.map(comparison), compareHub(), warehouseDemo(), videosPage(), services(), about(), notFound(),
];
