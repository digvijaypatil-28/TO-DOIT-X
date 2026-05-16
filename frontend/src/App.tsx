import { useState, useEffect } from 'react';
import { Layout, CheckSquare, BarChart2, Calendar, Settings, Zap, Target, Leaf, User, Plus, Moon, Sun, LogOut, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTaskStore } from './store/useTaskStore';
import { useAuthStore } from './store/useAuthStore';
import { parseSmartTask } from './utils/smartParser';
import { KanbanBoard } from './components/KanbanBoard';
import { Pomodoro } from './components/Pomodoro';
import { DigitalGarden } from './components/DigitalGarden';
import { Analytics } from './components/Analytics';
import { MoodLogger } from './components/MoodLogger';
import { HabitTracker } from './components/HabitTracker';
import { Auth } from './Auth';

function App() {
  const { tasks, fetchTasks, addTask, updateTask } = useTaskStore();
  const { token, user, logout, checkAuth } = useAuthStore();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [input, setInput] = useState('');
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);


  useEffect(() => {
    if (token) {
      fetchTasks();
    }
  }, [token, fetchTasks]);


  if (!token) {
    return <Auth />;
  }

  const handleAdd = () => {
    if (!input.trim()) return;
    const parsed = parseSmartTask(input);
    addTask(parsed.title); 
    setInput('');
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-[#0a0a0b] text-slate-200' : 'bg-slate-50 text-slate-900'} flex overflow-hidden transition-colors duration-500`}>
      <aside className={`w-20 md:w-64 border-r ${isDark ? 'border-white/5 bg-[#0d0d0f]' : 'border-slate-200 bg-white'} flex flex-col shrink-0 z-20`}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/20">
            <Zap size={24} className="text-white fill-white" />
          </div>
          <span className="text-xl font-bold hidden md:block tracking-tight">TO-DOIT <span className="text-violet-500">X</span></span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavItem icon={<Layout size={20}/>} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} isDark={isDark} />
          <NavItem icon={<CheckSquare size={20}/>} label="Tasks" active={activeTab === 'tasks'} onClick={() => setActiveTab('tasks')} isDark={isDark} />
          <NavItem icon={<Target size={20}/>} label="Kanban" active={activeTab === 'kanban'} onClick={() => setActiveTab('kanban')} isDark={isDark} />
          <NavItem icon={<Calendar size={20}/>} label="Calendar" active={activeTab === 'calendar'} onClick={() => setActiveTab('calendar')} isDark={isDark} />
          <NavItem icon={<Leaf size={20}/>} label="Garden" active={activeTab === 'garden'} onClick={() => setActiveTab('garden')} isDark={isDark} />
          <NavItem icon={<BarChart2 size={20}/>} label="Analytics" active={activeTab === 'analytics'} onClick={() => setActiveTab('analytics')} isDark={isDark} />
        </nav>

        <div className="p-4 border-t border-white/5 space-y-2">
          <NavItem icon={<Settings size={20}/>} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} isDark={isDark} />
          <div className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100'}`}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center">
              <User size={16} className="text-white" />
            </div>
            <div className="hidden md:block flex-1">
              <p className="text-xs font-semibold">{user?.name || 'Explorer'}</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase">Level {user?.level || 1}</p>
            </div>
            <button onClick={logout} className="text-slate-500 hover:text-red-500 transition-colors">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-4 md:p-8 relative">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
               {activeTab === 'dashboard' && 'Daily Overview'}
               {activeTab === 'tasks' && 'My Tasks'}
               {activeTab === 'kanban' && 'Workflow Board'}
               {activeTab === 'garden' && 'Digital Garden'}
               {activeTab === 'analytics' && 'Performance Hub'}
            </h1>
            <p className="text-slate-500 text-sm font-medium mt-1">You have {tasks.filter(t => t.status !== 'completed').length} pending tasks.</p>
          </div>
          
          <div className="flex w-full md:w-auto gap-3">
             <div className="flex-1 md:w-[400px] relative group">
                <input 
                  type="text" 
                  placeholder="Smart Entry: Project deadline !high #work..." 
                  className={`w-full glass-input pr-12 h-12 ${!isDark && 'bg-slate-100 border-slate-200 text-slate-900'}`}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                />
                <button 
                  onClick={handleAdd}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center hover:bg-violet-500 transition-colors shadow-lg shadow-violet-600/20"
                >
                  <Plus size={18} className="text-white" />
                </button>
             </div>
             <div className={`p-3 rounded-xl border flex items-center justify-center cursor-pointer transition-all ${isDark ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-white border-slate-200 hover:bg-slate-50'}`} onClick={() => setIsDark(!isDark)}>
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
             </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[160px]"
            >
              <div className="md:col-span-8 md:row-span-3 glass-card p-6 flex flex-col overflow-hidden">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <CheckSquare size={20} className="text-violet-500" />
                  Task Feed
                </h3>
                <div className="flex-1 space-y-3 overflow-y-auto pr-2 custom-scrollbar">
                  {tasks.length > 0 ? tasks.map(task => (
                    <TaskItemExtended 
                      key={task._id} 
                      task={task}
                      onToggle={() => updateTask(task._id, { status: task.status === 'completed' ? 'pending' : 'completed' })}
                      onUpdateSubtask={(subIndex, completed) => {
                         const newSubtasks = [...task.subtasks];
                         newSubtasks[subIndex].completed = completed;
                         updateTask(task._id, { subtasks: newSubtasks });
                      }}
                    />
                  )) : (
                    <div className="flex flex-col items-center justify-center h-full text-slate-500 opacity-50">
                      <CheckSquare size={48} className="mb-4" />
                      <p>All clear! Ready for new challenges?</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="md:col-span-4 md:row-span-2 glass-card p-6">
                <Pomodoro />
              </div>

              <div className="md:col-span-4 md:row-span-2 glass-card p-6">
                <MoodLogger />
              </div>

              <div className="md:col-span-4 md:row-span-2 glass-card p-6">
                <DigitalGarden />
              </div>

              <div className="md:col-span-4 md:row-span-2 glass-card p-6">
                <HabitTracker />
              </div>

              <div className="md:col-span-8 md:row-span-1 glass-card p-6 flex items-center justify-around">
                 <InsightStat label="Finished" value={tasks.filter(t => t.status === 'completed').length} trend="Tasks" />
                 <div className="w-px h-12 bg-white/5" />
                 <InsightStat label="Experience" value={user?.xp || 0} trend={`Level ${user?.level || 1}`} />
                 <div className="w-px h-12 bg-white/5" />
                 <InsightStat label="Next Goal" value="95%" trend="+2%" />
              </div>
            </motion.div>
          )}

          {activeTab === 'kanban' && (
            <motion.div key="kanban" className="h-[calc(100vh-200px)]">
              <KanbanBoard />
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div key="analytics">
              <Analytics />
            </motion.div>
          )}

          {activeTab === 'garden' && (
             <motion.div key="garden" className="flex items-center justify-center h-[600px]">
                <DigitalGarden />
             </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick, isDark }: { icon: any, label: string, active?: boolean, onClick: () => void, isDark: boolean }) {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
        active 
          ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/40' 
          : `${isDark ? 'text-slate-400 hover:bg-white/5 hover:text-white' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'}`
      }`}
    >
      {icon}
      <span className="text-sm font-medium hidden md:block">{label}</span>
    </div>
  );
}

function TaskItemExtended({ task, onToggle, onUpdateSubtask }: { task: any, onToggle: () => void, onUpdateSubtask: (i: number, c: boolean) => void }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`flex flex-col gap-2 p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition-all group ${task.status === 'completed' ? 'opacity-50' : ''}`}>
      <div className="flex items-center gap-3">
        <button 
          onClick={onToggle}
          className={`w-6 h-6 rounded-lg border-2 transition-all flex items-center justify-center ${task.status === 'completed' ? 'bg-violet-600 border-violet-600' : 'border-white/20 group-hover:border-violet-500'}`}
        >
          {task.status === 'completed' && <Zap size={12} className="text-white fill-white" />}
        </button>
        <div className="flex-1 text-sm font-medium cursor-pointer" onClick={() => setExpanded(!expanded)}>{task.title}</div>
        <div className="flex items-center gap-2">
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${task.priority === 'high' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'}`}>
            {task.priority}
          </span>
          <button onClick={() => setExpanded(!expanded)} className="text-slate-500">
             {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden pl-9 space-y-2"
          >
             {task.subtasks?.map((sub: any, i: number) => (
               <div key={i} className="flex items-center gap-2 group/sub">
                  <button 
                    onClick={() => onUpdateSubtask(i, !sub.completed)}
                    className={`w-4 h-4 rounded border transition-all ${sub.completed ? 'bg-violet-500 border-violet-500' : 'border-white/20'}`}
                  >
                    {sub.completed && <Zap size={8} className="text-white" />}
                  </button>
                  <span className={`text-xs ${sub.completed ? 'line-through text-slate-500' : 'text-slate-300'}`}>{sub.title}</span>
               </div>
             ))}
             {(!task.subtasks || task.subtasks.length === 0) && (
               <p className="text-[10px] text-slate-500 italic">No subtasks defined.</p>
             )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function InsightStat({ label, value, trend }: { label: string, value: any, trend: string }) {
  return (
    <div className="text-center">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-1">{label}</p>
      <div className="flex items-baseline justify-center gap-2">
        <span className="text-xl font-bold">{value}</span>
        <span className="text-[10px] font-bold text-emerald-400">{trend}</span>
      </div>
    </div>
  );
}

export default App;
