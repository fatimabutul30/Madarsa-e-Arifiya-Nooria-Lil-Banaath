import { useEffect, useState } from 'react';
import { About } from './components/About';
import { Admissions } from './components/Admissions';
import { Contact } from './components/Contact';
import { Courses } from './components/Courses';
import { Facilities } from './components/Facilities';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Timings } from './components/Timings';
import type { CourseId, Language } from './config/siteConfig';
import { translations } from './data/translations';

const LANGUAGE_STORAGE_KEY = 'madarsa_preferred_language';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'en' || saved === 'ur') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
  return 'en';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [selectedCourse, setSelectedCourse] = useState<CourseId | ''>('');

  const t = translations[language];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ur' ? 'rtl' : 'ltr';
    document.title = t.metaTitle;

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors
    }
  }, [language, t.metaTitle]);

  const handleToggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ur' : 'en'));
  };

  const handleSelectCourse = (courseId: CourseId) => {
    setSelectedCourse(courseId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF5] text-[#26332E]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#064E3B] focus:text-[#FFFDF5] focus:shadow-lg"
      >
        {language === 'ur' ? 'اصل مواد پر جائیں' : 'Skip to main content'}
      </a>

      <Header
        language={language}
        onToggleLanguage={handleToggleLanguage}
        t={t}
      />

      <main id="main-content" className="flex-1">
        <Hero language={language} t={t} />
        <About language={language} t={t} />
        <Courses
          language={language}
          t={t}
          onSelectCourse={handleSelectCourse}
        />
        <Facilities language={language} t={t} />
        <Timings language={language} t={t} />
        <Admissions
          language={language}
          t={t}
          selectedCourse={selectedCourse}
          onSelectedCourseChange={setSelectedCourse}
        />
        <Contact language={language} t={t} />
      </main>

      <Footer
        language={language}
        onToggleLanguage={handleToggleLanguage}
        onSelectCourse={handleSelectCourse}
        t={t}
      />
    </div>
  );
}
