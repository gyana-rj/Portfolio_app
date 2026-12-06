'use client';

const primary =
  'inline-flex h-10 items-center rounded-md bg-foreground px-5 text-sm font-medium text-background transition hover:bg-foreground/85';
const secondary =
  'inline-flex h-10 items-center rounded-md px-5 text-sm font-medium text-foreground/80 transition hover:bg-secondary hover:text-foreground';

/**
 * Shared "something went wrong" screen for app/error.tsx and
 * app/global-error.tsx. Uses a plain <a> (full reload) instead of next/link
 * because the router may be the thing that broke.
 */
export function ErrorScreen({
  digest,
  onRetry,
}: {
  digest?: string;
  onRetry: () => void;
}) {
  return (
    <main className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <header className="mx-auto flex h-14 w-full max-w-4xl items-center px-6">
        <a href="/" className="text-xl font-bold tracking-tight">
          gyana.
        </a>
      </header>

      <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 pb-24 text-center">
        <p className="text-sm font-medium tracking-wide text-muted-foreground">
          Something broke
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
          Something went wrong
        </h1>
        <p className="mt-3 max-w-sm text-[15px] text-muted-foreground">
          That one&apos;s on me, not you. Try again, or head back home.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <button type="button" onClick={onRetry} className={primary}>
            Try again
          </button>
          <a href="/" className={secondary}>
            Back to home
          </a>
        </div>
        {digest && (
          <p className="mt-10 text-xs text-muted-foreground/70">
            Error ID: {digest}
          </p>
        )}
      </section>
    </main>
  );
}
