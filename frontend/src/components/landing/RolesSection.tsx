import { motion } from 'framer-motion';
import {
  Briefcase,
  Calculator,
  Crown,
  Eye,
  ShieldAlert,
  Wallet,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const roleIcons = {
  owner: Briefcase,
  accountant: Calculator,
  cfo: ShieldAlert,
  cashier: Wallet,
  auditor: Eye,
  superadmin: Crown,
} as const;

interface RolesSectionProps {
  onSelectRoleDemo: (roleId: string) => void;
}

export function RolesSection({ onSelectRoleDemo }: RolesSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="roles"
      className="border-y border-slate-200/70 bg-slate-100/60 py-20 dark:border-slate-800/80 dark:bg-[#071122]/60 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest uppercase text-emerald-600 dark:text-emerald-400">
            {t.roles.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t.roles.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            {t.roles.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.roles.items.map((role, idx) => {
            const Icon = roleIcons[role.id as keyof typeof roleIcons] ?? Briefcase;
            return (
              <motion.button
                key={role.id}
                type="button"
                onClick={() => onSelectRoleDemo(role.id)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group flex flex-col rounded-3xl border border-slate-200/80 bg-white p-6 text-left shadow-xs transition-all hover:-translate-y-1 hover:border-emerald-400/70 hover:shadow-ledger dark:border-slate-800 dark:bg-[#0b172c]"
              >
                <div className="flex w-full items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 transition group-hover:bg-emerald-500 group-hover:text-white dark:text-emerald-400 dark:group-hover:text-slate-950">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    {role.badge}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {role.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {role.desc}
                </p>
                <span className="mt-4 text-xs font-bold text-emerald-600 opacity-0 transition group-hover:opacity-100 dark:text-emerald-400">
                  Preview {role.name} →
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
