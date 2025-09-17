import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

function ResultsCard({ analysis, traits, prediction }) {
  const { i18n } = useTranslation();
  
  const traitColors = {
    openness: '#9C27B0',
    conscientiousness: '#2196F3',
    extraversion: '#FF9800',
    agreeableness: '#4CAF50',
    neuroticism: '#F44336'  // إضافة للكمالية
  };
  
  const traitNames = {
    ar: {
      openness: 'الانفتاح',
      conscientiousness: 'الضميرية',
      extraversion: 'الانبساطية',
      agreeableness: 'المقبولية',
      neuroticism: 'العصبية'
    },
    en: {
      openness: 'Openness',
      conscientiousness: 'Conscientiousness',
      extraversion: 'Extraversion',
      agreeableness: 'Agreeableness',
      neuroticism: 'Neuroticism'
    }
  };

  const highestTrait = Object.keys(traits).length > 0 
    ? Object.keys(traits).reduce((a, b) => traits[a] > traits[b] ? a : b) 
    : 'openness';

  return (
    <div className="bg-[#2A2356]/90 rounded-xl p-6 shadow-lg shadow-[#FFD700]/20 relative overflow-hidden">
      <motion.div
        className="absolute top-0 left-0 w-full h-full opacity-20 -z-10"
        style={{ 
          background: `radial-gradient(circle at 50% 50%, ${traitColors[highestTrait]}, transparent 70%)` 
        }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
      />
      
      <div className="mb-8">
        <h2 className="text-[#FFD700] text-xl mb-4">
          {i18n.language === 'ar' ? 'التحليل النفسي:' : 'Personality Analysis:'}
        </h2>
        <p className="text-white text-lg leading-relaxed">{analysis}</p>
      </div>
      
      <div className="mb-8">
        <h2 className="text-[#FFD700] text-xl mb-4">
          {i18n.language === 'ar' ? 'السمات الشخصية:' : 'Personality Traits:'}
        </h2>
        <div className="flex flex-wrap gap-4 justify-around">
          {Object.keys(traits).map((trait, index) => {
            const percentage = Math.min(Math.max((traits[trait] / 5) * 100, 0), 100);
            const dashArray = percentage * 2.83;

            return (
              <div key={trait} className="text-center"> {/* مصحح: key={trait} */}
                <div className="relative w-24 h-24 mx-auto mb-2">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#444" strokeWidth="10" />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke={traitColors[trait]}
                      strokeWidth="10"
                      strokeDasharray={`${dashArray} 283`}
                      strokeDashoffset="0"
                      transform="rotate(-90 50 50)"
                      initial={{ strokeDasharray: "0 283" }}
                      animate={{ strokeDasharray: `${dashArray} 283` }}
                      transition={{ duration: 1.5, delay: 0.2 + index * 0.3 }}
                    />
                    <text
                      x="50"
                      y="55"
                      textAnchor="middle"
                      fill="white"
                      fontSize="20"
                      fontWeight="bold"
                    >
                      {Math.round(percentage)}%
                    </text>
                  </svg>
                </div>
                <p className="text-white">
                  {traitNames[i18n.language][trait] || trait}
                </p>
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="bg-[#0A0321] p-4 rounded-lg border border-[#FFD700]/30">
        <h2 className="text-[#FFD700] text-xl mb-2">
          {i18n.language === 'ar' ? 'تنبؤ اليوم:' : 'Today\'s Prediction:'}
        </h2>
        <p className="text-white text-lg">{prediction}</p>
      </div>
    </div>
  );
}

export default ResultsCard;
