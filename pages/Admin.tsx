
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PaymentStatus, WithdrawStatus, Task } from '../types';
import { CheckCircle, XCircle, Clock, Search, ShieldAlert, CreditCard, ArrowUpRight, Plus, Trash2, List, Settings, Megaphone, Zap } from 'lucide-react';
import { Navigate } from 'react-router-dom';

const AdminPanel: React.FC = () => {
  const { user, payments, approvePayment, rejectPayment, withdraws, approveWithdraw, rejectWithdraw, tasks, addTask, deleteTask, config, updateConfig } = useApp();
  const [activeTab, setActiveTab] = useState<'payments' | 'withdrawals' | 'tasks' | 'settings'>('payments');
  
  // New Task Form State
  const [taskTitleEn, setTaskTitleEn] = useState('');
  const [taskTitleBn, setTaskTitleBn] = useState('');
  const [taskDescEn, setTaskDescEn] = useState('');
  const [taskDescBn, setTaskDescBn] = useState('');
  const [taskReward, setTaskReward] = useState('');
  const [taskCategory, setTaskCategory] = useState<'DAILY' | 'SPECIAL' | 'WEEKLY'>('DAILY');

  // Config Form State
  const [annEn, setAnnEn] = useState(config.announcement.en);
  const [annBn, setAnnBn] = useState(config.announcement.bn);
  const [speed, setSpeed] = useState(config.marqueeSpeed);

  // Simple Auth Check
  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  const pendingPayments = payments.filter(p => p.status === PaymentStatus.PENDING);
  const pendingWithdraws = withdraws.filter(w => w.status === WithdrawStatus.PENDING);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    addTask({
      title: { en: taskTitleEn, bn: taskTitleBn },
      description: { en: taskDescEn, bn: taskDescBn },
      reward: parseFloat(taskReward),
      category: taskCategory
    });
    // Reset Form
    setTaskTitleEn(''); setTaskTitleBn(''); setTaskDescEn(''); setTaskDescBn(''); setTaskReward('');
  };

  const handleSaveConfig = () => {
    updateConfig({
      announcement: { en: annEn, bn: annBn },
      marqueeSpeed: speed
    });
    alert('Platform settings updated successfully!');
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
         <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
               <ShieldAlert className="text-red-500" /> Admin Command Center
            </h2>
            <p className="text-slate-400">Manage finances and platform tasks</p>
         </div>
         <div className="flex flex-wrap gap-2">
            <button 
                onClick={() => setActiveTab('payments')}
                className={`px-6 py-2 rounded-xl font-bold transition-all flex items-center gap-2 ${activeTab === 'payments' ? 'bg-blue-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'}`}
            >
                <CreditCard size={18} /> Payments ({pendingPayments.length})
            </button>
            <button 
                onClick={() => setActiveTab('withdrawals')}
                className={`px-6 py-2 rounded-xl font-bold transition-all flex items-center gap-2 ${activeTab === 'withdrawals' ? 'bg-blue-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'}`}
            >
                <ArrowUpRight size={18} /> Withdrawals ({pendingWithdraws.length})
            </button>
            <button 
                onClick={() => setActiveTab('tasks')}
                className={`px-6 py-2 rounded-xl font-bold transition-all flex items-center gap-2 ${activeTab === 'tasks' ? 'bg-blue-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'}`}
            >
                <List size={18} /> Tasks
            </button>
            <button 
                onClick={() => setActiveTab('settings')}
                className={`px-6 py-2 rounded-xl font-bold transition-all flex items-center gap-2 ${activeTab === 'settings' ? 'bg-blue-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'}`}
            >
                <Settings size={18} /> Settings
            </button>
         </div>
      </div>

      {activeTab === 'payments' && (
        <div className="bg-slate-900 border border-slate-800 rounded-[40px] overflow-hidden">
            <div className="p-8 border-b border-slate-800">
               <h3 className="text-xl font-bold flex items-center gap-2">
                  <CreditCard className="text-blue-500" /> Subscription Payments
               </h3>
            </div>
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="bg-slate-800/50 text-slate-500 text-xs uppercase font-black tracking-widest">
                     <tr>
                        <th className="px-8 py-4">User Details</th>
                        <th className="px-8 py-4">Plan & Amount</th>
                        <th className="px-8 py-4">Transaction Info</th>
                        <th className="px-8 py-4">Actions</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                     {pendingPayments.length > 0 ? pendingPayments.map(p => (
                       <tr key={p.id} className="hover:bg-slate-800/30 transition-colors">
                          <td className="px-8 py-6">
                             <p className="font-bold text-white">{p.userName}</p>
                             <p className="text-xs text-slate-500">ID: {p.userId}</p>
                          </td>
                          <td className="px-8 py-6">
                             <p className="font-bold text-blue-400">{p.planName}</p>
                             <p className="text-xs font-bold text-slate-200">{p.amount} BDT</p>
                          </td>
                          <td className="px-8 py-6">
                             <div className="flex items-center gap-2 mb-1">
                                <span className="text-[10px] bg-slate-700 text-slate-200 px-2 py-0.5 rounded font-black uppercase">{p.method}</span>
                                <p className="text-xs font-mono font-bold text-amber-400">{p.senderNumber}</p>
                             </div>
                             <p className="text-[10px] text-slate-500 font-mono">TXID: {p.transactionId}</p>
                          </td>
                          <td className="px-8 py-6">
                             <div className="flex items-center gap-3">
                                <button onClick={() => approvePayment(p.id)} className="p-2 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white rounded-xl transition-all"><CheckCircle size={20} /></button>
                                <button onClick={() => rejectPayment(p.id)} className="p-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all"><XCircle size={20} /></button>
                             </div>
                          </td>
                       </tr>
                     )) : (
                       <tr><td colSpan={4} className="px-8 py-20 text-center text-slate-600 italic">No pending payment requests</td></tr>
                     )}
                  </tbody>
               </table>
            </div>
        </div>
      )}

      {activeTab === 'withdrawals' && (
        <div className="bg-slate-900 border border-slate-800 rounded-[40px] overflow-hidden">
            <div className="p-8 border-b border-slate-800">
               <h3 className="text-xl font-bold flex items-center gap-2">
                  <ArrowUpRight className="text-emerald-500" /> Withdrawal Requests
               </h3>
            </div>
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="bg-slate-800/50 text-slate-500 text-xs uppercase font-black tracking-widest">
                     <tr>
                        <th className="px-8 py-4">Earner</th>
                        <th className="px-8 py-4">Amount</th>
                        <th className="px-8 py-4">Method & Account</th>
                        <th className="px-8 py-4">Actions</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                     {pendingWithdraws.length > 0 ? pendingWithdraws.map(w => (
                       <tr key={w.id} className="hover:bg-slate-800/30 transition-colors">
                          <td className="px-8 py-6">
                             <p className="font-bold text-white">{w.userName}</p>
                             <p className="text-xs text-slate-500">UID: {w.userId}</p>
                          </td>
                          <td className="px-8 py-6"><p className="text-xl font-black text-emerald-400">{w.amount} BDT</p></td>
                          <td className="px-8 py-6">
                             <div className="flex items-center gap-2 mb-1">
                                <span className="text-[10px] bg-slate-700 text-slate-200 px-2 py-0.5 rounded font-black uppercase">{w.method}</span>
                                <p className="text-sm font-mono font-bold text-white">{w.accountDetails}</p>
                             </div>
                          </td>
                          <td className="px-8 py-6">
                             <div className="flex items-center gap-3">
                                <button onClick={() => { if(confirm(`Confirm payout of ${w.amount} BDT?`)) approveWithdraw(w.id); }} className="px-4 py-2 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white rounded-xl transition-all font-bold text-xs">Paid</button>
                                <button onClick={() => rejectWithdraw(w.id)} className="p-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all"><XCircle size={18} /></button>
                             </div>
                          </td>
                       </tr>
                     )) : (
                       <tr><td colSpan={4} className="px-8 py-20 text-center text-slate-600 italic">No pending withdrawal requests</td></tr>
                     )}
                  </tbody>
               </table>
            </div>
        </div>
      )}

      {activeTab === 'tasks' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Add Task Form */}
            <div className="lg:col-span-1">
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sticky top-8">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Plus className="text-blue-500" /> Create New Task</h3>
                    <form onSubmit={handleAddTask} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Title (English)</label>
                            <input required value={taskTitleEn} onChange={e => setTaskTitleEn(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm outline-none focus:border-blue-500" placeholder="e.g. Watch YouTube Video" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Title (Bengali)</label>
                            <input required value={taskTitleBn} onChange={e => setTaskTitleBn(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm outline-none focus:border-blue-500" placeholder="উদা: ইউটিউব ভিডিও দেখুন" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Description (English)</label>
                            <textarea required value={taskDescEn} onChange={e => setTaskDescEn(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm outline-none focus:border-blue-500 h-20" placeholder="Short instructions..." />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Description (Bengali)</label>
                            <textarea required value={taskDescBn} onChange={e => setTaskDescBn(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm outline-none focus:border-blue-500 h-20" placeholder="সংক্ষিপ্ত নির্দেশাবলী..." />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Reward (BDT)</label>
                                <input required type="number" value={taskReward} onChange={e => setTaskReward(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm outline-none focus:border-blue-500" placeholder="10" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Category</label>
                                <select value={taskCategory} onChange={e => setTaskCategory(e.target.value as any)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm outline-none focus:border-blue-500">
                                    <option value="DAILY">Daily</option>
                                    <option value="SPECIAL">Special</option>
                                    <option value="WEEKLY">Weekly</option>
                                </select>
                            </div>
                        </div>
                        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-900/20 mt-4">Add Task</button>
                    </form>
                </div>
            </div>

            {/* Existing Tasks List */}
            <div className="lg:col-span-2">
                <div className="bg-slate-900 border border-slate-800 rounded-[40px] overflow-hidden">
                    <div className="p-8 border-b border-slate-800 flex items-center justify-between">
                        <h3 className="text-xl font-bold flex items-center gap-2"><List className="text-indigo-500" /> Active Platform Tasks</h3>
                        <span className="text-xs text-slate-500 bg-slate-800 px-3 py-1 rounded-full">{tasks.length} Total</span>
                    </div>
                    <div className="divide-y divide-slate-800">
                        {tasks.length > 0 ? tasks.map((task) => (
                            <div key={task.id} className="p-6 flex items-center justify-between hover:bg-slate-800/30 transition-colors">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${task.category === 'DAILY' ? 'bg-blue-500/20 text-blue-400' : 'bg-amber-500/20 text-amber-400'}`}>{task.category}</span>
                                        <h4 className="font-bold text-white">{task.title.en} <span className="text-slate-500 font-normal">| {task.title.bn}</span></h4>
                                    </div>
                                    <p className="text-xs text-slate-400 line-clamp-1">{task.description.en}</p>
                                    <p className="text-xs font-bold text-emerald-400">{task.reward} BDT reward</p>
                                </div>
                                <button onClick={() => deleteTask(task.id)} className="p-3 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-2xl transition-all"><Trash2 size={18} /></button>
                            </div>
                        )) : (
                            <div className="p-20 text-center text-slate-600 italic">No tasks created yet.</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-[40px] p-10 animate-slideUp">
           <div className="mb-10">
              <h3 className="text-2xl font-bold flex items-center gap-3">
                 <Settings className="text-blue-500" /> Platform Configurations
              </h3>
              <p className="text-slate-400 mt-2">Update global settings, announcements, and scroll speeds.</p>
           </div>

           <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-6">
                    <h4 className="font-bold flex items-center gap-2 text-slate-300">
                       <Megaphone size={18} className="text-indigo-400" /> Top Announcement
                    </h4>
                    <div className="space-y-4">
                       <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Notice (English)</label>
                          <textarea 
                            value={annEn} 
                            onChange={e => setAnnEn(e.target.value)} 
                            className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-sm outline-none focus:border-blue-500 h-32"
                            placeholder="Type English notice here..."
                          />
                       </div>
                       <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Notice (Bengali)</label>
                          <textarea 
                            value={annBn} 
                            onChange={e => setAnnBn(e.target.value)} 
                            className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-sm outline-none focus:border-blue-500 h-32"
                            placeholder="বাংলা নোটিশ এখানে লিখুন..."
                          />
                       </div>
                    </div>
                 </div>

                 <div className="space-y-6">
                    <h4 className="font-bold flex items-center gap-2 text-slate-300">
                       <Zap size={18} className="text-amber-400" /> Marquee Animation Speed
                    </h4>
                    <div className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700">
                       <p className="text-sm text-slate-400 mb-6">
                          Adjust the scroll speed. A **lower value** makes it scroll **faster**, while a **higher value** makes it **slower**.
                       </p>
                       <div className="space-y-4">
                          <div className="flex justify-between items-center text-xs font-bold text-slate-500 px-2 uppercase tracking-widest">
                             <span>Fast</span>
                             <span className="text-blue-400 text-lg">{speed}s</span>
                             <span>Slow</span>
                          </div>
                          <input 
                            type="range" 
                            min="5" 
                            max="60" 
                            value={speed} 
                            onChange={e => setSpeed(parseInt(e.target.value))}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                          />
                          <p className="text-[10px] text-center text-slate-500 mt-2 italic">Recommended: 15s - 30s</p>
                       </div>
                    </div>

                    <div className="bg-blue-600/10 border border-blue-500/20 p-6 rounded-3xl">
                       <h5 className="font-bold text-blue-400 mb-2">Admin Tip</h5>
                       <p className="text-xs text-blue-200 leading-relaxed">Changes to the notice bar take effect immediately for all active users on the platform without requiring a page refresh.</p>
                    </div>
                 </div>
              </div>

              <div className="pt-8 border-t border-slate-800">
                 <button 
                  onClick={handleSaveConfig}
                  className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl font-bold shadow-xl shadow-blue-900/20 transition-all flex items-center justify-center gap-2"
                 >
                    <CheckCircle size={20} /> Save Platform Settings
                 </button>
              </div>
           </div>
        </div>
      )}

      <div className="mt-12 text-center text-slate-600 text-sm">
         <p>TARATAREPAY Command Center &bull; Developed by Alamin</p>
      </div>
    </div>
  );
};

export default AdminPanel;
