'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

const POSTER = '/videos/404-poster.jpg';

/**
 * Decorative looping video. The poster is painted underneath as a CSS
 * background so there is no flash before the first frame, and it is what
 * remains visible when the user prefers reduced motion (the video is hidden
 * and paused).
 */
export function NotFoundVideo({ className }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      if (mq.matches) video.pause();
      else video.play().catch(() => {
        /* autoplay blocked (e.g. low-power mode): the poster stays visible */
      });
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return (
    <div
      aria-hidden="true"
      className={cn('bg-cover bg-[center_30%]', className)}
      style={{ backgroundImage: `url(${POSTER})` }}
    >
      <video
        ref={ref}
        className="h-full w-full object-cover object-[center_30%] motion-reduce:hidden"
        src="/videos/404.mp4"
        poster={POSTER}
        width={2430}
        height={958}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        disablePictureInPicture
      />
    </div>
  );
}
