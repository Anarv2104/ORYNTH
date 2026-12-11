import { useEffect, useState } from 'react';

// In-page anchors only. Pricing, Docs and API links were removed: none of those pages exist yet.
const links = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Passport', href: '#passport' },
  { label: 'Observability', href: '#observability' },
  { label: 'Decision Intelligence', href: '#decisions' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="w-full fixed top-0 left-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-8 py-4 md:py-6 bg-[#000000] border-b border-[#2a2a2a]">
      {/* 2.svg is the EXISTING mark. The founder-approved compact mark has not been supplied yet;
          replace this asset when it is. Do not treat 2.svg as the approved logo. */}
      <a href="#main" className="flex items-center gap-2 sm:gap-3 rounded-sm" aria-label="Orynth, back to top">
        <img src="/2.svg" alt="" className="w-5 h-5 sm:w-6 sm:h-6" />
        <span className="text-white text-xs sm:text-sm font-normal tracking-[0.2em] uppercase">ORYNTH</span>
      </a>

      {/* Mobile Menu Button */}
      <button
        type="button"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden flex flex-col gap-1.5 w-11 h-11 items-center justify-center relative z-50 rounded-md"
        aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileMenuOpen}
        aria-controls="mobile-menu"
      >
        <span aria-hidden="true" className={`w-5 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
        <span aria-hidden="true" className={`w-5 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
        <span aria-hidden="true" className={`w-5 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
      </button>

      {/* Desktop Navigation */}
      <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-neutral-400 hover:text-white transition-colors duration-150 rounded-sm"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#status"
          className="ml-2 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-white hover:bg-white/10 transition-colors duration-150"
        >
          Where we are
        </a>
      </nav>

      {/* Mobile Menu Overlay: inert while closed so its links are not focusable */}
      <div
        id="mobile-menu"
        inert={!mobileMenuOpen}
        aria-hidden={!mobileMenuOpen}
        className={`lg:hidden fixed inset-x-0 bottom-0 top-[64px] bg-black/95 backdrop-blur-xl transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav aria-label="Primary" className="flex flex-col items-center justify-center h-full gap-6 text-base px-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-neutral-300 hover:text-white transition-colors duration-150 py-2 text-center w-full rounded-sm"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#status"
            onClick={() => setMobileMenuOpen(false)}
            className="text-white py-3 px-8 rounded-full bg-white/10 border border-white/25 mt-4"
          >
            Where we are
          </a>
        </nav>
      </div>
    </header>
  );
}
