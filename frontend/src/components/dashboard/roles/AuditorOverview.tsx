import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Download,
  FileCheck2,
  Hourglass,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { AnimatedCounter } from '../../ui/AnimatedCounter';

interface AuditorOverviewProps {
  onNavigate: (navId: string) => void;
  onNotify: (msg: string) => void;
}

const alerts = [
  { id: 'ALT-9021', time: 'Oct 24, 14:32', account: '#4020 - Operating Expenses', amount: '$45,200.00', trigger: 'Velocity Spike', status: 'Unverified' },
  { id: 'ALT-9018', time: 'Oct 24, 11:15', account: '#1010 - Main Treasury', amount: '$99,999.00', trigger: 'Threshold Limit', status: 'Unverified' },
  { id: 'ALT-8994', time: 'Oct 23, 18:40', account: '#2100 - Vendor Accounts', amount: '$12,450.50', trigger: 'After-Hours Entry', status: 'Under Review' },
];

const reviews = [
  { ref: 'TX-88219', account: '1020 - Cash Clearing', type: 'Credit', amount: '$1,500.00', status: 'Reconciled' },
  { ref: 'TX-88218', account: '2040 - Accounts Payable', type: 'Debit', amount: '$8,240.10', status: 'Reconciled' },
  { ref: 'TX-88217', account: '3010 - Retained Earnings', type: 'Journal', amount: '$25,000.00', status: 'Pending Review' },
  { ref: 'TX-88216', account: '1010 - Main Treasury', type: 'Credit', amount: '$142,000.00', status: 'Reconciled' },
];

export function AuditorOverview({ onNavigate, onNotify }: AuditorOverviewProps) {
  const [exportFormat, setExportFormat] = useState<'json' | 'csv'>('json');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Auditor Overview &amp; Inspection
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            System-wide read-only transaction auditing and compliance verification.
          </p>
        </div>

        <button
          onClick={() => onNotify(`Exported certified ${exportFormat.toUpperCase()} audit package ✓`)}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#071326] px-4 py-2.5 text-xs font-bold text-white shadow-md dark:bg-emerald-500 dark:text-slate-950"
        >
          <Download className="h-4 w-4" />
          <span>Export Audit Data</span>
        </button>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            <span>Total Reviewed Txns</span>
            <FileCheck2 className="h-4 w-4 text-slate-500" />
          </div>
          <p className="mt-3 font-mono text-2xl font-extrabold"><AnimatedCounter value={24892} /></p>
          <p className="mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">+4.2% from last period</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            <span>Flagged Unusual Txns</span>
            <AlertTriangle className="h-4 w-4 text-rose-500" />
          </div>
          <p className="mt-3 font-mono text-2xl font-extrabold text-rose-600 dark:text-rose-400">38</p>
          <p className="mt-2 text-xs font-semibold text-rose-500">! Needs Attention</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            <span>Reversed / Voided</span>
            <Lock className="h-4 w-4 text-slate-500" />
          </div>
          <p className="mt-3 font-mono text-2xl font-extrabold">142</p>
          <p className="mt-2 text-xs text-slate-500">Fully logged &amp; traced</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            <span>Pending Audit Reviews</span>
            <Hourglass className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-3 font-mono text-2xl font-extrabold">12</p>
          <p className="mt-2 text-xs font-semibold text-amber-600 dark:text-amber-400">Due in 48h</p>
        </motion.div>
      </div>

      {/* Unusual Transactions Alert List */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-lg font-bold">Unusual Transactions Alert List</h3>
            <p className="text-xs text-slate-500">Automated anomaly detection triggers requiring auditor verification.</p>
          </div>
          <span className="rounded-full bg-rose-500/15 px-3 py-1 text-xs font-bold text-rose-600 dark:text-rose-400">
            3 Active Alerts
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 dark:border-slate-800">
                <th className="py-2.5 font-semibold">Alert ID</th>
                <th className="py-2.5 font-semibold">Timestamp</th>
                <th className="py-2.5 font-semibold">Ledger Account</th>
                <th className="py-2.5 font-semibold">Amount</th>
                <th className="py-2.5 font-semibold">Anomaly Trigger</th>
                <th className="py-2.5 font-semibold">Status</th>
                <th className="py-2.5 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {alerts.map((a) => (
                <tr key={a.id}>
                  <td className="py-3 font-mono font-bold">{a.id}</td>
                  <td className="py-3 text-slate-500">{a.time}</td>
                  <td className="py-3 font-medium">{a.account}</td>
                  <td className="py-3 font-mono font-bold text-rose-600 dark:text-rose-400">{a.amount}</td>
                  <td className="py-3">
                    <span className="rounded-md bg-rose-500/10 px-2 py-0.5 text-[10px] font-bold text-rose-600 dark:text-rose-300">
                      {a.trigger}
                    </span>
                  </td>
                  <td className="py-3 font-semibold">{a.status}</td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => onNotify(`Inspecting ${a.id} in read-only audit drawer`)}
                      className="rounded-lg border border-slate-200 px-3 py-1 text-[11px] font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction Reviews */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-lg font-bold">Transaction Reviews</h3>
            <p className="text-xs text-slate-500">Recent ledger entries verified against compliance records.</p>
          </div>
          <button onClick={() => onNavigate('tx-reviews')} className="text-xs font-bold text-emerald-600 hover:underline dark:text-emerald-400">
            View All Records →
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 dark:border-slate-800">
                <th className="py-2.5 font-semibold">Txn Ref</th>
                <th className="py-2.5 font-semibold">Account</th>
                <th className="py-2.5 font-semibold">Type</th>
                <th className="py-2.5 font-semibold">Amount</th>
                <th className="py-2.5 text-right font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {reviews.map((r) => (
                <tr key={r.ref}>
                  <td className="py-3 font-mono font-bold">{r.ref}</td>
                  <td className="py-3">{r.account}</td>
                  <td className="py-3">{r.type}</td>
                  <td className="py-3 font-mono font-bold">{r.amount}</td>
                  <td className="py-3 text-right">
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      r.status === 'Reconciled'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                    }`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom 3 Cards: Activity, Approval History, Export Audit Package */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div>
            <h3 className="font-display text-base font-bold">User Activity Logs</h3>
            <p className="text-xs text-slate-500">Administrative and finance user actions tracking.</p>
            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900/60">
                <p className="font-bold">John Doe <span className="float-right font-normal text-slate-400">14:22</span></p>
                <p className="mt-0.5 text-slate-500">Modified journal entry #4020. Reason code attached.</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900/60">
                <p className="font-bold">Sarah Miller <span className="float-right font-normal text-slate-400">12:05</span></p>
                <p className="mt-0.5 text-slate-500">Reversed transaction TR-7739 due to billing error.</p>
              </div>
            </div>
          </div>
          <button onClick={() => onNavigate('audit')} className="mt-4 w-full rounded-xl bg-slate-100 py-2.5 text-xs font-bold hover:bg-slate-200 dark:bg-slate-800">
            Inspect Full Audit Log
          </button>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <h3 className="font-display text-base font-bold">Approval History</h3>
          <p className="text-xs text-slate-500">Multi-tier sign-offs and managerial authorizations.</p>
          <div className="mt-4 space-y-3 text-xs">
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
              <span className="text-[10px] font-bold text-emerald-600 uppercase">Tier 2 Authorization</span>
              <p className="mt-1 font-bold">Capital Expenditure Allocation #509 <span className="float-right font-mono">$250,000.00</span></p>
              <p className="mt-1 text-slate-400">Approved by: CFO (A. Vance)</p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Tier 1 Authorization</span>
              <p className="mt-1 font-bold">Monthly Vendor Settlement Batch #12 <span className="float-right font-mono">$84,120.50</span></p>
              <p className="mt-1 text-slate-400">Approved by: Controller (M. Ross)</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div>
            <h3 className="font-display text-base font-bold">Export Audit Data</h3>
            <p className="text-xs text-slate-500">Generate certified read-only reports for regulators.</p>
            <div className="mt-4 space-y-2.5 text-xs">
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-700">
                <input type="radio" checked={exportFormat === 'json'} onChange={() => setExportFormat('json')} />
                <div>
                  <p className="font-bold">JSON Ledger Dump</p>
                  <p className="text-[11px] text-slate-400">Full cryptographic proof</p>
                </div>
              </label>
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-700">
                <input type="radio" checked={exportFormat === 'csv'} onChange={() => setExportFormat('csv')} />
                <div>
                  <p className="font-bold">CSV Summary</p>
                  <p className="text-[11px] text-slate-400">Spreadsheet compatible</p>
                </div>
              </label>
              <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-2.5 text-[11px] text-slate-500 dark:bg-slate-900">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
                <span>Includes SHA-256 signatures &amp; immutable hashes.</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => onNotify(`Certified ${exportFormat.toUpperCase()} Audit Package generated ✓`)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#071326] py-3 text-xs font-bold text-white dark:bg-emerald-500 dark:text-slate-950"
          >
            <Download className="h-4 w-4" />
            <span>Generate Certified Audit Package</span>
          </button>
        </div>
      </div>
    </div>
  );
}
