import React from 'react';
import {
  Home, Smartphone, Compass, Clock, Bookmark, Sparkles, Settings, Shield
} from 'lucide-react';
import { UserProfile } from '../../types';

interface DesktopSidebarProps {
  currentTab: 'home' | 'shorts' | 'explore' | 'profile' | 'studio';
  onSelectTab: (tab: 'home' | 'shorts' | 'explore' | 'profile' | 'studio') => void;
  onOpenSettings: () => void;
  onOpenAdmin: () => void;
  user: UserProfile;
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  currentTab, onSelectTab, onOpenSettings, onOpenAdmin, user
}) => {
  const navItem = (active: boolean) => `group flex w-full items-center gap-3.5 rounded-2xl px-3.5 py-3 text-xs font-semibold transition-all active:scale-[.98] ${active ? 'border border-amber-300/20 bg-gradient-to-r from-amber-400/15 to-orange-400/5 text-amber-200 shadow-[inset_3px_0_0_#fbbf24]' : 'border border-transparent text-slate-400 hover:border-white/5 hover:bg-white/[.045] hover:text-white'}`;

  return (
    <aside className="glass-nav sticky top-[4.1rem] hidden h-[calc(100vh-4.1rem)] w-[248px] shrink-0 flex-col space-y-6 overflow-y-auto border-r border-y-0 border-l-0 p-4 lg:flex">
      <div className="space-y-1.5">
        <p className="mb-2 px-3 text-[9px] font-extrabold uppercase tracking-[.22em] text-slate-600">Discover</p>
        <button onClick={() => onSelectTab('home')} className={navItem(currentTab === 'home')}><Home className="h-[17px] w-[17px]" /><span>Home Feed</span></button>
        <button onClick={() => onSelectTab('shorts')} className={navItem(currentTab === 'shorts')}><Smartphone className="h-[17px] w-[17px]" /><span>DRISHYAM Shorts</span><span className="ml-auto rounded-md bg-rose-400/10 px-1.5 py-1 text-[8px] font-black uppercase tracking-wider text-rose-300">New</span></button>
        <button onClick={() => onSelectTab('explore')} className={navItem(currentTab === 'explore')}><Compass className="h-[17px] w-[17px]" /><span>Explore Hubs</span></button>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="space-y-1.5">
        <p className="mb-2 px-3 text-[9px] font-extrabold uppercase tracking-[.22em] text-slate-600">Your space</p>
        <button onClick={() => onSelectTab('profile')} className={navItem(currentTab === 'profile')}>
          <img src={user.avatar} alt="" className="h-5 w-5 shrink-0 rounded-full object-cover ring-1 ring-white/20" referrerPolicy="no-referrer" />
          <span>Your Channel</span>
        </button>
        <button onClick={() => onSelectTab('profile')} className={navItem(false)}><Clock className="h-[17px] w-[17px] text-slate-500" /><span>Watch History</span></button>
        <button onClick={() => onSelectTab('profile')} className={navItem(false)}><Bookmark className="h-[17px] w-[17px] text-slate-500" /><span>Saved & Watch Later</span></button>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="space-y-1.5">
        <p className="mb-2 px-3 text-[9px] font-extrabold uppercase tracking-[.22em] text-slate-600">Creator tools</p>
        <button onClick={() => onSelectTab('studio')} className={navItem(currentTab === 'studio')}><Sparkles className="h-[17px] w-[17px] text-amber-300" /><span>Creator Studio</span></button>
        <button onClick={onOpenAdmin} className="flex w-full items-center gap-3.5 rounded-2xl border border-transparent px-3.5 py-3 text-xs font-semibold text-rose-300/80 transition hover:border-rose-300/10 hover:bg-rose-400/[.06] hover:text-rose-200 active:scale-[.98]"><Shield className="h-[17px] w-[17px]" /><span>Trust & Moderation</span></button>
        <button onClick={onOpenSettings} className={navItem(false)}><Settings className="h-[17px] w-[17px] text-slate-500" /><span>Settings</span></button>
      </div>

      <div className="mt-auto rounded-2xl border border-white/[.07] bg-white/[.025] p-3">
        <p className="text-[10px] font-extrabold tracking-wide text-slate-300">DRISHYAM BHARAT</p>
        <p className="mt-1 text-[9px] leading-relaxed text-slate-600">A world of stories, made for everyone.</p>
        <p className="mt-3 text-[9px] text-slate-700">© 2026 DRISHYAM</p>
      </div>
    </aside>
  );
};
