'use client';

import React, { useState } from 'react';
import { ArchitectureLayer, Project } from '@/types';
import { useTheme } from '@/context/ThemeContext';
import ProjectModal from './ProjectModal';
import BlueprintReveal from './BlueprintReveal';
import CloneCardGrid from './CloneCardGrid';
import { GithubIcon } from './Icons';
import {
  Layers,
  ArrowUpRight,
  Cpu,
  TerminalSquare,
  CheckCircle2,
  GitBranch,
} from 'lucide-react';

const FLAGSHIP_LAYERS: ArchitectureLayer[] = [
  {
    id: 'layer-0',
    layerCode: 'L0 // VOICE_ENGINE',
    title: 'Audio Capture & Voice Activity Detection (VAD)',
    summary:
      'Continuous low-overhead microphone stream listener using deterministic energy & spectral VAD gates before triggering speech transcription.',
    components: ['PyAudio / SoundDevice Stream', 'WebRTC VAD Gate', 'Silence Threshold Trimming', 'Wake-Word Buffer'],
    tradeOff:
      'Chose lightweight local VAD gating before Whisper inference so idle CPU usage stays minimal and background room noise never triggers costly LLM calls.',
    latencyOrMetric: '< 45ms Wake Trigger',
  },
  {
    id: 'layer-1',
    layerCode: 'L1 // INTENT_&_WHISPER',
    title: 'Local Whisper STT & Hybrid Reasoning Router',
    summary:
      'Converts captured speech locally via OpenAI Whisper, classifies fast deterministic commands locally, and escalates open-ended reasoning to cloud/local LLMs.',
    components: ['OpenAI Whisper (Local)', 'Fast Intent Matcher', 'LLM Context Router', 'Structured JSON Action Parser'],
    tradeOff:
      'Split fast deterministic intents (time, app launch, telemetry) from full LLM generation to cut average response latency under 1.2s.',
    latencyOrMetric: '< 1.2s End-to-End',
  },
  {
    id: 'layer-2',
    layerCode: 'L2 // TOOL_EXECUTION',
    title: 'AsyncIO OS & Developer Automation Runtime',
    summary:
      'Typed tool registry executing file/process actions, GitHub/API lookups, system diagnostics, and developer workflows via FastAPI & AsyncIO workers.',
    components: ['Python 3.11 AsyncIO', 'FastAPI Dispatch Layer', 'Sandboxed Shell & Process Hooks', 'TTS Audio Synthesizer (PyTTSx3)'],
    tradeOff:
      'Explicit allowlisted command handlers instead of unrestricted shell eval prevent unintended destructive OS actions.',
    latencyOrMetric: '100% Typed Tools',
  },
  {
    id: 'layer-3',
    layerCode: 'L3 // MEMORY_&_GUARDRAILS',
    title: 'Session Memory, Guardrails & Web Terminal Preview',
    summary:
      'Bounded conversation memory with rate-limiting guardrails, demonstrated live on tsakane.co.zw with a 6-query session cap (developer jokes exempt).',
    components: ['Bounded Context Window', 'Query Quota Guardrail', 'Telemetry Status Logging', 'Interactive Browser Sandbox'],
    tradeOff:
      'Kept web demo stateless & deterministic so recruiters experience instant zero-latency intent routing without burning external API quotas.',
    latencyOrMetric: '0 Key Exposure',
  },
];

const PROJECTS_DATA: Project[] = [
  {
    id: 'friday-ai',
    title: 'FRIDAY — Intelligent Voice Assistant & Automation Engine',
    codeId: 'SYS_01 // FRIDAY',
    category: 'AI & Automation',
    tagline: 'Voice-Activated AI Assistant inspired by Tony Stark technology',
    description:
      'A multimodal personal AI assistant combining local speech recognition, LLM reasoning, text-to-speech synthesis, and OS-level system automation tools.',
    status: 'In Development',
    tags: ['Python', 'LLM Integration', 'Speech Recognition', 'Automation', 'AsyncIO'],
    githubUrl: 'https://github.com/Signas-58/friday-demo',
    caseStudy: {
      problem:
        'Standard voice assistants are locked into proprietary cloud ecosystems with rigid commands, high latency, and zero deep customization for developer workflows.',
      architecture:
        'Microphone Input → VAD (Voice Activity Detection) → Speech-to-Text Pipeline → Local/Cloud LLM Router → Tool Execution Engine (System APIs/Scripts) → Audio Output Synthesizer.',
      tradeOffs:
        'Balancing speech-to-text response latency against natural language accuracy. Decided on local processing for intent triggers with fallback to high-reasoning LLMs for complex questions.',
      outcomes:
        'Working prototype capable of voice activation, answering queries, launching applications, and executing developer commands with sub-1.2s local response time.',
      techStack: ['Python 3.11', 'OpenAI Whisper', 'FastAPI', 'PyTTSx3', 'uv'],
    },
  },
  {
    id: 'dzidza-ai',
    title: 'DzidzaAI — Offline-First Multilingual Primary Learning Platform',
    codeId: 'SYS_02 // DZIDZA',
    category: 'AI & Automation',
    tagline: 'AI-assisted education tailored for Zimbabwean primary school curricula',
    description:
      'An accessible educational platform designed for primary learners in low-bandwidth and offline environments, featuring multilingual assistance in English, Shona, and Ndebele.',
    status: 'Production Prototype',
    tags: ['Offline-First', 'SQLite Sync', 'Multilingual AI', 'PWA', 'Education Tech'],
    githubUrl: 'https://github.com/Signas-58',
    caseStudy: {
      problem:
        'Severe bandwidth constraints and intermittent internet in Zimbabwean primary schools make traditional cloud-only e-learning platforms inaccessible to the majority of students.',
      architecture:
        'Progressive Web App (PWA) → Local IndexedDB / SQLite Store → Offline Content Engine → Background Sync Worker → Lightweight API Gateway for updates.',
      tradeOffs:
        'Opted for client-side local caching and lightweight rule-based/quantized AI inference over continuous cloud streaming to ensure full usability during network blackouts.',
      outcomes:
        'Offline curriculum browsing, interactive quiz engines, and multilingual explanations verified to operate with zero active internet connection.',
      techStack: ['React', 'TypeScript', 'PWA / Service Workers', 'SQLite / IndexedDB', 'Tailwind CSS'],
    },
  },
  {
    id: 'campus-safety',
    title: 'Campus Safety & Incident Alert System',
    codeId: 'SYS_03 // SAFE_CAMPUS',
    category: 'Web & Systems',
    tagline: 'Real-time emergency incident reporting & security escalation platform',
    description:
      'A proposed mobile-first incident reporting and emergency alert framework for Midlands State University, featuring location sharing and administrative role escalation.',
    status: 'System Proposed',
    tags: ['Systems Analysis', 'Incident Response', 'Role Escalation', 'Security', 'Database Design'],
    githubUrl: 'https://github.com/Signas-58',
    caseStudy: {
      problem:
        'Traditional campus emergency hotlines suffer from delayed dispatch times, lack of precise GPS location data, and poor centralized incident auditing during emergencies.',
      architecture:
        'Student Mobile Interface → Geolocation Extraction → Incident Dispatch Queue → Role-Based Security Dashboard (Real-time WebSockets) → Audit Log Repository.',
      tradeOffs:
        'Prioritized student data privacy and ephemeral location logging to comply with institutional security regulations while maintaining rapid emergency response dispatch.',
      outcomes:
        'Comprehensive systems design blueprint, entity-relationship models, and high-fidelity interface prototypes completed for administrative evaluation.',
      techStack: ['Systems Analysis & Design', 'PostgreSQL', 'RESTful API', 'Node.js', 'Role-Based Access Control (RBAC)'],
    },
  },
  {
    id: 'banking-analytics',
    title: 'Banking Operations & POS Analytics Dashboard',
    codeId: 'SYS_04 // BANK_OPS',
    category: 'Data & Security',
    tagline: 'Synthetic operational intelligence for transaction volumes & failure analysis',
    description:
      'An analytical dashboard and SQL pipeline modeling digital banking transaction throughput, merchant POS terminal availability, failure rates, and settlement reconciliation.',
    status: 'Production Prototype',
    tags: ['SQL Analytics', 'Data Visualization', 'Digital Banking', 'POS Monitoring', 'Python'],
    githubUrl: 'https://github.com/Signas-58',
    caseStudy: {
      problem:
        'Banking operations teams require instant visibility into merchant POS connection failures, network timeouts, and anomalous rejection rates across digital payment rails.',
      architecture:
        'Synthetic Transaction Log Ingestion → SQL Transformation Pipeline (Aggregation & Window Functions) → Metric Extraction → Interactive Dashboard & Alert Thresholds.',
      tradeOffs:
        'Used synthetic banking datasets to safely simulate real-world Metbank digital banking scenarios without compromising confidential customer or financial data.',
      outcomes:
        'Identified peak failure windows, analyzed merchant terminal heartbeat patterns, and established automated alerts for error spikes exceeding 3% per interval.',
      techStack: ['SQL', 'Python Pandas', 'Chart.js', 'PostgreSQL', 'Operational Telemetry'],
    },
  },
  {
    id: 'cybersecurity-k8s',
    title: 'Kubernetes Service Operations & Defensive Security Labs',
    codeId: 'SYS_05 // SEC_OPS',
    category: 'Data & Security',
    tagline: 'Containerized service health monitoring, fault recovery, and defensive labs',
    description:
      'Documented labs and monitoring scripts reflecting hands-on systems administration: Kubernetes pod health tracking, controlled service restarts, network routing, and access controls.',
    status: 'Production Prototype',
    tags: ['Kubernetes', 'Linux', 'Network Troubleshooting', 'Access Control', 'Docker'],
    githubUrl: 'https://github.com/Signas-58',
    caseStudy: {
      problem:
        'Maintaining high availability in distributed services requires automated recovery routines, precise logs, and rapid diagnostics during connectivity interruptions.',
      architecture:
        'Docker Containers → Kubernetes Pod Orchestration → Service Health Checkers → Log Aggregator → Automated Pod Restart Scripts & Notification Webhooks.',
      tradeOffs:
        'Focused on defensive resilience and fault-tolerant restarts to ensure digital banking microservices gracefully recover from unexpected network disconnects.',
      outcomes:
        'Configured self-healing deployment manifests, monitored pod crash-loops, and documented standardized runbooks for production incident triage.',
      techStack: ['Kubernetes', 'Docker', 'Linux Bash', 'Networking Protocols', 'Security Hardening'],
    },
  },
  {
    id: 'aegis-btc',
    title: 'aegisBTC — Algorithmic & Crypto Trading Automation Engine',
    codeId: 'SYS_06 // AEGIS_BTC',
    category: 'Data & Security',
    tagline: 'Quantitative trading engine, MT5 automation, arbitrage & risk management',
    description:
      'A quantitative trading automation framework in Python and MT5 designed for automated order execution, crypto market arbitrage, trailing stop risk management, and backtesting.',
    status: 'Production Prototype',
    tags: ['Python', 'Quantitative Finance', 'Crypto Arbitrage', 'MT5 Automation', 'Risk Management'],
    githubUrl: 'https://github.com/Signas-58/aegisBTC',
    caseStudy: {
      problem:
        'Manual trading execution incurs high slippage and latency, while lack of automated risk-capping exposes portfolios to sudden crypto market volatility.',
      architecture:
        'Market Data Ingestion (Tick Streams) → Quantitative Alpha Signal Generator → Risk & Position Sizing Engine → MT5 / Exchange REST API Execution → Trade Telemetry Logger.',
      tradeOffs:
        'Prioritized deterministic execution latency and strict stop-loss guardrails over multi-asset concurrency to ensure maximum capital protection.',
      outcomes:
        'Automated execution latency reduced to sub-50ms with comprehensive risk guardrails, drawdown monitors, and live trade journaling.',
      techStack: ['Python 3.11', 'MetaTrader 5 API', 'NumPy & Pandas', 'Exchange WebSockets', 'Automated Backtesting'],
    },
  },
];

export default function Projects() {
  const { isRecruiterMode } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<string>('All Systems');
  const [activeLayerIndex, setActiveLayerIndex] = useState<number>(0);
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = ['All Systems', 'AI & Automation', 'Web & Systems', 'Data & Security'];

  const filteredProjects =
    selectedCategory === 'All Systems'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  const activeLayer = FLAGSHIP_LAYERS[activeLayerIndex];
  const fridayProject = PROJECTS_DATA[0];

  const handleLayerKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveLayerIndex((idx + 1) % FLAGSHIP_LAYERS.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveLayerIndex((idx - 1 + FLAGSHIP_LAYERS.length) % FLAGSHIP_LAYERS.length);
    }
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20 space-y-16">
      {/* FLAGSHIP DEPLOYMENT: Interactive Layer-by-Layer Architecture */}
      <div>
        <BlueprintReveal dimensionLabel="640 × 84" className="mb-10">
          <div className="flex items-center gap-2 mb-2">
            <span className={`w-2 h-2 rounded-full ${isRecruiterMode ? 'bg-blue-600' : 'bg-red-500'}`} />
            <span
              className={`text-xs font-mono uppercase tracking-widest ${
                isRecruiterMode ? 'text-blue-700 font-bold' : 'text-red-400'
              }`}
            >
              03 // FLAGSHIP DEPLOYMENT
            </span>
          </div>
          <h2
            className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
              isRecruiterMode ? 'text-slate-900' : 'text-[#F8FAFC]'
            }`}
          >
            Architectural Showcase
          </h2>
          <p
            className={`mt-2 text-sm sm:text-base max-w-2xl ${
              isRecruiterMode ? 'text-slate-700' : 'text-zinc-400'
            }`}
          >
            Inspect each architectural layer of <strong className={isRecruiterMode ? 'text-slate-900' : 'text-zinc-100'}>F.R.I.D.A.Y.</strong> — my modular autonomous voice &amp; workflow engine.
          </p>
        </BlueprintReveal>

        <div
          data-agent-target="flagship-card"
          className={`editorial-hover-card rounded-2xl border p-6 sm:p-8 transition-all duration-300 ${
            isRecruiterMode
              ? 'bg-white/95 border-blue-200/80 shadow-md text-slate-800'
              : 'bg-[#0A0A0A] border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.75)] text-zinc-200'
          }`}
        >
          {/* Flagship Header & Metric Callouts */}
          <div
            className={`flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b ${
              isRecruiterMode ? 'border-blue-100' : 'border-white/10'
            }`}
          >
            <BlueprintReveal variant="flagship" dimensionLabel="720 × 108" className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded border ${
                    isRecruiterMode
                      ? 'bg-blue-50 border-blue-200 text-blue-700 font-bold'
                      : 'bg-red-500/10 border-red-500/30 text-red-400'
                  }`}
                >
                  SYS_01 // AUTONOMOUS VOICE ARCHITECTURE
                </span>
                <span
                  className={`text-[10px] font-mono px-2.5 py-0.5 rounded border ${
                    isRecruiterMode
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700 font-medium'
                      : 'bg-[#050505] border-white/10 text-zinc-300'
                  }`}
                >
                  4-Layer Pipeline
                </span>
              </div>
              <h3
                className={`text-2xl sm:text-3xl font-bold tracking-tight ${
                  isRecruiterMode ? 'text-slate-900' : 'text-white'
                }`}
              >
                F.R.I.D.A.Y. — Autonomous Voice &amp; Tool Engine
              </h3>
              <p className={`text-xs sm:text-sm leading-relaxed ${isRecruiterMode ? 'text-slate-600' : 'text-zinc-400'}`}>
                Engineered in Python 3.11 for deterministic command routing, local OpenAI Whisper speech transcription, LLM fallback reasoning, and safe OS-level automation.
              </p>
            </BlueprintReveal>

            <CloneCardGrid
              sourcePreview={{
                badge: 'TELEMETRY',
                title: '<1.2s',
                subtitle: 'Intent Latency',
              }}
              className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 flex-shrink-0 font-mono"
              compact
            >
              {[
                { val: '<1.2s', label: 'Intent Latency' },
                { val: '4 Layers', label: 'Modular Stack' },
                { val: 'Whisper', label: 'Local STT' },
                { val: 'FastAPI', label: 'Async Runtime' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`editorial-hover-card px-4 py-3 rounded-xl border text-center ${
                    isRecruiterMode
                      ? 'bg-blue-50/60 border-blue-200/80'
                      : 'bg-[#050505] border-white/10'
                  }`}
                >
                  <span
                    className={`block text-base sm:text-lg font-bold ${
                      isRecruiterMode ? 'text-blue-700' : 'text-red-400'
                    }`}
                  >
                    {stat.val}
                  </span>
                  <span className={`text-[10px] uppercase ${isRecruiterMode ? 'text-slate-600' : 'text-zinc-500'}`}>
                    {stat.label}
                  </span>
                </div>
              ))}
            </CloneCardGrid>
          </div>

          {/* Keyboard-Accessible Layer Tabs */}
          <div className="pt-6 space-y-6">
            <div
              role="tablist"
              aria-label="FRIDAY System Architecture Layers"
              className="grid grid-cols-2 lg:grid-cols-4 gap-2.5"
            >
              {FLAGSHIP_LAYERS.map((layer, idx) => {
                const isSelected = idx === activeLayerIndex;
                return (
                  <button
                    key={layer.id}
                    role="tab"
                    id={`tab-${layer.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${layer.id}`}
                    onClick={() => setActiveLayerIndex(idx)}
                    onKeyDown={(e) => handleLayerKeyDown(e, idx)}
                    className={`text-left p-3 rounded-xl border font-mono transition-all duration-200 focus:outline-none focus-visible:ring-2 ${
                      isSelected
                        ? isRecruiterMode
                          ? 'bg-blue-600 border-blue-600 text-white shadow-sm focus-visible:ring-blue-500'
                          : 'bg-red-500/15 border-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.18)] focus-visible:ring-red-500'
                        : isRecruiterMode
                        ? 'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-400 hover:bg-blue-50/40 focus-visible:ring-blue-500'
                        : 'bg-[#050505] border-white/10 text-zinc-400 hover:border-white/25 hover:text-zinc-200 focus-visible:ring-red-500'
                    }`}
                  >
                    <span
                      className={`block text-[10px] uppercase tracking-wider mb-1 ${
                        isSelected
                          ? isRecruiterMode
                            ? 'text-blue-100'
                            : 'text-red-400'
                          : isRecruiterMode
                          ? 'text-blue-700 font-semibold'
                          : 'text-zinc-500'
                      }`}
                    >
                      {layer.layerCode}
                    </span>
                    <span className="block text-xs font-bold line-clamp-1">
                      {layer.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Layer Detail Panel */}
            <div
              role="tabpanel"
              id={`panel-${activeLayer.id}`}
              aria-labelledby={`tab-${activeLayer.id}`}
              className={`p-5 sm:p-6 rounded-xl border grid grid-cols-1 lg:grid-cols-12 gap-6 items-start ${
                isRecruiterMode
                  ? 'bg-blue-50/40 border-blue-200/80'
                  : 'bg-[#050505] border-white/10'
              }`}
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Layers className={`w-4 h-4 ${isRecruiterMode ? 'text-blue-600' : 'text-red-400'}`} />
                    <h4 className={`text-base sm:text-lg font-bold ${isRecruiterMode ? 'text-slate-900' : 'text-white'}`}>
                      {activeLayer.title}
                    </h4>
                  </div>
                  <span
                    className={`text-[11px] font-mono px-2.5 py-0.5 rounded border ${
                      isRecruiterMode
                        ? 'bg-white border-blue-200 text-blue-700 font-semibold'
                        : 'bg-red-500/10 border-red-500/30 text-red-400'
                    }`}
                  >
                    {activeLayer.latencyOrMetric}
                  </span>
                </div>

                <p className={`text-xs sm:text-sm leading-relaxed ${isRecruiterMode ? 'text-slate-700' : 'text-zinc-300'}`}>
                  {activeLayer.summary}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {activeLayer.components.map((comp) => (
                    <span
                      key={comp}
                      className={`inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-md border ${
                        isRecruiterMode
                          ? 'bg-white border-blue-200 text-slate-800'
                          : 'bg-[#0A0A0A] border-white/10 text-zinc-300'
                      }`}
                    >
                      <CheckCircle2 className={`w-3 h-3 ${isRecruiterMode ? 'text-blue-600' : 'text-red-400'}`} />
                      <span>{comp}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div
                className={`lg:col-span-5 p-4 rounded-xl border space-y-3 ${
                  isRecruiterMode
                    ? 'bg-white border-blue-200/80'
                    : 'bg-[#0A0A0A] border-white/10'
                }`}
              >
                <div className="flex items-center gap-2">
                  <GitBranch className={`w-4 h-4 ${isRecruiterMode ? 'text-blue-600' : 'text-red-400'}`} />
                  <span
                    className={`text-[11px] font-mono uppercase tracking-wider font-bold ${
                      isRecruiterMode ? 'text-blue-700' : 'text-red-400'
                    }`}
                  >
                    Engineering Trade-Off
                  </span>
                </div>
                <p className={`text-xs leading-relaxed ${isRecruiterMode ? 'text-slate-700' : 'text-zinc-400'}`}>
                  {activeLayer.tradeOff}
                </p>
                <div
                  className={`pt-3 border-t flex flex-wrap items-center gap-3 ${
                    isRecruiterMode ? 'border-slate-200' : 'border-white/10'
                  }`}
                >
                  <a
                    href="#ai-lab"
                    className={`text-xs font-mono font-semibold flex items-center gap-1.5 transition-colors ${
                      isRecruiterMode ? 'text-blue-700 hover:text-blue-800' : 'text-red-400 hover:text-red-300'
                    }`}
                  >
                    <TerminalSquare className="w-3.5 h-3.5" />
                    <span>Launch Interactive Terminal</span>
                  </a>
                  <button
                    onClick={() => setActiveModalProject(fridayProject)}
                    className={`text-xs font-mono flex items-center gap-1 transition-colors ${
                      isRecruiterMode ? 'text-slate-600 hover:text-blue-700' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span>Full Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* THE SYSTEMS MATRIX: Filterable Engineering Grid */}
      <div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <BlueprintReveal dimensionLabel="560 × 88">
            <div className="flex items-center gap-2 mb-2">
              <Cpu className={`w-3.5 h-3.5 ${isRecruiterMode ? 'text-blue-600' : 'text-red-500'}`} />
              <span
                className={`text-xs font-mono uppercase tracking-widest ${
                  isRecruiterMode ? 'text-blue-700 font-bold' : 'text-red-400'
                }`}
              >
                04 // ENGINEERING MATRIX
              </span>
            </div>
            <h2
              className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
                isRecruiterMode ? 'text-slate-900' : 'text-[#F8FAFC]'
              }`}
            >
              The Systems Matrix
            </h2>
            <p
              className={`mt-2 text-sm sm:text-base max-w-2xl ${
                isRecruiterMode ? 'text-slate-700' : 'text-zinc-400'
              }`}
            >
              Filter across autonomous AI, resilient offline-first web applications, digital banking analytics, and defensive infrastructure labs.
            </p>
          </BlueprintReveal>

          {/* Keyboard-Accessible Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter systems by category">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 border focus:outline-none focus-visible:ring-2 ${
                    isActive
                      ? isRecruiterMode
                        ? 'bg-blue-600 border-blue-600 text-white shadow-sm focus-visible:ring-blue-500'
                        : 'bg-red-600 border-red-500 text-white shadow-[0_0_16px_rgba(239,68,68,0.3)] focus-visible:ring-red-500'
                      : isRecruiterMode
                      ? 'bg-white border-blue-200/80 text-slate-700 hover:bg-blue-50 hover:text-blue-700 focus-visible:ring-blue-500'
                      : 'bg-[#0A0A0A] border-white/10 text-zinc-400 hover:border-red-500/40 hover:text-zinc-200 focus-visible:ring-red-500'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Systems Grid */}
        <CloneCardGrid
          sourcePreview={{
            badge: PROJECTS_DATA[0].codeId,
            title: PROJECTS_DATA[0].title,
            subtitle: PROJECTS_DATA[0].description,
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`editorial-hover-card group h-full rounded-2xl border p-6 flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${
                isRecruiterMode
                  ? 'bg-white/90 border-blue-200/70 hover:border-blue-400 hover:shadow-[0_8px_30px_rgba(37,99,235,0.12)] text-slate-800'
                  : 'bg-[#0A0A0A] border-white/10 hover:border-red-500/50 hover:shadow-[0_12px_32px_rgba(0,0,0,0.8)] text-zinc-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-[10px] font-mono tracking-wider uppercase ${
                      isRecruiterMode ? 'text-blue-700 font-bold' : 'text-red-400'
                    }`}
                  >
                    {project.codeId}
                  </span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                      project.status === 'Production Prototype'
                        ? isRecruiterMode
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-700 font-medium'
                          : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                        : project.status === 'In Development'
                        ? isRecruiterMode
                          ? 'border-blue-300 bg-blue-50 text-blue-700 font-medium'
                          : 'border-red-500/30 bg-red-500/10 text-red-400'
                        : isRecruiterMode
                        ? 'border-purple-300 bg-purple-50 text-purple-700 font-medium'
                        : 'border-zinc-700 bg-zinc-900 text-zinc-300'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3
                  className={`text-lg font-bold tracking-tight mb-2 transition-colors ${
                    isRecruiterMode ? 'text-slate-900 group-hover:text-blue-600' : 'text-[#F8FAFC] group-hover:text-red-400'
                  }`}
                >
                  {project.title}
                </h3>

                <p
                  className={`text-xs leading-relaxed mb-4 line-clamp-3 ${
                    isRecruiterMode ? 'text-slate-700' : 'text-zinc-400'
                  }`}
                >
                  {project.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                        isRecruiterMode
                          ? 'bg-blue-50/80 border-blue-200 text-blue-700 font-medium'
                          : 'bg-[#050505] border-white/10 text-zinc-300'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  className={`flex items-center justify-between pt-4 border-t ${
                    isRecruiterMode ? 'border-blue-100' : 'border-white/10'
                  }`}
                >
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className={`text-xs font-mono font-medium flex items-center gap-1.5 transition-colors ${
                      isRecruiterMode
                        ? 'text-blue-600 hover:text-blue-700'
                        : 'text-red-400 hover:text-red-300'
                    }`}
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-1.5 rounded-lg border transition-colors ${
                        isRecruiterMode
                          ? 'border-blue-200 hover:border-blue-500 text-slate-600 hover:text-blue-600 bg-white'
                          : 'border-white/10 hover:border-red-500/60 text-zinc-400 hover:text-red-400 bg-[#050505]'
                      }`}
                      title="View GitHub Repository"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </CloneCardGrid>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
