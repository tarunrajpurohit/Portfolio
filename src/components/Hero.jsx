import { useState } from 'react';
import { Check, Download, Github, Linkedin, Mail, MapPin, Moon, Share2, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const QUICK_LINKS = [
  { label: 'Projects', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Tech Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export default function Hero({ isDark, onToggleTheme }) {
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: `${PROFILE.name} — ${PROFILE.role}`,
      text: `${PROFILE.name} — Portfolio`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share failed; fall back to clipboard copy
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {
      // Ignore if clipboard is unavailable
    }
  };

  return (
    <section className="animate-fade-up pt-10 pb-5 sm:pt-12 sm:pb-6">
      {/* Top Identity & Actions */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div
            aria-label={`${PROFILE.name} logo`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-white shadow-xs transition-colors sm:h-12 sm:w-12 dark:border-emerald-500/25 dark:bg-zinc-900"
          >
            <svg
              viewBox="0 0 64 64"
              fill="none"
              className="h-8 w-8 sm:h-9 sm:w-9"
              aria-hidden="true"
            >
              {/* Angle brackets in portfolio emerald accent */}
              <path
                d="M17 19L7 32l10 13"
                className="stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth="4.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M47 19l10 13-10 13"
                className="stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth="4.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Devanagari 'त' */}
              <path
                d="M21 21h22"
                className="stroke-zinc-900 dark:stroke-zinc-50"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M36 21v23"
                className="stroke-zinc-900 dark:stroke-zinc-50"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M36 29.5h-8.5c-4.2 0-6.5 2.5-6.5 6.2 0 3.4 2.2 6.5 5.8 8.3"
                className="stroke-zinc-900 dark:stroke-zinc-50"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              {PROFILE.name}
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 sm:text-sm dark:text-zinc-400">
              <span className="font-medium text-emerald-600 dark:text-emerald-400">
                {PROFILE.role}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {PROFILE.location}
              </span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={handleShare}
            title={shared ? 'Link copied!' : 'Share portfolio'}
            aria-label={shared ? 'Portfolio link copied' : 'Share portfolio'}
            className="inline-flex cursor-pointer items-center justify-center p-1.5 text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
          >
            {shared ? (
              <Check className="h-4.5 w-4.5 text-emerald-500" />
            ) : (
              <Share2 className="h-4.5 w-4.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex cursor-pointer items-center justify-center p-1.5 text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
          >
            {isDark ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Overview Bio */}
      <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
        {PROFILE.headlinePrefix}{' '}
        <span className="font-medium text-zinc-950 underline decoration-emerald-500/70 decoration-2 underline-offset-4 dark:text-white">
          {PROFILE.headlineHighlight}
        </span>{' '}
        {PROFILE.headlineSuffix} {PROFILE.bio}
      </p>

      {/* Primary Links & CV */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <a
          href={PROFILE.cvUrl}
          download
          className="group inline-flex items-center gap-1.5 rounded-md bg-zinc-900 px-3 py-1.5 text-[11px] font-medium text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-md hover:shadow-emerald-500/20 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-emerald-400 dark:hover:text-zinc-950"
        >
          <Download className="h-3 w-3 transition-transform duration-200 group-hover:translate-y-0.5" />
          Download CV
        </a>

        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2 py-1.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 sm:px-2.5 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:text-white"
        >
          <Github className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
          <span className="hidden sm:inline">GitHub</span>
        </a>

        <a
          href={PROFILE.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2 py-1.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 sm:px-2.5 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:text-white"
        >
          <Linkedin className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
          <span className="hidden sm:inline">LinkedIn</span>
        </a>

        <a
          href={`mailto:${PROFILE.email}`}
          aria-label="Email"
          className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2 py-1.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 sm:px-2.5 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:text-white"
        >
          <Mail className="h-3.5 w-3.5 text-emerald-600 sm:h-3 sm:w-3 dark:text-emerald-400" />
          <span className="hidden sm:inline">Email</span>
        </a>
      </div>

      {/* Quick Section Navigation */}
      <nav
        aria-label="Section navigation"
        className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-zinc-200/70 pt-4 text-xs dark:border-zinc-800/70"
      >
        <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
          Jump to:
        </span>
        {QUICK_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="font-medium text-zinc-600 transition-colors hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </section>
  );
}
