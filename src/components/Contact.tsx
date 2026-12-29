import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  SITE_CONFIG,
  getMailtoHref,
  getTelHref,
  getWhatsAppHref,
  type Language,
} from '../config/siteConfig';
import type { TranslationContent } from '../data/translations';
import { GoldDivider, StarOctagram } from './IslamicDecor';

interface ContactProps {
  language: Language;
  t: TranslationContent;
}

export function Contact({ language, t }: ContactProps) {
  const isUr = language === 'ur';
  const [addressCopied, setAddressCopied] = useState(false);

  const telHref = getTelHref();
  const waHref = getWhatsAppHref();
  const mailHref = getMailtoHref();
  const hasPlaceholders = !telHref || !waHref;

  const handleCopyAddress = async () => {
    const fullAddress = `${SITE_CONFIG.institutionNameEn}, ${SITE_CONFIG.address.en}`;
    try {
      await navigator.clipboard.writeText(fullAddress);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = fullAddress;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setAddressCopied(true);
    setTimeout(() => setAddressCopied(false), 2500);
  };

  return (
    <section id="contact" className="pattern-cream py-18 sm:py-22 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <p
            className={`text-[#866524] font-semibold ${
              isUr ? 'text-sm' : 'text-xs tracking-[0.18em] uppercase'
            }`}
          >
            {t.contact.kicker}
          </p>
          <h2
            className={`font-semibold text-[#064E3B] ${
              isUr
                ? 'text-3xl sm:text-4xl leading-[1.8]'
                : 'font-serif text-3xl sm:text-4xl lg:text-[42px] leading-tight'
            }`}
          >
            {t.contact.heading}
          </h2>
          <GoldDivider className="pt-1 pb-2" />
          <p
            className={`text-[#52615B] max-w-2xl mx-auto ${
              isUr ? 'text-base leading-[2.15]' : 'text-[15.5px] leading-relaxed'
            }`}
          >
            {t.contact.intro}
          </p>
        </div>

        {/* Separate Contact Cards: Phone, WhatsApp, and optional Email */}
        <div
          className={`grid grid-cols-1 gap-6 mb-10 ${
            mailHref || SITE_CONFIG.contact.email
              ? 'md:grid-cols-3'
              : 'md:grid-cols-2 max-w-4xl mx-auto'
          }`}
        >
          {/* Phone Card */}
          <div className="bg-white rounded-2xl border border-[#C6A15B]/35 p-7 flex flex-col justify-between transition-colors hover:border-[#0F7654]/45">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#EBF4F0] border border-[#064E3B]/15 text-[#064E3B] flex items-center justify-center mb-5">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3
                className={`font-semibold text-[#064E3B] mb-2 ${
                  isUr ? 'text-xl' : 'font-serif text-2xl'
                }`}
              >
                {t.contact.phoneTitle}
              </h3>
              <p
                className="text-base font-medium text-[#26332E] tabular-nums break-words"
                dir="ltr"
              >
                {SITE_CONFIG.contact.phone}
              </p>
              {!telHref && (
                <p className="text-xs text-[#52615B] mt-1.5">
                  {t.contact.phonePending}
                </p>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-[#064E3B]/10">
              {telHref ? (
                <a
                  href={telHref}
                  className={`inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg bg-[#064E3B] text-[#FFFDF5] hover:bg-[#0F7654] font-medium transition-colors min-h-[44px] ${
                    isUr ? 'text-sm urdu-tight' : 'text-sm'
                  }`}
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{t.contact.phoneCta}</span>
                </a>
              ) : (
                <span className="inline-flex items-center justify-center w-full px-4 py-3 rounded-lg bg-[#FFFDF5] border border-[#064E3B]/12 text-xs text-[#52615B] min-h-[44px]">
                  {t.contact.phoneCta}
                </span>
              )}
            </div>
          </div>

          {/* WhatsApp Card */}
          <div className="bg-white rounded-2xl border border-[#C6A15B]/35 p-7 flex flex-col justify-between transition-colors hover:border-[#0F7654]/45">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#EBF4F0] border border-[#064E3B]/15 text-[#0F7654] flex items-center justify-center mb-5">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3
                className={`font-semibold text-[#064E3B] mb-2 ${
                  isUr ? 'text-xl' : 'font-serif text-2xl'
                }`}
              >
                {t.contact.whatsappTitle}
              </h3>
              <p
                className="text-base font-medium text-[#26332E] tabular-nums break-words"
                dir="ltr"
              >
                {SITE_CONFIG.contact.whatsappDisplay}
              </p>
              {!waHref && (
                <p className="text-xs text-[#52615B] mt-1.5">
                  {t.contact.whatsappPending}
                </p>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-[#064E3B]/10">
              {waHref ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg bg-[#064E3B] text-[#FFFDF5] hover:bg-[#0F7654] font-medium transition-colors min-h-[44px] ${
                    isUr ? 'text-sm urdu-tight' : 'text-sm'
                  }`}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t.contact.whatsappCta}</span>
                </a>
              ) : (
                <span className="inline-flex items-center justify-center w-full px-4 py-3 rounded-lg bg-[#FFFDF5] border border-[#064E3B]/12 text-xs text-[#52615B] min-h-[44px]">
                  {t.contact.whatsappCta}
                </span>
              )}
            </div>
          </div>

          {/* Email Card (shown when email is provided) */}
          {(mailHref || SITE_CONFIG.contact.email) && (
            <div className="bg-white rounded-2xl border border-[#C6A15B]/35 p-7 flex flex-col justify-between transition-colors hover:border-[#0F7654]/45">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#EBF4F0] border border-[#064E3B]/15 text-[#064E3B] flex items-center justify-center mb-5">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3
                  className={`font-semibold text-[#064E3B] mb-2 ${
                    isUr ? 'text-xl' : 'font-serif text-2xl'
                  }`}
                >
                  {t.contact.emailTitle}
                </h3>
                <p
                  className="text-base font-medium text-[#26332E] break-all"
                  dir="ltr"
                >
                  {SITE_CONFIG.contact.email}
                </p>
                {!mailHref && (
                  <p className="text-xs text-[#52615B] mt-1.5">
                    {t.contact.emailPending}
                  </p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-[#064E3B]/10">
                {mailHref ? (
                  <a
                    href={mailHref}
                    className={`inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg bg-[#064E3B] text-[#FFFDF5] hover:bg-[#0F7654] font-medium transition-colors min-h-[44px] ${
                      isUr ? 'text-sm urdu-tight' : 'text-sm'
                    }`}
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{t.contact.emailCta}</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-center w-full px-4 py-3 rounded-lg bg-[#FFFDF5] border border-[#064E3B]/12 text-xs text-[#52615B] min-h-[44px]">
                    {t.contact.emailCta}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Address & Google Maps Address Search Card */}
        <div className="bg-white rounded-2xl border border-[#C6A15B]/45 overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-center space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#866524] mb-1">
                  {t.contact.institutionLabel}
                </p>
                <h3
                  className={`font-semibold text-[#064E3B] ${
                    isUr
                      ? 'text-2xl leading-[1.75]'
                      : 'font-serif text-3xl leading-tight'
                  }`}
                >
                  {t.institutionName}
                </h3>
              </div>

              <div className="pt-4 border-t border-[#064E3B]/10 space-y-2">
                <p className="text-xs font-semibold text-[#866524]">
                  {t.contact.addressLabel}
                </p>
                <p
                  className={`flex items-start gap-2.5 text-[#26332E] font-medium ${
                    isUr
                      ? 'text-base leading-[2.1]'
                      : 'text-[16px] leading-relaxed'
                  }`}
                >
                  <MapPin
                    className="w-5 h-5 text-[#0F7654] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.address[language]}</span>
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={SITE_CONFIG.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#064E3B] text-[#FFFDF5] hover:bg-[#0F7654] font-semibold transition-colors min-h-[48px] ${
                    isUr ? 'text-sm urdu-tight' : 'text-sm'
                  }`}
                >
                  <MapPin className="w-4 h-4 text-[#E7D5AB]" aria-hidden="true" />
                  <span>{t.contact.openMaps}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-[#064E3B]/25 bg-[#FFFDF5] text-[#064E3B] hover:bg-[#EBF4F0] font-medium transition-colors cursor-pointer min-h-[48px] ${
                    isUr ? 'text-sm urdu-tight' : 'text-sm'
                  }`}
                >
                  {addressCopied ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.contact.addressCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.contact.copyAddress}</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs text-[#52615B]">{t.contact.mapDisclaimer}</p>
            </div>

            {/* Clean Architectural Location Visual Panel (No invented coordinates) */}
            <div className="lg:col-span-5 pattern-emerald text-[#FFFDF5] p-8 sm:p-10 flex flex-col items-center justify-center text-center border-t lg:border-t-0 lg:border-s border-[#C6A15B]/35 min-h-[260px]">
              <div className="w-16 h-16 arch-frame rounded-b-xl bg-[#FFFDF5] text-[#064E3B] border border-[#C6A15B] flex items-center justify-center mb-5 shadow-md">
                <MapPin className="w-7 h-7 text-[#0F7654] mt-1" aria-hidden="true" />
              </div>
              <h4
                className={`font-semibold text-[#FFFDF5] mb-2 ${
                  isUr ? 'text-xl' : 'font-serif text-2xl'
                }`}
              >
                {t.contact.locationHeading}
              </h4>
              <p
                className={`text-sm text-[#E5EFEA]/90 max-w-xs ${
                  isUr ? 'leading-[2.1]' : 'leading-relaxed'
                }`}
              >
                {t.contact.locationDesc}
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs text-[#E7D5AB]">
                <StarOctagram className="w-3.5 h-3.5 shrink-0" color="#C6A15B" />
                <span>{t.hero.eyebrowLocation}</span>
              </div>
            </div>
          </div>
        </div>

        {hasPlaceholders && (
          <p className="mt-5 text-center text-xs text-[#52615B]">
            {t.contact.placeholderNotice}
          </p>
        )}
      </div>
    </section>
  );
}
