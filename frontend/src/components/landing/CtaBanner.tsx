import { ArrowRight, LogIn } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface CtaBannerProps {
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

export function CtaBanner({ onOpenAuth }: CtaBannerProps) {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#071326] via-[#0d2242] to-[#081b2e] px-6 py-12 text-center text-white shadow-2xl shadow-[#071326]/25 sm:px-12 sm:py-16">
          {/* Decorative glow orbs */}
          <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl" />

          <h2 className="relative font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {t.cta.title}
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
            {t.cta.subtitle}
          </p>

          <div className="relative mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <button
              onClick={() => onOpenAuth('signup')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-400/25 transition hover:bg-emerald-300 sm:w-auto"
            >
              <span>{t.cta.primary}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onOpenAuth('login')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20 sm:w-auto"
            >
              <LogIn className="h-4 w-4" />
              <span>{t.cta.secondary}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
