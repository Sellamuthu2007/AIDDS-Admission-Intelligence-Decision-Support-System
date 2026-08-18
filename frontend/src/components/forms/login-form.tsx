'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Lock, LogIn, Mail, ShieldCheck, GraduationCap } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ApiError } from '@/services/api';
import { useLogin } from '@/hooks/queries';
import { useAuthStore } from '@/store/auth-store';
import { toast } from '@/store/toast-store';
import type { AuthSession } from '@/types';

const schema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required').min(6, 'Password must be at least 6 characters'),
  remember: z.boolean().default(false),
});

type FormValues = z.infer<typeof schema>;

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const login = useAuthStore((state) => state.login);
  const router = useRouter();
  const loginMutation = useLogin();
  const searchParams = useSearchParams();

  // Pre-populate email and password from URL search parameters
  const prefillEmail = searchParams.get('email') || '';
  const prefillPassword = searchParams.get('password') || '';

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: prefillEmail || '', password: prefillPassword || '', remember: false },
  });

  // Set values from URL search parameters on initial render
  useEffect(() => {
    if (prefillEmail) {
      setValue('email', prefillEmail);
    }
    if (prefillPassword) {
      setValue('password', prefillPassword);
    }
  }, [prefillEmail, prefillPassword, setValue]);

  const onSubmit = (values: FormValues) => {
    loginMutation.mutate(
      { email: values.email, password: values.password, remember: values.remember },
      {
        onSuccess: (session: AuthSession) => {
          toast(`Welcome back, ${session.user.name.split(' ')[0]}`, {
            tone: 'success',
            description: 'You have signed in successfully.',
          });
          router.replace(session.user.role === 'HOD' ? '/hod' : '/overview');
        },
        onError: (error: Error) => {
          const msg = error instanceof ApiError ? error.message : 'Unable to sign in. Please try again.';
          toast('Sign in failed', { tone: 'error', description: msg });
        },
      },
    );
  };

  return (
    <div className="w-full max-w-md mx-auto font-['Inter',_ui-sans-serif,_system-ui,-apple-system,_sans-serif]">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="space-y-4">
          <div className="relative">
            <Input
              label="Email address"
              type="email"
              placeholder="hod@citchennai.net"
              autoComplete="email"
              icon={<Mail className="h-4 w-4 text-zinc-400" />}
              error={errors.email?.message}
              className="h-10 rounded-lg bg-zinc-50/50 border-zinc-200/80 hover:border-zinc-300 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 focus:bg-white text-zinc-900 placeholder:text-zinc-400 text-sm transition-all duration-150 shadow-none dark:bg-zinc-900/50 dark:border-zinc-800 dark:text-zinc-100 dark:focus:border-zinc-100 dark:focus:ring-zinc-100"
              {...register('email')}
            />
          </div>

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              autoComplete="current-password"
              icon={<Lock className="h-4 w-4 text-zinc-400" />}
              rightAddon={
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="rounded-md p-1 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              }
              error={errors.password?.message}
              className="h-10 rounded-lg bg-zinc-50/50 border-zinc-200/80 hover:border-zinc-300 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 focus:bg-white text-zinc-900 placeholder:text-zinc-400 text-sm transition-all duration-150 shadow-none dark:bg-zinc-900/50 dark:border-zinc-800 dark:text-zinc-100 dark:focus:border-zinc-100 dark:focus:ring-zinc-100"
              {...register('password')}
            />
          </div>
        </div>

        <div className="flex items-center justify-end text-sm">
          <button
            type="button"
            className="text-xs font-semibold text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white transition-colors"
          >
            Forgot password?
          </button>
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full h-10 rounded-lg bg-zinc-900 hover:bg-zinc-800 active:bg-zinc-950 text-white dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 font-medium text-sm transition-all duration-150 shadow-sm border border-zinc-800 dark:border-zinc-200 focus:ring-2 focus:ring-zinc-900/20 focus:ring-offset-1"
          loading={loginMutation.isPending}
          leftIcon={!loginMutation.isPending ? <LogIn className="h-4 w-4" /> : undefined}
        >
          {loginMutation.isPending ? 'Signing in…' : 'Sign In'}
        </Button>

        <div className="rounded-lg border border-dashed border-border bg-muted/50 p-3">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Demo credentials</p>
          <div className="mt-1.5 grid gap-1 text-xs text-muted-foreground">
            <p><span className="font-medium text-foreground">HOD</span> · hod@citchennai.net / qwerty</p>
            <p><span className="font-medium text-foreground">AHOD</span> · ahod@citchennai.net / qwerty</p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 pt-1">
          <ShieldCheck className="h-3.5 w-3.5 text-zinc-400" />
          <span>Authorized CSE Staff Only</span>
        </div>
      </form>
    </div>
  );
}
