import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Gauge, Layers, Lock, ShieldCheck, Wrench } from 'lucide-react';

export default function ProjectDetail({ project, onBack }) {
  const { caseStudy } = project;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  return (
    <article className="animate-fade-up py-8 sm:py-12">
      <div className="sticky top-3 z-30 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-200 bg-white/90 px-3.5 py-2 text-xs font-medium text-zinc-700 shadow-xs backdrop-blur-sm transition-all hover:-translate-x-0.5 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
          <span className="hidden rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline dark:border-zinc-700 dark:text-zinc-500">
            ESC
          </span>
        </button>
      </div>

      {/* Header */}
      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-orange-600 dark:text-orange-400">
          <span>{project.year}</span>
          <span>·</span>
          <span>{project.category}</span>
          <span>·</span>
          <span>Case Study</span>
        </div>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
          {project.title}
        </h1>
        <p className="mt-2 text-base font-medium text-zinc-600 sm:text-lg dark:text-zinc-300">
          {project.tagline}
        </p>

        {/* Role & Architecture Meta */}
        <div className="mt-6 grid gap-3 rounded-xl border border-zinc-200/90 bg-white p-4 sm:grid-cols-2 dark:border-zinc-800/90 dark:bg-zinc-900/40">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Role
            </p>
            <p className="mt-1 text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
              {caseStudy.role}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Architecture
            </p>
            <p className="mt-1 text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
              {caseStudy.architecture}
            </p>
          </div>
        </div>

        {/* Links */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {project.liveUrl && project.liveUrl !== 'https://github.com/' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
            >
              Live Preview
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            <Lock className="h-3.5 w-3.5" />
            Private Repository
          </span>
        </div>

        {/* Hero Screenshot */}
        {project.image && (
          <div className="mt-8 overflow-hidden rounded-xl border border-zinc-200/90 bg-zinc-100 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
            <img
              src={project.image}
              alt={`${project.title} dashboard overview`}
              className="w-full object-cover object-top"
            />
          </div>
        )}
      </header>

      {/* Overview (optional) */}
      {caseStudy.overview && (
        <section className="mt-12 border-t border-zinc-200/80 pt-10 dark:border-zinc-800/80">
          <p className="font-mono text-xs uppercase tracking-widest text-orange-600 dark:text-orange-400">
            01 · Project Overview
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Scope &amp; Vision
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {caseStudy.overview}
          </p>
        </section>
      )}

      {/* 1. The Problem */}
      {caseStudy.problem && (
        <section className="mt-12 border-t border-zinc-200/80 pt-10 dark:border-zinc-800/80">
          <p className="font-mono text-xs uppercase tracking-widest text-orange-600 dark:text-orange-400">
            01 · The Problem
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Challenges &amp; Motivation
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {caseStudy.problem.summary}
          </p>

          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {caseStudy.problem.painPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 rounded-lg border border-zinc-200/80 bg-white/70 p-3 text-sm text-zinc-700 dark:border-zinc-800/80 dark:bg-zinc-900/30 dark:text-zinc-300"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 2. The Solution & Roles */}
      {caseStudy.solution && (
        <section className="mt-12 border-t border-zinc-200/80 pt-10 dark:border-zinc-800/80">
          <p className="font-mono text-xs uppercase tracking-widest text-orange-600 dark:text-orange-400">
            02 · The Solution
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Unified platform for {caseStudy.solution.roles.length} distinct roles
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {caseStudy.solution.summary}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {caseStudy.solution.roles.map((role) => (
              <div
                key={role.name}
                className="rounded-xl border border-zinc-200/90 bg-white p-4 dark:border-zinc-800/90 dark:bg-zinc-900/40"
              >
                <span className="inline-flex rounded-md bg-orange-500/10 px-2 py-0.5 font-mono text-xs font-medium text-orange-700 dark:text-orange-300">
                  {role.name}
                </span>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {role.details}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Key Features & Product Modules */}
      <section className="mt-12 border-t border-zinc-200/80 pt-10 dark:border-zinc-800/80">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-orange-500" />
          <p className="font-mono text-xs uppercase tracking-widest text-orange-600 dark:text-orange-400">
            03 · Product Modules
          </p>
        </div>
        <h2 className="mt-1 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Key Features &amp; Workflows
        </h2>

        <div className="mt-6 space-y-4">
          {caseStudy.modules.map((mod) => (
            <div
              key={mod.code}
              className="rounded-xl border border-zinc-200/90 bg-white p-5 dark:border-zinc-800/90 dark:bg-zinc-900/40"
            >
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-zinc-900 font-mono text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950">
                  {mod.code}
                </span>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  {mod.title}
                </h3>
              </div>

              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {mod.points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-orange-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Engineering Highlights */}
      {caseStudy.engineering && (
        <section className="mt-12 border-t border-zinc-200/80 pt-10 dark:border-zinc-800/80">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-orange-500" />
            <p className="font-mono text-xs uppercase tracking-widest text-orange-600 dark:text-orange-400">
              04 · Engineering Highlights
            </p>
          </div>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            What makes it production-grade
          </h2>

          <div className="mt-6 space-y-3">
            {caseStudy.engineering.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-l-2 border-zinc-200/90 border-l-orange-500 bg-white p-4 dark:border-zinc-800/90 dark:border-l-orange-500 dark:bg-zinc-900/40"
              >
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Performance & Production Optimization (optional) */}
      {caseStudy.performanceAudit && (
        <section className="mt-12 border-t border-zinc-200/80 pt-10 dark:border-zinc-800/80">
          <div className="flex items-center gap-2">
            <Gauge className="h-4 w-4 text-orange-500" />
            <p className="font-mono text-xs uppercase tracking-widest text-orange-600 dark:text-orange-400">
              Performance &amp; Production Audit
            </p>
          </div>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Measurable Optimization Impact
          </h2>

          {/* Results Metric Cards */}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {caseStudy.performanceAudit.results.map((res) => (
              <div
                key={res.metric}
                className="rounded-xl border border-orange-500/30 bg-orange-500/5 p-4 dark:bg-orange-500/10"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {res.metric}
                </p>
                <p className="mt-2 text-xs text-rose-600 line-through dark:text-rose-400">
                  {res.before}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-orange-700 dark:text-orange-300">
                  {res.after}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-zinc-200/90 bg-white p-5 dark:border-zinc-800/90 dark:bg-zinc-900/40">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Challenges Identified
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {caseStudy.performanceAudit.challenges.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-zinc-200/90 bg-white p-5 dark:border-zinc-800/90 dark:bg-zinc-900/40">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Solutions Implemented
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {caseStudy.performanceAudit.solutions.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 5. Tech Stack */}
      <section className="mt-12 border-t border-zinc-200/80 pt-10 dark:border-zinc-800/80">
        <div className="flex items-center gap-2">
          <Wrench className="h-4 w-4 text-orange-500" />
          <p className="font-mono text-xs uppercase tracking-widest text-orange-600 dark:text-orange-400">
            05 · Tech Stack
          </p>
        </div>
        <h2 className="mt-1 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Tools &amp; Infrastructure
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {caseStudy.techStack.map((group) => (
            <div
              key={group.group}
              className="rounded-xl border border-zinc-200/80 bg-white/70 p-4 dark:border-zinc-800/80 dark:bg-zinc-900/30"
            >
              <h3 className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {group.group}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-zinc-200/90 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Back CTA */}
      <div className="mt-12 border-t border-zinc-200/80 pt-8 dark:border-zinc-800/80">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all projects
        </button>
      </div>
    </article>
  );
}
