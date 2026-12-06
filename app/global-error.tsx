'use client';

import './globals.css';
import { useEffect } from 'react';
import { Outfit } from 'next/font/google';
import { ErrorScreen } from '@/components/sections/error-screen';

const outfit = Outfit({ subsets: ['latin'], display: 'swap' });

/**
 * Last-resort boundary: replaces the root layout when it (or anything above
 * app/error.tsx) throws, so it must render its own <html> and <body>.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <head>
        <title>Something went wrong | Gyana Ranjan Sahoo</title>
        <meta name="robots" content="noindex" />
      </head>
      <body className={`${outfit.className} antialiased`}>
        <div
          aria-hidden
          className="grid-bg pointer-events-none fixed inset-0 -z-10"
        />
        <ErrorScreen digest={error.digest} onRetry={reset} />
      </body>
    </html>
  );
}
