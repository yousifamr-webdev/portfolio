import type { Language } from "../context/LanguageContext";
import type { Localized } from "./i18n";
import type { BuildPlatform, ProjectCategory } from "./portfolioData";

/* eslint-disable no-unused-vars */
export interface HomepageUiCopy {
  intro: {
    sectionAriaLabel: string;
    skipLabel: string;
    question: string;
    potentialClient: string;
    recruiter: string;
    justCurious: string;
  };
  navbar: {
    navAriaLabel: string;
    homeAriaLabel: string;
    modePrefix: string;
    viewingAsPrefix: string;
    switchView: string;
    switchPersonaAriaLabel: string;
    changeLabel: string;
    personaLabels: {
      recruiter: string;
      client: string;
      curious: string;
    };
    switchToLightTheme: string;
    switchToDarkTheme: string;
    openMenuAriaLabel: string;
    closeMenuAriaLabel: string;
  };
  referralBanner: {
    appliedLabel: string;
    offSuffix: string;
    claimLabel: string;
    dismissAriaLabel: string;
    bannerAriaLabel: (code: string, percent: number) => string;
  };
  clientHero: {
    featuredDelivery: string;
    portraitAlt: string;
  };
  recruiterHero: {
    downloadResume: string;
    viewProjects: string;
    letsTalk: string;
    coreStack: string;
    asideAriaLabel: string;
    portraitAlt: string;
  };
  projects: {
    eyebrow: string;
    heading: string;
    filterAriaLabel: string;
    filterLabels: Record<"All" | ProjectCategory, string>;
    buildPlatformLabels: Record<BuildPlatform, string>;
    openGalleryAriaLabel: (title: string) => string;
    imageSingular: string;
    imagePlural: string;
    caseStudyCta: string;
    liveDemoCta: string;
    sourceCta: string;
  };
  galleryModal: {
    dialogAriaLabel: (title: string) => string;
    closeAriaLabel: string;
    screenshotAlt: (title: string, index: number) => string;
    thumbnailAlt: (title: string, index: number) => string;
    viewScreenshotAriaLabel: (title: string, index: number) => string;
    zoomLevelAriaLabel: string;
    resetZoomAriaLabel: string;
    zoomAtAriaLabel: (percent: number) => string;
    previousImageAriaLabel: string;
    nextImageAriaLabel: string;
    paginationAriaLabel: string;
    goToImageAriaLabel: (index: number) => string;
  };
  experience: {
    eyebrow: string;
    heading: string;
  };
  techStack: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    categoryLabels: Record<
      "Frontend" | "Backend" | "Databases" | "Dev Tools/Cloud",
      string
    >;
  };
  clientServices: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    quoteCta: string;
  };
  clientProcess: {
    eyebrow: string;
    heading: string;
    footnote: string;
  };
  contact: {
    eyebrow: string;
    responseTimeLabel: string;
    responseTimeValue: string;
    locationLine: string;
    copyEmailCta: string;
    emailCopiedCta: string;
    copyEmailShort: string;
    callDirectlyCta: string;
    whatsappCta: string;
    successTitle: string;
    successBody: string;
    sendAnotherCta: string;
    inquiringAbout: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    referralOffLabel: (percent: number) => string;
    removeReferralAriaLabel: string;
    referralPlaceholder: string;
    referralAriaLabel: string;
    applyReferralCta: string;
    closeReferralAriaLabel: string;
    haveReferralCta: string;
    invalidReferralError: string;
    referralNetworkError: string;
    errorHeading: string;
    errorUnavailable: string;
    errorDeliveryFailed: string;
    errorNetwork: string;
    retryCta: string;
    openEmailClientCta: string;
    sendingCta: string;
    sendMessageCta: string;
    dispatchNote: string;
  };
  footer: {
    exploreHeading: string;
    engineeringHeading: string;
    connectHeading: string;
    footerNavAriaLabel: string;
    viewSourceCode: string;
    builtWith: string;
    copyEmailAriaLabel: string;
    copyLabel: string;
    copiedLabel: string;
    rightsReserved: string;
    backToTop: string;
  };
}
/* eslint-enable no-unused-vars */

export const homepageUiCopy: Localized<HomepageUiCopy> = {
  en: {
    intro: {
      sectionAriaLabel: "Welcome screen",
      skipLabel: "Skip →",
      question: "Who is visiting?",
      potentialClient: "Potential client",
      recruiter: "Recruiter",
      justCurious: "Just curious",
    },
    navbar: {
      navAriaLabel: "Primary navigation",
      homeAriaLabel: "Yousif Amr — Home",
      modePrefix: "Mode:",
      viewingAsPrefix: "Viewing as:",
      switchView: "Switch View",
      switchPersonaAriaLabel: "Switch persona view",
      changeLabel: "Change",
      personaLabels: {
        recruiter: "Recruiter",
        client: "Client",
        curious: "Curious",
      },
      switchToLightTheme: "Switch to light theme",
      switchToDarkTheme: "Switch to dark theme",
      openMenuAriaLabel: "Open navigation menu",
      closeMenuAriaLabel: "Close navigation menu",
    },
    referralBanner: {
      appliedLabel: "Referral applied",
      offSuffix: "your first project",
      claimLabel: "Claim",
      dismissAriaLabel: "Dismiss referral banner",
      bannerAriaLabel: (code, percent) =>
        `Referral applied (${code}): ${percent}% off your first project. Jump to contact section to claim.`,
    },
    clientHero: {
      featuredDelivery: "Featured Delivery",
      portraitAlt: "Yousif Amr, Web Developer",
    },
    recruiterHero: {
      downloadResume: "Download Resume",
      viewProjects: "View Projects",
      letsTalk: "Let's Talk",
      coreStack: "Core Stack",
      asideAriaLabel: "Professional profile and technical focus",
      portraitAlt: "Yousif Amr, Full-Stack Software Engineer",
    },
    projects: {
      eyebrow: "Selected Work",
      heading: "Projects with a point of view.",
      filterAriaLabel: "Filter projects",
      filterLabels: {
        All: "All",
        "Full-Stack": "Full-Stack",
        Backend: "Backend",
        Frontend: "Frontend",
        Databases: "Databases",
        "Dev Tools/Cloud": "Dev Tools/Cloud",
      },
      buildPlatformLabels: {
        "Custom Code": "Custom Code",
        Shopify: "Shopify",
        WordPress: "WordPress",
        Salla: "Salla",
      },
      openGalleryAriaLabel: (title) => `Open ${title} image gallery`,
      imageSingular: "Image",
      imagePlural: "Images",
      caseStudyCta: "Case Study",
      liveDemoCta: "Live Demo",
      sourceCta: "Source",
    },
    galleryModal: {
      dialogAriaLabel: (title) => `${title} image gallery`,
      closeAriaLabel: "Close gallery",
      screenshotAlt: (title, index) => `${title} screenshot ${index}`,
      thumbnailAlt: (title, index) => `${title} thumbnail ${index}`,
      viewScreenshotAriaLabel: (title, index) =>
        `View screenshot ${index} of ${title}`,
      zoomLevelAriaLabel: "Zoom level",
      resetZoomAriaLabel: "Reset zoom to 100%",
      zoomAtAriaLabel: (percent) => `Zoom is at ${percent}%`,
      previousImageAriaLabel: "Previous image",
      nextImageAriaLabel: "Next image",
      paginationAriaLabel: "Image pagination",
      goToImageAriaLabel: (index) => `Go to image ${index}`,
    },
    experience: {
      eyebrow: "Track Record",
      heading: "The work behind the work.",
    },
    techStack: {
      eyebrow: "Toolkit & Architecture",
      heading: "A stack that stays useful.",
      subtitle:
        "Modern technologies selected for type safety, maintainable architecture, and fast execution across the full lifecycle.",
      categoryLabels: {
        Frontend: "Frontend",
        Backend: "Backend",
        Databases: "Databases",
        "Dev Tools/Cloud": "Dev Tools/Cloud",
      },
    },
    clientServices: {
      eyebrow: "What I Build",
      heading: "Tailored for your business.",
      subtitle:
        "Clear scope, zero technical jargon, and built to grow with your customers.",
      quoteCta: "Request a quote",
    },
    clientProcess: {
      eyebrow: "How We Work",
      heading: "Simple, transparent delivery.",
      footnote:
        "Flexible milestone payments (50/50 or 30/40/30) and optional add-ons—like bilingual EN/AR support or monthly care—are tailored to your project.",
    },
    contact: {
      eyebrow: "Start a conversation",
      responseTimeLabel: "Availability:",
      responseTimeValue:
        "Currently unavailable for new projects — responses may be delayed",
      locationLine: "Cairo (UTC+2) · Remote worldwide",
      copyEmailCta: "Copy Email Address",
      emailCopiedCta: "Email Copied!",
      copyEmailShort: "Copy Email",
      callDirectlyCta: "Call Directly",
      whatsappCta: "WhatsApp",
      successTitle: "Message Dispatched!",
      successBody:
        "Thank you for reaching out. Your note has been delivered directly to my inbox — I'm currently unavailable for new projects, so responses may be delayed.",
      sendAnotherCta: "Send Another Note",
      inquiringAbout: "I'm inquiring about",
      nameLabel: "Your Name",
      namePlaceholder: "Jane Doe",
      emailLabel: "Your Email",
      emailPlaceholder: "jane@company.com",
      referralOffLabel: (percent) => `${percent}% off`,
      removeReferralAriaLabel: "Remove referral code",
      referralPlaceholder: "Enter referral code",
      referralAriaLabel: "Referral code",
      applyReferralCta: "Apply",
      closeReferralAriaLabel: "Close referral code input",
      haveReferralCta: "Have a referral code?",
      invalidReferralError:
        "That referral code isn't recognized. Double-check the code you received.",
      referralNetworkError:
        "Couldn't verify that code right now. Please check your connection and try again.",
      errorHeading: "Couldn't send message",
      errorUnavailable:
        "Direct form delivery is temporarily unavailable. You can retry or reach out directly using one of the options below.",
      errorDeliveryFailed:
        "Your message couldn't be delivered right now. Please retry or use one of the direct contact options below.",
      errorNetwork:
        "We couldn't reach the delivery service. Your message is still here — retry or use a direct option below.",
      retryCta: "Retry",
      openEmailClientCta: "Open Email Client",
      sendingCta: "Sending message...",
      sendMessageCta: "Send Message",
      dispatchNote: "Direct inbox dispatch. No spam, immediate confirmation.",
    },
    footer: {
      exploreHeading: "Explore",
      engineeringHeading: "Engineering",
      connectHeading: "Connect",
      footerNavAriaLabel: "Footer navigation",
      viewSourceCode: "View Source Code",
      builtWith: "Built With",
      copyEmailAriaLabel: "Copy email address",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      rightsReserved: "All rights reserved.",
      backToTop: "Back to Top",
    },
  },
  ar: {
    intro: {
      sectionAriaLabel: "شاشة الترحيب",
      skipLabel: "تخطي ←",
      question: "مين بيزورنا النهارده؟",
      potentialClient: "عميل محتمل",
      recruiter: "مسؤول توظيف",
      justCurious: "بتفرج بس",
    },
    navbar: {
      navAriaLabel: "القائمة الرئيسية",
      homeAriaLabel: "يوسف عمرو — الرئيسية",
      modePrefix: "الوضع:",
      viewingAsPrefix: "بتتصفح كـ:",
      switchView: "غيّر الوضع",
      switchPersonaAriaLabel: "تغيير وضع العرض",
      changeLabel: "تغيير",
      personaLabels: {
        recruiter: "توظيف",
        client: "عميل",
        curious: "بتفرج بس",
      },
      switchToLightTheme: "التبديل للوضع الفاتح",
      switchToDarkTheme: "التبديل للوضع الداكن",
      openMenuAriaLabel: "افتح القائمة",
      closeMenuAriaLabel: "اقفل القائمة",
    },
    referralBanner: {
      appliedLabel: "كود الخصم شغال",
      offSuffix: "على أول مشروع ليك",
      claimLabel: "استفد بالخصم",
      dismissAriaLabel: "إخفاء شريط الخصم",
      bannerAriaLabel: (code, percent) =>
        `كود الخصم (${code}) شغال: خصم ${percent}% على أول مشروع ليك. اضغط للتواصل.`,
    },
    clientHero: {
      featuredDelivery: "مشروع مميز",
      portraitAlt: "يوسف عمرو، مطور مواقع",
    },
    recruiterHero: {
      downloadResume: "حمّل الـ CV",
      viewProjects: "شوف المشاريع",
      letsTalk: "تواصل معايا",
      coreStack: "التقنيات الأساسية",
      asideAriaLabel: "الملف المهني والتخصص التقني",
      portraitAlt: "يوسف عمرو، مهندس برمجيات Full-Stack",
    },
    projects: {
      eyebrow: "مختارات من شغلي",
      heading: "مشاريع معمولة بـ دماغ وتفاصيل.",
      filterAriaLabel: "تصفية المشاريع",
      filterLabels: {
        All: "الكل",
        "Full-Stack": "Full-Stack",
        Backend: "Backend",
        Frontend: "Frontend",
        Databases: "قواعد البيانات",
        "Dev Tools/Cloud": "أدوات و Cloud",
      },
      buildPlatformLabels: {
        "Custom Code": "برمجة خاصة",
        Shopify: "Shopify",
        WordPress: "WordPress",
        Salla: "سلة",
      },
      openGalleryAriaLabel: (title) => `افتح معرض صور ${title}`,
      imageSingular: "صورة",
      imagePlural: "صور",
      caseStudyCta: "دراسة الحالة",
      liveDemoCta: "شوف الموقع",
      sourceCta: "الكود",
    },
    galleryModal: {
      dialogAriaLabel: (title) => `معرض صور ${title}`,
      closeAriaLabel: "اقفل المعرض",
      screenshotAlt: (title, index) => `صورة ${index} لمشروع ${title}`,
      thumbnailAlt: (title, index) => `مصغرة ${index} لمشروع ${title}`,
      viewScreenshotAriaLabel: (title, index) =>
        `عرض الصورة ${index} من ${title}`,
      zoomLevelAriaLabel: "مستوى التكبير",
      resetZoomAriaLabel: "إرجاع التكبير إلى 100%",
      zoomAtAriaLabel: (percent) => `التكبير عند ${percent}%`,
      previousImageAriaLabel: "الصورة اللي قبلها",
      nextImageAriaLabel: "الصورة اللي بعدها",
      paginationAriaLabel: "التنقل بين الصور",
      goToImageAriaLabel: (index) => `روح للصورة ${index}`,
    },
    experience: {
      eyebrow: "مشواري وخبرتي",
      heading: "الشغل اللي ورا الشغل.",
    },
    techStack: {
      eyebrow: "الأدوات والتقنيات",
      heading: "أدوات عملية بتكمل معاك.",
      subtitle:
        "تقنيات حديثة مختارة بعناية عشان الكود يفضل آمن، سهل الصيانة، وسريع في التنفيذ من أول فكرة لحد الإطلاق.",
      categoryLabels: {
        Frontend: "Frontend",
        Backend: "Backend",
        Databases: "Databases",
        "Dev Tools/Cloud": "Dev Tools / Cloud",
      },
    },
    clientServices: {
      eyebrow: "الخدمات",
      heading: "حلول متفصلة على شغلك.",
      subtitle:
        "نطاق شغل واضح، من غير مصطلحات معقدة، ومبني عشان يكبر مع عملاءك.",
      quoteCta: "اطلب عرض سعر",
    },
    clientProcess: {
      eyebrow: "إزاي بنشتغل",
      heading: "خطوات واضحة من أول يوم.",
      footnote:
        "الدفع بيكون على مراحل مرنة (50/50 أو 30/40/30)، ومعاه إضافات اختيارية زي دعم اللغتين عربي وإنجليزي أو الصيانة الشهرية حسب احتياج مشروعك.",
    },
    contact: {
      eyebrow: "ابدأ الكلام",
      responseTimeLabel: "التفرغ:",
      responseTimeValue: "غير متاح حالياً لمشاريع جديدة — الردود قد تتأخر",
      locationLine: "القاهرة (UTC+2) · شغل Remote لأي مكان",
      copyEmailCta: "انسخ الإيميل",
      emailCopiedCta: "الإيميل اتنسخ!",
      copyEmailShort: "انسخ الإيميل",
      callDirectlyCta: "اتصل مباشرة",
      whatsappCta: "واتساب",
      successTitle: "رسالتك وصلت!",
      successBody:
        "شكراً إنك تواصلت معايا. رسالتك وصلتني مباشرة — أنا حالياً مش متاح لمشاريع جديدة، فممكن الرد يتأخر شوية.",
      sendAnotherCta: "ابعت رسالة تانية",
      inquiringAbout: "حابب أتكلم بخصوص",
      nameLabel: "اسمك",
      namePlaceholder: "أحمد محمد",
      emailLabel: "إيميلك",
      emailPlaceholder: "ahmed@company.com",
      referralOffLabel: (percent) => `خصم ${percent}%`,
      removeReferralAriaLabel: "إزالة كود الخصم",
      referralPlaceholder: "اكتب كود الخصم",
      referralAriaLabel: "كود الخصم",
      applyReferralCta: "تفعيل",
      closeReferralAriaLabel: "اقفل خانة كود الخصم",
      haveReferralCta: "معاك كود خصم؟",
      invalidReferralError:
        "الكود ده مش متسجل عندنا. اتأكد من الكود اللي وصلك وجرب تاني.",
      referralNetworkError:
        "مش قادرين نتحقق من الكود دلوقتي. اتأكد من الاتصال وجرب تاني.",
      errorHeading: "الرسالة مبعتتش",
      errorUnavailable:
        "إرسال الفورم مش متاح دلوقتي مؤقتاً. تقدر تجرب تاني أو تتواصل معايا مباشرة من الاختيارات تحت.",
      errorDeliveryFailed:
        "حصلت مشكلة والرسالة موصلتش دلوقتي. جرب تاني أو كلمني مباشرة من الاختيارات تحت.",
      errorNetwork:
        "مش قادرين نوصل لخدمة الإرسال دلوقتي. رسالتك لسه موجودة — جرب تاني أو استخدم التواصل المباشر تحت.",
      retryCta: "جرّب تاني",
      openEmailClientCta: "افتح تطبيق الإيميل",
      sendingCta: "جاري الإرسال...",
      sendMessageCta: "ابعت الرسالة",
      dispatchNote: "بتوصلني على الإيميل مباشرة. بدون إزعاج، ورد سريع.",
    },
    footer: {
      exploreHeading: "تصفح",
      engineeringHeading: "الهندسة",
      connectHeading: "تواصل",
      footerNavAriaLabel: "روابط الفوتر",
      viewSourceCode: "شوف الكود على GitHub",
      builtWith: "مبني بـ",
      copyEmailAriaLabel: "نسخ عنوان الإيميل",
      copyLabel: "نسخ",
      copiedLabel: "اتنسخ",
      rightsReserved: "جميع الحقوق محفوظة.",
      backToTop: "اطلع فوق",
    },
  },
};

export function getHomepageUiCopy(language: Language): HomepageUiCopy {
  return homepageUiCopy[language];
}

/* eslint-disable no-unused-vars */
export interface LinksUiCopy {
  watchReelLabel: string;
  watchReelAriaLabel: string;
  referralApplied: (percent: number) => string;
  seeMyWork: string;
  directContactAriaLabel: string;
  whatsapp: string;
  email: string;
  call: string;
  socialProfilesAriaLabel: string;
  reelDialogAriaLabel: string;
  closeReelAriaLabel: string;
}
/* eslint-enable no-unused-vars */

const linksUiCopy: Localized<LinksUiCopy> = {
  en: {
    watchReelLabel: "Watch reel",
    watchReelAriaLabel: "Watch full promotional reel",
    referralApplied: (percent) => `${percent}% off applied`,
    seeMyWork: "See my work",
    directContactAriaLabel: "Direct contact",
    whatsapp: "WhatsApp",
    email: "Email",
    call: "Call",
    socialProfilesAriaLabel: "Social profiles",
    reelDialogAriaLabel: "Promotional reel",
    closeReelAriaLabel: "Close reel",
  },
  ar: {
    watchReelLabel: "شوف الفيديو",
    watchReelAriaLabel: "اتفرج على الفيديو التعريفي كامل",
    referralApplied: (percent) => `خصم ${percent}% متفعل`,
    seeMyWork: "شوف شغلي",
    directContactAriaLabel: "تواصل مباشر",
    whatsapp: "واتساب",
    email: "إيميل",
    call: "مكالمة",
    socialProfilesAriaLabel: "حسابات السوشيال ميديا",
    reelDialogAriaLabel: "الفيديو التعريفي",
    closeReelAriaLabel: "اقفل الفيديو",
  },
};

export function getLinksUiCopy(language: Language): LinksUiCopy {
  return linksUiCopy[language];
}

export interface CaseStudyUiCopy {
  eyebrow: string;
  backToProjects: string;
  roleLabel: string;
  timelineLabel: string;
  typeLabel: string;
  toolsLabel: string;
  liveProjectCta: string;
  sourceCta: string;
  onThisPage: string;
  sectionsNavAriaLabel: string;
  decisionLabel: string;
  whyLabel: string;
  tradeoffLabel: string;
  nextStepEyebrow: string;
  nextStepHeading: string;
  nextStepBody: string;
  letsTalkCta: string;
  notFoundHeading: string;
  notFoundBody: string;
  mobileTocAriaLabel: string;
  mobileToggleTocAriaLabel: string;
  backToTopAriaLabel: string;
}

const caseStudyUiCopy: Localized<CaseStudyUiCopy> = {
  en: {
    eyebrow: "Case Study",
    backToProjects: "Back to projects",
    roleLabel: "Role",
    timelineLabel: "Timeline",
    typeLabel: "Type",
    toolsLabel: "Tools",
    liveProjectCta: "Live project",
    sourceCta: "Source",
    onThisPage: "On this page",
    sectionsNavAriaLabel: "Case study sections",
    decisionLabel: "Decision",
    whyLabel: "Why",
    tradeoffLabel: "Trade-off",
    nextStepEyebrow: "Next step",
    nextStepHeading: "Have a project in mind?",
    nextStepBody: "Let's talk about what you're building and how I can help.",
    letsTalkCta: "Let's talk",
    notFoundHeading: "Case study not found",
    notFoundBody:
      "This case study may have moved or is not available yet. Explore the project collection to find another one.",
    mobileTocAriaLabel: "Mobile case study sections",
    mobileToggleTocAriaLabel: "Toggle table of contents",
    backToTopAriaLabel: "Back to top",
  },
  ar: {
    eyebrow: "دراسة حالة",
    backToProjects: "ارجع للمشاريع",
    roleLabel: "الدور",
    timelineLabel: "المدة",
    typeLabel: "النوع",
    toolsLabel: "الأدوات",
    liveProjectCta: "شوف المشروع لايف",
    sourceCta: "الكود",
    onThisPage: "في الصفحة دي",
    sectionsNavAriaLabel: "أقسام دراسة الحالة",
    decisionLabel: "القرار",
    whyLabel: "ليه",
    tradeoffLabel: "المقابل / الـ Trade-off",
    nextStepEyebrow: "الخطوة الجاية",
    nextStepHeading: "عندك فكرة مشروع في دماغك؟",
    nextStepBody: "يلا نتكلم عن اللي عايز تبنيه وإزاي أقدر أساعدك تطلعه للنور.",
    letsTalkCta: "يلا نتكلم",
    notFoundHeading: "دراسة الحالة دي مش موجودة",
    notFoundBody:
      "ممكن تكون اتنقلت أو لسه مش متاحة دلوقتي. تقدر ترجع وتستكشف باقي المشاريع.",
    mobileTocAriaLabel: "أقسام دراسة الحالة للموبايل",
    mobileToggleTocAriaLabel: "افتح أو اقفل فهرس الأقسام",
    backToTopAriaLabel: "اطلع فوق",
  },
};

export function getCaseStudyUiCopy(language: Language): CaseStudyUiCopy {
  return caseStudyUiCopy[language];
}
