"use client";

import { useEffect } from "react";
import Script from "next/script";
import {
  GA_MEASUREMENT_ID,
  GOOGLE_ADS_ID,
  GOOGLE_ADS_CONVERSIONS,
  reportAdsConversion,
} from "@/lib/gtag";

const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || "";

/**
 * Initializes Google tag (AW-16934662625 + GA4) cleanly on every page alongside
 * GTM-TZLXF39X (loaded once in app/layout.tsx), plus optional Clarity.
 * Adds a single sitewide delegated click listener for all 4 Google Ads conversions
 * with transport_type: 'beacon' and 300ms navigation fallback on tel:/wa.me links.
 */
export default function Analytics() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href") || "";

      if (href.startsWith("tel:")) {
        e.preventDefault();
        reportAdsConversion(GOOGLE_ADS_CONVERSIONS.PHONE_CALL, href, "phone_click", {
          link_url: href,
          link_id: target.id || undefined,
        });
      } else if (
        href.includes("wa.me") ||
        href.includes("whatsapp.com") ||
        href.includes("api.whatsapp.com")
      ) {
        const isNewTab = target.getAttribute("target") === "_blank";
        if (!isNewTab) e.preventDefault();
        reportAdsConversion(
          GOOGLE_ADS_CONVERSIONS.WHATSAPP,
          isNewTab ? undefined : href,
          "whatsapp_click",
          {
            link_url: href,
            link_id: target.id || undefined,
          }
        );
      } else if (
        href === "/appointments" ||
        href === "/appointments/" ||
        href.startsWith("/appointments?") ||
        href.includes("kumarsdentistry.in/appointments")
      ) {
        // Non-conversion navigation event ONLY — Google Ads Booking conversion
        // fires strictly after a successful /appointments form submission.
        const w = window as typeof window & { dataLayer?: Record<string, unknown>[] };
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({
          event: "booking_link_click",
          link_url: href,
          link_id: target.id || undefined,
        });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const primaryGtagId = GA_MEASUREMENT_ID || GOOGLE_ADS_ID;

  return (
    <>
      <Script
        id="ga4-gtag-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${primaryGtagId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
          gtag('js', new Date());
          ${GA_MEASUREMENT_ID ? `gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: true });` : ""}
          gtag('config', '${GOOGLE_ADS_ID}');

          window.gtag_report_callback_conversion = function(url) {
            var done = false;
            var callback = function () {
              if (!done && typeof(url) !== 'undefined' && url) { done = true; window.location = url; }
            };
            gtag('event', 'conversion', {
              'send_to': '${GOOGLE_ADS_CONVERSIONS.CALLBACK}',
              'transport_type': 'beacon',
              'event_callback': callback
            });
            if (url) setTimeout(callback, 300);
            return false;
          };

          window.gtag_report_booking_conversion = function(url) {
            var done = false;
            var callback = function () {
              if (!done && typeof(url) !== 'undefined' && url) { done = true; window.location = url; }
            };
            gtag('event', 'conversion', {
              'send_to': '${GOOGLE_ADS_CONVERSIONS.BOOKING}',
              'transport_type': 'beacon',
              'event_callback': callback
            });
            if (url) setTimeout(callback, 300);
            return false;
          };
        `}
      </Script>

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
