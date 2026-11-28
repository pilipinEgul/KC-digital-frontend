import { PageHeader } from '@/components/portal/widgets';
import { CountUp } from '@/components/portal/count-up';

const telemetry = [
  { label: 'TOTAL USERS', val: '184,920', delta: '+412 / 24h' },
  { label: 'VERIFIED BRANDS', val: '2,840', delta: '14 pending KYB' },
  { label: 'ACTIVE CREATORS', val: '64,110', delta: '99.1% compliant' },
  { label: 'FLAGGED CAMPAIGNS', val: '3', delta: 'Queue SLA: 4m' },
];

const logs = [
  { ts: '07:34:19 UTC', actor: 'brand:acme-global', action: 'CAMPAIGN_PUBLISHED', target: 'cmp_99410 (Budget: ₱120,000)', level: 'INFO' },
  { ts: '07:33:52 UTC', actor: 'ceo-admin:j.vance', action: 'JOURNAL_ENTRY_POSTED', target: 'JE-2026-1104 (₱85,000.00 DR/CR)', level: 'AUDIT' },
  { ts: '07:31:08 UTC', actor: 'trust-bot:scanner', action: 'DELIVERABLE_FLAGGED', target: 'deliv_4402 (Copyright Audio Check)', level: 'WARN' },
  { ts: '07:28:44 UTC', actor: 'super-admin:root', action: 'RBAC_POLICY_UPDATED', target: 'role:employee -> sap-cats-write', level: 'SEC' },
];

const levelTone: Record<string, string> = {
  INFO: 'bg-cyan-500/15 text-cyan-400',
  AUDIT: 'bg-emerald-500/15 text-emerald-400',
  WARN: 'bg-amber-500/15 text-amber-400',
  SEC: 'bg-violet-500/15 text-violet-400',
};

export default function AdminOverview() {
  return (
    <>
      <PageHeader
        eyebrow="/control-center/(panel)/overview"
        title="Ops Overview"
        description="Real-time platform telemetry, moderation queue, and audit stream."
      />

      {/* Telemetry grid */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {telemetry.map((m) => (
          <div
            key={m.label}
            className="rounded-lg border border-zinc-800 bg-[#121215] p-3.5 transition-all hover:-translate-y-0.5 hover:border-cyan-500/40 hover:shadow-[0_0_24px_-8px_rgba(6,182,212,0.5)]"
          >
            <div className="text-[10px] text-zinc-500">{m.label}</div>
            <div className="mt-1 text-lg font-bold text-white">
              <CountUp value={m.val} />
            </div>
            <div className="mt-0.5 text-[10px] text-cyan-400">{m.delta}</div>
          </div>
        ))}
      </div>

      {/* Live activity log feed */}
      <div className="mt-5 overflow-hidden rounded-lg border border-zinc-800 bg-[#121215] text-xs">
        <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5 text-[11px] text-zinc-400">
          <span>REAL-TIME PLATFORM ACTIVITY &amp; MODERATION LOGS</span>
          <span>TAIL -F</span>
        </div>
        <div className="divide-y divide-zinc-800/80">
          {logs.map((log) => (
            <div
              key={log.ts}
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 hover:bg-zinc-900/70"
            >
              <div className="flex items-center gap-3">
                <span className="text-[11px] text-zinc-500">{log.ts}</span>
                <span className={`rounded px-1.5 py-0.5 text-[10px] ${levelTone[log.level]}`}>
                  {log.level}
                </span>
                <span className="font-semibold text-zinc-300">{log.action}</span>
              </div>
              <div className="text-[11px] text-zinc-400">
                {log.actor} → <span className="text-zinc-200">{log.target}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
