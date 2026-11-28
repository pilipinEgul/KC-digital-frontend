'use client';

import * as React from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

/**
 * Animates the leading numeric token of a value string from 0 → target when it
 * scrolls into view, preserving any prefix (₱), suffix (x, %, M, " Specialists"),
 * comma grouping, and decimal places. Falls back to the static value when the
 * string has no number or the user prefers reduced motion.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const match = React.useMemo(() => value.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/s), [value]);

  const [display, setDisplay] = React.useState(() =>
    match && !reduce ? `${match[1]}0${match[3]}` : value,
  );

  React.useEffect(() => {
    if (!match || reduce) {
      setDisplay(value);
      return;
    }
    if (!inView) return;

    const prefix = match[1] ?? '';
    const numStr = match[2] ?? '0';
    const suffix = match[3] ?? '';
    const decimals = numStr.includes('.') ? (numStr.split('.')[1]?.length ?? 0) : 0;
    const grouped = numStr.includes(',');
    const target = parseFloat(numStr.replace(/,/g, ''));

    const controls = animate(0, target, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(v) {
        const n = grouped
          ? v.toLocaleString('en-US', {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals,
            })
          : v.toFixed(decimals);
        setDisplay(`${prefix}${n}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [inView, match, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
