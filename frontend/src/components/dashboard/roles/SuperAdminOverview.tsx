import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeftRight,
  Building2,
  Crown,
  DollarSign,
  FileText,
  Globe,
  Settings,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { AnimatedCounter } from '../../ui/AnimatedCounter';

interface SuperAdminOverviewProps {
  onNavigate: (navId: string) => void;
  onNotify: (msg: string) => void;
}

const growthMonthly = [
  { name: 'Jan', businesses: 820 },
  { name: 'Feb', businesses: 960 },
  { name: 'Mar', businesses: 910 },
  { name: 'Apr', businesses: 1150 },
  { name: 'May', businesses: 1090 },
  { name: 'Jun', businesses: 1310 },
  { name: 'Jul', businesses: 1482 },
];

const businesses = [
  { code: 'HL', name: 'Horn Holding Group', plan: 'Enterprise', region: 'East Africa', status: 'Active' },
  { code: 'BL', name: 'Barwaaqo Logistics', plan: 'Professional', region: 'Mogadishu', status: 'Active' },
  { code: 'RS', name: 'RedSea Retail Group', plan: 'Enterprise', region: 'Hargeisa', status: 'Pending' },
  { code: 'SC', name: 'Summit Capital', plan: 'Standard', region: 'Nairobi', status: 'Active' },
];

export function SuperAdminOverview({ onNavigate, onNotify }: SuperAdminOverviewProps) {
  const [period, setPeriod] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Platform Management Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Overview of system performance, tenant activities, and global security.
          </p>
        </div>

        <button
          onClick={() => onNavigate('audit')}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#071326] px-4 py-2.5 text-xs font-bold text-white shadow-md dark:bg-emerald-500 dark:text-slate-950"
        >
          <FileText className="h-4 w-4" />
          <span>Generate Audit Report</span>
        </button>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Registered Businesses</span>
            <Building2 className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold"><AnimatedCounter value={1482} /></p>
          <p className="mt-1.5 text-xs font-semibold text-emerald-600">+12% this month</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Active Users</span>
            <Users className="h-4 w-4 text-sky-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold"><AnimatedCounter value={24591} /></p>
          <p className="mt-1.5 text-xs font-semibold text-emerald-600">+8.4% growth</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Total Transactions</span>
            <ArrowLeftRight className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold">849.2K</p>
          <p className="mt-1.5 text-xs font-semibold text-emerald-600">+24.1% volume</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Revenue Generated</span>
            <DollarSign className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold">$3.42M</p>
          <p className="mt-1.5 text-xs font-semibold text-emerald-600">+18.2% YoY</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0b172c]">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Active Subscriptions</span>
            <Crown className="h-4 w-4 text-indigo-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold"><AnimatedCounter value={1210} /></p>
          <p className="mt-1.5 text-xs font-semibold text-slate-500">98.2% Retention</p>
        </motion.div>
      </div>

      {/* Growth Chart + Quick Configurations */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold">Platform Growth Analytics</h3>
              <p className="text-xs text-slate-500">Monthly active business acquisition and transaction volume</p>
            </div>
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-800">
              <button onClick={() => setPeriod('monthly')} className={`rounded-lg px-3 py-1 ${period === 'monthly' ? 'bg-white shadow-2xs dark:bg-emerald-500 dark:text-slate-950' : 'text-slate-500'}`}>Monthly</button>
              <button onClick={() => setPeriod('yearly')} className={`rounded-lg px-3 py-1 ${period === 'yearly' ? 'bg-white shadow-2xs dark:bg-emerald-500 dark:text-slate-950' : 'text-slate-500'}`}>Yearly</button>
            </div>
          </div>

          <div className="mt-5 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={growthMonthly}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} />
                <Tooltip />
                <Bar dataKey="businesses" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-4">
          <div>
            <h3 className="font-display text-base font-bold">Quick Configurations</h3>
            <p className="text-xs text-slate-500">Manage core global settings for SmartLedger.</p>
            <div className="mt-4 space-y-2.5">
              {[
                { label: 'Platform Settings', icon: Settings, nav: 'system' },
                { label: 'Currency Settings (USD / SOS)', icon: DollarSign, nav: 'system' },
                { label: 'Language Settings (EN / SO)', icon: Globe, nav: 'settings' },
                { label: 'Security Audit Logs', icon: ShieldCheck, nav: 'audit' },
              ].map((cfg) => {
                const Icon = cfg.icon;
                return (
                  <button
                    key={cfg.label}
                    onClick={() => onNavigate(cfg.nav)}
                    className="flex w-full items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold transition hover:border-emerald-400/60 dark:border-slate-800 dark:bg-slate-900/60"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-emerald-500" />
                      {cfg.label}
                    </span>
                    <span className="text-slate-400">›</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>System Secure: All tenant firewalls active.</span>
          </div>
        </div>
      </div>

      {/* Recent Registered Businesses + Security Audit Logs */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold">Recent Registered Businesses</h3>
              <p className="text-xs text-slate-500">Latest onboarded tenants across regions</p>
            </div>
            <button onClick={() => onNavigate('businesses')} className="text-xs font-bold text-emerald-600 hover:underline dark:text-emerald-400">
              View All
            </button>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 dark:border-slate-800">
                  <th className="py-2.5 font-semibold">Business Name</th>
                  <th className="py-2.5 font-semibold">Plan</th>
                  <th className="py-2.5 font-semibold">Region</th>
                  <th className="py-2.5 text-right font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {businesses.map((b) => (
                  <tr key={b.name}>
                    <td className="py-3 font-bold">
                      <span className="mr-2.5 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#071326] text-[10px] font-bold text-emerald-300">
                        {b.code}
                      </span>
                      {b.name}
                    </td>
                    <td className="py-3">{b.plan}</td>
                    <td className="py-3 text-slate-500">{b.region}</td>
                    <td className="py-3 text-right">
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        b.status === 'Active' ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' : 'bg-rose-500/15 text-rose-600'
                      }`}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0b172c] lg:col-span-4">
          <div>
            <h3 className="font-display text-base font-bold">Security Audit Logs</h3>
            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900/60">
                <p className="font-bold">API Key Regenerated <span className="float-right font-normal text-slate-400">10m ago</span></p>
                <p className="mt-0.5 text-slate-500">Tenant ID #4892 rotated master API keys securely.</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900/60">
                <p className="font-bold">Role Escalation <span className="float-right font-normal text-slate-400">42m ago</span></p>
                <p className="mt-0.5 text-slate-500">Super Admin granted Auditor privileges to user #104.</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => {
              onNotify('Opening full platform security logs');
              onNavigate('audit');
            }}
            className="mt-4 w-full rounded-xl bg-slate-100 py-2.5 text-xs font-bold hover:bg-slate-200 dark:bg-slate-800"
          >
            View All Audit Logs
          </button>
        </div>
      </div>
    </div>
  );
}
