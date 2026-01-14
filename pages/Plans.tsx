
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS, PLANS } from '../constants';
import { Check, ShieldCheck, Zap, Star, Trophy, Smartphone, Hash, Banknote, X } from 'lucide-react';
import { SubscriptionPlan } from '../types';

const Plans: React.FC = () => {
  const { user, language, submitPayment } = useApp();
  const t = TRANSLATIONS[language];
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'bkash' | 'nagad' | 'rocket'>('bkash');
  const [senderNumber, setSenderNumber] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan || !user) return;
    
    setIsSubmitting(true);
    await submitPayment({
      userId: user.id,
      planId: selectedPlan.id,
      amount: selectedPlan.price,
      method: paymentMethod,
      senderNumber,
      transactionId
    });
    
    setIsSubmitting(false);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setSelectedPlan(null);
      setSenderNumber('');
      setTransactionId('');
    }, 3000);
  };

  return (
    <div className="space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">Choose Your Pathway</h2>
        <p className="text-slate-400">Higher tiers offer better daily limits and faster withdrawal speeds. Invest in your growth today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {PLANS.map((plan) => {
          const isActive = user?.planId === plan.id;
          const isLegend = plan.id === 'plan_4';

          return (
            <div 
              key={plan.id}
              className={`relative flex flex-col bg-slate-900 border rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 ${
                isActive ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-slate-800'
              } ${isLegend ? 'shadow-2xl shadow-indigo-500/10 border-indigo-500/30' : ''}`}
            >
              {isLegend && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full tracking-widest flex items-center gap-1">
                  <Star size={10} fill="currentColor" /> Highly Recommended
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-300 mb-2">{plan.name[language]}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">{plan.price}</span>
                  <span className="text-slate-500 font-medium">BDT</span>
                </div>
                <p className="text-xs text-slate-500 mt-2">Validity: {plan.durationMonths} Months</p>
              </div>

              <div className="space-y-4 mb-10 flex-1">
                 <div className="flex items-center gap-3 text-sm">
                    <div className="bg-emerald-500/20 text-emerald-400 p-1 rounded-full"><Check size={14} /></div>
                    <span>{plan.dailyTaskLimit} Daily Tasks</span>
                 </div>
                 <div className="flex items-center gap-3 text-sm">
                    <div className="bg-emerald-500/20 text-emerald-400 p-1 rounded-full"><Check size={14} /></div>
                    <span>{plan.dailyEarning} BDT Daily Earning</span>
                 </div>
                 <div className="flex items-center gap-3 text-sm">
                    <div className="bg-indigo-500/20 text-indigo-400 p-1 rounded-full"><ShieldCheck size={14} /></div>
                    <span>{plan.withdrawRule[language]}</span>
                 </div>
              </div>

              <button 
                disabled={isActive}
                onClick={() => setSelectedPlan(plan)}
                className={`w-full py-4 rounded-2xl font-bold transition-all shadow-lg ${
                  isActive 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700' 
                  : isLegend 
                  ? 'bg-gradient-to-r from-indigo-600 to-blue-700 hover:from-indigo-500 hover:to-blue-600 text-white shadow-indigo-900/20'
                  : 'bg-white text-slate-900 hover:bg-slate-200'
                }`}
              >
                {isActive ? 'Current Plan' : t.buy_now}
              </button>
            </div>
          );
        })}
      </div>

      {/* Manual Payment Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-[40px] p-8 relative overflow-hidden animate-slideUp">
            
            {showSuccess ? (
              <div className="text-center py-12 space-y-4 animate-fadeIn">
                 <div className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShieldCheck size={40} />
                 </div>
                 <h3 className="text-2xl font-bold">Payment Submitted!</h3>
                 <p className="text-slate-400">Our admin team is verifying your transaction. Your plan will be activated within 30-60 minutes.</p>
              </div>
            ) : (
              <>
                <button onClick={() => setSelectedPlan(null)} className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors">
                   <X size={24} />
                </button>
                
                <h3 className="text-2xl font-bold mb-2">Complete Payment</h3>
                <p className="text-slate-400 text-sm mb-6">Please send <span className="text-blue-400 font-bold">{selectedPlan.price} BDT</span> to our official numbers and provide transaction info below.</p>
                
                <div className="grid grid-cols-3 gap-3 mb-8">
                   <div className="bg-slate-800 p-3 rounded-2xl border border-slate-700 text-center">
                      <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">bKash (Personal)</p>
                      <p className="text-xs font-mono font-bold text-white">01700000000</p>
                   </div>
                   <div className="bg-slate-800 p-3 rounded-2xl border border-slate-700 text-center">
                      <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Nagad (Personal)</p>
                      <p className="text-xs font-mono font-bold text-white">01800000000</p>
                   </div>
                   <div className="bg-slate-800 p-3 rounded-2xl border border-slate-700 text-center">
                      <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Rocket (Personal)</p>
                      <p className="text-xs font-mono font-bold text-white">01900000000</p>
                   </div>
                </div>

                <form onSubmit={handlePaymentSubmit} className="space-y-4">
                   <div className="flex gap-2">
                      {(['bkash', 'nagad', 'rocket'] as const).map(m => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setPaymentMethod(m)}
                          className={`flex-1 py-3 rounded-2xl border-2 capitalize text-sm font-bold transition-all ${
                            paymentMethod === m ? 'border-blue-500 bg-blue-500/10 text-blue-400' : 'border-slate-800 text-slate-500 hover:border-slate-700'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                   </div>

                   <div className="relative">
                      <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                      <input 
                        required 
                        value={senderNumber}
                        onChange={e => setSenderNumber(e.target.value)}
                        type="tel" 
                        placeholder="Sender Mobile Number" 
                        className="w-full bg-slate-800 border border-slate-700 rounded-2xl pl-12 pr-4 py-3 outline-none focus:border-blue-500 transition-all text-sm" 
                      />
                   </div>

                   <div className="relative">
                      <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                      <input 
                        required 
                        value={transactionId}
                        onChange={e => setTransactionId(e.target.value)}
                        type="text" 
                        placeholder="Transaction ID (TXID)" 
                        className="w-full bg-slate-800 border border-slate-700 rounded-2xl pl-12 pr-4 py-3 outline-none focus:border-blue-500 transition-all text-sm" 
                      />
                   </div>

                   <button 
                     disabled={isSubmitting}
                     className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl font-bold text-white shadow-xl shadow-blue-900/20 transition-all flex items-center justify-center gap-2 mt-2"
                   >
                     {isSubmitting ? <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div> : <><Banknote size={20} /> Submit Payment</>}
                   </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
      
      {/* Informational Footer Section */}
      <div className="bg-slate-900/50 rounded-3xl p-8 border border-slate-800 mt-12">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="flex flex-col md:flex-row gap-4">
               <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center shrink-0 mx-auto md:mx-0">
                  <Trophy className="text-blue-400" />
               </div>
               <div>
                  <h4 className="font-bold mb-1">Rank Progression</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">Better plans accelerate your rank points, unlocking exclusive weekly bonuses.</p>
               </div>
            </div>
            <div className="flex flex-col md:flex-row gap-4">
               <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center shrink-0 mx-auto md:mx-0">
                  <Zap className="text-amber-400" />
               </div>
               <div>
                  <h4 className="font-bold mb-1">Instant Earnings</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">Task rewards are credited immediately to your Task Wallet after verification.</p>
               </div>
            </div>
            <div className="flex flex-col md:flex-row gap-4">
               <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center shrink-0 mx-auto md:mx-0">
                  <ShieldCheck className="text-emerald-400" />
               </div>
               <div>
                  <h4 className="font-bold mb-1">Secure Network</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">Multiple account protection ensures a fair earning ecosystem for all users.</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Plans;
