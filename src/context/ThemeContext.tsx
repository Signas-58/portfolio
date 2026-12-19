'use client';

import React, { createContext, useContext, useState, useEffect, useSyncExternalStore } from 'react';

interface ThemeContextType {
  isRecruiterMode: boolean;
  toggleRecruiterMode: () => void;
  isCVModalOpen: boolean;
  setIsCVModalOpen: (open: boolean) => void;
  isSwarmEnabled: boolean;
  toggleSwarm: () => void;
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

  return (
    <ThemeContext.Provider
      value={{
        isRecruiterMode: mounted ? isRecruiterMode : false,
        toggleRecruiterMode,
        isCVModalOpen,
        setIsCVModalOpen,
        isSwarmEnabled: mounted ? isSwarmEnabled : true,
        toggleSwarm,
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
