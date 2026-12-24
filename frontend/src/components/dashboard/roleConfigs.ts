import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  AlertTriangle,
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  Calendar,
  CheckSquare,
  CreditCard,
  Crown,
  DollarSign,
  Download,
  Eye,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Globe,
  HelpCircle,
  History,
  Landmark,
  Layers,
  LayoutDashboard,
  Lock,
  Percent,
  PieChart,
  Receipt,
  Scale,
  Server,
  Settings,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Truck,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';

export type RoleId =
  | 'owner'
  | 'accountant'
  | 'cfo'
  | 'cashier'
  | 'auditor'
  | 'superadmin'
  | 'viewer';

export interface SidebarNavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: string;
}

export interface RoleConfig {
  id: RoleId;
  name: string;
  subtitle: string;
  headerBadge?: string;
  footerTitle: string;
  footerSub: string;
  navItems: SidebarNavItem[];
}

export const ROLE_CONFIGS: Record<RoleId, RoleConfig> = {
  owner: {
    id: 'owner',
    name: 'Business Owner',
    subtitle: 'Executive Financial Control',
    footerTitle: 'Multi-Tenant Active',
    footerSub: 'Double-Entry v4.8',
    navItems: [
      { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'accounting', label: 'Accounting', icon: BookOpen },
      { id: 'banking', label: 'Banking & Cash', icon: Landmark },
      { id: 'sales', label: 'Sales & Income', icon: TrendingUp },
      { id: 'purchases', label: 'Purchases & Expenses', icon: ShoppingCart },
      { id: 'customers', label: 'Customers', icon: Users },
      { id: 'suppliers', label: 'Suppliers', icon: Truck },
      { id: 'invoices', label: 'Invoices', icon: FileText },
      { id: 'bills', label: 'Bills', icon: Receipt },
      { id: 'budgets', label: 'Budgets', icon: PieChart },
      { id: 'assets', label: 'Assets', icon: Building2 },
      { id: 'reports', label: 'Financial Reports', icon: BarChart3 },
      { id: 'users', label: 'Users & Permissions', icon: UserCheck },
      { id: 'audit', label: 'Audit Logs', icon: History },
      { id: 'settings', label: 'Settings', icon: Settings },
    ],
  },
  accountant: {
    id: 'accountant',
    name: 'Accountant',
    subtitle: 'Enterprise Multi-Tenant',
    footerTitle: 'Ledger Sync • Live',
    footerSub: 'Double-Entry Engine',
    navItems: [
      { id: 'overview', label: 'Overview', icon: LayoutDashboard },
      { id: 'coa', label: 'Chart of Accounts', icon: Layers },
      { id: 'gl', label: 'General Ledger', icon: BookOpen },
      { id: 'journals', label: 'Journal Entries', icon: FileSpreadsheet },
      { id: 'cashbook', label: 'Cash Book', icon: Wallet },
      { id: 'reconciliation', label: 'Bank Reconciliation', icon: ArrowLeftRight },
      { id: 'ar', label: 'Accounts Receivable', icon: ArrowDownLeft },
      { id: 'ap', label: 'Accounts Payable', icon: ArrowUpRight },
      { id: 'tax', label: 'Tax Management', icon: Percent },
      { id: 'assets', label: 'Fixed Assets', icon: Building2 },
      { id: 'depreciation', label: 'Depreciation', icon: TrendingDown },
      { id: 'trial', label: 'Trial Balance', icon: Scale },
      { id: 'reports', label: 'Financial Statements', icon: BarChart3 },
      { id: 'periods', label: 'Accounting Periods', icon: Calendar },
      { id: 'audit', label: 'Audit Trail', icon: History },
    ],
  },
  cfo: {
    id: 'cfo',
    name: 'Finance Manager',
    subtitle: 'Institutional Oversight',
    footerTitle: 'Budget & Risk Control',
    footerSub: 'Maker-Checker Active',
    navItems: [
      { id: 'overview', label: 'Financial Overview', icon: LayoutDashboard },
      { id: 'budgets', label: 'Budget Management', icon: PieChart },
      { id: 'cashflow', label: 'Cash Flow Management', icon: Wallet },
      { id: 'forecasting', label: 'Financial Forecasting', icon: TrendingUp },
      { id: 'expenses', label: 'Expense Monitoring', icon: Activity },
      { id: 'revenue', label: 'Revenue Analysis', icon: DollarSign },
      { id: 'ar', label: 'Accounts Receivable', icon: ArrowDownLeft },
      { id: 'ap', label: 'Accounts Payable', icon: ArrowUpRight },
      { id: 'approvals', label: 'Payment Approvals', icon: CheckSquare, badge: '8' },
      { id: 'reports', label: 'Financial Reports', icon: BarChart3 },
      { id: 'dept-reports', label: 'Department Reports', icon: Briefcase },
      { id: 'settings', label: 'Financial Settings', icon: Settings },
    ],
  },
  cashier: {
    id: 'cashier',
    name: 'Cashier & Treasurer',
    subtitle: 'Cash & Treasury Operations',
    footerTitle: 'v4.8.2-secure',
    footerSub: 'Vault Protection On',
    navItems: [
      { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'receive-money', label: 'Receive Money', icon: ArrowDownLeft },
      { id: 'make-payment', label: 'Make Payment', icon: ArrowUpRight },
      { id: 'record-income', label: 'Record Income', icon: DollarSign },
      { id: 'record-expense', label: 'Record Expense', icon: Receipt },
      { id: 'customer-payments', label: 'Customer Payments', icon: Users },
      { id: 'supplier-payments', label: 'Supplier Payments', icon: Truck },
      { id: 'banking', label: 'Cash Accounts', icon: CreditCard },
      { id: 'transfers', label: 'Bank Transfers', icon: ArrowLeftRight },
      { id: 'receipts', label: 'Receipts', icon: FileText },
      { id: 'daily-cash', label: 'Daily Cash Report', icon: BarChart3 },
      { id: 'tx-history', label: 'Transaction History', icon: History },
    ],
  },
  auditor: {
    id: 'auditor',
    name: 'Auditor',
    subtitle: 'Enterprise Compliance v4.2',
    headerBadge: 'Auditor Mode - Read Only',
    footerTitle: 'SmartLedger Multi-Tenant',
    footerSub: 'Immutable SHA-256 Trail',
    navItems: [
      { id: 'overview', label: 'Audit Overview', icon: ShieldCheck },
      { id: 'tx-reviews', label: 'Transaction Reviews', icon: FileCheck2 },
      { id: 'journal-reviews', label: 'Journal Entry Reviews', icon: BookOpen },
      { id: 'reports', label: 'Financial Statements', icon: Landmark },
      { id: 'audit', label: 'User Activity Logs', icon: History },
      { id: 'voided', label: 'Deleted/Voided Records', icon: Lock },
      { id: 'unusual', label: 'Unusual Transactions', icon: AlertTriangle, badge: '3' },
      { id: 'approvals', label: 'Approval History', icon: CheckSquare },
      { id: 'audit-reports', label: 'Audit Reports', icon: BarChart3 },
      { id: 'export-audit', label: 'Export Audit Data', icon: Download },
    ],
  },
  superadmin: {
    id: 'superadmin',
    name: 'Super Admin',
    subtitle: 'Global SaaS Platform',
    footerTitle: 'System Status: Operational',
    footerSub: 'Multi-Tenant v4.2',
    navItems: [
      { id: 'overview', label: 'Overview', icon: LayoutDashboard },
      { id: 'businesses', label: 'Business Management', icon: Building2 },
      { id: 'users', label: 'User Management', icon: Users },
      { id: 'subscriptions', label: 'Subscription Management', icon: Crown },
      { id: 'analytics', label: 'Platform Analytics', icon: BarChart3 },
      { id: 'system', label: 'System Management', icon: Server },
      { id: 'audit', label: 'Security & Audit Logs', icon: ShieldAlert },
      { id: 'support', label: 'Support', icon: HelpCircle },
      { id: 'settings', label: 'Profile & Settings', icon: Settings },
    ],
  },
  viewer: {
    id: 'viewer',
    name: 'Viewer',
    subtitle: 'Read-Only Executive Reports',
    headerBadge: 'Viewer Mode - Read Only',
    footerTitle: 'Read-Only Access',
    footerSub: 'Reports & Statements',
    navItems: [
      { id: 'overview', label: 'Executive Summary', icon: Eye },
      { id: 'reports', label: 'Financial Reports', icon: BarChart3 },
      { id: 'analytics', label: 'Performance Charts', icon: Globe },
    ],
  },
};

export const ROLE_LIST = Object.values(ROLE_CONFIGS);
export { Calculator };
