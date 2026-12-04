import { GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolio';

function CompanyBadge({ company, logo }) {
  if (logo) {
    return (
      <img
        src={logo}
        alt={`${company} logo`}
        loading="lazy"
        className="h-9 w-9 shrink-0 rounded-lg border border-zinc-200/80 bg-white object-contain p-1 dark:border-zinc-700/80"
      />
    );
  }

  return (
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 font-mono text-xs font-bold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-300">
      {company.slice(0, 2).toUpperCase()}
    </span>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-zinc-200/80 py-14 dark:border-zinc-800/80"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
        Experience
      </p>
      <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
        Where I&apos;ve worked
      </h2>

      <div className="mt-8 space-y-8">
        {EXPERIENCE.map((item) => (
          <div
            key={`${item.company}-${item.period}`}
            className="relative pl-6 before:absolute before:top-2 before:bottom-1 before:left-0 before:w-px before:bg-zinc-200 dark:before:bg-zinc-800"
          >
            <span
              aria-hidden="true"
              className="absolute top-2 -left-[3.5px] h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-[#FAF9F6] dark:ring-[#0B0D10]"
            />

            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <CompanyBadge company={item.company} logo={item.logo} />
                <div>
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {item.role}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {item.company}
                    {item.location && (
                      <span className="text-zinc-400 dark:text-zinc-500"> · {item.location}</span>
                    )}
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-zinc-500 sm:pt-0.5 dark:text-zinc-500">
                {item.period}
              </span>
            </div>

            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {item.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="mt-12 border-t border-zinc-200/70 pt-8 dark:border-zinc-800/70">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Education
          </p>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {EDUCATION.map((edu) => (
            <div
              key={edu.degree}
              className="rounded-xl border border-zinc-200/80 bg-white/80 p-4 dark:border-zinc-800/80 dark:bg-zinc-900/35"
            >
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {edu.degree}
              </p>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{edu.institution}</p>
              <p className="mt-2 font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                {edu.period}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
