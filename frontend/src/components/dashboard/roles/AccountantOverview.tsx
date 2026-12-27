import { motion } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  CreditCard,
  Download,
  FileWarning,
  Loader2,
  Plus,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import type { JournalEntry } from '../../../data/ledgerStore';
import { AnimatedCounter } from '../../ui/AnimatedCounter';

const SkeletonKPI = ({ className }: { className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className={className}
    transition={{ duration: 0.5 }}
  />
);

const SkeletonKPISmall = ({ className }: { className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className={className}
    transition={{ duration: 0.5 }}
  />
);

interface AccountantOverviewProps {
  entries: JournalEntry[];
  onNavigate: (navId: string) => void;
  onNotify: (msg: string) => void;
}

export function AccountantOverview({ entries, onNavigate, onNotify }: AccountantOverviewProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Accountant Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Double-entry ledger overview, journal tracking, and audit metrics.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => onNavigate('trial')}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold shadow-2xs dark:border-slate-700 dark:bg-slate-900"
          >
            <Download className="h-4 w-4" />
            <span>Export Trial Balance</span>
          </button>
          <button
            onClick={() => onNavigate('journals')}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#071326] px-4 py-2.5 text-xs font-bold text-white shadow-md dark:bg-emerald-500 dark:text-slate-950"
          >
            <Plus className="h-4 w-4" />
            <span>New Journal Entry</span>
          </button>
        </div>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Total Journal Entries</span>
            <BookOpen className="h-4 w-4 text-[#071326] dark:text-emerald-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold"><AnimatedCounter value={1425 + entries.length} /></p>
          <p className="mt-1.5 text-xs font-semibold text-emerald-600">+12% this period</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Unposted Transactions</span>
            <FileWarning className="h-4 w-4 text-rose-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-rose-600 dark:text-rose-400">24</p>
          <p className="mt-1.5 text-xs text-slate-500">Requires supervisor review</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Posted Transactions</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold"><AnimatedCounter value={1401 + entries.length} /></p>
          <p className="mt-1.5 text-xs font-semibold text-emerald-600">Fully verified</p>
        </motion.div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Pending Reconciliation</span>
            <CreditCard className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 font-display text-xl font-extrabold">3 Accounts</p>
          <p className="mt-1.5 text-xs text-slate-500">Bank & eDahab Wallets</p>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Current Accounting Period</span>
            <Calendar className="h-4 w-4 text-slate-500" />
          </div>
          <p className="mt-2 font-display text-xl font-extrabold">Q4 - Period 12</p>
          <p className="mt-1.5 text-xs text-slate-500">Dec 1, 2026 - Dec 31, 2026</p>
        </div>

        <div className="rounded-3xl border border-emerald-500/30 bg-white p-5 shadow-xs dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Trial Balance Status</span>
            <Scale className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 font-display text-xl font-extrabold text-emerald-600 dark:text-emerald-400">Balanced</p>
          <p className="mt-1.5 text-xs text-slate-500">Debits = Credits ($4,250,910.00)</p>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Pending Reconciliation</span>
            <CreditCard className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 font-display text-xl font-extrabold">3 Accounts</p>
          <p className="mt-1.5 text-xs text-slate-500">Bank &amp; eDahab Wallets</p>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Current Accounting Period</span>
            <Calendar className="h-4 w-4 text-slate-500" />
          </div>
          <p className="mt-2 font-display text-xl font-extrabold">Q4 - Period 12</p>
          <p className="mt-1.5 text-xs text-slate-500">Dec 1, 2026 - Dec 31, 2026</p>
        </div>

        <div className="rounded-3xl border border-emerald-500/30 bg-white p-5 shadow-xs dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Trial Balance Status</span>
            <Scale className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 font-display text-xl font-extrabold text-emerald-600 dark:text-emerald-400">Balanced</p>
          <p className="mt-1.5 text-xs text-slate-500">Debits = Credits ($4,250,910.00)</p>
        </div>
      </div>

      {/* CoA Summary + Trial Balance Indicator */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-7">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold">Chart of Accounts Summary</h3>
            <button onClick={() => onNavigate('coa')} className="text-xs font-bold text-emerald-600 hover:underline">
              View All
            </button>
          </div>
          <div className="mt-4 divide-y divide-slate-100 text-xs dark:divide-slate-800">
            {[
              { name: 'Assets', amount: '$2,450,800.00', dot: 'bg-[#071326] dark:bg-sky-400' },
              { name: 'Liabilities', amount: '$1,120,400.00', dot: 'bg-rose-500' },
              { name: 'Equity', amount: '$1,330,400.00', dot: 'bg-emerald-500' },
              { name: 'Revenue', amount: '$890,200.00', dot: 'bg-amber-500' },
              { name: 'Expenses', amount: '$440,100.00', dot: 'bg-slate-400' },
            ].map((row) => (
              <div key={row.name} className="flex items-center justify-between py-2.5">
                <span className="flex items-center gap-2.5 font-semibold">
                  <span className={`h-2 w-2 rounded-full ${row.dot}`} />
                  {row.name}
                </span>
                <span className="font-mono font-bold">{row.amount}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs font-bold dark:bg-slate-900">
            <span>Net Balance Check</span>
            <span className="text-emerald-600 dark:text-emerald-400">Verified Zero-Diff ✓</span>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold">Trial Balance Indicator</h3>
              <span className="rounded-full bg-emerald-500/15 px-3 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                Balanced
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              All ledger accounts are currently balanced within zero acceptable variance limits.
            </p>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
            <div className="flex justify-between">
              <span className="text-slate-500">Total Debits</span>
              <span className="font-mono font-bold">$4,250,910.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Total Credits</span>
              <span className="font-mono font-bold">$4,250,910.00</span>
            </div>
            <div className="flex justify-between rounded-xl bg-emerald-500/10 px-3 py-2 font-bold text-emerald-700 dark:text-emerald-300">
              <span>Discrepancy</span>
              <span className="font-mono">$0.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* General Ledger Recent Entries + Bank Reconciliation */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-8">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold">General Ledger Recent Entries</h3>
            <button onClick={() => onNavigate('gl')} className="text-xs font-bold text-emerald-600 hover:underline">
              View Ledger →
            </button>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 dark:border-slate-800">
                  <th className="py-2 font-semibold">Ref</th>
                  <th className="py-2 font-semibold">Description</th>
                  <th className="py-2 text-right font-semibold">Debit</th>
                  <th className="py-2 text-right font-semibold">Credit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {entries.slice(0, 4).map((e) => {
                  const total = e.lines.reduce((s, l) => s + l.debit, 0);
                  return (
                    <tr key={e.id}>
                      <td className="py-2.5 font-mono font-bold text-emerald-600">{e.referenceNo}</td>
                      <td className="py-2.5 font-medium">{e.description}</td>
                      <td className="py-2.5 text-right font-mono font-semibold">${total.toLocaleString()}</td>
                      <td className="py-2.5 text-right font-mono font-semibold">${total.toLocaleString()}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-4">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold">Bank Reconciliation</h3>
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
            </div>
            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex justify-between"><span>Premier Bank (USD)</span><span className="font-bold text-emerald-600">Reconciled</span></div>
              <div className="flex justify-between"><span>Hormuud eDahab</span><span className="font-bold text-emerald-600">Reconciled</span></div>
              <div className="flex justify-between"><span>Dahabshiil Corporate</span><span className="font-bold text-rose-500">Pending Review</span></div>
            </div>
          </div>
          <button
            onClick={() => onNotify('Auto-reconciliation matched 142 bank feed lines ✓')}
            className="mt-5 w-full rounded-xl bg-slate-100 py-2.5 text-xs font-bold hover:bg-slate-200 dark:bg-slate-800"
          >
            Run Auto-Reconciliation
          </button>
        </div>
      </div>
    </div>
  );
}
