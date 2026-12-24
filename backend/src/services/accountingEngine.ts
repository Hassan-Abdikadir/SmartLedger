import { z } from 'zod';

export type AccountType = 'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE';
export type EntryStatus = 'POSTED' | 'REVERSED';

export interface ChartOfAccount {
  id: string;
  businessId: string;
  code: string;
  name: string;
  type: AccountType;
  isActive: boolean;
}

export interface JournalEntryLine {
  id: string;
  accountId: string;
  accountCode: string;
  accountName: string;
  debit: number;
  credit: number;
  currency: 'USD' | 'SOS';
}

export interface JournalEntry {
  id: string;
  businessId: string;
  referenceNo: string;
  date: string;
  description: string;
  status: EntryStatus;
  postedBy: string;
  postedAt: string;
  reversedByEntryId?: string;
  lines: JournalEntryLine[];
}

export interface AuditLog {
  id: string;
  businessId: string;
  actor: string;
  role: string;
  action: string;
  entity: string;
  details: string;
  timestamp: string;
}

const lineSchema = z.object({
  accountId: z.string().min(1),
  debit: z.number().min(0),
  credit: z.number().min(0),
  currency: z.enum(['USD', 'SOS']).default('USD'),
});

export const postEntrySchema = z.object({
  businessId: z.string().default('biz-mogadishu-hq'),
  date: z.string().min(1),
  description: z.string().min(3),
  postedBy: z.string().default('Hassan (Accountant)'),
  role: z.string().default('Accountant'),
  lines: z.array(lineSchema).min(2),
});

const DEFAULT_BIZ = 'biz-mogadishu-hq';

const accounts: ChartOfAccount[] = [
  { id: 'acc-1010', businessId: DEFAULT_BIZ, code: '1010', name: 'Cash on Hand', type: 'ASSET', isActive: true },
  { id: 'acc-1020', businessId: DEFAULT_BIZ, code: '1020', name: 'Premier Bank (USD)', type: 'ASSET', isActive: true },
  { id: 'acc-1030', businessId: DEFAULT_BIZ, code: '1030', name: 'Hormuud eDahab Wallet', type: 'ASSET', isActive: true },
  { id: 'acc-1200', businessId: DEFAULT_BIZ, code: '1200', name: 'Accounts Receivable', type: 'ASSET', isActive: true },
  { id: 'acc-2010', businessId: DEFAULT_BIZ, code: '2010', name: 'Accounts Payable', type: 'LIABILITY', isActive: true },
  { id: 'acc-3010', businessId: DEFAULT_BIZ, code: '3010', name: 'Owner Capital Equity', type: 'EQUITY', isActive: true },
  { id: 'acc-4010', businessId: DEFAULT_BIZ, code: '4010', name: 'Service & Sales Revenue', type: 'REVENUE', isActive: true },
  { id: 'acc-5010', businessId: DEFAULT_BIZ, code: '5010', name: 'Office Rent Expense', type: 'EXPENSE', isActive: true },
  { id: 'acc-5020', businessId: DEFAULT_BIZ, code: '5020', name: 'Cloud & IT Expense', type: 'EXPENSE', isActive: true },
  { id: 'acc-5030', businessId: DEFAULT_BIZ, code: '5030', name: 'Salaries & Payroll', type: 'EXPENSE', isActive: true },
  { id: 'acc-5040', businessId: DEFAULT_BIZ, code: '5040', name: 'Bank Service Fees', type: 'EXPENSE', isActive: true },
];

const journalEntries: JournalEntry[] = [
  {
    id: 'je-1001',
    businessId: DEFAULT_BIZ,
    referenceNo: 'JE-2026-1001',
    date: '2026-12-20',
    description: 'Initial Owner Capital Deposit',
    status: 'POSTED',
    postedBy: 'Hassan (Owner)',
    postedAt: '2026-12-20T08:30:00Z',
    lines: [
      { id: 'l-1', accountId: 'acc-1020', accountCode: '1020', accountName: 'Premier Bank (USD)', debit: 250000, credit: 0, currency: 'USD' },
      { id: 'l-2', accountId: 'acc-3010', accountCode: '3010', accountName: 'Owner Capital Equity', debit: 0, credit: 250000, currency: 'USD' },
    ],
  },
  {
    id: 'je-1002',
    businessId: DEFAULT_BIZ,
    referenceNo: 'JE-2026-1002',
    date: '2026-12-22',
    description: 'Hormuud Telecom (Invoice #1042) Settlement',
    status: 'POSTED',
    postedBy: 'Amina (Accountant)',
    postedAt: '2026-12-22T10:45:00Z',
    lines: [
      { id: 'l-3', accountId: 'acc-1030', accountCode: '1030', accountName: 'Hormuud eDahab Wallet', debit: 4500, credit: 0, currency: 'USD' },
      { id: 'l-4', accountId: 'acc-4010', accountCode: '4010', accountName: 'Service & Sales Revenue', debit: 0, credit: 4500, currency: 'USD' },
    ],
  },
  {
    id: 'je-1003',
    businessId: DEFAULT_BIZ,
    referenceNo: 'JE-2026-1003',
    date: '2026-12-23',
    description: 'Office Rent - Maka Al-Mukarama',
    status: 'POSTED',
    postedBy: 'Amina (Accountant)',
    postedAt: '2026-12-23T16:12:00Z',
    lines: [
      { id: 'l-5', accountId: 'acc-5010', accountCode: '5010', accountName: 'Office Rent Expense', debit: 1200, credit: 0, currency: 'USD' },
      { id: 'l-6', accountId: 'acc-1010', accountCode: '1010', accountName: 'Cash on Hand', debit: 0, credit: 1200, currency: 'USD' },
    ],
  },
];

const auditLogs: AuditLog[] = [
  {
    id: 'aud-1',
    businessId: DEFAULT_BIZ,
    actor: 'Hassan (Owner)',
    role: 'Business Owner',
    action: 'POST_JOURNAL_ENTRY',
    entity: 'JE-2026-1001',
    details: 'Posted Initial Owner Capital Deposit ($250,000.00)',
    timestamp: '2026-12-20T08:30:00Z',
  },
  {
    id: 'aud-2',
    businessId: DEFAULT_BIZ,
    actor: 'Amina (Accountant)',
    role: 'Accountant',
    action: 'POST_JOURNAL_ENTRY',
    entity: 'JE-2026-1002',
    details: 'Posted Hormuud Telecom Invoice #1042 ($4,500.00)',
    timestamp: '2026-12-22T10:45:00Z',
  },
  {
    id: 'aud-3',
    businessId: DEFAULT_BIZ,
    actor: 'Amina (Accountant)',
    role: 'Accountant',
    action: 'POST_JOURNAL_ENTRY',
    entity: 'JE-2026-1003',
    details: 'Posted Office Rent - Maka Al-Mukarama ($1,200.00)',
    timestamp: '2026-12-23T16:12:00Z',
  },
];

const toCents = (n: number) => Math.round(n * 100);

export function listAccounts(businessId = DEFAULT_BIZ) {
  return accounts.filter((a) => a.businessId === businessId);
}

export function listJournalEntries(businessId = DEFAULT_BIZ) {
  return journalEntries
    .filter((e) => e.businessId === businessId)
    .slice()
    .reverse();
}

export function listAuditLogs(businessId = DEFAULT_BIZ) {
  return auditLogs
    .filter((a) => a.businessId === businessId)
    .slice()
    .reverse();
}

export function postJournalEntry(rawInput: unknown): JournalEntry {
  const input = postEntrySchema.parse(rawInput);

  let totalDebitCents = 0;
  let totalCreditCents = 0;

  const resolvedLines: JournalEntryLine[] = input.lines.map((line, idx) => {
    const acc = accounts.find((a) => a.id === line.accountId);
    if (!acc) {
      throw new Error(`Account not found: ${line.accountId}`);
    }
    const dCents = toCents(line.debit);
    const cCents = toCents(line.credit);
    if ((dCents > 0 && cCents > 0) || (dCents === 0 && cCents === 0)) {
      throw new Error('Each journal line must have either a positive Debit or a positive Credit.');
    }
    totalDebitCents += dCents;
    totalCreditCents += cCents;

    return {
      id: `line-${Date.now()}-${idx}`,
      accountId: acc.id,
      accountCode: acc.code,
      accountName: acc.name,
      debit: line.debit,
      credit: line.credit,
      currency: line.currency,
    };
  });

  if (totalDebitCents !== totalCreditCents || totalDebitCents === 0) {
    throw new Error(
      `Unbalanced entry: Total Debit ($${(totalDebitCents / 100).toFixed(2)}) must equal Total Credit ($${(totalCreditCents / 100).toFixed(2)}).`
    );
  }

  const refNo = `JE-2026-${1001 + journalEntries.length}`;
  const entry: JournalEntry = {
    id: `je-${Date.now()}`,
    businessId: input.businessId,
    referenceNo: refNo,
    date: input.date,
    description: input.description,
    status: 'POSTED',
    postedBy: input.postedBy,
    postedAt: new Date().toISOString(),
    lines: resolvedLines,
  };

  journalEntries.push(entry);
  auditLogs.push({
    id: `aud-${Date.now()}`,
    businessId: input.businessId,
    actor: input.postedBy,
    role: input.role,
    action: 'POST_JOURNAL_ENTRY',
    entity: refNo,
    details: `${input.description} ($${(totalDebitCents / 100).toFixed(2)})`,
    timestamp: new Date().toISOString(),
  });

  return entry;
}

export function reverseJournalEntry(entryId: string, actor = 'Hassan (Accountant)', role = 'Accountant'): JournalEntry {
  const original = journalEntries.find((e) => e.id === entryId);
  if (!original) {
    throw new Error('Journal entry not found');
  }
  if (original.status === 'REVERSED') {
    throw new Error('Journal entry is already reversed');
  }

  const refNo = `JE-2026-${1001 + journalEntries.length}`;
  const reversal: JournalEntry = {
    id: `je-rev-${Date.now()}`,
    businessId: original.businessId,
    referenceNo: refNo,
    date: new Date().toISOString().slice(0, 10),
    description: `REVERSAL of ${original.referenceNo}: ${original.description}`,
    status: 'POSTED',
    postedBy: actor,
    postedAt: new Date().toISOString(),
    lines: original.lines.map((l, idx) => ({
      ...l,
      id: `line-rev-${Date.now()}-${idx}`,
      debit: l.credit,
      credit: l.debit,
    })),
  };

  original.status = 'REVERSED';
  original.reversedByEntryId = reversal.id;
  journalEntries.push(reversal);

  auditLogs.push({
    id: `aud-${Date.now()}`,
    businessId: original.businessId,
    actor,
    role,
    action: 'REVERSE_JOURNAL_ENTRY',
    entity: original.referenceNo,
    details: `Reversed ${original.referenceNo} via ${refNo} (immutable audit rule)`,
    timestamp: new Date().toISOString(),
  });

  return reversal;
}

export function computeTrialBalance(businessId = DEFAULT_BIZ) {
  const bizAccounts = listAccounts(businessId);
  const bizEntries = journalEntries.filter((e) => e.businessId === businessId);

  const totals = new Map<string, { debit: number; credit: number }>();
  for (const acc of bizAccounts) {
    totals.set(acc.id, { debit: 0, credit: 0 });
  }

  for (const entry of bizEntries) {
    for (const line of entry.lines) {
      const curr = totals.get(line.accountId) ?? { debit: 0, credit: 0 };
      curr.debit += line.debit;
      curr.credit += line.credit;
      totals.set(line.accountId, curr);
    }
  }

  let grandDebit = 0;
  let grandCredit = 0;

  const rows = bizAccounts.map((acc) => {
    const t = totals.get(acc.id) ?? { debit: 0, credit: 0 };
    grandDebit += t.debit;
    grandCredit += t.credit;
    return {
      accountId: acc.id,
      code: acc.code,
      name: acc.name,
      type: acc.type,
      debit: t.debit,
      credit: t.credit,
      netBalance: t.debit - t.credit,
    };
  });

  return {
    rows,
    totalDebit: grandDebit,
    totalCredit: grandCredit,
    isBalanced: toCents(grandDebit) === toCents(grandCredit),
  };
}
