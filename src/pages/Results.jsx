import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import ResultsCard from '../components/ResultsCard';
import { getSecureItem } from '../utils/secureStorage';
import { generateAnalysis } from '../utils/localAI';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';

function Results() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState('');
  const [traits, setTraits] = useState({});
  const [prediction, setPrediction] = useState('');

  useEffect(() => {
    const answers = getSecureItem('quizAnswers');
    if (!answers) {
      navigate('/quiz');
      return;
    }

    // تحليل السمات
    const traitGroups = {
      openness: [2, 4, 5, 9, 13, 17, 21, 25, 29, 33, 37],
      conscientiousness: [3, 6, 10, 14, 18, 22, 26, 30, 34, 38],
      extraversion: [1, 7, 11, 15, 19, 23, 27, 31, 35, 39],
      agreeableness: [8, 12, 16, 20, 24, 28, 32, 36, 40],
      neuroticism: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    };
    const scores = {};
    Object.keys(traitGroups).forEach(trait => {
      const ids = traitGroups[trait];
      let total = 0, count = 0;
      ids.forEach(id => {
        if (answers[id] !== undefined) {
          total += answers[id];
          count++;
        }
      });
      scores[trait] = count > 0 ? (total / count) : 0;
    });
    setTraits(scores);

    // تحليل تفصيلي
    const avgScore = (Object.values(answers).reduce((acc, score) => acc + score, 0) / Object.keys(answers).length).toFixed(2);
    setAnalysis(`متوسط نقاطك: ${avgScore}.\n${scores.openness > 3.5 ? 'شخصية منفتحة وإبداعية.' : 'شخصية عملية وتقليدية.'}`);

    // التنبؤ اليومي
    setPrediction(generateAnalysis(answers));
  }, [navigate]);

  return (
    <div className="min-h-screen crystal-bg p-6 flex flex-col items-center justify-center relative">
      {/* خلفية AR مع Sphere مشوه */}
      <Canvas className="absolute inset-0 z-0">
        <OrbitControls enableZoom={false} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[1, 1, 1]} intensity={1} />
        <Sphere args={[1, 64, 64]} scale={2.5}>
          <MeshDistortMaterial color="#FFD700" distort={0.4} speed={2} />
        </Sphere>
      </Canvas>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 bg-[#2A2356]/80 p-8 rounded-lg shadow-lg max-w-2xl w-full text-center"
      >
        <h1 className="text-3xl text-[#FFD700] mb-6">{t('result_title') || 'نتيجة التحليل'}</h1>
        <ResultsCard analysis={analysis} traits={traits} prediction={prediction} />
        <div className="flex flex-wrap gap-4 justify-center mt-8">
          <button
            onClick={() => {navigator.clipboard.writeText(analysis + '\n' + prediction);}}
            className="px-4 py-2 bg-[#FFD700] text-[#0A0321] font-bold rounded-lg hover:bg-[#E6C200] transition-colors"
          >
            {t('share') || 'مشاركة/نسخ النتيجة'}
          </button>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-[#2A2356] text-[#FFD700] font-bold rounded-lg border border-[#FFD700]/40 hover:bg-[#FFD700] hover:text-[#2A2356] transition-colors"
          >
            {t('back_to_home') || 'العودة للرئيسية'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default Results;
