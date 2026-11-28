'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, LogOut, Terminal, Power } from 'lucide-react';
import type { PortalConfig, PortalKind } from '@/lib/portal';
import { cn } from '@/lib/utils';
import { Icon } from '@/components/icon';
import { ThemeToggle } from '@/components/theme-toggle';
import { logoutAction } from '@/lib/actions/auth';

/**
 * Per-layer re-skin. Each kind maps to a `.theme-*` class (defined in
 * globals.css) that overrides the brand accent + radius so the page body
 * below adopts that workspace's token identity, AND to a `Chrome` descriptor
 * (below) that gives the shell itself — sidebar, identity block, footer widget,
 * header — the distinct look from the KC multi-workspace design system:
 *   brand       → Modern SaaS, white + indigo
 *   creator     → Editorial studio, warm stone + solid rose
 *   employee    → SAP Fiori, steel shell + Horizon blue launchpad
 *   opsadmin    → CEO executive, obsidian sidebar + gold ledger accent
 *   superadmin  → Platform governance, deep indigo slab + violet RBAC
 *   admin       → Control Center, obsidian dark-ops terminal + cyan mono
 */
const THEME_CLASS: Record<PortalKind, string> = {
  brand: 'theme-brand',
  creator: 'theme-creator',
  employee: 'theme-employee',
  opsadmin: 'theme-ceo',
  superadmin: 'theme-superadmin',
  admin: 'theme-controlcenter dark',
};

interface Chrome {
  /** Full-bleed canvas behind the content column. */
  canvas: string;
  /** Sidebar container (bg / border / text). */
  sidebar: string;
  /** Small eyebrow label above the nav. */
  sectionLabel: string;
  sectionLabelCls: string;
  /** Nav item class fragments. */
  navBase: string;
  navActive: string;
  navInactive: string;
  /** Mono UI (control center). */
  mono?: boolean;
  /** Top header bar. */
  header: string;
  headerTitleCls: string;
  headerThemeToggle: boolean;
  /** Right-aligned header accent (status pill / SAP meta). */
  headerAccent?: React.ReactNode;
  /** Avatar chip in the header. */
  avatar: string;
  /** Identity block pinned to the top of the sidebar. */
  identity: React.ReactNode;
  /** Widget pinned above the logout control. */
  footer?: React.ReactNode;
  /** Logout control styling + label. */
  logoutCls: string;
  logoutLabel: string;
  logoutIcon: 'out' | 'power';
}

const CHROME: Record<PortalKind, Chrome> = {
  // ── Layer 2A · Brand Portal — Modern SaaS (Linear/Stripe) ──────────
  brand: {
    canvas: 'bg-[#F8FAFC]',
    sidebar: 'bg-white border-slate-200 text-slate-700',
    sectionLabel: 'Workspace',
    sectionLabelCls: 'text-slate-400',
    navBase: 'rounded-lg px-3 py-2 text-xs font-medium',
    navActive: 'bg-indigo-50 text-indigo-700 font-semibold',
    navInactive: 'text-slate-600 hover:bg-slate-100',
    header: 'bg-white/80 border-slate-200',
    headerTitleCls: 'text-slate-900',
    headerThemeToggle: true,
    avatar: 'bg-indigo-600 text-white',
    identity: (
      <div className="flex items-center gap-2.5 px-1">
        <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-indigo-600 text-[11px] font-bold text-white">
          KC
        </div>
        <div className="min-w-0">
          <div className="truncate text-xs font-bold text-slate-900">KC Digital</div>
          <div className="truncate text-[10px] text-slate-500">Brand Enterprise</div>
        </div>
      </div>
    ),
    footer: (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-[11px]">
        <div className="font-semibold text-slate-800">Q4 Media Budget</div>
        <div className="mt-0.5 text-slate-500">$340,000 / $500,000</div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-[68%] rounded-full bg-indigo-600" />
        </div>
      </div>
    ),
    logoutCls: 'text-slate-500 hover:bg-slate-100 hover:text-slate-900',
    logoutLabel: 'Sign out',
    logoutIcon: 'out',
  },

  // ── Layer 2B · Creator Portal — Editorial studio ───────────────────
  creator: {
    canvas: 'bg-[#FAF9F6]',
    sidebar: 'bg-white border-stone-200 text-zinc-700',
    sectionLabel: 'Studio',
    sectionLabelCls: 'text-stone-400',
    navBase: 'rounded-xl px-3 py-2 text-xs font-medium',
    navActive: 'bg-rose-600 text-white font-semibold shadow-sm',
    navInactive: 'text-zinc-600 hover:bg-stone-100',
    header: 'bg-white/80 border-stone-200',
    headerTitleCls: 'text-zinc-900',
    headerThemeToggle: true,
    avatar: 'bg-rose-600 text-white',
    identity: (
      <div className="flex items-center gap-2.5 px-1">
        <div className="grid size-8 shrink-0 place-items-center rounded-full bg-rose-600 text-[11px] font-bold text-white">
          KC
        </div>
        <div className="min-w-0">
          <div className="truncate text-xs font-bold text-zinc-900">KC Creator Studio</div>
          <div className="truncate text-[10px] font-medium text-rose-600">Verified Pro Creator</div>
        </div>
      </div>
    ),
    footer: (
      <div className="rounded-2xl border border-rose-100 bg-rose-50 p-3 text-[11px]">
        <div className="font-semibold text-rose-900">Available Payout</div>
        <div className="mt-0.5 text-lg font-bold text-rose-600">$18,450.00</div>
        <div className="mt-2 w-full rounded-lg bg-rose-600 py-1.5 text-center text-[11px] font-medium text-white">
          Instant Withdraw
        </div>
      </div>
    ),
    logoutCls: 'text-zinc-500 hover:bg-stone-100 hover:text-zinc-900',
    logoutLabel: 'Sign out',
    logoutIcon: 'out',
  },

  // ── Layer 2C · Employee Portal — SAP Fiori enterprise ──────────────
  employee: {
    canvas: 'bg-[#F5F6F7]',
    sidebar: 'bg-white border-slate-200 text-slate-700',
    sectionLabel: 'Fiori Launchpad',
    sectionLabelCls: 'text-slate-400',
    navBase: 'rounded border-l-2 border-transparent px-3 py-2 text-xs font-medium',
    navActive: 'bg-[#EBF5FF] text-[#0070F2] border-[#0070F2] font-semibold',
    navInactive: 'text-slate-700 hover:bg-slate-100',
    header: 'bg-[#1D2D3E] border-[#1D2D3E] text-white',
    headerTitleCls: 'text-white',
    headerThemeToggle: false,
    headerAccent: (
      <div className="hidden items-center gap-4 font-mono text-[11px] text-slate-300 sm:flex">
        <span>HQ: Surallah, South Cotabato</span>
        <span>Unit: KC-CORE-06</span>
      </div>
    ),
    avatar: 'bg-[#0070F2] text-white',
    identity: (
      <div className="flex items-center gap-2 px-1">
        <span className="rounded bg-[#0070F2] px-2 py-0.5 text-[11px] font-bold tracking-wide text-white">
          KC SAP
        </span>
        <span className="text-[11px] font-semibold text-slate-600">Employee Self-Service</span>
      </div>
    ),
    footer: (
      <div className="rounded-md border border-slate-200 bg-slate-50 p-2.5 font-mono text-[10px] text-slate-500">
        <div>UNIT: KC-CORE-06</div>
        <div className="mt-0.5 text-emerald-700">● RECORDED: 32.5 / 40.00 HRS</div>
      </div>
    ),
    logoutCls: 'text-slate-500 hover:bg-slate-100 hover:text-slate-900',
    logoutLabel: 'Log off',
    logoutIcon: 'out',
  },

  // ── Layer 2D · CEO Portal — Executive obsidian + gold ledger ───────
  opsadmin: {
    canvas: 'bg-[#F1F5F9]',
    sidebar: 'bg-[#0F172A] border-slate-800 text-slate-300',
    sectionLabel: 'Executive',
    sectionLabelCls: 'text-slate-500',
    navBase: 'rounded-lg px-2.5 py-1.5 text-xs',
    navActive: 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold',
    navInactive: 'text-slate-400 hover:bg-slate-800/70 hover:text-white border border-transparent',
    header: 'bg-white/80 border-slate-200',
    headerTitleCls: 'text-slate-900',
    headerThemeToggle: true,
    headerAccent: (
      <span className="hidden rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-600 sm:inline">
        Ventures: <strong className="text-emerald-700">4 Live • 1 Launching</strong>
      </span>
    ),
    avatar: 'bg-[#0F172A] text-amber-400',
    identity: (
      <div className="flex items-center gap-2.5 border-b border-slate-800 px-1 pb-3">
        <img
          src="/kc-logo.png"
          alt="Cleah Araujo Belloga — CEO"
          className="size-8 shrink-0 rounded-lg object-cover object-top"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-sm bg-amber-500" />
            <span className="text-xs font-bold uppercase tracking-wide text-white">CEO Portal</span>
          </div>
          <div className="mt-0.5 truncate font-mono text-[10px] text-slate-400">
            Cleah Araujo Belloga • HQ
          </div>
        </div>
      </div>
    ),
    footer: (
      <div className="rounded-lg border border-slate-800 bg-slate-900 p-2.5 font-mono text-[10px] text-slate-400">
        <div>KC ECOSYSTEM • 6 ENTITIES</div>
        <div className="mt-0.5 text-emerald-400">● DOUBLE-ENTRY BALANCED</div>
      </div>
    ),
    logoutCls: 'text-slate-400 hover:bg-white/5 hover:text-white',
    logoutLabel: 'Sign out',
    logoutIcon: 'out',
  },

  // ── Layer 2E · Super-Admin — Platform governance, slate + violet ───
  superadmin: {
    canvas: 'bg-[#F8FAFC]',
    sidebar: 'bg-[#1E1B4B] border-indigo-900/50 text-indigo-100',
    sectionLabel: 'Root Governance',
    sectionLabelCls: 'font-mono uppercase tracking-widest text-violet-300',
    navBase: 'rounded-lg px-3 py-2 text-xs font-medium',
    navActive: 'bg-violet-600 text-white font-semibold',
    navInactive: 'text-indigo-200/80 hover:bg-white/10',
    header: 'bg-white/80 border-slate-200',
    headerTitleCls: 'text-slate-900',
    headerThemeToggle: true,
    headerAccent: (
      <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-800">
        Hardware MFA Enforced
      </span>
    ),
    avatar: 'bg-violet-600 text-white',
    identity: (
      <div className="px-1">
        <span className="font-mono text-[10px] uppercase tracking-widest text-violet-300">
          Root Governance
        </span>
        <div className="mt-0.5 text-sm font-bold text-white">Super-Admin</div>
      </div>
    ),
    footer: (
      <div className="rounded-xl border border-violet-500/30 bg-indigo-950/80 p-3 font-mono text-[11px]">
        <div className="text-violet-300">Cluster: us-east-prod</div>
        <div className="mt-1 text-emerald-400">99.998% Uptime</div>
      </div>
    ),
    logoutCls: 'text-indigo-200/70 hover:bg-white/10 hover:text-white',
    logoutLabel: 'Sign out',
    logoutIcon: 'out',
  },

  // ── Layer 3 · Control Center — Obsidian dark-ops terminal, cyan ────
  admin: {
    canvas: 'bg-[#09090B]',
    sidebar: 'bg-[#0C0C0E] border-zinc-800 text-zinc-400',
    sectionLabel: 'Route Group: (panel)',
    sectionLabelCls: 'font-mono text-zinc-500',
    navBase: 'rounded-lg px-3 py-2 text-xs font-mono border border-transparent',
    navActive: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30 font-semibold',
    navInactive: 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200',
    mono: true,
    header: 'bg-[#0C0C0E] border-zinc-800 text-zinc-100',
    headerTitleCls: 'font-mono text-white',
    headerThemeToggle: false,
    headerAccent: (
      <span className="rounded border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-400">
        ● STREAMING AUDIT LOGS
      </span>
    ),
    avatar: 'bg-cyan-500 text-zinc-950',
    identity: (
      <div className="px-1">
        <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400">
          <Terminal className="size-4" />
          <span>CONTROL CENTER</span>
        </div>
        <div className="mt-0.5 font-mono text-[10px] text-zinc-500">Route Group: (panel)</div>
      </div>
    ),
    logoutCls: 'font-mono text-zinc-400 hover:bg-zinc-900 hover:text-rose-400',
    logoutLabel: 'Lock Session',
    logoutIcon: 'power',
  },
};

export function PortalShell({
  config,
  children,
  user,
}: {
  config: PortalConfig;
  children: React.ReactNode;
  user?: { name: string; roles: string[] };
}) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const chrome = CHROME[config.kind];

  const isActive = (href: string) =>
    href === config.basePath ? pathname === href : pathname.startsWith(href);

  const initials = user
    ? user.name
        .split(' ')
        .map((p) => p[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'KC';

  const NavLinks = () => (
    <nav className="flex flex-col gap-1">
      {config.nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={() => setOpen(false)}
          aria-current={isActive(item.href) ? 'page' : undefined}
          className={cn(
            'flex items-center gap-2.5 transition-all duration-200 active:scale-[0.98]',
            chrome.navBase,
            isActive(item.href)
              ? chrome.navActive
              : cn(chrome.navInactive, 'hover:translate-x-0.5'),
          )}
        >
          <Icon name={item.icon} className="size-4 shrink-0" />
          <span className="truncate">{item.title}</span>
        </Link>
      ))}
    </nav>
  );

  const LogoutButton = () => (
    <form action={logoutAction}>
      <button
        type="submit"
        className={cn(
          'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors',
          chrome.logoutCls,
        )}
      >
        {chrome.logoutIcon === 'power' ? (
          <Power className="size-4" />
        ) : (
          <LogOut className="size-4" />
        )}
        {chrome.logoutLabel}
      </button>
    </form>
  );

  return (
    <div className={cn('min-h-dvh', chrome.canvas, THEME_CLASS[config.kind])}>
      {/* Sidebar (desktop) */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r lg:flex',
          chrome.sidebar,
        )}
      >
        <div className="border-b border-inherit p-4">{chrome.identity}</div>
        <div className="flex-1 overflow-y-auto p-3">
          <p
            className={cn(
              'mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider',
              chrome.sectionLabelCls,
            )}
          >
            {chrome.sectionLabel}
          </p>
          <NavLinks />
        </div>
        <div className="space-y-2 border-t border-inherit p-3">
          {chrome.footer}
          {user && (
            <div className="px-2 pt-1">
              <p className="truncate text-xs font-medium opacity-90">{user.name}</p>
              <p className="truncate text-[10px] capitalize opacity-60">{user.roles.join(', ')}</p>
            </div>
          )}
          <LogoutButton />
        </div>
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close menu"
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          />
          <aside
            className={cn('absolute inset-y-0 left-0 flex w-72 flex-col border-r p-4', chrome.sidebar)}
          >
            <div className="mb-4 flex items-center justify-between">
              {chrome.identity}
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="rounded-md p-1.5 opacity-70 hover:opacity-100"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <NavLinks />
            </div>
            <div className="space-y-2 border-t border-inherit pt-3">
              {chrome.footer}
              <LogoutButton />
            </div>
          </aside>
        </div>
      )}

      {/* Main column */}
      <div className="lg:pl-60">
        <header
          className={cn(
            'sticky top-0 z-30 flex h-14 items-center justify-between border-b px-4 backdrop-blur-md sm:px-6',
            chrome.header,
          )}
        >
          <div className="flex items-center gap-2">
            <button
              aria-label="Open menu"
              className="rounded-md p-1.5 opacity-70 hover:opacity-100 lg:hidden"
              onClick={() => setOpen(true)}
            >
              <Menu className="size-5" />
            </button>
            <span className={cn('text-sm font-semibold', chrome.headerTitleCls)}>{config.label}</span>
          </div>
          <div className="flex items-center gap-3">
            {chrome.headerAccent}
            {chrome.headerThemeToggle && <ThemeToggle />}
            <div
              className={cn(
                'grid size-8 place-items-center rounded-full text-xs font-semibold',
                chrome.avatar,
              )}
              aria-hidden
            >
              {initials}
            </div>
          </div>
        </header>

        <main className={cn('mx-auto max-w-7xl p-4 sm:p-6 lg:p-8', chrome.mono && 'font-mono')}>
          {children}
        </main>
      </div>
    </div>
  );
}
