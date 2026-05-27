'use client';
import React, { useState } from 'react';

const cases = [
  {
    tag: 'GETTING STARTED',
    title: 'How we help brand reach out to more people',
    company: 'Zoomerr',
  },
  {
    tag: 'GETTING STARTED',
    title: 'How we modernized core banking for a tier-1 financial institution',
    company: 'SmartFinder',
  },
  {
    tag: 'CASE STUDY',
    title: 'Digital transformation — from traditional to a digital bank',
    company: 'ArtVenue',
  },
  {
    tag: 'CASE STUDY',
    title: 'Scaling open banking APIs for 10M+ customers',
    company: 'kontrastr',
  },
];

function XPattern() {
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
      <path d="M10 10L50 50M50 10L10 50" stroke="#00d4ff" strokeWidth="5" strokeLinecap="round"/>
      <circle cx="10" cy="10" r="5" fill="#00d4ff"/>
      <circle cx="50" cy="10" r="5" fill="#00d4ff"/>
      <circle cx="10" cy="50" r="5" fill="#00d4ff"/>
      <circle cx="50" cy="50" r="5" fill="#00d4ff"/>
    </svg>
  );
}

function CompanyIcon() {
  return (
    <div className="w-6 h-6 rounded-full bg-gray-700 border border-gray-600 flex items-center justify-center">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#60a5fa" strokeWidth="2"/>
        <path d="M12 2v20M2 12h20" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    </div>
  );
}

export default function CaseStudies() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? cases.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === cases.length - 1 ? 0 : c + 1));

  const cs = cases[current];

  return (
    <section className="bg-dark py-20 lg:py-28 border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <h2 className="text-[2rem] sm:text-[2.5rem] lg:text-[3rem] font-extrabold text-white text-center mb-12 reveal">
          Our Case Studies
        </h2>

        {/* Case study card */}
        <div className="reveal delay-1">
          <div className="grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-white/[0.07]" style={{ background: '#0d1a30' }}>
            {/* Left — image/pattern */}
            <div className="bg-[#0f2240] p-8 flex items-center justify-center" style={{ minHeight: '280px' }}>
              <div className="grid grid-cols-2 gap-4">
                <XPattern /><XPattern />
                <XPattern /><XPattern />
              </div>
            </div>

            {/* Right — content */}
            <div className="p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-bold text-blue-400 tracking-widest uppercase mb-4">{cs.tag}</p>
                <h3 className="text-white font-extrabold text-[1.5rem] lg:text-[1.75rem] leading-tight mb-5">
                  {cs.title}
                </h3>
                <div className="flex items-center gap-2 mb-8">
                  <CompanyIcon />
                  <span className="text-gray-300 text-sm font-semibold">{cs.company}</span>
                </div>
              </div>
              <a href="#" className="btn-ghost-white w-full max-w-sm justify-center">
                READ MORE
              </a>
            </div>
          </div>
        </div>

        {/* Navigation row */}
        <div className="flex items-center justify-between mt-7 reveal">
          <div className="flex items-center gap-4">
            {/* Prev */}
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-white/60 hover:bg-white/5 transition-all"
              aria-label="Previous"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
            </button>
            {/* Dots */}
            <div className="flex items-center gap-2">
              {cases.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current ? 'w-7 h-2.5 bg-blue-500' : 'w-2.5 h-2.5 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            {/* Next */}
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-white/60 hover:bg-white/5 transition-all"
              aria-label="Next"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
          <a href="#" className="learn-more-white">
            VIEW ALL
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>

      </div>
    </section>
  );
}
