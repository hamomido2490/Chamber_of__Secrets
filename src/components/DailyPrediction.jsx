import { useEffect, useState } from "react";
import { generateAnalysis } from "../utils/localAI";

function DailyPrediction() {
  const [prediction, setPrediction] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // استخدم دالة محلية لمحاكاة التنبؤ
    setTimeout(() => {
      setPrediction(generateAnalysis({ 1: 3, 2: 4, 3: 5, 4: 2, 5: 4 }));
      setLoading(false);
    }, 800);
  }, []);

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-950 to-black text-yellow-400 p-6">
      <h1 className="text-3xl font-bold mb-6">🔮 تنبؤ اليوم</h1>
      {loading ? (
        <p className="text-lg animate-pulse">...السحر يُستدعى الآن</p>
      ) : (
        <p className="max-w-lg text-lg bg-black/40 p-4 rounded-xl shadow-xl leading-relaxed">
          {prediction}
        </p>
      )}
    </div>
  );
}

export default DailyPrediction;