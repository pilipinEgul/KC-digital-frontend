'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Terminal } from 'lucide-react';

/**
 * Obsidian dark-ops terminal gate for /control-center/login — the reference
 * ControlCenterPreview login screen. Styling is self-contained (always dark)
 * since this route sits outside the themed panel shell.
 */
export function ControlCenterGate() {
  const router = useRouter();
  const [pending, setPending] = React.useState(false);

  const authenticate = async (e: React.FormEvent) => {
    e.preventDefault();
    setPending(true);
    // Phase 2: WebAuthn / passkey challenge + admin-role check before entry.
    await new Promise((r) => setTimeout(r, 400));
    router.push('/control-center');
  };

  return (
    <div className="grid min-h-dvh place-items-center bg-[#09090B] p-6 font-mono text-zinc-100">
      <form
        onSubmit={authenticate}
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
          Restricted internal operations &amp; trust/safety console. Unauthenticated requests are
          dropped at edge middleware.
        </p>

        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-[10px] uppercase text-zinc-500">Operator ID</label>
            <input
              type="text"
              defaultValue="ops-root-01@nexus.internal"
              className="w-full rounded border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-cyan-300 outline-none focus:border-cyan-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-zinc-500">
              YubiKey / Passkey Token
            </label>
            <input
              type="password"
              defaultValue="passkey-token-0000"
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
