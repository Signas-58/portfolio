'use client';

import React, { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { useTheme } from '@/context/ThemeContext';

export interface CloneSourcePreview {
  badge?: string;
  title: string;
  subtitle?: string;
}

type ClonePhase = 'pending' | 'boxed' | 'cloning' | 'rewriting' | 'done';

interface CloneCardGridProps {
  children: React.ReactNode;
  sourcePreview: CloneSourcePreview;
  className?: string;
  compact?: boolean;
}

const emptySubscribe = () => () => {};

function mapBuildStateToClonePhase(buildState: string | undefined): ClonePhase {
  switch (buildState) {
    case 'blank':
      return 'boxed';
    case 'blur':
      return 'cloning';
    case 'typing':
      return 'rewriting';
    case 'built':
      return 'done';
    default:
      return 'pending';
  }
}

/**
 * Swarm-controlled clone-and-rewrite sequence:
 * - Zero cards are rendered or duplicated until SwarmCursors land on `[data-agent-mode="clone"]`
 * - `blank` -> empty grid wireframe; `blur` -> Slot 0 appears & clones copy across slots; `typing` -> blue highlight sweep rewrites into real cards; `built` -> done
 */
export default function CloneCardGrid({
  children,
  sourcePreview,
  className = '',
  compact = false,
}: CloneCardGridProps) {
  const { isRecruiterMode, isSwarmEnabled } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const autoId = useId();
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<ClonePhase>('pending');

  const isActive = mounted && !isRecruiterMode && isSwarmEnabled;

  useEffect(() => {
    const node = gridRef.current;
    if (!isActive || !node) return;

    const syncFromDataset = () => {
      setPhase(mapBuildStateToClonePhase(node.dataset.buildState));
    };

    const initTimer = setTimeout(syncFromDataset, 0);
    const attrObserver = new MutationObserver(syncFromDataset);
    attrObserver.observe(node, { attributes: true, attributeFilter: ['data-build-state'] });

    return () => {
      clearTimeout(initTimer);
      attrObserver.disconnect();
    };
  }, [isActive]);

  if (!isActive) {
    return <div className={className}>{children}</div>;
  }

  if (phase === 'done') {
    return (
      <div
        ref={gridRef}
        data-agent-target={`clone-${autoId}`}
        data-agent-mode="clone"
        className={className}
      >
        {children}
      </div>
    );
  }

  const items = React.Children.toArray(children);

  return (
    <div
      ref={gridRef}
      data-agent-target={`clone-${autoId}`}
      data-agent-mode="clone"
      className={className}
    >
      {items.map((child, idx) => {
        if (phase === 'pending' || phase === 'boxed') {
          return (
            <div
              key={idx}
              data-clone-slot={idx}
              className={`relative h-full transition-opacity duration-200 ${
                phase === 'pending' ? 'md:opacity-0' : idx === 0 ? 'md:opacity-25' : 'md:opacity-0'
              }`}
            >
              {child}
            </div>
          );
        }

        if (idx === 0) {
          return (
            <div key={idx} data-clone-slot={0} className="relative h-full">
              {child}
              <span
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute inset-0 rounded-2xl border border-red-500/70 shadow-[0_0_20px_rgba(239,68,68,0.18)]"
              />
            </div>
          );
        }

        const isCloning = phase === 'cloning';
        const isRewriting = phase === 'rewriting';

        return (
          <div key={idx} data-clone-slot={idx} className="relative h-full">
            <div className={`h-full transition-opacity duration-200 ${isCloning ? 'md:opacity-10' : 'opacity-100'}`}>
              {child}
            </div>

            {/* Visual Clone Overlay fades rapidly once rewriting types real cards in */}
            <div
              aria-hidden="true"
              style={{ transitionDelay: isCloning ? `${Math.min(idx * 90, 360)}ms` : '0ms' }}
              className={`hidden md:flex flex-col justify-center pointer-events-none absolute inset-0 rounded-2xl border bg-[#0A0A0A]/95 overflow-hidden transition-all duration-200 ${
                compact ? 'p-3' : 'p-5 sm:p-6'
              } ${
                isCloning
                  ? 'border-red-500/80 opacity-100 translate-x-0 shadow-[0_0_24px_rgba(239,68,68,0.18)]'
                  : 'border-sky-400/70 opacity-0 translate-x-1'
              }`}
            >
              {sourcePreview.badge && (
                <span className="text-[10px] font-mono uppercase tracking-wider text-red-400 mb-1 truncate">
                  {sourcePreview.badge}
                </span>
              )}
              <p className={`font-bold text-zinc-100 truncate ${compact ? 'text-xs' : 'text-sm sm:text-base'}`}>
                {sourcePreview.title}
              </p>
              {sourcePreview.subtitle && (
                <p className="text-[11px] font-mono text-zinc-400 line-clamp-2 mt-1">
                  {sourcePreview.subtitle}
                </p>
              )}

              {/* Translucent Blue Selection Sweep */}
              <div
                className={`absolute inset-y-2 left-2 rounded bg-sky-500/30 border-r-2 border-sky-400 transition-all duration-700 ${
                  isRewriting ? 'right-2 opacity-95' : 'right-full opacity-0'
                }`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
