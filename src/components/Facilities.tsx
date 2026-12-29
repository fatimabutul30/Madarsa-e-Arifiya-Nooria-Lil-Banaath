import {
  BookOpenCheck,
  MoonStar,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import type { Language } from '../config/siteConfig';
import type { TranslationContent } from '../data/translations';
import { GoldDivider } from './IslamicDecor';

interface FacilitiesProps {
  language: Language;
  t: TranslationContent;
}

const facilityIcons: Record<string, typeof ShieldCheck> = {
  'girls-only': Users,
  'female-teachers': UserCheck,
  'clean-classrooms': Sparkles,
  'prayer-facilities': MoonStar,
  'learning-materials': BookOpenCheck,
  'safe-environment': ShieldCheck,
};

export function Facilities({ language, t }: FacilitiesProps) {
  const isUr = language === 'ur';

  return (
    <section
      id="facilities"
      className="relative pattern-emerald text-[#FFFDF5] py-18 sm:py-22 lg:py-24 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <p
            className={`text-[#E7D5AB] font-medium ${
              isUr ? 'text-sm' : 'text-xs tracking-[0.18em] uppercase'
            }`}
          >
            {t.facilities.kicker}
          </p>
          <h2
            className={`font-semibold text-[#FFFFFF] ${
              isUr
                ? 'text-3xl sm:text-4xl leading-[1.8]'
                : 'font-serif text-3xl sm:text-4xl lg:text-[42px] leading-tight'
            }`}
          >
            {t.facilities.heading}
          </h2>
          <GoldDivider light className="pt-1 pb-2" />
          <p
            className={`text-[#E5EFEA]/90 max-w-2xl mx-auto ${
              isUr ? 'text-base leading-[2.15]' : 'text-[15.5px] leading-relaxed'
            }`}
          >
            {t.facilities.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.facilities.items.map((facility) => {
            const Icon = facilityIcons[facility.id] ?? ShieldCheck;
            return (
              <div
                key={facility.id}
                className="bg-[#064E3B]/80 backdrop-blur-sm border border-[#C6A15B]/35 rounded-2xl p-7 transition-colors duration-200 hover:bg-[#0F7654]/45 hover:border-[#E7D5AB]/60"
              >
                <div className="w-12 h-12 rounded-xl bg-[#C6A15B]/15 border border-[#C6A15B]/45 flex items-center justify-center text-[#E7D5AB] mb-5">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3
                  className={`font-semibold text-[#FFFDF5] mb-2 ${
                    isUr
                      ? 'text-xl leading-[1.75]'
                      : 'font-serif text-[23px] leading-snug'
                  }`}
                >
                  {facility.title}
                </h3>
                <p
                  className={`text-[#E5EFEA]/88 ${
                    isUr
                      ? 'text-sm sm:text-[15px] leading-[2.1]'
                      : 'text-sm sm:text-[15px] leading-relaxed'
                  }`}
                >
                  {facility.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
