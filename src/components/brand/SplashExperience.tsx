import React, { useEffect, useState } from 'react';
import { DrishyamLogo } from './DrishyamLogo';
import { Sparkles } from 'lucide-react';

interface SplashExperienceProps {
  onComplete: () => void;
  minDurationMs?: number;
}

export const SplashExperience: React.FC<SplashExperienceProps> = ({
  onComplete,
  minDurationMs = 1500
}) => {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setFading(true);
      window.setTimeout(onComplete, 450);
    }, minDurationMs);
    return () => window.clearTimeout(timer);
  }, [minDurationMs, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#070b14] transition-opacity duration-500 ease-out ${fading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      aria-label="DRISHYAM loading"
      role="status"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-amber-500/10 blur-[100px]" />
        <div className="absolute -bottom-44 -right-28 h-[30rem] w-[30rem] rounded-full bg-cyan-500/10 blur-[110px]" />
        <div className="absolute inset-0 opacity-[.07]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
      </div>

      <div className="relative z-10 flex w-[min(88vw,420px)] flex-col items-center rounded-[2rem] border border-white/10 bg-white/[.045] px-8 py-10 text-center shadow-[0_30px_100px_rgba(0,0,0,.45)] backdrop-blur-2xl sm:py-12">
        <div className="relative mb-7 flex items-center justify-center">
          <div className="absolute h-36 w-36 rounded-full border border-amber-400/20 animate-ping [animation-duration:2.8s]" />
          <div className="absolute h-28 w-28 rounded-full border border-cyan-300/20" />
          <div className="relative rounded-[2rem] border border-white/10 bg-slate-950/80 p-4 shadow-[0_0_55px_rgba(245,158,11,.15)]">
            <DrishyamLogo size="xl" showText={false} />
          </div>
        </div>

        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.32em] text-amber-300/90">
          <Sparkles className="h-3.5 w-3.5" />
          Made for stories
        </div>
        <h1 className="mt-3 font-brand text-3xl font-black tracking-[-.055em] text-white sm:text-4xl">DRISHYAM</h1>
        <p className="mt-2 text-[10px] font-semibold uppercase tracking-[.22em] text-slate-400">India's video & creator universe</p>

        <div className="mt-9 w-full">
          <div className="mb-2 flex items-center justify-between text-[9px] font-semibold uppercase tracking-[.18em] text-slate-500">
            <span>Preparing your experience</span>
            <span className="text-amber-300">Loading</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-amber-500 via-orange-400 to-cyan-300 shadow-[0_0_18px_rgba(245,158,11,.45)] animate-[progress_1.35s_ease-in-out_infinite]" />
          </div>
        </div>
      </div>
      <p className="absolute bottom-7 text-[9px] font-medium tracking-[.25em] text-slate-600">DISCOVER · CREATE · CONNECT</p>
    </div>
  );
};
