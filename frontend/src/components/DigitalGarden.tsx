import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';

export function DigitalGarden() {
  return (
    <div className="relative flex flex-col items-center justify-center h-full group">
       {/* Background Glow */}
       <div className="absolute w-64 h-64 bg-emerald-500/20 rounded-full blur-[100px] -z-10 group-hover:bg-emerald-500/30 transition-all duration-1000" />
       
       {/* The Plant */}
       <div className="relative">
          {/* Leaves */}
          <motion.div 
            animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.02, 0.98, 1] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="text-emerald-500 drop-shadow-[0_0_30px_rgba(16,185,129,0.4)]"
          >
             <Leaf size={120} className="fill-emerald-500/20" />
          </motion.div>
          
          {/* Sparkles */}
          <motion.div 
            animate={{ opacity: [0, 1, 0], y: [-20, -60] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
            className="absolute top-0 left-1/2 w-1 h-1 bg-white rounded-full blur-[1px]"
          />
          <motion.div 
            animate={{ opacity: [0, 1, 0], y: [-10, -50] }}
            transition={{ repeat: Infinity, duration: 2.5, delay: 1 }}
            className="absolute top-10 right-0 w-1 h-1 bg-white rounded-full blur-[1px]"
          />
       </div>

       <div className="mt-8 text-center">
          <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-[0.2em] mb-1">Oak Sapling</h4>
          <p className="text-[10px] text-slate-500 font-medium">Evolution Level 4 • Health 98%</p>
          
          <div className="mt-4 w-48 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
             <motion.div 
               initial={{ width: 0 }}
               animate={{ width: "75%" }}
               transition={{ duration: 2, ease: "circOut" }}
               className="h-full bg-gradient-to-r from-emerald-600 to-teal-400 shadow-[0_0_15px_rgba(16,185,129,0.5)]"
             />
          </div>
          <p className="mt-2 text-[9px] text-slate-600 uppercase font-bold">125 XP to Next Bloom</p>
       </div>
    </div>
  );
}
