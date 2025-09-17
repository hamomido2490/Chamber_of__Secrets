import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

function LandingPage({ onStart }) {
  const { t, i18n } = useTranslation();

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === "ar" ? "en" : "ar");
  };

  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center bg-gradient-to-b from-black via-blue-950 to-black text-center overflow-hidden">
      {/* دخان متحرك خلفية */}
      <motion.div
        className="absolute inset-0 bg-[url('/smoke.png')] bg-cover opacity-20"
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity }}
      ></motion.div>

      {/* العنوان */}
      <motion.h1
        className="relative z-10 text-4xl md:text-6xl font-cinzel font-bold text-gold-400 drop-shadow-lg"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2 }}
      >
        {t("welcome")}
      </motion.h1>

      {/* زر بدء الرحلة */}
      <motion.button
        onClick={onStart}
        className="relative z-10 mt-10 px-6 py-3 rounded-lg text-lg font-bold text-black bg-gradient-to-r from-yellow-400 to-yellow-600 shadow-xl hover:scale-105 transition"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {t("start")}
      </motion.button>

      {/* زر تبديل اللغة */}
      <button
        onClick={toggleLang}
        className="absolute top-5 right-5 px-3 py-1 bg-gray-800 text-yellow-400 rounded-lg text-sm"
      >
        {i18n.language === "ar" ? "EN" : "ع"}
      </button>
    </div>
  );
}

export default LandingPage;