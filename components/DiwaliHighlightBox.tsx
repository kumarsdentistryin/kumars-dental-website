"use client";

import { useState, useEffect } from "react";

interface DiwaliHighlightBoxProps {
  className?: string;
  expiryIso?: string;
}

export default function DiwaliHighlightBox({
  className = "",
  expiryIso = "2027-01-15T23:59:59+05:30",
}: DiwaliHighlightBoxProps) {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    try {
      const now = new Date();
      const expiry = new Date(expiryIso);
      if (now <= expiry) {
        setIsActive(true);
      }
    } catch {
      setIsActive(true);
    }
  }, [expiryIso]);

  if (!isActive) return null;

  const waUrl =
    "https://wa.me/918197280019?text=" +
    encodeURIComponent("Hi, I'd like to book a Year-End dental consultation");

  return (
    <div
      className={`rounded-2xl bg-[#F3EFE6] border border-[#E5DFC9] p-4 sm:p-5 shadow-xs ${className}`}
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-start gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EAE5D8] border border-[#D9CEB4] text-[#184E42] text-[11px] font-bold uppercase tracking-wider mb-1">
              Year-End Care
            </div>
            <p className="text-sm sm:text-base font-semibold text-[#184E42] leading-snug">
              Consultation fee adjusted toward treatment when you begin care.
            </p>
            <p className="text-xs sm:text-sm text-[#4E6258] mt-0.5">
              Open 10 AM–9 PM, all 7 days on Attur Main Road, Yelahanka New Town.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 w-full sm:w-auto pt-1 sm:pt-0">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-initial text-center px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm transition shadow-xs"
          >
            Book on WhatsApp →
          </a>
          <a
            href="tel:+918197280019"
            className="flex-1 sm:flex-initial text-center px-4 py-2 rounded-xl bg-[#FAF9F5] hover:bg-[#F0EDE3] text-[#184E42] border border-[#184E42]/30 font-semibold text-xs sm:text-sm transition"
          >
            Call Now
          </a>
        </div>
      </div>
    </div>
  );
}

