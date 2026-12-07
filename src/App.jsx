import { useEffect, useState } from 'react';
import { ArrowUp, Check, Settings, X } from 'lucide-react';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import ProjectDetail from './components/ProjectDetail';
import { PROJECTS } from './data/portfolio';

const LIGHT_THEMES = [
  { id: 'ivory', name: 'Warm Ivory', bg: '#FAF9F6' },
  { id: 'paper', name: 'Pure White', bg: '#FFFFFF' },
  { id: 'peach', name: 'Peach Cream', bg: '#FDF6F0' },
  { id: 'sand', name: 'Soft Sand', bg: '#F5F1E8' },
  { id: 'linen', name: 'Warm Linen', bg: '#F2ECE4' },
  { id: 'sage', name: 'Sage Paper', bg: '#F3F6F3' },
  { id: 'mist', name: 'Cool Mist', bg: '#F3F6FA' },
  { id: 'lavender', name: 'Soft Lavender', bg: '#F6F5FA' },
];

const BG_PATTERNS = [
  { id: 'dots', label: 'Dots', className: 'bg-grid-pattern' },
  { id: 'grid', label: 'Grid', className: 'bg-lines-pattern' },
  { id: 'plain', label: 'Plain', className: '' },
];

const DESIGN_SYSTEMS = [
  { id: 'isolated', label: 'Isolated' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'brutalist', label: 'Swiss Mono' },
];

function getProjectIdFromHash() {
  const hash = window.location.hash;
  if (hash.startsWith('#project/')) {
    return hash.replace('#project/', '');
  }
  return null;
}

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [lightThemeId, setLightThemeId] = useState(() => {
    try {
      return localStorage.getItem('portfolio-light-theme') || 'ivory';
    } catch {
      return 'ivory';
    }
  });
  const [patternId, setPatternId] = useState(() => {
    try {
      return localStorage.getItem('portfolio-bg-pattern') || 'dots';
    } catch {
      return 'dots';
    }
  });
  const [designId, setDesignId] = useState(() => {
    try {
      return localStorage.getItem('portfolio-design-system') || 'isolated';
    } catch {
      return 'isolated';
    }
  });
  const [showThemePanel, setShowThemePanel] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(getProjectIdFromHash);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const activeLightTheme =
    LIGHT_THEMES.find((theme) => theme.id === lightThemeId) ?? LIGHT_THEMES[0];
  const activePattern =
    BG_PATTERNS.find((pattern) => pattern.id === patternId) ?? BG_PATTERNS[0];
  const activeDesign =
    DESIGN_SYSTEMS.find((design) => design.id === designId) ?? DESIGN_SYSTEMS[0];

  const handleSelectLightTheme = (id) => {
    setLightThemeId(id);
    try {
      localStorage.setItem('portfolio-light-theme', id);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSelectPattern = (id) => {
    setPatternId(id);
    try {
      localStorage.setItem('portfolio-bg-pattern', id);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSelectDesign = (id) => {
    setDesignId(id);
    try {
      localStorage.setItem('portfolio-design-system', id);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const onHashChange = () => {
      const nextId = getProjectIdFromHash();
      setSelectedProjectId(nextId);
      if (nextId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelectProject = (id) => {
    window.location.hash = `project/${id}`;
    setSelectedProjectId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToPortfolio = () => {
    if (window.location.hash.startsWith('#project/')) {
      window.location.hash = 'work';
    }
    setSelectedProjectId(null);
  };

  const activeProject = PROJECTS.find((p) => p.id === selectedProjectId && p.caseStudy);

  return (
    <div
      data-design={activeDesign.id}
      style={!isDark ? { backgroundColor: activeLightTheme.bg } : undefined}
      className="min-h-screen text-zinc-900 transition-colors duration-200 dark:bg-[#0B0D10] dark:text-zinc-100"
    >
      <div className={`${activePattern.className} relative min-h-screen overflow-x-clip`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-orange-500/8 blur-3xl dark:bg-orange-500/10"
        />
        <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
          {activeProject ? (
            <ProjectDetail project={activeProject} onBack={handleBackToPortfolio} />
          ) : (
            <div className="space-y-8">
              <Hero isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />
              <Projects onSelectProject={handleSelectProject} />
              <Experience />
              <Skills />
              <Testimonials />
              <Contact />
            </div>
          )}
        </main>

        <div className="fixed top-1/2 right-0 z-40 flex -translate-y-1/2 items-center">
          {showThemePanel && (
            <div className="mr-2 w-48 rounded-xl border border-zinc-200/90 bg-white/95 p-3 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/95">
              <div className="flex items-center justify-between border-b border-zinc-200/80 pb-2 dark:border-zinc-800">
                <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Appearance
                </span>
                <button
                  type="button"
                  onClick={() => setShowThemePanel(false)}
                  aria-label="Close appearance settings"
                  className="cursor-pointer text-zinc-400 transition-colors hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Design System */}
              <div className="mt-2.5">
                <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Design System
                </span>
                <div className="mt-1.5 space-y-1">
                  {DESIGN_SYSTEMS.map((design) => {
                    const isActive = design.id === activeDesign.id;
                    return (
                      <button
                        key={design.id}
                        type="button"
                        onClick={() => handleSelectDesign(design.id)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-2.5 py-1.5 text-left text-xs transition-colors ${
                          isActive
                            ? 'border-orange-500/60 font-medium text-zinc-900 dark:text-zinc-100'
                            : 'border-transparent text-zinc-600 hover:border-zinc-200 hover:text-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-800 dark:hover:text-zinc-100'
                        }`}
                      >
                        <span>{design.label}</span>
                        {isActive && <Check className="h-3 w-3 text-orange-500" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Light Theme Swatches */}
              {!isDark && (
                <div className="mt-3 border-t border-zinc-200/80 pt-2.5">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                    Light Theme
                  </span>
                  <div className="mt-1.5 max-h-40 space-y-1 overflow-y-auto pr-0.5">
                    {LIGHT_THEMES.map((theme) => {
                      const isActive = theme.id === activeLightTheme.id;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => handleSelectLightTheme(theme.id)}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-2.5 py-1.5 text-left text-xs transition-colors ${
                            isActive
                              ? 'border-orange-500/60 font-medium text-zinc-900'
                              : 'border-transparent text-zinc-600 hover:border-zinc-200 hover:text-zinc-900'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-zinc-300"
                              style={{ backgroundColor: theme.bg }}
                            />
                            {theme.name}
                          </span>
                          {isActive && <Check className="h-3 w-3 text-orange-500" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Background Pattern */}
              <div className="mt-3 border-t border-zinc-200/80 pt-2.5 dark:border-zinc-800">
                <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Pattern
                </span>
                <div className="mt-1.5 grid grid-cols-3 gap-1">
                  {BG_PATTERNS.map((pattern) => {
                    const isActive = pattern.id === activePattern.id;
                    return (
                      <button
                        key={pattern.id}
                        type="button"
                        onClick={() => handleSelectPattern(pattern.id)}
                        className={`cursor-pointer rounded-md border py-1 text-[11px] font-medium transition-colors ${
                          isActive
                            ? 'border-orange-500/60 text-zinc-900 dark:text-zinc-100'
                            : 'border-zinc-200/80 text-zinc-500 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                        }`}
                      >
                        {pattern.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowThemePanel((prev) => !prev)}
            aria-label="Appearance settings"
            title="Appearance settings"
            className="inline-flex cursor-pointer items-center justify-center rounded-l-xl border border-r-0 border-zinc-200/90 bg-white/90 p-2.5 text-zinc-600 shadow-xs backdrop-blur-sm transition-colors hover:border-orange-500/50 hover:text-orange-600 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300 dark:hover:border-orange-500/50 dark:hover:text-orange-400"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>

        {showScrollTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            title="Back to top"
            className="fixed right-5 bottom-5 z-40 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-white/90 text-zinc-700 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-orange-500/50 hover:text-orange-600 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300 dark:hover:border-orange-500/50 dark:hover:text-orange-400"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
