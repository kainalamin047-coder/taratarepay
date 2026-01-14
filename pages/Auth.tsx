
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Lock, Phone, User as UserIcon, ArrowRight, ShieldCheck, Heart } from 'lucide-react';

export const Auth: React.FC<{ mode: 'login' | 'register' }> = ({ mode }) => {
  const { login, register } = useApp();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [ref, setRef] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(email, pass);
      } else {
        await register(name, email, mobile, pass, ref);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col lg:flex-row items-center justify-center p-4">
      {/* Visual Side */}
      <div className="hidden lg:flex flex-col justify-center w-1/2 p-12 space-y-8">
         <div className="space-y-2">
            <h1 className="text-6xl font-black bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent">TARATAREPAY</h1>
            <p className="text-xl text-slate-400">The most trusted digital earning network in the region.</p>
         </div>
         <div className="space-y-6">
            <div className="flex items-center gap-4 bg-slate-900/50 p-6 rounded-3xl border border-slate-800">
               <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center"><ShieldCheck className="text-blue-500" /></div>
               <div>
                  <h3 className="font-bold">Encrypted Payments</h3>
                  <p className="text-sm text-slate-500">Your data and withdrawals are secured with military-grade encryption.</p>
               </div>
            </div>
            <div className="flex items-center gap-4 bg-slate-900/50 p-6 rounded-3xl border border-slate-800">
               <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center"><ArrowRight className="text-emerald-500" /></div>
               <div>
                  <h3 className="font-bold">Instant Activation</h3>
                  <p className="text-sm text-slate-500">Sign up and start earning in less than 2 minutes.</p>
               </div>
            </div>
         </div>
      </div>

      {/* Form Side */}
      <div className="w-full max-w-lg lg:w-[450px]">
         <div className="bg-slate-900 border border-slate-800 p-8 rounded-[40px] shadow-2xl">
            <div className="mb-8 text-center lg:text-left">
               <h2 className="text-3xl font-bold mb-2">{mode === 'login' ? 'Welcome Back' : 'Join the Network'}</h2>
               <p className="text-slate-500">{mode === 'login' ? 'Enter your credentials to continue' : 'Start your journey to financial freedom'}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
               {mode === 'register' && (
                 <>
                  <div className="relative">
                     <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                     <input required value={name} onChange={e => setName(e.target.value)} type="text" placeholder="Full Name" className="w-full bg-slate-800 border border-slate-700 rounded-2xl pl-12 pr-4 py-4 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all" />
                  </div>
                  <div className="relative">
                     <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                     <input required value={mobile} onChange={e => setMobile(e.target.value)} type="tel" placeholder="Mobile Number" className="w-full bg-slate-800 border border-slate-700 rounded-2xl pl-12 pr-4 py-4 outline-none focus:border-blue-500 transition-all" />
                  </div>
                 </>
               )}
               
               <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                  <input required value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email Address" className="w-full bg-slate-800 border border-slate-700 rounded-2xl pl-12 pr-4 py-4 outline-none focus:border-blue-500 transition-all" />
               </div>

               <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                  <input required value={pass} onChange={e => setPass(e.target.value)} type="password" placeholder="Password" className="w-full bg-slate-800 border border-slate-700 rounded-2xl pl-12 pr-4 py-4 outline-none focus:border-blue-500 transition-all" />
               </div>

               {mode === 'register' && (
                 <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                    <input value={ref} onChange={e => setRef(e.target.value)} type="text" placeholder="Referral Code (Optional)" className="w-full bg-slate-800 border border-slate-700 rounded-2xl pl-12 pr-4 py-4 outline-none focus:border-blue-500 transition-all" />
                 </div>
               )}

               <button 
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl font-bold shadow-xl shadow-blue-900/20 transition-all flex items-center justify-center gap-2"
               >
                  {loading ? <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div> : <span>{mode === 'login' ? 'Sign In' : 'Create Account'}</span>}
                  <ArrowRight size={20} />
               </button>
            </form>

            <div className="mt-8 text-center">
               <p className="text-slate-500">
                  {mode === 'login' ? "Don't have an account?" : "Already a member?"}
                  <button 
                    onClick={() => window.location.hash = mode === 'login' ? '#/register' : '#/login'}
                    className="ml-2 text-blue-500 font-bold hover:underline"
                  >
                    {mode === 'login' ? 'Sign Up' : 'Sign In'}
                  </button>
               </p>
            </div>
         </div>
         
         <div className="mt-12 text-center text-slate-500 text-xs">
            <p className="mb-2">By continuing, you agree to our Terms of Service and Privacy Policy.</p>
            <p>TARATAREPAY &copy; 2024. All rights reserved.</p>
            <p className="mt-3 font-medium text-slate-400 flex items-center justify-center gap-1">
               Developed with <Heart size={10} className="text-red-500 fill-red-500" /> by <span className="text-blue-500 font-bold">Alamin</span>
            </p>
         </div>
      </div>
    </div>
  );
};
