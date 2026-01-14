
export type Language = 'en' | 'bn';

export enum WithdrawStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export interface AppConfig {
  announcement: { en: string; bn: string };
  marqueeSpeed: number; // Duration in seconds
}

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  referralCode: string;
  referredBy?: string;
  planId: string;
  planExpiry: string;
  kycStatus: 'NOT_SUBMITTED' | 'PENDING' | 'VERIFIED' | 'REJECTED';
  wallets: {
    main: number;
    task: number;
    referral: number;
    bonus: number;
  };
  streak: number;
  lastLogin: string;
  rank: 'Bronze' | 'Silver' | 'Gold' | 'Diamond';
  role?: 'user' | 'admin';
}

export interface PaymentRequest {
  id: string;
  userId: string;
  userName: string;
  planId: string;
  planName: string;
  amount: number;
  method: 'bkash' | 'nagad' | 'rocket';
  senderNumber: string;
  transactionId: string;
  status: PaymentStatus;
  date: string;
}

export interface SubscriptionPlan {
  id: string;
  name: { en: string; bn: string };
  durationMonths: number;
  dailyTaskLimit: number;
  dailyEarning: number;
  price: number;
  withdrawRule: { en: string; bn: string };
}

export interface Task {
  id: string;
  title: { en: string; bn: string };
  description: { en: string; bn: string };
  reward: number;
  category: 'DAILY' | 'SPECIAL' | 'WEEKLY';
}

export interface TaskHistory {
  id: string;
  userId: string;
  taskId: string;
  date: string;
  status: 'COMPLETED' | 'PENDING';
  proofUrl?: string;
}

export interface WithdrawRequest {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  method: string;
  accountDetails: string;
  status: WithdrawStatus;
  date: string;
}
