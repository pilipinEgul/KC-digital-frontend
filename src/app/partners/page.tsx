import type { Metadata } from 'next';
import Link from 'next/link';
import { Handshake, Globe, Store, ArrowUpRight } from 'lucide-react';
import { PageShell } from '@/components/page-shell';
import { RiseBlur, ScrollMarquee } from '@/components/sections/scrollfx';

export const metadata: Metadata = { title: 'Strategic Partners' };

const tiers = [
  {
    icon: Store,
    title: 'Platform Partners',
    desc: 'Shopee, Lazada, TikTok Shop, and Meta — the channels where KC campaigns live and convert.',
    chip: 'bg-blue-100 text-[#1668FA]',
  },
  {
    icon: Handshake,
    title: 'Agency & Vendor Partners',
    desc: 'Production studios, media buyers, and specialist vendors who extend the KC delivery engine.',
    chip: 'bg-amber-100 text-amber-600',
  },
  {
    icon: Globe,
    title: 'Brand & Enterprise Partners',
    desc: 'Philippine SMEs, UK brands, and global enterprises growing with a long-term KC retainer.',
    chip: 'bg-emerald-100 text-emerald-600',
  },
];

export default function PartnersPage() {
  return (
    <PageShell
      eyebrow="Partners"
      title="Growing better, together."
      description="We partner with platforms, agencies, and brands that share our standard of quality. A dedicated partner dashboard is on the roadmap."
    >
      <div className="space-y-12 py-10">
        <ScrollMarquee
          distance={22}
          className="rounded-2xl border border-slate-200 bg-white py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          <div className="flex items-center gap-10 font-display text-2xl font-extrabold tracking-tight text-slate-700">
            <span>Shopee</span>
            <span className="text-[#1668FA]">✺</span>
            <span className="text-transparent [-webkit-text-stroke:1.5px_#94A3B8]">TikTok Shop</span>
            <span className="text-[#F59E0B]">✺</span>
            <span>Meta</span>
            <span className="text-[#1668FA]">✺</span>
            <span className="text-transparent [-webkit-text-stroke:1.5px_#94A3B8]">Lazada</span>
            <span className="text-[#F59E0B]">✺</span>
            <span>UK &amp; Global Brands</span>
            <span className="text-[#1668FA]">✺</span>
            <span className="text-transparent [-webkit-text-stroke:1.5px_#94A3B8]">South Cotabato SMEs</span>
            <span className="text-[#F59E0B]">✺</span>
          </div>
        </ScrollMarquee>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {tiers.map((t, i) => {
            const Icon = t.icon;
            return (
              <RiseBlur key={t.title} delay={i * 0.1}>
                <article className="group flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-lg">
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`grid size-10 place-items-center rounded-xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 ${t.chip}`}
                      >
                        <Icon className="size-5" />
                      </span>
                      <span className="font-mono text-[10px] font-bold text-slate-400">
                        0{i + 1} / 03
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-extrabold tracking-tight">
                      {t.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.desc}</p>
                  </div>
                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-1 border-t border-slate-100 pt-4 text-[11px] font-extrabold uppercase tracking-wider text-[#1668FA]"
                  >
                    Partner with KC <ArrowUpRight className="size-3" />
                  </Link>
                </article>
              </RiseBlur>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
