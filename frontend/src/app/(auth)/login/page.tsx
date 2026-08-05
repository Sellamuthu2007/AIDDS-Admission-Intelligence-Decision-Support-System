'use client';

import Image from 'next/image';
import { Hand } from 'lucide-react';
import { LoginForm } from '@/components/forms/login-form';
import { DEPARTMENT } from '@/constants';
import collegeImg1 from '@/assets/college-img-1.png';

function CampusHero() {
  return (
    <div className="relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between p-12 bg-zinc-950">
      {/* Background Image using Next.js Image for optimal rendering */}
      <Image
        src={collegeImg1}
        alt="Campus Background"
        fill
        priority
        className="object-cover object-center"
      />
      
      {/* Subtle gradient overlay at top for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 to-transparent z-10" />

      {/* Header Badge with glass effect */}
      <div className="relative z-20 flex items-center gap-2">
      </div>

      {/* Bottom Content / Typography */}
      <div className="relative z-20 max-w-xl space-y-4">          
        <h2 className="text-3xl font-bold tracking-tight text-white leading-snug">
          Admission Intelligence & Decision Dashboard System
        </h2>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2 bg-background">
      <CampusHero />
      <div className="flex flex-col items-center justify-center px-6 py-10">
        <div className="w-full max-w-[400px]">
          <div className="mb-8 text-left">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground flex items-center gap-2 font-['FK_Grotesk',_'pplxSans',_Inter,_sans-serif]">
              <Hand className="h-5 w-5 text-amber-500 animate-wave" style={{ transformOrigin: '70% 70%' }} />
              Welcome back
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Sign in to access the AIDDS workspace.
            </p>
          </div>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}