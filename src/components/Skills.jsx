import { Database, Layout, Terminal } from 'lucide-react';
import { SKILLS } from '../data/portfolio';
import { ToolIconBadge } from './TechIcons';

const GROUP_ICONS = {
  Frontend: Layout,
  'Backend & Data': Database,
  'Tools & Workflow': Terminal,
};

export default function Skills() {
  return (
    <section id="stack" className="scroll-mt-20">
      <p className="font-mono text-xs uppercase tracking-widest text-orange-600 dark:text-orange-400">
        Tech Stack
      </p>
      <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
        Tools I work with
      </h2>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {SKILLS.map((group) => {
          const Icon = GROUP_ICONS[group.group] ?? Terminal;
          return (
            <div
              key={group.group}
              className="rounded-xl border border-zinc-200/90 p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800/90 dark:hover:border-zinc-700"
            >
              <div className="flex items-center gap-2">
                <Icon className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
                <h3 className="font-mono text-xs font-medium text-zinc-600 dark:text-zinc-300">
                  {group.group}
                </h3>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <div
                    key={skill}
                    className="group inline-flex items-center gap-2 rounded-lg border border-zinc-200/90 py-1 pr-2.5 pl-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
                  >
                    <ToolIconBadge name={skill} />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
