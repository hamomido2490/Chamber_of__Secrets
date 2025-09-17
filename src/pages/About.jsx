import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export default function About() {
  const { t, i18n } = useTranslation();
  return (
    <div className="min-h-screen crystal-bg flex flex-col items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="bg-[#2A2356]/90 rounded-xl p-8 shadow-lg max-w-2xl w-full text-center z-10"
      >
        <h1 className="text-3xl text-[#FFD700] mb-6 font-cinzel">{t('about_title') || 'عن المشروع'}</h1>
        <p className="text-white text-lg mb-6 leading-relaxed">
          {i18n.language === 'ar'
            ? 'غرفة الأسرار منصة تحليل نفسي وتنبؤات يومية تعتمد على الذكاء الاصطناعي، مستوحاة من أحدث النظريات العلمية (Myers-Briggs, Jung, Big Five). جميع النتائج لأغراض الترفيه والتوعية.'
            : 'Chamber of Secrets is a daily AI-powered personality analysis and prediction platform, inspired by scientific theories (Myers-Briggs, Jung, Big Five). All results are for entertainment and awareness.'}
        </p>
        <div className="mb-6">
          <h2 className="text-[#FFD700] text-xl mb-2">{i18n.language === 'ar' ? 'المصادر العلمية:' : 'Scientific Sources:'}</h2>
          <ul className="text-white/90 text-md list-disc list-inside text-left mx-auto max-w-lg">
            <li>Myers-Briggs Type Indicator (MBTI)</li>
            <li>Carl Jung’s Psychological Types</li>
            <li>Big Five Personality Traits</li>
            <li>علم النفس الإيجابي</li>
          </ul>
        </div>
        <div className="mb-6">
          <h2 className="text-[#FFD700] text-xl mb-2">{i18n.language === 'ar' ? 'حقوق الملكية:' : 'Copyrights:'}</h2>
          <p className="text-white/80 text-sm">
            {i18n.language === 'ar'
              ? 'جميع الحقوق محفوظة © 2025 التصميم والبرمجة: Mohammed Tarek'
              : 'All rights reserved © 2025 Design & Development: Mohammed Tarek'}
          </p>
        </div>
        <div className="mb-6">
          <h2 className="text-[#FFD700] text-xl mb-2">{i18n.language === 'ar' ? 'تعليقات المستخدمين:' : 'User Comments:'}</h2>
          <p className="text-white/80 text-sm">
            {i18n.language === 'ar'
              ? 'للمزيد من النقاشات والتقييمات، زر صفحة GitHub Discussions الخاصة بنا.'
              : 'For more discussions and reviews, visit our GitHub Discussions page.'}
          </p>
          <a
            href="https://github.com/your-org/chamber-of-secrets/discussions"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 px-4 py-2 bg-[#FFD700] text-[#2A2356] rounded font-bold hover:bg-[#E6C200] transition-colors"
          >
            GitHub Discussions
          </a>
        </div>
      </motion.div>
    </div>
  );
}
