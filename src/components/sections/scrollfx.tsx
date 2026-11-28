'use client';

/**
 * Scroll-driven motion primitives for the public marketing site — a React port
 * of the parallax language from tyshahello.win (hand-rolled vanilla JS there):
 *
 *   Float        → `data-float`   drift at a per-element speed while scrolling
 *   ClipReveal   → `data-pano`    clip-path inset(0 24% 0 24%) → 0 + inner zoom
 *   ZoomImg      → `data-zoom`    media scales 1.25 → 1 as it crosses the viewport
 *   ScrollMarquee→ `data-marquee` horizontal strip translated by scroll progress
 *   RiseBlur     → `rv rv-blur`   headings rise + unblur into view once
 *
 * All primitives spring-smooth their scroll input (the site's lerped wheel feel)
 * and collapse to static rendering under prefers-reduced-motion.
 */

import * as React from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion';
import { cn } from '@/lib/utils';

/** Spring-smoothed 0→1 progress of `ref` travelling through the viewport. */
function useSmoothProgress(
  ref: React.RefObject<HTMLElement | null>,
  offset: NonNullable<Parameters<typeof useScroll>[0]>['offset'],
): MotionValue<number> {
  const { scrollYProgress } = useScroll({
    target: ref as React.RefObject<HTMLElement>,
    offset,
  });
  return useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
}

/** Parallax drift: moves from +speed px to -speed px across its viewport pass. */
export function Float({
  children,
  speed = 40,
  className,
}: {
  children?: React.ReactNode;
  /** Pixel amplitude; negative inverts direction (background vs foreground). */
  speed?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const p = useSmoothProgress(ref, ['start end', 'end start']);
  const y = useTransform(p, [0, 1], [speed, -speed]);

  return (
    <motion.div
      ref={ref}
      style={reduce ? undefined : { y }}
      className={cn('transform-gpu will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
}

/** Pano reveal: side curtains clip open while the media settles from a zoom. */
export function ClipReveal({
  children,
  className,
  radius = 20,
}: {
  children: React.ReactNode;
  className?: string;
  radius?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const p = useSmoothProgress(ref, ['start 96%', 'start 42%']);
  const clipPath = useTransform(p, (v) => {
    const inset = (22 * (1 - Math.min(1, Math.max(0, v)))).toFixed(2);
    return `inset(0 ${inset}% 0 ${inset}% round ${radius}px)`;
  });
  const scale = useTransform(p, [0, 1], [1.22, 1]);

  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div ref={ref} style={{ clipPath }} className={cn('overflow-hidden', className)}>
      <motion.div style={{ scale }} className="transform-gpu will-change-transform">{children}</motion.div>
    </motion.div>
  );
}

/** Media zoom-out: content scales 1.25 → 1 as the block crosses the viewport. */
export function ZoomImg({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const p = useSmoothProgress(ref, ['start end', 'end start']);
  const scale = useTransform(p, [0, 1], [1.25, 1]);

  return (
    <div ref={ref} className={cn('overflow-hidden', className)}>
      <motion.div style={reduce ? undefined : { scale }} className="size-full transform-gpu will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/** Horizontal strip translated by scroll — content is duplicated for width. */
export function ScrollMarquee({
  children,
  className,
  distance = 28,
}: {
  children: React.ReactNode;
  className?: string;
  /** Percent of its own width the strip travels while crossing the viewport. */
  distance?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const p = useSmoothProgress(ref, ['start end', 'end start']);
  const x = useTransform(p, [0, 1], ['0%', `-${distance}%`]);

  return (
    <div ref={ref} className={cn('overflow-hidden', className)}>
      <motion.div
        style={reduce ? undefined : { x }}
        className="flex w-max transform-gpu items-center gap-10 whitespace-nowrap will-change-transform"
      >
        {children}
        <div aria-hidden className="flex items-center gap-10 whitespace-nowrap">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/** Heading entrance: rises and unblurs once when scrolled into view. */
export function RiseBlur({
  children,
  className,
  delay = 0,
  as = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'section' | 'span' | 'li';
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial={reduce ? undefined : { opacity: 0, y: 28, filter: 'blur(10px)' }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
