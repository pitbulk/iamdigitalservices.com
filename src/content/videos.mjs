// Videos of https://www.youtube.com/@IAMDigitalServicesSL (channel UCK_w-rlLZlW0Q_B7oSU8DBA).
// `id` is the YouTube video ID; `product` is the slug of the product it shows.

export const videos = [
  {
    id: 'moeMbRSRXGE',
    title: 'Magento: SAML SSO extension for customers and admins',
    date: '2026-12-05',
    product: 'magento-saml-sso-customers-admins',
    text: 'Customers sign in to the store, and staff sign in to the admin, with any SAML identity provider: Microsoft Entra ID, Okta, Google, Auth0, Keycloak and more.',
  },
  {
    id: 'E0qjHkZj36U',
    title: 'Magento: SAML SSO extension for customers',
    date: '2026-12-08',
    product: 'magento-saml-sso-customers',
    text: 'Customers sign in to the store with any identity provider that supports SAML.',
  },
  {
    id: 'GUvcBEyFsWo',
    title: 'Magento: OIDC / OAuth2 SSO extension for customers and admins',
    date: '2026-12-08',
    product: 'magento-oidc-sso',
    text: 'Customers and staff sign in with any OpenID Connect or OAuth2 identity provider: Microsoft Entra ID, Okta, Google, Sign in with Apple, Auth0, Keycloak, Amazon Cognito, GitHub, Facebook and more.',
  },
  {
    id: 'huignXf6eqM',
    title: 'Magento Passkey Sign-In (WebAuthn / FIDO2) for customers and administrators',
    date: '2026-12-08',
    product: 'magento-passkeys',
    text: 'Touch ID, Face ID, Windows Hello, a phone or a security key instead of a password. Sign-in page, checkout, admin, Hyvä and headless.',
  },
  {
    id: 'GBVloaXSilk',
    title: 'Magento: SCIM 2.0 Provisioning (administrators and customers) with Okta',
    date: '2026-12-09',
    product: 'magento-scim-provisioning',
    text: 'Okta creates, updates and deactivates the admin users and customers of the store, and its groups choose their roles.',
  },
  {
    id: 'TZTYBdZwjMk',
    title: 'Magento: SCIM 2.0 Provisioning (administrators and customers) with Entra ID',
    date: '2026-12-09',
    product: 'magento-scim-provisioning',
    text: 'The same provisioning, driven by Microsoft Entra ID.',
  },
  {
    id: 'N_Jp670INk4',
    title: 'Magento: Passkey as a provider of Two-Factor Authentication',
    date: '2026-12-09',
    product: 'magento-passkey-2fa',
    text: 'Administrators confirm their password sign-in with one of their passkeys.',
  },
  {
    id: 'FoYpKzkxDGQ',
    title: 'OAuth2 and OpenID Connect sign-in for LimeSurvey: single sign-on in three minutes',
    date: '2026-12-29',
    product: 'limesurvey-oidc-sso',
    image: 'hq1',
    text: 'An administrator connects an identity provider, and people sign in to LimeSurvey with the account of their organization.',
  },
  {
    id: 'fIU9NQsvtak',
    title: 'AuthPasskey for LimeSurvey: log in with a passkey, second factor and recovery',
    date: '2026-12-29',
    product: 'limesurvey-passkeys',
    text: 'Log in to LimeSurvey with a fingerprint, ask for a passkey after the password, and recover the access when a device is lost.',
  },
  {
    id: 'A2vZeNTd7gI',
    title: 'LimeSurvey: SCIM 2.0 user provisioning (ProvisionSCIM plugin)',
    date: '2026-12-29',
    product: 'limesurvey-scim-provisioning',
    image: 'hq1',
    text: 'New people get a LimeSurvey user with the role of their team, and those who leave are signed out and can no longer sign in. The administrator sees who has what, and why. From start to finish, with Keycloak.',
  },
];

export const videoById = Object.fromEntries(videos.map((v) => [v.id, v]));
