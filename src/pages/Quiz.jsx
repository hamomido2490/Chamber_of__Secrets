import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import QuizBrain from '../components/QuizBrain';
import { Howl } from 'howler';
import { setSecureItem } from '../utils/secureStorage';
import { getResource } from '../utils/resourceLoader';

// 40 سؤالاً كاملاً (مستوحى من Big Five personality test, with 5 options for scoring 1-5)
const quizQuestions = [
  { id: 1, textAr: "هل تفضل قضاء وقتك وحيدًا أم مع الآخرين؟", textEn: "Do you prefer spending time alone or with others?", options: [{valueAr: "وحيدًا دائمًا", valueEn: "Always alone", score: 1}, {valueAr: "وحيدًا غالبًا", valueEn: "Mostly alone", score: 2}, {valueAr: "متوازن", valueEn: "Balanced", score: 3}, {valueAr: "مع الآخرين غالبًا", valueEn: "Mostly with others", score: 4}, {valueAr: "مع الآخرين دائمًا", valueEn: "Always with others", score: 5}] },
  { id: 2, textAr: "كيف تتعامل مع المواقف الجديدة؟", textEn: "How do you handle new situations?", options: [{valueAr: "أتجنبها", valueEn: "I avoid them", score: 1}, {valueAr: "بحذر شديد", valueEn: "With extreme caution", score: 2}, {valueAr: "بحذر معقول", valueEn: "With reasonable caution", score: 3}, {valueAr: "بانفتاح", valueEn: "With openness", score: 4}, {valueAr: "أبحث عنها بشغف", valueEn: "I seek them eagerly", score: 5}] },
  { id: 3, textAr: "هل أنت شخص منظم؟", textEn: "Are you an organized person?", options: [{valueAr: "غير منظم تمامًا", valueEn: "Not at all", score: 1}, {valueAr: "غير منظم غالبًا", valueEn: "Mostly not", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "منظم غالبًا", valueEn: "Mostly organized", score: 4}, {valueAr: "منظم تمامًا", valueEn: "Completely", score: 5}] },
  { id: 4, textAr: "هل تحب المغامرات؟", textEn: "Do you like adventures?", options: [{valueAr: "لا أحبها تمامًا", valueEn: "I don't like them at all", score: 1}, {valueAr: "نادرًا", valueEn: "Rarely", score: 2}, {valueAr: "أحيانًا", valueEn: "Sometimes", score: 3}, {valueAr: "غالباً", valueEn: "Often", score: 4}, {valueAr: "دائمًا", valueEn: "Always", score: 5}] },
  { id: 5, textAr: "هل أنت إبداعي؟", textEn: "Are you creative?", options: [{valueAr: "غير إبداعي", valueEn: "Not creative", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "إبداعي", valueEn: "Creative", score: 4}, {valueAr: "إبداعي جدًا", valueEn: "Very creative", score: 5}] },
  { id: 6, textAr: "هل تتبع الروتين اليومي؟", textEn: "Do you follow a daily routine?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "نادرًا", valueEn: "Rarely", score: 2}, {valueAr: "أحيانًا", valueEn: "Sometimes", score: 3}, {valueAr: "غالباً", valueEn: "Often", score: 4}, {valueAr: "دائمًا", valueEn: "Always", score: 5}] },
  { id: 7, textAr: "هل أنت اجتماعي؟", textEn: "Are you sociable?", options: [{valueAr: "غير اجتماعي", valueEn: "Not sociable", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "اجتماعي", valueEn: "Sociable", score: 4}, {valueAr: "اجتماعي جدًا", valueEn: "Very sociable", score: 5}] },
  { id: 8, textAr: "هل تثق بالآخرين بسهولة؟", textEn: "Do you trust others easily?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "نادرًا", valueEn: "Rarely", score: 2}, {valueAr: "أحيانًا", valueEn: "Sometimes", score: 3}, {valueAr: "غالباً", valueEn: "Often", score: 4}, {valueAr: "دائمًا", valueEn: "Always", score: 5}] },
  { id: 9, textAr: "هل تحب التجارب الجديدة؟", textEn: "Do you like new experiences?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "نعم", valueEn: "Yes", score: 4}, {valueAr: "كثيرًا", valueEn: "Very much", score: 5}] },
  { id: 10, textAr: "هل أنت مسؤول؟", textEn: "Are you responsible?", options: [{valueAr: "غير مسؤول", valueEn: "Not responsible", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "مسؤول", valueEn: "Responsible", score: 4}, {valueAr: "مسؤول جدًا", valueEn: "Very responsible", score: 5}] },
  { id: 11, textAr: "هل أنت مرح؟", textEn: "Are you cheerful?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "نادرًا", valueEn: "Rarely", score: 2}, {valueAr: "أحيانًا", valueEn: "Sometimes", score: 3}, {valueAr: "غالباً", valueEn: "Often", score: 4}, {valueAr: "دائمًا", valueEn: "Always", score: 5}] },
  { id: 12, textAr: "هل تتعاون مع الآخرين؟", textEn: "Do you cooperate with others?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "نادرًا", valueEn: "Rarely", score: 2}, {valueAr: "أحيانًا", valueEn: "Sometimes", score: 3}, {valueAr: "غالباً", valueEn: "Often", score: 4}, {valueAr: "دائمًا", valueEn: "Always", score: 5}] },
  { id: 13, textAr: "هل تحب الفن؟", textEn: "Do you like art?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "نعم", valueEn: "Yes", score: 4}, {valueAr: "كثيرًا", valueEn: "Very much", score: 5}] },
  { id: 14, textAr: "هل تكمل مهامك في الوقت؟", textEn: "Do you complete tasks on time?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "نادرًا", valueEn: "Rarely", score: 2}, {valueAr: "أحيانًا", valueEn: "Sometimes", score: 3}, {valueAr: "غالباً", valueEn: "Often", score: 4}, {valueAr: "دائمًا", valueEn: "Always", score: 5}] },
  { id: 15, textAr: "هل تحب الاحتفالات؟", textEn: "Do you like parties?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "نادرًا", valueEn: "Rarely", score: 2}, {valueAr: "أحيانًا", valueEn: "Sometimes", score: 3}, {valueAr: "غالباً", valueEn: "Often", score: 4}, {valueAr: "دائمًا", valueEn: "Always", score: 5}] },
  { id: 16, textAr: "هل أنت لطيف مع الآخرين؟", textEn: "Are you kind to others?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "نادرًا", valueEn: "Rarely", score: 2}, {valueAr: "أحيانًا", valueEn: "Sometimes", score: 3}, {valueAr: "غالباً", valueEn: "Often", score: 4}, {valueAr: "دائمًا", valueEn: "Always", score: 5}] },
  { id: 17, textAr: "هل تحب السفر؟", textEn: "Do you like traveling?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "نعم", valueEn: "Yes", score: 4}, {valueAr: "كثيرًا", valueEn: "Very much", score: 5}] },
  { id: 18, textAr: "هل أنت ملتزم؟", textEn: "Are you committed?", options: [{valueAr: "غير ملتزم", valueEn: "Not committed", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "ملتزم", valueEn: "Committed", score: 4}, {valueAr: "ملتزم جدًا", valueEn: "Very committed", score: 5}] },
  { id: 19, textAr: "هل تحب التحدث أمام الناس؟", textEn: "Do you like speaking in front of people?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "نادرًا", valueEn: "Rarely", score: 2}, {valueAr: "أحيانًا", valueEn: "Sometimes", score: 3}, {valueAr: "غالباً", valueEn: "Often", score: 4}, {valueAr: "دائمًا", valueEn: "Always", score: 5}] },
  { id: 20, textAr: "هل تساعد الآخرين؟", textEn: "Do you help others?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "نادرًا", valueEn: "Rarely", score: 2}, {valueAr: "أحيانًا", valueEn: "Sometimes", score: 3}, {valueAr: "غالباً", valueEn: "Often", score: 4}, {valueAr: "دائمًا", valueEn: "Always", score: 5}] },
  { id: 21, textAr: "هل تحب القراءة؟", textEn: "Do you like reading?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "نعم", valueEn: "Yes", score: 4}, {valueAr: "كثيرًا", valueEn: "Very much", score: 5}] },
  { id: 22, textAr: "هل أنت مجتهد؟", textEn: "Are you hardworking?", options: [{valueAr: "غير مجتهد", valueEn: "Not hardworking", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "مجتهد", valueEn: "Hardworking", score: 4}, {valueAr: "مجتهد جدًا", valueEn: "Very hardworking", score: 5}] },
  { id: 23, textAr: "هل أنت مرح؟", textEn: "Are you fun-loving?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "نادرًا", valueEn: "Rarely", score: 2}, {valueAr: "أحيانًا", valueEn: "Sometimes", score: 3}, {valueAr: "غالباً", valueEn: "Often", score: 4}, {valueAr: "دائمًا", valueEn: "Always", score: 5}] },
  { id: 24, textAr: "هل أنت متسامح؟", textEn: "Are you tolerant?", options: [{valueAr: "غير متسامح", valueEn: "Not tolerant", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "متسامح", valueEn: "Tolerant", score: 4}, {valueAr: "متسامح جدًا", valueEn: "Very tolerant", score: 5}] },
  { id: 25, textAr: "هل أنت فضولي؟", textEn: "Are you curious?", options: [{valueAr: "غير فضولي", valueEn: "Not curious", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "فضولي", valueEn: "Curious", score: 4}, {valueAr: "فضولي جدًا", valueEn: "Very curious", score: 5}] },
  { id: 26, textAr: "هل أنت منضبط؟", textEn: "Are you disciplined?", options: [{valueAr: "غير منضبط", valueEn: "Not disciplined", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "منضبط", valueEn: "Disciplined", score: 4}, {valueAr: "منضبط جدًا", valueEn: "Very disciplined", score: 5}] },
  { id: 27, textAr: "هل تحب التواصل؟", textEn: "Do you like communicating?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "نادرًا", valueEn: "Rarely", score: 2}, {valueAr: "أحيانًا", valueEn: "Sometimes", score: 3}, {valueAr: "غالباً", valueEn: "Often", score: 4}, {valueAr: "دائمًا", valueEn: "Always", score: 5}] },
  { id: 28, textAr: "هل أنت محل التسامح؟", textEn: "Are you forgiving?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "نادرًا", valueEn: "Rarely", score: 2}, {valueAr: "أحيانًا", valueEn: "Sometimes", score: 3}, {valueAr: "غالباً", valueEn: "Often", score: 4}, {valueAr: "دائمًا", valueEn: "Always", score: 5}] },
  { id: 29, textAr: "هل تحب الموسيقى؟", textEn: "Do you like music?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "نعم", valueEn: "Yes", score: 4}, {valueAr: "كثيرًا", valueEn: "Very much", score: 5}] },
  { id: 30, textAr: "هل أنت دقيق في عملك؟", textEn: "Are you precise in your work?", options: [{valueAr: "غير دقيق", valueEn: "Not precise", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "دقيق", valueEn: "Precise", score: 4}, {valueAr: "دقيق جدًا", valueEn: "Very precise", score: 5}] },
  { id: 31, textAr: "هل أنت نشيط؟", textEn: "Are you energetic?", options: [{valueAr: "غير نشيط", valueEn: "Not energetic", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "نشيط", valueEn: "Energetic", score: 4}, {valueAr: "نشيط جدًا", valueEn: "Very energetic", score: 5}] },
  { id: 32, textAr: "هل أنت صبور؟", textEn: "Are you patient?", options: [{valueAr: "غير صبور", valueEn: "Not patient", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "صبور", valueEn: "Patient", score: 4}, {valueAr: "صبور جدًا", valueEn: "Very patient", score: 5}] },
  { id: 33, textAr: "هل تحب الرسم؟", textEn: "Do you like drawing?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "نعم", valueEn: "Yes", score: 4}, {valueAr: "كثيرًا", valueEn: "Very much", score: 5}] },
  { id: 34, textAr: "هل أنت مثابر؟", textEn: "Are you persistent?", options: [{valueAr: "غير مثابر", valueEn: "Not persistent", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "مثابر", valueEn: "Persistent", score: 4}, {valueAr: "مثابر جدًا", valueEn: "Very persistent", score: 5}] },
  { id: 35, textAr: "هل تحب الأصدقاء؟", textEn: "Do you like making friends?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "نادرًا", valueEn: "Rarely", score: 2}, {valueAr: "أحيانًا", valueEn: "Sometimes", score: 3}, {valueAr: "غالباً", valueEn: "Often", score: 4}, {valueAr: "دائمًا", valueEn: "Always", score: 5}] },
  { id: 36, textAr: "هل أنت كريم؟", textEn: "Are you generous?", options: [{valueAr: "غير كريم", valueEn: "Not generous", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "كريم", valueEn: "Generous", score: 4}, {valueAr: "كريم جدًا", valueEn: "Very generous", score: 5}] },
  { id: 37, textAr: "هل تحب الابتكار؟", textEn: "Do you like innovation?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "نعم", valueEn: "Yes", score: 4}, {valueAr: "كثيرًا", valueEn: "Very much", score: 5}] },
  { id: 38, textAr: "هل أنت ملتزم بالقواعد؟", textEn: "Do you follow rules?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "نادرًا", valueEn: "Rarely", score: 2}, {valueAr: "أحيانًا", valueEn: "Sometimes", score: 3}, {valueAr: "غالباً", valueEn: "Often", score: 4}, {valueAr: "دائمًا", valueEn: "Always", score: 5}] },
  { id: 39, textAr: "هل تحب الرياضة؟", textEn: "Do you like sports?", options: [{valueAr: "لا", valueEn: "No", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "نعم", valueEn: "Yes", score: 4}, {valueAr: "كثيرًا", valueEn: "Very much", score: 5}] },
  { id: 40, textAr: "هل أنت متعاون؟", textEn: "Are you cooperative?", options: [{valueAr: "غير متعاون", valueEn: "Not cooperative", score: 1}, {valueAr: "قليلاً", valueEn: "A little", score: 2}, {valueAr: "متوسط", valueEn: "Average", score: 3}, {valueAr: "متعاون", valueEn: "Cooperative", score: 4}, {valueAr: "متعاون جدًا", valueEn: "Very cooperative", score: 5}] },
];

function Quiz() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [progress, setProgress] = useState(0);
  
  // مؤثرات صوتية
  let clickSound;
  const clickSrc = getResource('magic-click-mp3');
  if (clickSrc) {
    clickSound = new Howl({ src: [clickSrc], volume: 0.5 });
  } else {
    // إذا لم يوجد صوت، استخدم دالة وهمية
    clickSound = { play: () => {} };
  }
  
  useEffect(() => {
    setProgress((currentQuestion / quizQuestions.length) * 100);
  }, [currentQuestion]);
  
  useEffect(() => {
    setSecureItem('quizAnswers', answers);
  }, [answers]);
  
  const handleAnswer = (optionIndex) => {
    clickSound.play();
    setAnswers({...answers, [quizQuestions[currentQuestion].id]: quizQuestions[currentQuestion].options[optionIndex].score});
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      navigate('/results');
    }
  };

  return (
    <div className="min-h-screen crystal-bg p-6 flex flex-col items-center justify-center">
      <h1 className="text-3xl text-[#FFD700] mb-8">{t('quiz_title')}</h1>
      
      <QuizBrain progress={progress} />
      
      <div className="text-white/80 mb-2">
        {t('question_prefix')} {currentQuestion + 1}/{quizQuestions.length}
      </div>
      
      <motion.div
        key={currentQuestion}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        className="bg-[#2A2356]/80 p-6 rounded-lg shadow-lg max-w-2xl w-full mb-8"
      >
        <h2 className="text-2xl text-white mb-6">
          {i18n.language === 'ar' ? quizQuestions[currentQuestion].textAr : quizQuestions[currentQuestion].textEn}
        </h2>
        
        <div className="flex flex-col gap-4">
          {quizQuestions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              className="bg-gradient-to-r from-midnight via-mystic to-golden text-white font-cairo py-3 px-6 rounded-2xl shadow-lg border-2 border-golden/40 hover:scale-105 hover:shadow-2xl hover:border-golden transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-golden focus:ring-offset-2"
            >
              {i18n.language === 'ar' ? option.valueAr : option.valueEn}
            </button>
          ))}
        </div>
      </motion.div>
      
      <div className="flex gap-4 mt-4 flex-wrap justify-center">
        <button
          onClick={() => currentQuestion > 0 && setCurrentQuestion(currentQuestion - 1)}
          disabled={currentQuestion === 0}
          className="px-6 py-2 bg-gradient-to-r from-mystic to-midnight text-golden font-cairo rounded-2xl shadow border-2 border-golden/30 hover:scale-105 hover:border-golden transition-all duration-200 disabled:opacity-40"
        >
          {t('prev')}
        </button>
        <button
          onClick={() => currentQuestion < quizQuestions.length - 1 && setCurrentQuestion(currentQuestion + 1)}
          className="px-6 py-2 bg-gradient-to-r from-golden to-mystic text-midnight font-cairo font-bold rounded-2xl shadow border-2 border-golden/60 hover:scale-105 hover:border-golden transition-all duration-200"
        >
          {t('next')}
        </button>
        <button
          onClick={() => navigate('/results')}
          className="px-6 py-2 bg-gradient-to-r from-golden to-midnight text-midnight font-cairo font-bold rounded-2xl shadow border-2 border-golden/60 hover:scale-105 hover:border-golden transition-all duration-200"
        >
          {t('finish')}
        </button>
      </div>
    </div>
  );
}

export default Quiz;
