'use client';

import { useState } from 'react';
import { trackFormSubmission, trackPhoneClick, trackWhatsAppClick, reportCallbackConversion } from '@/lib/gtag';

interface QuickCallbackFormProps {
  defaultChoice?: 'For my child' | 'For me';
  className?: string;
}

export default function QuickCallbackForm({
  defaultChoice = 'For me',
  className = '',
}: QuickCallbackFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [choice, setChoice] = useState<'For my child' | 'For me'>(defaultChoice);
  const [company, setCompany] = useState(''); // honeypot
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [spamBlocked, setSpamBlocked] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (company.trim() !== '') {
      setSpamBlocked(true);
      return;
    }

    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }

    setLoading(true);
    const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
    const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

    // Fire conversion + clean non-PII event BEFORE WhatsApp redirect so it cannot be lost
    trackFormSubmission('quick_callback');
    reportCallbackConversion();

    if (typeof window !== 'undefined') {
      const win = window as typeof window & { dataLayer?: Record<string, unknown>[] };
      win.dataLayer = win.dataLayer || [];
      win.dataLayer.push({
        event: 'quick_callback_request',
        page_path: currentPath,
        form_location: 'quick_callback_form',
        treatment_interest: choice,
      });
    }

    const message =
      `*Quick Call-Back Request (10-min)*%0A%0A` +
      `*Name:* ${encodeURIComponent(name)}%0A` +
      `*Phone:* ${encodeURIComponent(phone)}%0A` +
      `*Patient:* ${encodeURIComponent(choice)}%0A` +
      `*Page:* ${encodeURIComponent(currentUrl || currentPath)}`;

    window.open(`https://wa.me/918197280019?text=${message}`, '_blank');
    setLoading(false);
    setSubmitted(true);
  };

  if (spamBlocked) {
    return (
      <div className={`bg-white rounded-2xl p-6 shadow-md border border-gray-100 text-center ${className}`}>
        <p className="text-gray-600">Request received. Thank you.</p>
      </div>
    );
  }

  return (
    <div
      className={`bg-white text-gray-900 rounded-2xl p-5 sm:p-6 shadow-xl border border-blue-100/80 max-w-xl mx-auto ${className}`}
    >
      {submitted ? (
        <div className="text-center py-3 animate-fadeIn">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Thanks! We&apos;ll call you shortly.
          </h3>
          <p className="text-sm text-gray-600 mb-5">
            Need us now? Call or reach our doctors directly on WhatsApp:
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:+918197280019"
              onClick={() => trackPhoneClick()}
              className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-semibold py-2.5 px-5 rounded-lg text-sm transition shadow-sm"
            >
              <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              <span>Call 81972 80019</span>
            </a>
            <a
              href="https://wa.me/918197280019"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick()}
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold py-2.5 px-5 rounded-lg text-sm transition shadow-sm"
            >
              <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-lg sm:text-xl font-bold text-gray-900">
              Get a call back in 10 minutes
            </h3>
          </div>

          {/* Honeypot field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="qb_company">Company</label>
            <input
              type="text"
              id="qb_company"
              name="company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {/* Single-tap chip choice */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
              Who is this consultation for?
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setChoice('For my child')}
                className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg border transition-all text-center ${
                  choice === 'For my child'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                👶 For my child
              </button>
              <button
                type="button"
                onClick={() => setChoice('For me')}
                className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg border transition-all text-center ${
                  choice === 'For me'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                👤 For me
              </button>
            </div>
          </div>

          {/* Input fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="qb_name" className="block text-xs font-medium text-gray-700 mb-1">
                Parent / Patient name
              </label>
              <input
                id="qb_name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 bg-white placeholder-gray-400"
              />
            </div>
            <div>
              <label htmlFor="qb_phone" className="block text-xs font-medium text-gray-700 mb-1">
                Mobile number (10 digits)
              </label>
              <input
                id="qb_phone"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                placeholder="9876543210"
                className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 bg-white placeholder-gray-400 tracking-wider font-mono"
              />
            </div>
          </div>

          {/* Big button */}
          <div>
            <button
              id="quick-callback-submit"
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 active:bg-red-800 disabled:opacity-60 text-white font-bold py-3.5 px-6 rounded-xl transition text-base shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              {loading ? (
                <span>Sending...</span>
              ) : (
                <>
                  <span>Call Me Back</span>
                  <span aria-hidden="true">→</span>
                </>
              )}
            </button>
            <p className="text-center text-xs text-gray-500 mt-2">
              Open 10 AM – 9 PM, all 7 days · Same-day slots
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
