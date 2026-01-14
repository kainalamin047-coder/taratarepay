
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS, PLANS } from '../constants';
import { WithdrawStatus } from '../types';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, Clock, Banknote, Landmark } from 'lucide-react';

const Wallet: React.FC = () => {
  const { user, language, withdraw, withdraws } = useApp();
  const t = TRANSLATIONS[language];
  const [showModal, setShowModal] = useState(false);
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('bkash');
  const [details, setDetails] = useState('');

  if (!user) return null;

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(amount);
    if (!isNaN(val)) {
      withdraw(val, method, details);
      setShowModal(false);
      setAmount('');
      setDetails('');
    }
  };

  const getStatusColor = (status: WithdrawStatus) => {
    switch(status) {
      case WithdrawStatus.PENDING: return 'text-amber-400 bg-amber-400/10';
      case WithdrawStatus.APPROVED: return 'text-emerald-400 bg-emerald-400/10';
      case WithdrawStatus.REJECTED: return 'text-red-400 bg-red-400/10';
      default: return 'text-slate-400 bg-slate-400/10';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">{t.wallet}</h2>
          <p className="text-slate-400">Manage your funds and withdraw earnings</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-blue-900/20"
        >
          <ArrowUpRight size={20} />
          {t.withdraw}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
           <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
              <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                 <h3 className="font-bold flex items-center gap-2">
                    <Clock size={18} className="text-slate-500" />
                    Withdraw History
                 </h3>
              </div>
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-slate-800/50 text-slate-500 text-xs uppercase tracking-wider">
                       <tr>
                          <th className="px-6 py-4">{t.date}</th>
                          <th className="px-6 py-4">Method</th>
                          <th className="px-6 py-4">Amount</th>
                          <th className="px-6 py-4">{t.status}</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                       {withdraws.length > 0 ? withdraws.map(w => (
                         <tr key={w.id} className="hover:bg-slate-800/30 transition-colors">
                            <td className="px-6 py-4 text-sm">{new Date(w.date).toLocaleDateString()}</td>
                            <td className="px-6 py-4 text-sm font-medium">{w.method.toUpperCase()}</td>
                            <td className="px-6 py-4 text-sm font-bold">{w.amount} BDT</td>
                            <td className="px-6 py-4">
                               <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${getStatusColor(w.status)}`}>
                                  {w.status}
                               </span>
                            </td>
                         </tr>
                       )) : (
                         <tr>
                           <td colSpan={4} className="px-6 py-10 text-center text-slate-500">No withdrawal records found</td>
                         </tr>
                       )}
                    </tbody>
                 </table>
              </div>
           </div>
        </div>

        <div className="space-y-6">
           <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-3xl text-white shadow-xl shadow-blue-900/10">
              <div className="flex justify-between items-start mb-10">
                 <div className="p-3 bg-white/10 rounded-2xl"><WalletIcon /></div>
                 <div className="text-right">
                    <p className="text-blue-100 text-xs uppercase tracking-widest font-bold">Main Balance</p>
                    <p className="text-3xl font-black">{user.wallets.main} BDT</p>
                 </div>
              </div>
              <div className="space-y-4">
                 <div className="flex justify-between items-center py-2 border-t border-white/10 text-sm">
                    <span className="text-blue-200">Task Wallet</span>
                    <span className="font-bold">{user.wallets.task} BDT</span>
                 </div>
                 <div className="flex justify-between items-center py-2 border-t border-white/10 text-sm">
                    <span className="text-blue-200">Referral Wallet</span>
                    <span className="font-bold">{user.wallets.referral} BDT</span>
                 </div>
              </div>
           </div>

           <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
              <h4 className="font-bold mb-4">Withdraw Rules</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                 <li className="flex gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                    <span>Transfers from Task Wallet to Main Wallet are processed every Sunday.</span>
                 </li>
                 <li className="flex gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                    <span>Minimum withdrawal limit depends on your current active plan.</span>
                 </li>
                 <li className="flex gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                    <span>Processing time: 24-48 business hours.</span>
                 </li>
              </ul>
           </div>
        </div>
      </div>

      {/* Withdraw Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
           <form 
            onSubmit={handleWithdraw}
            className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-8 animate-slideUp shadow-2xl"
           >
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                 <ArrowUpRight className="text-blue-500" /> Request Payout
              </h3>

              <div className="space-y-5">
                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Withdraw Amount</label>
                    <div className="relative">
                       <input 
                        required
                        type="number" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00" 
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-all text-xl font-bold"
                       />
                       <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-slate-500">BDT</span>
                    </div>
                 </div>

                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Payment Method</label>
                    <div className="grid grid-cols-2 gap-3">
                       {['bkash', 'nagad'].map(m => (
                         <button 
                          key={m}
                          type="button"
                          onClick={() => setMethod(m)}
                          className={`py-3 rounded-xl border-2 transition-all font-bold capitalize flex items-center justify-center gap-2 ${
                            method === m ? 'border-blue-500 bg-blue-500/10 text-blue-400' : 'border-slate-800 text-slate-500 hover:border-slate-700'
                          }`}
                         >
                            {m === 'bkash' ? <Landmark size={18} /> : <Banknote size={18} />}
                            {m}
                         </button>
                       ))}
                    </div>
                 </div>

                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Account Number</label>
                    <input 
                      required
                      type="text" 
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="e.g. 017XXXXXXXX" 
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-all"
                    />
                 </div>

                 <div className="pt-4 space-y-3">
                    <button 
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-xl font-bold shadow-xl shadow-blue-900/20 transition-all"
                    >
                      Confirm Withdrawal
                    </button>
                    <button 
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="w-full text-slate-400 hover:text-slate-200 py-2 transition-colors"
                    >
                      Cancel
                    </button>
                 </div>
              </div>
           </form>
        </div>
      )}
    </div>
  );
};

export default Wallet;
