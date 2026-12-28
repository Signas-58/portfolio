'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useTheme } from '@/context/ThemeContext';

const SPLASH_AGENTS = [
  { id: 0, color: '#ef4444', angle: 0.0, radius: 56, speed: 2.5, target: { x: 0.16, y: 0.19, w: 460, h: 92, dim: '460 × 92' } },
  { id: 1, color: '#38bdf8', angle: 0.52, radius: 70, speed: 2.1, target: { x: 0.12, y: 0.34, w: 520, h: 120, dim: '520 × 120' } },
  { id: 2, color: '#facc15', angle: 1.05, radius: 62, speed: 2.7, target: { x: 0.62, y: 0.22, w: 420, h: 270, dim: '420 × 270' } },
  { id: 3, color: '#22c55e', angle: 1.57, radius: 78, speed: 2.0, target: { x: 0.14, y: 0.62, w: 440, h: 52, dim: '440 × 52' } },
  { id: 4, color: '#a855f7', angle: 2.09, radius: 60, speed: 2.4, target: { x: 0.64, y: 0.64, w: 400, h: 74, dim: '400 × 74' } },
  { id: 5, color: '#f472b6', angle: 2.62, radius: 74, speed: 2.15, target: { x: 0.16, y: 0.78, w: 680, h: 68, dim: '680 × 68' } },
  { id: 6, color: '#f8fafc', angle: 3.14, radius: 50, speed: 2.8, target: { x: 0.3, y: 0.14, w: 320, h: 48, dim: '320 × 48' } },
  { id: 7, color: '#fb923c', angle: 3.67, radius: 66, speed: 2.25, target: { x: 0.75, y: 0.42, w: 380, h: 80, dim: '380 × 80' } },
  { id: 8, color: '#06b6d4', angle: 4.19, radius: 80, speed: 2.05, target: { x: 0.42, y: 0.5, w: 260, h: 44, dim: '260 × 44' } },
  { id: 9, color: '#34d399', angle: 4.71, radius: 58, speed: 2.6, target: { x: 0.24, y: 0.48, w: 340, h: 60, dim: '340 × 60' } },
  { id: 10, color: '#f43f5e', angle: 5.24, radius: 72, speed: 2.2, target: { x: 0.68, y: 0.76, w: 390, h: 70, dim: '390 × 70' } },
  { id: 11, color: '#818cf8', angle: 5.76, radius: 64, speed: 2.45, target: { x: 0.5, y: 0.28, w: 300, h: 54, dim: '300 × 54' } },
];

type SplashStage = 'idle' | 'orbit' | 'scatter' | 'wireframe';

const emptySubscribe = () => () => {};

/**
 * Silent, information-first ~5.0s page-entry reveal:
 * - 0.00s..1.85s: Label-free cursors converge & orbit around centered dark TS badge
 * - 1.85s..2.85s: TS fades out -> arrows morph into white (+) crosshairs scattering outward
 * - 2.85s..5.00s: Hero Figma wireframe bounding boxes flash -> handoff to SwarmCursors at 5.00s
 * Strictly zero bottom status dock, "Assembling..." copy, or Skip button.
 */
export default function IntroSwarmSplash() {
  const { isRecruiterMode, isSwarmEnabled, introReplayCount } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [stage, setStage] = useState<SplashStage>('idle');
  const [badgeVisible, setBadgeVisible] = useState(true);
  const cursorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageRef = useRef<SplashStage>('idle');

  useEffect(() => {
    if (!mounted) return;

    const isMobile = window.innerWidth < 768;
    if (isRecruiterMode || !isSwarmEnabled || isMobile) {
      const doneTimer = setTimeout(() => {
        stageRef.current = 'idle';
        setStage('idle');
        window.dispatchEvent(new Event('tsakane-intro-done'));
      }, 0);
      return () => clearTimeout(doneTimer);
    }

    const isManualReplay = introReplayCount > 0;
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem('tsakane_intro_seen') === '1';
    } catch {
      alreadySeen = false;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isManualReplay && (alreadySeen || prefersReducedMotion)) {
      const skipTimer = setTimeout(() => {
        stageRef.current = 'idle';
        setStage('idle');
        window.dispatchEvent(new Event('tsakane-intro-done'));
      }, 0);
      return () => clearTimeout(skipTimer);
    }

    if (isManualReplay && window.scrollY > 80) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const timers: ReturnType<typeof setTimeout>[] = [];
    let rafId: number | null = null;

    const startTimer = setTimeout(() => {
      try {
        sessionStorage.setItem('tsakane_intro_seen', '1');
      } catch {
        // Ignore storage access errors in private contexts
      }
      window.dispatchEvent(new Event('tsakane-intro-start'));
      stageRef.current = 'orbit';
      setStage('orbit');
      setBadgeVisible(true);

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const cx = vw * 0.5;
      const cy = vh * 0.46;

      const positions = SPLASH_AGENTS.map((a, idx) => ({
        x: idx % 2 === 0 ? vw * 0.05 : vw * 0.95,
        y: cy + ((idx - 5.5) * vh) / 14,
        tx: cx + Math.cos(a.angle) * a.radius,
        ty: cy + Math.sin(a.angle) * a.radius,
      }));

      const t0 = performance.now();
      const tick = (now: number) => {
        const elapsed = now - t0;
        const t = elapsed / 1000;
        const curStage = stageRef.current;

        SPLASH_AGENTS.forEach((agent, i) => {
          const el = cursorRefs.current[i];
          if (!el) return;

          const p = positions[i];
          let deg = 0;

          if (curStage === 'orbit') {
            const ang = t * agent.speed + agent.angle;
            p.tx = cx + Math.cos(ang) * agent.radius;
            p.ty = cy + Math.sin(ang) * agent.radius;
            deg = (ang * 180) / Math.PI + 90;
          } else {
            p.tx = vw * agent.target.x + Math.sin(t * 1.4 + i) * 14;
            p.ty = vh * agent.target.y + Math.cos(t * 1.1 + i) * 10;
            deg = 0;
          }

          const ease = curStage === 'orbit' ? 0.085 : 0.065;
          p.x += (p.tx - p.x) * ease;
          p.y += (p.ty - p.y) * ease;
          el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(${deg.toFixed(1)}deg)`;
        });

        if (elapsed < 5080) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);

      timers.push(
        setTimeout(() => {
          setBadgeVisible(false);
          stageRef.current = 'scatter';
          setStage('scatter');
        }, 1850),
        setTimeout(() => {
          stageRef.current = 'wireframe';
          setStage('wireframe');
          window.dispatchEvent(new Event('tsakane-intro-wireframes'));
        }, 2850),
        setTimeout(() => {
          stageRef.current = 'idle';
          setStage('idle');
          window.dispatchEvent(new Event('tsakane-intro-done'));
        }, 5000)
      );
    }, 0);

    return () => {
      clearTimeout(startTimer);
      timers.forEach(clearTimeout);
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.dispatchEvent(new Event('tsakane-intro-done'));
    };
  }, [mounted, isRecruiterMode, isSwarmEnabled, introReplayCount]);

  if (!mounted || isRecruiterMode || !isSwarmEnabled || stage === 'idle') {
    return null;
  }

  const showCrosshairs = stage === 'scatter' || stage === 'wireframe';
  const showBackdrop = stage === 'orbit' || stage === 'scatter';

  return (
    <div
      data-intro-splash={stage}
      className="pointer-events-none fixed inset-0 z-[70] hidden md:block overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Clean pitch-black scrim fading slowly as wireframes draw the Hero */}
      <div
        className={`absolute inset-0 bg-[#050505] transition-opacity duration-1000 ${
          showBackdrop ? 'opacity-95' : 'opacity-0'
        }`}
      />

      {/* Centered dark rounded-square TS badge matching Navbar brand lockup */}
      <div
        className={`absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
          badgeVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
        }`}
      >
        <div className="relative w-14 h-14 rounded-xl bg-[#0A0A0A] border border-red-500/70 flex items-center justify-center shadow-[0_0_32px_rgba(239,68,68,0.35)]">
          <span className="font-mono font-black text-xl tracking-tight text-red-500">TS</span>
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.9)]" />
        </div>
      </div>

      {/* Hero Figma Wireframe Boxes & Dimension Pills */}
      {stage === 'wireframe' && (
        <div className="absolute inset-0 max-w-7xl mx-auto px-6 lg:px-8">
          {SPLASH_AGENTS.slice(0, 6).map((box) => (
            <div
              key={box.id}
              style={{
                left: `${box.target.x * 100}%`,
                top: `${box.target.y * 100}%`,
                width: `${Math.min(box.target.w, 420)}px`,
                height: `${box.target.h}px`,
              }}
              className="absolute border border-sky-400/80 bg-sky-500/[0.04] shadow-[0_0_24px_rgba(56,189,248,0.16)] transition-opacity duration-700"
            >
              <span className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-sky-400" />
              <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-sky-400" />
              <span className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-sky-400" />
              <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-sky-400" />
              <span className="absolute -top-4 left-0 px-1.5 py-px rounded bg-sky-500/95 text-[#050505] font-mono text-[9px] font-bold">
                {box.target.dim}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Label-free Cursor Arrows morphing into White (+) Crosshair Drawing Cursors */}
      {SPLASH_AGENTS.map((agent, i) => (
        <div
          key={agent.id}
          ref={(el) => {
            cursorRefs.current[i] = el;
          }}
          className="absolute top-0 left-0 will-change-transform transition-opacity duration-300"
        >
          {showCrosshairs ? (
            <svg width="16" height="16" viewBox="0 0 16 16" className="drop-shadow-[0_0_6px_rgba(56,189,248,0.85)]">
              <path d="M8 1v14M1 8h14" stroke="#f8fafc" strokeWidth="1.75" strokeLinecap="square" />
            </svg>
          ) : (
            <svg width="13" height="13" viewBox="0 0 24 24" fill={agent.color} className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              <path d="M3 2l18 9-8 2-2 8-8-19z" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
