import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Edit3,
  ExternalLink,
  Info,
  MessageCircle,
} from 'lucide-react';
import {
  getWhatsAppHref,
  isWhatsAppConfigured,
  type CourseId,
  type Language,
} from '../config/siteConfig';
import type { TranslationContent } from '../data/translations';
import { GoldDivider } from './IslamicDecor';

interface AdmissionsProps {
  language: Language;
  t: TranslationContent;
  selectedCourse: CourseId | '';
  onSelectedCourseChange: (course: CourseId | '') => void;
}

interface FormErrors {
  studentName?: string;
  parentName?: string;
  contactNumber?: string;
  course?: string;
}

export function Admissions({
  language,
  t,
  selectedCourse,
  onSelectedCourseChange,
}: AdmissionsProps) {
  const isUr = language === 'ur';

  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Reset validation messages when switching language so errors remain localized
  useEffect(() => {
    setErrors({});
  }, [language]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!studentName.trim()) {
      next.studentName = t.admissions.errors.studentName;
    }
    if (!parentName.trim()) {
      next.parentName = t.admissions.errors.parentName;
    }
    const digits = contactNumber.replace(/\D/g, '');
    if (!contactNumber.trim()) {
      next.contactNumber = t.admissions.errors.contactNumber;
    } else if (digits.length < 8) {
      next.contactNumber = t.admissions.errors.contactNumberInvalid;
    }
    if (!selectedCourse) {
      next.course = t.admissions.errors.course;
    }
    return next;
  };

  const buildWhatsAppMessage = (): string => {
    const courseLabel =
      t.courses.items.find((c) => c.id === selectedCourse)?.name ?? '';

    const lines = [
      t.admissions.whatsappGreeting,
      '',
      `${t.admissions.whatsappFields.student}: ${studentName.trim()}`,
      `${t.admissions.whatsappFields.parent}: ${parentName.trim()}`,
      `${t.admissions.whatsappFields.contact}: ${contactNumber.trim()}`,
      `${t.admissions.whatsappFields.course}: ${courseLabel}`,
    ];

    if (message.trim()) {
      lines.push(`${t.admissions.whatsappFields.message}: ${message.trim()}`);
    }

    lines.push('', t.admissions.whatsappClosing);
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedMessage(null);
      return;
    }

    setErrors({});
    setCopied(false);
    setPreparedMessage(buildWhatsAppMessage());
  };

  const handleCopyMessage = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback textarea selection if clipboard permission is unavailable
      const textarea = document.createElement('textarea');
      textarea.value = preparedMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const waConfigured = isWhatsAppConfigured();
  const waHref = preparedMessage ? getWhatsAppHref(preparedMessage) : null;

  const inputBaseClass =
    'w-full rounded-lg border bg-[#FFFDF5] px-4 py-3 text-[#26332E] placeholder:text-[#52615B]/65 transition-colors focus:bg-white focus:border-[#0F7654] focus:outline-none focus:ring-2 focus:ring-[#0F7654]/20';

  return (
    <section
      id="admissions"
      className="relative pattern-emerald text-[#FFFDF5] py-18 sm:py-22 lg:py-24 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
          <p
            className={`text-[#E7D5AB] font-medium ${
              isUr ? 'text-sm' : 'text-xs tracking-[0.18em] uppercase'
            }`}
          >
            {t.admissions.kicker}
          </p>
          <h2
            className={`font-semibold text-[#FFFFFF] ${
              isUr
                ? 'text-3xl sm:text-4xl leading-[1.8]'
                : 'font-serif text-3xl sm:text-4xl lg:text-[42px] leading-tight'
            }`}
          >
            {t.admissions.heading}
          </h2>
          <GoldDivider light className="pt-1 pb-2" />
          <p
            className={`text-[#E5EFEA]/92 ${
              isUr ? 'text-base leading-[2.15]' : 'text-[15.5px] leading-relaxed'
            }`}
          >
            {t.admissions.subheading}
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-[#FFFFFF] text-[#26332E] rounded-2xl border border-[#C6A15B]/55 p-6 sm:p-9 lg:p-10 shadow-xl">
          {!preparedMessage ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Student Name */}
                <div>
                  <label
                    htmlFor="studentName"
                    className="flex items-center justify-between text-sm font-semibold text-[#064E3B] mb-2"
                  >
                    <span>{t.admissions.fields.studentName}</span>
                    <span className="text-[11px] font-normal text-[#866524]">
                      {t.admissions.requiredLabel}
                    </span>
                  </label>
                  <input
                    id="studentName"
                    name="studentName"
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value);
                      if (errors.studentName) {
                        setErrors((prev) => ({ ...prev, studentName: undefined }));
                      }
                    }}
                    placeholder={t.admissions.fields.studentNamePlaceholder}
                    aria-invalid={Boolean(errors.studentName)}
                    aria-describedby={errors.studentName ? 'err-studentName' : undefined}
                    className={`${inputBaseClass} ${
                      errors.studentName ? 'border-red-600' : 'border-[#064E3B]/20'
                    } ${isUr ? 'text-sm leading-[1.9]' : 'text-[15px]'}`}
                  />
                  {errors.studentName && (
                    <p
                      id="err-studentName"
                      role="alert"
                      className="mt-1.5 text-xs text-red-700 font-medium"
                    >
                      {errors.studentName}
                    </p>
                  )}
                </div>

                {/* Parent / Guardian Name */}
                <div>
                  <label
                    htmlFor="parentName"
                    className="flex items-center justify-between text-sm font-semibold text-[#064E3B] mb-2"
                  >
                    <span>{t.admissions.fields.parentName}</span>
                    <span className="text-[11px] font-normal text-[#866524]">
                      {t.admissions.requiredLabel}
                    </span>
                  </label>
                  <input
                    id="parentName"
                    name="parentName"
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => {
                      setParentName(e.target.value);
                      if (errors.parentName) {
                        setErrors((prev) => ({ ...prev, parentName: undefined }));
                      }
                    }}
                    placeholder={t.admissions.fields.parentNamePlaceholder}
                    aria-invalid={Boolean(errors.parentName)}
                    aria-describedby={errors.parentName ? 'err-parentName' : undefined}
                    className={`${inputBaseClass} ${
                      errors.parentName ? 'border-red-600' : 'border-[#064E3B]/20'
                    } ${isUr ? 'text-sm leading-[1.9]' : 'text-[15px]'}`}
                  />
                  {errors.parentName && (
                    <p
                      id="err-parentName"
                      role="alert"
                      className="mt-1.5 text-xs text-red-700 font-medium"
                    >
                      {errors.parentName}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Contact Number */}
                <div>
                  <label
                    htmlFor="contactNumber"
                    className="flex items-center justify-between text-sm font-semibold text-[#064E3B] mb-2"
                  >
                    <span>{t.admissions.fields.contactNumber}</span>
                    <span className="text-[11px] font-normal text-[#866524]">
                      {t.admissions.requiredLabel}
                    </span>
                  </label>
                  <input
                    id="contactNumber"
                    name="contactNumber"
                    type="tel"
                    inputMode="tel"
                    required
                    value={contactNumber}
                    onChange={(e) => {
                      setContactNumber(e.target.value);
                      if (errors.contactNumber) {
                        setErrors((prev) => ({ ...prev, contactNumber: undefined }));
                      }
                    }}
                    placeholder={t.admissions.fields.contactNumberPlaceholder}
                    aria-invalid={Boolean(errors.contactNumber)}
                    aria-describedby={
                      errors.contactNumber ? 'err-contactNumber' : undefined
                    }
                    dir="ltr"
                    className={`${inputBaseClass} ${
                      isUr ? 'text-right' : 'text-left'
                    } ${
                      errors.contactNumber ? 'border-red-600' : 'border-[#064E3B]/20'
                    } text-[15px] tabular-nums`}
                  />
                  {errors.contactNumber && (
                    <p
                      id="err-contactNumber"
                      role="alert"
                      className="mt-1.5 text-xs text-red-700 font-medium"
                    >
                      {errors.contactNumber}
                    </p>
                  )}
                </div>

                {/* Course Dropdown */}
                <div>
                  <label
                    htmlFor="courseSelect"
                    className="flex items-center justify-between text-sm font-semibold text-[#064E3B] mb-2"
                  >
                    <span>{t.admissions.fields.course}</span>
                    <span className="text-[11px] font-normal text-[#866524]">
                      {t.admissions.requiredLabel}
                    </span>
                  </label>
                  <select
                    id="courseSelect"
                    name="course"
                    required
                    value={selectedCourse}
                    onChange={(e) => {
                      onSelectedCourseChange(e.target.value as CourseId | '');
                      if (errors.course) {
                        setErrors((prev) => ({ ...prev, course: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.course)}
                    aria-describedby={errors.course ? 'err-course' : undefined}
                    className={`${inputBaseClass} ${
                      errors.course ? 'border-red-600' : 'border-[#064E3B]/20'
                    } ${isUr ? 'text-sm leading-[1.9]' : 'text-[15px]'}`}
                  >
                    <option value="">{t.admissions.fields.coursePlaceholder}</option>
                    {t.courses.items.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.name}
                      </option>
                    ))}
                  </select>
                  {errors.course && (
                    <p
                      id="err-course"
                      role="alert"
                      className="mt-1.5 text-xs text-red-700 font-medium"
                    >
                      {errors.course}
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="enquiryMessage"
                  className="flex items-center justify-between text-sm font-semibold text-[#064E3B] mb-2"
                >
                  <span>{t.admissions.fields.message}</span>
                  <span className="text-[11px] font-normal text-[#52615B]">
                    {t.admissions.optionalLabel}
                  </span>
                </label>
                <textarea
                  id="enquiryMessage"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.admissions.fields.messagePlaceholder}
                  className={`${inputBaseClass} border-[#064E3B]/20 resize-y ${
                    isUr ? 'text-sm leading-[2.05]' : 'text-[15px]'
                  }`}
                />
              </div>

              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  className={`w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-lg bg-[#064E3B] text-[#FFFDF5] hover:bg-[#0F7654] font-semibold transition-colors cursor-pointer min-h-[52px] ${
                    isUr ? 'text-base urdu-tight' : 'text-[15px]'
                  }`}
                >
                  <MessageCircle className="w-5 h-5 text-[#E7D5AB] shrink-0" aria-hidden="true" />
                  <span>{t.admissions.submitButton}</span>
                </button>
                <p className="flex items-start justify-center gap-2 text-xs text-[#52615B] text-center">
                  <Info className="w-4 h-4 text-[#866524] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t.admissions.previewNoteNotSent}</span>
                </p>
              </div>
            </form>
          ) : (
            /* Prepared Message Review Panel — never claims message is already submitted */
            <div className="space-y-6">
              <div className="space-y-2 text-center sm:text-start">
                <h3
                  className={`font-semibold text-[#064E3B] ${
                    isUr ? 'text-2xl leading-[1.8]' : 'font-serif text-3xl'
                  }`}
                >
                  {t.admissions.previewTitle}
                </h3>
                <p
                  className={`text-sm text-[#52615B] ${
                    isUr ? 'leading-[2.1]' : 'leading-relaxed'
                  }`}
                >
                  {waConfigured
                    ? t.admissions.previewConfiguredHint
                    : t.admissions.previewPlaceholderHint}
                </p>
              </div>

              <div className="rounded-xl border border-[#C6A15B]/45 bg-[#FFFDF5] p-5">
                <pre
                  className={`whitespace-pre-wrap font-sans text-[#26332E] text-sm ${
                    isUr ? 'font-[var(--font-urdu)] leading-[2.2]' : 'leading-relaxed'
                  }`}
                >
                  {preparedMessage}
                </pre>
              </div>

              <div className="rounded-lg border border-[#C6A15B]/40 bg-[#C6A15B]/10 p-4 flex items-start gap-2.5 text-xs sm:text-sm text-[#6A4E16]">
                <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.admissions.previewNoteNotSent}</span>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {waHref && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#064E3B] text-[#FFFDF5] hover:bg-[#0F7654] font-semibold transition-colors min-h-[48px] flex-1 ${
                      isUr ? 'text-sm urdu-tight' : 'text-sm'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 text-[#E7D5AB]" aria-hidden="true" />
                    <span>{t.admissions.openWhatsApp}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg font-semibold transition-colors cursor-pointer min-h-[48px] ${
                    waHref
                      ? 'border border-[#064E3B]/25 bg-white text-[#064E3B] hover:bg-[#EBF4F0]'
                      : 'bg-[#064E3B] text-[#FFFDF5] hover:bg-[#0F7654] flex-1'
                  } ${isUr ? 'text-sm urdu-tight' : 'text-sm'}`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.admissions.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.admissions.copyMessage}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setPreparedMessage(null)}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-[#064E3B]/20 bg-white text-[#26332E] hover:bg-[#FFFDF5] font-medium transition-colors cursor-pointer min-h-[48px] ${
                    isUr ? 'text-sm urdu-tight' : 'text-sm'
                  }`}
                >
                  <Edit3 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.admissions.editForm}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
