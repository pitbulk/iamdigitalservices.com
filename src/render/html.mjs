// Small helpers shared by every renderer.
import { company } from '../content/company.mjs';

export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const isExternal = (url) => /^https?:/.test(url);
export const ext = (url) => (isExternal(url) ? ' rel="noopener" target="_blank"' : '');
export const mailto = (subject) => `mailto:${company.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
// Non-breaking hyphens, so a headline never breaks inside "sign-in".
export const nbh = (s) => s.replace(/(\w)-(\w)/g, '$1\u2011$2');
export const money = (n, currency = 'USD') => `${currency === 'EUR' ? '€' : '$'}${n.toLocaleString('en-US')}`;
export const pad = (n) => String(n).padStart(2, '0');
export const join = (list, fn) => list.map(fn).join('');

export const tags = (list) => (list && list.length ? `<ul class="tags">${join(list, (t) => `<li>${esc(t)}</li>`)}</ul>` : '');
export const checks = (list) => `<ul class="checks">${join(list, (x) => `<li>${esc(x)}</li>`)}</ul>`;

const paths = {
  saml: '<path d="M16 3 5 7.5v7.2C5 21.4 9.6 26.6 16 29c6.4-2.4 11-7.6 11-14.3V7.5L16 3Z"/><path d="m11 16 3.5 3.5L21.5 12"/>',
  oidc: '<circle cx="12" cy="13" r="5"/><path d="M3 27c0-4.4 4-8 9-8s9 3.6 9 8"/><path d="M22 8h7M25.5 4.5v7"/>',
  scim: '<circle cx="10" cy="10" r="4"/><circle cx="23" cy="20" r="4"/><path d="M3 26c0-3.9 3.1-7 7-7M29 6c-2-2-5-2.5-7.5-1.2M27 2v4h-4M5 13c-1 3 0 6 2.5 8"/>',
  passkey: '<path d="M16 4a9 9 0 0 0-9 9v3M25 16v-3a9 9 0 0 0-4.5-7.8"/><path d="M12 28c-1.5-3-2.4-6.5-2.4-10a6.4 6.4 0 0 1 12.8 0c0 2 0 4-.4 6"/><path d="M16 17.5c0 4 1 7.8 2.6 10.5M21 28c.6-1 1-2 1.3-3"/>',
  verify: '<rect x="5" y="13" width="22" height="15" rx="3"/><path d="M10 13V9a6 6 0 0 1 12 0v4"/><path d="m12 20.5 3 3 5.5-6"/>',
  replay: '<path d="M5 16a11 11 0 1 0 3.2-7.8"/><path d="M5 4v5h5"/><path d="m12 12 8 8M20 12l-8 8"/>',
  shield: '<path d="M16 3 5 7.5v7.2C5 21.4 9.6 26.6 16 29c6.4-2.4 11-7.6 11-14.3V7.5L16 3Z"/><path d="M16 10v7M16 21v.5"/>',
  doc: '<path d="M8 3h11l6 6v20H8z"/><path d="M19 3v6h6M12 16h9M12 20h9M12 24h6"/>',
  code: '<path d="m11 9-7 7 7 7M21 9l7 7-7 7M18 6l-4 20"/>',
  plug: '<path d="M11 3v7M21 3v7M7 10h18v5a9 9 0 0 1-18 0v-5ZM16 24v5"/>',
  play: '<path fill="currentColor" stroke="none" d="M11 7.5v17l14-8.5z"/>',
  arrow: '<path d="M6 16h20M18 8l8 8-8 8"/>',
  ext: '<path d="M13 6H6v20h20v-7M18 4h10v10M28 4 15 17"/>',
  pdf: '<path d="M8 3h11l6 6v20H8z"/><path d="M19 3v6h6"/>',
  github: '<path fill="currentColor" stroke="none" d="M16 2.5a13.5 13.5 0 0 0-4.3 26.3c.7.1.9-.3.9-.7v-2.4c-3.8.8-4.6-1.8-4.6-1.8-.6-1.6-1.5-2-1.5-2-1.2-.8.1-.8.1-.8 1.4.1 2.1 1.4 2.1 1.4 1.2 2.1 3.2 1.5 4 1.1.1-.9.5-1.5.9-1.8-3-.3-6.2-1.5-6.2-6.7 0-1.5.5-2.7 1.4-3.6-.1-.4-.6-1.7.1-3.6 0 0 1.1-.4 3.7 1.4a12.8 12.8 0 0 1 6.8 0c2.6-1.8 3.7-1.4 3.7-1.4.7 1.9.3 3.2.1 3.6.9.9 1.4 2.1 1.4 3.6 0 5.2-3.2 6.4-6.2 6.7.5.4.9 1.2.9 2.5v3.7c0 .4.2.8.9.7A13.5 13.5 0 0 0 16 2.5Z"/>',
  youtube: '<path fill="currentColor" stroke="none" d="M29.4 9.4a3.5 3.5 0 0 0-2.5-2.5C24.7 6.3 16 6.3 16 6.3s-8.7 0-10.9.6a3.5 3.5 0 0 0-2.5 2.5C2 11.6 2 16 2 16s0 4.4.6 6.6a3.5 3.5 0 0 0 2.5 2.5c2.2.6 10.9.6 10.9.6s8.7 0 10.9-.6a3.5 3.5 0 0 0 2.5-2.5c.6-2.2.6-6.6.6-6.6s0-4.4-.6-6.6ZM13.2 20.2v-8.4l7.3 4.2-7.3 4.2Z"/>',
  sun: '<circle cx="16" cy="16" r="5.5"/><path d="M16 2.5v3.5M16 26v3.5M2.5 16H6M26 16h3.5M6.5 6.5 9 9M23 23l2.5 2.5M6.5 25.5 9 23M23 9l2.5-2.5"/>',
  moon: '<path d="M26 19.5A11 11 0 0 1 12.5 6 11 11 0 1 0 26 19.5Z"/>',
  mail: '<rect x="3" y="7" width="26" height="18" rx="3"/><path d="m4 9 12 9 12-9"/>',
};

export const icon = (name, cls = 'i') =>
  `<svg class="${cls}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.shield}</svg>`;

// A section with an optional header (kicker, title, lead).
export function section(id, head, body, cls = '') {
  const h = head
    ? `<header class="sec-head">${head.kicker ? `<p class="kicker">${esc(head.kicker)}</p>` : ''}<h2>${esc(head.title)}</h2>${head.lead ? `<p class="lead">${esc(head.lead)}</p>` : ''}</header>`
    : '';
  return `<section class="sec sec-${id} ${cls}" id="${id}"><div class="wrap">${h}${body}</div></section>`;
}

export const pageHead = ({ kicker, title, lead, crumbs, extra = '' }) => `<header class="page-head"><div class="wrap">
${crumbs ? breadcrumbs(crumbs) : ''}${kicker ? `<p class="kicker">${esc(kicker)}</p>` : ''}<h1>${esc(title)}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}${extra}
</div></header>`;

export const breadcrumbs = (items) =>
  `<nav class="crumbs" aria-label="Breadcrumb"><ol>${join(items, ([label, href], i) =>
    i === items.length - 1 ? `<li><span aria-current="page">${esc(label)}</span></li>` : `<li><a href="${href}">${esc(label)}</a></li>`)}</ol></nav>`;

export const cta = (title = 'Tell us what you need to secure', text = 'Write a few lines about your platform and your identity provider. You will get an answer from an engineer.', subject = 'Enquiry') =>
  `<section class="sec sec-cta" id="contact"><div class="wrap cta">
<h2>${esc(title)}</h2><p class="lead">${esc(text)}</p>
<p class="actions"><a class="btn" href="${mailto(subject)}">${icon('mail')}<span>${esc(company.email)}</span></a> <a class="btn ghost" href="/products/">Browse the products</a></p>
</div></section>`;
