import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageShell } from '@/components/page-shell';
import { RiseBlur, ZoomImg } from '@/components/sections/scrollfx';

export const metadata: Metadata = { title: 'Portfolio' };

const works = [
  { img: '/hero-poster.png', title: 'Your Brand. Our Strategy.', tag: 'Brand Campaign · 1,000+ Brands', span: 'md:col-span-2' },
  { img: '/hero/kc-1.jpg', title: 'Moving Parts → Clear Strategy', tag: 'Strategy & Analytics', span: '' },
  { img: '/hero/kc-2.jpg', title: 'Not Your Typical Agency', tag: 'Creative Direction', span: '' },
  { img: '/hero/kc-3.png', title: '4-Pillar Service Strip', tag: 'Social & Content', span: 'md:col-span-2' },
  { img: '/hero/kc-4.jpg', title: 'Be Strategic — Brand Trust', tag: 'Reputation & Partners', span: 'md:col-span-2' },
  { img: '/hero/kc-5.jpg', title: 'Myth vs. Fact — Branding', tag: 'Editorial Series', span: '' },
];

export default function PortfolioPage() {
  return (
    <PageShell
      eyebrow="Portfolio"
      title="Work we're proud of."
      description="Selected campaigns and productions from across the KC ecosystem. Full case studies arrive in Phase 2."
    >
      <div className="grid grid-cols-1 gap-5 py-10 md:grid-cols-3">
        {works.map((w, i) => (
          <RiseBlur key={w.title} delay={(i % 3) * 0.08} className={w.span}>
            <Link
              href="/contact"
              className="group relative block overflow-hidden rounded-3xl border border-slate-200 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <ZoomImg className="h-64">
                <img
                  src={w.img}
                  alt={w.title}
                  className="h-64 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </ZoomImg>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5 text-white">
                <div>
                  <div className="font-mono text-[9px] font-bold uppercase tracking-[0.25em] text-amber-400">
                    {String(i + 1).padStart(2, '0')} · {w.tag}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-extrabold tracking-tight">
                    {w.title}
                  </h3>
                </div>
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/40 opacity-0 transition-opacity group-hover:opacity-100">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </Link>
          </RiseBlur>
        ))}
      </div>
    </PageShell>
  );
}
