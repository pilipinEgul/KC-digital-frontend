import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Check, Lock, MapPin, Clock } from 'lucide-react';
import { PageShell } from '@/components/page-shell';
import { RiseBlur } from '@/components/sections/scrollfx';
import { ApplyForm } from '@/components/forms/apply-form';
import { getVacancy } from '@/lib/server/vacancies';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { vacancy } = await getVacancy(slug);
  return { title: vacancy ? `${vacancy.title} — Careers` : 'Careers' };
}

export default async function VacancyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { vacancy } = await getVacancy(slug);
  if (!vacancy) notFound();

  const closed = vacancy.status !== 'open';
  const requirements = (vacancy.requirements ?? '')
    .split('\n')
    .map((r) => r.trim())
    .filter(Boolean);

  return (
    <PageShell
      eyebrow="Careers"
      title={vacancy.title}
      description={`${vacancy.department ? `${vacancy.department} · ` : ''}${vacancy.location} · ${vacancy.employment_type}`}
    >
      <div className="grid gap-10 py-10 lg:grid-cols-5">
        {/* ── Role details ── */}
        <div className="space-y-8 lg:col-span-3">
          <RiseBlur>
            <Link
              href="/careers"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand"
            >
              <ArrowLeft className="size-3.5" /> All open roles
            </Link>
          </RiseBlur>

          <RiseBlur delay={0.06} className="space-y-3">
            <h2 className="font-display text-xl font-extrabold tracking-tight">About the role</h2>
            <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">
              {vacancy.description}
            </p>
          </RiseBlur>

          {requirements.length > 0 && (
            <RiseBlur delay={0.12} className="space-y-3">
              <h2 className="font-display text-xl font-extrabold tracking-tight">
                What you&apos;ll need
              </h2>
              <ul className="space-y-2.5">
                {requirements.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </RiseBlur>
          )}

          <RiseBlur delay={0.16}>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
                <MapPin className="size-3.5" /> {vacancy.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
                <Clock className="size-3.5" /> {vacancy.employment_type}
              </span>
            </div>
          </RiseBlur>
        </div>

        {/* ── Apply panel ── */}
        <div className="lg:col-span-2">
          <RiseBlur delay={0.1}>
            {closed ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-muted text-muted-foreground">
                  <Lock className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold">This position is closed</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Thanks for your interest! Check our other openings — or follow KC Digital for
                  the next one.
                </p>
                <Link
                  href="/careers"
                  className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#16131F] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand"
                >
                  See open roles <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            ) : vacancy.apply_url ? (
              <div className="rounded-3xl border border-brand/30 bg-gradient-to-br from-brand/5 to-transparent p-8 text-center shadow-sm">
                <h3 className="font-display text-lg font-extrabold">Ready to apply?</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Applications for this role are collected through our application form.
                </p>
                <a
                  href={vacancy.apply_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-7 py-3 text-sm font-bold text-[#22093A] shadow-lg shadow-amber-500/30 transition-all hover:-translate-y-0.5 hover:brightness-110"
                >
                  Apply now <ArrowUpRight className="size-4" />
                </a>
                <p className="mt-3 text-[11px] text-muted-foreground">Opens in a new tab</p>
              </div>
            ) : (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h3 className="font-display text-lg font-extrabold">Apply for this role</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  We reply to every application within one week.
                </p>
                <div className="mt-6">
                  <ApplyForm slug={vacancy.slug} />
                </div>
              </div>
            )}
          </RiseBlur>
        </div>
      </div>
    </PageShell>
  );
}
