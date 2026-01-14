
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Language, WithdrawRequest, TaskHistory, WithdrawStatus, PaymentRequest, PaymentStatus, Task, AppConfig } from '../types';
import { PLANS, TASKS as INITIAL_TASKS } from '../constants';

interface AppContextType {
  user: User | null;
  language: Language;
  setLanguage: (lang: Language) => void;
  login: (email: string, pass: string) => Promise<boolean>;
  register: (name: string, email: string, mobile: string, pass: string, ref?: string) => Promise<boolean>;
  logout: () => void;
  submitPayment: (payment: Omit<PaymentRequest, 'id' | 'status' | 'date' | 'userName' | 'planName'>) => Promise<void>;
  approvePayment: (paymentId: string) => Promise<void>;
  rejectPayment: (paymentId: string) => Promise<void>;
  payments: PaymentRequest[];
  withdraw: (amount: number, method: string, details: string) => Promise<void>;
  approveWithdraw: (withdrawId: string) => Promise<void>;
  rejectWithdraw: (withdrawId: string) => Promise<void>;
  withdraws: WithdrawRequest[];
  tasks: Task[];
  addTask: (task: Omit<Task, 'id'>) => void;
  deleteTask: (taskId: string) => void;
  taskHistory: TaskHistory[];
  claimDailyBonus: () => void;
  buyPlan: (planId: string) => Promise<void>;
  completeTask: (taskId: string, proofB64?: string) => Promise<void>;
  config: AppConfig;
  updateConfig: (newConfig: Partial<AppConfig>) => void;
}

const DEFAULT_CONFIG: AppConfig = {
  announcement: {
    en: "📢 Assistant recruitment is ongoing! Learn how to work from our official guide. Join our network and start earning today.",
    bn: "📢 অ্যাসিস্ট্যান্ট নিয়োগ চলছে! কিভাবে কাজ করবেন এবং প্ল্যাটফর্মের নিয়মাবলী জানতে আমাদের অফিসিয়াল গাইডলাইন দেখুন।"
  },
  marqueeSpeed: 25
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [withdraws, setWithdraws] = useState<WithdrawRequest[]>([]);
  const [taskHistory, setTaskHistory] = useState<TaskHistory[]>([]);
  const [payments, setPayments] = useState<PaymentRequest[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [config, setConfig] = useState<AppConfig>(DEFAULT_CONFIG);

  useEffect(() => {
    const savedUser = localStorage.getItem('earnmax_user');
    const savedWithdraws = localStorage.getItem('earnmax_withdraws');
    const savedTasksHistory = localStorage.getItem('earnmax_tasks_history');
    const savedPayments = localStorage.getItem('earnmax_payments');
    const savedTasks = localStorage.getItem('earnmax_tasks_list');
    const savedLang = localStorage.getItem('earnmax_lang');
    const savedConfig = localStorage.getItem('earnmax_config');

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedWithdraws) setWithdraws(JSON.parse(savedWithdraws));
    if (savedTasksHistory) setTaskHistory(JSON.parse(savedTasksHistory));
    if (savedPayments) setPayments(JSON.parse(savedPayments));
    if (savedConfig) setConfig(JSON.parse(savedConfig));
    
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      setTasks(INITIAL_TASKS);
    }

    if (savedLang) setLanguage(savedLang as Language);
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('earnmax_user', JSON.stringify(user));
    localStorage.setItem('earnmax_withdraws', JSON.stringify(withdraws));
    localStorage.setItem('earnmax_tasks_history', JSON.stringify(taskHistory));
    localStorage.setItem('earnmax_payments', JSON.stringify(payments));
    localStorage.setItem('earnmax_tasks_list', JSON.stringify(tasks));
    localStorage.setItem('earnmax_lang', language);
    localStorage.setItem('earnmax_config', JSON.stringify(config));
  }, [user, withdraws, taskHistory, payments, tasks, language, config]);

  const login = async (email: string, pass: string) => {
    const isAdmin = email === 'admin@taratarepay.com' && pass === 'admin123';
    const mockUser: User = {
      id: isAdmin ? 'admin-id' : 'u123',
      name: isAdmin ? 'Admin Root' : 'John Doe',
      email,
      mobile: '01712345678',
      referralCode: 'EMX-123',
      planId: 'plan_1',
      planExpiry: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      kycStatus: 'NOT_SUBMITTED',
      wallets: { main: 500, task: 50, referral: 0, bonus: 100 },
      streak: 3,
      lastLogin: new Date().toISOString(),
      rank: 'Bronze',
      role: isAdmin ? 'admin' : 'user'
    };
    setUser(mockUser);
    return true;
  };

  const register = async (name: string, email: string, mobile: string, pass: string, ref?: string) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      mobile,
      referralCode: 'EMX-' + Math.floor(Math.random() * 9000 + 1000),
      referredBy: ref,
      planId: 'none',
      planExpiry: '',
      kycStatus: 'NOT_SUBMITTED',
      wallets: { main: 0, task: 0, referral: 0, bonus: 0 },
      streak: 0,
      lastLogin: new Date().toISOString(),
      rank: 'Bronze',
      role: 'user'
    };
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('earnmax_user');
  };

  const updateConfig = (newConfig: Partial<AppConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  };

  const submitPayment = async (data: Omit<PaymentRequest, 'id' | 'status' | 'date' | 'userName' | 'planName'>) => {
    if (!user) return;
    const plan = PLANS.find(p => p.id === data.planId);
    const newRequest: PaymentRequest = {
      ...data,
      id: 'PAY-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      userName: user.name,
      planName: plan?.name.en || 'Unknown Plan',
      status: PaymentStatus.PENDING,
      date: new Date().toISOString()
    };
    setPayments([newRequest, ...payments]);
  };

  const approvePayment = async (paymentId: string) => {
    const request = payments.find(p => p.id === paymentId);
    if (!request) return;
    if (user && user.id === request.userId) {
      const plan = PLANS.find(p => p.id === request.planId);
      const updatedUser = {
        ...user,
        planId: request.planId,
        planExpiry: new Date(Date.now() + (plan?.durationMonths || 1) * 30 * 24 * 60 * 60 * 1000).toISOString()
      };
      setUser(updatedUser);
    }
    setPayments(payments.map(p => p.id === paymentId ? { ...p, status: PaymentStatus.APPROVED } : p));
  };

  const rejectPayment = async (paymentId: string) => {
    setPayments(payments.map(p => p.id === paymentId ? { ...p, status: PaymentStatus.REJECTED } : p));
  };

  const addTask = (taskData: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...taskData,
      id: 'task_' + Date.now()
    };
    setTasks([...tasks, newTask]);
    alert('Task added successfully!');
  };

  const deleteTask = (taskId: string) => {
    if (confirm('Are you sure you want to delete this task?')) {
      setTasks(tasks.filter(t => t.id !== taskId));
    }
  };

  const buyPlan = async (planId: string) => {
    if (!user) return;
    const plan = PLANS.find(p => p.id === planId);
    if (plan && user.wallets.main >= plan.price) {
      const updatedUser = {
        ...user,
        planId,
        planExpiry: new Date(Date.now() + plan.durationMonths * 30 * 24 * 60 * 60 * 1000).toISOString(),
        wallets: { ...user.wallets, main: user.wallets.main - plan.price }
      };
      setUser(updatedUser);
      alert('Plan purchased successfully!');
    } else {
      alert('Insufficient main wallet balance!');
    }
  };

  const completeTask = async (taskId: string, proofB64?: string) => {
    if (!user) return;
    const today = new Date().toDateString();
    const alreadyDone = taskHistory.some(h => h.taskId === taskId && new Date(h.date).toDateString() === today);
    if (alreadyDone) { alert('Task already completed for today!'); return; }
    const newHistory: TaskHistory = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      taskId,
      date: new Date().toISOString(),
      status: 'COMPLETED',
      proofUrl: proofB64
    };
    setTaskHistory([newHistory, ...taskHistory]);
    const updatedUser = {
      ...user,
      wallets: { ...user.wallets, task: user.wallets.task + 10 }
    };
    setUser(updatedUser);
    alert('Task completed and reward added to Task Wallet!');
  };

  const withdraw = async (amount: number, method: string, details: string) => {
    if (!user) return;
    if (user.wallets.main < amount) { alert('Insufficient main balance!'); return; }
    const newReq: WithdrawRequest = {
      id: 'WDR-' + Math.random().toString(36).substr(2, 5).toUpperCase(),
      userId: user.id,
      userName: user.name,
      amount,
      method,
      accountDetails: details,
      status: WithdrawStatus.PENDING,
      date: new Date().toISOString()
    };
    setWithdraws([newReq, ...withdraws]);
    setUser({ ...user, wallets: { ...user.wallets, main: user.wallets.main - amount } });
    alert('Withdrawal request submitted!');
  };

  const approveWithdraw = async (withdrawId: string) => {
    setWithdraws(withdraws.map(w => w.id === withdrawId ? { ...w, status: WithdrawStatus.APPROVED } : w));
  };

  const rejectWithdraw = async (withdrawId: string) => {
    const request = withdraws.find(w => w.id === withdrawId);
    if (!request) return;
    
    if (user && user.id === request.userId) {
        setUser({
            ...user,
            wallets: { ...user.wallets, main: user.wallets.main + request.amount }
        });
    }
    setWithdraws(withdraws.map(w => w.id === withdrawId ? { ...w, status: WithdrawStatus.REJECTED } : w));
  };

  const claimDailyBonus = () => {
    if (!user) return;
    setUser({ ...user, wallets: { ...user.wallets, bonus: user.wallets.bonus + 5 }, streak: user.streak + 1 });
    alert('Daily bonus of 5 BDT claimed!');
  };

  return (
    <AppContext.Provider value={{ 
      user, language, setLanguage, login, register, logout, 
      submitPayment, approvePayment, rejectPayment, payments,
      buyPlan, completeTask, withdraw, approveWithdraw, rejectWithdraw, withdraws, 
      tasks, addTask, deleteTask,
      taskHistory, claimDailyBonus,
      config, updateConfig
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
