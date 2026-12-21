'use client';

import { useState } from 'react';
import { reportCallbackConversion } from '@/lib/gtag';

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
  const [errorMsg, setErrorMsg] = useState('');
  const [spamBlocked, setSpamBlocked] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (company.trim() !== '') {
      setSpamBlocked(true);
      return;
    }

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }

    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(true);
    const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
    const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'quick_callback',
          name: trimmedName,
          phone: cleanPhone,
          treatment: choice,
          choice,
          pageUrl: currentUrl || currentPath,
          company,
        }),
      });

      const data = await res.json().catch(() => ({ ok: false }));
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error || 'Could not send your request right now. Please call +91 81972 80019.'
        );
        setLoading(false);
        return;
      }

      // Real lead saved/emailed successfully -> fire conversion + matching GTM dataLayer event ONCE (zero PII)
      reportCallbackConversion();
      if (typeof window !== 'undefined') {
        const win = window as typeof window & { dataLayer?: Record<string, unknown>[] };
        win.dataLayer = win.dataLayer || [];
        win.dataLayer.push({
          event: 'quick_callback_submit',
          page_path: currentPath,
          form_location: 'quick_callback_form',
          treatment_interest: choice,
        });
      }

      setLoading(false);
      setSubmitted(true);
    } catch {
      setErrorMsg('Network error. Please call us directly on +91 81972 80019.');
      setLoading(false);
    }
  };

  const prefilledWaUrl =
    'https://wa.me/918197280019?text=' +
    encodeURIComponent(
      `Hi Kumar's Microscopic Dental Care, my name is ${name.trim() || 'Patient'}. I requested a callback (${choice}).`
    );

  if (spamBlocked) {
    return (
      <div className={`bg-white rounded-2xl p-6 shadow-md border border-gray-100 text-center ${className}`}>
        <p className="text-gray-600">Request received. Thank you.</p>
      </div>
    );
  }

  return (
    <div
      id="quick-callback"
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
            Thanks! We&apos;ll call you within 10 minutes.
          </h3>
          <p className="text-sm text-gray-600 mb-5">
            Need us immediately? Call our doctor directly or optionally message us on WhatsApp:
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:+918197280019"
              className="inline-flex items-center justify-center gap-2 bg-[#184E42] hover:bg-[#123C33] text-white font-semibold py-2.5 px-5 rounded-lg text-sm transition shadow-sm"
            >
              <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              <span>Call +91 81972 80019</span>
            </a>
            <a
              href={prefilledWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-medium py-2.5 px-5 rounded-lg text-sm transition"
            >
              <span>Optional: WhatsApp Us</span>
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

          {errorMsg && (
            <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800">
              {errorMsg}
            </div>
          )}

          {/* Big button */}
          <div>
            <button
              id="quick-callback-submit"
              type="submit"
              disabled={loading}
              className="w-full bg-[#184E42] hover:bg-[#123C33] disabled:opacity-60 text-white font-bold py-3.5 px-6 rounded-xl transition text-base shadow-md cursor-pointer flex items-center justify-center gap-2"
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
