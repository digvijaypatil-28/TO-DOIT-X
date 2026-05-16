import { Zap, Clock, MoreVertical } from 'lucide-react';
import { motion } from 'framer-motion';

export function TaskCard({ task }: { task: any }) {
  return (
    <motion.div 
      layout
      className="glass-card p-4 hover:border-white/20 transition-all cursor-grab active:cursor-grabbing group"
    >
      <div className="flex justify-between items-start mb-3">
         <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider ${
           task.priority === 'high' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'
         }`}>
           {task.priority}
         </span>
         <button className="text-slate-500 hover:text-white transition-colors">
            <MoreVertical size={14} />
         </button>
      </div>
      
      <h4 className="text-sm font-medium mb-4 leading-relaxed">{task.title}</h4>
      
      <div className="flex justify-between items-center border-t border-white/5 pt-3">
         <div className="flex items-center gap-2 text-slate-500">
            <Clock size={12} />
            <span className="text-[10px]">2 days left</span>
         </div>
         <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-violet-600 border-2 border-[#0d0d0f] flex items-center justify-center">
               <Zap size={10} className="text-white fill-white" />
            </div>
         </div>
      </div>
    </motion.div>
  );
}
