
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../constants';
import { 
  LayoutDashboard, 
  Wallet, 
  CreditCard, 
  CheckSquare, 
  Users, 
  UserCircle, 
  LogOut, 
  Menu, 
  X, 
  Globe,
  Bell,
  Heart,
  Megaphone
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const SidebarLink: React.FC<{ to: string, icon: React.ReactNode, label: string, active: boolean, onClick: () => void }> = ({ to, icon, label, active, onClick }) => (
  <Link 
    to={to} 
    onClick={onClick}
    className={`flex items-center space-x-3 p-4 rounded-xl transition-all duration-200 ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'}`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </Link>
);

const TopMarquee: React.FC = () => {
  const { language, config } = useApp();
  const text = config.announcement[language];

  return (
    <div className="bg-gradient-to-r from-blue-700 via-indigo-800 to-blue-900 text-white overflow-hidden py-2 border-b border-blue-400/20 relative z-[60]">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          display: inline-block;
          white-space: nowrap;
          animation: marquee ${config.marqueeSpeed}s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="animate-marquee font-bold text-sm tracking-wide">
        <span className="px-4">{text}</span>
        <span className="px-4">{text}</span>
        <span className="px-4">{text}</span>
      </div>
    </div>
  );
};

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, language, setLanguage, logout } = useApp();
  const t = TRANSLATIONS[language];
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!user) return <>{children}</>;

  const navItems = [
    { to: '/', icon: <LayoutDashboard size={20} />, label: t.dashboard },
    { to: '/tasks', icon: <CheckSquare size={20} />, label: t.tasks },
    { to: '/plans', icon: <CreditCard size={20} />, label: t.plans },
    { to: '/wallet', icon: <Wallet size={20} />, label: t.wallet },
    { to: '/referral', icon: <Users size={20} />, label: t.referral },
    { to: '/profile', icon: <UserCircle size={20} />, label: t.profile },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col overflow-hidden">
      {/* Top Scrolling Marquee */}
      <TopMarquee />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar - Desktop */}
        <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex flex-col h-full p-4">
            <div className="flex items-center justify-between mb-8 px-2">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">TARATAREPAY</h1>
              <button className="lg:hidden text-slate-400" onClick={() => setIsSidebarOpen(false)}>
                <X size={24} />
              </button>
            </div>
            
            <nav className="flex-1 space-y-1">
              {navItems.map((item) => (
                <SidebarLink 
                  key={item.to}
                  {...item} 
                  active={location.pathname === item.to}
                  onClick={() => setIsSidebarOpen(false)}
                />
              ))}
            </nav>

            <div className="mt-auto border-t border-slate-800 pt-4">
              <button 
                onClick={logout}
                className="flex items-center space-x-3 p-4 w-full text-red-400 hover:bg-red-900/20 rounded-xl transition-all"
              >
                <LogOut size={20} />
                <span className="font-medium">{t.logout}</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Header */}
          <header className="h-16 bg-slate-900/50 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-4 lg:px-8 z-40 sticky top-0">
            <button className="lg:hidden text-slate-400" onClick={() => setIsSidebarOpen(true)}>
              <Menu size={24} />
            </button>

            <div className="hidden lg:flex items-center space-x-2 text-slate-400">
               <span className="text-sm font-medium">Welcome back,</span>
               <span className="text-slate-100 font-semibold">{user.name}</span>
            </div>

            <div className="flex items-center space-x-4">
              {/* Language Toggle */}
              <button 
                onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
                className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-full transition-colors"
              >
                <Globe size={16} />
                <span className="text-sm font-medium">{language === 'en' ? 'EN' : 'BN'}</span>
              </button>
              
              <button className="relative text-slate-400 hover:text-slate-100 p-2 rounded-full hover:bg-slate-800 transition-all">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-slate-900"></span>
              </button>
            </div>
          </header>

          {/* Scrollable Viewport */}
          <main className="flex-1 overflow-y-auto p-4 lg:p-8 no-scrollbar">
            <div className="max-w-7xl mx-auto min-h-[calc(100vh-130px)] flex flex-col">
              <div className="flex-1 animate-fadeIn">
                  {children}
              </div>
              
              {/* Footer */}
              <footer className="mt-16 py-8 border-t border-slate-900 text-center">
                 <div className="flex flex-col items-center gap-2">
                    <p className="text-slate-500 text-sm">© 2024 TARATAREPAY. All rights reserved.</p>
                    <p className="text-slate-400 text-sm font-medium flex items-center gap-1">
                      Developed with <Heart size={14} className="text-red-500 fill-red-500" /> by <span className="text-blue-500 font-bold">Alamin</span>
                    </p>
                 </div>
              </footer>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
