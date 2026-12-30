import React, { useState } from 'react';
import {
  Search, Bell, Plus, Moon, Sun, Shield, Settings, Sparkles
} from 'lucide-react';
import { DrishyamLogo } from '../brand/DrishyamLogo';
import { PWAInstallButton } from '../common/PWAInstallButton';
import { UserProfile, ThemeMode } from '../../types';

interface TopBarProps {
  user: UserProfile;
  unreadNotificationsCount: number;
  onOpenNotifications: () => void;
  onOpenCreate: () => void;
  onOpenSearch: () => void;
  onOpenProfile: () => void;
  onOpenSettings: () => void;
  onOpenAdmin: () => void;
  onOpenStudio: () => void;
  onLogoClick: () => void;
  currentTheme: ThemeMode;
  onToggleTheme: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  user, unreadNotificationsCount, onOpenNotifications, onOpenCreate,
  onOpenSearch, onOpenProfile, onOpenSettings, onOpenAdmin, onOpenStudio,
  onLogoClick, currentTheme, onToggleTheme
}) => {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const iconButton = "relative flex min-h-10 min-w-10 items-center justify-center rounded-xl text-slate-300 glass-button hover:text-white active:scale-95";

  return (
    <header className="glass-nav sticky top-0 z-30 w-full border-b px-3 py-2.5 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4">
        <DrishyamLogo size="md" onClick={onLogoClick} />

        <div className="mx-2 hidden max-w-xl flex-1 sm:block">
          <button onClick={onOpenSearch} className="glass-button flex w-full items-center justify-between rounded-2xl px-4 py-2.5 text-xs text-slate-400 hover:text-white">
            <span className="flex items-center gap-2.5">
              <Search className="h-4 w-4 text-amber-400" />
              <span>Search videos, Shorts, creators and topics...</span>
            </span>
            <kbd className="hidden rounded-lg border border-white/10 bg-white/5 px-2 py-1 font-mono text-[9px] text-slate-500 md:inline-block">⌘ K</kbd>
          </button>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button onClick={onOpenSearch} aria-label="Search" title="Search" className={`sm:hidden ${iconButton}`}>
            <Search className="h-[18px] w-[18px]" />
          </button>

          <div className="hidden md:block"><PWAInstallButton compact /></div>

          <button onClick={onOpenCreate} title="Create content" className="hidden items-center gap-2 rounded-xl border border-amber-300/25 bg-gradient-to-br from-amber-300 to-amber-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 shadow-[0_5px_22px_rgba(245,158,11,.18)] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(245,158,11,.25)] active:scale-95 sm:flex">
            <Plus className="h-4 w-4 stroke-[2.8]" /> Create
          </button>

          <button onClick={onToggleTheme} aria-label="Toggle theme" title={`Current theme: ${currentTheme}`} className={iconButton}>
            {currentTheme === 'dark' ? <Sun className="h-[18px] w-[18px] text-amber-300" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>

          <button onClick={onOpenNotifications} aria-label="Notifications" title="Notifications" className={iconButton}>
            <Bell className="h-[18px] w-[18px]" />
            {unreadNotificationsCount > 0 && <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full border-2 border-[#0b1220] bg-amber-400 px-1 text-[9px] font-black text-slate-950">{unreadNotificationsCount > 99 ? '99+' : unreadNotificationsCount}</span>}
          </button>

          <div className="relative">
            <button onClick={() => setProfileMenuOpen(!profileMenuOpen)} aria-label="User menu" aria-expanded={profileMenuOpen} className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 p-1 transition hover:border-amber-400/50 hover:bg-white/10 active:scale-95">
              <img src={user.avatar} alt={user.name} className="h-full w-full rounded-lg object-cover" referrerPolicy="no-referrer" />
            </button>

            {profileMenuOpen && (
              <>
                <button aria-label="Close profile menu" className="fixed inset-0 z-40 cursor-default" onClick={() => setProfileMenuOpen(false)} />
                <div className="glass-panel absolute right-0 top-12 z-50 w-60 space-y-1 rounded-2xl p-2 text-xs text-slate-200">
                  <button onClick={() => { setProfileMenuOpen(false); onOpenProfile(); }} className="w-full rounded-xl border-b border-white/10 px-3 py-3 text-left hover:bg-white/5">
                    <p className="truncate font-bold text-white">{user.name}</p>
                    <p className="mt-1 truncate font-mono text-[10px] text-slate-400">@{user.username}</p>
                    <span className="mt-2 inline-flex text-[9px] font-bold uppercase tracking-wider text-amber-300">View your channel →</span>
                  </button>
                  <button onClick={() => { setProfileMenuOpen(false); onOpenStudio(); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left font-semibold text-amber-300 hover:bg-amber-400/10">
                    <Sparkles className="h-4 w-4" /> Creator Studio
                  </button>
                  <button onClick={() => { setProfileMenuOpen(false); onOpenAdmin(); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-rose-300 hover:bg-rose-400/10">
                    <Shield className="h-4 w-4" /> Admin Moderation
                  </button>
                  <button onClick={() => { setProfileMenuOpen(false); onOpenSettings(); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-white/5">
                    <Settings className="h-4 w-4 text-slate-400" /> Settings
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
