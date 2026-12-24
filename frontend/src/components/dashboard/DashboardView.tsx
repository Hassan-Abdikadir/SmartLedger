import { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Building2,
  ChevronLeft,
  ChevronRight,
  Globe,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { LogoMark } from '../ui/LogoMark';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  INITIAL_ACCOUNTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_ENTRIES,
  type AuditLogItem,
  type JournalEntry,
} from '../../data/ledgerStore';
import { ROLE_CONFIGS, ROLE_LIST, type RoleId } from './roleConfigs';
import { QuickActionModal, type QuickActionKind } from './QuickActionModal';
import { CashierOverview } from './roles/CashierOverview';
import { AuditorOverview } from './roles/AuditorOverview';
import { SuperAdminOverview } from './roles/SuperAdminOverview';
import { FinanceManagerOverview } from './roles/FinanceManagerOverview';
import { AccountantOverview } from './roles/AccountantOverview';
import { BusinessOwnerOverview } from './roles/BusinessOwnerOverview';
import { ModulePageRouter } from './pages/ModulePageRouter';

interface DashboardViewProps {
  initialRole?: string;
  onBackToLanding: () => void;
}

export function DashboardView({
  initialRole = 'owner',
  onBackToLanding,
}: DashboardViewProps) {
  const { theme, toggleTheme } = useTheme();
  const { t, toggleLang } = useLanguage();

  const validInitialRole: RoleId =
    initialRole in ROLE_CONFIGS ? (initialRole as RoleId) : 'owner';

  const [role, setRole] = useState<RoleId>(validInitialRole);
  const [activeNav, setActiveNav] = useState('overview');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const [entries, setEntries] = useState<JournalEntry[]>(INITIAL_ENTRIES);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(INITIAL_AUDIT_LOGS);
  const [quickModal, setQuickModal] = useState<QuickActionKind>(null);

  const roleConfig = ROLE_CONFIGS[role];
  const isReadOnly = role === 'auditor' || role === 'viewer';
  const activeNavItem =
    roleConfig.navItems.find((i) => i.id === activeNav) ?? roleConfig.navItems[0];

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleRoleChange = (nextRole: RoleId) => {
    setRole(nextRole);
    setActiveNav('overview');
    notify(`Switched workspace to ${ROLE_CONFIGS[nextRole].name}`);
  };

  const handlePostEntry = (
    description: string,
    date: string,
    lines: { accountId: string; debit: number; credit: number }[]
  ) => {
    const refNo = `JE-2026-${1001 + entries.length}`;
    const newEntry: JournalEntry = {
      id: `je-${Date.now()}`,
      referenceNo: refNo,
      date,
      description,
      status: 'POSTED',
      postedBy: `Hassan (${roleConfig.name})`,
      postedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      lines: lines.map((l, idx) => {
        const acc = INITIAL_ACCOUNTS.find((a) => a.id === l.accountId)!;
        return {
          id: `l-${Date.now()}-${idx}`,
          accountId: acc.id,
          accountCode: acc.code,
          accountName: acc.name,
          debit: l.debit,
          credit: l.credit,
        };
      }),
    };

    const total = lines.reduce((s, l) => s + l.debit, 0);
    setEntries((prev) => [newEntry, ...prev]);
    setAuditLogs((prev) => [
      {
        id: `aud-${Date.now()}`,
        actor: 'Hassan',
        role: roleConfig.name,
        action: 'POST_JOURNAL_ENTRY',
        entity: refNo,
        details: `${description} ($${total.toFixed(2)})`,
        timestamp: new Date().toISOString().slice(0, 19).replace('T', ' '),
      },
      ...prev,
    ]);
    notify(`Posted ${refNo} to General Ledger ✓`);
  };

  const handleReverseEntry = (entryId: string) => {
    const target = entries.find((e) => e.id === entryId);
    if (!target || target.status === 'REVERSED') return;

    const revRef = `JE-2026-${1001 + entries.length}`;
    const reversal: JournalEntry = {
      id: `je-rev-${Date.now()}`,
      referenceNo: revRef,
      date: '2026-12-24',
      description: `REVERSAL of ${target.referenceNo}: ${target.description}`,
      status: 'POSTED',
      postedBy: `Hassan (${roleConfig.name})`,
      postedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      lines: target.lines.map((l, idx) => ({
        ...l,
        id: `l-rev-${Date.now()}-${idx}`,
        debit: l.credit,
        credit: l.debit,
      })),
    };

    setEntries((prev) => [
      reversal,
      ...prev.map((e) => (e.id === entryId ? { ...e, status: 'REVERSED' as const } : e)),
    ]);
    setAuditLogs((prev) => [
      {
        id: `aud-${Date.now()}`,
        actor: 'Hassan',
        role: roleConfig.name,
        action: 'REVERSE_JOURNAL_ENTRY',
        entity: target.referenceNo,
        details: `Reversed via ${revRef} (immutable audit rule)`,
        timestamp: new Date().toISOString().slice(0, 19).replace('T', ' '),
      },
      ...prev,
    ]);
    notify(`Reversed ${target.referenceNo} via ${revRef} ✓`);
  };

  const renderOverview = () => {
    switch (role) {
      case 'cashier':
        return (
          <CashierOverview
            onQuickAction={(k) => setQuickModal(k)}
            onNavigate={setActiveNav}
            onNotify={notify}
          />
        );
      case 'auditor':
        return <AuditorOverview onNavigate={setActiveNav} onNotify={notify} />;
      case 'superadmin':
        return <SuperAdminOverview onNavigate={setActiveNav} onNotify={notify} />;
      case 'cfo':
        return <FinanceManagerOverview onNavigate={setActiveNav} onNotify={notify} />;
      case 'accountant':
        return (
          <AccountantOverview
            entries={entries}
            onNavigate={setActiveNav}
            onNotify={notify}
          />
        );
      case 'owner':
      case 'viewer':
      default:
        return (
          <BusinessOwnerOverview
            onQuickAction={(k) => !isReadOnly && setQuickModal(k)}
            onNavigate={setActiveNav}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-[#050b16] dark:text-slate-100">
      {/* Desktop Role-Specific Sidebar */}
      <aside
        className={`hidden flex-col border-r border-slate-200/80 bg-white transition-all duration-300 dark:border-slate-800 dark:bg-[#081223] lg:flex ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 dark:border-slate-800/80">
          <div className="overflow-hidden">
            <LogoMark size="sm" showText={!collapsed} />
            {!collapsed && (
              <p className="mt-1.5 truncate text-[11px] font-semibold text-slate-400">
                {roleConfig.subtitle}
              </p>
            )}
          </div>
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
            aria-label="Collapse sidebar"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        {!collapsed && roleConfig.headerBadge && (
          <div className="mx-3 mt-3 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span>{roleConfig.headerBadge}</span>
          </div>
        )}

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {roleConfig.navItems.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? 'bg-[#071326] font-semibold text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-200'
                }`}
              >
                <span className="flex items-center gap-3 truncate">
                  <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-emerald-400 dark:text-slate-950' : ''}`} />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </span>
                {!collapsed && item.badge && (
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    active ? 'bg-white/20 text-white dark:bg-slate-950/20 dark:text-slate-950' : 'bg-rose-500/15 text-rose-600'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-3 dark:border-slate-800">
          {!collapsed && (
            <div className="mb-2.5 px-2">
              <p className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {roleConfig.footerTitle}
              </p>
              <p className="text-[10px] text-slate-400">{roleConfig.footerSub}</p>
            </div>
          )}
          <button
            onClick={onBackToLanding}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {!collapsed && <span>{t.dashboard.backToSite}</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-slate-950/60" onClick={() => setMobileMenuOpen(false)} />
          <aside className="relative z-10 flex w-72 flex-col bg-white p-4 dark:bg-[#081223]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <LogoMark size="sm" />
              <button onClick={() => setMobileMenuOpen(false)} className="p-1.5 text-slate-400">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 flex-1 space-y-1 overflow-y-auto">
              {roleConfig.navItems.map((item) => {
                const Icon = item.icon;
                const active = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveNav(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${
                      active ? 'bg-[#071326] text-white dark:bg-emerald-500 dark:text-slate-950' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex flex-1 flex-col pb-12">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 glass-surface px-4 py-3 dark:border-slate-800 sm:px-6">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-xl border border-slate-200 p-2 lg:hidden dark:border-slate-700"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>

            <div className="relative hidden sm:block">
              <Search className="absolute top-2.5 left-3 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search transactions, accounts, invoices..."
                className="w-64 rounded-xl border border-slate-200 bg-white py-1.5 pr-3 pl-8 text-xs outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900"
              />
            </div>

            <div className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold md:inline-flex dark:border-slate-700 dark:bg-slate-900">
              <Building2 className="h-3.5 w-3.5 text-emerald-500" />
              <span>{t.dashboard.branch}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Role Switcher */}
            <select
              value={role}
              onChange={(e) => handleRoleChange(e.target.value as RoleId)}
              aria-label={t.dashboard.roleLabel}
              className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-700 outline-none dark:text-emerald-300"
            >
              {ROLE_LIST.map((r) => (
                <option key={r.id} value={r.id} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-white">
                  {r.name}
                </option>
              ))}
            </select>

            <button
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-900"
            >
              <Globe className="h-3.5 w-3.5 text-emerald-500" />
              <span className="hidden sm:inline">{t.nav.langLabel}</span>
            </button>

            <button
              onClick={toggleTheme}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              onClick={() => notify('All ledgers balanced & synced ✓')}
              className="relative flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />
            </button>
          </div>
        </header>

        {/* Active Page Content */}
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
          {activeNav === 'overview' ? (
            renderOverview()
          ) : (
            <ModulePageRouter
              navId={activeNav}
              navLabel={activeNavItem.label}
              accounts={INITIAL_ACCOUNTS}
              entries={entries}
              auditLogs={auditLogs}
              readOnly={isReadOnly}
              onPostEntry={handlePostEntry}
              onReverseEntry={handleReverseEntry}
              onQuickAction={(k) => !isReadOnly && setQuickModal(k)}
              onNotify={notify}
            />
          )}
        </main>
      </div>

      <QuickActionModal
        kind={quickModal}
        onClose={() => setQuickModal(null)}
        onSubmit={(desc, debitId, creditId, amount) => {
          handlePostEntry(desc, '2026-12-24', [
            { accountId: debitId, debit: amount, credit: 0 },
            { accountId: creditId, debit: 0, credit: amount },
          ]);
        }}
      />

      {toast && (
        <div className="fixed right-5 bottom-6 z-50 rounded-2xl bg-[#071326] px-4 py-3 text-xs font-semibold text-white shadow-xl ring-1 ring-emerald-400/40">
          {toast}
        </div>
      )}
    </div>
  );
}
