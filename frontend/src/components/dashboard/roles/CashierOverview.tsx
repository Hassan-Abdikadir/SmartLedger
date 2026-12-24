import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  Clock,
  CreditCard,
  DollarSign,
  Lock,
  Printer,
  Receipt,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { AnimatedCounter } from '../../ui/AnimatedCounter';
import type { QuickActionKind } from '../QuickActionModal';

interface CashierOverviewProps {
  onQuickAction: (kind: QuickActionKind) => void;
  onNavigate: (navId: string) => void;
  onNotify: (msg: string) => void;
}

const cashTransactions = [
  { id: '#TXN-9842', party: 'Client Cash Settlement - ACME Corp', sub: 'Invoice #INV-2026-89', type: 'Cash In', amount: '+$2,450.00', status: 'Reconciled', positive: true },
  { id: '#TXN-9841', party: 'Office Supplies Restock', sub: 'Petty Cash Voucher #PV-402', type: 'Cash Out', amount: '-$180.50', status: 'Reconciled', positive: false },
  { id: '#TXN-9840', party: 'Daily Retail Sales Register Drop', sub: 'POS Terminal 03', type: 'Cash In', amount: '+$5,970.00', status: 'Reconciled', positive: true },
  { id: '#TXN-9839', party: 'Courier & Express Shipping', sub: 'Logistics Expense', type: 'Cash Out', amount: '-$95.00', status: 'Pending Review', positive: false },
  { id: '#TXN-9838', party: 'Bank Deposit Transfer', sub: 'Main Vault to Premier Bank', type: 'Transfer', amount: '-$10,000.00', status: 'Verified', positive: false },
];

export function CashierOverview({ onQuickAction, onNavigate, onNotify }: CashierOverviewProps) {
  const [registerLocked, setRegisterLocked] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Cash &amp; Treasury Operations
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Real-time cash flow oversight, drawer reconciliation, and immediate liquidity tracking.
          </p>
        </div>

        <button
          onClick={() => onNavigate('daily-cash')}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#071326] px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-[#0f2447] dark:bg-emerald-500 dark:text-slate-950"
        >
          <Printer className="h-4 w-4" />
          <span>End-of-Day Report</span>
        </button>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            <span>Opening Cash</span>
            <Lock className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-3 font-mono text-2xl font-extrabold"><AnimatedCounter value={14250} prefix="$" decimals={2} /></p>
          <p className="mt-2 text-xs text-slate-500">Reconciled at 08:00 AM</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            <span>Cash Received</span>
            <span className="rounded-lg bg-emerald-500/15 p-1 text-emerald-600"><ArrowDownLeft className="h-3.5 w-3.5" /></span>
          </div>
          <p className="mt-3 font-mono text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">+<AnimatedCounter value={8420.5} prefix="$" decimals={2} /></p>
          <p className="mt-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">18 transactions today</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            <span>Cash Paid</span>
            <span className="rounded-lg bg-rose-500/15 p-1 text-rose-600"><ArrowUpRight className="h-3.5 w-3.5" /></span>
          </div>
          <p className="mt-3 font-mono text-2xl font-extrabold text-rose-600 dark:text-rose-400">-<AnimatedCounter value={3150} prefix="$" decimals={2} /></p>
          <p className="mt-2 text-xs text-slate-500">6 vouchers settled</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="rounded-3xl border-2 border-[#071326] bg-white p-5 shadow-ledger dark:border-emerald-400/70 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-[11px] font-bold tracking-wider text-slate-900 uppercase dark:text-emerald-300">
            <span>Current Balance</span>
            <span className="rounded-lg bg-[#071326] p-1.5 text-white dark:bg-emerald-500 dark:text-slate-950"><Wallet className="h-3.5 w-3.5" /></span>
          </div>
          <p className="mt-3 font-mono text-2xl font-extrabold"><AnimatedCounter value={19520.5} prefix="$" decimals={2} /></p>
          <p className="mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">Balanced &amp; Secure ✓</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            <span>Pending Pay</span>
            <Clock className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-3 font-mono text-2xl font-extrabold"><AnimatedCounter value={4800} prefix="$" decimals={2} /></p>
          <p className="mt-2 text-xs font-semibold text-amber-600 dark:text-amber-400">4 approvals needed</p>
        </motion.div>
      </div>

      {/* Quick Treasury Actions */}
      <div>
        <h2 className="mb-3 font-display text-base font-bold">Quick Treasury Actions</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {[
            { label: 'Receive Money', sub: 'Cash / Inflows', icon: ArrowDownLeft, color: 'bg-emerald-500/15 text-emerald-600', action: () => onQuickAction('invoice') },
            { label: 'Make Payment', sub: 'Vouchers / Outflows', icon: ArrowUpRight, color: 'bg-rose-500/15 text-rose-600', action: () => onQuickAction('expense') },
            { label: 'Record Income', sub: 'Direct Receipts', icon: DollarSign, color: 'bg-[#071326] text-emerald-400', action: () => onQuickAction('invoice') },
            { label: 'Record Expense', sub: 'Petty Cash Out', icon: Receipt, color: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200', action: () => onQuickAction('expense') },
            { label: 'Bank Transfers', sub: 'Deposit / Withdrawal', icon: ArrowLeftRight, color: 'bg-amber-500/15 text-amber-600', action: () => onQuickAction('transfer') },
          ].map((btn) => {
            const Icon = btn.icon;
            return (
              <button
                key={btn.label}
                onClick={btn.action}
                className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 text-left shadow-2xs transition hover:-translate-y-0.5 hover:border-emerald-400/60 dark:border-slate-800 dark:bg-[#0b172c]"
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${btn.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold">{btn.label}</p>
                  <p className="text-[11px] text-slate-400">{btn.sub}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Split: Recent Cash Transactions + Daily Cash Report */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold">Recent Cash Transactions</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Live audit trail of today's register entries</p>
            </div>
            <button onClick={() => onNavigate('tx-history')} className="text-xs font-bold text-emerald-600 hover:underline dark:text-emerald-400">
              View All Ledger →
            </button>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 dark:border-slate-800">
                  <th className="py-2.5 font-semibold">Ref / ID</th>
                  <th className="py-2.5 font-semibold">Description / Party</th>
                  <th className="py-2.5 font-semibold">Type</th>
                  <th className="py-2.5 text-right font-semibold">Amount</th>
                  <th className="py-2.5 text-right font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {cashTransactions.map((tx) => (
                  <tr key={tx.id}>
                    <td className="py-3 font-mono font-bold text-slate-500">{tx.id}</td>
                    <td className="py-3">
                      <p className="font-semibold text-slate-900 dark:text-white">{tx.party}</p>
                      <p className="text-[11px] text-slate-400">{tx.sub}</p>
                    </td>
                    <td className="py-3">
                      <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                        tx.type === 'Cash In'
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : tx.type === 'Cash Out'
                          ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                          : 'bg-[#071326] text-white dark:bg-slate-700'
                      }`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className={`py-3 text-right font-mono font-bold ${tx.positive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                      {tx.amount}
                    </td>
                    <td className="py-3 text-right">
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        tx.status === 'Pending Review'
                          ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                          : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      }`}>
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Daily Cash Report Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-4">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">Daily Cash Report</h3>
              <CreditCard className="h-4 w-4 text-slate-400" />
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Summary of cash drawer denominations and physical count vs system balance.
            </p>

            <div className="mt-5 space-y-3">
              <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-900/70">
                <p className="text-[11px] font-medium text-slate-500">System Calculated Cash</p>
                <p className="mt-0.5 font-mono text-lg font-extrabold">$19,520.50</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-900/70">
                <p className="text-[11px] font-medium text-slate-500">Physical Counted Cash</p>
                <p className="mt-0.5 font-mono text-lg font-extrabold">$19,520.50</p>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3.5">
                <div>
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">Drawer Variance</p>
                  <p className="text-[11px] text-emerald-600/80 dark:text-emerald-400">Exact match, zero discrepancy</p>
                </div>
                <span className="font-mono text-sm font-extrabold text-emerald-700 dark:text-emerald-300">$0.00</span>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex justify-between text-[11px] font-semibold">
                <span className="text-slate-500">Vault Security Status</span>
                <span className="text-emerald-600 dark:text-emerald-400">Secure (100%)</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div className="h-full w-full rounded-full bg-emerald-500" />
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              setRegisterLocked((v) => !v);
              onNotify(registerLocked ? 'Register unlocked for shift' : 'Daily Cash Register locked & signed off ✓');
            }}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#071326] py-3 text-xs font-bold text-white transition hover:bg-[#0f2447] dark:bg-emerald-500 dark:text-slate-950"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>{registerLocked ? 'Register Signed Off ✓' : 'Lock & Sign-Off Register'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
