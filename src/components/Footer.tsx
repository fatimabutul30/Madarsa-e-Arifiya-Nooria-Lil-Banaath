import { Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  SITE_CONFIG,
  getMailtoHref,
  getTelHref,
  getWhatsAppHref,
  type CourseId,
  type Language,
} from '../config/siteConfig';
import type { TranslationContent } from '../data/translations';

interface FooterProps {
  language: Language;
  onToggleLanguage: () => void;
  onSelectCourse: (courseId: CourseId) => void;
  t: TranslationContent;
}

export function Footer({
  language,
  onToggleLanguage,
  onSelectCourse,
  t,
}: FooterProps) {
  const isUr = language === 'ur';
  const year = new Date().getFullYear();
  const telHref = getTelHref();
  const waHref = getWhatsAppHref();
  const mailHref = getMailtoHref();

  const quickLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#courses', label: t.nav.courses },
    { href: '#facilities', label: t.nav.facilities },
    { href: '#timings', label: t.nav.timings },
    { href: '#admissions', label: t.nav.admissions },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="relative bg-[#064E3B] text-[#FFFDF5] overflow-hidden">
      {/* Subtle gold architectural top rule */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#064E3B] via-[#C6A15B] to-[#064E3B]" />
      <div className="pattern-emerald">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#C6A15B]/25">
            {/* Institution Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 bg-white rounded-xl border border-[#C6A15B]/50 p-2 flex items-center justify-center shrink-0 shadow-sm">
                  <img
                    src={SITE_CONFIG.logoPath}
                    alt="Silsila Nooria Official Logo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="pt-1">
                  <h2
                    className={`font-semibold text-[#FFFDF5] ${
                      isUr
                        ? 'text-xl leading-relaxed'
                        : 'font-serif text-2xl leading-tight'
                    }`}
                  >
                    {t.institutionName}
                  </h2>
                  <p className="text-[#E7D5AB] text-xs mt-1.5">
                    {t.hero.eyebrowLocation}
                  </p>
                </div>
              </div>
              <p
                className={`text-[#E5EFEA]/90 max-w-sm ${
                  isUr ? 'text-sm leading-[2.1]' : 'text-sm leading-relaxed'
                }`}
              >
                {t.footer.description}
              </p>

              <button
                type="button"
                onClick={onToggleLanguage}
                aria-label={t.nav.switchAria}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#C6A15B]/50 bg-[#0F7654]/35 text-[#FFFDF5] hover:bg-[#0F7654]/65 transition-colors cursor-pointer min-h-[40px] ${
                  language === 'en'
                    ? 'font-[var(--font-urdu)] text-sm'
                    : 'font-sans text-xs font-medium'
                }`}
              >
                <Globe className="w-4 h-4 text-[#E7D5AB]" aria-hidden="true" />
                <span>{t.nav.switchLabel}</span>
              </button>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2">
              <h3
                className={`font-semibold text-[#E7D5AB] mb-4 ${
                  isUr ? 'text-base' : 'font-serif text-lg tracking-wide'
                }`}
              >
                {t.footer.quickLinksHeading}
              </h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-[#E5EFEA]/85 hover:text-[#E7D5AB] transition-colors inline-block py-0.5"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Courses List */}
            <div className="lg:col-span-2">
              <h3
                className={`font-semibold text-[#E7D5AB] mb-4 ${
                  isUr ? 'text-base' : 'font-serif text-lg tracking-wide'
                }`}
              >
                {t.footer.coursesHeading}
              </h3>
              <ul className="space-y-2">
                {t.courses.items.map((course) => (
                  <li key={course.id}>
                    <a
                      href="#admissions"
                      onClick={() => onSelectCourse(course.id)}
                      className="text-sm text-[#E5EFEA]/85 hover:text-[#E7D5AB] transition-colors inline-block py-0.5"
                    >
                      {course.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Operating Schedule */}
            <div className="lg:col-span-4 space-y-6">
              <div>
                <h3
                  className={`font-semibold text-[#E7D5AB] mb-3.5 ${
                    isUr ? 'text-base' : 'font-serif text-lg tracking-wide'
                  }`}
                >
                  {t.footer.contactHeading}
                </h3>
                <ul className="space-y-2.5 text-sm text-[#E5EFEA]/90">
                  <li className="flex items-start gap-2.5">
                    <MapPin
                      className="w-4 h-4 text-[#C6A15B] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{SITE_CONFIG.address[language]}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone
                      className="w-4 h-4 text-[#C6A15B] shrink-0"
                      aria-hidden="true"
                    />
                    {telHref ? (
                      <a
                        href={telHref}
                        className="hover:text-[#E7D5AB] transition-colors"
                        dir="ltr"
                      >
                        {SITE_CONFIG.contact.phone}
                      </a>
                    ) : (
                      <span dir="ltr" className="text-[#E5EFEA]/80">
                        {SITE_CONFIG.contact.phone}
                      </span>
                    )}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <MessageCircle
                      className="w-4 h-4 text-[#C6A15B] shrink-0"
                      aria-hidden="true"
                    />
                    {waHref ? (
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#E7D5AB] transition-colors"
                        dir="ltr"
                      >
                        {SITE_CONFIG.contact.whatsappDisplay}
                      </a>
                    ) : (
                      <span dir="ltr" className="text-[#E5EFEA]/80">
                        {SITE_CONFIG.contact.whatsappDisplay}
                      </span>
                    )}
                  </li>
                  {(mailHref || SITE_CONFIG.contact.email) && (
                    <li className="flex items-center gap-2.5">
                      <Mail
                        className="w-4 h-4 text-[#C6A15B] shrink-0"
                        aria-hidden="true"
                      />
                      {mailHref ? (
                        <a
                          href={mailHref}
                          className="hover:text-[#E7D5AB] transition-colors break-all"
                          dir="ltr"
                        >
                          {SITE_CONFIG.contact.email}
                        </a>
                      ) : (
                        <span dir="ltr" className="text-[#E5EFEA]/80">
                          {SITE_CONFIG.contact.email}
                        </span>
                      )}
                    </li>
                  )}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#C6A15B]/20">
                <h3
                  className={`font-semibold text-[#E7D5AB] mb-2.5 ${
                    isUr ? 'text-base' : 'font-serif text-lg tracking-wide'
                  }`}
                >
                  {t.footer.scheduleHeading}
                </h3>
                <dl className="space-y-1.5 text-sm">
                  {t.footer.scheduleLines.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-4 text-[#E5EFEA]/90"
                    >
                      <dt>{row.label}</dt>
                      <dd className="tabular-nums text-[#E7D5AB]" dir="ltr">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#E5EFEA]/75 text-center sm:text-start">
            <p>
              © <span className="tabular-nums">{year}</span>{' '}
              {t.institutionName}. {t.footer.rights}
            </p>
            <p>{t.footer.girlsOnlyNote}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
