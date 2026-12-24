import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface PricingSectionProps {
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

export function PricingSection({ onOpenAuth }: PricingSectionProps) {
  const { t } = useLanguage();
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest uppercase text-emerald-600 dark:text-emerald-400">
            {t.pricing.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t.pricing.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            {t.pricing.subtitle}
          </p>

          {/* Billing Cycle Toggle */}
          <div className="mt-7 inline-flex items-center rounded-2xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              onClick={() => setAnnual(false)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                !annual
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-[#0b172c] dark:text-white'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {t.pricing.monthly}
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                annual
                  ? 'bg-white text-emerald-600 shadow-xs dark:bg-emerald-500 dark:text-slate-950'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {t.pricing.annual}
            </button>
          </div>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-8 lg:grid-cols-2">
          {t.pricing.plans.map((plan, idx) => {
            const price = annual ? plan.priceAnnual : plan.priceMonthly;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className={`relative flex flex-col justify-between rounded-3xl p-8 transition-all ${
                  plan.highlighted
                    ? 'bg-[#071326] text-white shadow-2xl shadow-[#071326]/30 ring-2 ring-emerald-400/60 dark:bg-gradient-to-b dark:from-[#0c1d38] dark:to-[#071326]'
                    : 'border border-slate-200/90 bg-white text-slate-900 shadow-ledger dark:border-slate-800 dark:bg-[#0b172c] dark:text-white'
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3.5 right-6 inline-flex items-center gap-1 rounded-full bg-emerald-400 px-3.5 py-1 text-xs font-extrabold text-slate-950 shadow-lg shadow-emerald-500/30">
                    <Sparkles className="h-3.5 w-3.5" />
                    {t.pricing.popular}
                  </span>
                )}

                <div>
                  <p
                    className={`text-xs font-bold tracking-widest uppercase ${
                      plan.highlighted ? 'text-emerald-300' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {plan.name}
                  </p>

                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="font-display text-5xl font-extrabold tabular-nums">
                      ${price}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        plan.highlighted ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>

                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      plan.highlighted ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {plan.desc}
                  </p>

                  <ul className="mt-7 space-y-3.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            plan.highlighted
                              ? 'bg-emerald-400/20 text-emerald-300'
                              : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onOpenAuth('signup')}
                  className={`mt-8 w-full rounded-2xl py-3.5 text-sm font-bold transition active:scale-[0.98] ${
                    plan.highlighted
                      ? 'bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-400/25 hover:bg-emerald-300'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700'
                  }`}
                >
                  {plan.cta}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
