'use client';

import * as React from 'react';
import { useActionState } from 'react';
import { Terminal, ShieldAlert } from 'lucide-react';
import { adminLoginAction, type LoginState } from '@/lib/actions/auth';

/**
 * Obsidian dark-ops terminal gate for /control-center/login. Real auth:
 * credentials go to Laravel via a server action; only admin/superadmin roles
 * pass — everything else is signed back out at the door.
 */
export function ControlCenterGate() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(adminLoginAction, {});

  return (
    <div className="grid min-h-dvh place-items-center bg-[#09090B] p-6 font-mono text-zinc-100">
      <form
        action={formAction}
        className="w-full max-w-md space-y-5 rounded-xl border border-zinc-800 bg-[#121215] p-7 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2">
            <Terminal className="size-4 text-cyan-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Control Center Gate
            </span>
          </div>
          <span className="rounded border border-rose-500/20 bg-rose-500/10 px-2 py-0.5 text-[10px] text-rose-400">
            NON-INDEXED
          </span>
        </div>

        <p className="text-xs leading-relaxed text-zinc-400">
          Restricted internal operations &amp; trust/safety console. Operator accounts
          (admin / superadmin) only — all access is logged.
        </p>

        {state.error && (
          <p className="flex items-start gap-2 rounded border border-rose-500/30 bg-rose-500/10 px-3 py-2.5 text-xs text-rose-400">
            <ShieldAlert className="mt-0.5 size-3.5 shrink-0" /> {state.error}
          </p>
        )}

        <div className="space-y-3">
          <div>
            <label htmlFor="cc-email" className="mb-1 block text-[10px] uppercase text-zinc-500">
              Operator Email
            </label>
            <input
              id="cc-email"
              name="email"
              type="email"
              required
              autoComplete="username"
              placeholder="admin@kc.example"
              className="w-full rounded border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-cyan-300 outline-none placeholder:text-zinc-600 focus:border-cyan-500"
            />
          </div>
          <div>
            <label htmlFor="cc-pass" className="mb-1 block text-[10px] uppercase text-zinc-500">
              Password
            </label>
            <input
              id="cc-pass"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="••••••••••••"
              className="w-full rounded border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white outline-none focus:border-cyan-500"
            />
          </div>
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded bg-cyan-500 py-2.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-cyan-400 disabled:opacity-70"
          >
            {pending ? 'AUTHENTICATING…' : 'AUTHENTICATE INTO (panel) SHELL →'}
          </button>
        </div>
      </form>
    </div>
  );
}
