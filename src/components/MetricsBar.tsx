'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { GraduationCap, Building2, Layers, Compass } from 'lucide-react';

export default function MetricsBar() {
  const { isRecruiterMode } = useTheme();

  const metrics = [
    {
      icon: GraduationCap,
      label: 'Academic Qualification',
      value: 'BCom Honours',
      sub: 'Information Systems, MSU (2021–2025)',
    },
    {
      icon: Building2,
      label: 'Industry Experience',
      value: 'Metbank Limited',
      sub: 'Digital Banking (Feb 2024–Jan 2025)',
    },
    {
      icon: Layers,
      label: 'Engineering Focus',
      value: '6+ Systems & Labs',
      sub: 'AI, Offline-First & Security',
    },
    {
      icon: Compass,
      label: 'Career Readiness',
      value: 'ICT & Systems Roles',
      sub: 'Graduate Trainee / Analyst',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2 mb-16 relative z-20">
      <div
        data-agent-target="metrics-bar"
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-2xl border backdrop-blur-xl transition-all duration-300 ${
          isRecruiterMode
            ? 'bg-white/90 border-blue-200/70 shadow-sm text-slate-800'
            : 'bg-[#0A0A0A] border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.6)]'
        }`}
      >
        {metrics.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`editorial-hover-card p-4 rounded-xl flex items-center gap-4 border border-transparent transition-all duration-200 ${
                isRecruiterMode
                  ? 'hover:bg-blue-50/50'
                  : 'hover:bg-white/[0.03] hover:border-red-500/30'
              }`}
            >
              <div
                className={`p-3 rounded-lg flex-shrink-0 ${
                  isRecruiterMode
                    ? 'bg-blue-50 text-blue-600'
                    : 'bg-red-500/10 border border-red-500/25 text-red-400'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p
                  className={`text-[11px] font-mono uppercase tracking-wider ${
                    isRecruiterMode ? 'text-blue-700 font-semibold' : 'text-zinc-400'
                  }`}
                >
                  {item.label}
                </p>
                <h4
                  className={`text-base sm:text-lg font-bold tracking-tight ${
                    isRecruiterMode ? 'text-slate-900' : 'text-[#F8FAFC]'
                  }`}
                >
                  {item.value}
                </h4>
                <p
                  className={`text-xs ${
                    isRecruiterMode ? 'text-slate-600' : 'text-zinc-400'
                  }`}
                >
                  {item.sub}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
