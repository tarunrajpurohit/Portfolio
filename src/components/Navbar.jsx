import { Moon, Sun } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ isDark, onToggleTheme, onNavigateHome }) {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-[#FAF9F6]/80 backdrop-blur-md transition-colors dark:border-zinc-800/80 dark:bg-[#0B0D10]/80">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-2.5">
        <a
          href="#"
          onClick={onNavigateHome}
          className="inline-flex items-center transition-opacity hover:opacity-90"
        >
          <img
            src="/projects/tarun-rajpurohit-logo.svg"
            alt="Tarun Rajpurohit"
            className="-my-2 h-14 w-auto sm:h-16"
          />
        </a>

        <nav className="flex items-center gap-5 sm:gap-6">
          <div className="hidden items-center gap-5 sm:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={onNavigateHome}
                className="text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-all hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
