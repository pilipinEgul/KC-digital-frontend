import { PageHeader, StatCard } from '@/components/portal/widgets';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { demoSuperStats, demoDeployments } from '@/lib/portal';

const rbacPolicies = [
  'Enforce WebAuthn for /portal/admin/*',
  'Immutable Double-Entry Audit Triggers',
  'Control Center IP Allowlist Isolation',
];

const envTone: Record<string, string> = {
  Production: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-400',
  Staging: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-400',
};

export default function SuperAdminOverview() {
  return (
    <>
      <PageHeader
        eyebrow="/portal/super-admin"
        title="Platform Overview"
        description="Platform-wide control — administrators, environments, deployments, and security."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {demoSuperStats.map((s, i) => (
          <StatCard key={s.label} {...s} accent="violet" index={i} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Production Deployment Pipeline</CardTitle>
          </CardHeader>
          <div className="space-y-3">
            {demoDeployments.map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between rounded-lg border border-border bg-muted/40 p-2.5 text-sm"
              >
                <div className="min-w-0">
                  <div className="truncate font-mono font-bold text-violet-700 dark:text-violet-400">
                    {d.change}
                  </div>
                  <div className="text-xs text-muted-foreground">{d.env}</div>
                </div>
                <span
                  className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-semibold ${
                    envTone[d.env] ?? 'bg-muted text-muted-foreground'
                  }`}
                >
                  {d.stage}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Security &amp; RBAC Policies</CardTitle>
          </CardHeader>
          <div>
            {rbacPolicies.map((p) => (
              <div
                key={p}
                className="flex items-center justify-between gap-3 border-b border-border/60 py-2.5 text-sm last:border-0"
              >
                <span className="text-muted-foreground">{p}</span>
                <span className="shrink-0 rounded bg-violet-600 px-2 py-0.5 font-mono text-[10px] text-white">
                  ENABLED
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
