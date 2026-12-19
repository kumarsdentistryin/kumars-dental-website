'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { trackAppointmentClick } from '@/lib/gtag';
import DiwaliBanner from '@/components/DiwaliBanner';

const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/treatments/veneers', label: 'Veneers' },
  { href: '/treatments/invisalign-first', label: 'Kids Aligners' },
  { href: '/treatments/itero-3d-scanner', label: '3D Scanner' },
  { href: '/doctors/dr-prem-kumar', label: 'Dr. Prem (MDS)' },
  { href: '/doctors/dr-rv-roshini', label: 'Dr. Roshini (MDS)' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <DiwaliBanner />
      <header className="sticky top-0 z-50 bg-[#FAF9F5]/90 backdrop-blur-md border-b border-[#E5DFC9]/80 transition-all">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between" aria-label="Primary">
        <Link href="/" className="flex items-center gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#184E42] rounded-lg">
          <div className="relative h-11 w-11 rounded-xl overflow-hidden shadow-xs border border-[#E5DFC9] bg-white shrink-0">
            <Image
              src="/website-images/kd-logo.jpg"
              alt="Kumar's Microscopic Dental Care"
              fill
              className="object-cover"
            />
          </div>
          <div className="leading-tight">
            <p className="font-serif font-bold text-[#184E42] text-lg sm:text-xl tracking-tight">
              Kumar&apos;s Microscopic Dental Care
            </p>
            <p className="text-[11px] sm:text-xs text-[#5C6E66] font-medium tracking-wide flex items-center gap-1.5 mt-0.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
              <span>Open 7 Days · 10:00 AM – 9:00 PM</span>
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden xl:flex gap-4 2xl:gap-6 items-center font-medium text-[#384D44] text-xs 2xl:text-sm">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="hover:text-[#184E42] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#184E42] rounded px-1.5 py-1 whitespace-nowrap"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              id="header-book-visit-desktop"
              href="/appointments"
              onClick={() => trackAppointmentClick()}
              className="bg-[#184E42] hover:bg-[#123C33] text-[#F3EFE6] px-4 py-2 rounded-full font-semibold transition-all shadow-xs text-xs whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#184E42]"
            >
              Book Visit
            </Link>
          </li>
        </ul>

        {/* Mobile menu button */}
        <div className="xl:hidden flex items-center gap-2">
          <Link
            id="header-book-visit-mobile"
            href="/appointments"
            onClick={() => trackAppointmentClick()}
            className="bg-[#184E42] text-[#F3EFE6] px-3.5 py-1.5 rounded-full font-medium text-xs shadow-xs"
          >
            Book
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg text-[#184E42] hover:bg-[#EAE5D8]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#184E42]"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="xl:hidden bg-[#FAF9F5] border-t border-[#E5DFC9] px-4 py-4 space-y-2 shadow-lg animate-fadeIn">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-[#1E2923] hover:bg-[#EAE5D8]/50 transition"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2">
            <Link
              id="header-book-visit-drawer"
              href="/appointments"
              onClick={() => {
                setIsOpen(false);
                trackAppointmentClick();
              }}
              className="block w-full text-center bg-[#184E42] text-white py-2.5 rounded-xl font-semibold text-sm shadow-xs"
            >
              Book an Appointment
            </Link>
          </div>
        </div>
      )}
    </header>
    </>
  );
}
