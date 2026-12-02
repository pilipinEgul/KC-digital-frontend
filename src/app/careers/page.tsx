import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Clock, BriefcaseBusiness } from 'lucide-react';
import { PageShell } from '@/components/page-shell';
import { RiseBlur } from '@/components/sections/scrollfx';
import { listOpenVacancies } from '@/lib/server/vacancies';

export const metadata: Metadata = { title: 'Careers' };
export const dynamic = 'force-dynamic';

export default async function CareersPage() {
  const { vacancies, live } = await listOpenVacancies();

  return (
    <PageShell
      eyebrow="Careers"
      title="Build the KC ecosystem with us."
      description="Open roles across marketing, production, and engineering — from Surallah HQ to fully remote."
    >
      <div className="space-y-4 py-10">
        {!live && (
          <p className="rounded-xl border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-sm text-amber-700">
            Showing sample roles — the hiring API is offline.
          </p>
        )}

        {vacancies.length === 0 ? (
          <RiseBlur>
            <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center">
              <BriefcaseBusiness className="mx-auto size-8 text-slate-300" />
              <h2 className="mt-4 font-display text-xl font-extrabold">No open positions right now</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Follow our announcements — new roles are posted here first.
              </p>
            </div>
          </RiseBlur>
        ) : (
          vacancies.map((v, i) => (
            <RiseBlur key={v.slug} delay={i * 0.06}>
              <Link
                href={`/careers/${v.slug}`}
                className="group flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-lg font-extrabold tracking-tight transition-colors group-hover:text-brand sm:text-xl">
                      {v.title}
                    </h2>
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600">
                      Open
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    {v.department && <span>{v.department}</span>}
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5" /> {v.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5" /> {v.employment_type}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 max-w-2xl text-sm text-slate-600">{v.description}</p>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-slate-300 text-slate-500 transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  <ArrowUpRight className="size-5" />
                </span>
              </Link>
            </RiseBlur>
          ))
        )}
      </div>
    </PageShell>
  );
}
