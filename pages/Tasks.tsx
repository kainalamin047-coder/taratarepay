
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../constants';
import { CheckCircle2, Play, Image as ImageIcon, Timer, AlertCircle } from 'lucide-react';

const Tasks: React.FC = () => {
  const { user, language, completeTask, taskHistory, tasks } = useApp();
  const t = TRANSLATIONS[language];
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const isTaskDone = (taskId: string) => {
    const today = new Date().toDateString();
    return taskHistory.some(h => h.taskId === taskId && new Date(h.date).toDateString() === today);
  };

  const handleComplete = (taskId: string) => {
    setIsUploading(true);
    // Simulate API delay
    setTimeout(() => {
      completeTask(taskId);
      setIsUploading(false);
      setSelectedTask(null);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold">{t.tasks}</h2>
        <p className="text-slate-400">Complete your daily quotas and earn rewards</p>
      </div>

      {tasks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => {
            const done = isTaskDone(task.id);
            return (
              <div 
                key={task.id} 
                className={`bg-slate-900 border ${done ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-slate-800'} p-6 rounded-2xl transition-all hover:border-slate-600 relative overflow-hidden`}
              >
                {done && (
                  <div className="absolute top-2 right-2 text-emerald-500">
                    <CheckCircle2 size={24} />
                  </div>
                )}
                
                <div className="mb-4">
                  <span className="inline-block bg-blue-900/40 text-blue-400 text-xs font-bold px-2 py-1 rounded mb-2">
                    {task.category}
                  </span>
                  <h3 className="text-xl font-bold">{task.title[language]}</h3>
                </div>
                
                <p className="text-slate-400 text-sm mb-6 h-10 overflow-hidden line-clamp-2">
                  {task.description[language]}
                </p>

                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2 text-amber-400 font-bold">
                    <span className="text-2xl">{task.reward}</span>
                    <span className="text-sm">BDT</span>
                  </div>
                  <div className="flex items-center space-x-1 text-slate-500 text-xs">
                    <Timer size={14} />
                    <span>30s approx</span>
                  </div>
                </div>

                <button 
                  disabled={done || isUploading}
                  onClick={() => setSelectedTask(task.id)}
                  className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center space-x-2 ${
                    done ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-900/20'
                  }`}
                >
                  {done ? (
                    <><span>{t.history}</span></>
                  ) : (
                    <>
                      <Play size={18} fill="currentColor" />
                      <span>{t.complete_task}</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-slate-900/50 border border-dashed border-slate-800 rounded-3xl p-20 text-center flex flex-col items-center gap-4">
           <AlertCircle size={48} className="text-slate-700" />
           <p className="text-slate-500 font-medium">No tasks are currently available. Check back later!</p>
        </div>
      )}

      {/* Task Completion Modal */}
      {selectedTask && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-8 animate-slideUp">
             <h3 className="text-2xl font-bold mb-2">Submit Proof</h3>
             <p className="text-slate-400 mb-6">Take a screenshot of the completed activity and upload it below.</p>
             
             <div className="aspect-video bg-slate-800 border-2 border-dashed border-slate-700 rounded-2xl flex flex-col items-center justify-center mb-6 hover:border-blue-500 transition-colors cursor-pointer group">
                <ImageIcon size={48} className="text-slate-600 group-hover:text-blue-400 transition-colors mb-2" />
                <span className="text-sm text-slate-500">Tap to upload screenshot</span>
             </div>

             <div className="space-y-4">
                <button 
                  onClick={() => handleComplete(selectedTask)}
                  className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-xl font-bold shadow-xl shadow-blue-900/20 transition-all flex items-center justify-center"
                >
                  {isUploading ? (
                    <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <span>{t.submit}</span>
                  )}
                </button>
                <button 
                  onClick={() => setSelectedTask(null)}
                  className="w-full text-slate-400 hover:text-slate-200 py-2 transition-colors"
                >
                  Cancel
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
