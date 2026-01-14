
import React from 'react';
import { SubscriptionPlan, Task, Language } from './types';

export const PLANS: SubscriptionPlan[] = [
  {
    id: 'plan_1',
    name: { en: 'Starter', bn: 'স্টার্টার' },
    durationMonths: 1,
    dailyTaskLimit: 2,
    dailyEarning: 20,
    price: 500,
    withdrawRule: { en: 'Min. withdraw 200 BDT', bn: 'ন্যূনতম উত্তোলন ২০০ টাকা' }
  },
  {
    id: 'plan_2',
    name: { en: 'Pro', bn: 'প্রো' },
    durationMonths: 3,
    dailyTaskLimit: 5,
    dailyEarning: 60,
    price: 1500,
    withdrawRule: { en: 'Min. withdraw 500 BDT', bn: 'ন্যূনতম উত্তোলন ৫০০ টাকা' }
  },
  {
    id: 'plan_3',
    name: { en: 'Expert', bn: 'এক্সপার্ট' },
    durationMonths: 6,
    dailyTaskLimit: 10,
    dailyEarning: 150,
    price: 3000,
    withdrawRule: { en: 'Min. withdraw 1000 BDT', bn: 'ন্যূনতম উত্তোলন ১০০০ টাকা' }
  },
  {
    id: 'plan_4',
    name: { en: 'Legend', bn: 'লিজেন্ড' },
    durationMonths: 12,
    dailyTaskLimit: 25,
    dailyEarning: 500,
    price: 10000,
    withdrawRule: { en: 'Min. withdraw 2000 BDT', bn: 'ন্যূনতম উত্তোলন ২০০০ টাকা' }
  }
];

export const TASKS: Task[] = [
  {
    id: 'task_1',
    title: { en: 'Watch Video Ad', bn: 'ভিডিও বিজ্ঞাপন দেখুন' },
    description: { en: 'Watch a 30-second video to earn reward.', bn: 'পুরস্কার পেতে ৩০ সেকেন্ডের ভিডিও দেখুন।' },
    reward: 10,
    category: 'DAILY'
  },
  {
    id: 'task_2',
    title: { en: 'Follow on Facebook', bn: 'ফেসবুকে ফলো করুন' },
    description: { en: 'Follow our official page and upload screenshot.', bn: 'আমাদের অফিসিয়াল পেজ ফলো করুন এবং স্ক্রিনশট আপলোড দিন।' },
    reward: 15,
    category: 'DAILY'
  },
  {
    id: 'task_3',
    title: { en: 'Review on PlayStore', bn: 'প্লেস্টোরে রিভিউ দিন' },
    description: { en: 'Give a 5-star review on our app.', bn: 'আমাদের অ্যাপে ৫-স্টার রিভিউ দিন।' },
    reward: 50,
    category: 'SPECIAL'
  }
];

export const TRANSLATIONS = {
  en: {
    dashboard: 'Dashboard',
    tasks: 'Daily Tasks',
    plans: 'Subscription Plans',
    wallet: 'Wallet',
    profile: 'Profile',
    withdraw: 'Withdraw',
    referral: 'Referral',
    login: 'Login',
    register: 'Register',
    total_balance: 'Total Balance',
    task_wallet: 'Task Wallet',
    referral_wallet: 'Referral Wallet',
    bonus_wallet: 'Bonus Wallet',
    current_plan: 'Current Plan',
    active_tasks: 'Active Tasks',
    daily_bonus: 'Daily Bonus',
    history: 'History',
    buy_now: 'Buy Now',
    complete_task: 'Complete Task',
    upload_proof: 'Upload Proof',
    submit: 'Submit',
    notifications: 'Notifications',
    referral_link: 'Your Referral Link',
    copy: 'Copy',
    logout: 'Logout',
    min_withdraw: 'Minimum Withdraw',
    status: 'Status',
    date: 'Date',
    action: 'Action',
    name: 'Full Name',
    mobile: 'Mobile Number',
    email: 'Email Address',
    account_details: 'Account Details',
    personal_info: 'Personal Information',
    kyc_status: 'KYC Status',
    member_since: 'Member Since',
    rank: 'Account Rank'
  },
  bn: {
    dashboard: 'ড্যাশবোর্ড',
    tasks: 'ডেইলি টাস্ক',
    plans: 'সাবস্ক্রিপশন প্ল্যান',
    wallet: 'ওয়ালেট',
    profile: 'প্রোফাইল',
    withdraw: 'উত্তোলন',
    referral: 'রেফারেল',
    login: 'লগইন',
    register: 'রেজিস্ট্রেশন',
    total_balance: 'মোট ব্যালেন্স',
    task_wallet: 'টাস্ক ওয়ালেট',
    referral_wallet: 'রেফারেল ওয়ালেট',
    bonus_wallet: 'বোনাস ওয়ালেট',
    current_plan: 'বর্তমান প্ল্যান',
    active_tasks: 'সক্রিয় কাজ',
    daily_bonus: 'দৈনিক বোনাস',
    history: 'ইতিহাস',
    buy_now: 'কিনুন',
    complete_task: 'টাস্ক সম্পন্ন করুন',
    upload_proof: 'প্রমাণ আপলোড করুন',
    submit: 'জমা দিন',
    notifications: 'নোটিফিকেশন',
    referral_link: 'আপনার রেফারেল লিঙ্ক',
    copy: 'কপি করুন',
    logout: 'লগআউট',
    min_withdraw: 'ন্যূনতম উত্তোলন',
    status: 'অবস্থা',
    date: 'তারিখ',
    action: 'অ্যাকশন',
    name: 'পুরো নাম',
    mobile: 'মোবাইল নাম্বার',
    email: 'ইমেইল এড্রেস',
    account_details: 'অ্যাকাউন্ট বিস্তারিত',
    personal_info: 'ব্যক্তিগত তথ্য',
    kyc_status: 'KYC অবস্থা',
    member_since: 'সদস্য হয়েছেন',
    rank: 'অ্যাকাউন্ট র‍্যাঙ্ক'
  }
};
