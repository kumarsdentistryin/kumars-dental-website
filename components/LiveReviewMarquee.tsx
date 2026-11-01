'use client';

import { patientReviews } from '@/lib/reviews';

export default function LiveReviewMarquee() {
  const repeatedReviews = [...patientReviews, ...patientReviews];

  return (
    <section className="py-14 bg-slate-900 text-white overflow-hidden relative border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 mb-8 text-center">
        <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
          <span>💬 Verified Google Reviews</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          What Patients Say About Kumar&apos;s Microscopic Dental Care
        </h2>
        <p className="text-slate-400 text-sm mt-1 max-w-2xl mx-auto">
          Real feedback from patients in Yelahanka New Town and North Bengaluru, quoted with permission from our{" "}
          <a
            href="https://maps.app.goo.gl/UyHu7aUWt7zMUQHa8"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 underline hover:text-amber-300 font-medium"
          >
            Google Business Profile
          </a>
          .
        </p>
      </div>

      {/* Infinite scrolling marquee track */}
      <div className="relative w-full overflow-hidden">
        {/* Gradient edge masks */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-linear-to-r from-slate-900 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-linear-to-l from-slate-900 to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee gap-6 py-2">
          {repeatedReviews.map((rev, idx) => (
            <div
              key={`${rev.author}-${idx}`}
              className="w-80 sm:w-96 bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-xl shrink-0 hover:border-amber-400/60 transition"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex text-amber-300 text-base font-bold">
                  {'★'.repeat(rev.rating)}
                </div>
                <span className="text-xs text-slate-400 font-medium">{rev.date}</span>
              </div>
              <p className="text-slate-100 font-normal text-sm sm:text-base leading-relaxed mb-4 italic">
                &ldquo;{rev.body}&rdquo;
              </p>
              <div className="pt-3 border-t border-slate-700 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-white text-sm">{rev.author}</p>
                  <p className="text-slate-400 text-xs">Verified Patient</p>
                </div>
                <a
                  href={rev.sourceUrl || 'https://maps.app.goo.gl/UyHu7aUWt7zMUQHa8'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 bg-slate-700 hover:bg-slate-600 text-amber-300 font-semibold px-2.5 py-1 rounded text-xs transition"
                >
                  <span>Google Profile</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center mt-6">
        <a
          href="https://maps.app.goo.gl/UyHu7aUWt7zMUQHa8"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white underline font-medium"
        >
          View all patient reviews on Google Maps →
        </a>
      </div>
    </section>
  );
}
