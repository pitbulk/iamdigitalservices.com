// Company, services and founder texts. Edit here, then run `node build.mjs`.

export const site = {
  url: 'https://iamdigitalservices.com',
  name: 'IAM Digital Services',
  // Search engine verification by meta tag. DNS verification works too and needs nothing here.
  verification: {
    google: '', // Google Search Console: the content of google-site-verification
    bing: '', // Bing Webmaster Tools: the content of msvalidate.01
  },
  // Cookieless Matomo (no consent banner needed). Empty = no analytics at all.
  // Purchase and contact clicks are sent as events, to use as conversion goals.
  analytics: {
    matomoUrl: '', // e.g. 'https://matomo.example.com/'
    matomoSiteId: '',
  },
  // Crawlers of search engines and AI assistants, allowed by name in robots.txt.
  crawlers: [
    'Googlebot', 'Bingbot', 'DuckDuckBot', 'Applebot', 'Applebot-Extended', 'Google-Extended',
    'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot',
    'PerplexityBot', 'Perplexity-User', 'CCBot', 'Meta-ExternalAgent', 'MistralAI-User',
  ],
};

export const company = {
  name: 'IAM Digital Services',
  legal: 'IAM Digital Services SL',
  tagline: 'Identity and Access Management, simplified',
  city: 'Sevilla, Spain',
  founded: 2021,
  email: 'contact@iamdigitalservices.com',
  github: 'https://github.com/SAML-Toolkits',
  youtube: 'https://www.youtube.com/@IAMDigitalServicesSL',
  marketplace: 'https://commercemarketplace.adobe.com/partner/sixmargar',
  linkedin: 'https://es.linkedin.com/in/sixtomartin',
  sponsor: 'https://github.com/sponsors/SAML-Toolkits',
  intro:
    'We are a consultancy for security and compliance, specialised in identity and access management. ' +
    'We build the sign-in, provisioning and audit features that Magento, Matomo, LimeSurvey and OsTicket lack, ' +
    'and we maintain the open source SAML toolkits that thousands of applications rely on.',
};

export const nav = [
  { href: '/', label: 'Home', id: 'home' },
  { href: '/products/', label: 'Products', id: 'products' },
  { href: '/videos/', label: 'Videos', id: 'videos' },
  { href: '/services/', label: 'Services', id: 'services' },
  { href: '/about/', label: 'Sixto Martín', id: 'about' },
];

export const pillars = [
  {
    title: 'Identity',
    text: 'Single sign-on with SAML and OpenID Connect, passkeys, multi-factor authentication and automated user provisioning with SCIM.',
    tags: ['SAML 2.0', 'OpenID Connect', 'OAuth 2.0', 'SCIM 2.0', 'WebAuthn / FIDO2'],
  },
  {
    title: 'Security',
    text: 'Password policy, breached password checks, tamper-evident activity logs sent to your SIEM, session control and protection against credential stuffing.',
    tags: ['Audit log', 'SIEM', 'Session control', 'CSP'],
  },
  {
    title: 'Compliance',
    text: 'The controls and the records that auditors ask for: consent and privacy requests for the GDPR, payment page script inventory and vulnerability checks for PCI DSS.',
    tags: ['GDPR', 'PCI DSS 4.0', 'Consent Mode v2'],
  },
];

// Total downloads from each package registry, December 2026: PePy for python3-saml (PyPI, CI
// downloads included), RubyGems for ruby-saml, Packagist for php-saml.
export const stats = [
  { value: '235M', label: 'downloads of python3-saml' },
  { value: '142M', label: 'downloads of ruby-saml' },
  { value: '58M', label: 'downloads of php-saml' },
  { value: '2013', label: 'the year Sixto started leading the toolkits' },
];
export const statsNote = 'Total downloads from PyPI (as counted by PePy, CI included), RubyGems and Packagist, December 2026; python-saml as published on github.com/SAML-Toolkits, November 2025.';

export const platforms = ['Magento', 'Adobe Commerce', 'Mage-OS', 'Matomo', 'LimeSurvey', 'OsTicket', 'WordPress', 'Moodle'];

export const standards = [
  ['SAML 2.0', 'Single sign-on and single logout'],
  ['OpenID Connect', 'Sign-in on top of OAuth 2.0'],
  ['OAuth 2.0', 'Delegated authorization'],
  ['SCIM 2.0', 'User and group provisioning'],
  ['WebAuthn / FIDO2', 'Passkeys and security keys'],
  ['GDPR', 'Consent, privacy requests, retention'],
  ['PCI DSS 4.0', 'Requirements 6.3, 6.4.3 and 11.6.1'],
];

export const reasons = [
  {
    title: 'We maintain what others depend on',
    text: 'The SAML toolkits for PHP, Python and Ruby are maintained here. When a vulnerability is reported, we are the ones who fix it and coordinate the disclosure.',
  },
  {
    title: 'Pay once, own it',
    text: 'Our Magento extensions are a one-time purchase on the Adobe Commerce Marketplace. No yearly subscription to keep your customers signing in.',
  },
  {
    title: 'You talk to the engineer',
    text: 'A small company on purpose. The person who answers your message is the person who wrote the code.',
  },
];

/* ---------- Services ---------- */

export const services = [
  {
    id: 'authentication',
    title: 'Authentication',
    lead: 'Who is signing in, and how sure are you?',
    text: 'We connect your applications to your identity provider and remove passwords where we can.',
    items: [
      'Single sign-on with SAML 2.0 and OpenID Connect',
      'Microsoft Entra ID, Okta, Google Workspace, OneLogin, Keycloak, SimpleSAMLphp, Shibboleth',
      'Passkeys (WebAuthn / FIDO2) and multi-factor authentication',
      'Single logout, session lifetime and re-authentication for sensitive actions',
      'Custom SAML or OIDC plugins for PHP, Python and Ruby applications',
    ],
  },
  {
    id: 'authorization',
    title: 'Authorization',
    lead: 'What may each person do once inside?',
    text: 'We turn the groups and attributes of your directory into roles and permissions in each application.',
    items: [
      'Mapping of identity provider groups and claims to application roles',
      'Just-in-time account creation with the right access from the first sign-in',
      'OAuth 2.0 scopes and token handling for APIs',
      'Least-privilege reviews of admin roles and access lists',
      'Step-up verification before high-risk operations',
    ],
  },
  {
    id: 'provisioning',
    title: 'Provisioning and lifecycle',
    lead: 'Accounts that appear, change and disappear on time.',
    text: 'When someone joins, moves or leaves, every application should know without a ticket.',
    items: [
      'SCIM 2.0 endpoints for users and groups',
      'Deactivation and removal driven by the identity provider',
      'Migration of existing accounts to federated sign-in',
      'Directory integrations (LDAP, Active Directory)',
    ],
  },
  {
    id: 'compliance',
    title: 'Security and compliance',
    lead: 'Evidence that holds up in an audit.',
    text: 'We review how your platform handles identities and data, and we close the gaps we find.',
    items: [
      'Security review of SAML and OIDC integrations',
      'GDPR: consent, privacy requests, retention rules and records',
      'PCI DSS 4.0: payment page scripts (6.4.3, 11.6.1) and dependency checks (6.3)',
      'Activity logging and delivery to Splunk, Datadog, Elastic, Microsoft Sentinel or syslog',
      'Password policy and protection against credential stuffing',
    ],
  },
  {
    id: 'support',
    title: 'Support and maintenance',
    lead: 'Someone to call when sign-in breaks.',
    text: 'Support contracts for our extensions and for applications built on the SAML toolkits.',
    items: [
      'Support by email and video call',
      'Upgrades to new versions of Magento, Matomo, LimeSurvey and OsTicket',
      'Priority security fixes and advance notice of advisories',
      'Review of your php-saml, python3-saml or ruby-saml integration',
    ],
  },
];

export const process = [
  ['Assess', 'We look at your applications, your identity provider and the requirements you must meet.'],
  ['Design', 'You get a short written plan: what to configure, what to build, what it costs.'],
  ['Implement', 'We install or build it, with tests against your identity provider.'],
  ['Support', 'We stay available for upgrades, incidents and new requirements.'],
];

/* ---------- Founder ---------- */

export const founder = {
  name: 'Sixto Martín García',
  fullName: 'Sixto Pablo Martín García',
  role: 'Founder and principal engineer',
  short:
    'Sixto has worked on identity federation since 2007. He wrote the SAML toolkits used across the PHP, Python and Ruby ecosystems, and he still maintains them.',
  bio: [
    'Sixto Martín is a software engineer from Seville who has spent his career on one subject: how people sign in, and how applications trust each other about it.',
    'He started at Yaco Sistemas, building identity federations for universities, and contributed to SimpleSAMLphp. In 2013 he joined OneLogin, where he wrote and led the open source SAML toolkits for PHP, Python, Ruby and Java. Along the way he implemented SAML plugins for WordPress, Moodle, Joomla, Drupal, LimeSurvey, Matomo, OsTicket, Tiki Wiki and other applications.',
    'In 2021 he founded IAM Digital Services. After OneLogin became part of One Identity, the toolkits were transferred to him, and they now live in the SAML-Toolkits organization on GitHub.',
    'Alongside the company, Sixto has worked at Workato since 2022, first as a Senior Software Engineer and, since July 2024, as a Technical Program Manager.',
  ],
  timeline: [
    { when: '2021 – today', role: 'Founder', org: 'IAM Digital Services SL', text: 'Consultancy for identity and access management. Commercial extensions for Magento, Matomo, LimeSurvey and OsTicket. Maintainer of the SAML toolkits.' },
    { when: '2024 – today', role: 'Technical Program Manager', org: 'Workato', text: 'Incident management and technology change management.' },
    { when: '2022 – 2024', role: 'Senior Software Engineer, Customer Centric Engineering', org: 'Workato', text: 'Resolved critical customer escalations for Product Engineering: root cause analysis, fixes and test cases, diagnostic tools and mentoring of the support team.' },
    { when: '2013 – 2020', role: 'Lead toolkit developer, SAML engineer', org: 'OneLogin', text: 'Author and lead developer of the SAML toolkits. Consultant for SAML and OpenID Connect integrations.' },
    { when: '2007 – 2013', role: 'Software engineer', org: 'Yaco Sistemas', text: 'Identity federation and systems integration: CONFIA, the federation of the Andalusian universities, and the OpenMOOC platform.' },
    { when: '2000 – 2007', role: 'Computer Science and Software Engineering', org: 'University of Seville', text: '' },
  ],
  security: [
    'Maintainer who receives and fixes the vulnerability reports for php-saml, python3-saml and ruby-saml.',
    'Released ruby-saml 1.18.0 with the fixes for CVE-2025-25291, CVE-2025-25292 and CVE-2025-25293.',
    'Coordinates disclosure with reporters through GitHub Security Advisories.',
  ],
  links: [
    ['LinkedIn', 'https://es.linkedin.com/in/sixtomartin'],
    ['saml.info', 'https://saml.info'],
    ['GitHub: pitbulk', 'https://github.com/pitbulk'],
    ['GitHub: SAML-Toolkits', 'https://github.com/SAML-Toolkits'],
  ],
};
