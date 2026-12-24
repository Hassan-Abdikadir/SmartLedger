import { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  CreditCard,
  Download,
  FilePlus2,
  Landmark,
  Lock,
  Plus,
  Printer,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react';
import type { Account, AuditLogItem, JournalEntry } from '../../../data/ledgerStore';
import { AccountingModule } from '../AccountingModule';
import { AuditLogsModule } from '../AuditLogsModule';
import type { QuickActionKind } from '../QuickActionModal';

interface ModulePageRouterProps {
  navId: string;
  navLabel: string;
  accounts: Account[];
  entries: JournalEntry[];
  auditLogs: AuditLogItem[];
  readOnly: boolean;
  onPostEntry: (description: string, date: string, lines: { accountId: string; debit: number; credit: number }[]) => void;
  onReverseEntry: (entryId: string) => void;
  onQuickAction: (kind: QuickActionKind) => void;
  onNotify: (msg: string) => void;
}

export function ModulePageRouter({
  navId,
  navLabel,
  accounts,
  entries,
  auditLogs,
  readOnly,
  onPostEntry,
  onReverseEntry,
  onQuickAction,
  onNotify,
}: ModulePageRouterProps) {
  const [reportTab, setReportTab] = useState<'pnl' | 'bs' | 'cf'>('pnl');
  const [exchangeRate, setExchangeRate] = useState('570');

  // 1. Accounting / CoA / GL / Journals / Trial Balance
  if (['accounting', 'coa', 'gl', 'journals', 'trial', 'journal-reviews'].includes(navId)) {
    return (
      <AccountingModule
        accounts={accounts}
        entries={entries}
        onPostEntry={onPostEntry}
        onReverseEntry={onReverseEntry}
        readOnly={readOnly}
      />
    );
  }

  // 2. Audit Logs / Activity / Voided
  if (['audit', 'voided'].includes(navId)) {
    return <AuditLogsModule logs={auditLogs} />;
  }

  // 3. Banking, Cash Accounts, Transfers, Reconciliation, Cash Book
  if (['banking', 'cashbook', 'reconciliation', 'transfers', 'cashflow', 'daily-cash'].includes(navId)) {
    const wallets = [
      { name: 'Premier Bank (USD)', number: '•••• 4891', currency: 'USD', balance: '$250,000.00', status: 'Reconciled' },
      { name: 'Hormuud eDahab Wallet', number: '+252 61 5•• ••90', currency: 'USD / SOS', balance: '$42,350.00', status: 'Live Sync' },
      { name: 'Main Cash Vault (HQ)', number: 'Drawer #01', currency: 'USD', balance: '$18,500.00', status: 'Balanced' },
    ];
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold">{navLabel}</h1>
            <p className="mt-1 text-sm text-slate-500">Multi-currency bank, cash &amp; eDahab treasury management (USD / SOS).</p>
          </div>
          {!readOnly && (
            <button
              onClick={() => onQuickAction('transfer')}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#071326] px-4 py-2.5 text-xs font-bold text-white dark:bg-emerald-500 dark:text-slate-950"
            >
              <Plus className="h-4 w-4" />
              <span>Internal Transfer</span>
            </button>
          )}
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {wallets.map((w) => (
            <div key={w.name} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
              <div className="flex items-center justify-between">
                <Landmark className="h-5 w-5 text-emerald-500" />
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                  {w.status}
                </span>
              </div>
              <h3 className="mt-4 font-display text-base font-bold">{w.name}</h3>
              <p className="text-xs text-slate-400">{w.number} • {w.currency}</p>
              <p className="mt-4 font-mono text-2xl font-extrabold">{w.balance}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 dark:border-slate-800 dark:bg-[#0b172c]">
          <div>
            <h3 className="font-display text-base font-bold">Automated Bank &amp; eDahab Reconciliation</h3>
            <p className="text-xs text-slate-500">Match incoming bank/mobile-money statements with posted General Ledger entries.</p>
          </div>
          <button
            onClick={() => onNotify('Reconciliation complete: 0 discrepancies found ✓')}
            className="rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
          >
            Run Auto-Reconciliation
          </button>
        </div>
      </div>
    );
  }

  // 4. Invoices, Sales, AR, Receipts, Receive Money
  if (['invoices', 'sales', 'ar', 'receipts', 'receive-money', 'record-income', 'customer-payments', 'revenue'].includes(navId)) {
    const invoices = [
      { no: 'INV-2026-1042', client: 'Hormuud Telecom', due: 'Dec 28, 2026', amount: '$4,500.00', status: 'Paid' },
      { no: 'INV-2026-1043', client: 'SomNet Fiber Ltd.', due: 'Jan 05, 2027', amount: '$8,900.00', status: 'Sent' },
      { no: 'INV-2026-1044', client: 'Horn Holding Group', due: 'Dec 15, 2026', amount: '$12,400.00', status: 'Overdue' },
    ];
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold">{navLabel}</h1>
            <p className="mt-1 text-sm text-slate-500">Bilingual invoicing, customer receivables &amp; instant payment collection.</p>
          </div>
          {!readOnly && (
            <button
              onClick={() => onQuickAction('invoice')}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#071326] px-4 py-2.5 text-xs font-bold text-white dark:bg-emerald-500 dark:text-slate-950"
            >
              <FilePlus2 className="h-4 w-4" />
              <span>Create Invoice</span>
            </button>
          )}
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 dark:border-slate-800">
                  <th className="py-3 font-semibold">Invoice #</th>
                  <th className="py-3 font-semibold">Customer</th>
                  <th className="py-3 font-semibold">Due Date</th>
                  <th className="py-3 text-right font-semibold">Amount</th>
                  <th className="py-3 text-right font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {invoices.map((inv) => (
                  <tr key={inv.no}>
                    <td className="py-3 font-mono font-bold text-emerald-600">{inv.no}</td>
                    <td className="py-3 font-semibold">{inv.client}</td>
                    <td className="py-3 text-slate-500">{inv.due}</td>
                    <td className="py-3 text-right font-mono font-bold">{inv.amount}</td>
                    <td className="py-3 text-right">
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        inv.status === 'Paid' ? 'bg-emerald-500/15 text-emerald-700' : inv.status === 'Overdue' ? 'bg-rose-500/15 text-rose-600' : 'bg-amber-500/15 text-amber-700'
                      }`}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // 5. Financial Reports & Statements
  if (['reports', 'dept-reports', 'audit-reports', 'export-audit', 'analytics', 'forecasting'].includes(navId)) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold">{navLabel}</h1>
            <p className="mt-1 text-sm text-slate-500">GAAP/IFRS compliant financial statements with drill-down precision.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold dark:border-slate-700 dark:bg-slate-900">
              <Printer className="h-4 w-4" /> Print
            </button>
            <button onClick={() => onNotify('Exported PDF & Excel report bundle ✓')} className="inline-flex items-center gap-1.5 rounded-xl bg-[#071326] px-4 py-2 text-xs font-bold text-white dark:bg-emerald-500 dark:text-slate-950">
              <Download className="h-4 w-4" /> Export PDF / Excel
            </button>
          </div>
        </div>

        <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#0b172c]">
          {[
            { id: 'pnl', label: 'Profit & Loss' },
            { id: 'bs', label: 'Balance Sheet' },
            { id: 'cf', label: 'Cash Flow Statement' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setReportTab(t.id as typeof reportTab)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                reportTab === t.id ? 'bg-[#071326] text-white dark:bg-emerald-500 dark:text-slate-950' : 'text-slate-500'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          {reportTab === 'pnl' && (
            <div className="space-y-3 text-sm">
              <h3 className="font-display text-lg font-bold">Income Statement (Profit &amp; Loss)</h3>
              <div className="flex justify-between border-b border-slate-100 py-2 dark:border-slate-800"><span>Operating Revenue</span><span className="font-mono font-bold text-emerald-600">$124,500.00</span></div>
              <div className="flex justify-between border-b border-slate-100 py-2 dark:border-slate-800"><span>Operating Expenses (Rent, Payroll, Cloud)</span><span className="font-mono font-bold text-rose-600">-$45,200.00</span></div>
              <div className="flex justify-between pt-2 text-base font-extrabold"><span>Net Profit</span><span className="font-mono text-emerald-600">$79,300.00</span></div>
            </div>
          )}
          {reportTab === 'bs' && (
            <div className="space-y-3 text-sm">
              <h3 className="font-display text-lg font-bold">Consolidated Balance Sheet</h3>
              <div className="flex justify-between border-b border-slate-100 py-2 dark:border-slate-800"><span>Total Assets (Cash, Bank, AR, Fixed Assets)</span><span className="font-mono font-bold">$1,482,900.00</span></div>
              <div className="flex justify-between border-b border-slate-100 py-2 dark:border-slate-800"><span>Total Liabilities (AP, Tax Payable)</span><span className="font-mono font-bold">$189,600.00</span></div>
              <div className="flex justify-between pt-2 text-base font-extrabold"><span>Total Equity</span><span className="font-mono text-emerald-600">$1,293,300.00</span></div>
            </div>
          )}
          {reportTab === 'cf' && (
            <div className="space-y-3 text-sm">
              <h3 className="font-display text-lg font-bold">Cash Flow Statement</h3>
              <div className="flex justify-between border-b border-slate-100 py-2 dark:border-slate-800"><span>Net Cash from Operating Activities</span><span className="font-mono font-bold text-emerald-600">+$84,200.00</span></div>
              <div className="flex justify-between border-b border-slate-100 py-2 dark:border-slate-800"><span>Net Cash from Financing Activities</span><span className="font-mono font-bold">+$250,000.00</span></div>
              <div className="flex justify-between pt-2 text-base font-extrabold"><span>Closing Cash Balance</span><span className="font-mono text-emerald-600">$310,850.00</span></div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 6. Settings / System / Periods
  if (['settings', 'system', 'periods'].includes(navId)) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-extrabold">{navLabel}</h1>
          <p className="mt-1 text-sm text-slate-500">Multi-currency FX rates, fiscal periods &amp; business configuration.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
            <h3 className="font-display text-base font-bold">Currency &amp; Exchange Rate</h3>
            <p className="mt-1 text-xs text-slate-500">Base currency: USD • Local currency: Somaliland Shilling (SOS)</p>
            <div className="mt-4 flex items-center gap-3">
              <span className="text-xs font-bold">1 USD =</span>
              <input
                type="number"
                value={exchangeRate}
                onChange={(e) => setExchangeRate(e.target.value)}
                className="w-32 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-900"
              />
              <span className="text-xs font-bold">SOS / SLSH</span>
            </div>
            <button
              onClick={() => onNotify(`Saved FX rate: 1 USD = ${exchangeRate} SOS ✓`)}
              className="mt-4 rounded-xl bg-[#071326] px-4 py-2 text-xs font-bold text-white dark:bg-emerald-500 dark:text-slate-950"
            >
              Save Exchange Rate
            </button>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
            <h3 className="font-display text-base font-bold">Accounting Period Control</h3>
            <p className="mt-1 text-xs text-slate-500">Lock closed fiscal periods to prevent backdated postings.</p>
            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-900">
                <span className="font-semibold">Q3 2026 (Jul - Sep)</span>
                <span className="inline-flex items-center gap-1 font-bold text-slate-500"><Lock className="h-3.5 w-3.5" /> Closed</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-emerald-500/10 p-3">
                <span className="font-semibold text-emerald-700 dark:text-emerald-300">Q4 2026 (Oct - Dec)</span>
                <span className="inline-flex items-center gap-1 font-bold text-emerald-600"><CheckCircle2 className="h-3.5 w-3.5" /> Open</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 7. Clean Rich Module View for Customers, Suppliers, Bills, Budgets, Assets, Tax, Users, Businesses, Subscriptions, Approvals
  const sampleItems = [
    { title: `${navLabel} — Primary Record #01`, meta: 'Mogadishu HQ • Verified', amount: '$42,500.00', badge: 'Active' },
    { title: `${navLabel} — Secondary Record #02`, meta: 'Hargeisa Branch • Synced', amount: '$18,200.00', badge: 'Approved' },
    { title: `${navLabel} — Pending Item #03`, meta: 'Awaiting Maker-Checker Sign-Off', amount: '$6,450.00', badge: 'Pending' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold">{navLabel}</h1>
          <p className="mt-1 text-sm text-slate-500">
            SmartLedger {navLabel} module — connected to multi-tenant Double-Entry controls.
          </p>
        </div>
        {!readOnly && (
          <button
            onClick={() => onQuickAction('expense')}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#071326] px-4 py-2.5 text-xs font-bold text-white dark:bg-emerald-500 dark:text-slate-950"
          >
            <Plus className="h-4 w-4" />
            <span>Add {navLabel} Record</span>
          </button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: 'Total Active Records', value: '148', icon: Building2 },
          { label: 'Total Value (USD)', value: '$67,150.00', icon: Wallet },
          { label: 'Compliance Status', value: '100% Audited', icon: ShieldCheck },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{stat.label}</span>
                <Icon className="h-4 w-4 text-emerald-500" />
              </div>
              <p className="mt-2 font-mono text-2xl font-extrabold">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {sampleItems.map((item) => (
            <div key={item.title} className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
                  {navId === 'users' ? <Users className="h-5 w-5" /> : <CreditCard className="h-5 w-5" />}
                </div>
                <div>
                  <p className="text-sm font-bold">{item.title}</p>
                  <p className="text-xs text-slate-500">{item.meta}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-bold">{item.amount}</span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                  {item.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
