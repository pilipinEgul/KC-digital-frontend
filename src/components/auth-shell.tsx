import Link from 'next/link';
import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';

/**
 * Centered, minimal shell for auth screens (login / register).
 *
 * `fit` locks the whole screen to one viewport with no scroll (used by the
 * single-screen login). Default keeps `min-h-dvh` so taller flows like the
 * multi-step register can grow and scroll on small devices.
 */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
  fit = false,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
  fit?: boolean;
}) {
  return (
    <div
      className={cn(
        'grid place-items-center bg-spotlight px-5',
        fit ? 'h-dvh overflow-hidden py-4' : 'min-h-dvh py-16',
      )}
    >
      <div className="w-full max-w-md">
        <Link href="/" className={cn('mx-auto flex w-fit', fit ? 'mb-5' : 'mb-10')}>
          <Logo />
        </Link>
        <div
          className={cn(
            'rounded-4xl border border-border bg-card shadow-sm',
            fit ? 'p-6 sm:p-8' : 'p-8 sm:p-10',
          )}
        >
          <h1 className={cn('font-semibold tracking-tight', fit ? 'text-xl' : 'text-2xl')}>
            {title}
          </h1>
          <p className={cn('text-sm text-muted-foreground', fit ? 'mt-1' : 'mt-2')}>{subtitle}</p>
          <div className={fit ? 'mt-6' : 'mt-8'}>{children}</div>
        </div>
        <p
          className={cn(
            'text-center text-sm text-muted-foreground',
            fit ? 'mt-4 text-xs' : 'mt-6',
          )}
        >
          {footer}
        </p>
      </div>
    </div>
  );
}
