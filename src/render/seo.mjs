// Structured data (schema.org JSON-LD) for search engines and AI agents.
// Every page gets one @graph: the Organization and the WebSite, plus the nodes of the page.
import { company, founder, site } from '../content/company.mjs';
import { videoById } from '../content/videos.mjs';
import { CHECKED_ISO } from '../content/comparisons.mjs';

const ORG = `${site.url}/#organization`;
const WEBSITE = `${site.url}/#website`;
const abs = (path) => (path.startsWith('http') ? path : `${site.url}${path}`);

export const organization = () => ({
  '@type': 'Organization',
  '@id': ORG,
  name: company.legal,
  alternateName: company.name,
  url: `${site.url}/`,
  logo: { '@type': 'ImageObject', url: `${site.url}/assets/logo-512.png`, width: 512, height: 512 },
  image: `${site.url}/og/default.png`,
  email: company.email,
  foundingDate: String(company.founded),
  founder: { '@type': 'Person', '@id': `${site.url}/about/#person`, name: founder.fullName },
  address: { '@type': 'PostalAddress', addressLocality: 'Sevilla', addressCountry: 'ES' },
  description: company.intro,
  knowsAbout: ['Identity and access management', 'Single sign-on', 'SAML 2.0', 'OpenID Connect', 'OAuth 2.0', 'SCIM 2.0', 'Passkeys', 'WebAuthn', 'FIDO2', 'Magento', 'Adobe Commerce', 'Matomo', 'LimeSurvey', 'OsTicket', 'GDPR', 'PCI DSS'],
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales and support', email: company.email, availableLanguage: ['English', 'Spanish'] },
  sameAs: [company.github, company.youtube, company.marketplace, 'https://plugins.matomo.org/LoginSaml', company.linkedin],
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE,
  url: `${site.url}/`,
  name: company.name,
  description: company.intro,
  publisher: { '@id': ORG },
  inLanguage: 'en',
});

export const webpage = (page, type = 'WebPage') => ({
  '@type': type,
  '@id': `${abs(page.path)}#webpage`,
  url: abs(page.path),
  name: page.title,
  description: page.desc,
  isPartOf: { '@id': WEBSITE },
  about: { '@id': ORG },
  inLanguage: 'en',
  ...(page.crumbs ? { breadcrumb: { '@id': `${abs(page.path)}#breadcrumb` } } : {}),
  ...(page.image ? { primaryImageOfPage: abs(page.image) } : {}),
});

export const breadcrumb = (page) => ({
  '@type': 'BreadcrumbList',
  '@id': `${abs(page.path)}#breadcrumb`,
  itemListElement: page.crumbs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

export const videoObject = (id) => {
  const v = videoById[id];
  return {
    '@type': 'VideoObject',
    '@id': `https://www.youtube.com/watch?v=${id}`,
    name: v.title,
    description: v.text,
    thumbnailUrl: [`https://i.ytimg.com/vi/${id}/hqdefault.jpg`, `https://i.ytimg.com/vi/${id}/mqdefault.jpg`],
    uploadDate: `${v.date}T00:00:00+01:00`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    contentUrl: `https://www.youtube.com/watch?v=${id}`,
    publisher: { '@id': ORG },
  };
};

const availability = { available: 'https://schema.org/InStock', soon: 'https://schema.org/PreOrder', request: 'https://schema.org/InStock' };

export const software = (p, path, platformLabel) => {
  const open = p.platform === 'toolkit' || p.platform === 'plugin';
  const node = {
    '@type': 'SoftwareApplication',
    '@id': `${abs(path)}#software`,
    name: p.name,
    ...(p.marketName && p.marketName !== p.name ? { alternateName: p.marketName } : {}),
    description: [p.short, ...(p.text || [])].join(' '),
    url: abs(path),
    applicationCategory: 'SecurityApplication',
    applicationSubCategory: open ? 'Software library' : `${platformLabel} extension`,
    operatingSystem: open ? `${p.lang || 'Any'}` : platformLabel,
    softwareVersion: p.version || p.release,
    featureList: p.features,
    keywords: (p.tags || []).join(', '),
    author: { '@id': ORG },
    publisher: { '@id': ORG },
    image: p.logo ? [`${site.url}/og/${p.slug}.png`, abs(p.logo)] : `${site.url}/og/${p.slug}.png`,
  };
  if (p.price) {
    node.offers = { '@type': 'Offer', price: String(p.price), priceCurrency: p.currency || 'USD', availability: availability[p.status], url: p.buy?.url, seller: { '@id': ORG }, category: 'One-time purchase' };
  } else if (open) {
    node.offers = { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: p.source };
    node.license = p.licenseName ? `https://spdx.org/licenses/${p.licenseName}.html` : undefined;
    node.codeRepository = p.source;
  }
  if (p.ratingValue) node.aggregateRating = { '@type': 'AggregateRating', ratingValue: p.ratingValue, reviewCount: p.reviewCount, bestRating: '5' };
  if (p.videos?.length) node.video = p.videos.map((id) => ({ '@id': `https://www.youtube.com/watch?v=${id}` }));
  return node;
};

// A comparison page: an Article about our product that mentions the competitor.
export const comparisonArticle = (page, cmp, productPath) => ({
  '@type': 'Article',
  '@id': `${abs(page.path)}#article`,
  headline: cmp.h1,
  description: page.desc,
  image: abs(page.image),
  datePublished: CHECKED_ISO,
  dateModified: CHECKED_ISO,
  inLanguage: 'en',
  author: { '@type': 'Person', '@id': `${site.url}/about/#person`, name: founder.fullName, url: `${site.url}/about/` },
  publisher: { '@id': ORG },
  mainEntityOfPage: { '@id': `${abs(page.path)}#webpage` },
  about: { '@id': `${abs(productPath)}#software` },
  mentions: [{ '@type': 'Organization', name: 'miniOrange', url: 'https://www.miniorange.com' }],
  citation: cmp.sources.filter(([, url]) => url).map(([name, url]) => ({ '@type': 'CreativeWork', name, url })),
});

export const faq = (page, items) => ({
  '@type': 'FAQPage',
  '@id': `${abs(page.path)}#faq`,
  mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

export const itemList = (page, items) => ({
  '@type': 'ItemList',
  '@id': `${abs(page.path)}#list`,
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, url: abs(path) })),
});

export const person = () => ({
  '@type': 'Person',
  '@id': `${site.url}/about/#person`,
  name: founder.fullName,
  alternateName: founder.name,
  jobTitle: founder.role,
  worksFor: { '@id': ORG },
  description: founder.short,
  sameAs: founder.links.map(([, u]) => u),
  knowsAbout: ['SAML 2.0', 'OpenID Connect', 'Identity federation', 'php-saml', 'python3-saml', 'ruby-saml'],
});

export const service = (s) => ({
  '@type': 'Service',
  '@id': `${site.url}/services/#${s.id}`,
  name: s.title,
  description: `${s.lead} ${s.text}`,
  provider: { '@id': ORG },
  areaServed: 'Worldwide',
  serviceType: s.title,
});

// The whole graph of a page, as the <script type="application/ld+json"> body.
export const graph = (page) => {
  const nodes = [organization(), website(), webpage(page, page.pageType), ...(page.crumbs ? [breadcrumb(page)] : []), ...(page.schema || []), ...(page.videos || []).map(videoObject)];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
};
