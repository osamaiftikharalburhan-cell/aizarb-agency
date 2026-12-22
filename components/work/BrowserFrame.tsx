'use client';

import { ImageOff } from 'lucide-react';
import { useCallback, useState, type ReactNode } from 'react';

type Props = {
  src: string;
  alt: string;
  /** Load eagerly (above the fold). */
  priority?: boolean;
  /** Tailwind aspect class for the screenshot area. */
  aspect?: string;
  /** `framed` = bordered with shadow (case-study pages); `plain` = bare image, parent supplies the surface. */
  variant?: 'framed' | 'plain';
  /** object-position class for the crop anchor. */
  position?: string;
  /** Extra classes for the <img>, e.g. a hover zoom. */
  imgClassName?: string;
  className?: string;
  /** Overlay rendered above the image (e.g. a gradient). */
  children?: ReactNode;
};

const FRAME = {
  framed: 'rounded-[14px] border border-line bg-card shadow-[0_18px_40px_rgba(0,0,0,0.35)]',
  plain: '',
};

/**
 * A framed screenshot (rounded, bordered, soft shadow). Uses a plain <img> so real
 * dashboard crops can be dropped into /public/work/ without config. When the
 * file is missing, a placeholder naming the expected path is shown instead.
 */
export default function BrowserFrame({
  src,
  alt,
  priority = false,
  aspect = 'aspect-[16/10]',
  variant = 'framed',
  position = 'object-top',
  imgClassName = '',
  className = '',
  children,
}: Props) {
  const [failed, setFailed] = useState(false);

  // onError can fire before hydration; catch images that already failed.
  const imgRef = useCallback((img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <figure className={`m-0 overflow-hidden ${FRAME[variant]} ${className}`}>
      <div className={`relative w-full overflow-hidden bg-ink ${aspect}`}>
        {failed ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
            <ImageOff className="h-7 w-7 text-graphite" strokeWidth={1.6} aria-hidden />
            <span className="font-mono text-[11px] tracking-[0.08em] text-slate">{src}</span>
            <span className="sr-only">{alt}</span>
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover ${position} ${imgClassName}`}
          />
        )}
        {children}
      </div>
    </figure>
  );
}
