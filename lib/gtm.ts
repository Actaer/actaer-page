// Google Tag Manager container. Override per environment with NEXT_PUBLIC_GTM_ID.
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-KW6NT6XG";

// Consent Mode v2 defaults. Everything except security storage starts denied
// until the visitor responds to the cookie banner, so GTM loads without
// setting non-essential cookies. Google recommends this order: defaults in
// <head> before the container script, then a "consent" update on choice.
export const GTM_CONSENT_DEFAULT = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
  functionality_storage: "denied",
  personalization_storage: "denied",
  security_storage: "granted",
  wait_for_update: 500,
} as const;

// Runs inline in <head> before the GTM container loads.
export const GTM_INIT_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', ${JSON.stringify(GTM_CONSENT_DEFAULT)});
gtag('js', new Date());
`;
