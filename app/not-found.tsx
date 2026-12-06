import Link from 'next/link';
import type { Metadata } from 'next';
import { NotFoundVideo } from '@/components/motion/not-found-video';

export const metadata: Metadata = {
  title: 'Page not found | Gyana Ranjan Sahoo',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* Water footage, anchored to the bottom and faded into the page background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[44svh] sm:h-[52svh]"
      >
        <NotFoundVideo className="h-full w-full [mask-image:linear-gradient(to_bottom,transparent,#000_35%)]" />
        {/* dark scrim keeps the footage from competing with the copy */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/25 via-background/10 to-background/70" />
      </div>

      <header className="mx-auto flex h-14 w-full max-w-4xl items-center px-6">
        <Link href="/" className="text-xl font-bold tracking-tight">
          gyana.
        </Link>
      </header>

      <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 pb-[44svh] pt-6 text-center sm:pb-[52svh]">
        <p className="animate-fade-in text-sm font-medium tracking-wide text-muted-foreground">
          Error 404
        </p>
        <h1 className="mt-3 animate-slide-up text-4xl font-bold tracking-tight sm:text-6xl">
          Page not found
        </h1>
        <p className="mt-3 max-w-sm text-[15px] text-muted-foreground">
          This page has sunk without a trace. It may have moved, or never
          existed.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-10 items-center rounded-md bg-foreground px-5 text-sm font-medium text-background transition hover:bg-foreground/85"
        >
          Back to home
        </Link>
      </section>
    </main>
  );
}
