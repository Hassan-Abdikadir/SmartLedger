import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Plus,
  RotateCcw,
  BookOpen,
  Scale,
  FileSpreadsheet,
} from 'lucide-react';
import type { Account, AccountType, JournalEntry } from '../../data/ledgerStore';

interface AccountingModuleProps {
  accounts: Account[];
  entries: JournalEntry[];
  onPostEntry: (description: string, date: string, lines: { accountId: string; debit: number; credit: number }[]) => void;
  onReverseEntry: (entryId: string) => void;
  readOnly?: boolean;
}

export function AccountingModule({
  accounts,
  entries,
  onPostEntry,
  onReverseEntry,
  readOnly = false,
}: AccountingModuleProps) {
  const [tab, setTab] = useState<'coa' | 'journals' | 'trial'>('journals');
  const [typeFilter, setTypeFilter] = useState<'ALL' | AccountType>('ALL');
  const [showNewForm, setShowNewForm] = useState(false);

  const [description, setDescription] = useState('');
  const [date, setDate] = useState('2026-12-24');
  const [debitAcc, setDebitAcc] = useState('acc-1010');
  const [creditAcc, setCreditAcc] = useState('acc-4010');
  const [amount, setAmount] = useState('1000');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const trialRows = useMemo(() => {
    const map = new Map<string, { debit: number; credit: number }>();
    for (const acc of accounts) map.set(acc.id, { debit: 0, credit: 0 });
    for (const entry of entries) {
      for (const line of entry.lines) {
        const curr = map.get(line.accountId) ?? { debit: 0, credit: 0 };
        curr.debit += line.debit;
        curr.credit += line.credit;
        map.set(line.accountId, curr);
      }
    }
    return accounts.map((acc) => {
      const t = map.get(acc.id) ?? { debit: 0, credit: 0 };
      return { ...acc, debit: t.debit, credit: t.credit, net: t.debit - t.credit };
    });
  }, [accounts, entries]);

  const totalDebit = trialRows.reduce((s, r) => s + r.debit, 0);
  const totalCredit = trialRows.reduce((s, r) => s + r.credit, 0);
  const isBalanced = Math.round(totalDebit * 100) === Math.round(totalCredit * 100);

  const parsedAmount = parseFloat(amount) || 0;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || parsedAmount <= 0 || debitAcc === creditAcc) return;
    setIsSubmitting(true);
    onPostEntry(description.trim(), date, [
      { accountId: debitAcc, debit: parsedAmount, credit: 0 },
      { accountId: creditAcc, debit: 0, credit: parsedAmount },
    ]).finally(() => setIsSubmitting(false));
    setDescription('');
    setAmount('1000');
    setShowNewForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight">
            Double-Entry Accounting Engine
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Chart of Accounts, Immutable Journal Entries &amp; Real-Time Trial Balance
          </p>
        </div>

        <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#0b172c]">
          {[
            { id: 'journals', label: 'Journal Entries', icon: FileSpreadsheet },
            { id: 'coa', label: 'Chart of Accounts', icon: BookOpen },
            { id: 'trial', label: 'Trial Balance', icon: Scale },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id as typeof tab)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-[#071326] text-white dark:bg-emerald-500 dark:text-slate-950'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
                disabled={isSubmitting}
                aria-disabled={isSubmitting}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* JOURNAL ENTRIES TAB */}
      {tab === 'journals' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {entries.length} ledger entries (Posted records are immutable — use Reverse to correct)
            </span>
            {!readOnly && (
              <button
                onClick={() => setShowNewForm((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-emerald-400"
              >
                <Plus className="h-4 w-4" />
                <span>New Journal Entry</span>
              </button>
            )}
          </div>

          {showNewForm && !readOnly && (
            <form
              onSubmit={handleCreate}
              className="rounded-3xl border border-emerald-500/30 bg-white p-6 shadow-ledger dark:bg-[#0b172c]"
            >
              <h3 className="font-display text-base font-bold">Post Balanced Journal Entry</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-500">Description</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Client Retainer Payment - SomNet"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-500">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900"
                  />
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    Debit Account (+)
                  </label>
                  <select
                    value={debitAcc}
                    onChange={(e) => setDebitAcc(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                  >
                    {accounts.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.code} — {a.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-rose-600 dark:text-rose-400">
                    Credit Account (-)
                  </label>
                  <select
                    value={creditAcc}
                    onChange={(e) => setCreditAcc(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                  >
                    {accounts.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.code} — {a.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-500">Amount (USD)</label>
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                <div className="flex items-center gap-2 text-xs font-bold">
                  {debitAcc === creditAcc ? (
                    <span className="inline-flex items-center gap-1 text-rose-500">
                      <AlertTriangle className="h-4 w-4" />
                      Debit and Credit accounts must be different
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      Balanced: Debit ${parsedAmount.toFixed(2)} = Credit ${parsedAmount.toFixed(2)}
                    </span>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowNewForm(false)}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold dark:border-slate-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={debitAcc === creditAcc || parsedAmount <= 0 || isSubmitting}
                    className={`rounded-xl bg-[#071326] px-5 py-2 text-xs font-bold text-white disabled:opacity-40 ${isSubmitting ? 'opacity-80 cursor-not-allowed' : 'dark:bg-emerald-500 dark:text-slate-950'}`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 mr-1.5" />
                        Posting...
                      </>
                    ) : (
                      'Post to General Ledger'
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        {entry.referenceNo}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          entry.status === 'POSTED'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {entry.status}
                      </span>
                      <span className="text-xs text-slate-400">{entry.date}</span>
                    </div>
                    <h4 className="mt-1 text-sm font-bold">{entry.description}</h4>
                  </div>

                  {!readOnly && entry.status === 'POSTED' && (
                    <button
                      onClick={() => onReverseEntry(entry.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-amber-400 hover:text-amber-600 dark:border-slate-700 dark:text-slate-300"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reverse</span>
                    </button>
                  )}
                </div>

                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 dark:border-slate-800">
                        <th className="py-2 font-semibold">Account</th>
                        <th className="py-2 text-right font-semibold">Debit</th>
                        <th className="py-2 text-right font-semibold">Credit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                      {entry.lines.map((l) => (
                        <tr key={l.id}>
                          <td className="py-2 font-medium">
                            <span className="font-mono text-slate-400">{l.accountCode}</span> · {l.accountName}
                          </td>
                          <td className="py-2 text-right font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                            {l.debit > 0 ? `$${l.debit.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '—'}
                          </td>
                          <td className="py-2 text-right font-mono font-semibold text-slate-700 dark:text-slate-300">
                            {l.credit > 0 ? `$${l.credit.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CHART OF ACCOUNTS TAB */}
      {tab === 'coa' && (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="mb-4 flex flex-wrap gap-2">
            {(['ALL', 'ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  typeFilter === t
                    ? 'bg-[#071326] text-white dark:bg-emerald-500 dark:text-slate-950'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-400 dark:border-slate-800">
                  <th className="py-3 font-semibold">Code</th>
                  <th className="py-3 font-semibold">Account Name</th>
                  <th className="py-3 font-semibold">Type</th>
                  <th className="py-3 text-right font-semibold">Net Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {trialRows
                  .filter((r) => typeFilter === 'ALL' || r.type === typeFilter)
                  .map((r) => (
                    <tr key={r.id}>
                      <td className="py-3 font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        {r.code}
                      </td>
                      <td className="py-3 font-semibold">{r.name}</td>
                      <td className="py-3">
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {r.type}
                        </span>
                      </td>
                      <td className="py-3 text-right font-mono font-bold">
                        ${Math.abs(r.net).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TRIAL BALANCE TAB */}
      {tab === 'trial' && (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-lg font-bold">Trial Balance Summary</h3>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${
                isBalanced
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-500/15 text-rose-600'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {isBalanced ? 'Debits Equal Credits (Balanced)' : 'Out of Balance'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-400 dark:border-slate-800">
                  <th className="py-3 font-semibold">Code</th>
                  <th className="py-3 font-semibold">Account</th>
                  <th className="py-3 text-right font-semibold">Total Debit</th>
                  <th className="py-3 text-right font-semibold">Total Credit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {trialRows.map((r) => (
                  <tr key={r.id}>
                    <td className="py-2.5 font-mono text-xs text-slate-400">{r.code}</td>
                    <td className="py-2.5 font-medium">{r.name}</td>
                    <td className="py-2.5 text-right font-mono">
                      {r.debit > 0 ? `$${r.debit.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '—'}
                    </td>
                    <td className="py-2.5 text-right font-mono">
                      {r.credit > 0 ? `$${r.credit.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-slate-200 font-mono text-sm font-extrabold dark:border-slate-700">
                  <td colSpan={2} className="py-3 font-sans">
                    TOTAL
                  </td>
                  <td className="py-3 text-right text-emerald-600 dark:text-emerald-400">
                    ${totalDebit.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 text-right text-emerald-600 dark:text-emerald-400">
                    ${totalCredit.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
