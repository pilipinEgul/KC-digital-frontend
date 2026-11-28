import { RiseBlur } from '@/components/sections/scrollfx';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Editorial section header (homepage design language): mono uppercase eyebrow
 * with a hairline rule, oversized Helvetica display title, muted description.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <RiseBlur
          className={cn(
            'flex items-center gap-3',
            align === 'center' && 'justify-center',
          )}
        >
          {align === 'left' && <span className="h-px w-8 bg-brand/60" />}
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-brand">
            {eyebrow}
          </span>
          {align === 'left' && <span className="h-px flex-1 bg-border" />}
        </RiseBlur>
      )}
      <RiseBlur delay={0.08}>
        <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.035em] text-balance sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      </RiseBlur>
      {description && (
        <RiseBlur delay={0.16}>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground text-balance sm:text-base">
            {description}
          </p>
        </RiseBlur>
      )}
    </div>
  );
}
