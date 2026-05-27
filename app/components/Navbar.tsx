'use client';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const navLinks = [
  { label: 'SOLUTIONS', dropdown: true },
  { label: 'RESOURCES', dropdown: true },
  { label: 'ABOUT US',  dropdown: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handle, { passive: true });
    return () => window.removeEventListener('scroll', handle);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handle = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
    window.addEventListener('resize', handle);
    return () => window.removeEventListener('resize', handle);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-[68px] lg:h-[72px]">

          {/* Logo */}
          <a href="/" className="text-white font-black text-[22px] tracking-tight select-none flex-shrink-0">
            N7
          </a>

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Main navigation">
            {navLinks.map(({ label, dropdown }) => (
              <a
                key={label}
                href="#"
                className="flex items-center gap-[3px] text-[#94a3b8] hover:text-white text-[11px] font-semibold tracking-[0.09em] transition-colors duration-200"
              >
                {label}
                {dropdown && <ChevronDown size={12} strokeWidth={2.5} className="opacity-60 mt-px" />}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a href="#" className="btn-ghost-white">REQUEST DEMO</a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white p-2 -mr-2 rounded-md hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ background: 'rgba(6,12,26,0.98)', borderTop: '1px solid rgba(255,255,255,0.07)' }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 space-y-1">
          {navLinks.map(({ label }) => (
            <a
              key={label}
              href="#"
              className="flex items-center justify-between py-3 text-[#94a3b8] hover:text-white text-xs font-semibold tracking-widest transition-colors border-b border-white/5 last:border-0"
              onClick={() => setMobileOpen(false)}
            >
              {label}
              <ChevronDown size={14} className="opacity-40" />
            </a>
          ))}
          <div className="pt-4">
            <a href="#" className="btn-ghost-white w-full" onClick={() => setMobileOpen(false)}>
              REQUEST DEMO
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
