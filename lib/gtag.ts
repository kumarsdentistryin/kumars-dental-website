// Google Analytics 4 & Google Ads gtag configuration
const rawGaId =
  process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_GA4_ID || '';

/** Empty when unset or a known placeholder — never emit fake measurement IDs */
export const GA_MEASUREMENT_ID =
  rawGaId && rawGaId !== 'G-XXXXXXXXXX' ? rawGaId : '';

export const GOOGLE_ADS_ID =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || 'AW-16934662625';

// Google Ads Conversion Labels (AW-16934662625)
export const GOOGLE_ADS_CONVERSIONS = {
  CALLBACK: 'AW-16934662625/8-IACOnTjrAdEOHjiYs_',
  BOOKING: 'AW-16934662625/FxddCODT7KcdEOHjiYs_',
  PHONE_CALL: 'AW-16934662625/4IZFCK_d76cdEOHjiYs_',
  WHATSAPP: 'AW-16934662625/dX4FCKzd76cdEOHjiYs_',
};

/**
 * Shared Google Ads conversion helper.
 * Fires gtag('event', 'conversion', { send_to, transport_type: 'beacon' })
 * with an optional 300ms fallback callback before navigating on tel:/wa.me links.
 */
export const reportAdsConversion = (
  sendTo: string,
  url?: string,
  eventName?: string,
  extraParams?: Record<string, unknown>
) => {
  if (typeof window === 'undefined') return false;

  let navigated = false;
  const navigate = () => {
    if (navigated || !url) return;
    navigated = true;
    window.location.href = url;
  };

  window.dataLayer = window.dataLayer || [];
  if (eventName) {
    window.dataLayer.push({
      event: eventName,
      ...extraParams,
    });
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', {
      send_to: sendTo,
      transport_type: 'beacon',
      ...(url ? { event_callback: navigate } : {}),
    });
  } else {
    window.dataLayer.push({
      event: 'conversion',
      send_to: sendTo,
      transport_type: 'beacon',
    });
  }

  if (url) {
    window.setTimeout(navigate, 300);
  }

  return false;
};

/** Quick Callback form submit conversion */
export const reportCallbackConversion = (url?: string) =>
  reportAdsConversion(GOOGLE_ADS_CONVERSIONS.CALLBACK, url);

/** Appointment Booking CTA click / booking submit conversion */
export const reportBookingConversion = (url?: string) =>
  reportAdsConversion(GOOGLE_ADS_CONVERSIONS.BOOKING, url);

/** tel:+918197280019 click conversion */
export const reportPhoneConversion = (url?: string) =>
  reportAdsConversion(GOOGLE_ADS_CONVERSIONS.PHONE_CALL, url);

/** wa.me/918197280019 click conversion */
export const reportWhatsAppConversion = (url?: string) =>
  reportAdsConversion(GOOGLE_ADS_CONVERSIONS.WHATSAPP, url);

export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: url,
    });
  }
};

type GTagEvent = {
  action: string;
  category: string;
  label?: string;
  value?: number;
};

export const event = ({ action, category, label, value }: GTagEvent) => {
  if (typeof window !== 'undefined') {
    // 1. Send via gtag if available
    if (window.gtag && GA_MEASUREMENT_ID) {
      window.gtag('event', action, {
        event_category: category,
        event_label: label,
        value: value,
      });
    }
    // 2. Also push standard GTM custom event to window.dataLayer
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: action,
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

export const trackAppointmentClick = () => {
  event({
    action: 'appointment_click',
    category: 'appointment',
    label: 'Book Appointment Button',
  });
};

export const trackPhoneClick = () => {
  event({
    action: 'phone_call_click',
    category: 'contact',
    label: 'Phone Number Click',
  });
};

export const trackWhatsAppClick = () => {
  event({
    action: 'whatsapp_chat_click',
    category: 'contact',
    label: 'WhatsApp Click',
  });
};

export const trackBlogView = (title: string) => {
  event({
    action: 'blog_view',
    category: 'blog',
    label: title,
  });
};

export const trackFormSubmission = (formName: string) => {
  event({
    action: 'form_submission',
    category: 'form',
    label: formName,
  });
  if (typeof window !== 'undefined') {
    if (window.gtag && GA_MEASUREMENT_ID) {
      window.gtag('event', 'generate_lead', {
        event_category: 'form',
        event_label: formName,
      });
    }
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'generate_lead',
      form_name: formName,
    });
  }
};

