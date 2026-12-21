'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SITE, whatsappBookingUrl } from '@/lib/site';
import { reportBookingConversion } from '@/lib/gtag';

export default function AppointmentsPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    service: '',
    company: '', // honeypot
  });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [spamBlocked, setSpamBlocked] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (formData.company.trim() !== '') {
      setSpamBlocked(true);
      return;
    }

    const trimmedName = formData.name.trim();
    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(true);
    const currentUrl = typeof window !== 'undefined' ? window.location.href : '/appointments';

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'appointment_booking',
          name: trimmedName,
          phone: cleanPhone,
          treatment: formData.service || 'General Consultation',
          preferredDate: formData.date,
          preferredTime: formData.time,
          pageUrl: currentUrl,
          company: formData.company,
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

      // Real lead saved/emailed successfully -> fire booking conversion ONCE (zero PII)
      reportBookingConversion();
      if (typeof window !== 'undefined') {
        const win = window as typeof window & { dataLayer?: Record<string, unknown>[] };
        win.dataLayer = win.dataLayer || [];
        win.dataLayer.push({
          event: 'appointment_booking_submit',
          page_path: '/appointments',
          form_location: 'appointments_page',
          treatment_interest: formData.service || 'unspecified',
        });
      }

      setLoading(false);
      setSubmitted(true);
    } catch {
      setErrorMsg('Network error. Please call us directly on +91 81972 80019.');
      setLoading(false);
    }
  };

  const prefilledBookingWa = whatsappBookingUrl(
    `Hi Kumar's Microscopic Dental Care, my name is ${formData.name.trim() || 'Patient'}. I requested an appointment for ${formData.service || 'General Consultation'}${formData.date ? ` on ${formData.date}` : ''}${formData.time ? ` at ${formData.time}` : ''}.`
  );

  return (
    <div className="min-h-screen bg-[#FAF9F5]">
      <Header />
      <main id="main-content" className="flex items-center justify-center p-4 py-12">
        <div className="max-w-5xl w-full">
          <div className="text-center mb-6">
            <Link href="/" className="inline-block text-sm text-gray-600 hover:text-red-600 mb-3">
              ← Back to Home
            </Link>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Book Your Appointment</h1>
            <p className="text-sm text-gray-600">
              Quick booking — we confirm via WhatsApp during clinic hours
            </p>
          </div>

          {spamBlocked ? (
            <p className="text-center text-gray-600" role="status">
              Request received.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {submitted ? (
                <div className="bg-white p-8 rounded-xl shadow-lg border border-emerald-100 flex flex-col justify-center text-center">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">
                    Thanks! We&apos;ll call you within 10 minutes.
                  </h2>
                  <p className="text-base text-gray-700 mb-6 leading-relaxed">
                    Your appointment request has been sent to our clinic team. Need us right away? Call{" "}
                    <a
                      href="tel:+918197280019"
                      className="font-bold text-[#184E42] hover:underline"
                    >
                      +91 81972 80019
                    </a>
                    .
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href="tel:+918197280019"
                      className="bg-[#184E42] hover:bg-[#123C33] text-white font-bold py-3 px-6 rounded-lg text-sm transition"
                    >
                      Call +91 81972 80019
                    </a>
                    <a
                      href={prefilledBookingWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-semibold py-3 px-6 rounded-lg text-sm transition"
                    >
                      Optional: Send on WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg relative">
                  {/* Honeypot — hidden from users */}
                  <div className="absolute -left-[9999px] opacity-0 h-0 overflow-hidden" aria-hidden="true">
                    <label htmlFor="company">Company</label>
                    <input
                      id="company"
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                    <div>
                      <label htmlFor="name" className="block text-xs font-bold text-gray-700 mb-1">
                        Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 text-sm border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none text-gray-900 bg-white"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-bold text-gray-700 mb-1">
                        Phone *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        pattern="[0-9]{10}"
                        className="w-full px-3 py-2 text-sm border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none text-gray-900 bg-white"
                        placeholder="9876543210"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                    <div>
                      <label htmlFor="date" className="block text-xs font-bold text-gray-700 mb-1">
                        Date (optional)
                      </label>
                      <input
                        id="date"
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-3 py-2 text-sm border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none text-gray-900 bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="time" className="block text-xs font-bold text-gray-700 mb-1">
                        Time (optional)
                      </label>
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-sm border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none text-gray-900 bg-white"
                      >
                        <option value="">Select time</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="11:00 AM">11:00 AM</option>
                        <option value="12:00 PM">12:00 PM</option>
                        <option value="03:00 PM">3:00 PM</option>
                        <option value="04:00 PM">4:00 PM</option>
                        <option value="05:00 PM">5:00 PM</option>
                        <option value="06:00 PM">6:00 PM</option>
                        <option value="07:00 PM">7:00 PM</option>
                        <option value="08:00 PM">8:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="service" className="block text-xs font-bold text-gray-700 mb-1">
                      Service *
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 text-sm border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none text-gray-900 bg-white"
                    >
                      <option value="">Select service</option>
                      <option value="Pediatric Dentistry">Pediatric Dentistry (Dr. Prem)</option>
                      <option value="Root Canal (RCT)">Microscopic RCT (Dr. Prem)</option>
                      <option value="Dental Crowns">Crowns (Dr. Roshini)</option>
                      <option value="Dental Implants">Dental Implants (Dr. Roshini)</option>
                      <option value="Smile Design">Smile Design</option>
                      <option value="Teeth Cleaning">Teeth Cleaning</option>
                      <option value="Braces">Braces/Aligners</option>
                      <option value="Emergency">Emergency / Pain</option>
                      <option value="Consultation">General Consultation</option>
                    </select>
                  </div>

                  {errorMsg && (
                    <div role="alert" className="mb-3 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    id="appointment-booking-submit"
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#184E42] hover:bg-[#123C33] text-white font-bold py-3 rounded-lg transition text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#184E42] cursor-pointer"
                  >
                    {loading ? 'Submitting Request…' : 'Request Appointment'}
                  </button>
                </form>
              )}

              <div className="space-y-4">
                <div className="bg-[#184E42] text-white p-6 rounded-2xl shadow-sm border border-[#123C33]">
                  <h2 className="font-bold mb-3 text-lg">Visit Us</h2>
                  <p className="text-sm mb-1">{SITE.address.street}</p>
                  <p className="text-sm mb-1">
                    {SITE.address.locality}, {SITE.address.city} - {SITE.address.postalCode}
                  </p>
                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 bg-white text-red-600 px-4 py-2 rounded-lg text-xs font-bold"
                  >
                    Get Directions
                  </a>
                </div>
                <div className="bg-white p-5 rounded-xl shadow-lg border-2 border-red-100">
                  <h2 className="font-bold text-gray-900 mb-3">Clinic Hours</h2>
                  <p className="text-sm text-gray-700 mb-1">
                    <strong>Mon–Sat:</strong> 10:00 AM – 9:00 PM
                  </p>
                  <p className="text-sm text-gray-700 mb-3">
                    <strong>Sunday:</strong> 10:00 AM – 9:00 PM
                  </p>
                  <a
                    href={`tel:${SITE.phones.primaryTel}`}
                    className="inline-block bg-[#184E42] hover:bg-[#123C33] text-white font-bold px-4 py-2 rounded-lg text-sm"
                  >
                    Call {SITE.phones.primary}
                  </a>
                  <a
                    href={whatsappBookingUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block ml-2 border border-green-600 text-green-700 font-bold px-4 py-2 rounded-lg text-sm"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
