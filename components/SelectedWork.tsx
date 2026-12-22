import { PROJECTS } from '../data/projects';
import FlipCard from './work/FlipCard';

/**
 * Homepage case-study grid of flip cards. Server component: each card gets only
 * the fields it shows, so the rest of data/projects.ts stays off the client.
 */
export default function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-[72px] bg-ink">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto flex max-w-[640px] flex-col items-center gap-4 text-center">
          <h2 className="m-0 font-display text-5xl leading-none tracking-[0.005em] sm:text-6xl">FEATURED WORK</h2>
          <p className="m-0 text-[17px] leading-relaxed text-soft">
            Explore the digital platforms we&apos;ve designed and developed, turning ideas into powerful solutions for businesses.
            <span className="[@media(hover:hover)]:hidden"> Tap a card for details.</span>
          </p>
        </div>

        {/* 2 columns from md up; a lone last card (odd count) spans the row and is centered at one-column width. */}
        {/* Landscape cards: a wider cap than before so each card (~584x365 at xl) has room for the back-face text. */}
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {PROJECTS.map((p, i) => (
            <FlipCard
              key={p.slug}
              href={`/work/${p.slug}`}
              name={p.name}
              blurb={p.cardBlurb}
              cover={p.cover}
              priority={i < 2}
              className="md:odd:last:col-span-2 md:odd:last:mx-auto md:odd:last:w-full md:odd:last:max-w-[calc(50%-1rem)]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
