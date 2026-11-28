import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, Video, Award, ArrowUpRight } from 'lucide-react';
import { PageShell } from '@/components/page-shell';
import { RiseBlur } from '@/components/sections/scrollfx';

export const metadata: Metadata = { title: 'KC Academy' };

const tracks = [
  {
    icon: Video,
    title: 'Creator Track',
    desc: 'Content strategy, short-form video, live selling, and brand collaboration skills for the 500+ KC creator network.',
    meta: '8 modules · Certificate',
    bg: 'bg-[#FDECE4]',
    chip: 'bg-[#F59E0B] text-white',
  },
  {
    icon: BookOpen,
    title: 'Marketing Track',
    desc: 'Meta & TikTok ads, analytics, funnel strategy, and e-commerce growth for marketers and SME owners.',
    meta: '10 modules · Certificate',
    bg: 'bg-[#E8EDFA]',
    chip: 'bg-[#1668FA] text-white',
  },
  {
    icon: Award,
    title: 'Corporate Programs',
    desc: 'Custom team training and coaching engagements for brands scaling their in-house marketing capability.',
    meta: 'Tailored · On request',
    bg: 'bg-[#EAF5EE]',
    chip: 'bg-emerald-500 text-white',
  },
];

export default function AcademyPage() {
  return (
    <PageShell
      eyebrow="KC Academy"
      title="Learn the craft of modern marketing."
      description="Courses, certifications, coaching, and corporate programs — a full LMS launching as part of the KC ecosystem."
    >
      <div className="py-10">
        <RiseBlur className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-brand">
            Cohort 01 · 500+ waitlist
          </span>
          <span className="font-mono text-[11px] text-muted-foreground">Launching 2026</span>
        </RiseBlur>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {tracks.map((t, i) => {
            const Icon = t.icon;
            return (
              <RiseBlur key={t.title} delay={i * 0.1}>
                <article
                  className={`flex h-full flex-col justify-between rounded-3xl p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${t.bg}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className={`grid size-10 place-items-center rounded-xl shadow-sm ${t.chip}`}>
                        <Icon className="size-5" />
                      </span>
                      <span className="font-mono text-[10px] font-bold text-slate-500">
                        0{i + 1} / 03
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-extrabold tracking-tight text-[#16131F]">
                      {t.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.desc}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-black/5 pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      {t.meta}
                    </span>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#1668FA]"
                    >
                      Join waitlist <ArrowUpRight className="size-3" />
                    </Link>
                  </div>
                </article>
              </RiseBlur>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
