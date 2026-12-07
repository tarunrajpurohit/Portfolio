import { GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolio';

function CompanyBadge({ company, logo }) {
  if (logo) {
    return (
      <img
        src={logo}
        alt={`${company} logo`}
        loading="lazy"
        className="h-9 w-9 shrink-0 rounded-lg border border-zinc-200/90 bg-white object-contain p-1 dark:border-zinc-700/80"
      />
    );
  }

  return (
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 font-mono text-xs font-bold text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
      {company.slice(0, 2).toUpperCase()}
    </span>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20">
      <p className="font-mono text-xs uppercase tracking-widest text-orange-600 dark:text-orange-400">
        Experience
      </p>
      <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
        Where I&apos;ve worked
      </h2>

      <div className="mt-6 space-y-3">
        {EXPERIENCE.map((item) => (
          <div
            key={`${item.company}-${item.period}`}
            className="rounded-xl border border-zinc-200/90 p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800/90 dark:hover:border-zinc-700"
          >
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
              <span className="inline-flex w-fit rounded-md border border-zinc-200/90 px-2 py-0.5 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                {item.period}
              </span>
            </div>

            <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {item.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-orange-500/80" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="mt-8">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-orange-600 dark:text-orange-400" />
          <p className="font-mono text-xs uppercase tracking-widest text-orange-600 dark:text-orange-400">
            Education
          </p>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {EDUCATION.map((edu) => (
            <div
              key={edu.degree}
              className="rounded-xl border border-zinc-200/90 p-4 transition-colors hover:border-zinc-300 dark:border-zinc-800/90 dark:hover:border-zinc-700"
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
