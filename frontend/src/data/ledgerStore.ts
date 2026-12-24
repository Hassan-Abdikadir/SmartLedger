export type AccountType = 'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE';

export interface Account {
  id: string;
  code: string;
  name: string;
  type: AccountType;
}

export interface JournalLine {
  id: string;
  accountId: string;
  accountCode: string;
  accountName: string;
  debit: number;
  credit: number;
}

export interface JournalEntry {
  id: string;
  referenceNo: string;
  date: string;
  description: string;
  status: 'POSTED' | 'REVERSED';
  postedBy: string;
  postedAt: string;
  lines: JournalLine[];
}

export interface AuditLogItem {
  id: string;
  actor: string;
  role: string;
  action: string;
  entity: string;
  details: string;
  timestamp: string;
}

export const INITIAL_ACCOUNTS: Account[] = [
  { id: 'acc-1010', code: '1010', name: 'Cash on Hand', type: 'ASSET' },
  { id: 'acc-1020', code: '1020', name: 'Premier Bank (USD)', type: 'ASSET' },
  { id: 'acc-1030', code: '1030', name: 'Hormuud eDahab Wallet', type: 'ASSET' },
  { id: 'acc-1200', code: '1200', name: 'Accounts Receivable', type: 'ASSET' },
  { id: 'acc-2010', code: '2010', name: 'Accounts Payable', type: 'LIABILITY' },
  { id: 'acc-3010', code: '3010', name: 'Owner Capital Equity', type: 'EQUITY' },
  { id: 'acc-4010', code: '4010', name: 'Service & Sales Revenue', type: 'REVENUE' },
  { id: 'acc-5010', code: '5010', name: 'Office Rent Expense', type: 'EXPENSE' },
  { id: 'acc-5020', code: '5020', name: 'Cloud & IT Expense', type: 'EXPENSE' },
  { id: 'acc-5030', code: '5030', name: 'Salaries & Payroll', type: 'EXPENSE' },
  { id: 'acc-5040', code: '5040', name: 'Bank Service Fees', type: 'EXPENSE' },
];

export const INITIAL_ENTRIES: JournalEntry[] = [
  {
    id: 'je-1001',
    referenceNo: 'JE-2026-1001',
    date: '2026-12-20',
    description: 'Initial Owner Capital Deposit',
    status: 'POSTED',
    postedBy: 'Hassan (Owner)',
    postedAt: '2026-12-20 08:30',
    lines: [
      { id: 'l-1', accountId: 'acc-1020', accountCode: '1020', accountName: 'Premier Bank (USD)', debit: 250000, credit: 0 },
      { id: 'l-2', accountId: 'acc-3010', accountCode: '3010', accountName: 'Owner Capital Equity', debit: 0, credit: 250000 },
    ],
  },
  {
    id: 'je-1002',
    referenceNo: 'JE-2026-1002',
    date: '2026-12-22',
    description: 'Hormuud Telecom (Invoice #1042)',
    status: 'POSTED',
    postedBy: 'Amina (Accountant)',
    postedAt: '2026-12-22 10:45',
    lines: [
      { id: 'l-3', accountId: 'acc-1030', accountCode: '1030', accountName: 'Hormuud eDahab Wallet', debit: 4500, credit: 0 },
      { id: 'l-4', accountId: 'acc-4010', accountCode: '4010', accountName: 'Service & Sales Revenue', debit: 0, credit: 4500 },
    ],
  },
  {
    id: 'je-1003',
    referenceNo: 'JE-2026-1003',
    date: '2026-12-23',
    description: 'Office Rent - Maka Al-Mukarama',
    status: 'POSTED',
    postedBy: 'Amina (Accountant)',
    postedAt: '2026-12-23 16:12',
    lines: [
      { id: 'l-5', accountId: 'acc-5010', accountCode: '5010', accountName: 'Office Rent Expense', debit: 1200, credit: 0 },
      { id: 'l-6', accountId: 'acc-1010', accountCode: '1010', accountName: 'Cash on Hand', debit: 0, credit: 1200 },
    ],
  },
];

export const INITIAL_AUDIT_LOGS: AuditLogItem[] = [
  {
    id: 'aud-1',
    actor: 'Hassan (Owner)',
    role: 'Business Owner',
    action: 'POST_JOURNAL_ENTRY',
    entity: 'JE-2026-1001',
    details: 'Initial Owner Capital Deposit ($250,000.00)',
    timestamp: '2026-12-20 08:30:12',
  },
  {
    id: 'aud-2',
    actor: 'Amina (Accountant)',
    role: 'Accountant',
    action: 'POST_JOURNAL_ENTRY',
    entity: 'JE-2026-1002',
    details: 'Hormuud Telecom Invoice #1042 ($4,500.00)',
    timestamp: '2026-12-22 10:45:03',
  },
  {
    id: 'aud-3',
    actor: 'Amina (Accountant)',
    role: 'Accountant',
    action: 'POST_JOURNAL_ENTRY',
    entity: 'JE-2026-1003',
    details: 'Office Rent - Maka Al-Mukarama ($1,200.00)',
    timestamp: '2026-12-23 16:12:41',
  },
];
