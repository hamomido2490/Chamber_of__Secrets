import { motion } from 'framer-motion';

export default function QuizBrain({ progress }) {
  // التأكد من أن progress قيمة صالحة (بين 0 و100)
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <motion.svg 
      width="200" 
      height="100" 
      viewBox="0 0 200 100" 
      className="mb-8"
      initial={{ opacity: 0 }}  // تحريك إضافي للظهور
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.path
        d="M10 50 Q50 10 100 50 Q150 90 190 50"  // شكل دماغ بسيط
        stroke="#FFD700" 
        strokeWidth="5" 
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: clampedProgress / 100 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}  // إضافة ease لتحريك أنعم
        key="brain-path"  // مفتاح لتحسين إعادة الرسم
      />
    </motion.svg>
  );
}
