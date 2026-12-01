'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface StatTileProps {
  value: string;
  label: string;
  source: string;
}

export default function StatTile({ value, label, source }: StatTileProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setDisplayValue(value);
      return;
    }

    // Match pure leading number with optional commas + suffix (e.g. "2,000+", "100,000+", "250+")
    const match = value.match(/^([\d,]+)(\+?)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const target = parseInt(match[1].replace(/,/g, ''), 10);
    const suffix = match[2] || '';
    if (Number.isNaN(target) || target <= 0) {
      setDisplayValue(value);
      return;
    }

    const duration = 800;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      setDisplayValue(`${current.toLocaleString('en-US')}${suffix}`);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <div
      ref={ref}
      className="p-5 sm:p-6 glass-panel rounded-[12px] flex flex-col justify-between gap-2"
    >
      <span className="font-mono tabular-nums font-medium text-[32px] sm:text-[40px] leading-[1.1] tracking-tight text-(--accent)">
        {displayValue}
      </span>
      <div>
        <p className="text-[14px] font-medium text-(--ink-2)">{label}</p>
        <p className="text-[12px] text-(--ink-3) mt-0.5">{source}</p>
      </div>
    </div>
  );
}
