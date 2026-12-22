import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ArrowLeft, Check } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '../../../components/Footer';
import BrowserFrame from '../../../components/work/BrowserFrame';
import { CategoryTag, LiveDemoLink } from '../../../components/work/ProjectParts';
import { PROJECTS, getProject, type ProjectScreenshot } from '../../../data/projects';

/** Pages are prerendered, so this runs at build time: only screenshots present in /public are shown. */
const existingShots = (shots: ProjectScreenshot[]) =>
  shots.filter((s) => existsSync(join(process.cwd(), 'public', s.src)));

/* ------------------------------------------------------------------ */
/* Routing & metadata                                                  */
/* ------------------------------------------------------------------ */

type Props = { params: Promise<{ slug: string }> };

// Only the slugs in PROJECTS exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — Case Study | AIZARB`,
    description: project.summary,
  };
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const sectionLabel = 'font-mono text-xs font-medium tracking-[0.14em] text-mute';

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const gallery = existingShots(project.gallery);

  return (
    <main className="min-h-screen bg-ink font-sans text-parchment antialiased selection:bg-strike selection:text-parchment">
      <div className="mx-auto max-w-[1100px] px-5 py-14 sm:px-8 lg:py-20">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 font-mono text-[13px] font-medium tracking-[0.14em] text-mute transition hover:text-parchment"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden />
          BACK TO SELECTED WORK
        </Link>

        {/* Header */}
        <header className="mt-10 flex flex-col gap-6">
          <CategoryTag project={project} className="self-start" />
          <h1 className="m-0 max-w-[900px] font-display text-4xl leading-[1.05] tracking-[0.01em] uppercase sm:text-5xl lg:text-[64px]">
            {project.title}
          </h1>
          <p className="m-0 max-w-[760px] text-lg leading-relaxed text-soft sm:text-xl">{project.summary}</p>
          <LiveDemoLink project={project} className="self-start" />
        </header>

        {/* Hero screenshot */}
        <BrowserFrame
          src={project.cover}
          alt={`${project.name} main screen`}
          priority
          className="mt-12 lg:mt-16"
        />

        {/* Problem + what we built */}
        <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <section className="flex flex-col gap-4">
            <h2 className={`m-0 ${sectionLabel}`}>THE PROBLEM</h2>
            <p className="m-0 text-xl leading-relaxed text-parchment">{project.problem}</p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className={`m-0 ${sectionLabel}`}>WHAT WE BUILT</h2>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3 rounded-xl border border-line bg-card p-4 text-[15px] leading-relaxed text-soft">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-gold" strokeWidth={2.4} aria-hidden />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Gallery: only screenshots that exist in /public/work; hidden when there are none */}
        {gallery.length > 0 && (
          <section className="mt-16 flex flex-col gap-6 lg:mt-20">
            <h2 className={`m-0 ${sectionLabel}`}>SCREENSHOTS</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((s) => (
                <div key={s.src} className="flex flex-col gap-3">
                  <BrowserFrame src={s.src} alt={s.alt} />
                  <p className="m-0 font-mono text-xs tracking-[0.08em] text-mute">{s.caption}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Bottom CTA */}
        <section className="mt-16 flex flex-col items-start gap-6 rounded-[20px] bg-parchment p-8 text-ink sm:p-12 md:flex-row md:items-center md:justify-between lg:mt-20">
          <div className="flex flex-col gap-2">
            <h2 className="m-0 font-display text-4xl leading-none tracking-[0.005em] sm:text-5xl">
              WANT ONE LIKE THIS?
            </h2>
            <p className="m-0 text-lg text-graphite">Tell us what you need and we&apos;ll scope it with you.</p>
          </div>
          <Link
            href="/#contact"
            className="inline-block shrink-0 rounded-full bg-strike px-[22px] py-[14px] font-display text-xl leading-none tracking-[0.02em] text-parchment transition hover:bg-strike-dark"
          >
            Start a Project
          </Link>
        </section>

        <Footer className="mt-20 lg:mt-24" />
      </div>
    </main>
  );
}
