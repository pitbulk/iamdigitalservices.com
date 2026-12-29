// Markdown copies of the pages, for AI agents and tools that read text better than HTML.
// Each page is also published as <path>index.md, and llms.txt / llms-full.txt are built from them.
import * as c from '../content/company.mjs';
import { allProducts, bySlug, commercial, openSource, platforms, statusLabel } from '../content/products.mjs';
import { landings } from '../content/landings.mjs';
import { CHECKED, COMPARE_PATH, compareIndex, comparisonFor, comparisonPath, comparisonScope, comparisons } from '../content/comparisons.mjs';
import { GLANCE_COLS, glanceRows } from './pages.mjs';
import { videos, videoById } from '../content/videos.mjs';
import { connectionGroups, connections, WAREHOUSE_DEMO, WAREHOUSE_SLUG, warehouseBase } from '../content/warehouse.mjs';
import { money } from './html.mjs';

const U = c.site.url;
const link = (label, path) => `[${label}](${path.startsWith('http') || path.startsWith('mailto:') ? path : U + path})`;
const bullets = (list) => list.map((x) => `- ${x}`).join('\n');
const isOpen = (p) => p.platform === 'toolkit' || p.platform === 'plugin';
const productPath = (p) => `/products/${p.slug}/`;
const ytLine = (id) => `- ${link(videoById[id].title, `https://www.youtube.com/watch?v=${id}`)}: ${videoById[id].text}`;

export function priceText(p) {
  if (p.price) return `${money(p.price, p.currency)} ${p.currency || 'USD'}, one-time purchase${p.store ? ` on the ${p.store}` : ''}${p.extras?.length ? ` (${p.extras.join('; ')})` : ''}`;
  if (isOpen(p)) return `Free, open source${p.licenseName ? ` (${p.licenseName})` : ''}`;
  if (p.priceNote) return p.priceNote;
  if (p.status === 'soon' && p.platform !== 'magento') return 'Coming soon; early access by email';
  if (p.status === 'soon') return 'Coming soon to the Adobe Commerce Marketplace; early access by email';
  return 'Licensed directly by IAM Digital Services; ask for a quote';
}

export function whereToGet(p) {
  if (p.buy) return `${p.buy.label}: ${p.buy.url}`;
  if (p.source) return `Source code: ${p.source}`;
  return `Email ${c.company.email}`;
}

// One line per product, for lists.
export const productLine = (p) => `- ${link(p.name, productPath(p))} (${platforms[p.platform].label}, ${statusLabel[p.status].toLowerCase()}, ${priceText(p)}): ${p.short}`;

// Warehouse Export: its connections by group, and the page with a video of each one.
const connectionsMd = (videoLinks = false) => Object.entries(connectionGroups).map(([key, label]) => `## ${label}\n\n${connections.filter((x) => x.group === key).map((x) =>
  `- **${x.name}**${x.included ? ' (included in the base plugin)' : ''}: ${x.text}${videoLinks && x.video ? ` ${link('Video', `https://www.youtube.com/watch?v=${x.video}`)}` : ''}`).join('\n')}`).join('\n\n');

export const warehouseMd = () => `# Warehouse Export for Matomo: see it in action

> The base plugin and every connection of ${link('Warehouse Export for Matomo', productPath(bySlug[WAREHOUSE_SLUG]))}, with a video of each one.

## The base plugin

${warehouseBase.text.join('\n\n')}
${warehouseBase.video ? `\n${link('Video', `https://www.youtube.com/watch?v=${warehouseBase.video}`)}\n` : ''}
${connectionsMd(true)}

Contact: ${c.company.email}
`;

export function productMd(p) {
  const docs = p.docs?.length
    ? bullets(p.docs.map((d) => `${link(d.label, d.url)} (PDF)`))
    : p.source ? bullets([link('README', `${p.source}#readme`), link('Releases', `${p.source}/releases`), ...(p.extraLinks || []).map((l) => link(l.label, l.url))]) : 'Published with the release; ask by email.';
  return `# ${p.name}

> ${p.short}

- Platform: ${platforms[p.platform].label}${p.lang ? ` (${p.lang})` : ''}
- Status: ${statusLabel[p.status]}
- Price: ${priceText(p)}
- Where to get it: ${whereToGet(p)}
${p.marketName && p.marketName !== p.name ? `- Name on the ${p.store || 'Marketplace'}: ${p.marketName}\n` : ''}${p.version ? `- Marketplace version: ${p.version}\n` : ''}${p.release ? `- Latest release: ${p.release}\n` : ''}${p.stars ? `- GitHub stars: ${p.stars}\n` : ''}${p.installs ? `- Active installations: ${p.installs}\n` : ''}${p.downloads ? `- Downloads: ${p.downloads}\n` : ''}${p.rating ? `- Rating: ${p.rating}\n` : ''}${p.install ? `- Install: \`${p.install}\`\n` : ''}
${p.text.join('\n\n')}
${p.requires ? `\nRequires${p.requires.any ? ' one of' : ''}: ${[...p.requires.slugs.map((s) => `${link(bySlug[s].name, productPath(bySlug[s]))} (${priceText(bySlug[s])})`), ...(p.requires.extra || [])].join(p.requires.any ? ' or ' : ', ')}${p.requires.note ? `, ${p.requires.note}` : ''}\n` : ''}${p.upgrade ? `\nCommercial version: ${link(bySlug[p.upgrade.slug].name, productPath(bySlug[p.upgrade.slug]))} (${p.upgrade.note}; ${priceText(bySlug[p.upgrade.slug])})\n` : ''}${comparisonFor(p.slug) ? `\nCompared with miniOrange (price, editions, checks): ${U}${comparisonPath(comparisonFor(p.slug))}\n` : ''}
## Features

${bullets(p.features)}
${p.compatibility?.length ? `\n## Compatibility\n\n${bullets(p.compatibility)}\n` : ''}${p.license ? `\n## License\n\n${p.license}\n` : ''}${p.connections ? `\n${connectionsMd()}\n\n${link('See it in action', `${WAREHOUSE_DEMO}index.md`)}: every connection, with a video.\n` : ''}
## Documentation

${docs}
${p.videos?.length ? `\n## Videos\n\n${[...p.videos.map(ytLine), ...(p.providerVideos || []).map((v) => `- ${link(v.title, `https://www.youtube.com/watch?v=${v.id}`)}`)].join('\n')}\n` : ''}${p.landing ? `\n## Why choose it\n\n${link(landings.find((l) => l.slug === p.landing).title, `/${p.landing}/`)}\n` : ''}${p.related?.length ? `\n## Related\n\n${p.related.map((s) => productLine(bySlug[s])).join('\n')}\n` : ''}
Contact: ${c.company.email}
`;
}

export function landingMd(l) {
  const main = bySlug[l.primary];
  const table = (cols, rows) => `| ${cols.join(' | ')} |\n|${cols.map(() => '---').join('|')}|\n${rows.map((r) => `| ${r.join(' | ')} |`).join('\n')}`;
  return `# ${l.h1}

> ${l.lead}

- Price: ${l.price.from ? `from ${money(l.price.from)} USD. ` : ''}${l.price.text}
- Where to get it: ${whereToGet(main)}
- Product page: ${U}${productPath(main)}

## ${l.why.title}

${l.why.lead}

${l.why.items.map((i) => `- **${i.title}.** ${i.text}`).join('\n')}
${l.compare ? `\n## ${l.compare.title}\n\n${l.compare.lead}\n\n${table(['', ...l.compare.cols], l.compare.rows)}\n\n${l.compare.note}\n` : ''}${l.cost ? `\n## ${l.cost.title}\n\n- ${l.cost.ours.label}: ${l.cost.ours.value} (${l.cost.ours.text})\n- ${l.cost.theirs.label}: ${l.cost.theirs.value} (${l.cost.theirs.text})\n\n${l.cost.note}\n` : ''}${l.proof ? `\n## ${l.proof.title}\n\n${l.proof.lead}\n\n${table(['Plan', 'Result'], l.proof.rows)}\n\n${l.proof.note}\n` : ''}${l.steps ? `\n## ${l.steps.title}\n\n${l.steps.items.map(([t, d], i) => `${i + 1}. **${t}.** ${d}`).join('\n')}\n` : ''}${l.checklist ? `\n## ${l.checklist.title}\n\n${table(['Question', 'Our answer'], l.checklist.rows)}\n` : ''}
## Use cases

${l.useCases.map(([t, d]) => `- **${t}.** ${d}`).join('\n')}

## Videos

${l.videos.map(ytLine).join('\n')}

## The extensions

${l.products.map((s) => productLine(bySlug[s])).join('\n')}

## Frequently asked questions

${l.faq.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}

Contact: ${c.company.email}
`;
}

const mdTable = (cols, rows) => `| ${cols.join(' | ')} |\n|${cols.map(() => '---').join('|')}|\n${rows.map((r) => `| ${r.join(' | ')} |`).join('\n')}`;

export function compareIndexMd() {
  const ix = compareIndex;
  return `# ${ix.h1}

> ${ix.lead}

- Checked on: ${CHECKED}
- Written by: ${c.company.name}, the maker of the extensions compared (vendor comparisons)

## What it costs over five years

One Magento site, list prices. Each comparison has the full table, with the other plans.

${mdTable(['', ...GLANCE_COLS], glanceRows())}

## The comparisons

${comparisons.map((cmp) => `### ${link(cmp.h1, `${comparisonPath(cmp)}index.md`)}

${cmp.desc} Covers: ${comparisonScope(cmp).toLowerCase()}.

${cmp.keys.map((k) => `- **${k.title}.** ${k.text}`).join('\n')}`).join('\n\n')}

## How these comparisons are made

${ix.method.map((m) => `- ${m}`).join('\n')}
`;
}

export function comparisonMd(cmp) {
  const main = bySlug[cmp.primary];
  return `# ${cmp.h1}

> ${cmp.lead}

- Checked on: ${CHECKED}
- Written by: ${c.company.name}, the maker of the extension compared (a vendor comparison; sources below)
- All comparisons: ${U}${COMPARE_PATH}
- Our product: ${link(main.name, productPath(main))}, ${priceText(main)}. ${whereToGet(main)}

## Key differences

${cmp.keys.map((k) => `- **${k.title}.** ${k.text}`).join('\n')}

## ${cmp.cost.title}

${cmp.cost.lead}

${mdTable(cmp.cost.cols, cmp.cost.rows.map((r) => r.slice(0, 4)))}

${cmp.cost.note}

## ${cmp.editions.title}

${cmp.editions.lead}

${mdTable(['', ...cmp.editions.cols], cmp.editions.rows)}

${cmp.editions.note}
${cmp.security ? `\n## ${cmp.security.title}\n\n${cmp.security.lead}\n\n${mdTable(['', ...cmp.security.cols], cmp.security.rows)}\n\n${cmp.security.note}\n` : ''}${cmp.ours ? `\n## ${cmp.ours.title}\n\n${cmp.ours.lead}\n\n${cmp.ours.items.map((k) => `- **${k.title}.** ${k.text}`).join('\n')}\n` : ''}
## ${cmp.fit.title}

${cmp.fit.items.map(([t, d]) => `- **${t}.** ${d}`).join('\n')}
${cmp.switching ? `\n## ${cmp.switching.title}\n\n${cmp.switching.steps.map(([t, d], i) => `${i + 1}. **${t}.** ${d}`).join('\n')}\n` : ''}
## The extensions

${cmp.products.map((s) => productLine(bySlug[s])).join('\n')}

## Frequently asked questions

${cmp.faq.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}

## Sources

${cmp.sources.map(([label, url]) => `- ${url ? link(label, url) : label}`).join('\n')}

${cmp.disclaimer}
`;
}

export const homeMd = () => `# ${c.company.name}

> ${c.company.intro}

${c.company.legal}, ${c.company.city}, founded in ${c.company.founded}. Contact: ${c.company.email}.

## Magento identity suite

${landings.map((l) => `- ${link(l.title, `/${l.slug}/`)}: ${l.desc}`).join('\n')}

## What we do

${c.pillars.map((p) => `- **${p.title}.** ${p.text}`).join('\n')}

## Why us

${c.reasons.map((r) => `- **${r.title}.** ${r.text}`).join('\n')}

## Open source

${openSource.filter((p) => p.platform === 'toolkit' && p.status === 'maintained').map(productLine).join('\n')}

${c.statsNote}

## More

- ${link('All products', '/products/')}
- ${link('Videos', '/videos/')}
- ${link('Services', '/services/')}
- ${link(`About ${c.founder.name}`, '/about/')}
`;

export const productsMd = () => `# Products

> Commercial identity and security extensions for Magento, Matomo, LimeSurvey and OsTicket, and the open source SAML toolkits and plugins of ${c.company.name}. Magento extensions are a one-time purchase on the Adobe Commerce Marketplace. Matomo plugins have a yearly license, sold by InnoCraft Ltd on the Matomo Marketplace. LimeSurvey plugins are a one-time purchase, sold by Survey Consulting. Machine-readable catalogue: ${U}/products.json

${['magento', 'matomo', 'limesurvey', 'osticket'].map((k) => `## ${platforms[k].label} (commercial)\n\n${platforms[k].note}\n\n${commercial.filter((p) => p.platform === k).map(productLine).join('\n')}`).join('\n\n')}

${['toolkit', 'plugin'].map((k) => `## ${platforms[k].label} (open source)\n\n${platforms[k].note}\n\n${openSource.filter((p) => p.platform === k).map(productLine).join('\n')}`).join('\n\n')}

${c.statsNote}
`;

export const videosMd = () => `# Videos

> Short demos of the ${c.company.name} extensions, recorded on real stores with real identity providers. Channel: ${c.company.youtube}

${videos.map((v) => `- ${link(v.title, `https://www.youtube.com/watch?v=${v.id}`)} (${v.date}): ${v.text} Product: ${link(bySlug[v.product].name, productPath(bySlug[v.product]))}`).join('\n')}
`;

export const servicesMd = () => `# Services

> Consulting, implementation and support for single sign-on, access control, provisioning and the compliance work around them.

${c.services.map((s) => `## ${s.title}\n\n${s.lead} ${s.text}\n\n${bullets(s.items)}`).join('\n\n')}

## How we work

${c.process.map(([t, d], i) => `${i + 1}. **${t}.** ${d}`).join('\n')}

Contact: ${c.company.email}
`;

export const aboutMd = () => `# ${c.founder.name}

> ${c.founder.short}

${c.founder.role}, ${c.company.legal}.

${c.founder.bio.join('\n\n')}

## Experience

${c.founder.timeline.map((t) => `- **${t.when}:** ${t.role}, ${t.org}.${t.text ? ` ${t.text}` : ''}`).join('\n')}

## Security

${bullets(c.founder.security)}

## Links

${c.founder.links.map(([l, u]) => `- ${link(l, u)}`).join('\n')}
`;

// llms.txt (https://llmstxt.org): what the site is and where to read more, in one page.
export const llmsTxt = () => `# ${c.company.name}

> ${c.company.legal} (${c.company.city}, since ${c.company.founded}) builds identity and access management extensions: SAML 2.0 and OpenID Connect single sign-on, SCIM 2.0 provisioning and passkeys (WebAuthn / FIDO2) for Magento 2 and Adobe Commerce, sign-in plugins for Matomo, LimeSurvey and OsTicket, and it maintains the open source SAML toolkits php-saml, python3-saml and ruby-saml. Magento extensions are a one-time purchase on the Adobe Commerce Marketplace, not a subscription.

Key facts:

- Founder and author: ${c.founder.name}, who wrote the SAML toolkits at OneLogin (2013-2020) and maintains them in the SAML-Toolkits GitHub organization.
- The OpenID Connect extension for Magento passes all four relying party plans of the OpenID Foundation conformance suite (29 modules passed, 0 failed).
- Contact: ${c.company.email}. Every page of this site is also available as Markdown by adding \`index.md\` to its URL. Full text of the site: ${U}/llms-full.txt. Product catalogue as JSON: ${U}/products.json

## Magento landing pages

${landings.map((l) => `- ${link(l.title, `/${l.slug}/index.md`)}: ${l.desc}`).join('\n')}

## Comparisons

- ${link('All comparisons with miniOrange', `${COMPARE_PATH}index.md`)}: ${compareIndex.desc}
${comparisons.map((cmp) => `- ${link(cmp.title, `${comparisonPath(cmp)}index.md`)}: ${cmp.desc}`).join('\n')}

## Commercial products

${commercial.map((p) => `- ${link(p.name, `${productPath(p)}index.md`)}: ${priceText(p)}. ${p.short}`).join('\n')}

## Open source

${openSource.map((p) => `- ${link(p.name, `${productPath(p)}index.md`)} (${statusLabel[p.status].toLowerCase()}): ${p.short} ${p.source}`).join('\n')}

## Company

- ${link('Services', '/services/index.md')}: consulting and support for SSO, authorization, provisioning, GDPR and PCI DSS.
- ${link(`About ${c.founder.name}`, '/about/index.md')}
- ${link('Videos', '/videos/index.md')}: demos on YouTube.

## Optional

- ${link('Adobe Commerce Marketplace partner page', c.company.marketplace)}
- ${link('SAML-Toolkits on GitHub', c.company.github)}
- ${link('YouTube channel', c.company.youtube)}
`;

export const markdownFor = (page) => ({
  home: homeMd, products: productsMd, videos: videosMd, services: servicesMd, about: aboutMd,
  product: () => productMd(page.ref), landing: () => landingMd(page.ref), comparison: () => comparisonMd(page.ref), compare: compareIndexMd, warehouse: warehouseMd,
}[page.id]?.() ?? null);

export const llmsFullTxt = () => [
  `# ${c.company.name}: full text of ${U}\n\n> Every page of the site in Markdown, for AI agents. Index: ${U}/llms.txt`,
  homeMd(), ...landings.map(landingMd), compareIndexMd(), ...comparisons.map(comparisonMd), productsMd(), ...allProducts.map(productMd), warehouseMd(), videosMd(), servicesMd(), aboutMd(),
].join('\n\n---\n\n');
