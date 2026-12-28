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

interface TypeEntry {
  node: Text;
  fullText: string;
}

interface TypeSession {
  el: HTMLElement;
  entries: TypeEntry[];
  totalChars: number;
  startedAt: number | null;
  durationMs: number;
  lastRenderedCount: number;
  prevMinHeight: string;
  caretPoint: { x: number; y: number; h: number } | null;
}

const AGENTS: AgentCursor[] = [
  { id: '1', color: '#ef4444', orbitOffset: 0.0, radius: 44, speed: 1.5, edgePhase: 0.0 },
  { id: '2', color: '#38bdf8', orbitOffset: 0.45, radius: 54, speed: 1.32, edgePhase: 0.6 },
  { id: '3', color: '#facc15', orbitOffset: 0.9, radius: 48, speed: 1.65, edgePhase: 1.2 },
  { id: '4', color: '#22c55e', orbitOffset: 1.35, radius: 60, speed: 1.2, edgePhase: 1.8 },
  { id: '5', color: '#a855f7', orbitOffset: 1.8, radius: 52, speed: 1.46, edgePhase: 2.4 },
  { id: '6', color: '#f472b6', orbitOffset: 2.25, radius: 66, speed: 1.16, edgePhase: 3.0 },
  { id: '7', color: '#f8fafc', orbitOffset: 2.7, radius: 40, speed: 1.72, edgePhase: 3.6 },
  { id: '8', color: '#fb923c', orbitOffset: 3.15, radius: 58, speed: 1.28, edgePhase: 0.3 },
  { id: '9', color: '#06b6d4', orbitOffset: 3.6, radius: 50, speed: 1.38, edgePhase: 0.9 },
  { id: '10', color: '#34d399', orbitOffset: 4.05, radius: 62, speed: 1.24, edgePhase: 1.5 },
  { id: '11', color: '#f43f5e', orbitOffset: 4.5, radius: 46, speed: 1.58, edgePhase: 2.1 },
  { id: '12', color: '#818cf8', orbitOffset: 4.95, radius: 56, speed: 1.35, edgePhase: 2.7 },
  { id: '13', color: '#fde047', orbitOffset: 5.4, radius: 68, speed: 1.12, edgePhase: 3.3 },
  { id: '14', color: '#e879f9', orbitOffset: 5.85, radius: 42, speed: 1.54, edgePhase: 3.9 },
];

const WIREFRAME_SLOTS = [0, 1];
const CARET_SLOTS = [0, 1];
const MAX_CONCURRENT_BUILDS = 2;

const emptySubscribe = () => () => {};

function collectTypeNodes(rootEl: HTMLElement): TypeEntry[] {
  const isCloneGrid = rootEl.dataset.agentMode === 'clone';
  const entries: TypeEntry[] = [];
  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const text = node.nodeValue;
      if (!text || !text.trim()) return NodeFilter.FILTER_REJECT;

      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;

      const tag = parent.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'OPTION') {
        return NodeFilter.FILTER_REJECT;
      }
      if (parent.closest('svg, [aria-hidden="true"], .sr-only, [data-swarm-exclude]')) {
        return NodeFilter.FILTER_REJECT;
      }
      if (isCloneGrid && parent.closest('[data-clone-slot="0"]')) {
        // Keep Slot 0 source intact while rewritten clones (slots 1..N) type into existence
        return NodeFilter.FILTER_REJECT;
      }
      const nearestTarget = parent.closest<HTMLElement>('[data-agent-target]');
      if (nearestTarget && nearestTarget !== rootEl) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  let current = walker.nextNode();
  while (current) {
    const textNode = current as Text;
    entries.push({ node: textNode, fullText: textNode.nodeValue || '' });
    current = walker.nextNode();
  }
  return entries;
}

/**
 * Label-free multi-agent cursor swarm + high-speed DOM typewriter choreographer:
 * - Coordinates cleanly with 5s IntroSwarmSplash
 * - Bounded queue owns every card, BlueprintReveal header, and CloneCardGrid rewrite
 * - Flashes sky-blue Figma wireframes with corner handles + live W x H badges
 * - Empties target text nodes and types characters rapidly into existence with live Range caret
 */
export default function SwarmCursors() {
  const { isRecruiterMode, isCVModalOpen, isSwarmEnabled } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const shouldRender = mounted && !isRecruiterMode && !isCVModalOpen && isSwarmEnabled;
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const cursorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wireframeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wireframeDimRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const caretRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!mounted) return;

    const getAllTargets = () =>
      Array.from(document.querySelectorAll<HTMLElement>('[data-agent-target]'));

    if (!shouldRender) {
      getAllTargets().forEach((el) => {
        el.dataset.buildState = 'built';
      });
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const centerX = vw * 0.5;
    const centerY = vh * 0.45;

    const activeBuilding = new Set<HTMLElement>();
    const visibleQueue = new Set<HTMLElement>();
    const typeSessions = new Map<HTMLElement, TypeSession>();
    const pendingTimers: ReturnType<typeof setTimeout>[] = [];
    const caretRange = document.createRange();

    const IDLE_ORBIT_DELAY_MS = 2200;
    const EXCLUDE_BUFFER_PX = 80;

    const splashDomPresent = Boolean(document.querySelector('[data-intro-splash]'));
    const splashExpectedOnMount = (() => {
      if (window.innerWidth < 768) return false;
      try {
        const seen = sessionStorage.getItem('tsakane_intro_seen') === '1';
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        return !seen && !reduce;
      } catch {
        return false;
      }
    })();

    const state = {
      mouseX: vw * 0.5,
      mouseY: vh * 0.45,
      hasMouseMoved: false,
      lastActivityAt: performance.now(),
      isOrbiting: false,
      inExcludedZone: false,
      splashActive: splashDomPresent || splashExpectedOnMount,
      heroReleased: !(splashDomPresent || splashExpectedOnMount),
      positions: AGENTS.map(() => ({ x: centerX, y: centerY })),
      idleTimer: null as ReturnType<typeof setTimeout> | null,
    };

    if (overlayRef.current) {
      overlayRef.current.style.opacity = state.splashActive ? '0' : '1';
    }

    const restoreTypeSession = (el: HTMLElement) => {
      const session = typeSessions.get(el);
      if (!session) return;
      session.entries.forEach(({ node, fullText }) => {
        if (node.isConnected && node.nodeValue !== fullText) {
          node.nodeValue = fullText;
        }
      });
      el.style.minHeight = session.prevMinHeight;
      typeSessions.delete(el);
    };

    const restoreAllSessions = () => {
      Array.from(typeSessions.keys()).forEach(restoreTypeSession);
    };

    const initTypeSession = (el: HTMLElement, durationMs: number, clearImmediately: boolean): TypeSession | null => {
      if (typeSessions.has(el)) {
        return typeSessions.get(el) || null;
      }
      const entries = collectTypeNodes(el);
      if (entries.length === 0) return null;

      const totalChars = entries.reduce((sum, entry) => sum + entry.fullText.length, 0);
      const prevMinHeight = el.style.minHeight;
      const rect = el.getBoundingClientRect();
      if (rect.height > 0 && !prevMinHeight) {
        el.style.minHeight = `${Math.ceil(rect.height)}px`;
      }

      if (clearImmediately) {
        entries.forEach((entry) => {
          if (entry.node.isConnected) entry.node.nodeValue = '';
        });
      }

      const session: TypeSession = {
        el,
        entries,
        totalChars,
        startedAt: null,
        durationMs,
        lastRenderedCount: clearImmediately ? 0 : totalChars,
        prevMinHeight,
        caretPoint: null,
      };
      typeSessions.set(el, session);
      return session;
    };

    const renderTypedChars = (session: TypeSession, targetChars: number) => {
      const clamped = Math.max(0, Math.min(session.totalChars, targetChars));
      if (clamped === session.lastRenderedCount) return;
      session.lastRenderedCount = clamped;

      let remaining = clamped;
      let activeNode: Text | null = null;
      let activeOffset = 0;

      for (const entry of session.entries) {
        if (!entry.node.isConnected) continue;
        const len = entry.fullText.length;

        if (remaining <= 0) {
          if (entry.node.nodeValue !== '') entry.node.nodeValue = '';
        } else if (remaining >= len) {
          if (entry.node.nodeValue !== entry.fullText) entry.node.nodeValue = entry.fullText;
          remaining -= len;
          activeNode = entry.node;
          activeOffset = len;
        } else {
          const slice = entry.fullText.slice(0, remaining);
          if (entry.node.nodeValue !== slice) entry.node.nodeValue = slice;
          activeNode = entry.node;
          activeOffset = slice.length;
          remaining = 0;
        }
      }

      if (activeNode && activeNode.isConnected && activeOffset > 0 && clamped < session.totalChars) {
        try {
          caretRange.setStart(activeNode, Math.max(0, activeOffset - 1));
          caretRange.setEnd(activeNode, activeOffset);
          const r = caretRange.getBoundingClientRect();
          if (r.height > 0 && r.bottom > 0 && r.top < window.innerHeight) {
            session.caretPoint = {
              x: Math.min(r.right + 1, window.innerWidth - 10),
              y: r.top,
              h: Math.max(14, Math.min(42, r.height)),
            };
            return;
          }
        } catch {
          // Safe fallback if DOM text offset shifts mid-frame
        }
      }
      session.caretPoint = null;
    };

    const clearPendingBuildTimers = () => {
      while (pendingTimers.length > 0) {
        const t = pendingTimers.pop();
        if (t !== undefined) clearTimeout(t);
      }
    };

    const startIdleTimer = (resetActivity = true) => {
      if (resetActivity) {
        state.lastActivityAt = performance.now();
      }
      if (state.idleTimer) clearTimeout(state.idleTimer);
      const elapsed = performance.now() - state.lastActivityAt;
      const waitMs = Math.max(350, IDLE_ORBIT_DELAY_MS - elapsed);

      state.idleTimer = setTimeout(() => {
        if (state.splashActive || activeBuilding.size > 0 || visibleQueue.size > 0) {
          startIdleTimer(false);
          return;
        }
        if (!state.inExcludedZone) {
          state.isOrbiting = true;
        }
      }, waitMs);
    };

    const hasUnbuiltAncestor = (el: HTMLElement): boolean => {
      const parentTarget = el.parentElement?.closest<HTMLElement>('[data-agent-target]');
      if (!parentTarget) return false;
      return parentTarget.dataset.buildState !== 'built';
    };

    const settleTarget = (el: HTMLElement) => {
      restoreTypeSession(el);
      el.dataset.buildState = 'built';
      activeBuilding.delete(el);
    };

    const runStagedBuild = (el: HTMLElement) => {
      const mode = el.dataset.agentMode;
      const isClone = mode === 'clone';
      const isBlueprint = mode === 'blueprint';
      const fastHero = state.splashActive;

      state.isOrbiting = false;
      el.dataset.buildState = 'blank';
      activeBuilding.add(el);

      // Measure text node count cleanly (Blueprint keeps misaligned ghost during snap before clearing at typing; standard clears immediately)
      const prelimEntries = collectTypeNodes(el);
      const charCount = prelimEntries.reduce((sum, entry) => sum + entry.fullText.length, 0);
      const typingDurationMs = fastHero
        ? Math.min(1000, Math.max(460, Math.round(charCount * 3.8)))
        : Math.min(1450, Math.max(640, Math.round(charCount * 4.5)));

      // Clear standard cards right away so text doesn't look pre-rendered underneath
      if (!isBlueprint && !isClone) {
        initTypeSession(el, typingDurationMs, true);
      }

      const blurDelay = fastHero ? 260 : isBlueprint ? 480 : isClone ? 560 : 520;
      const typeDelay = fastHero ? 560 : isBlueprint ? 920 : isClone ? 1420 : 940;
      const builtDelay = typeDelay + (charCount > 0 ? typingDurationMs + 130 : 280);

      const toBlur = setTimeout(() => {
        if (el.dataset.buildState === 'blank') {
          el.dataset.buildState = 'blur';
        }
      }, blurDelay);

      const toTyping = setTimeout(() => {
        if (el.dataset.buildState !== 'blur') return;
        el.dataset.buildState = 'typing';

        const session = initTypeSession(el, typingDurationMs, true);
        if (session) {
          session.entries.forEach((entry) => {
            if (entry.node.isConnected) entry.node.nodeValue = '';
          });
          session.lastRenderedCount = 0;
          session.startedAt = performance.now();
        }
      }, typeDelay);

      const toBuilt = setTimeout(() => {
        if (el.dataset.buildState !== 'built') {
          settleTarget(el);
        } else {
          restoreTypeSession(el);
          activeBuilding.delete(el);
        }
        pumpBuildQueue();
        if (activeBuilding.size === 0 && visibleQueue.size === 0 && !state.splashActive && !state.inExcludedZone) {
          startIdleTimer(false);
        }
      }, builtDelay);

      pendingTimers.push(toBlur, toTyping, toBuilt);
    };

    const pumpBuildQueue = () => {
      if (!state.heroReleased) return;
      const limit = state.splashActive ? 4 : MAX_CONCURRENT_BUILDS;
      if (activeBuilding.size >= limit || visibleQueue.size === 0) return;

      const candidates = Array.from(visibleQueue)
        .filter((el) => el.isConnected && el.dataset.buildState === 'pending' && !hasUnbuiltAncestor(el))
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);

      for (const nextEl of candidates) {
        if (activeBuilding.size >= limit) break;
        visibleQueue.delete(nextEl);
        observer.unobserve(nextEl);
        runStagedBuild(nextEl);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            if (el.dataset.buildState === 'pending') {
              visibleQueue.add(el);
            }
          } else {
            visibleQueue.delete(el);
          }
        });
        pumpBuildQueue();
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    const registerTargets = (resetVisibleHero = false) => {
      const curVh = window.innerHeight;
      getAllTargets().forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -40) {
          settleTarget(el);
          observer.unobserve(el);
          visibleQueue.delete(el);
          return;
        }
        if (resetVisibleHero && rect.top < curVh * 1.15) {
          restoreTypeSession(el);
          observer.unobserve(el);
          visibleQueue.delete(el);
          el.dataset.buildState = 'pending';
          observer.observe(el);
          return;
        }
        if (!el.dataset.buildState || el.dataset.buildState === 'pending') {
          el.dataset.buildState = 'pending';
          observer.observe(el);
        }
      });
    };

    registerTargets(false);

    // Watch for filtered cards or dynamically mounted components
    const mutationObserver = new MutationObserver(() => {
      getAllTargets().forEach((el) => {
        if (!el.dataset.buildState) {
          el.dataset.buildState = 'pending';
          observer.observe(el);
        }
      });
      pumpBuildQueue();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const checkExcludedZone = (target: EventTarget | null) => {
      const node = target instanceof Element ? target : null;
      const directExcluded = Boolean(
        node?.closest('[data-swarm-exclude]') ||
        document.activeElement?.closest('[data-swarm-exclude]')
      );
      const nearExcluded = Array.from(document.querySelectorAll<HTMLElement>('[data-swarm-exclude]')).some((el) => {
        const rect = el.getBoundingClientRect();
        return (
          state.mouseX >= rect.left - EXCLUDE_BUFFER_PX &&
          state.mouseX <= rect.right + EXCLUDE_BUFFER_PX &&
          state.mouseY >= rect.top - EXCLUDE_BUFFER_PX &&
          state.mouseY <= rect.bottom + EXCLUDE_BUFFER_PX
        );
      });

      const excluded = directExcluded || nearExcluded;
      state.inExcludedZone = excluded;
      if (excluded) {
        state.isOrbiting = false;
      }
      if (overlayRef.current) {
        overlayRef.current.style.opacity = state.splashActive ? '0' : excluded ? '0.15' : '1';
      }
    };

    const handleIntroStart = () => {
      clearPendingBuildTimers();
      restoreAllSessions();
      activeBuilding.clear();
      state.splashActive = true;
      state.heroReleased = false;
      state.isOrbiting = false;
      if (overlayRef.current) {
        overlayRef.current.style.opacity = '0';
      }
      registerTargets(true);
    };

    const handleIntroWireframes = () => {
      state.heroReleased = true;
      pumpBuildQueue();
    };

    const handleIntroDone = () => {
      state.splashActive = false;
      state.heroReleased = true;
      if (overlayRef.current) {
        overlayRef.current.style.opacity = state.inExcludedZone ? '0.15' : '1';
      }
      pumpBuildQueue();
      startIdleTimer(true);
    };

    const handlePointerDown = (e: PointerEvent) => {
      const node = e.target instanceof Element ? e.target : null;
      const targetBox = node?.closest<HTMLElement>('[data-agent-target]');
      if (targetBox && activeBuilding.has(targetBox)) {
        settleTarget(targetBox);
        pumpBuildQueue();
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
      const curVh = window.innerHeight;
      activeBuilding.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -20 || r.top > curVh + 20) {
          settleTarget(el);
        }
      });
      pumpBuildQueue();
      startIdleTimer(true);
    };

    window.addEventListener('pointerdown', handlePointerDown, { capture: true, passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('focusin', handleFocusChange, { passive: true });
    window.addEventListener('focusout', handleFocusChange, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('tsakane-intro-start', handleIntroStart);
    window.addEventListener('tsakane-intro-wireframes', handleIntroWireframes);
    window.addEventListener('tsakane-intro-done', handleIntroDone);

    if (state.heroReleased) {
      pumpBuildQueue();
      startIdleTimer(true);
    }

    let rafId: number;
    const startTime = performance.now();

    const getBuildSweepPoint = (rect: DOMRect, el: HTMLElement, phase: number, t: number, agentIdx: number) => {
      const stage = el.dataset.buildState;
      const mode = el.dataset.agentMode;
      const w = Math.max(rect.width, 60);
      const h = Math.max(rect.height, 40);
      const session = typeSessions.get(el);

      // Lead cursors follow the live typed character coordinate directly
      if (stage === 'typing' && session?.caretPoint && agentIdx % 2 === 0) {
        return {
          x: session.caretPoint.x + Math.sin(t * 9 + agentIdx) * 8 + 4,
          y: session.caretPoint.y + session.caretPoint.h * 0.55 + Math.cos(t * 7 + agentIdx) * 5,
        };
      }

      if (mode === 'clone' && stage === 'blur') {
        const sweep = ((phase * 0.35 + t * 0.48) % 1 + 1) % 1;
        const lane = ((Math.floor((phase + t * 0.48) * 2) % 3) + 1) / 4;
        return {
          x: rect.left + 20 + (w - 40) * sweep,
          y: rect.top + h * lane,
        };
      }

      if (stage === 'typing') {
        const lineProgress = ((phase * 0.35 + t * 0.42) % 1 + 1) % 1;
        const rowSlot = ((Math.floor((phase + t * 0.42) * 2) % 4) + 1) / 5;
        return {
          x: rect.left + 16 + (w - 32) * lineProgress,
          y: rect.top + h * rowSlot,
        };
      }

      const p = ((phase + t * 0.55) % 4 + 4) % 4;
      if (p < 1) return { x: rect.left + w * p, y: rect.top };
      if (p < 2) return { x: rect.right, y: rect.top + h * (p - 1) };
      if (p < 3) return { x: rect.right - w * (p - 2), y: rect.bottom };
      return { x: rect.left, y: rect.bottom - h * (p - 3) };
    };

    const animate = (now: number) => {
      if (window.innerWidth >= 768) {
        const t = (now - startTime) / 1000;
        const buildingList = Array.from(activeBuilding);

        // Advance active high-speed character-by-character typing sessions
        typeSessions.forEach((session, el) => {
          if (el.dataset.buildState !== 'typing' || session.startedAt === null) return;
          const progress = Math.min(1, Math.max(0, (now - session.startedAt) / session.durationMs));
          const charTarget = Math.max(1, Math.floor(progress * session.totalChars));
          renderTypedChars(session, charTarget);
        });

        // Sync live Figma wireframe bounding boxes & tracked typing carets
        WIREFRAME_SLOTS.forEach((slotIdx) => {
          const wfEl = wireframeRefs.current[slotIdx];
          const caretEl = caretRefs.current[slotIdx];
          const targetEl = !state.splashActive && !state.inExcludedZone ? buildingList[slotIdx] : undefined;

          if (wfEl) {
            if (!targetEl) {
              wfEl.style.opacity = '0';
            } else {
              const rect = targetEl.getBoundingClientRect();
              if (rect.width < 12 || rect.height < 12) {
                wfEl.style.opacity = '0';
              } else {
                const pad = 6;
                wfEl.style.transform = `translate3d(${(rect.left - pad).toFixed(1)}px, ${(rect.top - pad).toFixed(1)}px, 0)`;
                wfEl.style.width = `${Math.round(rect.width + pad * 2)}px`;
                wfEl.style.height = `${Math.round(rect.height + pad * 2)}px`;

                const buildStage = targetEl.dataset.buildState;
                wfEl.style.opacity = buildStage === 'blank' ? '1' : buildStage === 'blur' ? '0.78' : '0.3';

                const dimEl = wireframeDimRefs.current[slotIdx];
                if (dimEl) {
                  const label = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
                  if (dimEl.textContent !== label) dimEl.textContent = label;
                }
              }
            }
          }

          if (caretEl) {
            const session = targetEl ? typeSessions.get(targetEl) : undefined;
            if (!targetEl || targetEl.dataset.buildState !== 'typing' || !session?.caretPoint || state.splashActive || state.inExcludedZone) {
              caretEl.style.opacity = '0';
            } else {
              const cp = session.caretPoint;
              caretEl.style.transform = `translate3d(${cp.x.toFixed(1)}px, ${cp.y.toFixed(1)}px, 0)`;
              caretEl.style.height = `${cp.h.toFixed(0)}px`;
              caretEl.style.opacity = '1';
            }
          }
        });

        AGENTS.forEach((agent, i) => {
          const el = cursorRefs.current[i];
          if (!el) return;

          let targetX: number;
          let targetY: number;
          let deg = -14;

          if (state.inExcludedZone) {
            const parkAngle = t * 0.55 + agent.orbitOffset;
            targetX = window.innerWidth - 36 + Math.cos(parkAngle) * 14;
            targetY = 120 + i * 16 + Math.sin(parkAngle) * 12;
            deg = -20;
          } else if (buildingList.length > 0) {
            const targetEl = buildingList[i % buildingList.length];
            const rect = targetEl.getBoundingClientRect();
            const pt = getBuildSweepPoint(rect, targetEl, agent.edgePhase, t, i);
            targetX = Math.min(Math.max(pt.x, 12), window.innerWidth - 20);
            targetY = Math.min(Math.max(pt.y, 64), window.innerHeight - 20);
            deg = targetEl.dataset.buildState === 'typing' ? -8 : Math.sin(t * 2.4 + i) * 14 - 10;
          } else if (state.isOrbiting) {
            const angle = t * agent.speed + agent.orbitOffset;
            targetX = state.mouseX + Math.cos(angle) * agent.radius;
            targetY = state.mouseY + Math.sin(angle) * agent.radius;
            deg = (angle * 180) / Math.PI + 90;
          } else {
            const driftAngle = t * 0.5 + agent.orbitOffset;
            const standbyRadius = agent.radius * 2.2 + 65;
            targetX = state.mouseX + Math.cos(driftAngle) * standbyRadius;
            targetY = state.mouseY + Math.sin(driftAngle) * standbyRadius;
            deg = (driftAngle * 180) / Math.PI + 90;
          }

          const pos = state.positions[i];
          const ease = buildingList.length > 0
            ? (buildingList[i % buildingList.length]?.dataset.buildState === 'typing' ? 0.16 : 0.065)
            : state.isOrbiting
            ? 0.085
            : 0.055;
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
      clearPendingBuildTimers();
      restoreAllSessions();
      window.removeEventListener('pointerdown', handlePointerDown, { capture: true });
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('focusin', handleFocusChange);
      window.removeEventListener('focusout', handleFocusChange);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('tsakane-intro-start', handleIntroStart);
      window.removeEventListener('tsakane-intro-wireframes', handleIntroWireframes);
      window.removeEventListener('tsakane-intro-done', handleIntroDone);
      if (state.idleTimer) clearTimeout(state.idleTimer);
      getAllTargets().forEach((el) => {
        el.dataset.buildState = 'built';
      });
    };
  }, [mounted, shouldRender]);

  if (!shouldRender) return null;

  return (
    <div
      ref={overlayRef}
      className="pointer-events-none fixed inset-0 z-40 hidden md:block overflow-hidden transition-opacity duration-300"
      aria-hidden="true"
    >
      {/* Live Blue Figma Wireframe Flash Boxes */}
      {WIREFRAME_SLOTS.map((slotIdx) => (
        <div
          key={slotIdx}
          ref={(el) => {
            wireframeRefs.current[slotIdx] = el;
          }}
          data-wireframe-box={slotIdx}
          style={{ opacity: 0 }}
          className="absolute top-0 left-0 rounded-xl border-[1.5px] border-sky-400/90 bg-sky-400/[0.06] shadow-[0_0_24px_rgba(56,189,248,0.2)] transition-opacity duration-300 will-change-transform"
        >
          <span className="absolute -top-1 -left-1 w-2 h-2 bg-[#050505] border border-sky-400" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#050505] border border-sky-400" />
          <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#050505] border border-sky-400" />
          <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#050505] border border-sky-400" />
          <span
            ref={(el) => {
              wireframeDimRefs.current[slotIdx] = el;
            }}
            className="absolute -top-5 left-0 px-1.5 py-0.5 rounded bg-sky-500 text-[#050505] font-mono text-[9px] font-bold tracking-wider"
          >
            0 × 0
          </span>
        </div>
      ))}

      {/* Live Glowing Typing Carets tracking character-by-character typing */}
      {CARET_SLOTS.map((slotIdx) => (
        <div
          key={slotIdx}
          ref={(el) => {
            caretRefs.current[slotIdx] = el;
          }}
          data-typing-caret={slotIdx}
          style={{ opacity: 0 }}
          className="absolute top-0 left-0 w-[3px] rounded-[1px] bg-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.95)] will-change-transform"
        />
      ))}

      {/* 14 Label-Free Colored Swarm Cursors */}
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
