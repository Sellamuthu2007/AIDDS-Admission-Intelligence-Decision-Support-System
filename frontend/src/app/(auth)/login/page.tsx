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
      
      {/* Enhanced gradient overlay at top for text readability without hiding the image */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent z-10" />

      {/* Header Badge with glass effect */}
      <div className="relative z-20 flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="px-2 py-0.5 rounded-md bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-mono font-medium tracking-wider text-white uppercase">
          AIDDS Portal
        </span>
      </div>

      {/* Bottom Content / Typography */}
      <div className="relative z-20 max-w-xl space-y-4">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/20 text-xs font-mono text-white">
          <span>Department of {DEPARTMENT}</span>
        </div>
        
        <h2 className="text-3xl font-bold tracking-tight text-white leading-snug font-['FK_Grotesk',_'pplxSans',_Inter,_sans-serif]">
          Admission Intelligence & Decision Dashboard System
        </h2>

        <p className="text-sm text-zinc-200 font-normal leading-relaxed">
          Advanced analytics and automated data processing for streamlined departmental operations and candidate evaluation.
        </p>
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