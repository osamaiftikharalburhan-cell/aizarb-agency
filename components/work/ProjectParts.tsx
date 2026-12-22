import { Building2, GraduationCap, UtensilsCrossed, type LucideIcon } from 'lucide-react';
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
