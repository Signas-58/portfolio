'use client';

import React, { createContext, useContext, useState, useEffect, useSyncExternalStore } from 'react';

interface ThemeContextType {
  isRecruiterMode: boolean;
  toggleRecruiterMode: () => void;
  isCVModalOpen: boolean;
  setIsCVModalOpen: (open: boolean) => void;
  isSwarmEnabled: boolean;
  toggleSwarm: () => void;
  introReplayCount: number;
  triggerIntroReplay: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const emptySubscribe = () => () => { };

function subscribeThemeStorage(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener('tsakane-theme-change', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('tsakane-theme-change', callback);
  };
}

function getThemeSnapshot(): boolean {
  return localStorage.getItem('tsakane_recruiter_mode') === 'true';
}

function getSwarmSnapshot(): boolean {
  return localStorage.getItem('tsakane_swarm_enabled') !== 'false';
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const isRecruiterMode = useSyncExternalStore(
    subscribeThemeStorage,
    getThemeSnapshot,
    () => false
  );
  const isSwarmEnabled = useSyncExternalStore(
    subscribeThemeStorage,
    getSwarmSnapshot,
    () => true
  );
  const [isCVModalOpen, setIsCVModalOpen] = useState<boolean>(false);
  const [introReplayCount, setIntroReplayCount] = useState<number>(0);

  useEffect(() => {
    if (!mounted) return;
    if (isRecruiterMode) {
      document.documentElement.classList.add('theme-recruiter');
      document.body.classList.add('theme-recruiter');
    } else {
      document.documentElement.classList.remove('theme-recruiter');
      document.body.classList.remove('theme-recruiter');
    }
  }, [isRecruiterMode, mounted]);

  useEffect(() => {
    if (!mounted) return;
    const handlePointerMove = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      let card = target?.closest<HTMLElement>('.editorial-hover-card') ?? null;
      while (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--glow-x', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--glow-y', `${(e.clientY - rect.top).toFixed(1)}px`);
        card = card.parentElement?.closest<HTMLElement>('.editorial-hover-card') ?? null;
      }
    };
    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => document.removeEventListener('pointermove', handlePointerMove);
  }, [mounted]);

  const toggleRecruiterMode = () => {
    const next = !isRecruiterMode;
    localStorage.setItem('tsakane_recruiter_mode', String(next));
    window.dispatchEvent(new Event('tsakane-theme-change'));
  };

  const toggleSwarm = () => {
    const next = !isSwarmEnabled;
    localStorage.setItem('tsakane_swarm_enabled', String(next));
    window.dispatchEvent(new Event('tsakane-theme-change'));
  };

  const triggerIntroReplay = () => {
    try {
      sessionStorage.removeItem('tsakane_intro_seen');
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
    if (!isSwarmEnabled) {
      localStorage.setItem('tsakane_swarm_enabled', 'true');
      window.dispatchEvent(new Event('tsakane-theme-change'));
    }
    setIntroReplayCount((count) => count + 1);
  };

  return (
    <ThemeContext.Provider
      value={{
        isRecruiterMode: mounted ? isRecruiterMode : false,
        toggleRecruiterMode,
        isCVModalOpen,
        setIsCVModalOpen,
        isSwarmEnabled: mounted ? isSwarmEnabled : true,
        toggleSwarm,
        introReplayCount,
        triggerIntroReplay,
      }}
    >
      <div
        className={`min-h-screen transition-colors duration-300 ${
          isRecruiterMode && mounted
            ? 'theme-recruiter bg-[#f0f4f9] text-slate-900'
            : `theme-cyber bg-[#050505] text-[#F8FAFC]${isSwarmEnabled && mounted ? ' swarm-active' : ''}`
        }`}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
