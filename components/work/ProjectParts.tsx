import { ArrowUpRight, Building2, GraduationCap, UtensilsCrossed, type LucideIcon } from 'lucide-react';
import type { Project, ProjectIcon } from '../../data/projects';

const ICONS: Record<ProjectIcon, LucideIcon> = {
  building: Building2,
  utensils: UtensilsCrossed,
  school: GraduationCap,
};

/** Mono category label with the project's icon. */
export function CategoryTag({ project, className = '' }: { project: Project; className?: string }) {
  const Icon = ICONS[project.icon];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.14em] text-gold uppercase ${className}`}
    >
      <Icon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden />
      {project.category}
    </span>
  );
}

/** `Live Demo` button for public projects; renders nothing for login-gated ones. */
export function LiveDemoLink({ project, className = '' }: { project: Project; className?: string }) {
  if (project.status !== 'live') return null;
  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-strike px-5 py-3 font-display text-base leading-none tracking-[0.02em] text-parchment transition hover:bg-strike-dark ${className}`}
    >
      Live Demo
      <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
