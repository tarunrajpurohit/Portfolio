import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-zinc-200/80 py-14 dark:border-zinc-800/80"
    >
      <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-8 dark:border-zinc-800/90 dark:bg-zinc-900/50">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          Get in Touch
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Have a project or role in mind?
        </h2>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          I&apos;m always happy to chat about web products, frontend engineering, or freelance collaborations.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-emerald-500"
          >
            <Mail className="h-4 w-4" />
            Send an Email
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-500" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-zinc-400" />
                Copy Email
              </>
            )}
          </button>
        </div>
      </div>

      <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-200/70 pt-6 text-xs text-zinc-500 sm:flex-row dark:border-zinc-800/70 dark:text-zinc-500">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}
          </p>
          <span aria-hidden="true">·</span>
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-mono text-zinc-700 transition-colors hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-400"
          >
            {PROFILE.email}
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-200"
          >
            GitHub
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-200"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.socials.x}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-200"
          >
            X
          </a>
        </div>
      </footer>
    </section>
  );
}
