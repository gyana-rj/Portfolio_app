import { ArrowUp } from 'lucide-react';
import { site } from '@/lib/site';
import { AsciiWordmark } from '@/components/motion/ascii-wordmark';

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-x-clip">
      <div className="mx-auto max-w-4xl px-6">
        <div className="flex items-center justify-between gap-4 border-t border-border pt-9 text-sm text-muted-foreground sm:text-lg">
          <p>
            {site.name} · {new Date().getFullYear()}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            Back to the top <ArrowUp size={18} />
          </a>
        </div>
      </div>
      {/* Wordmark built from code characters, cropped by the bottom edge */}
      <div className="mx-auto mt-10 max-w-6xl px-2 sm:px-6">
        <AsciiWordmark text="gyana." className="aspect-[4.6/1]" />
      </div>
    </footer>
  );
}
