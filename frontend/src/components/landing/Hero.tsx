import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  PlayCircle,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { AnimatedCounter } from '../ui/AnimatedCounter';

interface HeroProps {
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onOpenDashboard: () => void;
}

export function Hero({ onOpenAuth, onOpenDashboard }: HeroProps) {
  const { t } = useLanguage();
  const [currency, setCurrency] = useState<'USD' | 'SOS'>('USD');

  const multiplier = currency === 'USD' ? 1 : 570;
  const symbol = currency === 'USD' ? '$' : 'SLSH ';

  return (
    <section className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28">
      {/* Ambient ultra-premium background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="animate-pulse-glow absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-emerald-400/20 via-teal-300/15 to-sky-400/20 blur-3xl dark:from-emerald-500/15 dark:via-cyan-500/10 dark:to-indigo-500/15" />
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center lg:col-span-6 lg:text-left"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-700 shadow-xs dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {t.hero.titleLine1} <br className="hidden sm:inline" />
              {t.hero.titleLine2}{' '}
              <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-600 bg-clip-text text-transparent dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-300">
                {t.hero.titleHighlight}
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg lg:mx-0">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col items-center gap-3.5 sm:flex-row sm:justify-center lg:justify-start">
              <button
                onClick={() => onOpenAuth('signup')}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#071326] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-[#071326]/20 transition hover:-translate-y-0.5 hover:bg-[#0e2345] dark:bg-emerald-500 dark:text-slate-950 dark:shadow-emerald-500/25 dark:hover:bg-emerald-400 sm:w-auto"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={onOpenDashboard}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white/90 px-7 py-4 text-sm font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-white dark:border-slate-700 dark:bg-slate-900/80 dark:text-white dark:hover:border-emerald-500/50 sm:w-auto"
              >
                <PlayCircle className="h-4 w-4 text-emerald-500" />
                <span>{t.hero.ctaSecondary}</span>
              </button>
            </div>

            <div className="mt-7 flex items-center justify-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 lg:justify-start">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
              <span>{t.hero.trustNote}</span>
            </div>
          </motion.div>

          {/* Right Column: Live Ledger Overview Ultra-Premium Card */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="animate-float-slow relative rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-ledger dark:border-slate-700/70 dark:bg-[#0b172c]/95 sm:p-7">
              {/* Top Header */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold tracking-widest uppercase text-slate-400 dark:text-slate-400">
                    {t.hero.liveCardLabel}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {t.hero.liveCardTitle}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {/* Currency Pill */}
                  <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-bold dark:border-slate-700 dark:bg-slate-800">
                    {(['USD', 'SOS'] as const).map((c) => (
                      <button
                        key={c}
                        onClick={() => setCurrency(c)}
                        className={`rounded-lg px-2.5 py-1 transition ${
                          currency === c
                            ? 'bg-white text-slate-900 shadow-xs dark:bg-emerald-500 dark:text-slate-950'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-500/30 dark:text-emerald-300">
                    <TrendingUp className="h-3.5 w-3.5" />
                    +14.2%
                  </span>
                </div>
              </div>

              {/* KPI Grid */}
              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t.hero.totalAssets}
                  </p>
                  <p className="mt-1.5 font-mono text-2xl font-bold text-slate-900 dark:text-white">
                    <AnimatedCounter
                      value={1482900 * multiplier}
                      prefix={symbol}
                      decimals={currency === 'USD' ? 2 : 0}
                    />
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 dark:border-emerald-500/25 dark:bg-emerald-500/10">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t.hero.pendingInvoices}
                  </p>
                  <p className="mt-1.5 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    <AnimatedCounter
                      value={45320.5 * multiplier}
                      prefix={symbol}
                      decimals={currency === 'USD' ? 2 : 0}
                    />
                  </p>
                </div>
              </div>

              {/* Mini Cash Flow Spark Bar */}
              <div className="mt-5 flex items-end justify-between gap-1.5 rounded-2xl border border-slate-100 bg-slate-50/60 px-4 py-3 dark:border-slate-800/80 dark:bg-slate-900/50">
                {[38, 55, 44, 72, 63, 88, 76, 95].map((h, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ height: 0 }}
                    animate={{ height: `${h * 0.42}px` }}
                    transition={{ duration: 0.6, delay: 0.25 + idx * 0.05 }}
                    className={`w-full rounded-t-md ${
                      idx === 7
                        ? 'bg-gradient-to-t from-emerald-600 to-emerald-400'
                        : 'bg-slate-200 dark:bg-slate-700'
                    }`}
                  />
                ))}
              </div>

              {/* Live Transactions List */}
              <div className="mt-5 space-y-2.5">
                <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-3.5 shadow-xs transition hover:border-emerald-300/60 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      <ArrowDownLeft className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {t.hero.tx1Title}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {t.hero.tx1Meta}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
                    +{symbol}
                    {(12500 * multiplier).toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-3.5 shadow-xs transition hover:border-rose-300/60 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {t.hero.tx2Title}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {t.hero.tx2Meta}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-bold text-rose-600 dark:text-rose-400">
                    -{symbol}
                    {(1240 * multiplier).toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-3.5 shadow-xs transition hover:border-emerald-300/60 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      <ArrowDownLeft className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {t.hero.tx3Title}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {t.hero.tx3Meta}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
                    +{symbol}
                    {(4850 * multiplier).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
