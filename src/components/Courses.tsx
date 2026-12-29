import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Compass,
  Feather,
  Languages,
  Mic,
} from 'lucide-react';
import type { CourseId, Language } from '../config/siteConfig';
import type { TranslationContent } from '../data/translations';
import { GoldDivider } from './IslamicDecor';

interface CoursesProps {
  language: Language;
  t: TranslationContent;
  onSelectCourse: (courseId: CourseId) => void;
}

const courseIconMap: Record<CourseId, typeof BookOpen> = {
  hifz: BookMarked,
  nazera: BookOpen,
  tajweed: Mic,
  english: Languages,
  urdu: Feather,
  deeni_taleem: Compass,
};

export function Courses({ language, t, onSelectCourse }: CoursesProps) {
  const isUr = language === 'ur';

  return (
    <section
      id="courses"
      className="bg-[#FFFFFF] border-y border-[#C6A15B]/25 py-18 sm:py-22 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <p
            className={`text-[#866524] font-semibold ${
              isUr ? 'text-sm' : 'text-xs tracking-[0.18em] uppercase'
            }`}
          >
            {t.courses.kicker}
          </p>
          <h2
            className={`font-semibold text-[#064E3B] ${
              isUr
                ? 'text-3xl sm:text-4xl leading-[1.8]'
                : 'font-serif text-3xl sm:text-4xl lg:text-[42px] leading-tight'
            }`}
          >
            {t.courses.heading}
          </h2>
          <GoldDivider className="pt-1 pb-2" />
          <p
            className={`text-[#52615B] max-w-2xl mx-auto ${
              isUr ? 'text-base leading-[2.15]' : 'text-[15.5px] leading-relaxed'
            }`}
          >
            {t.courses.intro}
          </p>
        </div>

        {/* 6 Consistent Course Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {t.courses.items.map((course) => {
            const Icon = courseIconMap[course.id];
            return (
              <article
                key={course.id}
                className="group relative flex flex-col justify-between bg-[#FFFDF5] rounded-2xl border border-[#C6A15B]/35 p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#0F7654]/55 hover:shadow-lg"
              >
                <div>
                  {/* Subtle arch-accented icon header */}
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-14 h-16 arch-frame rounded-b-xl bg-[#064E3B] text-[#E7D5AB] flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#0F7654]">
                      <Icon className="w-6 h-6 mt-1" aria-hidden="true" />
                    </div>
                    <span className="tabular-nums text-xs font-medium text-[#866524] pt-1">
                      {course.code}
                    </span>
                  </div>

                  <h3
                    className={`font-semibold text-[#064E3B] mb-2.5 ${
                      isUr
                        ? 'text-2xl leading-[1.7]'
                        : 'font-serif text-[26px] leading-snug'
                    }`}
                  >
                    {course.name}
                  </h3>

                  <p
                    className={`text-[#52615B] ${
                      isUr
                        ? 'text-[15px] leading-[2.15]'
                        : 'text-[15px] leading-relaxed'
                    }`}
                  >
                    {course.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#064E3B]/10">
                  <a
                    href="#admissions"
                    onClick={() => onSelectCourse(course.id)}
                    className={`inline-flex items-center gap-2 text-[#0F7654] hover:text-[#064E3B] font-semibold transition-colors min-h-[36px] ${
                      isUr ? 'text-sm' : 'text-sm'
                    }`}
                  >
                    <span>{t.courses.enquireCourse}</span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 ${
                        isUr ? 'rotate-180 group-hover:-translate-x-0.5' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
