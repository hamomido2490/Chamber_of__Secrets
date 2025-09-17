import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// مصدر الترجمات
const resources = {
  ar: {
    translation: {
      "welcome": "اكتشف أسرارك الكامنة خلف البوابة...",
      "start_btn": "افتح البوابة السحرية 🪄",
      "quiz_title": "اكتشف شخصيتك الحقيقية",
      "result_title": "نور السر يكشف...",
      "language": "English",
      "question_prefix": "السؤال",
      "loading": "جاري استدعاء ق slits وى الأسرار...",
      "share": "شارك نتيجتك",
      "admin_title": "لوحة التحكم السحرية",
      "next": "التالي",
      "prev": "السابق",
      "finish": "إنهاء الاختبار"
    }
  },
  en: {
    translation: {
      "welcome": "Discover your secrets beyond the gate...",
      "start_btn": "Enter the Chamber ✨",
      "quiz_title": "Discover Your True Self",
      "result_title": "The Secret Light Reveals...",
      "language": "العربية",
      "question_prefix": "Question",
      "loading": "Summoning the powers of secrets...",
      "share": "Share Your Result",
      "admin_title": "Mystic Control Panel",
      "next": "Next",
      "prev": "Previous",
      "finish": "Complete Test"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ar', // اللغة الافتراضية
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;