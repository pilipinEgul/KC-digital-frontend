'use client';

/**
 * Public homepage — full cinematic parallax rebuild (tyshahello.win pattern).
 *
 * The page is a scroll story told in full-bleed scenes:
 *   preloader → full-screen parallax hero → type marquee → 01 manifesto →
 *   02 services index → 03 pinned journey scrub (the centerpiece) →
 *   stats interlude → 04 pinned venture console → 05 proof → 06 CTA finale.
 *
 * Fixed chrome: a floating glass header that hides on scroll-down, and a
 * bottom-left scene badge whose brand counter climbs with page progress
 * (the KC inversion of tysha's falling dB meter). All motion is spring-
 * smoothed and collapses under prefers-reduced-motion.
 */

import * as React from 'react';
import Link from 'next/link';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import { CountUp } from '@/components/portal/count-up';
import { BookingPanel } from '@/components/portal/discovery-call';
import { Modal } from '@/components/ui/modal';
import { PublicHeader } from '@/components/sections/public-header';
import {
  Float,
  ClipReveal,
  ScrollMarquee,
  RiseBlur,
} from '@/components/sections/scrollfx';
import {
  Megaphone,
  Users,
  TrendingUp,
  Play,
  Globe,
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  CalendarCheck,
  Layers,
  ChevronDown,
} from 'lucide-react';

/* ════════════════════════════ DATA ════════════════════════════ */


const sixServicePillars = [
  {
    title: 'Social Media Management',
    desc: 'Full-funnel content calendars, community management, and daily brand storytelling across Facebook, Instagram, and TikTok.',
    icon: Megaphone,
    img: '/hero/kc-3.png',
    chip: 'bg-blue-100 text-[#1668FA]',
  },
  {
    title: 'Influencer & Creator Marketing',
    desc: 'Data-matched campaigns powered by our network of 500+ vetted creators with end-to-end deliverable tracking.',
    icon: Users,
    img: '/hero/kc-2.jpg',
    chip: 'bg-purple-100 text-purple-600',
  },
  {
    title: 'Ads & Performance Marketing',
    desc: 'High-ROI paid acquisition, media buying, and conversion scaling across Meta, TikTok, and Google Ads.',
    icon: TrendingUp,
    img: '/hero/kc-1.jpg',
    chip: 'bg-amber-100 text-amber-600',
  },
  {
    title: 'Content & Production',
    desc: 'Commercial video shoots, brand photography, high-converting live selling hosts, and TV/digital commercials.',
    icon: Play,
    img: '/hero-poster.png',
    chip: 'bg-emerald-100 text-emerald-600',
  },
  {
    title: 'Web, E-Commerce & Tech',
    desc: 'Custom websites, high-converting landing pages, and full Shopee, Lazada, and TikTok Shop store setups.',
    icon: Globe,
    img: '/hero/kc-5.jpg',
    chip: 'bg-sky-100 text-sky-600',
  },
  {
    title: 'AI & Automation',
    desc: 'Custom AI image and video generation, intelligent customer chatbots, and automated marketing workflows.',
    icon: Sparkles,
    img: '/hero/kc-4.jpg',
    chip: 'bg-cyan-100 text-cyan-700',
  },
];

/** The pinned journey — scroll scrubs through KC's growth story.
    Each stage is a pure-CSS gradient world (no photos — cheap to composite,
    crossfaded by opacity only, so scrubbing stays at 60fps). */
const journeyStages = [
  {
    k: 'DAY 1 · 2024',
    metric: '1',
    unit: 'founder & a vision',
    cap: 'Cleah Araujo Belloga founds Knowingly Creative in Surallah, South Cotabato.',
    bg: 'radial-gradient(55% 50% at 78% 75%, rgba(245,158,11,0.32), transparent 62%), radial-gradient(50% 45% at 15% 15%, rgba(124,58,237,0.35), transparent 60%), linear-gradient(180deg, #1C0F2E 0%, #16131F 100%)',
  },
  {
    k: 'Q4 · 2024',
    metric: '100+',
    unit: 'brands onboarded',
    cap: 'Moving parts become one clear strategy — content, ads, audience, analytics, design.',
    bg: 'radial-gradient(55% 50% at 20% 22%, rgba(22,104,250,0.5), transparent 62%), radial-gradient(45% 45% at 85% 78%, rgba(6,182,212,0.3), transparent 60%), linear-gradient(180deg, #0C1430 0%, #0B1022 100%)',
  },
  {
    k: '2025',
    metric: '500+',
    unit: 'vetted creators',
    cap: 'A creator network matching brands with bold, unforgettable storytellers.',
    bg: 'radial-gradient(50% 45% at 80% 20%, rgba(225,29,72,0.38), transparent 62%), radial-gradient(55% 50% at 20% 80%, rgba(168,85,247,0.35), transparent 62%), linear-gradient(180deg, #210B26 0%, #16101F 100%)',
  },
  {
    k: '2025',
    metric: '6',
    unit: 'ventures, one OS',
    cap: 'Travel, boosting, e-commerce, academy — the KC ecosystem comes online.',
    bg: 'radial-gradient(50% 45% at 22% 20%, rgba(16,185,129,0.34), transparent 62%), radial-gradient(50% 45% at 82% 80%, rgba(14,165,233,0.3), transparent 60%), linear-gradient(180deg, #0A1F1C 0%, #0C1420 100%)',
  },
  {
    k: 'TODAY',
    metric: '1,000+',
    unit: 'brands worldwide',
    cap: 'The digital headquarters for Philippine, UK & global brands.',
    bg: 'radial-gradient(55% 50% at 25% 18%, rgba(22,104,250,0.45), transparent 62%), radial-gradient(50% 45% at 80% 85%, rgba(245,158,11,0.3), transparent 60%), linear-gradient(180deg, #22093A 0%, #140A20 100%)',
  },
];

const ventureStats = {
  'KC Digital': { gmv: '₱14.8M', campaigns: '1,040+', roas: '4.8x', bars: [48, 65, 58, 82, 74, 92, 68, 86, 94, 80, 98, 90] },
  'KC Travel': { gmv: '₱4.6M', campaigns: '320+', roas: '5.1x', bars: [35, 52, 60, 70, 66, 84, 78, 82, 88, 76, 91, 85] },
  'Cleah Shop': { gmv: '₱6.2M', campaigns: '490+', roas: '4.4x', bars: [42, 58, 72, 68, 80, 88, 74, 90, 85, 92, 96, 89] },
  'KC Academy': { gmv: 'Cohort 01', campaigns: '500+ Waitlist', roas: 'Launching', bars: [25, 34, 42, 50, 58, 65, 72, 78, 84, 90, 95, 100] },
} as const;

type VentureName = keyof typeof ventureStats;
const VENTURE_NAMES = Object.keys(ventureStats) as VentureName[];

const testimonials = [
  {
    quote:
      'KC took our TikTok Shop from zero to our #1 sales channel in one quarter. The creator matches felt hand-picked — because they were.',
    name: 'Cleah Shop',
    role: 'D2C E-Commerce · Retainer client',
    initials: 'CS',
    bg: 'bg-[#FDECE4]',
    avatar: 'bg-[#F59E0B]',
  },
  {
    quote:
      'Finally an agency that shows the numbers. Live ROAS dashboards, weekly strategy calls, and creatives that actually convert.',
    name: 'Vertex Fitness',
    role: 'Fitness brand · Performance ads',
    initials: 'VF',
    bg: 'bg-[#E8EDFA]',
    avatar: 'bg-[#1668FA]',
  },
  {
    quote:
      'From logo to launch in six weeks. The team in Surallah works like an extension of ours — bold ideas, clear communication.',
    name: 'Harbor Cafe',
    role: 'F&B brand · Full rebrand',
    initials: 'HC',
    bg: 'bg-[#EAF5EE]',
    avatar: 'bg-emerald-500',
  },
];

const MANIFESTO =
  'Not your typical agency. We turn bold ideas into clear strategy — and clear strategy into measurable growth for brands that refuse to be ignored.';

/* ═══════════════════════ SMALL BUILDING BLOCKS ═══════════════════════ */

/** Numbered editorial section header — mono eyebrow, hairline, display title. */
function SectionHead({
  num,
  label,
  title,
  desc,
  dark = false,
}: {
  num: string;
  label: string;
  title: React.ReactNode;
  desc?: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-12 space-y-5">
      <RiseBlur className="flex items-center gap-3">
        <span className="font-mono text-[11px] font-bold tracking-widest text-[#1668FA]">{num}</span>
        <span
          className={`font-mono text-[11px] uppercase tracking-[0.2em] ${dark ? 'text-white/50' : 'text-slate-400'}`}
        >
          {label}
        </span>
        <span className={`h-px flex-1 ${dark ? 'bg-white/15' : 'bg-slate-200'}`} />
      </RiseBlur>
      <RiseBlur delay={0.08}>
        <h2
          className={`max-w-3xl font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-4xl lg:text-5xl ${dark ? 'text-white' : 'text-[#16131F]'}`}
        >
          {title}
        </h2>
      </RiseBlur>
      {desc && (
        <RiseBlur delay={0.16}>
          <p className={`max-w-xl text-sm leading-relaxed ${dark ? 'text-white/60' : 'text-slate-500'}`}>
            {desc}
          </p>
        </RiseBlur>
      )}
    </div>
  );
}

/** Session-once cinematic preloader: plum screen, counter, shutters open.
    Fires `onReveal` the moment the shutters start opening so the hero can
    play its layered entrance behind them. */
function Preloader({ onReveal }: { onReveal: () => void }) {
  const reduce = useReducedMotion();
  const [state, setState] = React.useState<'load' | 'exit' | 'done'>('load');
  const [pct, setPct] = React.useState(0);

  const revealed = React.useRef(false);
  React.useEffect(() => {
    if (state !== 'load' && !revealed.current) {
      revealed.current = true;
      onReveal();
    }
  }, [state, onReveal]);

  React.useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem('kc-pre') === '1';
    } catch {}
    if (seen || reduce) {
      setState('done');
      return;
    }
    try {
      sessionStorage.setItem('kc-pre', '1');
    } catch {}

    const t0 = performance.now();
    const DUR = 1500;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / DUR);
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setState('exit');
    };
    raf = requestAnimationFrame(tick);

    const skip = () => setState('exit');
    window.addEventListener('pointerdown', skip, { once: true });
    window.addEventListener('keydown', skip, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
    };
  }, [reduce]);

  // Lock scroll while the loader owns the screen.
  React.useEffect(() => {
    if (state === 'done') return;
    const el = document.documentElement;
    el.style.overflow = 'hidden';
    return () => {
      el.style.overflow = '';
    };
  }, [state]);

  if (state === 'done') return null;
  const exiting = state === 'exit';

  return (
    <div className="fixed inset-0 z-[100]" aria-hidden>
      {/* Shutter panels */}
      <motion.div
        animate={exiting ? { x: '-100%' } : { x: 0 }}
        transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1], delay: exiting ? 0.25 : 0 }}
        className="absolute inset-y-0 left-0 w-1/2 bg-[#22093A]"
      />
      <motion.div
        animate={exiting ? { x: '100%' } : { x: 0 }}
        transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1], delay: exiting ? 0.25 : 0 }}
        onAnimationComplete={() => exiting && setState('done')}
        className="absolute inset-y-0 right-0 w-1/2 bg-[#22093A]"
      />

      {/* Center lockup */}
      <motion.div
        animate={exiting ? { opacity: 0, scale: 0.96 } : { opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 flex flex-col items-center justify-center gap-6 text-white"
      >
        <motion.img
          src="/kc-logo.png"
          alt=""
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="size-16 rounded-2xl object-cover object-top shadow-2xl"
        />
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="font-display text-3xl font-extrabold tracking-[-0.03em]"
          >
            KC Digital
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-white/50"
          >
            Knowingly Creative · Surallah HQ
          </motion.div>
        </div>
        <div className="flex w-56 flex-col items-center gap-2">
          <div className="h-px w-full overflow-hidden bg-white/15">
            <div className="h-full bg-amber-400 transition-[width]" style={{ width: `${pct}%` }} />
          </div>
          <div className="flex w-full justify-between font-mono text-[10px] text-white/40">
            <span>LOADING THE HEADQUARTERS</span>
            <span className="text-amber-400">{String(pct).padStart(3, '0')} / 100</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ════════════════════════════ PAGE ════════════════════════════ */

export function PublicHome() {
  const reduce = useReducedMotion();
  const [selectedVenture, setSelectedVenture] = React.useState<VentureName>('KC Digital');
  const activeVentureData = ventureStats[selectedVenture];

  /* ── Booking modal — the homepage's priority CTA ── */
  const [bookOpen, setBookOpen] = React.useState(false);

  /* ── Entrance parallax: hero layers stagger in when the preloader opens ── */
  const [entered, setEntered] = React.useState(false);
  const onReveal = React.useCallback(() => setEntered(true), []);
  /** Layered entrance props — deeper layers rise further & later (parallax depth). */
  const entrance = (delay: number, y = 30) => ({
    initial: reduce ? (false as const) : { opacity: 0, y, filter: 'blur(10px)' },
    animate: entered ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined,
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  });


  const { scrollYProgress: pageP } = useScroll();

  /* ── Scene badge: climbing brand counter + active scene label ──
     The counter is a motion value rendered directly into the DOM — it never
     triggers a React re-render, so scrolling stays smooth. */
  const [scene, setScene] = React.useState('00 · INTRO');
  const brandText = useTransform(pageP, (v) =>
    `${Math.round(Math.min(1, v * 1.2) * 1000).toLocaleString('en-US')}+`,
  );

  /* ── Hero: background sinks & zooms, watermark drifts, content fades ── */
  const heroRef = React.useRef<HTMLElement>(null);
  const { scrollYProgress: heroRaw } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroP = useSpring(heroRaw, { stiffness: 140, damping: 28, mass: 0.4 });
  const bgY = useTransform(heroP, [0, 1], [0, 140]);
  const wmY = useTransform(heroP, [0, 1], [0, -150]);
  const heroContentOpacity = useTransform(heroP, [0, 0.5], [1, 0]);
  const heroContentY = useTransform(heroP, [0, 1], [0, -60]);

  /* ── Journey: pinned 400vh, scroll scrubs through the 5 stages ── */
  const journeyRef = React.useRef<HTMLElement>(null);
  const { scrollYProgress: journeyRaw } = useScroll({
    target: journeyRef,
    offset: ['start start', 'end end'],
  });
  const journeyP = useSpring(journeyRaw, { stiffness: 160, damping: 30, mass: 0.4 });
  const journeyBar = useTransform(journeyP, [0.01, 0.99], [0, 1]);
  const [stage, setStage] = React.useState(0);
  useMotionValueEvent(journeyRaw, 'change', (v) => {
    const idx = Math.min(journeyStages.length - 1, Math.floor(v * journeyStages.length));
    setStage((cur) => (cur === idx ? cur : idx));
  });
  const activeStage = journeyStages[stage] ?? journeyStages[0]!;

  /* ── Venture console: pinned section scrubs the 4 ventures (lg+) ── */
  const consoleRef = React.useRef<HTMLElement>(null);
  const { scrollYProgress: consoleRaw } = useScroll({
    target: consoleRef,
    offset: ['start start', 'end end'],
  });
  const consoleP = useSpring(consoleRaw, { stiffness: 160, damping: 30, mass: 0.4 });
  const consoleBar = useTransform(consoleP, [0.02, 0.98], [0, 1]);
  const [scrub, setScrub] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setScrub(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  useMotionValueEvent(consoleRaw, 'change', (v) => {
    if (!scrub || reduce) return;
    const idx = Math.min(VENTURE_NAMES.length - 1, Math.floor(v * VENTURE_NAMES.length));
    const name = VENTURE_NAMES[idx];
    if (name) setSelectedVenture((cur) => (cur === name ? cur : name));
  });

  const enter = (label: string) => () => setScene(label);
  const midViewport = { margin: '-45% 0px -45% 0px' as const };

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#16131F]">
      <Preloader onReveal={onReveal} />

      <PublicHeader entered={entered} />

      {/* Scene badge — the KC growth meter (tysha's dB badge, inverted) */}
      <div className="pointer-events-none fixed bottom-4 left-4 z-40 hidden items-center gap-3 rounded-full border border-white/10 bg-[#16131F]/85 px-4 py-2 font-mono text-[10px] text-white/70 backdrop-blur-md sm:flex">
        <span className="font-bold text-amber-400">{scene}</span>
        <span className="h-3 w-px bg-white/20" />
        <span>
          <motion.span className="font-bold text-white">{brandText}</motion.span> BRANDS
        </span>
      </div>

      {/* ════════ SCENE 00 · FULL-SCREEN PARALLAX HERO ════════ */}
      <motion.section
        ref={heroRef}
        onViewportEnter={enter('00 · INTRO')}
        viewport={midViewport}
        className="relative h-[108vh] overflow-hidden bg-[#22093A]"
      >
        {/* Parallax gradient scene — pure CSS, y-translate only (GPU-cheap).
            The layer is oversized so the drift never exposes an edge. */}
        <motion.div
          style={reduce ? undefined : { y: bgY }}
          initial={reduce ? false : { opacity: 0, scale: 1.08 }}
          animate={entered ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -inset-y-[12%] inset-x-0 transform-gpu will-change-transform"
          aria-hidden
        >
          <div
            className="size-full"
            style={{
              background:
                'radial-gradient(55% 45% at 18% 12%, rgba(22,104,250,0.5), transparent 62%), ' +
                'radial-gradient(45% 40% at 85% 18%, rgba(168,85,247,0.42), transparent 60%), ' +
                'radial-gradient(60% 50% at 50% 108%, rgba(245,158,11,0.3), transparent 65%), ' +
                'linear-gradient(180deg, #170A28 0%, #22093A 58%, #140A20 100%)',
            }}
          />
        </motion.div>

        {/* Static dot-grid texture (rendered once — no animation cost) */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
          aria-hidden
        />

        {/* Giant drifting watermark — rises from below on entrance */}
        <motion.div
          style={reduce ? undefined : { y: wmY }}
          className="pointer-events-none absolute inset-x-0 bottom-0 transform-gpu select-none text-center font-display text-[19vw] font-extrabold leading-none tracking-[-0.05em] text-white/[0.06] will-change-transform"
          aria-hidden
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 160 }}
            animate={entered ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            KC·DIGITAL
          </motion.div>
        </motion.div>

        {/* Mono meta corners */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={entered ? { opacity: 1 } : undefined}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="pointer-events-none absolute inset-x-0 top-24 hidden justify-between px-8 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 md:flex"
        >
          <span>
            Knowingly Creative
            <br />
            Surallah · South Cotabato · PH
          </span>
          <span className="text-right">
            Est. 2024 · 6 ventures
            <br />
            PH → UK → Global
          </span>
        </motion.div>
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={entered ? { opacity: 1 } : undefined}
          transition={{ duration: 0.8, delay: 1 }}
          className="pointer-events-none absolute inset-x-0 bottom-8 hidden justify-between px-8 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 md:flex"
        >
          <span>
            Strategize · Connect
            <br />
            Convert · Grow
          </span>
          <span className="text-right">
            Now serving
            <br />
            <span className="text-amber-400">1,000+ brands</span>
          </span>
        </motion.div>

        {/* Hero content */}
        <motion.div
          style={reduce ? undefined : { opacity: heroContentOpacity, y: heroContentY }}
          className="relative z-10 flex h-full transform-gpu flex-col items-center justify-center px-6 text-center text-white will-change-transform"
        >
          <motion.div {...entrance(0.15, 24)} className="mb-7">
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-white/80 backdrop-blur">
              The Digital Headquarters of the KC Ecosystem
            </span>
          </motion.div>

          <motion.h1
            {...entrance(0.3, 56)}
            className="max-w-4xl font-display text-5xl font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-7xl lg:text-[92px]"
          >
            Your brand.
            <br />
            <span className="text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.85)]">
              Our strategy.
            </span>
          </motion.h1>

          <motion.div {...entrance(0.5, 36)} className="mt-7">
            <p className="mx-auto max-w-md text-sm leading-relaxed text-white/70">
              Full-stack campaigns, 500+ vetted creators, and six ventures — run from one
              headquarters in Surallah, scaling brands worldwide.
            </p>
          </motion.div>

          <motion.div
            {...entrance(0.68, 44)}
            className="mt-8 flex w-full flex-col items-center gap-5"
          >
            <div className="flex w-full max-w-xs flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:justify-center">
              <button
                type="button"
                onClick={() => setBookOpen(true)}
                className="animate-glow-pulse inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-8 py-3.5 text-sm font-bold text-[#22093A] transition-all hover:-translate-y-0.5 hover:animate-none hover:brightness-110"
              >
                <CalendarCheck className="size-4" /> Book a FREE discovery call
                <ArrowRight className="size-4" />
              </button>
              <Link
                href="/companies"
                className="rounded-full border border-white/30 bg-white/5 px-6 py-3 text-center text-sm font-semibold text-white backdrop-blur transition-all hover:border-white"
              >
                Explore the ecosystem
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {['/hero/kc-2.jpg', '/hero/kc-1.jpg', '/hero/kc-4.jpg', '/hero/kc-5.jpg'].map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    aria-hidden
                    className="size-8 rounded-full border-2 border-[#22093A] object-cover object-top"
                  />
                ))}
              </div>
              <div className="text-left">
                <div className="text-xs tracking-wider text-amber-400">★★★★★</div>
                <div className="text-[10px] font-semibold text-white/60">
                  Trusted by 1,000+ brands · 98% satisfaction
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          style={reduce ? undefined : { opacity: heroContentOpacity }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/60"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={entered ? { opacity: 1 } : undefined}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex flex-col items-center gap-1"
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.3em]">Scroll</span>
              <ChevronDown className="size-4" />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* ════════ TYPE MARQUEE DIVIDER ════════ */}
      <ScrollMarquee
        distance={24}
        className="border-b border-slate-200/70 bg-white py-7 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div className="flex items-center gap-10 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          <span>KC Travel &amp; Tours</span>
          <span className="text-[#1668FA]">✺</span>
          <span className="text-transparent [-webkit-text-stroke:1.5px_#94A3B8]">Cleah Shop</span>
          <span className="text-[#F59E0B]">✺</span>
          <span>KC Boosting</span>
          <span className="text-[#1668FA]">✺</span>
          <span className="text-transparent [-webkit-text-stroke:1.5px_#94A3B8]">UK &amp; Global Partners</span>
          <span className="text-[#F59E0B]">✺</span>
          <span>Shopee &amp; TikTok</span>
          <span className="text-[#1668FA]">✺</span>
          <span className="text-transparent [-webkit-text-stroke:1.5px_#94A3B8]">KC Academy</span>
          <span className="text-[#F59E0B]">✺</span>
        </div>
      </ScrollMarquee>

      {/* ════════ SCENE 01 · MANIFESTO with floating parallax imagery ════════ */}
      <motion.section
        onViewportEnter={enter('01 · MANIFESTO')}
        viewport={midViewport}
        className="relative overflow-hidden px-6 py-36"
      >
        {/* Floating side images at opposing parallax speeds */}
        <Float speed={55} className="pointer-events-none absolute left-[4%] top-16 hidden w-36 rotate-[-7deg] lg:block">
          <img src="/hero/kc-5.jpg" alt="" aria-hidden className="rounded-2xl border-2 border-white shadow-xl" />
        </Float>
        <Float speed={-40} className="pointer-events-none absolute right-[5%] top-28 hidden w-40 rotate-[6deg] lg:block">
          <img src="/hero/kc-2.jpg" alt="" aria-hidden className="rounded-2xl border-2 border-white shadow-xl" />
        </Float>
        <Float speed={35} className="pointer-events-none absolute bottom-10 right-[14%] hidden w-32 rotate-[-4deg] lg:block">
          <img src="/hero/kc-4.jpg" alt="" aria-hidden className="rounded-2xl border-2 border-white shadow-xl" />
        </Float>

        <div className="relative mx-auto max-w-3xl text-center">
          <RiseBlur className="mb-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#1668FA]">
              01 · The Manifesto
            </span>
          </RiseBlur>
          <h2 className="font-display text-3xl font-extrabold leading-[1.15] tracking-[-0.03em] sm:text-4xl lg:text-[44px]">
            {MANIFESTO.split(' ').map((word, i) => (
              <motion.span
                key={i}
                initial={reduce ? false : { opacity: 0.1 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: '-20%' }}
                transition={{ duration: 0.4, delay: i * 0.035 }}
                className={
                  word === 'bold' || word === 'growth' || word === 'ignored.'
                    ? 'text-[#1668FA]'
                    : undefined
                }
              >
                {word}{' '}
              </motion.span>
            ))}
          </h2>
        </div>
      </motion.section>

      {/* ════════ SCENE 02 · SERVICES — interactive editorial index ════════ */}
      <motion.section
        onViewportEnter={enter('02 · SERVICES')}
        viewport={midViewport}
        className="mx-auto max-w-5xl px-6 pb-28"
      >
        <SectionHead
          num="02"
          label="Services"
          title={
            <>
              We&apos;re the pinnacle in <span className="text-[#1668FA]">full-stack digital.</span>
            </>
          }
          desc="40+ specialized services under one roof — connecting brands, vetted creators, and strategic partners through organized, results-driven execution."
        />

        {/* Mobile: swipeable snap carousel */}
        <div
          className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden"
          role="list"
        >
          {sixServicePillars.map((srv, i) => {
            const Icon = srv.icon;
            return (
              <Link
                key={srv.title}
                href="/services"
                role="listitem"
                className="w-[78%] shrink-0 snap-center overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
              >
                <img src={srv.img} alt="" className="h-28 w-full object-cover object-top" />
                <div className="space-y-2 p-4">
                  <div className="flex items-center justify-between">
                    <span className={`grid size-9 place-items-center rounded-xl ${srv.chip}`}>
                      <Icon className="size-[18px]" />
                    </span>
                    <span className="font-mono text-[10px] font-bold text-slate-400">
                      0{i + 1} / 06
                    </span>
                  </div>
                  <h3 className="font-display text-base font-extrabold tracking-tight">
                    {srv.title}
                  </h3>
                  <p className="line-clamp-3 text-xs leading-relaxed text-slate-500">{srv.desc}</p>
                  <span className="inline-flex items-center gap-1 pt-1 text-[10px] font-extrabold uppercase tracking-wider text-[#1668FA]">
                    Learn more <ArrowUpRight className="size-3" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
        <p className="mt-1 text-center font-mono text-[9px] uppercase tracking-[0.3em] text-slate-400 md:hidden">
          Swipe →
        </p>

        {/* Desktop: interactive editorial index */}
        <div className="hidden md:block">
          {sixServicePillars.map((srv, i) => {
            const Icon = srv.icon;
            return (
              <RiseBlur key={srv.title} delay={i * 0.05}>
                <Link
                  href="/services"
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-t border-slate-200 py-6 transition-colors last:border-b hover:bg-white sm:gap-6"
                >
                  <span className="font-mono text-xs font-bold text-slate-400 transition-colors group-hover:text-[#1668FA]">
                    0{i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="flex items-center gap-3 font-display text-lg font-extrabold tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-2xl">
                      <span
                        className={`grid size-9 shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 ${srv.chip}`}
                      >
                        <Icon className="size-[18px]" />
                      </span>
                      {srv.title}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-slate-500 sm:text-sm">
                      {srv.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <img
                      src={srv.img}
                      alt=""
                      aria-hidden
                      className="hidden h-16 w-24 scale-90 rounded-xl object-cover opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 md:block"
                    />
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-slate-300 text-slate-500 transition-all duration-300 group-hover:border-[#1668FA] group-hover:bg-[#1668FA] group-hover:text-white">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </RiseBlur>
            );
          })}
        </div>
      </motion.section>

      {/* ════════ SCENE 03 · THE JOURNEY — pinned full-bleed scrub ════════
          400vh tall; the inner viewport is pinned while scroll crossfades
          through 5 stages of the KC story (the tysha day-timeline pattern). */}
      <motion.section
        ref={journeyRef}
        onViewportEnter={enter('03 · THE JOURNEY')}
        viewport={midViewport}
        className="relative hidden h-[400vh] bg-[#16131F] md:block"
      >
        <div className="sticky top-0 flex h-screen items-end overflow-hidden">
          {/* Stacked gradient worlds — opacity-only crossfade (GPU-cheap) */}
          {journeyStages.map((st, i) => (
            <motion.div
              key={st.k + i}
              animate={{ opacity: stage === i ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.8, ease: 'easeInOut' }}
              className="absolute inset-0 transform-gpu"
              style={{ background: st.bg }}
              aria-hidden
            />
          ))}

          {/* Shared static texture + legibility gradient (rendered once) */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#16131F]/80 to-transparent"
            aria-hidden
          />

          {/* Ghost stage numeral — crossfades with the active chapter */}
          {journeyStages.map((_, i) => (
            <motion.div
              key={`ghost-${i}`}
              animate={{ opacity: stage === i ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.8, ease: 'easeInOut' }}
              className="pointer-events-none absolute right-[4%] top-1/2 hidden -translate-y-1/2 select-none font-display text-[38vh] font-extrabold leading-none tracking-tighter text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.08)] sm:block"
              aria-hidden
            >
              {String(i + 1).padStart(2, '0')}
            </motion.div>
          ))}

          {/* Stage progress rail */}
          <div className="absolute inset-x-0 top-0 z-20 h-1 bg-white/10">
            <motion.div
              style={{ scaleX: journeyBar }}
              className="h-full origin-left transform-gpu bg-gradient-to-r from-amber-400 to-[#1668FA] will-change-transform"
            />
          </div>

          {/* Top meta */}
          <div className="absolute inset-x-0 top-8 z-20 flex items-center justify-between px-6 font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 sm:px-10">
            <span>03 · The KC Journey</span>
            <span>
              {String(stage + 1).padStart(2, '0')} / {String(journeyStages.length).padStart(2, '0')}
            </span>
          </div>

          {/* Stage content */}
          <div className="relative z-10 w-full px-6 pb-16 text-white sm:px-10 sm:pb-20">
            <div className="mx-auto flex max-w-5xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <motion.div
                  key={`k-${stage}`}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-amber-400"
                >
                  {activeStage.k}
                </motion.div>
                <motion.div
                  key={`m-${stage}`}
                  initial={reduce ? false : { opacity: 0, y: 26, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-2 font-display text-6xl font-extrabold tracking-[-0.04em] sm:text-8xl"
                >
                  {activeStage.metric}
                </motion.div>
                <motion.div
                  key={`u-${stage}`}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.08 }}
                  className="mt-1 font-display text-xl font-bold text-white/80 sm:text-2xl"
                >
                  {activeStage.unit}
                </motion.div>
              </div>

              <motion.p
                key={`c-${stage}`}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="max-w-sm text-sm leading-relaxed text-white/60"
              >
                {activeStage.cap}
              </motion.p>
            </div>

            {/* Stage dots */}
            <div className="mx-auto mt-8 flex max-w-5xl items-center gap-2">
              {journeyStages.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    i === stage ? 'w-10 bg-amber-400' : 'w-4 bg-white/25'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ════════ SCENE 03 (MOBILE) · THE JOURNEY — vertical timeline ════════
          Phones skip the pinned scrub and get a natural vertical story:
          one gradient chapter card per stage with a timeline rail. */}
      <section className="bg-[#16131F] px-5 py-16 text-white md:hidden">
        <div className="mb-8 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-white/50">
          <span>03 · The KC Journey</span>
          <span>5 chapters</span>
        </div>
        <div className="relative space-y-4 pl-6">
          {/* Timeline rail */}
          <div className="absolute bottom-6 left-1.5 top-2 w-px bg-gradient-to-b from-amber-400 via-[#1668FA] to-white/10" aria-hidden />
          {journeyStages.map((st, i) => (
            <RiseBlur key={st.k + i} delay={i * 0.06} className="relative">
              <span
                className="absolute -left-6 top-7 size-3 rounded-full border-2 border-[#16131F] bg-amber-400"
                aria-hidden
              />
              <div className="overflow-hidden rounded-3xl p-5" style={{ background: st.bg }}>
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-amber-400">
                  {st.k}
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-extrabold tracking-[-0.03em]">
                    {st.metric}
                  </span>
                  <span className="font-display text-base font-bold text-white/80">{st.unit}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-white/60">{st.cap}</p>
              </div>
            </RiseBlur>
          ))}
        </div>
      </section>

      {/* ════════ STATS INTERLUDE — deep plum, count-ups, glow orbs ════════ */}
      <section className="relative overflow-hidden bg-[#22093A] px-6 py-28 text-white">
        <Float speed={-34} className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-[#1668FA]/25 blur-3xl" />
        <Float speed={26} className="pointer-events-none absolute -bottom-28 -left-20 size-80 rounded-full bg-amber-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-5xl">
          <RiseBlur className="mb-14 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber-400">
              KC by the numbers
            </span>
            <span className="font-mono text-[11px] text-white/40">
              Est. 2024 · Surallah, South Cotabato · PH → UK → Global
            </span>
          </RiseBlur>

          <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
            {[
              { num: '1,000+', label: 'Local & global brands served' },
              { num: '500+', label: 'Vetted creators in the network' },
              { num: '40+', label: 'Full-stack services under one roof' },
              { num: '4.8x', label: 'Blended campaign ROAS' },
            ].map((stat, i) => (
              <RiseBlur key={stat.label} delay={i * 0.1}>
                <div className="font-display text-5xl font-extrabold tracking-[-0.04em] text-white sm:text-6xl">
                  <CountUp value={stat.num} />
                </div>
                <div className="mt-3 h-px w-10 bg-amber-400/70" />
                <div className="mt-3 max-w-[180px] text-xs leading-relaxed text-white/55">
                  {stat.label}
                </div>
              </RiseBlur>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ SCENE 04 · ECOSYSTEM — pinned scroll-scrubbed console ════════ */}
      <motion.section
        ref={consoleRef}
        onViewportEnter={enter('04 · ECOSYSTEM')}
        viewport={midViewport}
        className="relative lg:h-[280vh]"
      >
        <div className="px-6 py-24 lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:py-0">
          <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHead
                num="04"
                label="The Ecosystem"
                title={
                  <>
                    One OS, <span className="text-[#1668FA]">six ventures.</span>
                  </>
                }
                desc="DTI- & Barangay-registered in Surallah, operating online-first for Philippine & UK/global clients — all run on one modular multi-company platform."
              />

              <div className="space-y-5">
                {[
                  {
                    title: 'Two-Sided Brand & Creator Portal',
                    desc: 'Brands launch briefs and track ROAS while creators apply, submit deliverables, and get paid seamlessly.',
                    icon: Users,
                  },
                  {
                    title: 'Modular Multi-Company Architecture',
                    desc: 'Engineered to run KC Digital, KC Travel & Tours, KC Boosting, Cleah Shop, and KC Academy on one OS.',
                    icon: Layers,
                  },
                  {
                    title: 'Built in South Cotabato, Scaling Globally',
                    desc: 'Serving Philippine SMEs, UK brands, and global enterprises from one digital headquarters.',
                    icon: Globe,
                  },
                ].map((feat, i) => {
                  const FIcon = feat.icon;
                  return (
                    <RiseBlur key={feat.title} delay={i * 0.08} className="flex items-start gap-4">
                      <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#1668FA]">
                        <FIcon className="size-4" />
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-extrabold tracking-tight">{feat.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500">{feat.desc}</p>
                      </div>
                    </RiseBlur>
                  );
                })}
              </div>

              <RiseBlur delay={0.2} className="mt-8">
                <Link
                  href="/companies"
                  className="inline-flex items-center gap-2 rounded-full bg-[#16131F] px-6 py-3 text-xs font-semibold text-white transition-all hover:bg-[#1668FA]"
                >
                  Explore all 6 KC ventures <ArrowUpRight className="size-3.5" />
                </Link>
              </RiseBlur>
            </div>

            {/* Interactive venture console */}
            <div className="relative lg:col-span-7">
              <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xl shadow-slate-900/5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-rose-400" />
                    <span className="size-2.5 rounded-full bg-amber-400" />
                    <span className="size-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-[11px] font-bold text-slate-700">
                      KC Ecosystem Multi-Company Console
                    </span>
                  </div>
                  <span className="rounded-lg bg-blue-50 px-3 py-1 font-mono text-xs font-extrabold text-[#1668FA]">
                    ₱14.8M Ecosystem GMV
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {VENTURE_NAMES.map((vName) => (
                    <button
                      key={vName}
                      type="button"
                      onClick={() => setSelectedVenture(vName)}
                      className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-all ${
                        selectedVenture === vName
                          ? 'bg-[#1668FA] text-white shadow'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {vName}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: `${selectedVenture} Volume`, val: activeVentureData.gmv, cls: 'text-slate-900' },
                    { label: 'Active Projects', val: activeVentureData.campaigns, cls: 'text-emerald-600' },
                    { label: 'Performance', val: activeVentureData.roas, cls: 'text-[#1668FA]' },
                  ].map((cell) => (
                    <div key={cell.label} className="overflow-hidden rounded-xl bg-slate-50 p-3.5">
                      <div className="truncate text-[10px] text-slate-400">{cell.label}</div>
                      <motion.div
                        key={`${selectedVenture}-${cell.label}`}
                        initial={reduce ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className={`mt-0.5 text-sm font-extrabold ${cell.cls}`}
                      >
                        {cell.val}
                      </motion.div>
                    </div>
                  ))}
                </div>

                <div className="flex h-32 items-end gap-2 px-2 pt-2">
                  {activeVentureData.bars.map((h, i) => (
                    <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                      <motion.div
                        animate={{ height: `${h}%` }}
                        transition={{
                          type: 'spring',
                          stiffness: 240,
                          damping: 26,
                          delay: reduce ? 0 : i * 0.02,
                        }}
                        className={`w-full rounded-t ${i % 3 === 0 ? 'bg-[#1668FA]' : 'bg-blue-200'}`}
                        style={{ height: `${h}%` }}
                      />
                    </div>
                  ))}
                </div>

                {/* Scroll scrub progress — fills as the pinned section is traversed */}
                <div className="hidden items-center gap-3 border-t border-slate-100 pt-4 lg:flex">
                  <span className="font-mono text-[10px] font-bold text-slate-400">
                    0{VENTURE_NAMES.indexOf(selectedVenture) + 1} / 0{VENTURE_NAMES.length}
                  </span>
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      style={{ scaleX: consoleBar }}
                      className="h-full origin-left rounded-full bg-[#1668FA]"
                    />
                  </div>
                  <span className="font-mono text-[10px] text-slate-400">SCROLL TO EXPLORE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ════════ SCENE 05 · PROOF — client voices ════════ */}
      <motion.section
        onViewportEnter={enter('05 · PROOF')}
        viewport={midViewport}
        className="border-t border-slate-200/70 bg-white px-6 py-24"
      >
        <div className="mx-auto max-w-5xl">
          <SectionHead
            num="05"
            label="Proof"
            title={
              <>
                Trusted from Surallah <span className="text-[#1668FA]">to the world.</span>
              </>
            }
          />

          <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
            {testimonials.map((t, i) => (
              <RiseBlur key={t.name} delay={i * 0.12} className="w-[85%] shrink-0 snap-center md:w-auto md:shrink">
                <figure
                  className={`flex h-full flex-col justify-between rounded-3xl p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${t.bg}`}
                >
                  <div>
                    <div className="text-sm tracking-widest text-amber-500">★★★★★</div>
                    <blockquote className="mt-3 text-sm font-medium leading-relaxed text-[#16131F]">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-black/5 pt-4">
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white shadow-sm ${t.avatar}`}
                    >
                      {t.initials}
                    </span>
                    <span>
                      <span className="block text-xs font-extrabold">{t.name}</span>
                      <span className="block text-[10px] text-slate-500">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </RiseBlur>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ════════ SCENE 06 · CTA FINALE — deep-plum clip-reveal band ════════ */}
      <motion.section
        onViewportEnter={enter('06 · START')}
        viewport={midViewport}
        className="px-4 pb-6 pt-4 sm:px-6"
      >
        <ClipReveal radius={32}>
          <div className="relative overflow-hidden rounded-[32px] bg-[#22093A] px-6 py-24 text-center text-white sm:py-28">
            <Float speed={-28} className="pointer-events-none absolute -left-24 top-0 size-96 rounded-full bg-[#1668FA]/30 blur-3xl" />
            <Float speed={22} className="pointer-events-none absolute -bottom-20 -right-16 size-80 rounded-full bg-amber-500/25 blur-3xl" />

            <div className="relative mx-auto max-w-3xl space-y-7">
              <RiseBlur className="flex justify-center">
                <span className="flex items-center justify-center -space-x-3">
                  {['/hero/kc-1.jpg', '/hero-poster.png', '/hero/kc-2.jpg'].map((src, i) => (
                    <img
                      key={src}
                      src={src}
                      alt=""
                      aria-hidden
                      className={`size-14 rounded-2xl border-2 border-white/80 object-cover object-top shadow-lg sm:size-16 ${
                        i === 0 ? '-rotate-6' : i === 2 ? 'rotate-6' : 'z-10 -translate-y-1.5'
                      }`}
                    />
                  ))}
                </span>
              </RiseBlur>
              <RiseBlur>
                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-amber-400">
                  06 · Start the work
                </span>
              </RiseBlur>
              <RiseBlur delay={0.08}>
                <h2 className="font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.04em] sm:text-6xl">
                  Your brand.
                  <br />
                  <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.6)]">
                    Our strategy.
                  </span>
                </h2>
              </RiseBlur>
              <RiseBlur delay={0.16}>
                <p className="mx-auto max-w-md text-sm leading-relaxed text-white/60">
                  Strategize · Connect · Convert · Grow — tell us where your brand is going, and
                  we&apos;ll build the engine that gets it there.
                </p>
              </RiseBlur>
              <RiseBlur delay={0.24} className="flex flex-col items-center gap-5">
                <div className="flex w-full max-w-xs flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:justify-center">
                  <button
                    type="button"
                    onClick={() => setBookOpen(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-7 py-3 text-sm font-bold text-[#22093A] shadow-lg shadow-amber-500/30 transition-all hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <CalendarCheck className="size-4" /> Book a free call
                    <ArrowRight className="size-4" />
                  </button>
                  <Link
                    href="/register"
                    className="rounded-full border border-white/30 px-6 py-3 text-center text-sm font-semibold text-white transition-all hover:border-white"
                  >
                    Join as a creator
                  </Link>
                </div>
                <span className="break-all font-mono text-[10px] text-white/40">
                  kcdigitalmarketingservices@gmail.com · Surallah, South Cotabato, PH
                </span>
              </RiseBlur>
            </div>
          </div>
        </ClipReveal>
      </motion.section>

      {/* ════════ BOOKING MODAL — opened by the priority CTAs ════════ */}
      <Modal
        open={bookOpen}
        onClose={() => setBookOpen(false)}
        title="Book a discovery call"
        bare
        className="max-w-3xl p-0"
      >
        <BookingPanel source="homepage" />
      </Modal>
    </div>
  );
}
