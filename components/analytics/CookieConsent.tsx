"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const STORAGE_KEY = "nexaflow-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "granted");
    } catch {
      /* ignore private mode */
    }
    setVisible(false);
    window.dispatchEvent(new CustomEvent("nexaflow-cookie-consent"));
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[100] border-t border-border bg-card/95 p-4 shadow-2xl backdrop-blur supports-[backdrop-filter]:bg-card/80 md:p-6"
      role="dialog"
      aria-labelledby="cookie-consent-title"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p id="cookie-consent-title" className="text-sm font-medium text-foreground">
            Cookies & mesure d&apos;audience
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Nous utilisons des cookies strictement nécessaires au fonctionnement du site et, avec votre accord,
            des outils de mesure d&apos;audience. Consultez notre{" "}
            <a href="/legal/cookies" className="text-primary underline underline-offset-2">
              politique cookies
            </a>{" "}
            et notre{" "}
            <a href="/legal/confidentialite" className="text-primary underline underline-offset-2">
              politique de confidentialité
            </a>
            .
          </p>
        </div>
        <button
          type="button"
          onClick={accept}
          className="shrink-0 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Accepter et continuer
        </button>
      </div>
    </div>
  );
}

export function AnalyticsScripts() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const sync = () => {
      try {
        if (localStorage.getItem(STORAGE_KEY) === "granted") setEnabled(true);
      } catch {
        /* ignore */
      }
    };
    sync();
    window.addEventListener("nexaflow-cookie-consent", sync);
    return () => window.removeEventListener("nexaflow-cookie-consent", sync);
  }, []);

  if (!enabled || !gaId) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga4-nexaflow" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
