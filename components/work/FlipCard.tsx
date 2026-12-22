'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import BrowserFrame from './BrowserFrame';

type Props = {
  href: string;
  name: string;
  /** 1–2 short paragraphs; the second shows only where the card is roomy (sm single-column, lg+). */
  blurb: [string, string?];
  cover: string;
  priority?: boolean;
  className?: string;
};

const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;

/**
 * 3D flip card. Front: screenshot only. Back: title, description, case-study link.
 * Flips on hover (pointer devices), on tap (touch), and with Enter/Space (keyboard; Esc flips back).
 */
export default function FlipCard({ href, name, blurb, cover, priority = false, className = '' }: Props) {
  const [flipped, setFlipped] = useState(false);
  const keyboardFlip = useRef(false);
  const frontRef = useRef<HTMLButtonElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

  // After a keyboard flip, move focus to the case-study link on the back face.
  useEffect(() => {
    if (flipped && keyboardFlip.current) linkRef.current?.focus();
    keyboardFlip.current = false;
  }, [flipped]);

  const openFromFront = (e: MouseEvent<HTMLButtonElement>) => {
    const fromKeyboard = e.detail === 0;
    // On hover devices the hover already shows the back; ignore stray mouse clicks mid-flip.
    if (!fromKeyboard && canHover()) return;
    keyboardFlip.current = fromKeyboard;
    setFlipped(true);
  };

  const closeFromBack = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest('a')) return; // let the link navigate
    setFlipped(false);
  };

  const onBackKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Escape') return;
    setFlipped(false);
    frontRef.current?.focus();
  };

  return (
    <div className={`group perspective-[1200px] ${className}`} onMouseLeave={() => setFlipped(false)}>
      {/* Landscape 16:10 card, matching the 1280x800 screenshots so the front shows them uncropped.
          min-h only kicks in on very narrow phones (< ~340px wide) to keep room for the back face. */}
      <div
        className={`relative aspect-[16/10] min-h-[200px] w-full transform-3d transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:rotate-y-180 ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front: screenshot only */}
        <button
          ref={frontRef}
          type="button"
          onClick={openFromFront}
          tabIndex={flipped ? -1 : 0}
          aria-label={`${name}: show details`}
          className="absolute inset-0 overflow-hidden rounded-2xl border border-white/10 bg-card backface-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]/60"
        >
          <BrowserFrame
            src={cover}
            alt=""
            priority={priority}
            variant="plain"
            aspect="h-full"
            className="h-full"
            // Card matches the screenshot ratio; anchor top so the header stays in view if min-h ever trims the sides.
            position="object-top"
          />
        </button>

        {/* Back: title, description, CTA */}
        <div
          onClick={closeFromBack}
          onKeyDown={onBackKey}
          aria-hidden={!flipped}
          // Sizes track card height: compact on phones and 2-col md (~210-290px tall), roomy on sm
          // single-column (~360px), medium at lg, roomy again at xl. Clamp + overflow-y-auto as a safety net.
          className="absolute inset-0 flex h-full rotate-y-180 flex-col justify-between gap-3 overflow-y-auto rounded-2xl border border-white/10 bg-card p-4 backface-hidden sm:gap-4 sm:p-6 md:gap-3 md:p-4 lg:gap-4 lg:p-6 xl:p-7"
        >
          <div>
            <h3 className="m-0 font-sans text-base font-semibold tracking-tight text-parchment sm:text-xl md:text-base lg:text-xl xl:text-2xl">
              {name}
            </h3>
            <div className="mt-2 flex max-w-prose flex-col gap-2 text-[13px] leading-relaxed text-zinc-200 sm:mt-3 sm:gap-3 sm:text-sm md:mt-2 md:gap-2 md:text-[13px] lg:mt-3 lg:text-[15px] xl:gap-3">
              <p className="m-0 line-clamp-4 sm:line-clamp-none md:line-clamp-4 lg:line-clamp-none">{blurb[0]}</p>
              {blurb[1] && <p className="m-0 hidden sm:block md:hidden xl:block">{blurb[1]}</p>}
            </div>
          </div>

          <Link
            ref={linkRef}
            href={href}
            tabIndex={flipped ? 0 : -1}
            className="flex w-full shrink-0 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2 text-[13px] font-medium sm:py-3 sm:text-sm md:py-2 md:text-[13px] lg:py-2.5 lg:text-sm text-parchment transition-colors duration-200 hover:border-[#C49A1C] hover:bg-[#C49A1C] hover:text-[#111216] focus-visible:border-[#C49A1C] focus-visible:bg-[#C49A1C] focus-visible:text-[#111216] focus-visible:outline-none"
          >
            View Case Study
            <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
