import OpenAI from "openai";

const client = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true, 
  // ⚠️ ملاحظة: الأفضل تستخدم مفتاح API في backend علشان يفضل آمن
});

// دالة OpenAI (GPT-4o-mini)
export async function getDailyPrediction() {
  const today = new Date().toISOString().split("T")[0];
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: "أنت عرّاف غامض. اكتب رسالة قصيرة (جملة أو جملتين) كتنبؤ يومي سحري. اجعلها عميقة ومثيرة للفضول."
      },
      {
        role: "user",
        content: `أعطني تنبؤًا قصيرًا لليوم ${today} باللغة العربية.`
      }
    ],
    max_tokens: 60,
    temperature: 0.9
  });
  return response.choices[0].message.content;
}

// دالة Hugging Face (Llama-3-8b-instruct)
const HF_API_URL = 'https://api-inference.huggingface.co/models/meta-llama/Llama-3-8b-instruct';
const HF_API_KEY = import.meta.env.VITE_HF_API_KEY;

export async function askAI(prompt, lang = 'ar') {
  if (!HF_API_KEY) throw new Error('يرجى إضافة مفتاح Hugging Face في .env');
  const headers = {
    'Authorization': `Bearer ${HF_API_KEY}`,
    'Content-Type': 'application/json'
  };
  const body = JSON.stringify({
    inputs: prompt,
    parameters: { max_new_tokens: 200, temperature: 0.7 },
    options: { use_cache: true, wait_for_model: true }
  });
  const res = await fetch(HF_API_URL, { method: 'POST', headers, body });
  if (!res.ok) throw new Error('AI API Error');
  const data = await res.json();
  if (Array.isArray(data) && data[0]?.generated_text) return data[0].generated_text;
  if (data?.generated_text) return data.generated_text;
  return JSON.stringify(data);
}