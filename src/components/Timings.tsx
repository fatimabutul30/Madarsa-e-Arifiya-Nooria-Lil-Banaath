import { Calendar, Clock, SunMedium } from 'lucide-react';
import type { Language } from '../config/siteConfig';
import type { TranslationContent } from '../data/translations';
import { GoldDivider } from './IslamicDecor';

interface TimingsProps {
  language: Language;
  t: TranslationContent;
}

export function Timings({ language, t }: TimingsProps) {
  const isUr = language === 'ur';

  return (
    <section id="timings" className="pattern-cream py-18 sm:py-22 lg:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <p
            className={`text-[#866524] font-semibold ${
              isUr ? 'text-sm' : 'text-xs tracking-[0.18em] uppercase'
            }`}
          >
            {t.timings.kicker}
          </p>
          <h2
            className={`font-semibold text-[#064E3B] ${
              isUr
                ? 'text-3xl sm:text-4xl leading-[1.8]'
                : 'font-serif text-3xl sm:text-4xl lg:text-[42px] leading-tight'
            }`}
          >
            {t.timings.heading}
          </h2>
          <GoldDivider className="pt-1 pb-2" />
          <p
            className={`text-[#52615B] max-w-2xl mx-auto ${
              isUr ? 'text-base leading-[2.15]' : 'text-[15.5px] leading-relaxed'
            }`}
          >
            {t.timings.intro}
          </p>
        </div>

        {/* Clean Weekly Timetable */}
        <div className="bg-white rounded-2xl border border-[#C6A15B]/40 overflow-hidden shadow-sm">
          {/* Header Row */}
          <div className="grid grid-cols-12 items-center bg-[#064E3B] text-[#FFFDF5] px-5 sm:px-7 py-4 text-sm font-semibold">
            <div className="col-span-4 sm:col-span-4 flex items-center gap-2">
              <Calendar
                className="w-4 h-4 text-[#E7D5AB] shrink-0 hidden sm:block"
                aria-hidden="true"
              />
              <span>{t.timings.colDay}</span>
            </div>
            <div className="col-span-5 sm:col-span-4 flex items-center gap-2">
              <Clock
                className="w-4 h-4 text-[#E7D5AB] shrink-0 hidden sm:block"
                aria-hidden="true"
              />
              <span>{t.timings.colHours}</span>
            </div>
            <div className="col-span-3 sm:col-span-4 text-end">
              {t.timings.colStatus}
            </div>
          </div>

          <div className="divide-y divide-[#064E3B]/10">
            {t.timings.rows.map((row) => {
              const isHalf = row.type === 'half';
              const isHoliday = row.type === 'holiday';

              const rowBg = isHalf
                ? 'bg-[#C6A15B]/12'
                : isHoliday
                ? 'bg-[#EBF4F0]/65'
                : 'bg-white hover:bg-[#FFFDF5]';

              const statusText = isHalf
                ? t.timings.statusHalf
                : isHoliday
                ? t.timings.statusHoliday
                : t.timings.statusRegular;

              const statusColor = isHalf
                ? 'text-[#866524] font-semibold'
                : isHoliday
                ? 'text-[#064E3B] font-semibold'
                : 'text-[#52615B]';

              return (
                <div
                  key={row.day}
                  className={`grid grid-cols-12 items-center px-5 sm:px-7 py-4 sm:py-4.5 gap-2 transition-colors ${rowBg}`}
                >
                  <div
                    className={`col-span-4 sm:col-span-4 font-semibold ${
                      isHalf
                        ? 'text-[#6A4E16]'
                        : isHoliday
                        ? 'text-[#064E3B]'
                        : 'text-[#26332E]'
                    } ${isUr ? 'text-base' : 'text-[15px]'}`}
                  >
                    {row.day}
                  </div>
                  <div
                    className={`col-span-5 sm:col-span-4 tabular-nums ${
                      isHalf
                        ? 'text-[#6A4E16] font-semibold'
                        : isHoliday
                        ? 'text-[#064E3B] font-semibold'
                        : 'text-[#26332E]'
                    } ${isUr ? 'text-sm sm:text-base' : 'text-sm sm:text-[15px]'}`}
                    dir={row.type === 'regular' ? 'ltr' : undefined}
                  >
                    <span className={isUr && row.type === 'regular' ? 'inline-block' : ''}>
                      {row.timing}
                    </span>
                  </div>
                  <div
                    className={`col-span-3 sm:col-span-4 text-end flex items-center justify-end gap-1.5 text-xs sm:text-sm ${statusColor}`}
                  >
                    {isHalf && (
                      <SunMedium
                        className="w-3.5 h-3.5 shrink-0 text-[#866524] hidden sm:inline"
                        aria-hidden="true"
                      />
                    )}
                    <span>{statusText}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Helpful schedule notes without inventing Friday closing times */}
        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-[#52615B] px-1 text-center sm:text-start">
          <p>{t.timings.fridayNote}</p>
          <p className="text-[#866524] font-medium">{t.timings.note}</p>
        </div>
      </div>
    </section>
  );
}
