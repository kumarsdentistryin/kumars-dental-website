"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GA_MEASUREMENT_ID } from "@/lib/gtag";

const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || "";

/**
 * Loads GA4 (gtag) + Google Ads config and optional Clarity.
 * GTM (GTM-TZLXF39X) is loaded once in app/layout.tsx (<head> + <noscript>).
 * Adds sitewide delegated listeners for tel: (phone_click), WhatsApp (whatsapp_click),
 * and /appointments links (booking_click).
 */
export default function Analytics() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href") || "";
      const w = window as typeof window & { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];

      if (href.startsWith("tel:")) {
        w.dataLayer.push({
          event: "phone_click",
          link_url: href,
          link_id: target.id || undefined,
        });
      } else if (
        href.includes("wa.me") ||
        href.includes("whatsapp.com") ||
        href.includes("api.whatsapp.com")
      ) {
        w.dataLayer.push({
          event: "whatsapp_click",
          link_url: href,
          link_id: target.id || undefined,
        });
      } else if (
        href === "/appointments" ||
        href === "/appointments/" ||
        href.startsWith("/appointments?") ||
        href.includes("kumarsdentistry.in/appointments")
      ) {
        w.dataLayer.push({
          event: "booking_click",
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
              function gtag(){window.dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: true });
              gtag('config', 'AW-16934662625');

              // Expose Google Ads conversion functions globally
              window.gtag_report_callback_conversion = function(url) {
                var callback = function () {
                  if (typeof(url) != 'undefined' && url) { window.location = url; }
                };
                gtag('event', 'conversion', {
                  'send_to': 'AW-16934662625/8-IACOnTjrAdEOHjiYs_',
                  'event_callback': callback
                });
                return false;
              };

              window.gtag_report_booking_conversion = function(url) {
                var callback = function () {
                  if (typeof(url) != 'undefined' && url) { window.location = url; }
                };
                gtag('event', 'conversion', {
                  'send_to': 'AW-16934662625/FxddCODT7KcdEOHjiYs_',
                  'event_callback': callback
                });
                return false;
              };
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
