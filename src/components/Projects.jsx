import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

const CATEGORIES = ['Featured', 'Full-Stack', 'Shopify', 'WordPress', 'Others'];
const AUTO_ADVANCE_MS = 6000;

function matchesCategory(project, category) {
  if (category === 'Featured') {
    return Boolean(project.featured);
  }
  if (Array.isArray(project.categories)) {
    return project.categories.includes(category);
  }
  return project.category === category;
}

export default function Projects({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('Featured');
  const [expandedId, setExpandedId] = useState(PROJECTS[0]?.id ?? null);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const elapsedRef = useRef(0);

  const visibleCategories = CATEGORIES.filter((category) =>
    PROJECTS.some((project) => matchesCategory(project, category))
  );

  const filteredProjects = PROJECTS.filter((project) =>
    matchesCategory(project, activeCategory)
  );

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    const nextList = PROJECTS.filter((project) => matchesCategory(project, category));
    elapsedRef.current = 0;
    setProgress(0);
    setExpandedId(nextList[0]?.id ?? null);
  };

  const toggleExpand = (id) => {
    elapsedRef.current = 0;
    setProgress(0);
    setExpandedId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    if (isPaused || !expandedId || filteredProjects.length <= 1) {
      return undefined;
    }

    let frameId;
    let lastTime = performance.now();

    const tick = (now) => {
      const delta = now - lastTime;
      lastTime = now;
      elapsedRef.current += delta;

      if (elapsedRef.current >= AUTO_ADVANCE_MS) {
        elapsedRef.current = 0;
        setProgress(0);
        setExpandedId((currentId) => {
          const currentIdx = filteredProjects.findIndex((p) => p.id === currentId);
          const nextIdx = currentIdx === -1 ? 0 : (currentIdx + 1) % filteredProjects.length;
          return filteredProjects[nextIdx]?.id ?? currentId;
        });
        return;
      }

      setProgress((elapsedRef.current / AUTO_ADVANCE_MS) * 100);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPaused, expandedId, filteredProjects]);

  return (
    <section id="work" className="scroll-mt-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <p className="font-mono text-xs uppercase tracking-widest text-orange-600 dark:text-orange-400">
              Selected Work
            </p>
            {isPaused && filteredProjects.length > 1 && (
              <span className="rounded border border-zinc-200/90 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                Paused
              </span>
            )}
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Projects I&apos;ve built
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-lg border border-zinc-200/90 p-1 dark:border-zinc-800/90">
          {visibleCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
                  isActive
                    ? 'border border-zinc-900 text-zinc-900 dark:border-zinc-100 dark:text-zinc-100'
                    : 'border border-transparent text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="mt-6 space-y-3"
      >
        {filteredProjects.length === 0 ? (
          <div className="rounded-xl border border-zinc-200/90 px-5 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800/90 dark:text-zinc-400">
            No {activeCategory} projects added yet.
          </div>
        ) : (
          filteredProjects.map((project, index) => {
            const isOpen = expandedId === project.id;
            const indexLabel = String(index + 1).padStart(2, '0');

            return (
              <article
                key={project.id}
                className={`relative overflow-hidden rounded-xl border transition-colors ${
                  isOpen
                    ? 'border-orange-500/45 dark:border-orange-500/45'
                    : 'border-zinc-200/90 hover:border-zinc-300 dark:border-zinc-800/90 dark:hover:border-zinc-700'
                }`}
              >
                {/* Top-to-bottom active progress indicator */}
                {isOpen && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2.5px] bg-orange-500/15"
                  >
                    <div
                      className="w-full bg-orange-500"
                      style={{
                        height: `${filteredProjects.length > 1 ? progress : 100}%`,
                      }}
                    />
                  </div>
                )}

                {/* Clean Accordion Header */}
                <button
                  type="button"
                  onClick={() => toggleExpand(project.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors"
                >
                  <div className="flex min-w-0 items-baseline gap-3.5">
                    <span
                      className={`font-mono text-xs ${
                        isOpen
                          ? 'text-orange-600 dark:text-orange-400'
                          : 'text-zinc-400 dark:text-zinc-500'
                      }`}
                    >
                      {indexLabel}
                    </span>

                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-zinc-500 sm:text-sm dark:text-zinc-400">
                        {project.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden font-mono text-xs text-zinc-400 sm:inline dark:text-zinc-500">
                      {project.year}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-zinc-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-orange-500' : ''
                      }`}
                    />
                  </div>
                </button>

                {/* Airy Accordion Body */}
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pt-1 pb-5 sm:pl-12">
                      <div
                        className={`grid gap-5 ${
                          project.image ? 'md:grid-cols-12 md:items-start' : ''
                        }`}
                      >
                        {project.image && (
                          <div className="md:col-span-5">
                            <div
                              onClick={() => project.caseStudy && onSelectProject?.(project.id)}
                              className={`group relative overflow-hidden rounded-lg border border-zinc-200/80 bg-zinc-100 shadow-xs transition-colors hover:border-orange-500/40 dark:border-zinc-800 dark:bg-zinc-950 ${
                                project.caseStudy ? 'cursor-pointer' : ''
                              }`}
                            >
                              <img
                                src={project.image}
                                alt={`${project.title} preview`}
                                loading="lazy"
                                className="aspect-video w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                            </div>
                          </div>
                        )}

                        <div className={project.image ? 'md:col-span-7' : ''}>
                          <p className="line-clamp-3 text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
                            {project.description}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {project.stack.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-zinc-200/90 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:text-zinc-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            {project.caseStudy && (
                              <button
                                type="button"
                                onClick={() => onSelectProject?.(project.id)}
                                className="inline-flex items-center gap-1 rounded-md bg-zinc-900 px-2.5 py-1.5 text-[11px] font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                              >
                                Case Study
                                <ArrowRight className="h-3 w-3" />
                              </button>
                            )}

                            {project.liveUrl && project.liveUrl !== 'https://github.com/' && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-md border border-zinc-200/90 px-2.5 py-1.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
                              >
                                Live
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
