// Comparison pages, at /compare/<slug>/. They are not in the navigation: the product pages link to
// them from their description, and the sitemap, llms.txt and products.json list them.
//
// Every statement about miniOrange comes from one of the `sources` (its own pages, its Marketplace
// listings, its license agreement) or from our reading of the free code it publishes (version
// 4.2.4, installed on Magento 2.4.9). Keep `checked` in step when you look again, and do not add a
// claim about its paid editions: we have not reviewed them.

export const CHECKED = '19 December 2026';
export const CHECKED_ISO = '2026-12-19';
const CONTACT_NOTE = 'miniOrange is a trademark of its owner. This comparison is written by IAM Digital Services, which sells the competing extensions; it is not affiliated with or endorsed by miniOrange. Prices and features change: check the sources below. Corrections are welcome at contact@iamdigitalservices.com.';

// Yearly price over 1, 3 and 5 years.
const years = (n) => [n, n * 3, n * 5].map((v) => `$${v.toLocaleString('en-US')}`);

const MO = {
  samlPage: 'https://plugins.miniorange.com/magento-saml-single-sign-on-sso',
  oauthPage: 'https://plugins.miniorange.com/magento-oauth-single-sign-on-sso',
  scimPage: 'https://plugins.miniorange.com/magento-scim-user-provisioning-and-sync',
  eula: 'https://plugins.miniorange.com/end-user-license-agreement',
  mpSso: 'https://commercemarketplace.adobe.com/miniorange-inc-miniorange-sso.html',
  mpOauth: 'https://commercemarketplace.adobe.com/miniorange-inc-miniorange-oauth-sso.html',
  mpEntra: 'https://commercemarketplace.adobe.com/miniorange-inc-entra-id-user-sync-and-provisioning.html',
};

const EULA_FAQ = ['What happens when a miniOrange subscription is not renewed?', 'miniOrange\'s End User License Agreement describes paid licenses as subscriptions that expire after the subscription period, and section 18.3 says that on expiration "all rights granted to Customer for the applicable license(s) shall cease and Customer shall immediately: (i) cease using the applicable Software". Our extensions are bought once, and their license has no end date.'];
const AUTHOR_FAQ = ['Who wrote this comparison?', 'IAM Digital Services, the maker of the competing extensions, so read it as a vendor comparison. Every statement about miniOrange links to its source or names the code we read. If something is wrong or out of date, write to contact@iamdigitalservices.com and we will correct it.'];

export const comparisons = [
  /* ================================================================== SAML */
  {
    slug: 'magento-saml-sso-vs-miniorange',
    menu: 'Compared with miniOrange',
    primary: 'magento-saml-sso-customers-admins',
    products: ['magento-saml-sso-customers', 'magento-saml-sso-customers-admins'],
    topic: 'SAML SSO',
    title: 'Magento SAML SSO compared: IAM Digital Services vs miniOrange',
    desc: 'Magento SAML SSO compared: $349–$399 once vs miniOrange plans of $349–$699 a year. Admin sign-in, single logout, signature and condition checks, with sources.',
    kicker: 'Comparison · Magento 2 · SAML 2.0',
    h1: 'SAML single sign-on for Magento: IAM Digital Services vs miniOrange',
    lead: 'Both extensions let customers and staff sign in to Magento through a SAML 2.0 identity provider. They differ in how you pay, in what each edition includes, and in how much of the SAML response is checked before somebody is signed in.',
    chip: 'Pay once vs every year',
    keys: [
      { title: 'Pay once, not every year', text: '$349 for customers, or $399 for customers and admins, paid once. miniOrange sells SAML SSO as a yearly subscription: admin sign-in needs its Premium plan, $449 a year on Magento Open Source and $499 on Adobe Commerce.' },
      { title: 'One edition, everything in it', text: 'Single logout, signed and encrypted messages, attribute, group and role mapping and multi-store support come with our extension. At miniOrange, single logout starts with the Standard plan, and signed and encrypted messages, role mapping and admin sign-in with Premium.' },
      { title: 'The whole response is checked', text: 'Our extension runs php-saml in strict mode, on by default: signature, issuer, audience, destination, recipient and validity times. The free miniOrange edition 4.2.4 checks the signature, but reads the validity times and the audience without enforcing them.' },
      { title: 'From the author of php-saml', text: 'Sixto Martín wrote php-saml, the SAML toolkit for PHP with 33 million downloads, and fixes it when a vulnerability is reported. He maintains the extension, the toolkit under it and the free Anti-Replay add-on.' },
    ],
    cost: {
      title: 'What it costs',
      lead: 'Customers and admins signing in through SAML, on one Magento site. List prices, before any discount.',
      cols: ['Option', '1 year', '3 years', '5 years'],
      rows: [
        ['IAM Digital Services, customers and admins ($399 once)', '$399', '$399', '$399', true],
        ['miniOrange Premium, Magento Open Source ($449 a year)', ...years(449)],
        ['miniOrange Premium, Adobe Commerce ($499 a year)', ...years(499)],
        ['miniOrange Enterprise, 2 sites or 2 identity providers, Magento Open Source ($649 a year)', ...years(649)],
      ],
      note: `miniOrange prices from its Magento SAML SSO pricing table, checked on ${CHECKED}: Standard, Premium and Enterprise cost $349, $449 and $649 a year on Magento Open Source and $399, $499 and $699 a year on Adobe Commerce, "for one site", with additional charges from a third site or identity provider. Our prices are those of the Adobe Commerce Marketplace; the license covers one Magento instance with up to 3 stores using SAML, plus test and development copies.`,
    },
    editions: {
      title: 'What each edition includes',
      lead: 'Our extension comes in two editions, customers ($349) and customers and admins ($399), each with every feature. miniOrange has a free edition and three yearly plans.',
      cols: ['IAM Digital Services', 'miniOrange free', 'miniOrange plan needed'],
      rows: [
        ['Customer sign-in', 'Included', 'Yes', 'Free'],
        ['Admin sign-in', 'Included in the $399 edition', 'No', 'Premium'],
        ['Accounts created at first sign-in', 'Unlimited', 'Up to 10, then an upgrade message', 'Standard'],
        ['Single logout', 'Started by the store or by the identity provider', 'No', 'Standard'],
        ['Signed and encrypted SAML messages', 'Included, with up to 3 identity provider certificates for rotation', 'Incoming signature checked', 'Premium'],
        ['Attribute mapping', 'Names, addresses and custom attributes', 'Basic', 'Standard (default), Premium (custom)'],
        ['Customer groups and admin roles from the identity provider', 'Included', 'No', 'Premium'],
        ['Force SSO', 'Included, with an IP allow-list and "SAML only" rules', 'No', 'Standard (auto-redirect)'],
        ['Several stores', 'Up to 3 stores per license', 'One website', 'Premium (multi-store), Enterprise (2 sites)'],
        ['Replayed responses refused', 'Free, open source Anti-Replay add-on', 'No', 'Not listed'],
        ['License', 'One-time purchase; test and development copies included', 'Free', 'Yearly subscription, one site'],
      ],
      note: `miniOrange features per plan from its pricing table and feature comparison, and from its Marketplace listing, checked on ${CHECKED}; the free column also reflects the free code, version 4.2.4.`,
    },
    security: {
      title: 'What is checked before somebody is signed in',
      lead: 'A SAML response is a signed statement from the identity provider. Checking the signature proves who wrote it; the conditions say for which store, for how long and for which request it is valid. We read the free miniOrange code and set it side by side with ours.',
      cols: ['IAM Digital Services', 'miniOrange free 4.2.4'],
      rows: [
        ['Signature', 'Required, against the configured certificates', 'Required, against the configured certificate'],
        ['Validity times (NotBefore, NotOnOrAfter)', 'Enforced', 'Read, not enforced'],
        ['Audience (the response is meant for this store)', 'Enforced', 'Read, not enforced'],
        ['Destination and recipient', 'Checked: a response for another address is refused', 'The destination check has no effect'],
        ['Responses used twice (replay)', 'Refused with the free Anti-Replay add-on', 'No record of used responses'],
        ['XML with a DOCTYPE (XXE)', 'Refused', 'Parsed with the PHP defaults'],
        ['Service provider key pair', 'Your own, stored encrypted', 'The same key pair ships in every installation; it signs requests and decrypts encrypted assertions'],
        ['Redirect after sign-in (RelayState)', 'Relative paths or allow-listed hosts only', 'A substring test on the store address'],
      ],
      note: `From our reading of the free package miniorange_inc/saml-sp-single-sign-on, version 4.2.4, installed on Magento 2.4.9, in December 2026. We did not review miniOrange's paid editions, which may differ. Ours: SAML Single Sign-On 1.15.0 with php-saml 4.6.0, strict mode on (the default); the Anti-Replay add-on is a separate free module.`,
    },
    fit: {
      title: 'When miniOrange may suit you better',
      items: [
        ['SAML, OAuth and JWT in one extension', 'miniOrange covers the three in one extension. Ours are two: SAML, and OpenID Connect with OAuth2. They install side by side.'],
        ['A handful of customers, one identity provider', 'The free edition signs in customers through one identity provider and creates up to 10 accounts, with the limits above.'],
      ],
    },
    switching: {
      title: 'Switching from miniOrange',
      steps: [
        ['Install on a copy', 'Install our extension on a staging or development copy of the store: it needs no extra license.'],
        ['Connect the identity provider', 'Register the store as a service provider at your identity provider, or update the URLs of the existing application, with the metadata the extension shows.'],
        ['Map', 'Map attributes, customer groups and admin roles, and choose the force SSO rules.'],
        ['Test', 'Sign in with a test user. Existing customers are found by email, so their accounts and orders stay as they are.'],
        ['Go live', 'Install on production, disable the miniOrange module, and remove its application at the identity provider.'],
      ],
    },
    faq: [
      ['Is there a one-time-purchase alternative to miniOrange SAML SSO for Magento?', 'Yes. Our SAML Single Sign-On is a one-time purchase on the Adobe Commerce Marketplace: $349 for customers, $399 for customers and admins, with single logout, signed and encrypted messages and group and role mapping included.'],
      ['Does the free miniOrange SAML extension support admin sign-in?', 'No. In miniOrange\'s pricing table, admin (backend) sign-in starts with the Premium plan, $449 a year on Magento Open Source and $499 a year on Adobe Commerce. The free edition covers customer sign-in and creates up to 10 accounts.'],
      ['How much does miniOrange SAML SSO for Magento cost?', `On ${CHECKED}, its plans cost $349 (Standard), $449 (Premium) and $649 (Enterprise) a year on Magento Open Source, and $399, $499 and $699 a year on Adobe Commerce, per site, with additional charges from a third site or identity provider.`],
      ['Does the free miniOrange edition check the SAML signature?', 'Yes. Version 4.2.4 requires a valid signature on the response or the assertion, checked against the certificate you configure. What it does not enforce are the conditions: the validity times, the audience and the destination are read but not checked.'],
      EULA_FAQ,
      ['Did you review miniOrange\'s paid editions?', 'No. The security comparison covers the free code miniOrange publishes, version 4.2.4. Its paid editions may behave differently; the feature and price comparison comes from miniOrange\'s own pages.'],
      AUTHOR_FAQ,
    ],
    sources: [
      ['miniOrange: Magento SAML Single Sign-On, with pricing and feature comparison', MO.samlPage],
      ['Adobe Commerce Marketplace: Single Sign On (SSO) by miniOrange, version 4.2.4', MO.mpSso],
      ['miniOrange: End User License Agreement', MO.eula],
      ['Code read: Composer package miniorange_inc/saml-sp-single-sign-on 4.2.4 (free edition)', null],
      ['OASIS: SAML 2.0 Core, conditions and subject confirmation', 'https://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf'],
      ['php-saml on GitHub', 'https://github.com/SAML-Toolkits/php-saml'],
      ['Anti-Replay add-on on GitHub', 'https://github.com/pitbulk/magento-saml-antireplay'],
    ],
    disclaimer: CONTACT_NOTE,
  },

  /* ================================================================== OIDC */
  {
    slug: 'magento-openid-connect-sso-vs-miniorange',
    menu: 'Compared with miniOrange',
    primary: 'magento-oidc-sso',
    products: ['magento-oidc-sso'],
    topic: 'OpenID Connect SSO',
    title: 'Magento OpenID Connect SSO: IAM Digital Services vs miniOrange',
    desc: 'OpenID Connect SSO for Magento compared: $299 once vs miniOrange plans of $349–$699 a year. PKCE, nonce, ID token checks and conformance results, with sources.',
    kicker: 'Comparison · Magento 2 · OpenID Connect',
    h1: 'OpenID Connect sign-in for Magento: IAM Digital Services vs miniOrange',
    lead: 'Both extensions add "Sign in with…" buttons to Magento. They differ in how you pay, in what each edition includes, and in how carefully each sign-in is checked: PKCE, nonce, the ID token signature and the account it opens.',
    chip: 'Pay once vs every year',
    keys: [
      { title: 'Pay once, storefront and admin', text: '$299 once, for customers and administrators. miniOrange sells OAuth / OpenID Connect SSO as a yearly subscription: admin sign-in needs its Premium plan, $449 a year on Magento Open Source and $499 on Adobe Commerce.' },
      { title: 'Tested against the standard', text: 'All four relying party plans of the OpenID Foundation conformance suite pass: 29 test modules passed, none failed. We know of no published results for miniOrange.' },
      { title: 'Every sign-in checked', text: 'PKCE, nonce and state on every sign-in, ID tokens verified with asymmetric keys, and TLS always checked. The free miniOrange edition 4.2.4 sends no PKCE or nonce, does not verify the ID token signature and turns TLS certificate checks off.' },
      { title: 'Accounts tied to the identity', text: 'A sign-in opens the account linked to that identity at that provider, and an existing account is linked only after its owner proves the password. The free miniOrange edition finds the account by email alone and does not check email_verified.' },
    ],
    cost: {
      title: 'What it costs',
      lead: 'Customers and admins signing in with OpenID Connect, on one Magento site. List prices, before any discount.',
      cols: ['Option', '1 year', '3 years', '5 years'],
      rows: [
        ['IAM Digital Services, customers and admins ($299 once)', '$299', '$299', '$299', true],
        ['miniOrange Premium, Magento Open Source ($449 a year)', ...years(449)],
        ['miniOrange Premium, Adobe Commerce ($499 a year)', ...years(499)],
        ['miniOrange Enterprise, 2 sites or 2 providers, Magento Open Source ($649 a year)', ...years(649)],
      ],
      note: `miniOrange prices from its Magento OAuth / OpenID Connect SSO pricing table, checked on ${CHECKED}: Standard, Premium and Enterprise cost $349, $449 and $649 a year on Magento Open Source and $399, $499 and $699 a year on Adobe Commerce, "for one site", with additional charges from a third site or provider. Ours: $299 on the Adobe Commerce Marketplace, for one Magento instance with up to 3 stores, plus test and development copies; an installation service is available for $150.`,
    },
    editions: {
      title: 'What each edition includes',
      lead: 'Our extension has one edition with every feature. miniOrange has a free edition and three yearly plans.',
      cols: ['IAM Digital Services', 'miniOrange free', 'miniOrange plan needed'],
      rows: [
        ['Customer sign-in', 'Included', 'Yes', 'Free'],
        ['Admin sign-in', 'Included', 'No', 'Premium'],
        ['Accounts created at first sign-in', 'Unlimited', 'Up to 10, then an upgrade message', 'Standard'],
        ['PKCE and nonce', 'Always on', 'No (marked Premium)', 'A paid plan'],
        ['Attribute mapping', 'Names, addresses and custom attributes', 'First name and email', 'Premium (custom)'],
        ['Customer groups and admin roles from the provider', 'Included, optionally updated at every sign-in', 'No', 'Premium'],
        ['Sign-out at the provider', 'RP-initiated and back-channel logout', 'No (marked Premium)', 'A paid plan'],
        ['Identity providers', 'Any number, 20 with a ready setup', 'One', 'Enterprise: 2, more at extra charge'],
        ['License', 'One-time purchase; test and development copies included', 'Free', 'Yearly subscription, one site'],
      ],
      note: `miniOrange features per plan from its pricing table and Marketplace listing, checked on ${CHECKED}; "marked Premium" refers to the labels in the settings of the free code, version 4.2.4.`,
    },
    security: {
      title: 'What is checked at every sign-in',
      lead: 'OpenID Connect is safe when the store checks what comes back: that the answer belongs to the request it sent, that the ID token was signed by the provider for this store, and that the connection to the provider is the real one. We read the free miniOrange code and set it side by side with ours.',
      cols: ['IAM Digital Services', 'miniOrange free 4.2.4'],
      rows: [
        ['Flow', 'Authorization code with PKCE', 'Authorization code without PKCE (PKCE marked Premium)'],
        ['nonce', 'Sent and checked', 'Not sent (marked Premium)'],
        ['state bound to the browser (login CSRF)', 'Yes', 'No: URL-encoded JSON, and the callback opts out of Magento\'s CSRF check'],
        ['ID token signature', 'Verified; asymmetric algorithms only', 'Not verified: the payload is decoded (when no userinfo endpoint is set); the JWKS field is marked Premium'],
        ['Issuer, audience and expiry of the ID token', 'Checked', 'Not checked'],
        ['TLS certificate of the provider', 'Always checked', 'Certificate and host name checks turned off in its HTTP client'],
        ['Which account opens', 'The one linked to the identity (issuer and subject); an existing account is linked after its password is proven', 'The one with the same email, taken from the first email-like claim; email_verified not checked'],
        ['Client secret', 'Encrypted with the Magento key', 'A reversible character shift keyed on the store host name; the configuration log, on by default, records the submitted secret'],
        ['Grant types offered', 'Authorization code only', 'Also implicit and resource owner password (paid plans), which RFC 9700 says not to use'],
        ['OpenID Foundation conformance suite', '4 relying party plans: 29 passed, 0 failed', 'No results published that we know of'],
      ],
      note: `From our reading of the free package miniorange_inc/miniorange-oauth-sso, version 4.2.4, installed on Magento 2.4.9, in December 2026. We did not review miniOrange's paid editions, which may differ. Grant types from its Marketplace listing. Our results: conformance suite 5.3.5, run on 26 November and 3 December 2026, Magento 2.4.9 with Hyvä and PHP 8.5; these are the tests a certification runs, not an OpenID certification.`,
    },
    fit: {
      title: 'When miniOrange may suit you better',
      items: [
        ['SAML, OAuth and JWT in one extension', 'miniOrange covers the three in one extension. Ours are two: OpenID Connect with OAuth2, and SAML. They install side by side.'],
        ['Magento 1', 'miniOrange offers a Magento 1 version. Ours supports Magento 2.4.4 to 2.4.9.'],
        ['Other grant types', 'If an integration needs the client credentials or refresh token grants inside Magento, miniOrange lists them. Ours signs people in with the authorization code flow only.'],
      ],
    },
    switching: {
      title: 'Switching from miniOrange',
      steps: [
        ['Install on a copy', 'Install our extension on a staging or development copy of the store: it needs no extra license.'],
        ['Pick the provider', 'Choose your provider from the menu and add the redirect URI the extension shows to the application at the provider.'],
        ['Test', 'Press Test Sign-In: it shows everything the provider sent, before any customer sees the button.'],
        ['Choose how accounts link', 'Pick one of the three linking policies for existing customers, and map groups to customer groups and admin roles.'],
        ['Go live', 'Install on production, disable the miniOrange module, and remove its redirect URI at the provider.'],
      ],
    },
    faq: [
      ['Is there a one-time-purchase alternative to miniOrange OAuth / OpenID Connect SSO for Magento?', 'Yes. Our OAuth2 / OpenID Connect Single Sign-On costs $299 once on the Adobe Commerce Marketplace, for the storefront and the admin, with groups, roles, logout at the provider and 20 ready provider setups included.'],
      ['Does the free miniOrange OAuth extension verify the ID token?', 'Not in version 4.2.4. When it reads the ID token (when no userinfo endpoint is configured), it decodes the payload without verifying the signature or checking the issuer, the audience and the expiry. Its JWKS field, which verification needs, is marked Premium.'],
      ['Does the free miniOrange OAuth extension use PKCE and nonce?', 'No. In version 4.2.4 both are switched off in the code and marked Premium in the settings. Our extension uses PKCE, state and nonce on every sign-in.'],
      ['How much does miniOrange OAuth SSO for Magento cost?', `On ${CHECKED}, its plans cost $349 (Standard), $449 (Premium) and $649 (Enterprise) a year on Magento Open Source, and $399, $499 and $699 a year on Adobe Commerce, per site. Admin sign-in starts with Premium.`],
      EULA_FAQ,
      ['Did you review miniOrange\'s paid editions?', 'No. The security comparison covers the free code miniOrange publishes, version 4.2.4. Its paid editions may behave differently; the feature and price comparison comes from miniOrange\'s own pages.'],
      AUTHOR_FAQ,
    ],
    sources: [
      ['miniOrange: Magento OAuth / OpenID Connect Single Sign-On, with pricing', MO.oauthPage],
      ['Adobe Commerce Marketplace: SSO - Single Sign On (OAuth OIDC) by miniOrange, version 4.2.4', MO.mpOauth],
      ['miniOrange: End User License Agreement', MO.eula],
      ['Code read: Composer package miniorange_inc/miniorange-oauth-sso 4.2.4 (free edition)', null],
      ['OpenID Connect Core 1.0: ID token validation', 'https://openid.net/specs/openid-connect-core-1_0.html#IDTokenValidation'],
      ['RFC 9700: Best Current Practice for OAuth 2.0 Security', 'https://www.rfc-editor.org/rfc/rfc9700'],
      ['OpenID Foundation certification and conformance suite', 'https://openid.net/certification/'],
    ],
    disclaimer: CONTACT_NOTE,
  },

  /* ================================================================== SCIM */
  {
    slug: 'magento-scim-provisioning-vs-miniorange',
    menu: 'Compared with miniOrange',
    primary: 'magento-scim-provisioning',
    products: ['magento-scim-provisioning'],
    topic: 'SCIM provisioning',
    title: 'Magento SCIM provisioning compared: IAM Digital Services vs miniOrange',
    desc: 'SCIM 2.0 provisioning for Magento compared with miniOrange User Provisioning & Sync: removing leavers, user limits, group mapping, licenses per environment, price.',
    kicker: 'Comparison · Magento 2 · SCIM 2.0',
    h1: 'SCIM provisioning for Magento: IAM Digital Services vs miniOrange',
    lead: 'Provisioning pays off on the day somebody leaves: their access must end at once. Here is how our SCIM 2.0 extension compares with miniOrange\'s Magento User Provisioning & Sync, from miniOrange\'s published pages. Our extension is coming soon to the Adobe Commerce Marketplace, as a one-time purchase.',
    chip: 'Leavers removed in every license',
    keys: [
      { title: 'Leavers lose access in every license', text: 'Our extension deactivates or deletes the account, ends its sessions and revokes its API tokens as soon as the identity provider says so. miniOrange\'s free edition creates and updates users only: deprovisioning is in its Premium plan, $449 a year.' },
      { title: 'No user limit', text: 'Every admin user and customer your identity provider sends. miniOrange\'s free edition supports 20 users.' },
      { title: 'Roles and groups included', text: 'Groups become admin roles and customer groups through a table you write, and privileged roles are never given by accident. At miniOrange, group mapping is in Premium.' },
      { title: 'One license, every environment', text: 'Test and development copies of the store need no license of their own. miniOrange\'s provisioning FAQ says each environment needs its own license: three for development, staging and production, with discounts on pre-production.' },
    ],
    cost: {
      title: 'What it costs',
      lead: 'Provisioning with deprovisioning and group mapping, on one Magento instance. List prices, before any discount.',
      cols: ['Option', '1 year', '3 years', '5 years'],
      rows: [
        ['IAM Digital Services (one-time price, announced at release)', 'One payment', 'No renewal', 'No renewal', true],
        ['miniOrange Premium, production only ($449 a year)', ...years(449)],
        ['miniOrange Premium, production, staging and development (3 licenses, list price)', ...years(449 * 3)],
      ],
      note: `miniOrange prices from its Magento User Provisioning & Sync page, checked on ${CHECKED}: Free (20 users) and Premium at $449 a year. Its FAQ says licensing is per instance and linked to the domain, so development, staging and production need three licenses, with discounts on pre-production environments that it does not list: the last row is before those discounts.`,
    },
    editions: {
      title: 'What each edition includes',
      lead: 'Our extension has one edition with every feature. miniOrange has a free edition and a Premium plan.',
      cols: ['IAM Digital Services', 'miniOrange free', 'miniOrange Premium'],
      rows: [
        ['Create and update accounts', 'Yes', 'Yes', 'Yes'],
        ['Deactivate or delete leavers', 'Yes, as you choose per connection', 'No', 'Yes'],
        ['Number of users', 'Unlimited', '20', 'Unlimited'],
        ['Attribute mapping', 'Names, email, username; roles and groups from any attribute', 'No', 'Yes'],
        ['Groups to admin roles and customer groups', 'Yes, through a mapping table', 'No', 'Group mapping'],
        ['Price', 'One-time', '$0', '$449 a year'],
        ['Development and staging copies', 'Included', 'Free edition', 'A license each (discounted)'],
      ],
      note: `miniOrange features from its Magento User Provisioning & Sync page and its Entra ID User Sync & Provisioning Marketplace listing, checked on ${CHECKED}. We have not reviewed miniOrange's provisioning code.`,
    },
    ours: {
      title: 'Built for the day somebody leaves',
      lead: 'What our extension does beyond the table above. miniOrange\'s pages do not describe these points, so we list them as ours only.',
      items: [
        { title: 'Admins and customers', text: 'Two separate SCIM areas, each with its own address, settings, permissions and connections, and one connection per website for customers.' },
        { title: 'Access ends at once', text: 'Deactivating a user ends their sessions and revokes their API tokens in the same request. Password resets stop working too.' },
        { title: 'Hardened endpoints', text: 'A hashed bearer token, an IP allow-list and a rate limit per connection, HTTPS required, and a lockout of addresses that keep sending wrong tokens.' },
        { title: 'The last administrator stays', text: 'Privileged roles come only from mappings you wrote, and the last full administrator is never removed.' },
        { title: 'Tested with real providers', text: 'Okta, Microsoft Entra ID and OneLogin provisioning, Keycloak, and the scim2-cli conformance tester, against RFC 7643 and RFC 7644.' },
        { title: 'Proof for audits', text: 'An Activity Log of every account, group, role and connection change, exported as CSV or JSON.' },
      ],
    },
    fit: {
      title: 'When miniOrange may suit you better',
      items: [
        ['You need it today', 'miniOrange\'s extension is available now. Ours is coming soon to the Adobe Commerce Marketplace: write to us for early access.'],
        ['Fewer than 20 people, no offboarding', 'The free edition creates and updates up to 20 users, if you remove leavers by hand.'],
        ['Sync from Magento back to the provider', 'miniOrange describes two-way synchronization. SCIM in our extension goes one way, from the identity provider to Magento, as the standard intends.'],
      ],
    },
    faq: [
      ['Does the free miniOrange provisioning extension remove people who leave?', 'No. On miniOrange\'s pricing table and Marketplace listing, the free edition creates and updates users; deleting or deprovisioning them is in Premium, $449 a year. Our extension deactivates or deletes leavers in every license.'],
      ['How many users does the free miniOrange provisioning extension support?', '20 users, per miniOrange\'s page and Marketplace listing. Premium has no limit. Our extension has no limit.'],
      ['Do I need separate licenses for staging and development?', 'For miniOrange\'s provisioning extension, yes: its FAQ says licensing is per instance and linked to the domain, with discounts on pre-production. For ours, no: test and development copies are included.'],
      ['Does your SCIM extension also sign people in?', 'No, it creates and maintains the accounts. Add our OpenID Connect or SAML extension for single sign-on with the same identity provider; each works with or without SCIM.'],
      ['When can I buy your SCIM extension?', 'It is being submitted to the Adobe Commerce Marketplace, as a one-time purchase. Write to contact@iamdigitalservices.com for early access.'],
      AUTHOR_FAQ,
    ],
    sources: [
      ['miniOrange: Magento User Provisioning & Sync, with pricing and FAQ', MO.scimPage],
      ['Adobe Commerce Marketplace: EntraID User Sync & Provisioning by miniOrange', MO.mpEntra],
      ['RFC 7643: SCIM core schema', 'https://www.rfc-editor.org/rfc/rfc7643'],
      ['RFC 7644: SCIM protocol', 'https://www.rfc-editor.org/rfc/rfc7644'],
    ],
    disclaimer: CONTACT_NOTE,
  },
];

export const comparisonPath = (cmp) => `/compare/${cmp.slug}/`;
export const comparisonFor = (productSlug) => comparisons.find((cmp) => cmp.products.includes(productSlug));

// The index of the comparisons, at /compare/. Like the comparisons themselves it is not in the
// navigation: the comparison pages link back to it, and the sitemap and llms.txt list it.
export const COMPARE_PATH = '/compare/';
export const compareIndex = {
  title: 'Magento SSO extensions vs miniOrange: SAML, OpenID Connect, SCIM',
  desc: 'Our Magento SAML, OpenID Connect and SCIM extensions compared with miniOrange: one-time prices vs yearly plans, editions, security checks and sources.',
  kicker: 'Comparisons · Magento 2',
  h1: 'Magento identity extensions compared with miniOrange',
  lead: 'Three side-by-side comparisons of our Magento extensions and the miniOrange ones: what each costs over five years, what each edition includes and, for SAML and OpenID Connect, what each checks when someone signs in. Every claim links to its source.',
  chip: 'Pay once vs every year',
  method: [
    'Prices are the list prices published by each vendor, before any discount.',
    'Statements about miniOrange come from its own product pages, its Adobe Commerce Marketplace listings and its license agreement, each linked from the page.',
    'The security checks come from reading the free miniOrange code (version 4.2.4) installed on Magento 2.4.9. We make no claim about the paid editions: we have not reviewed them.',
    'Each page has a section on when miniOrange may suit you better.',
    'We sell the competing extensions, so read these as vendor comparisons. Corrections are welcome at contact@iamdigitalservices.com.',
  ],
};

// What a comparison covers, in a few words.
export const comparisonScope = (cmp) => (cmp.security ? 'Price, editions and the checks each makes' : 'Price, editions and offboarding');
