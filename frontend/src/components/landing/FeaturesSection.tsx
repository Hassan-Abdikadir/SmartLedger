import { motion } from 'framer-motion';
import {
  BookOpenCheck,
  Building2,
  FileSpreadsheet,
  Landmark,
  BarChart3,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const iconMap = {
  doubleEntry: BookOpenCheck,
  multiTenant: Building2,
  invoicing: FileSpreadsheet,
  banking: Landmark,
  reports: BarChart3,
  controls: ShieldCheck,
} as const;

export function FeaturesSection() {
  const { t } = useLanguage();

  return (
    <section id="features" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest uppercase text-emerald-600 dark:text-emerald-400">
            {t.features.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t.features.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            {t.features.subtitle}
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((item, idx) => {
            const Icon = iconMap[item.key as keyof typeof iconMap] ?? BookOpenCheck;
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group relative rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/60 hover:shadow-ledger dark:border-slate-800 dark:bg-[#0b172c]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#071326] text-emerald-400 shadow-md shadow-[#071326]/15 transition-transform duration-300 group-hover:scale-110 dark:bg-emerald-500/15 dark:text-emerald-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {item.tag}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
