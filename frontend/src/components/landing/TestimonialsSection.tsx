import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export function TestimonialsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="testimonials"
      className="border-t border-slate-200/70 bg-slate-100/60 py-20 dark:border-slate-800/80 dark:bg-[#071122]/60 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest uppercase text-emerald-600 dark:text-emerald-400">
            {t.testimonials.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t.testimonials.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            {t.testimonials.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.testimonials.items.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-ledger dark:border-slate-800 dark:bg-[#0b172c]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-emerald-500/25" />
                </div>
                <p className="mt-5 text-sm leading-relaxed italic text-slate-700 dark:text-slate-300">
                  “{item.quote}”
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-slate-100 pt-5 dark:border-slate-800">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#071326] font-display text-sm font-bold text-emerald-300 dark:bg-emerald-500/20">
                  {item.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
