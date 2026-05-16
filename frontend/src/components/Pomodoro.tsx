import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Coffee, Zap, Settings } from 'lucide-react';

export function Pomodoro() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'work' | 'break'>('work');

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearInterval(interval);
      // Play sound here
      setMode(m => m === 'work' ? 'break' : 'work');
      setTimeLeft(mode === 'work' ? 5 * 60 : 25 * 60);
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="flex items-center gap-2 mb-4 bg-white/5 px-4 py-1.5 rounded-full border border-white/5">
         {mode === 'work' ? <Zap size={14} className="text-amber-400 fill-amber-400" /> : <Coffee size={14} className="text-emerald-400" />}
         <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300">{mode === 'work' ? 'Deep Work' : 'Short Break'}</span>
      </div>
      
      <div className="text-7xl font-mono font-bold mb-8 glow-text tracking-tighter text-white">
        {formatTime(timeLeft)}
      </div>

      <div className="flex gap-4">
        <button 
          onClick={() => setIsActive(!isActive)}
          className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-95 ${
            isActive ? 'bg-white/10 text-white border border-white/10' : 'bg-violet-600 text-white shadow-violet-500/40 hover:scale-105'
          }`}
        >
          {isActive ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
        </button>
        <button 
          onClick={() => { setIsActive(false); setTimeLeft(25 * 60); }}
          className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
        >
          <RotateCcw size={24} />
        </button>
        <button className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all">
          <Settings size={24} />
        </button>
      </div>

      <div className="mt-8 flex gap-2">
         {[1, 2, 3, 4].map(i => (
           <div key={i} className={`w-2 h-2 rounded-full ${i <= 2 ? 'bg-violet-500' : 'bg-white/10'}`} />
         ))}
      </div>
      <p className="mt-3 text-[10px] font-medium text-slate-500 uppercase tracking-widest">2 of 4 sessions complete</p>
    </div>
  );
}
