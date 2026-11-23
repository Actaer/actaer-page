"use client";

import Script from "next/script";
import { useEffect } from "react";
import { useCookieConsentSafe } from "@/lib/cookie-consent";
import { GTM_ID } from "@/lib/gtm";

type GtagWindow = Window & {
  gtag?: (...args: unknown[]) => void;
};

/**
 * Loads the GTM container at the consented defaults set in <head> and pushes a
 * Consent Mode update whenever the visitor changes their cookie preferences.
 * Keep this rendered inside CookieConsentProvider.
 */
export function GoogleTagManager() {
  const context = useCookieConsentSafe();
  const getConsentMode = context?.getConsentMode;
  const hasConsented = context?.consent.hasConsented ?? false;

  useEffect(() => {
    if (typeof window === "undefined" || !hasConsented || !getConsentMode) {
      return;
    }

    const w = window as GtagWindow;
    if (typeof w.gtag !== "function") return;

    // getConsentMode changes identity whenever the consent flags change, so
    // this effect re-sends the update after every banner choice.
    w.gtag("consent", "update", getConsentMode());
  }, [hasConsented, getConsentMode]);

  return (
    <>
      <Script
        id="gtm-script"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
      />
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
    </>
  );
}
