// Builds the static site into _site/: node build.mjs
// No dependencies: Node 20 or later. GitHub Actions runs the same command and publishes _site/.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { company, site } from './src/content/company.mjs';
import { allProducts, platforms, statusLabel } from './src/content/products.mjs';
import { landings } from './src/content/landings.mjs';
import { comparisonFor, comparisonPath, comparisons } from './src/content/comparisons.mjs';
import { videoById, videos } from './src/content/videos.mjs';
import { fullTitle, layout } from './src/render/layout.mjs';
import { llmsFullTxt, llmsTxt, markdownFor, priceText } from './src/render/markdown.mjs';
import { allPages } from './src/render/pages.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, '_site');

// Every product a video or a landing page points to must exist.
const slugs = new Set(allProducts.map((p) => p.slug));
for (const v of videos) if (!slugs.has(v.product)) throw new Error(`Video ${v.id}: unknown product ${v.product}`);
for (const l of landings) for (const s of [l.primary, ...l.products]) if (!slugs.has(s)) throw new Error(`Landing ${l.slug}: unknown product ${s}`);
for (const cmp of comparisons) for (const s of [cmp.primary, ...cmp.products]) if (!slugs.has(s)) throw new Error(`Comparison ${cmp.slug}: unknown product ${s}`);
for (const p of allProducts) for (const s of p.related || []) if (!slugs.has(s)) throw new Error(`Product ${p.slug}: unknown related ${s}`);

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const pages = allPages();
for (const page of pages) {
  const file = page.path.endsWith('.html') ? join(out, page.path) : join(out, page.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout(page));
  const md = markdownFor(page);
  if (md) writeFileSync(join(dirname(file), 'index.md'), md);
}

cpSync(join(root, 'src/assets'), join(out, 'assets'), { recursive: true });
cpSync(join(root, 'static'), out, { recursive: true });

/* ---------- for AI agents */
writeFileSync(join(out, 'llms.txt'), llmsTxt());
writeFileSync(join(out, 'llms-full.txt'), llmsFullTxt());
const isOpen = (p) => p.platform === 'toolkit' || p.platform === 'plugin';
writeFileSync(join(out, 'products.json'), `${JSON.stringify({
  publisher: { name: company.legal, url: site.url, email: company.email },
  note: 'Prices in USD. Magento extensions are one-time purchases on the Adobe Commerce Marketplace.',
  products: allProducts.map((p) => ({
    slug: p.slug, name: p.name, marketplaceName: p.marketName, url: `${site.url}/products/${p.slug}/`, markdown: `${site.url}/products/${p.slug}/index.md`,
    platform: platforms[p.platform].label, kind: isOpen(p) ? 'open source' : 'commercial', status: statusLabel[p.status],
    price: p.price ?? (isOpen(p) ? 0 : null), currency: p.price ? p.currency || 'USD' : isOpen(p) ? 'USD' : null, pricing: priceText(p),
    buyUrl: p.buy?.url ?? null, sourceUrl: p.source ?? null, install: p.install ?? null, version: p.version ?? p.release ?? null,
    summary: p.short, features: p.features, compatibility: p.compatibility ?? [], license: p.license ?? p.licenseName ?? null,
    documentation: (p.docs || []).map((d) => ({ title: d.label, url: d.url, format: d.kind })),
    videos: (p.videos || []).map((id) => ({ title: videoById[id].title, url: `https://www.youtube.com/watch?v=${id}` })),
    landingPage: p.landing ? `${site.url}/${p.landing}/` : null,
    icon: p.logo ? `${site.url}${p.logo}` : null,
    comparison: comparisonFor(p.slug) ? `${site.url}${comparisonPath(comparisonFor(p.slug))}` : null,
    tags: p.tags,
  })),
}, null, 2)}\n`);

/* ---------- for search engines */
const today = new Date().toISOString().slice(0, 10);
const xml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const urls = pages.filter((p) => !p.path.endsWith('.html'));
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls.map((p) => `  <url><loc>${site.url}${p.path}</loc><lastmod>${today}</lastmod>${(p.videos || []).map((id) => {
    const v = videoById[id];
    return `
    <video:video><video:thumbnail_loc>https://i.ytimg.com/vi/${id}/hqdefault.jpg</video:thumbnail_loc><video:title>${xml(v.title)}</video:title><video:description>${xml(v.text)}</video:description><video:player_loc>https://www.youtube-nocookie.com/embed/${id}</video:player_loc><video:publication_date>${v.date}T00:00:00+01:00</video:publication_date></video:video>`;
  }).join('')}</url>`).join('\n')}
</urlset>
`);
writeFileSync(join(out, 'robots.txt'), `# Search engines and AI assistants are welcome.
# Summary for AI agents: ${site.url}/llms.txt (full text: ${site.url}/llms-full.txt)

User-agent: *
Allow: /

${site.crawlers.map((b) => `User-agent: ${b}`).join('\n')}
Allow: /

Sitemap: ${site.url}/sitemap.xml
`);
writeFileSync(join(out, 'site.webmanifest'), `${JSON.stringify({
  name: company.name, short_name: 'IAM DS', start_url: '/', display: 'browser', background_color: '#f6f7fb', theme_color: '#4f46e5',
  icons: [{ src: '/assets/favicon-48.png', type: 'image/png', sizes: '48x48' }, { src: '/assets/apple-touch-icon.png', type: 'image/png', sizes: '180x180' }, { src: '/assets/logo-512.png', type: 'image/png', sizes: '512x512' }],
}, null, 2)}\n`);

/* ---------- SEO audit: warnings only */
const warn = [];
const seen = new Map();
for (const p of urls) {
  const t = fullTitle(p);
  if (t.length > 70) warn.push(`title ${t.length} chars: ${p.path}`);
  if (p.desc.length < 70 || p.desc.length > 170) warn.push(`description ${p.desc.length} chars: ${p.path}`);
  if (seen.has(t)) warn.push(`duplicate title: ${p.path} and ${seen.get(t)}`);
  seen.set(t, p.path);
  const html = readFileSync(join(out, p.path, 'index.html'), 'utf8');
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) warn.push(`${h1} h1 elements: ${p.path}`);
  const img = p.image || '/og/default.png';
  if (!existsSync(join(out, img))) warn.push(`missing preview image ${img} (run: node tools/og.mjs)`);
}
for (const f of ['assets/logo-512.png', 'assets/apple-touch-icon.png', 'assets/favicon-48.png']) if (!existsSync(join(out, f))) warn.push(`missing ${f} (run: node tools/og.mjs)`);
if (warn.length) console.warn(`SEO audit:\n  ${[...new Set(warn)].join('\n  ')}`);

console.log(`Built ${pages.length} pages into _site/`);
