'use client';

import * as React from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, Check, PartyPopper, Store, Clapperboard } from 'lucide-react';
import { registerSchema, type RegisterInput } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';
import { UploadSlot } from '@/components/ui/upload';
import { cn } from '@/lib/utils';

/**
 * Multi-step registration (blueprint: creators register with ID, resume,
 * portfolio samples, and social links; brands with company details).
 *   1 · Choose role  →  2 · Account  →  3 · Role details  →  Done
 * Steps 1–2 validate via the shared zod schema; step 3 is UI-only until the
 * Phase-2 API lands.
 */
export function RegisterForm() {
  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [done, setDone] = React.useState(false);

  const {
    register,
    trigger,
    watch,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: 'brand' },
    mode: 'onTouched',
  });
  const role = watch('role');

  const toAccount = () => setStep(2);
  const toDetails = async () => {
    const ok = await trigger(['name', 'email', 'password', 'confirmPassword']);
    if (ok) setStep(3);
  };
  const finish = async (e: React.FormEvent) => {
    e.preventDefault();
    // Phase 2: POST /api/v1/auth/register (account + role profile + uploads)
    await new Promise((r) => setTimeout(r, 600));
    setDone(true);
  };

  if (done) {
    return (
      <div className="space-y-5 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <PartyPopper className="size-7" />
        </span>
        <div>
          <h2 className="font-display text-xl font-extrabold tracking-tight">
            Welcome to KC, {getValues('name').split(' ')[0]}!
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {role === 'creator'
              ? 'Your creator profile is in review — the KC team verifies new creators within 2 business days. We’ll email you the moment you’re approved.'
              : 'Your brand workspace is ready. Book a free discovery call from your dashboard and let’s plan your first campaign.'}
          </p>
        </div>
        <Link
          href="/login"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-brand-foreground shadow-glow transition-all hover:brightness-110"
        >
          Continue to sign in <ArrowRight className="size-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress */}
      <ol className="flex items-center gap-2" aria-label={`Step ${step} of 3`}>
        {[1, 2, 3].map((s) => (
          <li
            key={s}
            className={cn(
              'h-1 flex-1 rounded-full transition-colors duration-500',
              s <= step ? 'bg-brand' : 'bg-muted',
            )}
          />
        ))}
      </ol>

      {/* ── Step 1 · Role ── */}
      {step === 1 && (
        <div className="space-y-5">
          <div className="grid gap-3">
            {(
              [
                { r: 'brand', icon: Store, title: 'I’m a brand', desc: 'Launch campaigns, match with 500+ vetted creators, and track live results.' },
                { r: 'creator', icon: Clapperboard, title: 'I’m a creator', desc: 'Get discovered by brands, apply to campaigns, and get paid for your work.' },
              ] as const
            ).map(({ r, icon: Icon, title, desc }) => (
              <button
                key={r}
                type="button"
                aria-pressed={role === r}
                onClick={() => setValue('role', r, { shouldValidate: true })}
                className={cn(
                  'flex items-start gap-4 rounded-2xl border p-5 text-left transition-all',
                  role === r
                    ? 'border-brand bg-brand/5 shadow-sm'
                    : 'border-border hover:border-brand/40 hover:bg-muted/50',
                )}
              >
                <span
                  className={cn(
                    'grid size-11 shrink-0 place-items-center rounded-xl transition-colors',
                    role === r ? 'bg-brand text-brand-foreground' : 'bg-muted text-muted-foreground',
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="flex items-center gap-2 text-sm font-bold">
                    {title}
                    {role === r && <Check className="size-4 text-brand" />}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{desc}</span>
                </span>
              </button>
            ))}
          </div>
          <Button type="button" className="w-full" onClick={toAccount}>
            Continue <ArrowRight />
          </Button>
        </div>
      )}

      {/* ── Step 2 · Account ── */}
      {step === 2 && (
        <div className="space-y-5">
          <Field label={role === 'brand' ? 'Contact name' : 'Full name'} htmlFor="name" error={errors.name?.message}>
            <Input id="name" placeholder="Your name" {...register('name')} />
          </Field>
          <Field label="Email" htmlFor="email" error={errors.email?.message}>
            <Input id="email" type="email" placeholder="you@company.com" {...register('email')} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Password" htmlFor="password" error={errors.password?.message}>
              <Input id="password" type="password" placeholder="••••••••" {...register('password')} />
            </Field>
            <Field label="Confirm" htmlFor="confirmPassword" error={errors.confirmPassword?.message}>
              <Input id="confirmPassword" type="password" placeholder="••••••••" {...register('confirmPassword')} />
            </Field>
          </div>
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => setStep(1)}>
              <ArrowLeft /> Back
            </Button>
            <Button type="button" className="flex-1" onClick={toDetails}>
              Continue <ArrowRight />
            </Button>
          </div>
        </div>
      )}

      {/* ── Step 3 · Role details ── */}
      {step === 3 && (
        <form onSubmit={finish} className="space-y-5">
          {role === 'creator' ? (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="TikTok / IG handle" htmlFor="handle">
                  <Input id="handle" placeholder="@yourhandle" required />
                </Field>
                <Field label="Primary niche" htmlFor="niche">
                  <Input id="niche" placeholder="e.g. Lifestyle, Food…" required />
                </Field>
              </div>
              <UploadSlot label="Government ID" hint="For creator verification · JPG/PNG/PDF" accept="image/*,.pdf" preview />
              <UploadSlot label="Resume / media kit (optional)" hint="PDF · max 10 MB" accept=".pdf" />
              <UploadSlot label="Sample work" hint="Your best video or photo collab" accept="image/*,video/*" preview />
            </>
          ) : (
            <>
              <Field label="Company / brand name" htmlFor="company">
                <Input id="company" placeholder="e.g. Harbor Cafe" required />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Industry" htmlFor="industry">
                  <Input id="industry" placeholder="e.g. F&B, Fashion…" />
                </Field>
                <Field label="Website / page" htmlFor="site">
                  <Input id="site" type="url" placeholder="https://…" />
                </Field>
              </div>
              <Field label="What are you looking to achieve?" htmlFor="goals">
                <Textarea id="goals" placeholder="Launch a product, grow TikTok Shop sales, build brand awareness…" />
              </Field>
            </>
          )}
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => setStep(2)}>
              <ArrowLeft /> Back
            </Button>
            <Button type="submit" className="flex-1">
              <Check /> Create my account
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
