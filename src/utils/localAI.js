// utils/localAI.js - محاكاة AI محلي لتحليل الشخصية وتوليد تنبؤ يومي

// تقسيم افتراضي لIDs الأسئلة حسب سمات Big Five (قم بتعديلها لتتناسب مع quizQuestions)
const traitGroups = {
  openness: [2, 4, 5, 9, 13, 17, 21, 25, 29, 33, 37], // الانفتاح (إبداع، مغامرة)
  conscientiousness: [3, 6, 10, 14, 18, 22, 26, 30, 34, 38], // الضمير (تنظيم، مسؤولية)
  extraversion: [1, 7, 11, 15, 19, 23, 27, 31, 35, 39], // الإنبساط (اجتماعي، نشيط)
  agreeableness: [8, 12, 16, 20, 24, 28, 32, 36, 40], // الموافقة (تعاون، لطف)
  neuroticism: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] // العصبية (ثبات عاطفي، عكسيًا)
};

// قوالب تنبؤ يومي عشوائية (محاكاة AI بسيطة)
const predictions = [
  "اليوم مثالي لتجربة شيء جديد، مثل رحلة قصيرة!",
  "ركز على أهدافك، ستنجز الكثير إذا حافظت على التنظيم.",
  "ستلتقي بأشخاص جدد، كن اجتماعيًا لتحقيق فرص رائعة.",
  "مساعدة الآخرين ستجلب لك السعادة اليوم.",
  "ابق هادئًا، تجنب التوتر ليوم مريح."
];

export const generateAnalysis = (answers) => {
  // حساب النقاط لكل سمة
  const scores = {};
  Object.keys(traitGroups).forEach(trait => {
    const questionIds = traitGroups[trait];
    let total = 0;
    let count = 0;
    questionIds.forEach(id => {
      if (answers[id] !== undefined) {
        total += answers[id];
        count++;
      }
    });
    scores[trait] = count > 0 ? (total / count).toFixed(2) : 0;
  });

  // توليد تلخيص الشخصية
  const personality = `
    الانفتاح: ${scores.openness} - ${scores.openness > 3.5 ? 'عالي (إبداعي ومنفتح)' : 'منخفض (عملي وتقليدي)'}
    الضمير: ${scores.conscientiousness} - ${scores.conscientiousness > 3.5 ? 'عالي (منظم ومسؤول)' : 'منخفض (مرن وغير ملتزم)'}
    الإنبساط: ${scores.extraversion} - ${scores.extraversion > 3.5 ? 'عالي (اجتماعي ونشيط)' : 'منخفض (هادئ ومستقل)'}
    الموافقة: ${scores.agreeableness} - ${scores.agreeableness > 3.5 ? 'عالي (متعاون ولطيف)' : 'منخفض (تنافسي وصريح)'}
    العصبية: ${scores.neuroticism} - ${scores.neuroticism < 3 ? 'منخفض (هادئ ومستقر)' : 'عالي (عاطفي ومتوتر)'}
  `;

  // اختيار تنبؤ يومي عشوائي بناءً على السمة الأعلى
  const highestTrait = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
  const predictionIndex = Math.floor(Math.random() * predictions.length);
  const dailyPrediction = `بناءً على شخصيتك (${highestTrait}): ${predictions[predictionIndex]}`;

  return dailyPrediction + '\n\n' + personality; // إرجاع التنبؤ مع التلخيص
};
