import { useState, useEffect } from 'react';
import { Smile, Send } from 'lucide-react';
import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000/api' });
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function MoodLogger() {
  const [score, setScore] = useState(3);
  const [note, setNote] = useState('');
  const [moods, setMoods] = useState<any[]>([]);

  useEffect(() => {
    fetchMoods();
  }, []);

  const fetchMoods = async () => {
    try {
      const res = await api.get('/mood');
      setMoods(res.data);
    } catch (error) {}
  };

  const handleLog = async () => {
    try {
      await api.post('/mood', { score, note });
      fetchMoods();
      setNote('');
    } catch (error) {}
  };

  const emojis = ['😡', '😔', '😐', '😊', '🤩'];

  return (
    <div className="flex flex-col h-full">
       <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
         <Smile size={18} className="text-amber-400" />
         Mood Journal
       </h3>
       <div className="flex-1 flex flex-col justify-between">
          <div className="flex justify-between px-2 mb-6">
             {emojis.map((emoji, i) => (
               <button 
                key={i} 
                onClick={() => setScore(i + 1)}
                className={`text-4xl transition-all ${score === i + 1 ? 'scale-125 grayscale-0 drop-shadow-[0_0_10px_rgba(251,191,36,0.4)]' : 'grayscale hover:grayscale-0'}`}
               >
                 {emoji}
               </button>
             ))}
          </div>
          
          <div className="relative mb-4">
             <textarea 
               placeholder="How are you really feeling?"
               className="w-full glass-input min-h-[80px] text-sm py-3 resize-none"
               value={note}
               onChange={(e) => setNote(e.target.value)}
             />
             <button 
              onClick={handleLog}
              className="absolute right-2 bottom-2 p-2 bg-violet-600 rounded-lg hover:bg-violet-500 transition-colors"
             >
                <Send size={16} />
             </button>
          </div>

          <div className="space-y-2 overflow-y-auto max-h-32 pr-2 custom-scrollbar">
             {moods.map((m, i) => (
               <div key={i} className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center gap-3">
                  <span className="text-xl">{emojis[m.score - 1]}</span>
                  <div className="flex-1 overflow-hidden">
                     <p className="text-[10px] text-slate-500 font-bold uppercase">{new Date(m.date).toLocaleDateString()}</p>
                     <p className="text-xs truncate">{m.note || 'No note added'}</p>
                  </div>
               </div>
             ))}
          </div>
       </div>
    </div>
  );
}
