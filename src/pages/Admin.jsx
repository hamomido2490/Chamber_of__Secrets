
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASS || 'Farida';

export default function Admin() {
  const [input, setInput] = useState('');
  const [authed, setAuthed] = useState(false);
  const [tab, setTab] = useState('questions');
  const navigate = useNavigate();

  // بيانات وهمية للعرض فقط (يمكن ربطها بملفات JSON أو API لاحقًا)
  const [questions, setQuestions] = useState([
    { id: 1, ar: 'هل تفضل قضاء وقتك وحيدًا أم مع الآخرين؟', en: 'Do you prefer spending time alone or with others?' },
    { id: 2, ar: 'كيف تتعامل مع المواقف الجديدة؟', en: 'How do you handle new situations?' }
  ]);
  const [predictions, setPredictions] = useState([
    'اليوم مثالي لتجربة شيء جديد!',
    'ركز على أهدافك وستنجز الكثير.'
  ]);

  const handleLogin = () => {
    if (input === ADMIN_PASSWORD) setAuthed(true);
    else alert('كلمة السر غير صحيحة');
  };

  if (!authed) {
    return (
      <div className="min-h-screen crystal-bg flex flex-col items-center justify-center p-8">
        <div className="bg-[#2A2356]/90 rounded-xl p-8 shadow-lg max-w-md w-full text-center">
          <h1 className="text-2xl text-[#FFD700] mb-6 font-cinzel">لوحة الإدارة</h1>
          <input
            type="password"
            placeholder="كلمة السر"
            className="px-4 py-2 rounded mb-4 w-full text-center"
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <button
            onClick={handleLogin}
            className="px-6 py-2 bg-[#FFD700] text-[#2A2356] rounded font-bold hover:bg-[#E6C200] transition-colors w-full"
          >دخول</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen crystal-bg flex flex-col items-center justify-center p-8">
      <div className="bg-[#2A2356]/90 rounded-xl p-8 shadow-lg max-w-2xl w-full text-center">
        <h1 className="text-2xl text-[#FFD700] mb-6 font-cinzel">لوحة الإدارة</h1>
        <div className="flex gap-4 justify-center mb-6">
          <button onClick={() => setTab('questions')} className={`px-4 py-2 rounded font-bold ${tab==='questions' ? 'bg-[#FFD700] text-[#2A2356]' : 'bg-[#2A2356] text-[#FFD700] border border-[#FFD700]/40'}`}>الأسئلة</button>
          <button onClick={() => setTab('predictions')} className={`px-4 py-2 rounded font-bold ${tab==='predictions' ? 'bg-[#FFD700] text-[#2A2356]' : 'bg-[#2A2356] text-[#FFD700] border border-[#FFD700]/40'}`}>التنبؤات</button>
        </div>
        {tab === 'questions' && (
          <div>
            <h2 className="text-[#FFD700] text-xl mb-4">تعديل الأسئلة</h2>
            <ul className="text-white/90 text-md mb-4">
              {questions.map(q => (
                <li key={q.id} className="mb-2">{q.id}. {q.ar} / {q.en}</li>
              ))}
            </ul>
            <button className="px-4 py-2 bg-[#FFD700] text-[#2A2356] rounded font-bold hover:bg-[#E6C200] transition-colors">+ إضافة سؤال</button>
          </div>
        )}
        {tab === 'predictions' && (
          <div>
            <h2 className="text-[#FFD700] text-xl mb-4">تعديل التنبؤات اليومية</h2>
            <ul className="text-white/90 text-md mb-4">
              {predictions.map((p, i) => (
                <li key={i} className="mb-2">{p}</li>
              ))}
            </ul>
            <button className="px-4 py-2 bg-[#FFD700] text-[#2A2356] rounded font-bold hover:bg-[#E6C200] transition-colors">+ إضافة تنبؤ</button>
          </div>
        )}
        <button onClick={() => navigate('/')} className="mt-8 px-6 py-2 bg-[#FFD700] text-[#2A2356] rounded font-bold hover:bg-[#E6C200] transition-colors">العودة للرئيسية</button>
      </div>
    </div>
  );
}
