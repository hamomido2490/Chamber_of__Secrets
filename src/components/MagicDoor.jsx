
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function MagicDoor({ onOpen }) {
  const [opened, setOpened] = useState(false);

  const handleClick = () => {
    setOpened(true);
    setTimeout(() => {
      if (onOpen) onOpen();
    }, 1200); // مدة الأنيمشن
  };

  return (
    <motion.div
      className="magic-door relative z-20 mt-24"
      initial={{ scale: 1, rotateY: 0 }}
      animate={opened ? { scale: 1.1, rotateY: 100, opacity: 0 } : { scale: 1, rotateY: 0, opacity: 1 }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
      onClick={handleClick}
      style={{ perspective: 800 }}
      title="افتح البوابة السحرية"
    >
      {/* الباب الحجري */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <svg width="120" height="180" viewBox="0 0 120 180" fill="none">
          <defs>
            <radialGradient id="stone" cx="60" cy="90" r="80" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2A2356" />
              <stop offset="1" stopColor="#0A0321" />
            </radialGradient>
            <filter id="glow" x="-20" y="-20" width="160" height="220">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <rect x="10" y="10" width="100" height="160" rx="40" fill="url(#stone)" stroke="#FFD700" strokeWidth="6" filter="url(#glow)" />
          {/* رمز المفتاح */}
          <circle cx="60" cy="100" r="12" fill="#FFD700" filter="url(#glow)" />
          <rect x="56" y="112" width="8" height="28" rx="4" fill="#FFD700" />
          <rect x="52" y="132" width="16" height="6" rx="3" fill="#FFD700" />
        </svg>
        <span className="block mt-4 text-lg font-cinzel text-[#FFD700] drop-shadow magic-glow select-none">Open</span>
      </div>
    </motion.div>
  );
}
