'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import BlueprintReveal from './BlueprintReveal';
import {
  Building2,
  GraduationCap,
  Calendar,
  CheckCircle2,
  Award,
} from 'lucide-react';

export default function Experience() {
  const { isRecruiterMode } = useTheme();

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <BlueprintReveal dimensionLabel="540 × 84" className="mb-12">
        <div className="flex items-center gap-2 mb-2">
          <span className={`w-2 h-2 rounded-full ${isRecruiterMode ? 'bg-blue-600' : 'bg-red-500'}`} />
          <span
            className={`text-xs font-mono uppercase tracking-widest ${
              isRecruiterMode ? 'text-blue-700 font-bold' : 'text-red-400'
            }`}
          >
            02 // TRACK RECORD
          </span>
        </div>
        <h2
          className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            isRecruiterMode ? 'text-slate-900' : 'text-[#F8FAFC]'
          }`}
        >
          Experience &amp; Education
        </h2>
        <p
          className={`mt-2 text-sm sm:text-base max-w-2xl ${
            isRecruiterMode ? 'text-slate-700' : 'text-zinc-400'
          }`}
        >
          Industry experience in digital financial channels and formal academic background in Information Systems.
        </p>
      </BlueprintReveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Experience Card */}
        <div
          data-agent-target="exp-metbank"
          className={`editorial-hover-card p-6 sm:p-8 rounded-2xl border space-y-6 ${
            isRecruiterMode
              ? 'bg-white/90 border-blue-200/70 text-slate-800 shadow-sm'
              : 'bg-[#0A0A0A] border-white/10 text-zinc-300'
          }`}
        >
          <div
            className={`flex items-center justify-between flex-wrap gap-2 pb-4 border-b ${
              isRecruiterMode ? 'border-blue-100' : 'border-white/10'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`p-2.5 rounded-lg ${
                  isRecruiterMode
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-red-500/10 border border-red-500/30 text-red-400'
                }`}
              >
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`text-lg font-bold ${isRecruiterMode ? 'text-slate-900' : 'text-white'}`}>
                  Digital Banking &amp; Merchant Services Officer
                </h3>
                <p className={`text-xs font-mono ${isRecruiterMode ? 'text-blue-700' : 'text-red-400'}`}>
                  Metbank Limited • Harare, Zimbabwe
                </p>
                <p className={`text-[11px] ${isRecruiterMode ? 'text-slate-500' : 'text-zinc-500'}`}>
                  Reporting to: Head of Digital Banking &amp; Head of IT
                </p>
              </div>
            </div>
            <div className={`flex items-center gap-1.5 text-xs font-mono ${isRecruiterMode ? 'text-blue-700' : 'text-red-400'}`}>
              <Calendar className="w-3.5 h-3.5" />
              <span>Feb 2024 – Jan 2025</span>
            </div>
          </div>

          <p className={`text-xs sm:text-sm leading-relaxed ${isRecruiterMode ? 'text-slate-600' : 'text-zinc-400'}`}>
            Provided front-line technical and operational support across core digital banking platforms and POS merchant infrastructure, ensuring high availability and seamless customer transactions.
          </p>

          <div className="space-y-3">
            <h4
              className={`text-xs font-mono uppercase tracking-wider ${
                isRecruiterMode ? 'text-slate-800 font-bold' : 'text-zinc-300'
              }`}
            >
              Key Responsibilities &amp; Contributions:
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${isRecruiterMode ? 'text-blue-600' : 'text-red-400'}`} />
                <span>
                  Supported digital banking operations, mobile channels, internet banking portals, and electronic transaction processing.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${isRecruiterMode ? 'text-blue-600' : 'text-red-400'}`} />
                <span>
                  Assisted with monitoring and restarting Kubernetes-managed services to maintain service availability and resolve connectivity faults.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${isRecruiterMode ? 'text-blue-600' : 'text-red-400'}`} />
                <span>
                  Troubleshot Point of Sale (POS) merchant terminals, network communication issues, and transactional reconciliation anomalies.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${isRecruiterMode ? 'text-blue-600' : 'text-red-400'}`} />
                <span>
                  Maintained strict adherence to banking operational security, audit logs, and data integrity procedures.
                </span>
              </li>
            </ul>
          </div>

          <div className="pt-2 flex flex-wrap gap-2 text-[11px] font-mono">
            {['Kubernetes Monitoring', 'POS Operations', 'Digital Channels', 'System Availability', 'Network Troubleshooting'].map((t) => (
              <span
                key={t}
                className={`px-2.5 py-1 rounded-md border ${
                  isRecruiterMode
                    ? 'bg-blue-50/80 border-blue-200 text-blue-700'
                    : 'bg-[#050505] border-white/10 text-zinc-300'
                }`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Education Card */}
        <div
          data-agent-target="exp-msu"
          className={`editorial-hover-card p-6 sm:p-8 rounded-2xl border space-y-6 ${
            isRecruiterMode
              ? 'bg-white/90 border-blue-200/70 text-slate-800 shadow-sm'
              : 'bg-[#0A0A0A] border-white/10 text-zinc-300'
          }`}
        >
          <div
            className={`flex items-center justify-between flex-wrap gap-2 pb-4 border-b ${
              isRecruiterMode ? 'border-blue-100' : 'border-white/10'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`p-2.5 rounded-lg ${
                  isRecruiterMode
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-red-500/10 border border-red-500/30 text-red-400'
                }`}
              >
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`text-lg font-bold ${isRecruiterMode ? 'text-slate-900' : 'text-white'}`}>
                  BCom Honours in Information Systems
                </h3>
                <p className={`text-xs font-mono ${isRecruiterMode ? 'text-blue-700' : 'text-red-400'}`}>
                  Midlands State University (MSU)
                </p>
                <p className={`text-[11px] font-mono ${isRecruiterMode ? 'text-slate-500' : 'text-zinc-500'}`}>
                  Faculty of Business Sciences
                </p>
              </div>
            </div>
            <div className={`flex items-center gap-1.5 text-xs font-mono ${isRecruiterMode ? 'text-blue-700' : 'text-red-400'}`}>
              <Award className="w-3.5 h-3.5" />
              <span>2021 – 2025</span>
            </div>
          </div>

          <p className={`text-xs sm:text-sm leading-relaxed ${isRecruiterMode ? 'text-slate-600' : 'text-zinc-400'}`}>
            Four-year comprehensive degree (Faculty of Business Sciences) covering enterprise database architectures, systems analysis, cyber risk governance, data analytics, and software project management.
          </p>

          <div className="space-y-3">
            <h4
              className={`text-xs font-mono uppercase tracking-wider ${
                isRecruiterMode ? 'text-slate-800 font-bold' : 'text-zinc-300'
              }`}
            >
              Key Academic Coursework &amp; Focus Areas:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {[
                'Database Management Systems',
                'Systems Analysis & Design',
                'Information Security & Risk',
                'Business Intelligence & Analytics',
                'Computer Networks & Protocols',
                'Software Project Management',
                'Enterprise Architecture',
                'Applied Research & Systems Dev',
              ].map((c) => (
                <div key={c} className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${isRecruiterMode ? 'bg-blue-600' : 'bg-red-500'}`} />
                  <span className={isRecruiterMode ? 'text-slate-800 font-medium' : 'text-zinc-300'}>{c}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={`pt-4 border-t ${isRecruiterMode ? 'border-blue-100' : 'border-white/10'} space-y-2`}>
            <h4
              className={`text-xs font-mono uppercase tracking-wider ${
                isRecruiterMode ? 'text-slate-800 font-bold' : 'text-zinc-300'
              }`}
            >
              Target Career Pathways:
            </h4>
            <p className={`text-xs leading-relaxed ${isRecruiterMode ? 'text-slate-700' : 'text-zinc-400'}`}>
              Equipped to excel in ICT Graduate Trainee schemes, Systems Support Engineering, Data &amp; BI Analysis, Junior DevOps/Cloud Administration, and Cybersecurity Operations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
