interface LogoMarkProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export function LogoMark({ size = 'md', showText = true }: LogoMarkProps) {
  const dim =
    size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="relative flex items-center justify-center rounded-xl bg-gradient-to-br from-[#071326] to-[#0f2547] p-1 shadow-md shadow-emerald-500/15 ring-1 ring-emerald-400/30">
        <img
          src="/logo.png"
          alt="SmartLedger Logo"
          className={`${dim} rounded-lg object-cover`}
        />
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
            Smart<span className="text-emerald-500">Ledger</span>
          </span>
          <span className="text-[10px] font-medium tracking-widest uppercase text-slate-400 dark:text-slate-400">
            Financial OS
          </span>
        </div>
      )}
    </div>
  );
}
