import React from 'react';

interface DrishyamLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
  onClick?: () => void;
}

export const DrishyamLogo: React.FC<DrishyamLogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
  onClick
}) => {
  const sizeMap = {
    sm: { icon: 'w-8 h-8', text: 'text-base' },
    md: { icon: 'w-10 h-10', text: 'text-xl' },
    lg: { icon: 'w-12 h-12', text: 'text-2xl' },
    xl: { icon: 'w-20 h-20', text: 'text-4xl' }
  };
  const currentSize = sizeMap[size];

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 select-none ${onClick ? 'cursor-pointer group' : ''} ${className}`}
      role={onClick ? 'button' : 'img'}
      aria-label="DRISHYAM Bharat"
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onClick();
        }
      } : undefined}
    >
      <div className={`relative ${currentSize.icon} shrink-0 flex items-center justify-center rounded-[30%] bg-slate-950/80 ring-1 ring-white/10 brand-glow overflow-hidden`}>
        <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 via-transparent to-cyan-400/15" />
        <svg viewBox="0 0 100 100" className="relative w-[88%] h-[88%] drop-shadow-[0_3px_12px_rgba(245,158,11,0.28)]" aria-hidden="true">
          <defs>
            <linearGradient id="drishyam-mark-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="48%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
            <linearGradient id="drishyam-mark-cyan" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#60A5FA" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="44" fill="none" stroke="url(#drishyam-mark-gold)" strokeWidth="5.5" />
          <circle cx="50" cy="50" r="35" fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1.5" strokeDasharray="3 5" />
          <path d="M50 13 L72 34 L57 48 Z" fill="url(#drishyam-mark-gold)" />
          <path d="M87 50 L66 72 L52 57 Z" fill="url(#drishyam-mark-gold)" opacity=".92" />
          <path d="M50 87 L28 66 L43 52 Z" fill="url(#drishyam-mark-gold)" />
          <path d="M13 50 L34 28 L48 43 Z" fill="url(#drishyam-mark-gold)" opacity=".92" />
          <circle cx="50" cy="50" r="18" fill="#0B1220" stroke="url(#drishyam-mark-cyan)" strokeWidth="3" />
          <path d="M46 40 L46 60 L62 50 Z" fill="#F8FAFC" />
          <circle cx="72" cy="23" r="3" fill="#FDE68A" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-none gap-1">
          <div className="flex items-baseline gap-1.5">
            <span className={`font-brand font-extrabold tracking-[-0.055em] text-white ${currentSize.text}`}>DRISHYAM</span>
            <span className="text-[9px] sm:text-[10px] font-extrabold tracking-[.19em] text-amber-400">BHARAT</span>
          </div>
          <span className="text-[8px] sm:text-[9px] font-semibold tracking-[.2em] uppercase text-slate-500">A world of stories</span>
        </div>
      )}
    </div>
  );
};
