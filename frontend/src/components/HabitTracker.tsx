import { useState, useEffect } from 'react';
import { Zap, Plus, Check } from 'lucide-react';
import { useHabitStore } from '../store/useHabitStore';

export function HabitTracker() {
  const { habits, fetchHabits, toggleHabit, addHabit } = useHabitStore();
  const [newName, setNewName] = useState('');

  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  const handleAdd = () => {
    if (!newName.trim()) return;
    addHabit(newName, '#7c3aed');
    setNewName('');
  };

  return (
    <div className="flex flex-col h-full">
       <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
         <Zap size={18} className="text-amber-500" />
         Daily Habits
       </h3>
       
       <div className="flex gap-2 mb-6">
          <input 
            type="text" 
            placeholder="New habit..." 
            className="flex-1 glass-input text-xs"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
          <button 
            onClick={handleAdd}
            className="w-10 h-10 bg-violet-600 rounded-xl flex items-center justify-center hover:bg-violet-500 transition-all"
          >
             <Plus size={18} />
          </button>
       </div>

       <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
          {habits.map(habit => {
            const isCompletedToday = habit.completedDates.some(d => 
              new Date(d).toDateString() === new Date().toDateString()
            );

            return (
              <div key={habit._id} className="flex items-center gap-3 group">
                 <button 
                  onClick={() => toggleHabit(habit._id)}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    isCompletedToday ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/40' : 'bg-white/5 border border-white/10 text-slate-500 hover:border-violet-500'
                  }`}
                 >
                    {isCompletedToday ? <Check size={18} /> : <Zap size={16} />}
                 </button>
                 <div className="flex-1">
                    <p className="text-sm font-bold">{habit.name}</p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">{habit.streak} Day Streak</p>
                 </div>
                 <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(i => (
                       <div key={i} className={`w-1 h-5 rounded-full ${i <= (habit.streak % 5 || (habit.streak > 0 ? 5 : 0)) ? 'bg-violet-500' : 'bg-white/5'}`} />
                    ))}
                 </div>
              </div>
            );
          })}
       </div>
    </div>
  );
}
