// Components used by several pages: product cards, videos, documentation lists, price boxes.
import { bySlug, platforms, statusLabel } from '../content/products.mjs';
import { videoById } from '../content/videos.mjs';
import { connectionGroups, connections, WAREHOUSE_DEMO } from '../content/warehouse.mjs';
import { esc, ext, icon, join, mailto, money, tags } from './html.mjs';

export const productUrl = (p) => `/products/${p.slug}/`;

// The product's official icon when it has one, otherwise a generic inline icon. In cards the name
// follows, so the image is decorative (alt=""); the product page passes a real alt text.
export function productIcon(p, { big = false, alt = '' } = {}) {
  const cls = `pcard-icon${big ? ' big' : ''}`;
  if (!p.logo) return `<span class="${cls}">${icon(p.icon)}</span>`;
  const size = big ? 72 : 48;
  return `<span class="${cls} logo${p.logoTile ? ' tile' : ''}"><img src="${p.logo}" alt="${esc(alt)}" width="${size}" height="${size}"${big ? '' : ' loading="lazy"'} decoding="async"></span>`;
}

export const statusBadge = (p) => `<span class="badge st-${p.status}">${esc(statusLabel[p.status])}</span>`;

export function priceLabel(p) {
  if (p.price) return `${money(p.price, p.currency)} <small>one-time</small>`;
  if (p.status === 'soon') return 'Coming soon';
  if (p.status === 'request') return 'On request';
  if (p.platform === 'matomo') return 'Matomo Marketplace';
  return '';
}

// A card in the catalogue: the whole card links to the product page.
export function productCard(p) {
  const open = p.platform === 'toolkit' || p.platform === 'plugin';
  const meta = open
    ? `<span class="card-meta">${esc(p.lang || '')}${p.stars ? ` · ★ ${esc(p.stars)}` : ''}${p.installs ? ` · ${esc(p.installs)} installs` : ''}${p.downloads ? ` · ${esc(p.downloads)} downloads` : ''}</span>`
    : `<span class="card-price">${priceLabel(p)}</span>`;
  return `<a class="pcard" href="${productUrl(p)}" data-platform="${[p.platform, ...(p.also || [])].join(' ')}" data-kind="${open ? 'open' : 'commercial'}">
<span class="pcard-top">${productIcon(p)}${statusBadge(p)}</span>
<h3>${esc(p.name)}</h3><p>${esc(p.short)}</p>${tags(p.tags)}
<span class="pcard-foot">${meta}<span class="more">Details ${icon('arrow')}</span></span>
</a>`;
}

export const productGrid = (list) => `<div class="pgrid">${join(list, productCard)}</div>`;

// YouTube video: a thumbnail that becomes the player on click (no YouTube request before that,
// except the thumbnail image). Without JavaScript it is a link to YouTube.
export function video(id, { title, eager = false, image } = {}) {
  const v = videoById[id];
  const t = title || v?.title || 'Video';
  return `<figure class="video"><a class="yt" href="https://www.youtube.com/watch?v=${id}" data-yt="${id}" data-title="${esc(t)}" rel="noopener" target="_blank">
<img src="https://i.ytimg.com/vi/${id}/${image || v?.image || 'hqdefault'}.jpg" alt="${esc(t)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} width="480" height="360">
<span class="yt-play">${icon('play')}</span><span class="yt-label">Play video</span></a>
<figcaption>${esc(t)}</figcaption></figure>`;
}

export const videoNote = '<p class="note">Videos play from YouTube (youtube-nocookie.com) when you press play.</p>';

export function docsList(p) {
  if (p.docs?.length) {
    return `<ul class="doclist">${join(p.docs, (d) => `<li><a href="${d.url}"${ext(d.url)}>${icon('pdf')}<span><b>${esc(d.label)}</b><small>${esc(d.kind)} · ${esc(d.from || 'Adobe Commerce Marketplace')}</small></span></a></li>`)}</ul>`;
  }
  if (p.source) {
    const links = [
      { label: 'Documentation (README)', url: `${p.source}#readme`, kind: 'GitHub' },
      { label: 'Releases and changelog', url: `${p.source}/releases`, kind: 'GitHub' },
      ...(p.source.includes('/SAML-Toolkits/') && p.status === 'maintained' ? [{ label: 'Report a security issue', url: `${p.source}/security`, kind: 'GitHub' }] : []),
      ...(p.extraLinks || []).map((l) => ({ ...l, kind: l.url.includes('github.com') ? 'GitHub' : new URL(l.url).hostname.replace(/^www\./, '') })),
    ];
    return `<ul class="doclist">${join(links, (d) => `<li><a href="${d.url}"${ext(d.url)}>${icon(d.kind === 'GitHub' ? 'github' : 'ext')}<span><b>${esc(d.label)}</b><small>${esc(d.kind)}</small></span></a></li>`)}</ul>`;
  }
  return `<p class="muted">The Installation Guide, User Guide and Reference Manual are published with the release. <a href="${mailto(`Documentation: ${p.name}`)}">Ask us for them</a>.</p>`;
}

// The call to action of a product: the real purchase page, the repository, or an email.
export function buyActions(p, { landing = true } = {}) {
  const out = [];
  if (p.buy) out.push(`<a class="btn" href="${p.buy.url}"${ext(p.buy.url)} data-track="buy" data-product="${p.slug}">${esc(p.buy.label)}${icon('ext')}</a>`);
  else if (p.source) out.push(`<a class="btn" href="${p.source}"${ext(p.source)}>${icon('github')}<span>View on GitHub</span></a>`);
  else if (p.status === 'soon') out.push(`<a class="btn" href="${mailto(`Early access: ${p.name}`)}">Ask for early access</a>`);
  else out.push(`<a class="btn" href="${mailto(`Quote: ${p.name}`)}">Ask for a quote</a>`);
  if (landing && p.landing) out.push(`<a class="btn ghost" href="/${p.landing}/">Why choose it</a>`);
  else if (p.buy || p.source) out.push(`<a class="btn ghost" href="${mailto(`Question: ${p.name}`)}">Ask a question</a>`);
  return `<p class="actions">${out.join(' ')}</p>`;
}

// The systems a product connects to, by group, and the link to the page that shows them working.
export function connectionList(p) {
  if (!p.connections) return '';
  const groups = Object.entries(connectionGroups).map(([key, label]) => `<div><dt>${esc(label)}</dt><dd><ul>${join(connections.filter((x) => x.group === key), (x) =>
    `<li>${esc(x.name)}${x.included ? ' <small>included</small>' : ''}</li>`)}</ul></dd></div>`);
  return `<h2 class="h-sub" id="connections">Supported connections</h2><dl class="conn-list">${groups.join('')}</dl>
<p class="note">“Included” works with the base plugin. The others are connector plugins that you add to it.</p>
<p class="compare-link"><a href="${WAREHOUSE_DEMO}"><b>See it in action</b><span>Every connection, with a video ${icon('arrow')}</span></a></p>`;
}

export function priceBox(p) {
  const open = p.platform === 'toolkit' || p.platform === 'plugin';
  let head;
  if (p.price) head = `<p class="price"><b>${money(p.price, p.currency)}</b><span>${esc(p.priceNote || 'One-time purchase')}</span></p>`;
  else if (open) head = `<p class="price"><b>Free</b><span>Open source${p.licenseName ? `, ${esc(p.licenseName)} license` : ''}</span></p>`;
  else if (p.priceNote) head = `<p class="price"><span>${esc(p.priceNote)}</span></p>`;
  else if (p.status === 'soon') head = `<p class="price"><b>Coming soon</b><span>${p.platform === 'magento' ? 'Built and tested; being submitted to the Marketplace' : 'Built and tested; being prepared for release'}</span></p>`;
  else head = '<p class="price"><b>On request</b><span>Licensed directly by IAM Digital Services</span></p>';
  const extras = p.extras?.length ? `<ul class="extras">${join(p.extras, (x) => `<li>${esc(x)}</li>`)}</ul>` : '';
  const install = p.install ? `<pre class="install"><code>${esc(p.install)}</code></pre>` : '';
  return `<div class="pricebox">${head}${extras}${install}${buyActions(p)}</div>`;
}

export const related = (slugs) => {
  const list = (slugs || []).map((s) => bySlug[s]).filter(Boolean);
  return list.length ? productGrid(list) : '';
};

export const platformLabel = (p) => platforms[p.platform]?.label || '';
