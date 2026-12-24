import { LogoMark } from '../ui/LogoMark';
import { useLanguage } from '../../contexts/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-200/80 bg-white py-10 dark:border-slate-800 dark:bg-[#050b16]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <LogoMark size="sm" />
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.footer.copyright}
          </p>
          <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
            {t.footer.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
