'use client';

import React, { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { useTheme } from '@/context/ThemeContext';

type RevealPhase = 'pending' | 'boxed' | 'snapping' | 'reflow' | 'settled';

interface BlueprintRevealProps {
  children: React.ReactNode;
  dimensionLabel?: string;
  variant?: 'flagship' | 'header';
  className?: string;
}

const emptySubscribe = () => () => {};

function mapBuildStateToPhase(buildState: string | undefined): RevealPhase {
  switch (buildState) {
    case 'blank':
      return 'boxed';
    case 'blur':
      return 'snapping';
    case 'typing':
      return 'reflow';
    case 'built':
      return 'settled';
    default:
      return 'pending';
  }
}

/**
 * Swarm-controlled "Misaligned -> Snapped" Figma wireframe reveal:
 * - Reacts strictly to `data-build-state` set by SwarmCursors (never builds without cursors present)
 * - blank -> tilted off-axis box; blur -> snap flush to 0deg + crimson guide; typing -> measure reflow; built -> settled
 */
export default function BlueprintReveal({
  children,
  dimensionLabel = '640 × 92',
  variant = 'header',
  className = '',
}: BlueprintRevealProps) {
  const { isRecruiterMode, isSwarmEnabled } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const autoId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<RevealPhase>('pending');

  const isActive = mounted && !isRecruiterMode && isSwarmEnabled;

  useEffect(() => {
    const node = rootRef.current;
    if (!isActive || !node) return;

    const syncFromDataset = () => {
      setPhase(mapBuildStateToPhase(node.dataset.buildState));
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

  const showChrome = phase === 'boxed' || phase === 'snapping' || phase === 'reflow';
  const showMarginGuide = phase === 'snapping' || phase === 'reflow';
  const isTilted = phase === 'pending' || phase === 'boxed';
  const isCompressed = phase === 'snapping';
  const isReflow = phase === 'reflow';

  const transformClass = isTilted
    ? 'md:-rotate-[1.2deg] md:translate-x-[10px]'
    : isCompressed
    ? 'md:rotate-0 md:translate-x-0 md:scale-x-[0.985]'
    : 'md:rotate-0 md:translate-x-0 md:scale-x-100';

  const measureClass =
    variant === 'flagship' && (phase === 'boxed' || phase === 'snapping')
      ? 'md:max-w-[calc(100%+20px)]'
      : variant === 'flagship' && isReflow
      ? 'md:max-w-[93%]'
      : 'max-w-full';

  const visibilityClass =
    phase === 'pending'
      ? 'md:opacity-0'
      : phase === 'boxed'
      ? 'md:opacity-15 md:blur-[5px]'
      : phase === 'snapping'
      ? 'md:opacity-65 md:blur-[2px]'
      : 'opacity-100 blur-none';

  return (
    <div
      ref={rootRef}
      data-agent-target={`blueprint-${autoId}`}
      data-agent-mode="blueprint"
      className={`relative ${className}`}
    >
      {/* Crimson vertical margin alignment guide */}
      {showMarginGuide && (
        <span
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute -left-3.5 top-0 bottom-0 w-[2px] bg-red-500/85 shadow-[0_0_10px_rgba(239,68,68,0.6)]"
        />
      )}

      <div
        className={`relative origin-left transition-all duration-500 ease-out ${transformClass} ${measureClass} ${visibilityClass}`}
      >
        {children}

        {/* Inner I-beam & Reflow Highlight Sweep synced with cursor phases */}
        {showChrome && (
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute -inset-2 rounded-lg transition-opacity duration-300"
          >
            <span className="sr-only">{dimensionLabel}</span>
            {(phase === 'boxed' || phase === 'snapping') && (
              <span className="absolute left-1.5 top-2 w-[2px] h-7 bg-sky-300 animate-pulse shadow-[0_0_8px_rgba(125,211,252,0.9)]" />
            )}

            {phase === 'reflow' && (
              <>
                <span className="absolute inset-x-1 top-1/2 bottom-1.5 rounded bg-sky-500/15 border-r-2 border-sky-400 animate-pulse" />
                <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-gradient-to-r from-sky-400 via-zinc-300 to-transparent" />
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
