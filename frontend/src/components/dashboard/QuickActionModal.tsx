import { useState } from 'react';
import { X } from 'lucide-react';

export type QuickActionKind = 'invoice' | 'expense' | 'transfer' | null;

interface QuickActionModalProps {
  kind: QuickActionKind;
  onClose: () => void;
  onSubmit: (description: string, debitAccountId: string, creditAccountId: string, amount: number) => void;
}

export function QuickActionModal({ kind, onClose, onSubmit }: QuickActionModalProps) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('500');

  if (!kind) return null;

  const config = {
    invoice: {
      heading: 'Create Invoice & Auto-Post Revenue',
      placeholder: 'Customer / Invoice # (e.g., SomNet Invoice #1045)',
      debit: 'acc-1020',
      credit: 'acc-4010',
      hint: 'Debit: Premier Bank (USD) • Credit: Service & Sales Revenue',
    },
    expense: {
      heading: 'Record Expense (Double-Entry)',
      placeholder: 'Expense description (e.g., Monthly Electricity Bill)',
      debit: 'acc-5010',
      credit: 'acc-1010',
      hint: 'Debit: Office Rent / Operating Expense • Credit: Cash on Hand',
    },
    transfer: {
      heading: 'Internal Fund Transfer (Bank ↔ eDahab)',
      placeholder: 'Transfer note (e.g., Top up Hormuud eDahab Wallet)',
      debit: 'acc-1030',
      credit: 'acc-1020',
      hint: 'Debit: Hormuud eDahab Wallet • Credit: Premier Bank (USD)',
    },
  }[kind];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(amount);
    if (!title.trim() || isNaN(val) || val <= 0) return;
    onSubmit(title.trim(), config.debit, config.credit, val);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#0b172c]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <X className="h-5 w-5" />
        </button>

        <h3 className="font-display text-lg font-extrabold">{config.heading}</h3>
        <p className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          {config.hint}
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">Description</label>
            <input
              type="text"
              required
              placeholder={config.placeholder}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900"
            />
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
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-2xl bg-[#071326] py-3 text-sm font-bold text-white dark:bg-emerald-500 dark:text-slate-950"
          >
            Post Balanced Transaction
          </button>
        </form>
      </div>
    </div>
  );
}
