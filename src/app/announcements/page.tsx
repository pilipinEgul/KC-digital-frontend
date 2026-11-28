import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/page-shell';
import { RiseBlur, ZoomImg } from '@/components/sections/scrollfx';

export const metadata: Metadata = { title: 'Announcements' };

const posts = [
  {
    tag: 'MYTH VS. FACT',
    title: 'Branding is more than a logo — it is your story, strategy & growth',
    excerpt: 'Why strong branding builds trust, loyalty, and measurable business growth beyond a visual mark.',
    img: '/hero/kc-5.jpg',
    date: 'Nov 2026',
  },
  {
    tag: 'YOUR BRAND. OUR STRATEGY.',
    title: 'Smart strategy, strong brand & lasting impact for 1,000+ brands',
    excerpt: 'How KC Digital Marketing Services partners with local, UK, and global businesses from Surallah HQ.',
    img: '/hero-poster.png',
    date: 'Oct 2026',
  },
  {
    tag: 'STRATEGY TO RESULTS',
    title: 'Turning moving parts into content, ads, audience, analytics & design',
    excerpt: 'Inside our organized execution workflow that turns strategy into leads and business growth.',
    img: '/hero/kc-1.jpg',
    date: 'Sep 2026',
  },
  {
    tag: 'BOLD & UNFORGETTABLE',
    title: 'Not your typical agency: bold ideas & clear communication that build trust',
    excerpt: 'Breaking predictable clichés with bold creative direction and consistent brand reputation.',
    img: '/hero/kc-2.jpg',
    date: 'Aug 2026',
  },
];

export default function AnnouncementsPage() {
  return (
    <PageShell
      eyebrow="Insights"
      title="News from across the ecosystem."
      description="Product updates, launches, and stories from the KC Group. Backed by the Announcement module in Phase 2."
    >
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {posts.map((post, i) => (
          <RiseBlur key={post.title} delay={(i % 4) * 0.08}>
            <Link
              href="/contact"
              className="group block space-y-3 rounded-2xl transition-transform duration-300 hover:-translate-y-1.5"
            >
              <ZoomImg className="relative h-44 rounded-2xl border border-slate-200/70 shadow-sm transition-shadow duration-300 group-hover:shadow-xl group-hover:shadow-blue-600/10">
                <img
                  src={post.img}
                  alt={post.title}
                  className="h-44 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </ZoomImg>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-brand">
                    {post.tag}
                  </span>
                  <span className="font-mono text-[9px] text-muted-foreground">{post.date}</span>
                </div>
                <h3 className="font-display text-sm font-extrabold leading-snug tracking-tight transition-colors group-hover:text-brand">
                  {post.title}
                </h3>
                <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
              </div>
            </Link>
          </RiseBlur>
        ))}
      </div>
    </PageShell>
  );
}
