import { ArrowRight, BookOpen } from 'lucide-react';
import { SITE_CONFIG, type Language } from '../config/siteConfig';
import type { TranslationContent } from '../data/translations';
import { StarOctagram } from './IslamicDecor';

interface HeroProps {
  language: Language;
  t: TranslationContent;
}

export function Hero({ language, t }: HeroProps) {
  const isUr = language === 'ur';

  return (
    <section
      id="home"
      className="relative pattern-emerald text-[#FFFDF5] overflow-hidden"
    >
      {/* Subtle vertical radial glow for focal depth without distracting clutter */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(15,118,84,0.45)_0%,rgba(6,78,59,0.2)_55%,rgba(6,78,59,0.65)_100%)]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-start">
            {/* Unboxed typographic identity metadata */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#E7D5AB]">
              <StarOctagram className="w-4 h-4 shrink-0" color="#C6A15B" />
              <span>{t.hero.eyebrowGirls}</span>
              <span aria-hidden="true" className="text-[#C6A15B]/70">
                ·
              </span>
              <span>{t.hero.eyebrowLocation}</span>
            </div>

            {/* Highlighted Institution Nameplate */}
            <div className="inline-block max-w-full rounded-xl border border-[#C6A15B]/75 bg-[#043628]/80 px-5 sm:px-6 py-3 shadow-lg">
              <p
                className={`font-bold text-[#F3DFA8] ${
                  isUr
                    ? 'text-2xl sm:text-[28px] leading-[1.75]'
                    : 'font-serif text-[25px] sm:text-[31px] lg:text-[34px] leading-tight tracking-wide'
                }`}
              >
                {t.institutionName}
              </p>
              <div
                className="mt-2 h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#C6A15B] to-transparent"
                aria-hidden="true"
              />
            </div>

            <h1
              className={`font-semibold text-[#FFFFFF] ${
                isUr
                  ? 'text-3xl sm:text-4xl lg:text-[42px] leading-[1.85]'
                  : 'font-serif text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.08] tracking-tight'
              }`}
            >
              {t.hero.heading}
            </h1>

            <p
              className={`text-[#E5EFEA]/92 max-w-2xl mx-auto lg:mx-0 ${
                isUr
                  ? 'text-base sm:text-lg leading-[2.2]'
                  : 'text-base sm:text-lg leading-relaxed'
              }`}
            >
              {t.hero.subheading}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <a
                href="#courses"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#C6A15B] text-[#064E3B] hover:bg-[#D5B26E] font-semibold transition-colors min-h-[48px] whitespace-nowrap ${
                  isUr ? 'text-sm urdu-tight' : 'text-sm'
                }`}
              >
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.hero.exploreCourses}</span>
              </a>

              <a
                href="#admissions"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-transparent text-[#FFFDF5] border border-[#E7D5AB]/60 hover:bg-[#FFFDF5]/10 hover:border-[#E7D5AB] font-medium transition-colors min-h-[48px] whitespace-nowrap ${
                  isUr ? 'text-sm urdu-tight' : 'text-sm'
                }`}
              >
                <span>{t.hero.enquireAdmissions}</span>
                <ArrowRight
                  className={`w-4 h-4 shrink-0 ${isUr ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Architectural Islamic Arch Medallion with Official Logo */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
              {/* Outer decorative gold arch outline */}
              <div
                className="pointer-events-none absolute -inset-3 sm:-inset-3.5 arch-frame rounded-b-2xl border border-[#C6A15B]/45"
                aria-hidden="true"
              />
              {/* Main inner arch card with crisp white surface for authentic logo display */}
              <div className="relative arch-frame rounded-b-2xl bg-[#FFFDF5] border border-[#C6A15B]/75 px-7 pt-10 pb-8 text-center shadow-2xl">
                <div className="w-44 h-44 sm:w-52 sm:h-52 mx-auto bg-white rounded-xl p-3 flex items-center justify-center border border-[#064E3B]/10">
                  <img
                    src={SITE_CONFIG.logoPath}
                    alt="Silsila Nooria Official Logo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="mt-5 pt-5 border-t border-[#C6A15B]/45 space-y-2">
                  <h2
                    className={`font-bold text-[#064E3B] ${
                      isUr
                        ? 'text-xl leading-relaxed'
                        : 'font-serif text-[24px] leading-snug tracking-tight'
                    }`}
                  >
                    {t.hero.logoCaption}
                  </h2>
                  <div
                    className="mx-auto h-[2px] w-16 rounded-full bg-[#C6A15B]"
                    aria-hidden="true"
                  />
                  <p className="text-xs text-[#52615B] leading-relaxed pt-0.5">
                    {t.hero.logoSubCaption}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#064E3B]/10">
                  <p className="text-xs font-semibold text-[#0F7654]">
                    {t.hero.identityTitle}
                  </p>
                  <p
                    className={`text-xs text-[#52615B] mt-1 ${
                      isUr ? 'leading-[2]' : 'leading-relaxed'
                    }`}
                  >
                    {t.hero.identityDesc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean scalloped/gold hairline transition to cream canvas */}
      <div className="relative h-px w-full bg-[#C6A15B]/45" />
    </section>
  );
}
