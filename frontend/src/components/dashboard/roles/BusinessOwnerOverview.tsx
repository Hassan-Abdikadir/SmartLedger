import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  CreditCard,
  FilePlus2,
  Landmark,
  Receipt,
  TrendingDown,
  TrendingUp,
  UserPlus,
} from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useLanguage } from '../../../contexts/LanguageContext';
import { AnimatedCounter } from '../../ui/AnimatedCounter';
import type { QuickActionKind } from '../QuickActionModal';

const monthlyData = [
  { name: 'Jan', income: 78000, expenses: 41000 },
  { name: 'Feb', income: 96000, expenses: 48000 },
  { name: 'Mar', income: 69000, expenses: 35000 },
  { name: 'Apr', income: 108000, expenses: 54000 },
  { name: 'May', income: 94000, expenses: 39000 },
  { name: 'Jun', income: 124500, expenses: 45200 },
];

const yearlyData = [
  { name: '2022', income: 740000, expenses: 410000 },
  { name: '2023', income: 920000, expenses: 490000 },
  { name: '2024', income: 1180000, expenses: 540000 },
  { name: '2025', income: 1390000, expenses: 590000 },
  { name: '2026', income: 1620000, expenses: 635000 },
];

const recentTransactions = [
  { id: 'tx1', title: 'Hormuud Telecom (Invoice #1042)', meta: 'Today, 10:45 AM • Credit', amount: '+$4,500.00', type: 'credit' as const, status: 'Reconciled' as const },
  { id: 'tx2', title: 'Office Rent - Maka Al-Mukarama', meta: 'Yesterday, 4:12 PM • Debit', amount: '-$1,200.00', type: 'debit' as const, status: 'Pending' as const },
  { id: 'tx3', title: 'SomNet Client Payment', meta: 'Jun 12, 2:30 PM • Credit', amount: '+$8,900.00', type: 'credit' as const, status: 'Reconciled' as const },
  { id: 'tx4', title: 'Premier Bank Service Fee', meta: 'Jun 10, 9:00 AM • Debit', amount: '-$45.00', type: 'debit' as const, status: 'Reconciled' as const },
];

// Skeleton loading components
const SkeletonCard = ({ className }: { className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    className={className}
    transition={{ duration: 0.5 }}
  />
);

const SkeletonKPI = ({ className }: { className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.05 }}
    className={className}
    transition={{ duration: 0.5 }}
  />
);

interface BusinessOwnerOverviewProps {
  onQuickAction: (kind: QuickActionKind) => void;
  onNavigate: (navId: string) => void;
}

export function BusinessOwnerOverview({ onQuickAction, onNavigate }: BusinessOwnerOverviewProps) {
  const { t } = useLanguage();
  const [period, setPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const chartData = period === 'monthly' ? monthlyData : yearlyData;

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            {t.dashboard.welcome}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.dashboard.subtitle}
          </p>
        </div>
        <button
          onClick={() => onNavigate('accounting')}
          className="rounded-full bg-emerald-500/10 px-3.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-500/25 transition hover:bg-emerald-500/20 dark:text-emerald-300"
        >
          Double-Entry Balanced ✓
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SkeletonKPI className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]" />

        <SkeletonKPI className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]" transitionDelay={0.04} />

        <SkeletonKPI className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]" transitionDelay={0.08} />

        <SkeletonKPI className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]" transitionDelay={0.12} />

        <SkeletonKPI className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]" transitionDelay={0.16} />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold">Income vs Expenses</h2>
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-800">
              <button onClick={() => setPeriod('monthly')} className={`rounded-lg px-3 py-1.5 transition ${period === 'monthly' ? 'bg-[#071326] text-white dark:bg-emerald-500 dark:text-slate-950' : 'text-slate-500 dark:text-slate-400'}`}>{t.dashboard.monthly}</button>
              <button onClick={() => setPeriod('yearly')} className={`rounded-lg px-3 py-1.5 transition ${period === 'yearly' ? 'bg-[#071326] text-white dark:bg-emerald-500 dark:text-slate-950' : 'text-slate-500 dark:text-slate-400'}`}>{t.dashboard.yearly}</button>
            </div>
          </div>

          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.15} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} />
                <YAxis axisLine={false} tickLine={false} fontSize={12} tickFormatter={(v) => `$${Math.round(v / 1000)}k`} />
                <Tooltip contentStyle={{ borderRadius: '14px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }} />
                <Bar dataKey="income" name={t.dashboard.incomeLabel} fill="#059669" radius={[6, 6, 0, 0]} />
                <Bar dataKey="expenses" name={t.dashboard.expenseLabel} fill="#dc2626" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-4">
          <h2 className="font-display text-lg font-bold">{t.dashboard.quickActions}</h2>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button onClick={() => onQuickAction('invoice')} className="flex flex-col items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-center transition hover:-translate-y-0.5 hover:border-emerald-400/60 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#071326] text-emerald-400"><FilePlus2 className="h-5 w-5" /></div>
              <span className="text-xs font-bold">Create Invoice</span>
            </button>
            <button onClick={() => onQuickAction('expense')} className="flex flex-col items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-center transition hover:-translate-y-0.5 hover:border-rose-400/60 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400"><Receipt className="h-5 w-5" /></div>
              <span className="text-xs font-bold">Record Expense</span>
            </button>
            <button onClick={() => onNavigate('customers')} className="flex flex-col items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-center transition hover:-translate-y-0.5 hover:border-emerald-400/60 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"><UserPlus className="h-5 w-5" /></div>
              <span className="text-xs font-bold">Add Customer</span>
            </button>
            <button onClick={() => onQuickAction('transfer')} className="flex flex-col items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-center transition hover:-translate-y-0.5 hover:border-sky-400/60 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-200"><ArrowLeftRight className="h-5 w-5" /></div>
              <span className="text-xs font-bold">Transfer Funds</span>
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold">{t.dashboard.recentTx}</h2>
          <button onClick={() => onNavigate('accounting')} className="text-xs font-bold text-emerald-600 hover:underline dark:text-emerald-400">{t.dashboard.viewAll}</button>
        </div>
        <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
          {recentTransactions.map((tx) => (
            <div key={tx.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
              <div className="flex items-center gap-3.5">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${tx.type === 'credit' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'}`}>
                  {tx.type === 'credit' ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                </div>
                <div>
                  <p className="text-sm font-bold">{tx.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{tx.meta}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-mono text-sm font-bold ${tx.type === 'credit' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>{tx.amount}</p>
                <span className={`mt-1 inline-block rounded-md px-2 py-0.5 text-[10px] font-bold ${tx.status === 'Reconciled' ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>{tx.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold">Income vs Expenses</h2>
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-800">
              <button onClick={() => setPeriod('monthly')} className={`rounded-lg px-3 py-1.5 transition ${period === 'monthly' ? 'bg-[#071326] text-white dark:bg-emerald-500 dark:text-slate-950' : 'text-slate-500 dark:text-slate-400'}`}>{t.dashboard.monthly}</button>
              <button onClick={() => setPeriod('yearly')} className={`rounded-lg px-3 py-1.5 transition ${period === 'yearly' ? 'bg-[#071326] text-white dark:bg-emerald-500 dark:text-slate-950' : 'text-slate-500 dark:text-slate-400'}`}>{t.dashboard.yearly}</button>
            </div>
          </div>

          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.15} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} />
                <YAxis axisLine={false} tickLine={false} fontSize={12} tickFormatter={(v) => `$${Math.round(v / 1000)}k`} />
                <Tooltip contentStyle={{ borderRadius: '14px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }} />
                <Bar dataKey="income" name={t.dashboard.incomeLabel} fill="#059669" radius={[6, 6, 0, 0]} />
                <Bar dataKey="expenses" name={t.dashboard.expenseLabel} fill="#dc2626" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-4">
          <h2 className="font-display text-lg font-bold">{t.dashboard.quickActions}</h2>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button onClick={() => onQuickAction('invoice')} className="flex flex-col items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-center transition hover:-translate-y-0.5 hover:border-emerald-400/60 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#071326] text-emerald-400"><FilePlus2 className="h-5 w-5" /></div>
              <span className="text-xs font-bold">Create Invoice</span>
            </button>
            <button onClick={() => onQuickAction('expense')} className="flex flex-col items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-center transition hover:-translate-y-0.5 hover:border-rose-400/60 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400"><Receipt className="h-5 w-5" /></div>
              <span className="text-xs font-bold">Record Expense</span>
            </button>
            <button onClick={() => onNavigate('customers')} className="flex flex-col items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-center transition hover:-translate-y-0.5 hover:border-emerald-400/60 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"><UserPlus className="h-5 w-5" /></div>
              <span className="text-xs font-bold">Add Customer</span>
            </button>
            <button onClick={() => onQuickAction('transfer')} className="flex flex-col items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-center transition hover:-translate-y-0.5 hover:border-sky-400/60 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-200"><ArrowLeftRight className="h-5 w-5" /></div>
              <span className="text-xs font-bold">Transfer Funds</span>
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold">{t.dashboard.recentTx}</h2>
          <button onClick={() => onNavigate('accounting')} className="text-xs font-bold text-emerald-600 hover:underline dark:text-emerald-400">{t.dashboard.viewAll}</button>
        </div>
        <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
          {recentTransactions.map((tx) => (
            <div key={tx.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
              <div className="flex items-center gap-3.5">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${tx.type === 'credit' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'}`}>
                  {tx.type === 'credit' ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                </div>
                <div>
                  <p className="text-sm font-bold">{tx.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{tx.meta}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-mono text-sm font-bold ${tx.type === 'credit' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>{tx.amount}</p>
                <span className={`mt-1 inline-block rounded-md px-2 py-0.5 text-[10px] font-bold ${tx.status === 'Reconciled' ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>{tx.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
