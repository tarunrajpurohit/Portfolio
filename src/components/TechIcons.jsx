const TOOL_CONFIG = {
  React: {
    bg: 'from-sky-400 to-cyan-600 shadow-sky-500/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-3.5 w-3.5">
        <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  'Next.js': {
    bg: 'from-zinc-700 to-zinc-950 shadow-zinc-900/30',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8.5 16V8l7.8 9.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.5 8v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  TypeScript: {
    bg: 'from-blue-500 to-blue-700 shadow-blue-600/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <text x="3.5" y="17.5" fontSize="12.5" fontWeight="800" fontFamily="system-ui, sans-serif">
          TS
        </text>
      </svg>
    ),
  },
  JavaScript: {
    bg: 'from-amber-400 to-amber-600 shadow-amber-500/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <text x="4.5" y="17.5" fontSize="12.5" fontWeight="800" fontFamily="system-ui, sans-serif">
          JS
        </text>
      </svg>
    ),
  },
  'Tailwind CSS': {
    bg: 'from-cyan-400 to-teal-600 shadow-cyan-500/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.85 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.15 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.85 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.15 9.47 12 7 12z" />
      </svg>
    ),
  },
  'HTML & CSS': {
    bg: 'from-orange-400 to-orange-600 shadow-orange-500/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <path d="M8 8l-4 4 4 4" />
        <path d="M16 8l4 4-4 4" />
        <path d="M13.5 6l-3 12" />
      </svg>
    ),
  },
  'Node.js': {
    bg: 'from-emerald-400 to-green-600 shadow-emerald-500/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" className="h-3.5 w-3.5">
        <path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9L12 3z" />
        <path d="M9.5 14.5c0 1 .9 1.6 2.5 1.6s2.5-.6 2.5-1.5c0-1-.8-1.3-2.5-1.6-1.7-.3-2.5-.6-2.5-1.6 0-.9.9-1.5 2.5-1.5s2.5.6 2.5 1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  Express: {
    bg: 'from-slate-600 to-slate-800 shadow-slate-700/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <text x="3.5" y="16.5" fontSize="11.5" fontWeight="700" fontFamily="system-ui, sans-serif">
          ex
        </text>
      </svg>
    ),
  },
  PostgreSQL: {
    bg: 'from-indigo-400 to-blue-700 shadow-indigo-500/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <ellipse cx="12" cy="6.5" rx="6.5" ry="2.8" />
        <path d="M5.5 6.5v5c0 1.5 2.9 2.8 6.5 2.8s6.5-1.3 6.5-2.8v-5" />
        <path d="M5.5 11.5v5c0 1.5 2.9 2.8 6.5 2.8s6.5-1.3 6.5-2.8v-5" />
      </svg>
    ),
  },
  MongoDB: {
    bg: 'from-green-500 to-emerald-700 shadow-green-600/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M12 3c2.8 3.6 4.5 6.6 4.5 9.7 0 3.1-1.7 5.5-4 6.5V21h-1v-1.8c-2.3-1-4-3.4-4-6.5C7.5 9.6 9.2 6.6 12 3z" />
      </svg>
    ),
  },
  'REST APIs': {
    bg: 'from-teal-400 to-cyan-700 shadow-teal-500/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <path d="M7 16l-4-4 4-4" />
        <path d="M17 8l4 4-4 4" />
        <path d="M3 12h18" />
      </svg>
    ),
  },
  Prisma: {
    bg: 'from-indigo-500 to-violet-700 shadow-indigo-500/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" className="h-3.5 w-3.5">
        <path d="M12 3.5L4.5 17.5l7.5 3 7.5-4L12 3.5z" />
        <path d="M12 3.5v17" />
      </svg>
    ),
  },
  'Git & GitHub': {
    bg: 'from-orange-500 to-red-600 shadow-orange-500/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <circle cx="7" cy="6.5" r="2" />
        <circle cx="7" cy="17.5" r="2" />
        <circle cx="17" cy="12" r="2" />
        <path d="M7 8.5v7M9 6.5c3.5 0 6 1.5 6 3.5" />
      </svg>
    ),
  },
  Vite: {
    bg: 'from-violet-500 to-purple-700 shadow-violet-500/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M13.5 3L5.5 13.5h5.2L9.5 21l9-11h-5.3L13.5 3z" />
      </svg>
    ),
  },
  Docker: {
    bg: 'from-sky-500 to-blue-700 shadow-sky-500/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <rect x="4" y="10" width="3.2" height="3" rx="0.5" />
        <rect x="8" y="10" width="3.2" height="3" rx="0.5" />
        <rect x="12" y="10" width="3.2" height="3" rx="0.5" />
        <rect x="8" y="6.3" width="3.2" height="3" rx="0.5" />
        <rect x="12" y="6.3" width="3.2" height="3" rx="0.5" />
        <path d="M3 14.5h15.5c1.5 0 2.5-1 2.8-2.2-.8-.3-1.6-.2-2.2.2-.3 1-.9 1.3-1.8 1.3H3.2c.4 2.8 2.6 4.7 6.3 4.7 4.2 0 7.7-1.9 9.5-5" />
      </svg>
    ),
  },
  Figma: {
    bg: 'from-rose-500 to-pink-600 shadow-rose-500/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
        <path d="M9.5 4h2.5v4H9.5a2 2 0 1 1 0-4zM12 4h2.5a2 2 0 1 1 0 4H12V4zM9.5 8H12v4H9.5a2 2 0 1 1 0-4zM12 10a2 2 0 1 1 4 0 2 2 0 1 1-4 0zM9.5 12H12v2.5a2 2 0 1 1-2.5-2.5z" />
      </svg>
    ),
  },
  Vercel: {
    bg: 'from-zinc-700 to-black shadow-zinc-900/30',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M12 4.5L20 18.5H4L12 4.5z" />
      </svg>
    ),
  },
  Linux: {
    bg: 'from-amber-500 to-orange-600 shadow-amber-500/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <path d="M5 7l4.5 4.5L5 16" />
        <path d="M12 16h7" />
      </svg>
    ),
  },
  Strapi: {
    bg: 'from-indigo-500 to-violet-700 shadow-indigo-500/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M9.5 4.5h9a1 1 0 0 1 1 1v9h-5v-5h-5v-5z" />
        <path d="M4.5 9.5h5v5h5v5h-5v-5h-5v-5z" opacity="0.75" />
      </svg>
    ),
  },
  WordPress: {
    bg: 'from-sky-500 to-blue-700 shadow-sky-500/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M6.5 9.5l3 7.5 2.5-6 2.5 6 3-7.5" />
      </svg>
    ),
  },
  Shopify: {
    bg: 'from-lime-500 to-emerald-600 shadow-emerald-500/25',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
        <path d="M6.5 8h11l1 11.5h-13L6.5 8z" />
        <path d="M9.5 8V6.5a2.5 2.5 0 0 1 5 0V8" />
        <path d="M10.5 14.5c0 .8.7 1.3 1.5 1.3s1.5-.5 1.5-1.2-.6-1-1.5-1.2c-.9-.2-1.5-.5-1.5-1.2 0-.7.7-1.2 1.5-1.2s1.4.4 1.5 1" />
      </svg>
    ),
  },
};

export function ToolIconBadge({ name }) {
  const config = TOOL_CONFIG[name] ?? {
    bg: 'from-emerald-500 to-teal-600 shadow-emerald-500/25',
    svg: (
      <span className="font-mono text-[10px] font-bold">
        {name.slice(0, 2).toUpperCase()}
      </span>
    ),
  };

  return (
    <span
      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[7px] bg-gradient-to-b text-white shadow-sm ring-1 ring-white/25 transition-transform duration-200 group-hover:scale-105 ${config.bg}`}
      style={{
        boxShadow:
          'inset 0 1px 1px rgba(255,255,255,0.45), inset 0 -1.5px 2px rgba(0,0,0,0.28), 0 2px 6px rgba(0,0,0,0.16)',
      }}
    >
      {config.svg}
    </span>
  );
}
