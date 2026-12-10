"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface DiwaliBannerProps {
  /** Optional override for expiry (defaults to end of Nov 30, 2026 IST) */
  expiryIso?: string;
}

export default function DiwaliBanner({ expiryIso = "2027-01-15T23:59:59+05:30" }: DiwaliBannerProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const now = new Date();
      const expiry = new Date(expiryIso);
      if (now > expiry) {
        return; // Auto-hide after Nov 30, 2026
      }
      const dismissed = localStorage.getItem("kd_holiday_banner_dismissed_2026");
      if (!dismissed) {
        setIsVisible(true);
      }
    } catch {
      setIsVisible(true);
    }
  }, [expiryIso]);

  const handleDismiss = () => {
    setIsVisible(false);
    try {
      localStorage.setItem("kd_holiday_banner_dismissed_2026", "true");
    } catch {
      // storage unavailable
    }
  };

  if (!isVisible) return null;

  const waUrl =
    "https://wa.me/918197280019?text=" +
    encodeURIComponent("Hi, I'd like to book a Christmas & New Year family dental check-up");

  return (
    <div
      role="region"
      aria-label="Christmas and New Year Announcement"
      className="relative bg-gradient-to-r from-[#184E42] via-[#1F5F51] to-[#184E42] text-white py-2.5 px-4 sm:px-6 border-b border-[#2A6F60] shadow-xs text-xs sm:text-sm z-50"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5 pr-8 sm:pr-10">
        <div className="flex items-center gap-2 text-center md:text-left">
          <span className="text-amber-300 text-base shrink-0" aria-hidden="true">
            🎄
          </span>
          <p className="font-medium text-[#FAF9F5] leading-snug">
            <span className="font-semibold text-amber-200">Christmas &amp; New Year Dental Care</span>
            {" – "}
            Holiday &amp; school-break family check-ups till Jan 15. Open 10 AM–9 PM, all 7 days.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition shadow-xs"
          >
            <span>Book on WhatsApp</span>
            <span aria-hidden="true">↗</span>
          </a>
          <a
            href="tel:+918197280019"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FAF9F5] border border-white/20 font-semibold text-xs transition"
          >
            <span>Call Now</span>
          </a>
        </div>
      </div>

      {/* Dismiss button */}
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss Diwali announcement"
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-1.5 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

