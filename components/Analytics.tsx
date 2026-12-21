"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GA_MEASUREMENT_ID, pushDataLayerEvent } from "@/lib/gtag";

const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || "";

/**
 * Loads GA4 (gtag) and optional Clarity.
 * GTM-TZLXF39X (loaded once in app/layout.tsx) is the single layer that fires all
 * 4 Google Ads conversions (AW-16934662625) from these clean dataLayer events:
 *  - phone_click
 *  - whatsapp_click
 *  - quick_callback_submit
 *  - appointment_booking_submit
 */
export default function Analytics() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href") || "";

      if (href.startsWith("tel:")) {
        pushDataLayerEvent("phone_click", {
          link_url: href,
          link_id: target.id || undefined,
        });
      } else if (
        href.includes("wa.me") ||
        href.includes("whatsapp.com") ||
        href.includes("api.whatsapp.com")
      ) {
        pushDataLayerEvent("whatsapp_click", {
          link_url: href,
          link_id: target.id || undefined,
        });
      } else if (
        href === "/appointments" ||
        href === "/appointments/" ||
        href.startsWith("/appointments?") ||
        href.includes("kumarsdentistry.in/appointments")
      ) {
        pushDataLayerEvent("booking_link_click", {
          link_url: href,
          link_id: target.id || undefined,
        });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      {GA_MEASUREMENT_ID ? (
        <>
          <Script
            id="ga4-gtag-src"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-gtag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: true });
            `}
          </Script>
        </>
      ) : null}

      {CLARITY_ID ? (
        <Script id="clarity-init" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_ID}");
          `}
        </Script>
      ) : null}
    </>
  );
}
