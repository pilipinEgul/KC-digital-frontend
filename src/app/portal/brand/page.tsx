import Link from 'next/link';
import { Plus } from 'lucide-react';
import { PageHeader, StatCard, StatusBadge, type StatAccent } from '@/components/portal/widgets';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { DiscoveryCallCard } from '@/components/portal/discovery-call';
import { demoBrandStats, demoBrandCampaigns, demoNotifications } from '@/lib/portal';

const brandAccents: StatAccent[] = ['indigo', 'violet', 'amber', 'emerald'];

export default function BrandDashboard() {
  return (
    <>
      <PageHeader
        eyebrow="/portal/brand/dashboard"
        title="Brand Dashboard"
        description="Here's what's happening across your campaigns today."
        action={
          <Link
            href="/portal/brand/campaigns"
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
          >
            <Plus className="size-3.5" /> New Campaign
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {demoBrandStats.map((s, i) => (
          <StatCard key={s.label} {...s} accent={brandAccents[i]} index={i} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Active Brand Campaigns &amp; Creator Proposals</CardTitle>
            <span className="text-xs text-muted-foreground">Updated 2m ago</span>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Campaign</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Budget</th>
                  <th className="pb-3 font-medium">Creators</th>
                </tr>
              </thead>
              <tbody>
                {demoBrandCampaigns.map((c) => (
                  <tr key={c.id} className="border-b border-border/60 last:border-0">
                    <td className="py-3 pr-4 font-medium">{c.name}</td>
                    <td className="py-3 pr-4">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="py-3 pr-4 text-muted-foreground">{c.budget}</td>
                    <td className="py-3 text-muted-foreground">{c.creators}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="space-y-6">
        <DiscoveryCallCard />
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
          </CardHeader>
          <ul className="space-y-4">
            {demoNotifications.map((n) => (
              <li key={n.id} className="flex gap-3">
                <span
                  className={`mt-1.5 size-2 shrink-0 rounded-full ${n.unread ? 'bg-brand' : 'bg-border'}`}
                  aria-hidden
                />
                <div>
                  <p className="text-sm font-medium">{n.title}</p>
                  <p className="text-sm text-muted-foreground">{n.body}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{n.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
        </div>
      </div>
    </>
  );
}
