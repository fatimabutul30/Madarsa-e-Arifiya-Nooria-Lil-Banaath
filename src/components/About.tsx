import {
  BookOpen,
  Compass,
  GraduationCap,
  HeartHandshake,
  Languages,
  ShieldCheck,
} from 'lucide-react';
import type { Language } from '../config/siteConfig';
import type { TranslationContent } from '../data/translations';
import { GoldDivider } from './IslamicDecor';

interface AboutProps {
  language: Language;
  t: TranslationContent;
}

const pillarIcons = [
  BookOpen,
  Compass,
  Languages,
  HeartHandshake,
  ShieldCheck,
  GraduationCap,
];

export function About({ language, t }: AboutProps) {
  const isUr = language === 'ur';

  return (
    <section id="about" className="pattern-cream py-18 sm:py-22 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <p
            className={`text-[#866524] font-semibold ${
              isUr ? 'text-sm' : 'text-xs tracking-[0.18em] uppercase'
            }`}
          >
            {t.about.kicker}
          </p>
          <h2
            className={`font-semibold text-[#064E3B] ${
              isUr
                ? 'text-3xl sm:text-4xl leading-[1.8]'
                : 'font-serif text-3xl sm:text-4xl lg:text-[42px] leading-tight'
            }`}
          >
            {t.about.heading}
          </h2>
          <GoldDivider className="pt-2" />
        </div>

        {/* Two-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Narrative Introduction */}
          <div className="lg:col-span-6 space-y-5">
            {t.about.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className={`text-[#26332E]/90 ${
                  isUr
                    ? 'text-base sm:text-[17px] leading-[2.25]'
                    : 'text-base sm:text-[16.5px] leading-[1.8]'
                } ${
                  idx === 0 && !isUr
                    ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-[#064E3B] first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9] first-letter:mt-1'
                    : ''
                }`}
              >
                {para}
              </p>
            ))}
          </div>

          {/* Focus Pillars with clean hairline dividers */}
          <div className="lg:col-span-6">
            <h3
              className={`font-semibold text-[#064E3B] pb-4 border-b border-[#C6A15B]/45 ${
                isUr ? 'text-xl' : 'font-serif text-2xl'
              }`}
            >
              {t.about.pillarsHeading}
            </h3>
            <div className="divide-y divide-[#064E3B]/10">
              {t.about.pillars.map((pillar, index) => {
                const Icon = pillarIcons[index] ?? BookOpen;
                return (
                  <div
                    key={pillar.title}
                    className="py-4 flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#EBF4F0] border border-[#064E3B]/12 flex items-center justify-center shrink-0 text-[#0F7654] mt-0.5 transition-colors duration-200 group-hover:bg-[#064E3B] group-hover:text-[#E7D5AB]">
                      <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h4
                        className={`font-semibold text-[#064E3B] ${
                          isUr ? 'text-base' : 'text-[15px]'
                        }`}
                      >
                        {pillar.title}
                      </h4>
                      <p
                        className={`text-[#52615B] mt-0.5 ${
                          isUr ? 'text-sm leading-[2]' : 'text-sm leading-relaxed'
                        }`}
                      >
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
