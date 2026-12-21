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
 * GTM (GTM-TZLXF39X) is the single layer responsible for firing the 4 Google Ads
 * conversion tags (AW-16934662625) from these dataLayer events:
 *  - phone_click
 *  - whatsapp_click
 *  - quick_callback_submit
 *  - appointment_booking_submit
 *
 * These helpers only push clean, non-PII events to window.dataLayer so conversions
 * are never double-counted.
 */
export const pushDataLayerEvent = (
  eventName: string,
  params?: Record<string, unknown>
) => {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });
};

export const reportCallbackConversion = () => false;
export const reportBookingConversion = () => false;
export const reportPhoneConversion = () => false;
export const reportWhatsAppConversion = () => false;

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

