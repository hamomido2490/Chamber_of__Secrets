import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import MagicDoor from '../components/MagicDoor';
import { getResource } from '../utils/resourceLoader';

function Home() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  
  const changeLanguage = () => {
    i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar');
  };
  
  const handleDoorOpen = () => {
    navigate('/quiz');
  };

  useEffect(() => {
    const cursorData = getResource('magic-wand-cursor-svg');
    if (cursorData) {
      document.body.style.cursor = `url(${cursorData}), auto`;
    } else {
      document.body.style.cursor = 'pointer'; // fallback
    }

    const favicon = getResource('crystal-ball-svg');
    if (favicon) {
      const link = document.createElement('link');
      link.rel = 'icon';
      link.href = favicon;
      document.head.appendChild(link);
    }
  }, []);

  return (
    <div className="min-h-screen crystal-bg overflow-hidden flex flex-col items-center justify-center relative">
      {/* دخان متحرك */}
      <div className="smoke-bg"></div>

      {/* زر تبديل اللغة */}
      <button 
        onClick={changeLanguage}
        className="absolute top-5 right-5 z-20 px-4 py-2 bg-[#2A2356] text-[#FFD700] rounded-full shadow-lg font-cairo"
      >
        {t('language')}
      </button>

      {/* نص ترحيبي */}
      <motion.h2
        className="z-10 text-2xl md:text-4xl font-cinzel text-[#FFD700] drop-shadow-lg mt-10 mb-8"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        {t('welcome')}
      </motion.h2>

      {/* الباب الحجري السحري */}
      <MagicDoor onOpen={handleDoorOpen} />
    </div>
  );
}

export default Home;