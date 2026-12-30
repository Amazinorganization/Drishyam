import React, { useEffect, useState } from 'react';
import { DrishyamLogo } from './DrishyamLogo';

interface SplashExperienceProps {
  onComplete: () => void;
  minDurationMs?: number;
}

export const SplashExperience: React.FC<SplashExperienceProps> = ({
  onComplete,
  minDurationMs = 900
}) => {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setFading(true);
      window.setTimeout(onComplete, 220);
    }, minDurationMs);
    return () => window.clearTimeout(timer);
  }, [minDurationMs, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[var(--app-bg)] transition-opacity duration-300 ${fading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      aria-label="Drishyam"
      role="status"
    >
      <DrishyamLogo size="xl" showText={false} className="brand-glow" />
    </div>
  );
};
