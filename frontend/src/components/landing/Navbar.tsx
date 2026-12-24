import { useState } from 'react';
import { Globe, Moon, Sun, Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogoMark } from '../ui/LogoMark';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';

interface NavbarProps {
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onOpenDashboard: () => void;
}

export function Navbar({ onOpenAuth, onOpenDashboard }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { t, toggleLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 dark:border-slate-800/80 glass-surface">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="focus:outline-none">
          <LogoMark size="md" />
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
          <a href="#features" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
            {t.nav.features}
          </a>
          <a href="#roles" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
            {t.nav.roles}
          </a>
          <a href="#pricing" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
            {t.nav.pricing}
          </a>
          <a href="#testimonials" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
            {t.nav.testimonials}
          </a>
          <button
            onClick={onOpenDashboard}
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-500/25 transition hover:bg-emerald-500/20 dark:text-emerald-300"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {t.nav.liveDemo}
          </button>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-emerald-400/60 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800"
            title="Switch Language"
          >
            <Globe className="h-3.5 w-3.5 text-emerald-500" />
            <span>{t.nav.langLabel}</span>
          </button>

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 shadow-xs transition hover:border-emerald-400/60 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:text-emerald-400"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            onClick={() => onOpenAuth('login')}
            className="hidden rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 sm:inline-flex"
          >
            {t.nav.login}
          </button>

          <button
            onClick={() => onOpenAuth('signup')}
            className="hidden items-center gap-1.5 rounded-xl bg-[#071326] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#071326]/20 transition hover:bg-[#0f2344] active:scale-[0.98] dark:bg-emerald-500 dark:text-slate-950 dark:shadow-emerald-500/20 dark:hover:bg-emerald-400 sm:inline-flex"
          >
            <span>{t.nav.getStarted}</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-200/70 bg-white/95 px-4 py-4 dark:border-slate-800 dark:bg-[#071326]/95 md:hidden"
          >
            <div className="flex flex-col gap-3 text-sm font-medium">
              <a href="#features" onClick={() => setMobileOpen(false)} className="py-1.5 text-slate-700 dark:text-slate-200">
                {t.nav.features}
              </a>
              <a href="#roles" onClick={() => setMobileOpen(false)} className="py-1.5 text-slate-700 dark:text-slate-200">
                {t.nav.roles}
              </a>
              <a href="#pricing" onClick={() => setMobileOpen(false)} className="py-1.5 text-slate-700 dark:text-slate-200">
                {t.nav.pricing}
              </a>
              <a href="#testimonials" onClick={() => setMobileOpen(false)} className="py-1.5 text-slate-700 dark:text-slate-200">
                {t.nav.testimonials}
              </a>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDashboard();
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500/15 py-2.5 font-semibold text-emerald-700 dark:text-emerald-300"
              >
                <Sparkles className="h-4 w-4" />
                {t.nav.liveDemo}
              </button>
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('login');
                  }}
                  className="rounded-xl border border-slate-200 py-2.5 font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-200"
                >
                  {t.nav.login}
                </button>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('signup');
                  }}
                  className="rounded-xl bg-[#071326] py-2.5 font-semibold text-white dark:bg-emerald-500 dark:text-slate-950"
                >
                  {t.nav.getStarted}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
