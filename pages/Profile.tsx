
import React from 'react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS, PLANS } from '../constants';
import { User, Mail, Phone, ShieldCheck, Copy, ExternalLink, Calendar, Star, Award, BadgeCheck } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, language } = useApp();
  const t = TRANSLATIONS[language];
  const currentPlan = PLANS.find(p => p.id === user?.planId);

  if (!user) return null;

  const copyReferral = () => {
    const link = `https://taratarepay.com/#/register?ref=${user.referralCode}`;
    navigator.clipboard.writeText(link);
    alert('Referral link copied to clipboard!');
  };

  const getRankColor = (rank: string) => {
    switch (rank) {
      case 'Diamond': return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30';
      case 'Gold': return 'text-amber-400 bg-amber-400/10 border-amber-400/30';
      case 'Silver': return 'text-slate-300 bg-slate-300/10 border-slate-300/30';
      default: return 'text-orange-400 bg-orange-400/10 border-orange-400/30';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      {/* Profile Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-[40px] p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[80px] -mr-32 -mt-32"></div>
        
        <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-4xl font-black border-4 border-slate-800 shadow-2xl">
              {user.name.charAt(0)}
            </div>
            <div className="absolute -bottom-2 -right-2 bg-blue-500 p-2 rounded-full border-4 border-slate-900 shadow-lg">
              <BadgeCheck size={20} className="text-white" />
            </div>
          </div>

          <div className="text-center md:text-left space-y-2">
            <h2 className="text-3xl font-bold">{user.name}</h2>
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <span className={`px-4 py-1 rounded-full text-xs font-black uppercase border ${getRankColor(user.rank)}`}>
                {user.rank} Rank
              </span>
              <span className="bg-slate-800 px-4 py-1 rounded-full text-xs font-medium text-slate-400 flex items-center gap-1">
                <ShieldCheck size={12} className="text-blue-500" /> 
                {user.kycStatus === 'NOT_SUBMITTED' ? 'KYC Not Verified' : user.kycStatus}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Personal Information */}
        <div className="bg-slate-900 border border-slate-800 rounded-[40px] p-8 space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <User size={20} className="text-blue-500" />
            {t.personal_info}
          </h3>
          
          <div className="space-y-4">
            <div className="bg-slate-800/50 p-4 rounded-2xl flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{t.email}</p>
                <p className="text-sm font-medium">{user.email}</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-2xl flex items-center gap-4">
              <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{t.mobile}</p>
                <p className="text-sm font-medium">{user.mobile}</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-2xl flex items-center gap-4">
              <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-500">
                <Calendar size={18} />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{t.member_since}</p>
                <p className="text-sm font-medium">{new Date(user.lastLogin).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Account Status */}
        <div className="bg-slate-900 border border-slate-800 rounded-[40px] p-8 space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Award size={20} className="text-amber-500" />
            {t.account_details}
          </h3>

          <div className="space-y-4">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-3xl border border-slate-800">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-slate-400">Current Active Plan</span>
                <span className="bg-blue-600 text-[10px] font-black uppercase px-2 py-0.5 rounded">Active</span>
              </div>
              <p className="text-2xl font-black text-white">{currentPlan ? currentPlan.name[language] : 'No Plan'}</p>
              {currentPlan && (
                <p className="text-xs text-slate-500 mt-1 italic">Expires: {new Date(user.planExpiry).toLocaleDateString()}</p>
              )}
            </div>

            <div className="bg-slate-800/50 p-6 rounded-3xl">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">{t.referral_link}</p>
              <div className="flex gap-2">
                <div className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm font-mono text-slate-300 truncate">
                  EMX-{user.referralCode}
                </div>
                <button 
                  onClick={copyReferral}
                  className="bg-blue-600 hover:bg-blue-700 p-3 rounded-xl transition-all shadow-lg shadow-blue-900/20"
                >
                  <Copy size={18} />
                </button>
              </div>
              <p className="text-[10px] text-slate-600 mt-2 font-medium">Earn level-based income for every active member you refer.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Account Activity Summary */}
      <div className="bg-slate-900 border border-slate-800 rounded-[40px] p-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
             <p className="text-2xl font-black text-white">{user.streak}</p>
             <p className="text-[10px] text-slate-500 font-bold uppercase">Daily Streak</p>
          </div>
          <div className="space-y-1">
             <p className="text-2xl font-black text-blue-500">{user.wallets.main + user.wallets.task}</p>
             <p className="text-[10px] text-slate-500 font-bold uppercase">Lifetime BDT</p>
          </div>
          <div className="space-y-1">
             <p className="text-2xl font-black text-emerald-500">Verified</p>
             <p className="text-[10px] text-slate-500 font-bold uppercase">Trust Score</p>
          </div>
          <div className="space-y-1">
             <p className="text-2xl font-black text-indigo-500">12</p>
             <p className="text-[10px] text-slate-500 font-bold uppercase">Refers</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
