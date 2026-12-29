import type { CourseId, Language } from '../config/siteConfig';

export interface CourseItem {
  id: CourseId;
  code: string;
  name: string;
  description: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
}

export interface ScheduleRow {
  day: string;
  timing: string;
  type: 'regular' | 'half' | 'holiday';
}

export interface TranslationContent {
  metaTitle: string;
  institutionName: string;
  nav: {
    home: string;
    about: string;
    courses: string;
    facilities: string;
    timings: string;
    admissions: string;
    contact: string;
    enquireNow: string;
    openMenu: string;
    closeMenu: string;
    switchLabel: string;
    switchAria: string;
  };
  hero: {
    eyebrowGirls: string;
    eyebrowLocation: string;
    heading: string;
    subheading: string;
    exploreCourses: string;
    enquireAdmissions: string;
    logoCaption: string;
    logoSubCaption: string;
    identityTitle: string;
    identityDesc: string;
  };
  about: {
    kicker: string;
    heading: string;
    paragraphs: string[];
    pillarsHeading: string;
    pillars: { title: string; desc: string }[];
  };
  courses: {
    kicker: string;
    heading: string;
    intro: string;
    enquireCourse: string;
    items: CourseItem[];
  };
  facilities: {
    kicker: string;
    heading: string;
    intro: string;
    items: FacilityItem[];
  };
  timings: {
    kicker: string;
    heading: string;
    intro: string;
    colDay: string;
    colHours: string;
    colStatus: string;
    statusRegular: string;
    statusHalf: string;
    statusHoliday: string;
    note: string;
    fridayNote: string;
    rows: ScheduleRow[];
  };
  gallery: {
    kicker: string;
    heading: string;
    description: string;
    frames: { label: string; caption: string }[];
    notice: string;
  };
  admissions: {
    kicker: string;
    heading: string;
    subheading: string;
    fields: {
      studentName: string;
      studentNamePlaceholder: string;
      parentName: string;
      parentNamePlaceholder: string;
      contactNumber: string;
      contactNumberPlaceholder: string;
      course: string;
      coursePlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    submitButton: string;
    requiredLabel: string;
    optionalLabel: string;
    errors: {
      studentName: string;
      parentName: string;
      contactNumber: string;
      contactNumberInvalid: string;
      course: string;
    };
    previewTitle: string;
    previewNoteNotSent: string;
    previewConfiguredHint: string;
    previewPlaceholderHint: string;
    openWhatsApp: string;
    copyMessage: string;
    copied: string;
    editForm: string;
    whatsappGreeting: string;
    whatsappFields: {
      student: string;
      parent: string;
      contact: string;
      course: string;
      message: string;
    };
    whatsappClosing: string;
  };
  contact: {
    kicker: string;
    heading: string;
    intro: string;
    institutionLabel: string;
    addressLabel: string;
    phoneTitle: string;
    phoneCta: string;
    phonePending: string;
    whatsappTitle: string;
    whatsappCta: string;
    whatsappPending: string;
    emailTitle: string;
    emailCta: string;
    emailPending: string;
    locationHeading: string;
    locationDesc: string;
    openMaps: string;
    copyAddress: string;
    addressCopied: string;
    mapDisclaimer: string;
    placeholderNotice: string;
  };
  footer: {
    description: string;
    quickLinksHeading: string;
    coursesHeading: string;
    contactHeading: string;
    scheduleHeading: string;
    scheduleLines: { label: string; value: string }[];
    rights: string;
    girlsOnlyNote: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    metaTitle:
      "Madarsa-e-Arifiya Nooria Lil Banaath | Islamic Girls' Education in Sangareddy",
    institutionName: 'Madarsa-e-Arifiya Nooria Lil Banaath',
    nav: {
      home: 'Home',
      about: 'About Us',
      courses: 'Courses',
      facilities: 'Facilities',
      timings: 'Timings',
      admissions: 'Admissions',
      contact: 'Contact Us',
      enquireNow: 'Enquire Now',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchLabel: 'اردو',
      switchAria: 'Switch language to Urdu',
    },
    hero: {
      eyebrowGirls: "Girls' Islamic Educational Institution",
      eyebrowLocation: 'Sangareddy, Telangana',
      heading: 'Empowering Girls Through Quranic Knowledge and Education',
      subheading:
        'Building a foundation of faith, knowledge and character through Islamic education and academic learning.',
      exploreCourses: 'Explore Our Courses',
      enquireAdmissions: 'Enquire About Admissions',
      logoCaption: 'Madarsa-e-Arifiya Nooria Lil Banaath',
      logoSubCaption: 'Drivers Colony · Near Arfaath Masjid · Sangareddy',
      identityTitle: 'Dedicated Exclusively to Girls',
      identityDesc:
        'A calm, respectful, and disciplined environment guided by qualified female teachers.',
    },
    about: {
      kicker: 'About Our Institution',
      heading: 'About Madarsa-e-Arifiya Nooria Lil Banaath',
      paragraphs: [
        'Madarsa-e-Arifiya Nooria Lil Banaath is a dedicated Islamic educational institution for girls located in Sangareddy, Telangana. We are committed to nurturing young minds with Quranic education, authentic Islamic knowledge, and foundational academic learning.',
        'Our approach brings together sacred learning and practical language education in a safe, clean, and disciplined setting. Guided by qualified female teachers, students are encouraged to read the Holy Quran accurately, understand essential religious teachings, and grow in manners, respect, and moral character.',
        'We believe that strong educational development for girls begins with both spiritual clarity and everyday literacy. By supporting English and Urdu alongside Quranic studies and Deeni Taleem, our institution helps parents raise confident, principled, and well-educated daughters.',
      ],
      pillarsHeading: 'Our Educational Focus',
      pillars: [
        {
          title: 'Quranic Learning',
          desc: 'Dedicated guidance in Hifz-e-Quran, Nazera reading, and Tajweed pronunciation.',
        },
        {
          title: 'Islamic Education & Deeni Taleem',
          desc: 'Essential religious teachings, daily Islamic practices, and respectful conduct.',
        },
        {
          title: 'Language Education',
          desc: 'Structured reading, writing, and comprehension in both English and Urdu.',
        },
        {
          title: 'Moral Values & Character',
          desc: 'Cultivating humility, discipline, honesty, and strong personal character.',
        },
        {
          title: 'Safe & Disciplined Environment',
          desc: 'A girls-only campus environment thoughtfully supervised by female teachers.',
        },
        {
          title: 'Educational Development of Girls',
          desc: 'Encouraging steady academic confidence alongside lifelong Islamic values.',
        },
      ],
    },
    courses: {
      kicker: 'Curriculum & Studies',
      heading: 'Our Educational Programs',
      intro:
        'Six thoughtfully structured programs balancing Quranic recitation, religious understanding, and essential language learning for girls.',
      enquireCourse: 'Enquire About Program',
      items: [
        {
          id: 'hifz',
          code: '01',
          name: 'Hifz-e-Quran',
          description:
            'Learning and memorising the Holy Quran with proper guidance and dedication.',
        },
        {
          id: 'nazera',
          code: '02',
          name: 'Nazera Quran',
          description:
            'Learning to read the Holy Quran correctly and confidently.',
        },
        {
          id: 'tajweed',
          code: '03',
          name: 'Tajweed',
          description:
            'Understanding and practising the rules of Quranic pronunciation and recitation.',
        },
        {
          id: 'english',
          code: '04',
          name: 'English',
          description:
            'Developing English language skills, reading, writing and communication abilities.',
        },
        {
          id: 'urdu',
          code: '05',
          name: 'Urdu',
          description:
            'Learning Urdu reading, writing and language comprehension.',
        },
        {
          id: 'deeni_taleem',
          code: '06',
          name: 'Deeni Taleem',
          description:
            'Learning Islamic teachings, religious knowledge, values, manners and moral principles.',
        },
      ],
    },
    facilities: {
      kicker: 'Campus Environment',
      heading: 'A Safe and Supportive Environment for Girls',
      intro:
        'Every aspect of our daily environment is arranged to ensure comfort, modesty, focus, and respectful learning for our students.',
      items: [
        {
          id: 'girls-only',
          title: 'Girls-Only Classes',
          description:
            'A dedicated educational environment exclusively for girls.',
        },
        {
          id: 'female-teachers',
          title: 'Qualified Female Teachers',
          description:
            'Learning under the guidance of qualified female teachers.',
        },
        {
          id: 'clean-classrooms',
          title: 'Clean Classrooms',
          description: 'Neat and comfortable learning spaces.',
        },
        {
          id: 'prayer-facilities',
          title: 'Prayer Facilities',
          description: 'Facilities for daily prayers.',
        },
        {
          id: 'learning-materials',
          title: 'Learning Materials',
          description:
            "Educational resources to support students' learning.",
        },
        {
          id: 'safe-environment',
          title: 'Safe and Disciplined Environment',
          description:
            'A welcoming atmosphere that encourages discipline, confidence and learning.',
        },
      ],
    },
    timings: {
      kicker: 'Weekly Schedule',
      heading: 'Our Class Schedule',
      intro:
        'Consistent daily routines help students build steady habits in Quranic recitation, academic studies, and prayer.',
      colDay: 'Day',
      colHours: 'Class Timings',
      colStatus: 'Schedule Note',
      statusRegular: 'Regular Full Day',
      statusHalf: 'Half Day',
      statusHoliday: 'Weekly Holiday',
      note: 'Exact Friday dismissal timings are communicated directly to parents by the administration.',
      fridayNote: 'Regular instruction operates Monday to Thursday and Saturday.',
      rows: [
        { day: 'Monday', timing: '9:00 AM – 4:00 PM', type: 'regular' },
        { day: 'Tuesday', timing: '9:00 AM – 4:00 PM', type: 'regular' },
        { day: 'Wednesday', timing: '9:00 AM – 4:00 PM', type: 'regular' },
        { day: 'Thursday', timing: '9:00 AM – 4:00 PM', type: 'regular' },
        { day: 'Friday', timing: 'Half Day', type: 'half' },
        { day: 'Saturday', timing: '9:00 AM – 4:00 PM', type: 'regular' },
        { day: 'Sunday', timing: 'Holiday', type: 'holiday' },
      ],
    },
    gallery: {
      kicker: 'Institution Gallery',
      heading: 'Authentic Photographs — Coming Soon',
      description:
        'In keeping with our commitment to authenticity, this space is reserved strictly for verified photographs of Madarsa-e-Arifiya Nooria Lil Banaath to be shared directly by the administration.',
      frames: [
        {
          label: 'Classrooms & Study Spaces',
          caption: 'Reserved for authentic institution photographs',
        },
        {
          label: 'Prayer & Reflection Area',
          caption: 'Reserved for authentic institution photographs',
        },
        {
          label: 'Learning Resources & Activities',
          caption: 'Reserved for authentic institution photographs',
        },
      ],
      notice: 'No stock or generated photographs are used on this website.',
    },
    admissions: {
      kicker: 'Admissions Enquiry',
      heading: 'Give Your Daughter the Gift of Knowledge',
      subheading:
        'Interested in enrolling your daughter? Contact us to learn more about our educational programs and admission process.',
      fields: {
        studentName: 'Student Name',
        studentNamePlaceholder: "Enter the student's full name",
        parentName: 'Parent / Guardian Name',
        parentNamePlaceholder: "Enter parent or guardian's full name",
        contactNumber: 'Contact Number',
        contactNumberPlaceholder: 'Enter mobile or contact number',
        course: 'Course Interested In',
        coursePlaceholder: 'Select an educational program',
        message: 'Message',
        messagePlaceholder:
          'Share student age, prior reading level, or any questions for our administration',
      },
      submitButton: 'Submit Enquiry Through WhatsApp',
      requiredLabel: 'Required',
      optionalLabel: 'Optional',
      errors: {
        studentName: 'Please enter the student name.',
        parentName: 'Please enter the parent or guardian name.',
        contactNumber: 'Please enter a contact number.',
        contactNumberInvalid: 'Please enter a valid phone number (at least 8 digits).',
        course: 'Please select a course of interest.',
      },
      previewTitle: 'Your WhatsApp Enquiry Is Ready',
      previewNoteNotSent:
        'Please note: Your enquiry has not been submitted yet. It is only sent once you press Send inside WhatsApp.',
      previewConfiguredHint:
        'Review your details below and open WhatsApp to send this message directly to our administration.',
      previewPlaceholderHint:
        'The official WhatsApp number is not yet configured on this website. Please copy your prepared enquiry below and share it with the administration once the contact number is published.',
      openWhatsApp: 'Open WhatsApp to Send',
      copyMessage: 'Copy Enquiry Message',
      copied: 'Copied to Clipboard',
      editForm: 'Edit Details',
      whatsappGreeting:
        'Assalamu Alaikum, I would like to submit an admission enquiry for Madarsa-e-Arifiya Nooria Lil Banaath.',
      whatsappFields: {
        student: 'Student Name',
        parent: 'Parent / Guardian Name',
        contact: 'Contact Number',
        course: 'Course Interested In',
        message: 'Message',
      },
      whatsappClosing: 'Please share the admission details and next steps. JazakAllah Khair.',
    },
    contact: {
      kicker: 'Contact Administration',
      heading: 'Get in Touch With Us',
      intro:
        'Parents and guardians are welcome to reach out to learn more about our programs, timings, and admission guidelines.',
      institutionLabel: 'Institution',
      addressLabel: 'Address',
      phoneTitle: 'Phone',
      phoneCta: 'Call Now',
      phonePending: 'Number to be added by administration',
      whatsappTitle: 'WhatsApp',
      whatsappCta: 'Message on WhatsApp',
      whatsappPending: 'WhatsApp number to be added by administration',
      emailTitle: 'Email',
      emailCta: 'Send Email',
      emailPending: 'Email address to be added by administration',
      locationHeading: 'Visit Our Location',
      locationDesc:
        'Use the exact institutional address below to find directions via Google Maps.',
      openMaps: 'Open in Google Maps',
      copyAddress: 'Copy Address',
      addressCopied: 'Address Copied',
      mapDisclaimer:
        'Location link searches the exact street address without estimated coordinates.',
      placeholderNotice:
        'Official phone, WhatsApp, and email placeholders are awaiting confirmation by the institution administration.',
    },
    footer: {
      description:
        "An Islamic girls' educational institution in Sangareddy, Telangana dedicated to Quranic learning, religious values, and foundational language education in a safe and disciplined environment.",
      quickLinksHeading: 'Quick Links',
      coursesHeading: 'Our Courses',
      contactHeading: 'Contact & Address',
      scheduleHeading: 'Class Timings',
      scheduleLines: [
        { label: 'Mon – Thu & Sat', value: '9:00 AM – 4:00 PM' },
        { label: 'Friday', value: 'Half Day' },
        { label: 'Sunday', value: 'Holiday' },
      ],
      rights: 'All rights reserved.',
      girlsOnlyNote: "Dedicated Girls' Educational Institution · Sangareddy, Telangana",
    },
  },
  ur: {
    metaTitle: 'مدرسہ عارفیہ نوریہ للبنات | سنگاریڈی، تلنگانہ میں طالبات کی دینی و عصری تعلیم',
    institutionName: 'مدرسہ عارفیہ نوریہ للبنات',
    nav: {
      home: 'صفحہ اول',
      about: 'تعارف',
      courses: 'کورسز',
      facilities: 'سہولیات',
      timings: 'اوقاتِ کار',
      admissions: 'داخلے',
      contact: 'رابطہ',
      enquireNow: 'داخلہ انکوائری',
      openMenu: 'مینیو کھولیں',
      closeMenu: 'مینیو بند کریں',
      switchLabel: 'English',
      switchAria: 'زبان انگریزی میں تبدیل کریں',
    },
    hero: {
      eyebrowGirls: 'طالبات کا اسلامی تعلیمی ادارہ',
      eyebrowLocation: 'سنگاریڈی، تلنگانہ',
      heading: 'قرآنی علم اور تعلیم کے ذریعے طالبات کی تعمیر و ترقی',
      subheading:
        'اسلامی تعلیم اور عصری آموزش کے ذریعے ایمان، علم اور بلند کردار کی مضبوط بنیاد فراہم کرنا۔',
      exploreCourses: 'ہمارے کورسز دیکھیں',
      enquireAdmissions: 'داخلے کے لیے رابطہ کریں',
      logoCaption: 'مدرسہ عارفیہ نوریہ للبنات',
      logoSubCaption: 'ڈرائیورز کالونی · نزد عرفات مسجد · سنگاریڈی',
      identityTitle: 'صرف طالبات کے لیے مخصوص ادارہ',
      identityDesc:
        'تجربہ کار اور باصلاحیت معلمات کی زیرِ نگرانی پُرسکون، باوقار اور منظم تعلیمی ماحول۔',
    },
    about: {
      kicker: 'ہمارے ادارے کے بارے میں',
      heading: 'مدرسہ عارفیہ نوریہ للبنات کا تعارف',
      paragraphs: [
        'مدرسہ عارفیہ نوریہ للبنات سنگاریڈی، تلنگانہ میں قائم طالبات کے لیے ایک مخصوص اسلامی تعلیمی ادارہ ہے۔ ہمارا مقصد بچیوں کو قرآنی تعلیم، مستند دینی علم اور بنیادی عصری تعلیم سے آراستہ کرنا ہے۔',
        'ہمارے تعلیمی نظام میں مقدس دینی علوم اور ضروری لسانی تعلیم کو ایک محفوظ، صاف ستھرے اور منظم ماحول میں یکجا کیا گیا ہے۔ باصلاحیت معلمات کی رہنمائی میں طالبات قرآن کریم کی درست تلاوت، بنیادی دینی احکام اور حسنِ اخلاق و آداب سیکھتی ہیں۔',
        'ہم اس بات پر یقین رکھتے ہیں کہ طالبات کی بہتر تعلیمی نشوونما دینی بصیرت اور زبان دانی دونوں کے ساتھ جڑی ہے۔ قرآنی علوم اور دینی تعلیم کے ساتھ انگریزی اور اردو کی تعلیم دے کر ہم والدین کے ساتھ مل کر بااعتماد، بااخلاق اور تعلیم یافتہ بیٹیوں کی تربیت میں اپنا کردار ادا کرتے ہیں۔',
      ],
      pillarsHeading: 'ہمارے تعلیمی مقاصد',
      pillars: [
        {
          title: 'قرآنی تعلیم',
          desc: 'حفظِ قرآن، ناظرہ قرآن اور تجوید کی مکمل توجہ اور رہنمائی کے ساتھ تعلیم۔',
        },
        {
          title: 'اسلامی تعلیم اور دینی تربیت',
          desc: 'بنیادی دینی عقائد، روزمرہ اسلامی آداب اور دینی معلومات کی تدریس۔',
        },
        {
          title: 'زبانوں کی تعلیم',
          desc: 'انگریزی اور اردو پڑھنے، لکھنے اور فہم کی منظم تربیت۔',
        },
        {
          title: 'اخلاقی اقدار اور کردار سازی',
          desc: 'عاجزی، نظم و ضبط، دیانت داری اور اعلیٰ اخلاقی صفات کا فروغ۔',
        },
        {
          title: 'محفوظ اور منظم ماحول',
          desc: 'معلمات کی زیرِ نگرانی صرف طالبات کے لیے مخصوص باحیا تعلیمی فضا۔',
        },
        {
          title: 'طالبات کی تعلیمی ترقی',
          desc: 'مستقل اسلامی اقدار کے ساتھ بچیوں میں تعلیمی اعتماد اور صلاحیتوں کی نشوونما۔',
        },
      ],
    },
    courses: {
      kicker: 'نصاب اور تعلیم',
      heading: 'ہمارے تعلیمی پروگرام',
      intro:
        'طالبات کے لیے چھ منظم تعلیمی پروگرام جو قرآنی تلاوت، دینی شعور اور بنیادی زبانوں کی مہارت کو متوازن انداز میں پیش کرتے ہیں۔',
      enquireCourse: 'اس کورس کے بارے میں دریافت کریں',
      items: [
        {
          id: 'hifz',
          code: '01',
          name: 'حفظِ قرآن',
          description:
            'مناسب رہنمائی، محنت اور استقامت کے ساتھ قرآن کریم یاد کرنے اور حفظ کرنے کا اہتمام۔',
        },
        {
          id: 'nazera',
          code: '02',
          name: 'ناظرہ قرآن',
          description:
            'قرآن کریم کو درست ادائیگی اور خود اعتمادی کے ساتھ پڑھنا سیکھنا۔',
        },
        {
          id: 'tajweed',
          code: '03',
          name: 'تجوید',
          description:
            'قرآنی تلفظ، مخارج اور تلاوت کے قواعد کو سمجھنا اور ان کی عملی مشق۔',
        },
        {
          id: 'english',
          code: '04',
          name: 'انگریزی',
          description:
            'انگریزی زبان کی مہارت، پڑھنے، لکھنے اور بات چیت کی صلاحیتوں میں اضافہ۔',
        },
        {
          id: 'urdu',
          code: '05',
          name: 'اردو',
          description:
            'اردو پڑھنے، لکھنے اور زبان کے فہم و ادراک کی باقاعدہ تعلیم۔',
        },
        {
          id: 'deeni_taleem',
          code: '06',
          name: 'دینی تعلیم',
          description:
            'اسلامی تعلیمات، دینی معلومات، اقدار، آداب اور اخلاقی اصولوں کی تعلیم و تربیت۔',
        },
      ],
    },
    facilities: {
      kicker: 'ادارے کا ماحول',
      heading: 'طالبات کے لیے محفوظ اور معاون ماحول',
      intro:
        'ہمارے روزمرہ تعلیمی ماحول کا ہر پہلو طالبات کے آرام، حیا، توجہ اور باوقار تعلیم کے مطابق ترتیب دیا گیا ہے۔',
      items: [
        {
          id: 'girls-only',
          title: 'صرف طالبات کی جماعتیں',
          description: 'بچیوں اور طالبات کے لیے مکمل طور پر مخصوص تعلیمی ماحول۔',
        },
        {
          id: 'female-teachers',
          title: 'باصلاحیت معلمات',
          description: 'اہل اور تربیت یافتہ خواتین اساتذہ کی زیرِ نگرانی تعلیم و تربیت۔',
        },
        {
          id: 'clean-classrooms',
          title: 'صاف ستھرے کمرۂ جماعت',
          description: 'پڑھائی کے لیے صاف، خوشگوار اور آرام دہ کمرۂ جماعت۔',
        },
        {
          id: 'prayer-facilities',
          title: 'نماز کی سہولیات',
          description: 'روزمرہ نمازوں کی ادائیگی کے لیے مناسب انتظام اور سہولت۔',
        },
        {
          id: 'learning-materials',
          title: 'تعلیمی مواد',
          description: 'طالبات کی سیکھنے میں معاونت کے لیے مناسب تعلیمی وسائل اور کتب۔',
        },
        {
          id: 'safe-environment',
          title: 'محفوظ اور منظم ماحول',
          description: 'خوش آئند تعلیمی فضا جو نظم و ضبط، اعتماد اور علم کے شوق کو پروان چڑھاتی ہے۔',
        },
      ],
    },
    timings: {
      kicker: 'ہفتہ وار نظام الاوقات',
      heading: 'ہمارے اوقاتِ تعلیم',
      intro:
        'مستقل روزمرہ اوقاتِ کار طالبات میں قرآن خوانی، تعلیمی محنت اور نماز کی پابندی کی بہتر عادت پیدا کرتے ہیں۔',
      colDay: 'دن',
      colHours: 'اوقاتِ تعلیم',
      colStatus: 'تفصیل',
      statusRegular: 'مکمل تعلیمی دن',
      statusHalf: 'آدھا دن',
      statusHoliday: 'ہفتہ وار تعطیل',
      note: 'جمعہ کے روز چھٹی کا درست وقت انتظامیہ کی جانب سے والدین کو براہِ راست مطلع کیا جاتا ہے۔',
      fridayNote: 'پیر تا جمعرات اور ہفتہ معمول کے مطابق مکمل تدریسی دن ہیں۔',
      rows: [
        { day: 'پیر', timing: '9:00 AM – 4:00 PM', type: 'regular' },
        { day: 'منگل', timing: '9:00 AM – 4:00 PM', type: 'regular' },
        { day: 'بدھ', timing: '9:00 AM – 4:00 PM', type: 'regular' },
        { day: 'جمعرات', timing: '9:00 AM – 4:00 PM', type: 'regular' },
        { day: 'جمعہ', timing: 'آدھا دن', type: 'half' },
        { day: 'ہفتہ', timing: '9:00 AM – 4:00 PM', type: 'regular' },
        { day: 'اتوار', timing: 'تعطیل', type: 'holiday' },
      ],
    },
    gallery: {
      kicker: 'ادارے کی تصاویر',
      heading: 'اصل تصاویر — جلد شامل کی جائیں گی',
      description:
        'صداقت اور شفافیت کے تقاضے کے مطابق یہ حصہ صرف مدرسہ عارفیہ نوریہ للبنات کی مستند اور اصل تصاویر کے لیے مخصوص رکھا گیا ہے، جو انتظامیہ کی جانب سے بعد میں شامل کی جائیں گی۔',
      frames: [
        {
          label: 'کمرۂ جماعت اور تعلیمی حصے',
          caption: 'ادارے کی اصل تصاویر کے لیے مخصوص',
        },
        {
          label: 'نماز اور عبادت کا حصہ',
          caption: 'ادارے کی اصل تصاویر کے لیے مخصوص',
        },
        {
          label: 'تعلیمی وسائل اور سرگرمیاں',
          caption: 'ادارے کی اصل تصاویر کے لیے مخصوص',
        },
      ],
      notice: 'اس ویب سائٹ پر کوئی فرضی یا مصنوعی تصاویر استعمال نہیں کی گئی ہیں۔',
    },
    admissions: {
      kicker: 'داخلہ انکوائری',
      heading: 'اپنی بیٹی کو علم کا قیمتی تحفہ دیں',
      subheading:
        'اپنی بیٹی کے داخلے میں دلچسپی رکھتے ہیں؟ ہمارے تعلیمی پروگرام اور داخلہ کے طریقہ کار کے بارے میں مزید معلومات کے لیے ہم سے رابطہ کریں۔',
      fields: {
        studentName: 'طالبہ کا نام',
        studentNamePlaceholder: 'طالبہ کا مکمل نام درج کریں',
        parentName: 'والد / سرپرست کا نام',
        parentNamePlaceholder: 'والد یا سرپرست کا مکمل نام درج کریں',
        contactNumber: 'رابطہ نمبر',
        contactNumberPlaceholder: 'موبائل یا رابطہ نمبر درج کریں',
        course: 'مطلوبہ کورس',
        coursePlaceholder: 'تعلیمی پروگرام منتخب کریں',
        message: 'پیغام',
        messagePlaceholder:
          'طالبہ کی عمر، موجودہ تعلیمی معیار یا انتظامیہ سے اپنا کوئی سوال تحریر کریں',
      },
      submitButton: 'واٹس ایپ کے ذریعے انکوائری بھیجیں',
      requiredLabel: 'لازمی',
      optionalLabel: 'اختیاری',
      errors: {
        studentName: 'براہ کرم طالبہ کا نام درج کریں۔',
        parentName: 'براہ کرم والد یا سرپرست کا نام درج کریں۔',
        contactNumber: 'براہ کرم رابطہ نمبر درج کریں۔',
        contactNumberInvalid: 'براہ کرم درست فون نمبر درج کریں (کم از کم 8 ہندسے)۔',
        course: 'براہ کرم مطلوبہ کورس منتخب کریں۔',
      },
      previewTitle: 'آپ کی واٹس ایپ انکوائری تیار ہے',
      previewNoteNotSent:
        'براہ کرم نوٹ کریں: آپ کی انکوائری ابھی ارسال نہیں ہوئی ہے۔ یہ صرف اس وقت موصول ہوگی جب آپ واٹس ایپ میں ارسال (Send) بٹن دبائیں گے۔',
      previewConfiguredHint:
        'نیچے اپنی تفصیلات ملاحظہ فرمائیں اور واٹس ایپ کھول کر براہِ راست انتظامیہ کو پیغام ارسال کریں۔',
      previewPlaceholderHint:
        'اس ویب سائٹ پر سرکاری واٹس ایپ نمبر ابھی شامل نہیں کیا گیا ہے۔ براہ کرم تیار شدہ پیغام کاپی کر لیں اور نمبر شائع ہونے پر انتظامیہ کو ارسال کریں۔',
      openWhatsApp: 'واٹس ایپ کھول کر بھیجیں',
      copyMessage: 'پیغام کاپی کریں',
      copied: 'کاپی ہو گیا',
      editForm: 'تفصیلات تبدیل کریں',
      whatsappGreeting:
        'السلام علیکم، میں مدرسہ عارفیہ نوریہ للبنات میں داخلے سے متعلق انکوائری کرنا چاہتا/چاہتی ہوں۔',
      whatsappFields: {
        student: 'طالبہ کا نام',
        parent: 'والد / سرپرست کا نام',
        contact: 'رابطہ نمبر',
        course: 'مطلوبہ کورس',
        message: 'پیغام',
      },
      whatsappClosing:
        'براہ کرم داخلے کی تفصیلات اور اگلے مراحل سے آگاہ فرمائیں۔ جزاک اللہ خیر۔',
    },
    contact: {
      kicker: 'انتظامیہ سے رابطہ',
      heading: 'ہم سے رابطہ کریں',
      intro:
        'والدین اور سرپرست ہمارے تعلیمی پروگرام، اوقاتِ کار اور داخلے کے رہنما اصول جاننے کے لیے ہم سے رابطہ کر سکتے ہیں۔',
      institutionLabel: 'ادارہ',
      addressLabel: 'پتہ',
      phoneTitle: 'فون',
      phoneCta: 'ابھی کال کریں',
      phonePending: 'فون نمبر انتظامیہ کی جانب سے شامل کیا جائے گا',
      whatsappTitle: 'واٹس ایپ',
      whatsappCta: 'واٹس ایپ پر پیغام بھیجیں',
      whatsappPending: 'واٹس ایپ نمبر انتظامیہ کی جانب سے شامل کیا جائے گا',
      emailTitle: 'ای میل',
      emailCta: 'ای میل بھیجیں',
      emailPending: 'ای میل پتہ انتظامیہ کی جانب سے شامل کیا جائے گا',
      locationHeading: 'ہمارا پتہ اور مقام',
      locationDesc:
        'گوگل میپس پر راستہ تلاش کرنے کے لیے نیچے دیا گیا درست پتہ استعمال کریں۔',
      openMaps: 'گوگل میپس میں کھولیں',
      copyAddress: 'پتہ کاپی کریں',
      addressCopied: 'پتہ کاپی ہو گیا',
      mapDisclaimer:
        'مقام کا ربط بغیر فرضی نقاط کے براہِ راست درست پتہ تلاش کرتا ہے۔',
      placeholderNotice:
        'فون، واٹس ایپ اور ای میل کی تفصیلات انتظامیہ کی تصدیق کے بعد شامل کی جائیں گی۔',
    },
    footer: {
      description:
        'سنگاریڈی، تلنگانہ میں طالبات کا اسلامی تعلیمی ادارہ جو محفوظ اور منظم ماحول میں قرآنی تعلیم، دینی اقدار اور بنیادی زبانوں کی تدریس کے لیے وقف ہے۔',
      quickLinksHeading: 'اہم روابط',
      coursesHeading: 'ہمارے کورسز',
      contactHeading: 'رابطہ اور پتہ',
      scheduleHeading: 'اوقاتِ تعلیم',
      scheduleLines: [
        { label: 'پیر تا جمعرات اور ہفتہ', value: '9:00 AM – 4:00 PM' },
        { label: 'جمعہ', value: 'آدھا دن' },
        { label: 'اتوار', value: 'تعطیل' },
      ],
      rights: 'جملہ حقوق محفوظ ہیں۔',
      girlsOnlyNote: 'طالبات کا مخصوص تعلیمی ادارہ · سنگاریڈی، تلنگانہ',
    },
  },
};
