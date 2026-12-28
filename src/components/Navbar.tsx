'use client';

import React, { useState, useEffect } from 'react';
import { useTheme } from '@/context/ThemeContext';
import {
  Briefcase,
  FileText,
  Menu,
  X,
  MousePointerClick,
  RotateCcw,
} from 'lucide-react';

export default function Navbar() {
  const {
    isRecruiterMode,
    toggleRecruiterMode,
    setIsCVModalOpen,
    isSwarmEnabled,
    toggleSwarm,
    triggerIntroReplay,
  } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Architecture', href: '#projects' },
    { name: 'AI Lab', href: '#ai-lab' },
    { name: 'GitHub', href: '#github' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? isRecruiterMode
          ? 'bg-[#f0f4f9]/90 backdrop-blur-md border-b border-blue-200/60 shadow-sm'
          : 'bg-[#050505]/90 backdrop-blur-md border-b border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.75)]'
        : 'bg-transparent border-b border-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Status Badge */}
          <a href="#" className="flex items-center gap-3 group">
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center font-mono font-bold text-sm transition-all duration-300 ${isRecruiterMode
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-red-500/10 border border-red-500/60 text-red-500 group-hover:bg-red-600 group-hover:text-white group-hover:shadow-[0_0_15px_rgba(239,68,68,0.45)]'
                }`}
            >
              TS
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`font-mono text-sm tracking-widest font-semibold uppercase ${isRecruiterMode ? 'text-slate-900' : 'text-zinc-100'
                    }`}
                >
                  TSAKANE.OS
                </span>
                <span className="relative flex w-2 h-2" aria-hidden="true">
                  <span
                    className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping motion-reduce:hidden ${
                      isRecruiterMode ? 'bg-blue-600' : 'bg-red-500'
                    }`}
                  />
                  <span
                    className={`relative inline-flex rounded-full w-2 h-2 ${
                      isRecruiterMode ? 'bg-blue-600' : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]'
                    }`}
                  />
                </span>
              </div>
              <p
                className={`text-[10px] font-mono tracking-tight ${isRecruiterMode ? 'text-blue-700 font-bold' : 'text-red-400/80'
                  }`}
              >
                {isRecruiterMode ? 'RECRUITER REVIEW MODE' : 'SYS_ARCHITECT // ONLINE'}
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-xs font-mono uppercase tracking-wider transition-colors duration-200 ${isRecruiterMode
                  ? 'text-slate-800 hover:text-blue-600 font-semibold'
                  : 'text-zinc-400 hover:text-red-400'
                  }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Header Actions: Replay Intro, Swarm Toggle, Recruiter Toggle & CV Trigger */}
          <div className="hidden sm:flex items-center gap-2.5">
            {!isRecruiterMode && (
              <>
                <button
                  type="button"
                  onClick={triggerIntroReplay}
                  aria-label="Replay intro animation"
                  title="Replay intro"
                  className="hidden md:inline-flex items-center justify-center w-8 h-8 rounded-full border bg-[#0A0A0A] border-white/15 text-zinc-400 hover:border-red-500/60 hover:text-red-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={toggleSwarm}
                  aria-pressed={isSwarmEnabled}
                  className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all duration-200 border focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                    isSwarmEnabled
                      ? 'bg-red-500/10 border-red-500/40 text-red-400 hover:bg-red-500/20'
                      : 'bg-[#0A0A0A] border-white/15 text-zinc-400 hover:text-zinc-200'
                  }`}
                  title="Toggle Animated Agent Swarm Cursors"
                >
                  <MousePointerClick className="w-3.5 h-3.5" />
                  <span>{isSwarmEnabled ? 'Agents: ON' : 'Agents: OFF'}</span>
                </button>
              </>
            )}

            {/* Recruiter Mode Switch */}
            <button
              onClick={toggleRecruiterMode}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-300 border ${isRecruiterMode
                ? 'bg-blue-50 border-blue-300 text-blue-700 shadow-sm hover:bg-blue-100'
                : 'bg-[#0A0A0A] border-white/15 text-zinc-200 hover:border-red-500/60 hover:text-red-400'
                }`}
              title="Toggle Recruiter View / Light Mode"
            >
              <Briefcase className={`w-3.5 h-3.5 ${isRecruiterMode ? 'text-blue-600' : 'text-red-500'}`} />
              <span>{isRecruiterMode ? 'Recruiter View / Light Mode: ON' : 'Recruiter View / Light Mode'}</span>
            </button>

            {/* CV Modal Trigger */}
            <button
              onClick={() => setIsCVModalOpen(true)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-300 ${isRecruiterMode
                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                : 'btn-cyber-primary'
                }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View CV</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleRecruiterMode}
              className={`px-2.5 py-1.5 rounded-lg border text-xs font-mono ${isRecruiterMode
                ? 'border-blue-300 bg-blue-50 text-blue-700'
                : 'border-white/15 bg-[#0A0A0A] text-red-400'
                }`}
            >
              {isRecruiterMode ? 'Dark Mode' : 'Light Mode'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg border ${isRecruiterMode
                ? 'border-slate-300 text-slate-700 hover:bg-slate-100'
                : 'border-white/15 text-zinc-200 hover:border-red-500/50 hover:text-red-400'
                }`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div
          className={`sm:hidden border-b px-4 py-4 space-y-3 ${isRecruiterMode
            ? 'bg-white border-slate-200'
            : 'bg-[#0A0A0A] border-white/10'
            }`}
        >
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 px-3 rounded-md text-xs font-mono uppercase tracking-wider ${isRecruiterMode
                  ? 'text-slate-700 hover:bg-slate-100'
                  : 'text-zinc-300 hover:bg-red-500/10 hover:text-red-400'
                  }`}
              >
                {link.name}
              </a>
            ))}
            <div className={`pt-2 border-t flex flex-col gap-2 ${isRecruiterMode ? 'border-slate-200' : 'border-white/10'}`}>
              <button
                onClick={() => {
                  toggleRecruiterMode();
                  setMobileMenuOpen(false);
                }}
                className={`w-full py-2.5 rounded-lg text-xs font-mono font-medium flex items-center justify-center gap-2 border ${isRecruiterMode
                  ? 'bg-blue-50 border-blue-300 text-blue-700'
                  : 'bg-[#050505] border-white/15 text-zinc-200'
                  }`}
              >
                <Briefcase className="w-4 h-4" />
                <span>{isRecruiterMode ? 'Recruiter View / Light Mode: ON' : 'Recruiter View / Light Mode'}</span>
              </button>
              <button
                onClick={() => {
                  setIsCVModalOpen(true);
                  setMobileMenuOpen(false);
                }}
                className={`w-full py-2.5 rounded-lg text-xs font-mono font-medium flex items-center justify-center gap-2 text-white ${isRecruiterMode ? 'bg-blue-600' : 'bg-red-600 hover:bg-red-500'
                  }`}
              >
                <FileText className="w-4 h-4" />
                <span>View &amp; Download CV</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
