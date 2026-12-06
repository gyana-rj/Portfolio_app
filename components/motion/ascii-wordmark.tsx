'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

const CHARS = '01{}<>/=;:+*#$&[]()_'.split('');

type Props = { text: string; className?: string };

/**
 * A large wordmark drawn as a field of code characters. Characters slowly
 * re-roll, a light sweep passes across, and the cursor brightens nearby glyphs.
 * Pauses off-screen; renders a single still frame for reduced motion.
 */
export function AsciiWordmark({ text, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fontFamily = getComputedStyle(document.body).fontFamily;
    const mono = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

    let w = 0, h = 0, dpr = 1, cell = 10, cols = 0, rows = 0;
    let mask: Float32Array = new Float32Array(0);
    let glyph: Uint8Array = new Uint8Array(0);
    let seed: Float32Array = new Float32Array(0);
    let raf = 0, visible = true;
    const mouse = { x: -1e4, y: -1e4 };
    const start = performance.now();

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      cell = w < 640 ? 7 : 10;
      cols = Math.ceil(w / cell);
      rows = Math.ceil(h / cell);

      // rasterise the wordmark at cell resolution to get a coverage mask
      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const o = off.getContext('2d', { willReadFrequently: true })!;
      // fit to width, then place the x-height near the top so the
      // descenders of "g" and "y" get cropped by the bottom edge
      let size = 100;
      o.font = `800 ${size}px ${fontFamily}`;
      size = (cols * 0.96 * size) / o.measureText(text).width;
      o.font = `800 ${size}px ${fontFamily}`;
      const xh = o.measureText('x').actualBoundingBoxAscent;
      o.textAlign = 'center';
      o.textBaseline = 'alphabetic';
      o.fillStyle = '#fff';
      o.fillText(text, cols / 2, xh + rows * 0.06);
      const data = o.getImageData(0, 0, cols, rows).data;
      mask = new Float32Array(cols * rows);
      glyph = new Uint8Array(cols * rows);
      seed = new Float32Array(cols * rows);
      for (let i = 0; i < cols * rows; i++) {
        mask[i] = data[i * 4 + 3] / 255;
        glyph[i] = Math.floor(Math.random() * CHARS.length);
        seed[i] = Math.random();
      }
    };

    const draw = () => {
      const t = still ? 4 : (performance.now() - start) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.font = `${cell * 1.05}px ${mono}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const sweep = ((t * 0.12) % 1.6) - 0.3; // light band moving left to right

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const cx = x * cell + cell / 2;
          const cy = y * cell + cell / 2;
          const cov = mask[i];
          const md = Math.hypot(cx - mouse.x, cy - mouse.y);
          const hover = Math.exp(-(md * md) / (110 * 110));

          if (cov < 0.35) {
            // faint dot grid outside the letters, lit by the cursor
            const a = 0.05 + hover * 0.25;
            ctx.fillStyle = `rgba(236,240,255,${a})`;
            ctx.fillRect(cx - 0.5, cy - 0.5, 1, 1);
            continue;
          }

          if (!still && Math.random() < 0.004) glyph[i] = Math.floor(Math.random() * CHARS.length);
          const band = Math.exp(-Math.pow((x / cols - sweep) * 6, 2));
          const twinkle = 0.5 + 0.5 * Math.sin(t * (0.8 + seed[i] * 2) + seed[i] * 50);
          const a = Math.min(1, 0.28 + 0.2 * twinkle + band * 0.4 + hover * 0.7) * cov;
          ctx.fillStyle = `rgba(236,240,255,${a})`;
          ctx.fillText(CHARS[glyph[i]], cx, cy);
        }
      }
    };

    const loop = () => {
      draw();
      if (!still && visible) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = mouse.y = -1e4; };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) loop();
    });
    const ro = new ResizeObserver(() => { build(); draw(); });

    // wait for the web font so the mask uses the real letterforms
    document.fonts.ready.then(() => {
      build();
      io.observe(canvas);
      ro.observe(canvas);
      canvas.style.opacity = '1';
    });
    if (!still) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [text]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn('pointer-events-none block w-full opacity-0 transition-opacity duration-700', className)}
    />
  );
}
