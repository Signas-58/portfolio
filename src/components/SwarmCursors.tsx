'use client';

import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import { useTheme } from '@/context/ThemeContext';

interface AgentCursor {
  id: string;
  color: string;
  orbitOffset: number;
  radius: number;
  speed: number;
  edgePhase: number;
}

const AGENTS: AgentCursor[] = [
  { id: '1', color: '#ef4444', orbitOffset: 0.0, radius: 44, speed: 2.0, edgePhase: 0.0 },
  { id: '2', color: '#38bdf8', orbitOffset: 0.45, radius: 54, speed: 1.75, edgePhase: 0.6 },
  { id: '3', color: '#facc15', orbitOffset: 0.9, radius: 48, speed: 2.2, edgePhase: 1.2 },
  { id: '4', color: '#22c55e', orbitOffset: 1.35, radius: 60, speed: 1.6, edgePhase: 1.8 },
  { id: '5', color: '#a855f7', orbitOffset: 1.8, radius: 52, speed: 1.95, edgePhase: 2.4 },
  { id: '6', color: '#f472b6', orbitOffset: 2.25, radius: 66, speed: 1.55, edgePhase: 3.0 },
  { id: '7', color: '#f8fafc', orbitOffset: 2.7, radius: 40, speed: 2.3, edgePhase: 3.6 },
  { id: '8', color: '#fb923c', orbitOffset: 3.15, radius: 58, speed: 1.7, edgePhase: 0.3 },
  { id: '9', color: '#06b6d4', orbitOffset: 3.6, radius: 50, speed: 1.85, edgePhase: 0.9 },
  { id: '10', color: '#34d399', orbitOffset: 4.05, radius: 62, speed: 1.65, edgePhase: 1.5 },
  { id: '11', color: '#f43f5e', orbitOffset: 4.5, radius: 46, speed: 2.1, edgePhase: 2.1 },
  { id: '12', color: '#818cf8', orbitOffset: 4.95, radius: 56, speed: 1.8, edgePhase: 2.7 },
  { id: '13', color: '#fde047', orbitOffset: 5.4, radius: 68, speed: 1.5, edgePhase: 3.3 },
  { id: '14', color: '#e879f9', orbitOffset: 5.85, radius: 42, speed: 2.05, edgePhase: 3.9 },
];

const emptySubscribe = () => () => {};

/**
 * Label-free multi-agent cursor swarm:
 * - Intro burst & deliberate Hero build
 * - Staged Blank -> Blur -> Type-in reveal as off-screen sections enter viewport on scroll
 * - Longer idle threshold (~2.8s stillness) before swirling around pointer until user scrolls again
 * - Respects [data-swarm-exclude] (e.g. Contact "Dispatch an Inquiry" form) so recruiters are never disturbed
 */
export default function SwarmCursors() {
  const { isRecruiterMode, isCVModalOpen, isSwarmEnabled } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const shouldRender = mounted && !isRecruiterMode && !isCVModalOpen && isSwarmEnabled;
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const cursorRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const allTargets = Array.from(document.querySelectorAll<HTMLElement>('[data-agent-target]'));

    if (!shouldRender) {
      allTargets.forEach((el) => {
        el.dataset.buildState = 'built';
      });
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const centerX = vw * 0.5;
    const centerY = vh * 0.44;

    const activeBuilding = new Set<HTMLElement>();
    const pendingTimers: ReturnType<typeof setTimeout>[] = [];

    const IDLE_ORBIT_DELAY_MS = 2200;

    const state = {
      mouseX: vw * 0.5,
      mouseY: vh * 0.45,
      hasMouseMoved: false,
      lastActivityAt: performance.now(),
      isOrbiting: false,
      inExcludedZone: false,
      introPhase: true,
      positions: AGENTS.map(() => ({ x: centerX, y: centerY })),
      idleTimer: null as ReturnType<typeof setTimeout> | null,
    };

    const runStagedBuild = (el: HTMLElement, startOffsetMs = 0) => {
      el.dataset.buildState = 'blank';
      activeBuilding.add(el);

      // Stage 1 (0..520ms): Empty wireframe box
      const toBlur = setTimeout(() => {
        el.dataset.buildState = 'blur';
      }, startOffsetMs + 520);

      // Stage 2 (520..1040ms): Blurred sketch -> left-to-right typing sweep
      const toTyping = setTimeout(() => {
        el.dataset.buildState = 'typing';
      }, startOffsetMs + 1040);

      // Stage 3 (1040..1920ms): Settle cleanly to crisp built card
      const toBuilt = setTimeout(() => {
        el.dataset.buildState = 'built';
        activeBuilding.delete(el);
        if (activeBuilding.size === 0 && !state.introPhase && !state.inExcludedZone) {
          startIdleTimer(false);
        }
      }, startOffsetMs + 1920);

      pendingTimers.push(toBlur, toTyping, toBuilt);
    };

    // Hero visible blocks start assembling deliberately; below-the-fold stay pending until scroll
    let heroStagger = 0;
    allTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0) {
        el.dataset.buildState = 'built';
      } else if (rect.top < vh * 0.92) {
        runStagedBuild(el, 320 + heroStagger * 220);
        heroStagger += 1;
      } else {
        el.dataset.buildState = 'pending';
      }
    });

    const introEndTimer = setTimeout(() => {
      state.introPhase = false;
      if (activeBuilding.size === 0) {
        startIdleTimer();
      }
    }, 680);
    pendingTimers.push(introEndTimer);

    const startIdleTimer = (resetActivity = true) => {
      if (resetActivity) {
        state.lastActivityAt = performance.now();
      }
      if (state.idleTimer) clearTimeout(state.idleTimer);
      const elapsed = performance.now() - state.lastActivityAt;
      const waitMs = Math.max(300, IDLE_ORBIT_DELAY_MS - elapsed);

      state.idleTimer = setTimeout(() => {
        if (state.introPhase || activeBuilding.size > 0) {
          startIdleTimer(false);
          return;
        }
        if (!state.inExcludedZone) {
          state.isOrbiting = true;
        }
      }, waitMs);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        let index = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          if (el.dataset.buildState === 'pending') {
            state.isOrbiting = false;
            runStagedBuild(el, index * 240);
            index += 1;
            observer.unobserve(el);
          }
        });
        if (index > 0) {
          startIdleTimer();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    allTargets.forEach((el) => {
      if (el.dataset.buildState === 'pending') {
        observer.observe(el);
      }
    });

    // Newly filtered Systems Matrix cards run the staged Blank -> Blur -> Type sequence
    const mutationObserver = new MutationObserver(() => {
      document.querySelectorAll<HTMLElement>('[data-agent-target]').forEach((el) => {
        if (!el.dataset.buildState) {
          runStagedBuild(el, 0);
        }
      });
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const checkExcludedZone = (target: EventTarget | null) => {
      const node = target instanceof Element ? target : null;
      const excluded = Boolean(
        node?.closest('[data-swarm-exclude]') ||
        document.activeElement?.closest('[data-swarm-exclude]')
      );
      state.inExcludedZone = excluded;
      if (excluded) {
        state.isOrbiting = false;
      }
      if (overlayRef.current) {
        overlayRef.current.style.opacity = excluded ? '0.15' : '1';
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const moveDist = Math.hypot(e.clientX - state.mouseX, e.clientY - state.mouseY);
      if (state.hasMouseMoved && state.isOrbiting && moveDist < 6) {
        return;
      }

      state.mouseX = e.clientX;
      state.mouseY = e.clientY;
      state.hasMouseMoved = true;
      checkExcludedZone(e.target);

      // Break circling cleanly when user intentionally moves across UI before settling again
      state.isOrbiting = false;
      if (!state.inExcludedZone) {
        startIdleTimer(true);
      }
    };

    const handleFocusChange = () => {
      checkExcludedZone(document.activeElement);
    };

    const handleScroll = () => {
      state.isOrbiting = false;
      startIdleTimer();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('focusin', handleFocusChange, { passive: true });
    window.addEventListener('focusout', handleFocusChange, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    startIdleTimer();

    let rafId: number;
    const startTime = performance.now();

    const getBuildSweepPoint = (rect: DOMRect, el: HTMLElement, phase: number, t: number) => {
      const stage = el.dataset.buildState;
      const w = Math.max(rect.width, 60);
      const h = Math.max(rect.height, 40);

      // During typing stage, cursors sweep horizontally across interior lines like typing text
      if (stage === 'typing') {
        const lineProgress = ((phase * 0.35 + t * 0.75) % 1 + 1) % 1;
        const rowSlot = ((Math.floor((phase + t * 0.75) * 2) % 4) + 1) / 5;
        return {
          x: rect.left + 16 + (w - 32) * lineProgress,
          y: rect.top + h * rowSlot,
        };
      }

      // During blank / blur stage, cursors trace the wireframe box perimeter slower
      const p = ((phase + t * 1.15) % 4 + 4) % 4;
      if (p < 1) return { x: rect.left + w * p, y: rect.top };
      if (p < 2) return { x: rect.right, y: rect.top + h * (p - 1) };
      if (p < 3) return { x: rect.right - w * (p - 2), y: rect.bottom };
      return { x: rect.left, y: rect.bottom - h * (p - 3) };
    };

    const animate = (now: number) => {
      if (window.innerWidth >= 768) {
        const t = (now - startTime) / 1000;
        const buildingList = Array.from(activeBuilding);

        AGENTS.forEach((agent, i) => {
          const el = cursorRefs.current[i];
          if (!el) return;

          let targetX: number;
          let targetY: number;
          let deg = -14;

          if (state.introPhase) {
            const angle = t * 4.4 + agent.orbitOffset;
            const r = 34 + (i % 4) * 16;
            targetX = centerX + Math.cos(angle) * r;
            targetY = centerY + Math.sin(angle) * r;
            deg = (angle * 180) / Math.PI + 90;
          } else if (state.inExcludedZone) {
            // Retreat politely to outer right edge while recruiter reads or types in Dispatch an Inquiry
            const parkAngle = t * 0.7 + agent.orbitOffset;
            targetX = window.innerWidth - 36 + Math.cos(parkAngle) * 14;
            targetY = 120 + i * 16 + Math.sin(parkAngle) * 12;
            deg = -20;
          } else if (buildingList.length > 0) {
            const targetEl = buildingList[i % buildingList.length];
            const rect = targetEl.getBoundingClientRect();
            const pt = getBuildSweepPoint(rect, targetEl, agent.edgePhase, t);
            targetX = Math.min(Math.max(pt.x, 12), window.innerWidth - 20);
            targetY = Math.min(Math.max(pt.y, 64), window.innerHeight - 20);
            deg = targetEl.dataset.buildState === 'typing' ? -8 : Math.sin(t * 4 + i) * 14 - 10;
          } else if (state.isOrbiting && !state.inExcludedZone) {
            const angle = t * agent.speed + agent.orbitOffset;
            targetX = state.mouseX + Math.cos(angle) * agent.radius;
            targetY = state.mouseY + Math.sin(angle) * agent.radius;
            deg = (angle * 180) / Math.PI + 90;
          } else if (state.inExcludedZone) {
            // Stay quietly clear of the Inquiry form without circling distraction
            targetX = window.innerWidth - 36;
            targetY = window.innerHeight * 0.82 + Math.sin(t * 0.5 + agent.orbitOffset) * 14;
            deg = -25;
          } else {
            // Wide gentle float around active pointer before converging into tight orbit
            const driftAngle = t * 0.65 + agent.orbitOffset;
            const standbyRadius = agent.radius * 2.2 + 65;
            targetX = state.mouseX + Math.cos(driftAngle) * standbyRadius;
            targetY = state.mouseY + Math.sin(driftAngle) * standbyRadius;
            deg = (driftAngle * 180) / Math.PI + 90;
          }

          const pos = state.positions[i];
          const ease = buildingList.length > 0 ? 0.12 : state.isOrbiting ? 0.11 : 0.075;
          pos.x += (targetX - pos.x) * ease;
          pos.y += (targetY - pos.y) * ease;

          el.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) rotate(${deg.toFixed(1)}deg)`;
        });
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('focusin', handleFocusChange);
      window.removeEventListener('focusout', handleFocusChange);
      window.removeEventListener('scroll', handleScroll);
      if (state.idleTimer) clearTimeout(state.idleTimer);
      pendingTimers.forEach((id) => clearTimeout(id));
      allTargets.forEach((el) => {
        el.dataset.buildState = 'built';
      });
    };
  }, [shouldRender]);

  if (!shouldRender) return null;

  return (
    <div
      ref={overlayRef}
      className="pointer-events-none fixed inset-0 z-40 hidden md:block overflow-hidden transition-opacity duration-300"
      aria-hidden="true"
    >
      {AGENTS.map((agent, i) => (
        <div
          key={agent.id}
          ref={(el) => {
            cursorRefs.current[i] = el;
          }}
          className="absolute top-0 left-0 will-change-transform opacity-95"
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill={agent.color}
            className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]"
          >
            <path d="M3 2l18 9-8 2-2 8-8-19z" />
          </svg>
        </div>
      ))}
    </div>
  );
}
