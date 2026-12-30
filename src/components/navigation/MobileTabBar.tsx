import React from 'react';
import { Home, Compass, Plus, Smartphone } from 'lucide-react';

interface MobileTabBarProps {
  currentTab: 'home' | 'shorts' | 'explore' | 'profile';
  onSelectTab: (tab: 'home' | 'shorts' | 'explore' | 'profile') => void;
  onOpenCreate: () => void;
  userAvatar: string;
}

export const MobileTabBar: React.FC<MobileTabBarProps> = ({
  currentTab, onSelectTab, onOpenCreate, userAvatar
}) => {
  const tabClass = (active: boolean) => `flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-2xl px-1 transition-all active:scale-95 ${active ? 'text-amber-300' : 'text-slate-500 hover:text-slate-200'}`;
  const iconClass = (active: boolean) => `h-[19px] w-[19px] ${active ? 'stroke-[2.6]' : 'stroke-[1.8]'}`;

  return (
    <nav className="glass-nav fixed inset-x-2 bottom-2 z-40 rounded-[1.6rem] border px-2 pb-safe sm:hidden" role="navigation" aria-label="Mobile Navigation">
      <div className="grid h-[68px] grid-cols-5 items-center gap-1">
        <button id="homeBtn" onClick={() => onSelectTab('home')} className={tabClass(currentTab === 'home')} aria-label="Home" aria-current={currentTab === 'home' ? 'page' : undefined}>
          <Home className={iconClass(currentTab === 'home')} />
          <span className="text-[9px] font-bold tracking-wide">Home</span>
        </button>

        <button onClick={() => onSelectTab('shorts')} className={tabClass(currentTab === 'shorts')} aria-label="Shorts" aria-current={currentTab === 'shorts' ? 'page' : undefined}>
          <Smartphone className={iconClass(currentTab === 'shorts')} />
          <span className="text-[9px] font-bold tracking-wide">Shorts</span>
        </button>

        <div className="flex items-center justify-center">
          <button onClick={onOpenCreate} aria-label="Create content" className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-200/40 bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 text-slate-950 shadow-[0_7px_25px_rgba(245,158,11,.28)] transition hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(245,158,11,.38)] active:scale-90">
            <Plus className="h-6 w-6 stroke-[2.8] transition-transform group-hover:rotate-90" />
          </button>
        </div>

        <button id="searchBtn" onClick={() => onSelectTab('explore')} className={tabClass(currentTab === 'explore')} aria-label="Explore and Search" aria-current={currentTab === 'explore' ? 'page' : undefined}>
          <Compass className={iconClass(currentTab === 'explore')} />
          <span className="text-[9px] font-bold tracking-wide">Explore</span>
        </button>

        <button id="profileBtn" onClick={() => onSelectTab('profile')} className={tabClass(currentTab === 'profile')} aria-label="Profile" aria-current={currentTab === 'profile' ? 'page' : undefined}>
          <img src={userAvatar} alt="" className={`h-[21px] w-[21px] rounded-full object-cover ring-2 ${currentTab === 'profile' ? 'ring-amber-400' : 'ring-white/15'}`} referrerPolicy="no-referrer" />
          <span className="text-[9px] font-bold tracking-wide">You</span>
        </button>
      </div>
    </nav>
  );
};
