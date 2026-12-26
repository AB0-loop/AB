"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

import { GA_ID, GTM_ID, CLARITY_ID } from "../lib/public-config";

/**
 * Analytics loaded with `afterInteractive` so nothing blocks first paint or
 * Largest Contentful Paint. IDs are public by nature — they are visible in the
 * page source of every site that uses them.
 */
export function Analytics() {
  const [consent, setConsent] = useState<"accepted" | "declined" | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem("aurum-analytics-consent");
    if (stored === "accepted" || stored === "declined") {
      // Reading browser storage is the effect's external synchronization.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setConsent(stored);
    }
  }, []);

  function choose(value: "accepted" | "declined") {
    window.localStorage.setItem("aurum-analytics-consent", value);
    setConsent(value);
  }

  return (
    <>
      {consent === "accepted" && GTM_ID && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}

      {consent === "accepted" && GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','${GA_ID}',{anonymize_ip:true,send_page_view:true});`}
          </Script>
        </>
      )}

      {consent === "accepted" && CLARITY_ID && (
        <Script id="clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
        </Script>
      )}

      {consent === null && (
        <div
          role="dialog"
          aria-label="Analytics consent"
          className="fixed bottom-0 left-0 right-0 z-[100] border-t border-line bg-ink-2 px-5 py-4 sm:px-8"
        >
          <div className="mx-auto flex max-w-[1240px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[13px] leading-relaxed text-mute">
              We use optional analytics to understand website use. Choose whether to allow Google Analytics, Google Tag Manager and Microsoft Clarity.
            </p>
            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => choose("declined")}
                className="border border-line px-5 py-3 text-[12px] uppercase tracking-[0.14em] text-bone"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => choose("accepted")}
                className="bg-gold px-5 py-3 text-[12px] uppercase tracking-[0.14em] text-ink"
              >
                Allow
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/** GTM's no-JavaScript fallback — must be the first element inside <body>. */
export function GtmNoScript() {
  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}

type GtagWindow = Window & {
  dataLayer?: Record<string, unknown>[];
};

/** Fire a conversion / interaction event into GTM + GA4. */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as GtagWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}
