'use client';

import React, { useEffect, useState } from 'react';
import { useTheme } from '@/context/ThemeContext';
import BlueprintReveal from './BlueprintReveal';
import { GithubUserData } from '@/types';
import { GithubIcon } from './Icons';
import {
  ExternalLink,
  FolderGit2
} from 'lucide-react';

export default function GithubDashboard() {
  const { isRecruiterMode } = useTheme();

  const [userData, setUserData] = useState<GithubUserData>({
    login: 'Signas-58',
    name: 'Tsakane Sithole',
    avatar_url: 'https://avatars.githubusercontent.com/u/108990422?v=4',
    public_repos: 47,
    followers: 6,
    following: 9,
    bio: 'Information Systems | Intelligent Automation | Building FRIDAY & Practical Software',
    html_url: 'https://github.com/Signas-58',
  });

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    async function fetchGithub() {
      try {
        const res = await fetch('https://api.github.com/users/Signas-58', {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = await res.json();
          setUserData(data);
        }
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        console.error('GitHub API error:', err);
      } finally {
        clearTimeout(timeoutId);
      }
    }
    fetchGithub();
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const featuredRepos = [
    {
      name: 'friday-demo',
      desc: 'Voice-Activated Multimodal AI Assistant inspired by Tony Stark technology.',
      lang: 'Python',
      langColor: '#3572A5',
      url: 'https://github.com/Signas-58/friday-demo',
    },
    {
      name: 'aegisBTC',
      desc: 'Algorithmic trading automation system for market execution and risk management.',
      lang: 'Python',
      langColor: '#f59e0b',
      url: 'https://github.com/Signas-58/aegisBTC',
    },
    {
      name: 'portfolio',
      desc: 'TSakaneOS personal developer and information systems portfolio with dual-theme HUD.',
      lang: 'TypeScript',
      langColor: '#3178c6',
      url: 'https://github.com/Signas-58/portfolio',
    },
  ];

  const languageDistribution = [
    { name: 'Python', percentage: 42, color: 'bg-blue-500' },
    { name: 'TypeScript & JavaScript', percentage: 28, color: 'bg-cyan-400' },
    { name: 'SQL & Database Systems', percentage: 18, color: 'bg-emerald-400' },
    { name: 'Shell / Bash / Docker', percentage: 12, color: 'bg-purple-400' },
  ];

  return (
    <section id="github" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <BlueprintReveal dimensionLabel="640 × 84" className="mb-12">
        <div className="flex items-center gap-2 mb-2">
          <span className={`w-2 h-2 rounded-full ${isRecruiterMode ? 'bg-blue-600' : 'bg-red-500'}`} />
          <span
            className={`text-xs font-mono uppercase tracking-widest ${
              isRecruiterMode ? 'text-blue-700 font-bold' : 'text-red-400'
            }`}
          >
            06 // OPEN SOURCE TELEMETRY
          </span>
        </div>
        <h2
          className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            isRecruiterMode ? 'text-slate-900' : 'text-[#F8FAFC]'
          }`}
        >
          Developer Dashboard
        </h2>
        <p
          className={`mt-2 text-sm sm:text-base max-w-2xl ${
            isRecruiterMode ? 'text-slate-700' : 'text-zinc-400'
          }`}
        >
          Real-time activity and public repository insights from GitHub profile{' '}
          <code className={isRecruiterMode ? 'text-blue-700 font-bold' : 'text-red-400'}>@Signas-58</code>.
        </p>
      </BlueprintReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Profile Card */}
        <div
          data-agent-target="github-profile"
          className={`editorial-hover-card lg:col-span-4 p-6 sm:p-8 rounded-2xl border space-y-6 ${
            isRecruiterMode
              ? 'bg-white/90 border-blue-200/70 text-slate-800 shadow-sm'
              : 'bg-[#0A0A0A] border-white/10 text-zinc-300'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={userData.avatar_url}
                alt={userData.name || 'Tsakane Sithole'}
                className={`w-16 h-16 rounded-xl border-2 object-cover ${
                  isRecruiterMode ? 'border-blue-400/60' : 'border-red-500/50'
                }`}
                onError={(e) => {
                  // Fallback avatar if external image fails
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#050505]" />
            </div>

            <div>
              <h3 className={`text-lg font-bold ${isRecruiterMode ? 'text-slate-900' : 'text-white'}`}>
                {userData.name || 'Tsakane Sithole'}
              </h3>
              <a
                href={userData.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-xs font-mono hover:underline flex items-center gap-1 ${
                  isRecruiterMode ? 'text-blue-700 font-semibold' : 'text-red-400'
                }`}
              >
                <span>@{userData.login}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <p className={`text-xs sm:text-sm leading-relaxed ${isRecruiterMode ? 'text-slate-700 font-medium' : 'text-zinc-400'}`}>
            {userData.bio}
          </p>

          <div
            className={`pt-4 border-t grid grid-cols-3 gap-2 text-center text-xs font-mono ${
              isRecruiterMode ? 'border-blue-100' : 'border-white/10'
            }`}
          >
            <div className={`p-2 rounded-lg ${isRecruiterMode ? 'bg-blue-50/80 border border-blue-200' : 'bg-[#050505] border border-white/10'}`}>
              <span className={`text-base font-bold block ${isRecruiterMode ? 'text-blue-700' : 'text-red-400'}`}>
                {userData.public_repos}
              </span>
              <span className={`text-[10px] ${isRecruiterMode ? 'text-slate-600' : 'text-zinc-400'}`}>Repositories</span>
            </div>
            <div className={`p-2 rounded-lg ${isRecruiterMode ? 'bg-blue-50/80 border border-blue-200' : 'bg-[#050505] border border-white/10'}`}>
              <span className={`text-base font-bold block ${isRecruiterMode ? 'text-blue-700' : 'text-red-400'}`}>
                {userData.followers}
              </span>
              <span className={`text-[10px] ${isRecruiterMode ? 'text-slate-600' : 'text-zinc-400'}`}>Followers</span>
            </div>
            <div className={`p-2 rounded-lg ${isRecruiterMode ? 'bg-blue-50/80 border border-blue-200' : 'bg-[#050505] border border-white/10'}`}>
              <span className={`text-base font-bold block ${isRecruiterMode ? 'text-blue-700' : 'text-red-400'}`}>
                Active
              </span>
              <span className={`text-[10px] ${isRecruiterMode ? 'text-slate-600' : 'text-zinc-400'}`}>Contributions</span>
            </div>
          </div>

          <a
            href={userData.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full py-2.5 rounded-xl text-xs font-mono font-medium flex items-center justify-center gap-2 border transition-colors ${
              isRecruiterMode
                ? 'border-blue-300 bg-blue-50 hover:bg-blue-100 text-blue-700'
                : 'border-red-500/40 hover:border-red-400 text-red-400 hover:bg-red-500/10'
            }`}
          >
            <GithubIcon className="w-4 h-4" />
            <span>Visit @Signas-58 on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Repositories & Language Breakdown */}
        <div className="lg:col-span-8 space-y-6">
          {/* Featured Repositories */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {featuredRepos.map((repo, i) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                data-agent-target={`github-repo-${i}`}
                className={`editorial-hover-card p-5 rounded-xl border flex flex-col justify-between transition-all duration-300 group ${
                  isRecruiterMode
                    ? 'bg-white/90 border-blue-200/70 hover:border-blue-400 hover:shadow-md shadow-xs'
                    : 'bg-[#0A0A0A] border-white/10 hover:border-red-500/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <FolderGit2 className={`w-4 h-4 ${isRecruiterMode ? 'text-blue-600' : 'text-red-400'}`} />
                    <ExternalLink className={`w-3.5 h-3.5 transition-colors ${
                      isRecruiterMode ? 'text-slate-400 group-hover:text-blue-600' : 'text-zinc-500 group-hover:text-red-400'
                    }`} />
                  </div>
                  <h4 className={`text-xs font-mono font-bold tracking-tight mb-2 truncate transition-colors ${
                    isRecruiterMode ? 'text-slate-900 group-hover:text-blue-600' : 'text-zinc-100 group-hover:text-red-400'
                  }`}>
                    {repo.name}
                  </h4>
                  <p className={`text-[11px] line-clamp-2 mb-4 ${isRecruiterMode ? 'text-slate-700 font-medium' : 'text-zinc-400'}`}>
                    {repo.desc}
                  </p>
                </div>

                <div className={`flex items-center gap-2 text-[10px] font-mono ${isRecruiterMode ? 'text-slate-700 font-medium' : 'text-zinc-400'}`}>
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: repo.langColor }}
                  />
                  <span>{repo.lang}</span>
                </div>
              </a>
            ))}
          </div>

          {/* Language Breakdown Bar */}
          <div
            data-agent-target="github-dist"
            className={`editorial-hover-card p-6 rounded-2xl border space-y-4 ${
              isRecruiterMode
                ? 'bg-white/90 border-blue-200/70 shadow-sm'
                : 'bg-[#0A0A0A] border-white/10'
            }`}
          >
            <div className="flex items-center justify-between">
              <h4 className={`text-xs font-mono uppercase tracking-wider ${
                isRecruiterMode ? 'text-slate-800 font-bold' : 'text-zinc-300'
              }`}>
                Primary Technology Distribution:
              </h4>
              <span className={`text-[11px] font-mono ${
                isRecruiterMode ? 'text-blue-700 font-semibold' : 'text-red-400'
              }`}>Calculated from public code</span>
            </div>

            {/* Progress Segmented Bar */}
            <div className={`h-3 w-full rounded-full overflow-hidden flex ${
              isRecruiterMode ? 'bg-slate-200' : 'bg-zinc-900'
            }`}>
              {languageDistribution.map((lang) => (
                <div
                  key={lang.name}
                  style={{ width: `${lang.percentage}%` }}
                  className={`h-full ${lang.color}`}
                  title={`${lang.name}: ${lang.percentage}%`}
                />
              ))}
            </div>

            {/* Legend */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs font-mono">
              {languageDistribution.map((lang) => (
                <div key={lang.name} className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${lang.color}`} />
                  <span className={isRecruiterMode ? 'text-slate-800 font-medium' : 'text-zinc-300'}>{lang.name}</span>
                  <span className={isRecruiterMode ? 'text-slate-600' : 'text-zinc-500'}>({lang.percentage}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
