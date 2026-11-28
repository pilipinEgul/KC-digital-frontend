'use client';

/**
 * Shared public-site chrome: the floating glass pill header (hides on
 * scroll-down, returns on scroll-up) + the full-screen plum mobile menu with
 * numbered links. Used by the homepage (gated on its entrance sequence via
 * `entered`) and by every interior page through PageShell.
 */

import * as React from 'react';
import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { Menu, X, UserCheck } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';

const navItems = [
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/companies', label: 'Companies' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/academy', label: 'Academy' },
  { path: '/partners', label: 'Partners' },
  { path: '/announcements', label: 'Insights' },
  { path: '/contact', label: 'Contact' },
];

export function PublicHeader({ entered = true }: { entered?: boolean }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = React.useState(false);
  const lastY = React.useRef(0);
  useMotionValueEvent(scrollY, 'change', (y) => {
    const dy = y - lastY.current;
    lastY.current = y;
    if (y < 90) setHidden(false);
    else if (dy > 8) setHidden(true);
    else if (dy < -8) setHidden(false);
  });

  const [menuOpen, setMenuOpen] = React.useState(false);
  React.useEffect(() => {
    if (!menuOpen) return;
    const el = document.documentElement;
    el.style.overflow = 'hidden';
    return () => {
      el.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 px-4 pt-3 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
          hidden || !entered ? '-translate-y-[120%]' : 'translate-y-0'
        }`}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-slate-200/60 bg-white/85 py-2 pl-4 pr-2 shadow-sm backdrop-blur-md">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/kc-logo.png"
              alt="Knowingly Creative — KC Digital Marketing Services"
              className="h-8 w-8 shrink-0 rounded-full object-cover object-top"
            />
            <span className="text-sm font-extrabold tracking-tight text-[#16131F]">KC Digital</span>
          </Link>

          <nav className="hidden items-center gap-5 text-xs font-medium text-slate-600 lg:flex">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path} className="transition-colors hover:text-[#16131F]">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <Link
              href="/login"
              title="Portal Sign In"
              className="hidden size-9 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#16131F] sm:flex"
            >
              <UserCheck className="size-4" />
            </Link>
            <ThemeToggle />
            <Link
              href="/contact"
              className="hidden rounded-full bg-[#16131F] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#1668FA] lg:inline-block"
            >
              Start a project
            </Link>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="flex size-9 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu (numbered, plum) */}
      {menuOpen && (
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] flex flex-col bg-[#22093A] text-white lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="flex h-16 items-center justify-between px-5">
            <span className="flex items-center gap-2.5">
              <img src="/kc-logo.png" alt="" className="h-8 w-8 rounded-full object-cover object-top" />
              <span className="text-sm font-extrabold">KC Digital</span>
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="flex size-10 items-center justify-center rounded-full border border-white/20"
            >
              <X className="size-5" />
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-6">
            {navItems.map((item, i) => (
              <motion.div
                key={item.path}
                initial={reduce ? false : { opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.06 + i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={item.path}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline gap-4 border-b border-white/10 py-3.5"
                >
                  <span className="font-mono text-[10px] text-amber-400">0{i + 1}</span>
                  <span className="font-display text-3xl font-extrabold tracking-tight">
                    {item.label}
                  </span>
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="space-y-3 px-6 pb-8">
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="block rounded-full bg-gradient-to-r from-amber-400 to-orange-400 py-3.5 text-center text-sm font-bold text-[#22093A]"
            >
              Start a project →
            </Link>
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="block rounded-full border border-white/25 py-3 text-center text-sm font-semibold"
            >
              Portal sign in
            </Link>
            <p className="pt-1 text-center font-mono text-[9px] text-white/40">
              Knowingly Creative · Surallah, South Cotabato
            </p>
          </div>
        </motion.div>
      )}
    </>
  );
}
