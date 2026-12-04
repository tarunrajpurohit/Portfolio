import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolio';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 border-t border-zinc-200/80 py-14 dark:border-zinc-800/80"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
        Testimonials
      </p>
      <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
        What people say
      </h2>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {TESTIMONIALS.map((item, idx) => (
          <figure
            key={`${item.project}-${idx}`}
            className="flex flex-col justify-between rounded-xl border border-zinc-200/80 bg-white/80 p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-900/35 dark:hover:border-zinc-700"
          >
            <div>
              <Quote className="h-4 w-4 text-emerald-500/70" />
              <blockquote className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
            </div>

            <figcaption className="mt-5 flex items-center justify-between gap-2 border-t border-zinc-200/60 pt-3.5 dark:border-zinc-800/60">
              <div>
                <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.name}
                </p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{item.role}</p>
              </div>
              <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                {item.project}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
