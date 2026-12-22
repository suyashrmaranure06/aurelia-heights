import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { safeLocalStorageGet, safeLocalStorageSet } from '../utils/formatters';

export type Language = 'en' | 'hi' | 'mr';

interface Translations {
  nav: {
    home: string;
    overview: string;
    configurations: string;
    floorPlans: string;
    virtualTour: string;
    amenities: string;
    location: string;
    gallery: string;
    construction: string;
    pricing: string;
    developer: string;
    bookVisit: string;
    faqs: string;
    contact: string;
    more: string;
  };
  common: {
    demoBanner: string;
    exploreProject: string;
    takeTour: string;
    bookSiteVisit: string;
    downloadBrochure: string;
    enquireNow: string;
    viewFloorPlan: string;
    saveToWishlist: string;
    saved: string;
    compare: string;
    startingFrom: string;
    illustrativeNote: string;
    backToTop: string;
    searchPlaceholder: string;
    submit: string;
    consentLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  forms: {
    fullName: string;
    phone: string;
    email: string;
    configuration: string;
    preferredDate: string;
    timeSlot: string;
    message: string;
    successTitle: string;
    successBody: string;
    validationRequired: string;
    validationPhone: string;
    validationEmail: string;
    validationConsent: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      overview: 'Overview',
      configurations: 'Residences',
      floorPlans: 'Floor Plans',
      virtualTour: '360° Tour',
      amenities: 'Amenities',
      location: 'Location',
      gallery: 'Gallery',
      construction: 'Construction',
      pricing: 'Pricing & EMI',
      developer: 'Developer',
      bookVisit: 'Book Site Visit',
      faqs: 'FAQs',
      contact: 'Contact',
      more: 'Explore',
    },
    common: {
      demoBanner: 'Concept Demo — Not an Actual Property Project • All figures, timelines & visuals are illustrative.',
      exploreProject: 'Explore the Project',
      takeTour: 'Take the 360° Tour',
      bookSiteVisit: 'Book a Site Visit',
      downloadBrochure: 'Download Brochure',
      enquireNow: 'Enquire Now',
      viewFloorPlan: 'Explore Floor Plan',
      saveToWishlist: 'Save Residence',
      saved: 'Saved',
      compare: 'Compare',
      startingFrom: 'Illustrative Starting Price',
      illustrativeNote: 'Illustrative sample data for portfolio demonstration only.',
      backToTop: 'Back to top',
      searchPlaceholder: 'Search pages, configurations, amenities...',
      submit: 'Submit Demo Enquiry',
      consentLabel: 'I understand this is a fictional concept demo and consent to storing my sample enquiry locally in this browser.',
    },
    hero: {
      eyebrow: 'Wakad, Pune • Contemporary Residential Concept',
      title: 'Thoughtful Architecture for Modern Family Living',
      subtitle:
        'Aurelia Heights envisions 1, 2 & 3 BHK residences crafted around natural daylight, generous proportions, and calm landscaped podiums.',
    },
    forms: {
      fullName: 'Full Name',
      phone: 'Mobile Number (10 digits)',
      email: 'Email Address',
      configuration: 'Preferred Configuration',
      preferredDate: 'Preferred Visit Date',
      timeSlot: 'Preferred Time Slot',
      message: 'Additional Notes (Optional)',
      successTitle: 'Demo Enquiry Recorded Locally',
      successBody: 'Your sample submission has been saved in localStorage for demonstration purposes. No real booking or developer enquiry was transmitted.',
      validationRequired: 'Please complete all required fields.',
      validationPhone: 'Please enter a valid 10-digit Indian mobile number.',
      validationEmail: 'Please enter a valid email address.',
      validationConsent: 'Please acknowledge the concept demo consent checkbox.',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      overview: 'परियोजना परिचय',
      configurations: 'आवास विकल्प',
      floorPlans: 'फ्लोर प्लान',
      virtualTour: '360° वर्चुअल टूर',
      amenities: 'सुविधाएँ',
      location: 'लोकेशन',
      gallery: 'गैलरी',
      construction: 'निर्माण प्रगति',
      pricing: 'मूल्य और ईएमआई',
      developer: 'डेवलपर',
      bookVisit: 'साइट विज़िट बुक करें',
      faqs: 'सामान्य प्रश्न',
      contact: 'संपर्क',
      more: 'अधिक देखें',
    },
    common: {
      demoBanner: 'कॉन्सेप्ट डेमो — वास्तविक संपत्ति परियोजना नहीं • सभी मूल्य, समयसीमा और चित्र केवल उदाहरण हैं।',
      exploreProject: 'परियोजना देखें',
      takeTour: '360° टूर देखें',
      bookSiteVisit: 'साइट विज़िट बुक करें',
      downloadBrochure: 'ब्रोशर डाउनलोड करें',
      enquireNow: 'जानकारी प्राप्त करें',
      viewFloorPlan: 'फ्लोर प्लान देखें',
      saveToWishlist: 'पसंद में सहेजें',
      saved: 'सहेजा गया',
      compare: 'तुलना करें',
      startingFrom: 'उदाहरण शुरुआती मूल्य',
      illustrativeNote: 'केवल पोर्टफोलियो प्रदर्शन के लिए काल्पनिक उदाहरण डेटा।',
      backToTop: 'ऊपर जाएँ',
      searchPlaceholder: 'पेज, आवास या सुविधाएँ खोजें...',
      submit: 'डेमो पूछताछ भेजें',
      consentLabel: 'मैं समझता/समझती हूँ कि यह एक काल्पनिक डेमो है और ब्राउज़र में स्थानीय रूप से सहेजने की सहमति देता/देती हूँ।',
    },
    hero: {
      eyebrow: 'वाकड, पुणे • समकालीन आवासीय कॉन्सेप्ट',
      title: 'आधुनिक पारिवारिक जीवन के लिए संवेदनशील वास्तुकला',
      subtitle:
        'ऑरेलिया हाइट्स प्राकृतिक रोशनी, खुले स्थान और शांत लैंडस्केप पोडियम के साथ 1, 2 और 3 BHK आवासों की परिकल्पना करता है।',
    },
    forms: {
      fullName: 'पूरा नाम',
      phone: 'मोबाइल नंबर (10 अंक)',
      email: 'ईमेल पता',
      configuration: 'पसंदीदा विकल्प',
      preferredDate: 'पसंदीदा विज़िट तिथि',
      timeSlot: 'पसंदीदा समय',
      message: 'अतिरिक्त संदेश (वैकल्पिक)',
      successTitle: 'डेमो पूछताछ स्थानीय रूप से सहेजी गई',
      successBody: 'आपका नमूना फॉर्म इस ब्राउज़र के localStorage में सहेजा गया है। कोई वास्तविक बुकिंग नहीं भेजी गई है।',
      validationRequired: 'कृपया सभी आवश्यक फ़ील्ड भरें।',
      validationPhone: 'कृपया मान्य 10-अंकीय मोबाइल नंबर दर्ज करें।',
      validationEmail: 'कृपया मान्य ईमेल पता दर्ज करें।',
      validationConsent: 'कृपया डेमो सहमति चेकबॉक्स को स्वीकार करें।',
    },
  },
  mr: {
    nav: {
      home: 'मुख्यपृष्ठ',
      overview: 'प्रकल्प माहिती',
      configurations: 'निवास पर्याय',
      floorPlans: 'फ्लोअर प्लॅन',
      virtualTour: '360° व्हर्च्युअल टूर',
      amenities: 'सुविधा',
      location: 'परिसर व कनेक्टिव्हिटी',
      gallery: 'गॅलरी',
      construction: 'बांधकाम प्रगती',
      pricing: 'किंमत व ईएमआय',
      developer: 'विकसक माहिती',
      bookVisit: 'साइट व्हिजिट बुक करा',
      faqs: 'नेहमीचे प्रश्न',
      contact: 'संपर्क',
      more: 'अधिक पहा',
    },
    common: {
      demoBanner: 'कॉन्सेप्ट डेमो — प्रत्यक्ष मालमत्ता प्रकल्प नाही • सर्व दर, वेळापत्रक व चित्रे केवळ नमुना आहेत.',
      exploreProject: 'प्रकल्प पहा',
      takeTour: '360° टूर पहा',
      bookSiteVisit: 'साइट व्हिजिट बुक करा',
      downloadBrochure: 'ब्रोशर डाउनलोड करा',
      enquireNow: 'चौकशी करा',
      viewFloorPlan: 'फ्लोअर प्लॅन पहा',
      saveToWishlist: 'आवडीत जतन करा',
      saved: 'जतन केले',
      compare: 'तुलना करा',
      startingFrom: 'नमुना सुरुवातीची किंमत',
      illustrativeNote: 'केवळ पोर्टफोलिओ प्रदर्शनासाठी काल्पनिक नमुना माहिती.',
      backToTop: 'वर जा',
      searchPlaceholder: 'पृष्ठे, निवास पर्याय किंवा सुविधा शोधा...',
      submit: 'डेमो चौकशी नोंदवा',
      consentLabel: 'हा एक काल्पनिक कॉन्सेप्ट डेमो आहे याची मला जाणीव आहे आणि ब्राउझरमध्ये स्थानिक पातळीवर माहिती जतन करण्यास संमती आहे.',
    },
    hero: {
      eyebrow: 'वाकड, पुणे • समकालीन निवासी संकल्पना',
      title: 'आधुनिक कौटुंबिक जीवनशैलीसाठी विचारपूर्वक रचना',
      subtitle:
        'ऑरेलिया हाइट्स नैसर्गिक प्रकाश, प्रशस्त रचना आणि शांत लँडस्केप पोडियमसह 1, 2 आणि 3 BHK घरांची संकल्पना मांडते.',
    },
    forms: {
      fullName: 'पूर्ण नाव',
      phone: 'मोबाईल नंबर (10 अंकी)',
      email: 'ईमेल पत्ता',
      configuration: 'पसंतीचा पर्याय',
      preferredDate: 'पसंतीची तारीख',
      timeSlot: 'पसंतीची वेळ',
      message: 'अतिरिक्त संदेश (ऐच्छिक)',
      successTitle: 'डेमो चौकशी स्थानिक पातळीवर जतन झाली',
      successBody: 'तुमची नमुना नोंदणी या ब्राउझरच्या localStorage मध्ये जतन करण्यात आली आहे. कोणतीही प्रत्यक्ष बुकिंग पाठवलेली नाही.',
      validationRequired: 'कृपया सर्व आवश्यक माहिती भरा.',
      validationPhone: 'कृपया वैध 10-अंकी मोबाईल नंबर प्रविष्ट करा.',
      validationEmail: 'कृपया वैध ईमेल पत्ता प्रविष्ट करा.',
      validationConsent: 'कृपया कॉन्सेप्ट डेमो संमती बॉक्स निवडा.',
    },
  },
};

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => safeLocalStorageGet<Language>('aurelia_lang', 'en'));

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    safeLocalStorageSet('aurelia_lang', newLang);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
