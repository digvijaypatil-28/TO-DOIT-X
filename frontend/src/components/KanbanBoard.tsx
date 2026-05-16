import { DndContext, closestCorners, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useTaskStore } from '../store/useTaskStore';
import { Zap, Clock, MoreVertical } from 'lucide-react';
import { motion } from 'framer-motion';

export function KanbanBoard() {
  const { tasks, updateTask } = useTaskStore();
  const columns = ['pending', 'in-progress', 'review', 'completed'];

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id as string;
    const newStatus = over.id as string;

    if (columns.includes(newStatus)) {
      updateTask(taskId, { status: newStatus });
    }
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
      <div className="flex gap-6 h-full overflow-x-auto pb-4 custom-scrollbar">
        {columns.map(status => (
          <div key={status} className="w-80 shrink-0 flex flex-col">
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${
                  status === 'completed' ? 'bg-emerald-500' : 
                  status === 'in-progress' ? 'bg-blue-500' : 
                  'bg-slate-500'
                }`} />
                {status.replace('-', ' ')}
              </h3>
            </div>
            
            <SortableContext id={status} items={tasks.filter(t => t.status === status).map(t => t._id)} strategy={verticalListSortingStrategy}>
              <div 
                id={status}
                className="flex-1 bg-white/[0.02] border border-white/5 rounded-2xl p-4 space-y-4 min-h-[500px]"
              >
                {tasks.filter(t => t.status === status).map(task => (
                  <SortableTaskCard key={task._id} task={task} />
                ))}
              </div>
            </SortableContext>
          </div>
        ))}
      </div>
    </DndContext>
  );
}

function SortableTaskCard({ task }: { task: any }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: task._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <motion.div 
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
            <span className="text-[10px]">Active</span>
          </div>
          <div className="w-6 h-6 rounded-full bg-violet-600 border-2 border-[#0d0d0f] flex items-center justify-center">
            <Zap size={10} className="text-white fill-white" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
