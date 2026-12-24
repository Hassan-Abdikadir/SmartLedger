import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  DollarSign,
  Download,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  Wallet,
  X,
} from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { AnimatedCounter } from '../../ui/AnimatedCounter';

interface FinanceManagerOverviewProps {
  onNavigate: (navId: string) => void;
  onNotify: (msg: string) => void;
}

const cycleData = [
  { name: 'Jan', revenue: 620, expenses: 310 },
  { name: 'Feb', revenue: 690, expenses: 330 },
  { name: 'Mar', revenue: 540, expenses: 290 },
  { name: 'Apr', revenue: 790, expenses: 380 },
  { name: 'May', revenue: 880, expenses: 410 },
  { name: 'Jun', revenue: 765, expenses: 320 },
];

const initialApprovals = [
  { id: 'ap-1', vendor: 'CloudScale Global Inc.', category: 'Infrastructure', amount: '$42,500.00' },
  { id: 'ap-2', vendor: 'Apex Legal Partners', category: 'Professional Services', amount: '$18,200.00' },
  { id: 'ap-3', vendor: 'Stellar Workspace Ltd.', category: 'Facilities', amount: '$34,000.00' },
];

export function FinanceManagerOverview({ onNavigate, onNotify }: FinanceManagerOverviewProps) {
  const [period, setPeriod] = useState<'monthly' | 'quarterly'>('monthly');
  const [approvals, setApprovals] = useState(initialApprovals);

  const handleDecision = (id: string, vendor: string, approved: boolean) => {
    setApprovals((prev) => prev.filter((a) => a.id !== id));
    onNotify(approved ? `Approved payment to ${vendor} ✓` : `Rejected payment to ${vendor}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Finance Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Real-time institutional liquidity, ledger monitoring &amp; analytics.
          </p>
        </div>

        <button
          onClick={() => onNavigate('reports')}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#071326] px-4 py-2.5 text-xs font-bold text-white shadow-md dark:bg-emerald-500 dark:text-slate-950"
        >
          <Download className="h-4 w-4" />
          <span>Export Reports</span>
        </button>
      </div>

      {/* 8 KPI Cards (2 rows of 4) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Total Revenue</span>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold"><AnimatedCounter value={4285900} prefix="$" /></p>
          <p className="mt-1.5 text-xs font-semibold text-emerald-600">↑ +12.4% vs last period</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Operating Expenses</span>
            <TrendingDown className="h-4 w-4 text-rose-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold"><AnimatedCounter value={1842300} prefix="$" /></p>
          <p className="mt-1.5 text-xs font-semibold text-rose-600">↑ +3.2% optimization target</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Net Profit Margin</span>
            <DollarSign className="h-4 w-4 text-[#071326] dark:text-emerald-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold">38.4%</p>
          <p className="mt-1.5 text-xs font-semibold text-emerald-600">Target met (&gt;35%)</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Cash Flow</span>
            <Wallet className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold"><AnimatedCounter value={942150} prefix="$" /></p>
          <p className="mt-1.5 text-xs font-semibold text-emerald-600">Highly liquid reserve</p>
        </motion.div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <span className="text-xs font-medium text-slate-500">Budget Utilization</span>
          <p className="mt-2 font-mono text-2xl font-extrabold">74.2%</p>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div className="h-full w-[74.2%] rounded-full bg-emerald-500" />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <span className="text-xs font-medium text-slate-500">Outstanding Receivables</span>
          <p className="mt-2 font-mono text-2xl font-extrabold">$312,400</p>
          <p className="mt-1.5 text-xs text-slate-500">14 accounts overdue</p>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <span className="text-xs font-medium text-slate-500">Outstanding Payables</span>
          <p className="mt-2 font-mono text-2xl font-extrabold">$189,600</p>
          <p className="mt-1.5 text-xs text-slate-500">Due within 30 days</p>
        </div>

        <div className="rounded-3xl border border-rose-500/30 bg-white p-5 shadow-xs dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Pending Approvals</span>
            <AlertCircle className="h-4 w-4 text-rose-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-rose-600 dark:text-rose-400">{approvals.length} Items</p>
          <p className="mt-1.5 text-xs font-semibold text-rose-500">Requires immediate review</p>
        </div>
      </div>

      {/* Chart + Budget Management */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold">Financial Overview</h3>
              <p className="text-xs text-slate-500">Revenue vs Operating Expenses performance cycle</p>
            </div>
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-800">
              <button onClick={() => setPeriod('monthly')} className={`rounded-lg px-3 py-1 ${period === 'monthly' ? 'bg-white shadow-2xs dark:bg-emerald-500 dark:text-slate-950' : 'text-slate-500'}`}>Monthly</button>
              <button onClick={() => setPeriod('quarterly')} className={`rounded-lg px-3 py-1 ${period === 'quarterly' ? 'bg-white shadow-2xs dark:bg-emerald-500 dark:text-slate-950' : 'text-slate-500'}`}>Quarterly</button>
            </div>
          </div>
          <div className="mt-5 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cycleData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} />
                <Tooltip />
                <Bar dataKey="revenue" name="Revenue ($k)" fill="#071326" radius={[6, 6, 0, 0]} />
                <Bar dataKey="expenses" name="Expenses ($k)" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-4">
          <div>
            <h3 className="font-display text-base font-bold">Budget Management</h3>
            <p className="text-xs text-slate-500">Department expenditure vs allocation</p>
            <div className="mt-5 space-y-4 text-xs">
              {[
                { name: 'Engineering & R&D', val: '$650k / $800k', pct: 81, color: 'bg-[#071326] dark:bg-sky-400' },
                { name: 'Sales & Marketing', val: '$420k / $500k', pct: 84, color: 'bg-emerald-500' },
                { name: 'Operations & Infra', val: '$290k / $450k', pct: 64, color: 'bg-[#071326] dark:bg-indigo-400' },
                { name: 'Human Resources', val: '$150k / $200k', pct: 75, color: 'bg-amber-500' },
              ].map((b) => (
                <div key={b.name}>
                  <div className="flex justify-between font-semibold">
                    <span>{b.name}</span>
                    <span className="font-mono text-slate-500">{b.val}</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className={`h-full rounded-full ${b.color}`} style={{ width: `${b.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button onClick={() => onNavigate('budgets')} className="mt-5 w-full rounded-xl bg-slate-100 py-2.5 text-xs font-bold hover:bg-slate-200 dark:bg-slate-800">
            View Complete Budgets
          </button>
        </div>
      </div>

      {/* Payment Approvals + Expense Monitoring */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold">Payment Approvals List</h3>
              <p className="text-xs text-slate-500">Pending disbursements requiring executive validation</p>
            </div>
            <span className="rounded-full bg-rose-500/15 px-3 py-1 text-xs font-bold text-rose-600">{approvals.length} Pending</span>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 dark:border-slate-800">
                  <th className="py-2.5 font-semibold">Vendor / Entity</th>
                  <th className="py-2.5 font-semibold">Category</th>
                  <th className="py-2.5 font-semibold">Amount</th>
                  <th className="py-2.5 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {approvals.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-6 text-center font-semibold text-emerald-600">
                      All pending payments reviewed ✓
                    </td>
                  </tr>
                ) : (
                  approvals.map((a) => (
                    <tr key={a.id}>
                      <td className="py-3 font-bold">{a.vendor}</td>
                      <td className="py-3 text-slate-500">{a.category}</td>
                      <td className="py-3 font-mono font-bold">{a.amount}</td>
                      <td className="py-3 text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            onClick={() => handleDecision(a.id, a.vendor, true)}
                            className="rounded-lg bg-emerald-600 p-1.5 text-white hover:bg-emerald-500"
                            title="Approve"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDecision(a.id, a.vendor, false)}
                            className="rounded-lg bg-rose-500/15 p-1.5 text-rose-600 hover:bg-rose-500/25"
                            title="Reject"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-4">
          <div>
            <h3 className="font-display text-base font-bold">Expense Monitoring</h3>
            <p className="text-xs text-slate-500">Real-time audit anomaly detection</p>
            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-3.5">
                <p className="flex items-center gap-1.5 font-bold text-rose-600"><AlertTriangle className="h-3.5 w-3.5" /> Unusual Software Spend</p>
                <p className="mt-1 text-slate-600 dark:text-slate-300">Marketing subscription increased by 45% this cycle.</p>
              </div>
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-3.5">
                <p className="flex items-center gap-1.5 font-bold text-emerald-600"><ShieldCheck className="h-3.5 w-3.5" /> Travel Policy Audit</p>
                <p className="mt-1 text-slate-600 dark:text-slate-300">98.2% compliance rate recorded across divisions.</p>
              </div>
            </div>
          </div>
          <button onClick={() => onNavigate('dept-reports')} className="mt-5 w-full rounded-xl bg-[#071326] py-3 text-xs font-bold text-white dark:bg-emerald-500 dark:text-slate-950">
            Generate Department Reports
          </button>
        </div>
      </div>
    </div>
  );
}
