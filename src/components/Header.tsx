import { useState, useEffect } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { SITE_CONFIG, type Language } from '../config/siteConfig';
import type { TranslationContent } from '../data/translations';

interface HeaderProps {
  language: Language;
  onToggleLanguage: () => void;
  t: TranslationContent;
}

export function Header({ language, onToggleLanguage, t }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#courses', label: t.nav.courses },
    { href: '#facilities', label: t.nav.facilities },
    { href: '#timings', label: t.nav.timings },
    { href: '#admissions', label: t.nav.admissions },
    { href: '#contact', label: t.nav.contact },
  ];

  const isUr = language === 'ur';

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#FFFFFF]/96 backdrop-blur-md border-[#C6A15B]/35 shadow-sm'
          : 'bg-[#FFFDF5] border-[#064E3B]/10'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-[68px] lg:h-[76px]">
          {/* Brand: Official Logo + Institution Name */}
          <a
            href="#home"
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0 group focus-visible:rounded-lg"
            aria-label={t.institutionName}
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 bg-white rounded-lg border border-[#C6A15B]/35 p-1 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-[1.03]">
              <img
                src={SITE_CONFIG.logoPath}
                alt="Silsila Nooria Official Logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <span
              className={`font-bold text-[#064E3B] whitespace-nowrap truncate max-w-[190px] sm:max-w-[290px] md:max-w-none pb-0.5 border-b-2 border-[#C6A15B]/75 ${
                isUr
                  ? 'text-base sm:text-lg leading-normal'
                  : 'font-serif text-[18px] sm:text-[20px] xl:text-[19px] 2xl:text-[21px] tracking-tight'
              }`}
            >
              {t.institutionName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-3.5 2xl:gap-5 shrink-0"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-[#26332E] hover:text-[#064E3B] transition-colors whitespace-nowrap shrink-0 py-1.5 after:content-[''] after:absolute after:bottom-0 after:inset-x-0 after:h-[1.5px] after:bg-[#C6A15B] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-center ${
                  isUr
                    ? 'text-[13px] font-medium urdu-tight'
                    : 'text-[13px] 2xl:text-sm font-medium'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions: Language Switcher + Enquire Now + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleLanguage}
              aria-label={t.nav.switchAria}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#064E3B]/20 bg-white text-[#064E3B] hover:bg-[#EBF4F0] hover:border-[#064E3B]/35 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                language === 'en'
                  ? 'font-[var(--font-urdu)] text-[13px]'
                  : 'font-sans text-[13px] font-medium'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-[#0F7654] shrink-0" aria-hidden="true" />
              <span className="leading-none">{t.nav.switchLabel}</span>
            </button>

            <a
              href="#admissions"
              className={`hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#064E3B] text-[#FFFDF5] hover:bg-[#0F7654] border border-[#C6A15B]/30 transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                isUr ? 'text-[13px] urdu-tight' : 'text-[13px] font-medium'
              }`}
            >
              {t.nav.enquireNow}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#064E3B]/20 bg-white text-[#064E3B] hover:bg-[#EBF4F0] transition-colors cursor-pointer shrink-0"
            >
              {menuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="xl:hidden border-t border-[#C6A15B]/25 bg-[#FFFDF5] shadow-lg"
        >
          <nav
            aria-label="Mobile Navigation"
            className="max-w-[1380px] mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg text-[#26332E] hover:bg-[#EBF4F0] hover:text-[#064E3B] transition-colors font-medium min-h-[44px] flex items-center ${
                  isUr ? 'text-base' : 'text-[15px]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#064E3B]/10 sm:hidden">
              <a
                href="#admissions"
                onClick={() => setMenuOpen(false)}
                className={`w-full inline-flex items-center justify-center px-4 py-3 rounded-lg bg-[#064E3B] text-[#FFFDF5] hover:bg-[#0F7654] transition-colors font-medium min-h-[44px] ${
                  isUr ? 'text-base' : 'text-sm'
                }`}
              >
                {t.nav.enquireNow}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
