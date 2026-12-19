# Search, ads and AI agents

How the site is built to be found, and what to do around it. The technical parts are in the code;
the steps at the end need an account or a decision.

## What the site does

### Search engines (SEO)

- **One URL per intent.** A landing page per Magento extension family (`/magento-saml-sso/`,
  `/magento-openid-connect-sso/`, `/magento-scim-provisioning/`, `/magento-passkeys/`) and a
  product page per product (`/products/<slug>/`). Titles and H1s carry the search terms: Magento,
  Adobe Commerce, SAML, SSO, OpenID Connect, SCIM, passkeys.
- **Titles and descriptions** are set per page (`seoTitle` in `products.mjs`, `title`/`desc` in
  `landings.mjs`). The build warns when a title passes 70 characters, a description is outside
  70–170, a title is duplicated, or a page does not have exactly one H1.
- **Structured data** (JSON-LD, one `@graph` per page): `Organization`, `WebSite`, `WebPage`,
  `BreadcrumbList`, `SoftwareApplication` with `Offer` (price, currency, purchase URL) and, where the
  Marketplace shows it, `AggregateRating`; `VideoObject` for every embedded video; `FAQPage` on the
  landing pages; `Person` on the founder page; `Service` on the services page.
- **Sitemap** with a `<video:video>` entry for each embedded video, `robots.txt`, canonical URLs,
  `noindex` on the 404 page.
- **Social previews:** a 1200×630 image per page (`static/og/`, made by `node tools/og.mjs`),
  Open Graph and Twitter card tags.
- **Speed:** static HTML, one CSS and one small JS file, no web fonts, no framework. YouTube loads
  only when a visitor presses play; the thumbnail of the landing hero loads first
  (`fetchpriority="high"`), the others lazily.
- **Content readable without JavaScript:** everything is in the HTML; JavaScript only adds the theme
  switch, the catalogue filter and the video player.

### AI agents and assistants

- **`/llms.txt`** ([llmstxt.org](https://llmstxt.org)): what the company does, the key facts, and
  links to every landing and product page.
- **`/llms-full.txt`**: the whole site as Markdown in one file.
- **`index.md` next to every `index.html`**: the same page in Markdown, announced with
  `<link rel="alternate" type="text/markdown">`.
- **`/products.json`**: the catalogue with prices, purchase and source URLs, documentation, videos
  and compatibility, for agents that compare or recommend products.
- **`robots.txt`** allows AI crawlers by name (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot,
  Google-Extended, Applebot-Extended and others; list in `company.mjs`).
- Facts are stated plainly, with numbers, sources and dates (prices, conformance results,
  compatibility), which is what assistants quote.

### Paid search (SEM)

- The four landing pages are the ad destinations: one message per page, the price above the fold,
  a single primary action (the Marketplace listing), the video, a comparison and an FAQ.
- **Conversions:** with `site.analytics` set in `company.mjs`, the site loads Matomo without
  cookies (no consent banner needed) and sends events for clicks on a purchase link
  (`Purchase / Marketplace click / <product>`), on an email address and on a video. Make the
  purchase event a Matomo goal. The sale itself happens on the Adobe Marketplace, which reports
  orders to the seller but does not send conversions back to an ad platform.
- **Google Ads conversion tag:** not included. It sets cookies, so in the EU it needs a consent
  banner first. With Matomo you can import goals into Google Ads offline, or measure by UTM
  campaign in Matomo.

## Keyword plan

Search terms each page targets, for the content and for ad groups (exact and phrase match). Check
volumes in Google Ads Keyword Planner before setting budgets.

| Page | Primary terms | Secondary terms |
|---|---|---|
| `/magento-saml-sso/` | magento saml sso, magento 2 saml, adobe commerce saml | magento sso azure ad, magento okta sso, magento adfs, magento shibboleth, magento admin sso |
| `/magento-openid-connect-sso/` | magento openid connect, magento oidc, magento 2 oauth login | magento login with google, magento sign in with apple, magento entra id login, magento keycloak, miniorange magento alternative |
| `/magento-scim-provisioning/` | magento scim, magento user provisioning | magento okta provisioning, magento entra id provisioning, magento offboarding |
| `/magento-passkeys/` | magento passkeys, magento webauthn, magento passwordless login | magento fido2, magento biometric login, magento admin 2fa passkey |
| `/compare/` | miniorange alternative magento, miniorange vs | magento sso extensions comparison, magento sso one-time license |
| `/compare/magento-saml-sso-vs-miniorange/` | miniorange magento saml alternative, miniorange vs | magento saml sso price, magento admin sso one-time |
| `/compare/magento-openid-connect-sso-vs-miniorange/` | miniorange magento oauth alternative, magento oidc comparison | magento openid connect one-time, miniorange oauth pricing |
| `/compare/magento-scim-provisioning-vs-miniorange/` | miniorange user sync magento alternative | magento scim deprovisioning, magento entra id provisioning price |
| `/products/php-saml/` and the toolkits | php saml, python saml, ruby saml | onelogin php-saml, python3-saml django, ruby-saml rails |

Negative keywords for the ads: `free`, `tutorial`, `jobs`, `course`, `github` (the open source
pages rank on their own; do not pay for them).

## Steps outside the code

1. **Google Search Console:** add the domain property (DNS TXT record), submit
   `https://iamdigitalservices.com/sitemap.xml`. A meta-tag verification goes in
   `company.mjs > site.verification.google`.
2. **Bing Webmaster Tools:** import from Search Console, or set `site.verification.bing`. Bing also
   feeds Copilot and other assistants.
3. **Links from your own profiles** (the strongest signals you control):
   - Adobe Commerce Marketplace: the website field of the partner profile and the description of
     each listing → the matching landing page.
   - YouTube: the description of each video → its landing page (with a UTM tag, for example
     `?utm_source=youtube&utm_medium=video&utm_campaign=oidc`), and the channel links.
   - GitHub: the website of the SAML-Toolkits organization and of each toolkit repository, and the
     README of each toolkit → `/products/<toolkit>/`.
   - Matomo Marketplace (InnoCraft): ask for a link to `/products/matomo-login-saml/`.
   - LinkedIn: the company and the founder profile.
4. **Analytics:** set `site.analytics.matomoUrl` and `matomoSiteId` (your own Matomo, which also
   shows your plugins working).
5. **Later:** a Spanish version (with `hreflang`) for the market at home, and a short article per
   comparison topic ("SAML vs OpenID Connect for Magento", "Is your Magento SSO checking ID token
   signatures?") linking to the landing pages.

## Before publishing: check these claims

The comparison sections name a competitor and quote prices; keep their sources current.

- miniOrange prices (`$349 / $449 / $649 per year`, SCIM `$449 per year`) were read on
  plugins.miniorange.com in December 2026.
- The miniOrange security findings come from the review of the free OAuth SSO extension 4.2.4 in
  `magento_oidc_frontend_backend/PLAN.md`; the page says the paid editions were not reviewed.
- The three pages under `/compare/` (content in `src/content/comparisons.mjs`) were checked on
  19 December 2026 against miniOrange's pricing pages (Magento Open Source $349 / $449 / $649 and
  Adobe Commerce $399 / $499 / $699 a year; User Provisioning & Sync free for 20 users, Premium
  $449 a year), its Marketplace listings, its EULA (section 18.3) and the free code 4.2.4 of
  `miniorange_inc/saml-sp-single-sign-on` and `miniorange_inc/miniorange-oauth-sso`. Look again
  every few months and when miniOrange releases a new version, and update `CHECKED` in that file.
- Ad copy that names miniOrange: Google Ads allows competitor names in keywords, but restricts
  trademarks in ad text when the owner complains. Bid on "miniorange magento alternative" and keep
  the brand out of the ad text; the landing page can name it.
