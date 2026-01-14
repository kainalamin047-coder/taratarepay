
import React from 'react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS, PLANS } from '../constants';
import { Wallet, TrendingUp, Users, Gift, ArrowRight, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const StatCard: React.FC<{ label: string, value: string | number, icon: React.ReactNode, color: string }> = ({ label, value, icon, color }) => (
  <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center justify-between group hover:border-slate-700 transition-all">
    <div>
      <p className="text-slate-400 text-sm mb-1">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
    <div className={`p-3 rounded-xl ${color} bg-opacity-10 text-${color.split('-')[1]}-400 group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  const { user, language, claimDailyBonus } = useApp();
  const t = TRANSLATIONS[language];
  const currentPlan = PLANS.find(p => p.id === user?.planId);

  const chartData = [
    { name: 'Mon', earning: 120 },
    { name: 'Tue', earning: 150 },
    { name: 'Wed', earning: 80 },
    { name: 'Thu', earning: 200 },
    { name: 'Fri', earning: 170 },
    { name: 'Sat', earning: 250 },
    { name: 'Sun', earning: 190 },
  ];

  if (!user) return null;

  return (
    <div className="space-y-8">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">{t.dashboard}</h2>
          <p className="text-slate-400">Manage your earnings and subscriptions</p>
        </div>
        <button 
          onClick={claimDailyBonus}
          className="flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 px-6 py-3 rounded-xl font-bold shadow-lg shadow-amber-900/20 transition-all transform active:scale-95"
        >
          <Gift size={20} />
          <span>{t.daily_bonus}</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label={t.total_balance} 
          value={`${user.wallets.main} BDT`} 
          icon={<Wallet size={24} />} 
          color="bg-blue-500" 
        />
        <StatCard 
          label={t.task_wallet} 
          value={`${user.wallets.task} BDT`} 
          icon={<TrendingUp size={24} />} 
          color="bg-emerald-500" 
        />
        <StatCard 
          label={t.referral_wallet} 
          value={`${user.wallets.referral} BDT`} 
          icon={<Users size={24} />} 
          color="bg-indigo-500" 
        />
        <StatCard 
          label={t.bonus_wallet} 
          value={`${user.wallets.bonus} BDT`} 
          icon={<Zap size={24} />} 
          color="bg-amber-500" 
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Weekly Earnings</h3>
            <select className="bg-slate-800 border-none text-sm rounded-lg px-2 py-1 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#1e293b'}} 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                />
                <Bar dataKey="earning" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 5 ? '#3b82f6' : '#1e293b'} className="hover:fill-blue-400 transition-all cursor-pointer" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Plan Details & Rank */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl -mr-16 -mt-16 group-hover:bg-blue-500/20 transition-all"></div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Zap className="text-blue-400" size={20} />
              {t.current_plan}
            </h3>
            {currentPlan ? (
              <>
                <div className="mb-2">
                  <span className="text-3xl font-bold text-blue-400">{currentPlan.name[language]}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-400 mb-6">
                  <span>Expires: {new Date(user.planExpiry).toLocaleDateString()}</span>
                  <span>{user.streak} Day Streak 🔥</span>
                </div>
                <div className="space-y-3">
                   <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full w-[65%]" />
                   </div>
                   <p className="text-xs text-slate-500">Task completion progress for today</p>
                </div>
              </>
            ) : (
              <div className="text-center py-4">
                <p className="text-slate-400 mb-4">No active plan found</p>
                <button className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-xl transition-all">Upgrade Now</button>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700">
             <h3 className="font-semibold mb-4">Account Level: <span className="text-amber-400">{user.rank}</span></h3>
             <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                   {[1,2,3].map(i => (
                     <img key={i} src={`https://picsum.photos/seed/${i}/32/32`} className="w-8 h-8 rounded-full border-2 border-slate-900" />
                   ))}
                </div>
                <span className="text-xs text-slate-400">Earn 500 more to unlock <span className="text-slate-100">Silver Rank</span></span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
