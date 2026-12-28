'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import CloneCardGrid from './CloneCardGrid';
import {
  Shield,
  Cpu,
  Terminal,
  ArrowRight,
  Download,
  CheckCircle2,
  MapPin,
  Building2,
  GraduationCap,
  Layers,
} from 'lucide-react';

export default function Hero() {
  const { isRecruiterMode, setIsCVModalOpen } = useTheme();

  const roleCards = [
    {
      title: 'Autonomous Core',
      sub: 'FRIDAY Voice Engine, Whisper STT & Intent Pipelines',
      tag: 'AI_AGENT',
      icon: Cpu,
    },
    {
      title: 'Enterprise Digital Ops',
      sub: 'Metbank Channels, POS Terminals & Kubernetes Uptime',
      tag: 'FIN_INFRA',
      icon: Terminal,
    },
    {
      title: 'Resilient Offline Systems',
      sub: 'DzidzaAI PWA Sync & Defensive Security Labs',
      tag: 'SYS_ARCH',
      icon: Shield,
    },
  ];

  const credentialPills = [
    { label: 'BCom Info Systems (MSU)', icon: GraduationCap },
    { label: 'Metbank Digital Banking', icon: Building2 },
    { label: 'FRIDAY AI & Offline-First', icon: Layers },
    { label: 'Harare / Gweru, ZW', icon: MapPin },
  ];

  return (
    <section className="relative min-h-[92vh] flex items-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-x-clip">
      {/* Subtle Ambient Radial Glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div
          className={`w-[620px] h-[620px] rounded-full blur-[160px] transition-all duration-500 ${
            isRecruiterMode ? 'bg-blue-400/20 opacity-60' : 'bg-red-600/12 opacity-60'
          }`}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Massive Outlined Editorial Display Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden mb-[-1.25rem] sm:mb-[-2.5rem] lg:mb-[-3.25rem]"
        >
          <p className="editorial-outline-text font-black tracking-[-0.04em] leading-none text-[17vw] sm:text-[13vw] lg:text-[11rem] uppercase whitespace-nowrap">
            PORTFOLIO
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline, Bio & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status Pill */}
            <div
              className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-[11px] font-mono border ${
                isRecruiterMode
                  ? 'bg-blue-50/90 border-blue-200 text-blue-700 font-semibold'
                  : 'bg-[#0A0A0A] border-white/10 text-zinc-300'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full animate-pulse ${
                  isRecruiterMode ? 'bg-emerald-500' : 'bg-red-500'
                }`}
              />
              <span className="tracking-wider uppercase">
                {isRecruiterMode
                  ? 'Candidate Profile // Open to ICT & Systems Roles'
                  : 'SYSTEM BRIEFING // INFORMATION SYSTEMS & AI'}
              </span>
            </div>

            {/* Greeting + Name */}
            <div className="space-y-2">
              <p
                className={`font-serif italic text-2xl sm:text-3xl tracking-tight ${
                  isRecruiterMode ? 'text-blue-700' : 'text-red-400'
                }`}
              >
                Hello, I&apos;m
              </p>
              <h1
                data-agent-target="hero-headline"
                className={`text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.02] ${
                  isRecruiterMode ? 'text-slate-900' : 'text-[#F8FAFC]'
                }`}
              >
                Tsakane Sithole
                <span className={isRecruiterMode ? 'text-blue-600' : 'text-red-500'}>.</span>
              </h1>
            </div>

            {/* Architectural Narrative */}
            <p
              className={`max-w-2xl text-base sm:text-lg leading-relaxed ${
                isRecruiterMode ? 'text-slate-700' : 'text-zinc-400'
              }`}
            >
              BCom Honours in Information Systems graduate from{' '}
              <strong className={isRecruiterMode ? 'text-slate-900 font-semibold' : 'text-zinc-100 font-semibold'}>
                Midlands State University
              </strong>{' '}
              with enterprise digital banking and merchant services operations experience at{' '}
              <strong className={isRecruiterMode ? 'text-slate-900 font-semibold' : 'text-zinc-100 font-semibold'}>
                Metbank
              </strong>
              . Designing resilient IT infrastructure, data analytics pipelines, and autonomous AI systems.
            </p>

            {/* Credential Tags */}
            <div data-agent-target="hero-tags" className="flex flex-wrap gap-2 pt-1">
              {credentialPills.map((pill) => {
                const Icon = pill.icon;
                return (
                  <span
                    key={pill.label}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border ${
                      isRecruiterMode
                        ? 'bg-white/90 border-blue-200/80 text-slate-800 shadow-xs'
                        : 'bg-[#0A0A0A] border-white/10 text-zinc-300'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isRecruiterMode ? 'text-blue-600' : 'text-red-500'}`} />
                    <span>{pill.label}</span>
                  </span>
                );
              })}
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className={`px-6 py-3 rounded-xl text-xs sm:text-sm font-mono font-semibold tracking-wide flex items-center gap-2 transition-all duration-200 ${
                  isRecruiterMode
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md'
                    : 'btn-cyber-primary'
                }`}
              >
                <span>Explore Architecture</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className={`px-6 py-3 rounded-xl text-xs sm:text-sm font-mono font-medium border transition-colors ${
                  isRecruiterMode
                    ? 'bg-white hover:bg-blue-50 text-slate-900 border-blue-200 shadow-xs'
                    : 'bg-[#0A0A0A] hover:border-red-500/60 text-zinc-100 border-white/15'
                }`}
              >
                <span>Contact</span>
              </a>

              <a
                href="/Tsakane_Sithole_CV.pdf"
                download="Stanford_Tsakane_Sithole_CV.pdf"
                className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-mono font-medium flex items-center gap-2 border transition-colors ${
                  isRecruiterMode
                    ? 'bg-white/80 hover:bg-blue-50 text-slate-800 border-blue-200/80'
                    : 'bg-transparent hover:bg-white/5 text-zinc-300 border-white/10'
                }`}
              >
                <Download className={`w-4 h-4 ${isRecruiterMode ? 'text-blue-600' : 'text-red-400'}`} />
                <span>Download CV</span>
              </a>

              <button
                onClick={() => setIsCVModalOpen(true)}
                className={`px-3 py-3 rounded-xl text-xs sm:text-sm font-mono transition-colors ${
                  isRecruiterMode
                    ? 'text-blue-700 hover:text-blue-800 font-semibold'
                    : 'text-red-400 hover:text-red-300'
                }`}
              >
                Preview Online →
              </button>
            </div>

            {/* Bottom Checkpoint Strip */}
            <div
              className={`pt-6 border-t flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-mono ${
                isRecruiterMode ? 'border-blue-200/80 text-slate-700' : 'border-white/10 text-zinc-500'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className={`w-3.5 h-3.5 ${isRecruiterMode ? 'text-blue-600' : 'text-red-500'}`} />
                <span>6+ Systems &amp; Case Studies</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className={`w-3.5 h-3.5 ${isRecruiterMode ? 'text-blue-600' : 'text-red-500'}`} />
                <span>Metbank Production Ops</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className={`w-3.5 h-3.5 ${isRecruiterMode ? 'text-blue-600' : 'text-red-500'}`} />
                <span>tsakane.co.zw Verified</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: Photo-Ready Editorial System Identity Card + Floating Modules */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Primary Identity Frame (Drop-in ready for public/portrait.jpg if added later) */}
            <div
              data-agent-target="hero-identity"
              className={`editorial-hover-card relative rounded-2xl border p-6 overflow-hidden transition-all duration-300 ${
                isRecruiterMode
                  ? 'bg-white/95 border-blue-200/80 shadow-md'
                  : 'bg-[#0A0A0A] border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.85)]'
              }`}
            >
              <div
                className={`h-1 w-full absolute top-0 left-0 ${
                  isRecruiterMode
                    ? 'bg-gradient-to-r from-blue-600 to-sky-400'
                    : 'bg-gradient-to-r from-red-600 via-red-500 to-transparent'
                }`}
              />

              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest mb-5">
                <span className={isRecruiterMode ? 'text-blue-700 font-bold' : 'text-red-400'}>
                  ID // STANFORD_TSAKANE
                </span>
                <span className={isRecruiterMode ? 'text-slate-500' : 'text-zinc-500'}>
                  NODE_ZW_01
                </span>
              </div>

              {/* Stylized Monogram / System Node Core */}
              <div
                className={`relative rounded-xl border p-6 mb-5 flex items-center justify-between gap-4 ${
                  isRecruiterMode
                    ? 'bg-blue-50/70 border-blue-200/70'
                    : 'bg-[#050505] border-white/10'
                }`}
              >
                <div className="space-y-1.5">
                  <span
                    className={`inline-block text-[10px] font-mono px-2 py-0.5 rounded border ${
                      isRecruiterMode
                        ? 'bg-white border-blue-200 text-blue-700 font-semibold'
                        : 'bg-red-500/10 border-red-500/30 text-red-400'
                    }`}
                  >
                    SYSTEM ARCHITECT
                  </span>
                  <h2
                    className={`text-xl font-bold tracking-tight ${
                      isRecruiterMode ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    Tsakane Sithole
                  </h2>
                  <p className={`text-xs font-mono ${isRecruiterMode ? 'text-slate-600' : 'text-zinc-400'}`}>
                    Info Systems • AI • Digital Banking
                  </p>
                </div>

                <div
                  className={`w-20 h-20 rounded-xl flex-shrink-0 flex flex-col items-center justify-center font-mono border ${
                    isRecruiterMode
                      ? 'bg-blue-600 border-blue-700 text-white shadow-sm'
                      : 'bg-gradient-to-br from-red-600/20 to-[#0A0A0A] border-red-500/50 text-red-400'
                  }`}
                >
                  <span className="text-2xl font-black tracking-tighter">TS</span>
                  <span className="text-[9px] tracking-widest opacity-80">OS v2.5</span>
                </div>
              </div>

              {/* Quick Architectural Stats */}
              <div className="grid grid-cols-3 gap-2.5 text-center font-mono">
                <div
                  className={`p-2.5 rounded-lg border ${
                    isRecruiterMode
                      ? 'bg-slate-50 border-slate-200'
                      : 'bg-[#050505] border-white/10'
                  }`}
                >
                  <span className={`block text-sm font-bold ${isRecruiterMode ? 'text-blue-700' : 'text-red-400'}`}>
                    2021–25
                  </span>
                  <span className={`text-[10px] ${isRecruiterMode ? 'text-slate-600' : 'text-zinc-500'}`}>
                    MSU Hons
                  </span>
                </div>
                <div
                  className={`p-2.5 rounded-lg border ${
                    isRecruiterMode
                      ? 'bg-slate-50 border-slate-200'
                      : 'bg-[#050505] border-white/10'
                  }`}
                >
                  <span className={`block text-sm font-bold ${isRecruiterMode ? 'text-blue-700' : 'text-red-400'}`}>
                    12 Mos
                  </span>
                  <span className={`text-[10px] ${isRecruiterMode ? 'text-slate-600' : 'text-zinc-500'}`}>
                    Metbank
                  </span>
                </div>
                <div
                  className={`p-2.5 rounded-lg border ${
                    isRecruiterMode
                      ? 'bg-slate-50 border-slate-200'
                      : 'bg-[#050505] border-white/10'
                  }`}
                >
                  <span className={`block text-sm font-bold ${isRecruiterMode ? 'text-blue-700' : 'text-red-400'}`}>
                    &lt;1.2s
                  </span>
                  <span className={`text-[10px] ${isRecruiterMode ? 'text-slate-600' : 'text-zinc-500'}`}>
                    FRIDAY AI
                  </span>
                </div>
              </div>
            </div>

            {/* Stacked Floating Telemetry Role Cards */}
            <CloneCardGrid
              sourcePreview={{
                badge: roleCards[0].tag,
                title: roleCards[0].title,
                subtitle: roleCards[0].sub,
              }}
              className="space-y-2.5"
              compact
            >
              {roleCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className={`editorial-hover-card p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all duration-200 ${
                      isRecruiterMode
                        ? 'bg-white/90 border-blue-200/70 hover:border-blue-400 shadow-xs'
                        : 'bg-[#0A0A0A] border-white/10 hover:border-red-500/40'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`p-2 rounded-lg flex-shrink-0 ${
                          isRecruiterMode
                            ? 'bg-blue-50 text-blue-600'
                            : 'bg-red-500/10 border border-red-500/20 text-red-400'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className={`text-xs font-bold truncate ${isRecruiterMode ? 'text-slate-900' : 'text-zinc-100'}`}>
                          {card.title}
                        </p>
                        <p className={`text-[11px] truncate ${isRecruiterMode ? 'text-slate-600' : 'text-zinc-400'}`}>
                          {card.sub}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded border flex-shrink-0 ${
                        isRecruiterMode
                          ? 'bg-blue-50 border-blue-200 text-blue-700 font-semibold'
                          : 'bg-[#050505] border-white/10 text-red-400'
                      }`}
                    >
                      {card.tag}
                    </span>
                  </div>
                );
              })}
            </CloneCardGrid>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
