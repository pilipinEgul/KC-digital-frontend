import Link from 'next/link';
import { Footer } from '@/components/footer';
import { PublicHeader } from '@/components/sections/public-header';
import { Float, ClipReveal, RiseBlur } from '@/components/sections/scrollfx';

interface PageShellProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}

/**
 * Interior-page shell in the cinematic parallax language of the homepage:
 * floating glass header + mobile menu (PublicHeader), a deep-plum gradient
 * hero with drifting glow orbs / dot-grid / giant watermark, light editorial
 * paper for the body, and a compact clip-reveal CTA band before the footer.
 */
export function PageShell({ eyebrow, title, description, children }: PageShellProps) {
  return (
    <>
      <PublicHeader />

      <main className="bg-[#FAF9F7] text-[#16131F]">
        {/* ── Cinematic sub-page hero (plum gradient scene) ── */}
        <section className="relative overflow-hidden bg-[#22093A] text-white">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(55% 45% at 15% 10%, rgba(22,104,250,0.45), transparent 62%), ' +
                'radial-gradient(45% 40% at 88% 20%, rgba(168,85,247,0.35), transparent 60%), ' +
                'radial-gradient(60% 50% at 50% 115%, rgba(245,158,11,0.25), transparent 65%), ' +
                'linear-gradient(180deg, #170A28 0%, #22093A 60%, #1B0B2E 100%)',
            }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
            aria-hidden
          />

          {/* Drifting glow orbs — parallax depth */}
          <Float speed={-26} className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-[#1668FA]/25 blur-3xl" />
          <Float speed={20} className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-amber-500/20 blur-3xl" />

          {/* Giant watermark of the section name, drifting slower than scroll */}
          {eyebrow && (
            <Float
              speed={-34}
              className="pointer-events-none absolute inset-x-0 bottom-0 select-none overflow-hidden text-center font-display text-[16vw] font-extrabold leading-none tracking-[-0.05em] text-white/[0.05]"
            >
              {eyebrow.toUpperCase()}
            </Float>
          )}

          <div className="relative mx-auto flex min-h-[52vh] max-w-5xl flex-col justify-center px-6 pb-16 pt-32 sm:min-h-[58vh] sm:pt-36">
            {eyebrow && (
              <RiseBlur>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-amber-400">
                  KC · {eyebrow}
                </span>
              </RiseBlur>
            )}
            <RiseBlur delay={0.08}>
              <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl">
                {title}
              </h1>
            </RiseBlur>
            {description && (
              <RiseBlur delay={0.16}>
                <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/65 text-balance sm:text-base">
                  {description}
                </p>
              </RiseBlur>
            )}
          </div>
        </section>

        {/* ── Page body on light editorial paper ── */}
        {children && (
          <div className="theme-public-light mx-auto max-w-6xl px-6 py-8 sm:py-12">{children}</div>
        )}

        {/* ── Compact closing CTA band ── */}
        <section className="px-4 pb-6 pt-10 sm:px-6">
          <ClipReveal radius={28}>
            <div className="relative overflow-hidden rounded-[28px] bg-[#22093A] px-6 py-16 text-center text-white">
              <Float speed={-22} className="pointer-events-none absolute -left-20 top-0 size-72 rounded-full bg-[#1668FA]/30 blur-3xl" />
              <Float speed={18} className="pointer-events-none absolute -bottom-16 -right-12 size-64 rounded-full bg-amber-500/25 blur-3xl" />
              <div className="relative mx-auto max-w-2xl space-y-6">
                <RiseBlur>
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-400">
                    Start the work
                  </span>
                </RiseBlur>
                <RiseBlur delay={0.08}>
                  <h2 className="font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
                    Your brand.{' '}
                    <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.6)]">
                      Our strategy.
                    </span>
                  </h2>
                </RiseBlur>
                <RiseBlur delay={0.16} className="flex flex-col items-center gap-4">
                  <div className="flex w-full max-w-xs flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:justify-center">
                    <Link
                      href="/contact"
                      className="rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-7 py-3 text-center text-sm font-bold text-[#22093A] shadow-lg shadow-amber-500/30 transition-all hover:-translate-y-0.5 hover:brightness-110"
                    >
                      Get a free quote →
                    </Link>
                    <Link
                      href="/register"
                      className="rounded-full border border-white/30 px-6 py-3 text-center text-sm font-semibold text-white transition-all hover:border-white"
                    >
                      Join as a creator
                    </Link>
                  </div>
                  <span className="break-all font-mono text-[10px] text-white/40">
                    kcdigitalmarketingservices@gmail.com · Surallah, South Cotabato, PH
                  </span>
                </RiseBlur>
              </div>
            </div>
          </ClipReveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
