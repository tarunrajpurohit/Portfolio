import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import ProjectDetail from './components/ProjectDetail';
import { PROJECTS } from './data/portfolio';

function getProjectIdFromHash() {
  const hash = window.location.hash;
  if (hash.startsWith('#project/')) {
    return hash.replace('#project/', '');
  }
  return null;
}

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(getProjectIdFromHash);
  const [showScrollTop, setShowScrollTop] = useState(false);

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
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900 transition-colors duration-200 dark:bg-[#0B0D10] dark:text-zinc-100">
      <div className="bg-grid-pattern relative min-h-screen overflow-x-clip">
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
