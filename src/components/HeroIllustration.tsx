import React, { useEffect, useState } from 'react';
import { MousePointerClick } from 'lucide-react';
import { ButtonStateId } from '../data/buttonverseSpecs';

const CYCLE_STATES: ButtonStateId[] = ['normal', 'hover', 'pressed'];

export const HeroIllustration: React.FC = () => {
  const [autoState, setAutoState] = useState<ButtonStateId>('normal');
  const [manualOverride, setManualOverride] = useState<ButtonStateId | null>(null);
  const [pulseCount, setPulseCount] = useState<number>(0);

  useEffect(() => {
    if (manualOverride !== null) return;
    let idx = 0;
    const timer = window.setInterval(() => {
      idx = (idx + 1) % CYCLE_STATES.length;
      setAutoState(CYCLE_STATES[idx]);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [manualOverride]);

  const activeState = manualOverride ?? autoState;

  const stateLabel =
    activeState === 'normal'
      ? 'Normal State'
      : activeState === 'hover'
        ? 'Hover State'
        : 'Pressed State';

  const transformReadout =
    activeState === 'normal'
      ? 'translateY(0) scale(1)'
      : activeState === 'hover'
        ? 'translateY(-2px)'
        : 'scale(0.96)';

  return (
    <div className="relative h-full min-h-[340px] rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/75 dark:bg-slate-900/55 backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-xl shadow-slate-900/5 dark:shadow-black/40">
      {/* Decorative Orbital Gradient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gradient-to-br from-violet-500/25 via-blue-500/20 to-cyan-400/25 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="bv-orbit-ring w-64 h-64 rounded-full border border-dashed border-cyan-500/25 dark:border-cyan-400/20" />
      </div>

      {/* Top Metadata Strip (Unboxed) */}
      <div className="relative z-10 flex items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <span className="font-medium text-slate-700 dark:text-slate-200">
          Interactive State Preview
        </span>
        <span className="font-mono tabular-nums">188 × 48 px · 12px radius</span>
      </div>

      {/* Center Animated Button Stage */}
      <div className="relative z-10 my-8 flex flex-col items-center justify-center">
        <div className="relative flex items-center justify-center">
          {/* Expanding Kinetic Pulse Halo */}
          <span
            aria-hidden="true"
            className="bv-hero-pulse absolute inset-0 rounded-xl border border-cyan-400/50 dark:border-cyan-400/40 pointer-events-none"
          />

          <button
            type="button"
            onMouseEnter={() => setManualOverride('hover')}
            onMouseLeave={() => setManualOverride(null)}
            onPointerDown={() => setManualOverride('pressed')}
            onPointerUp={() => setManualOverride('hover')}
            onClick={() => setPulseCount((c) => c + 1)}
            className={`bv-btn bv-btn--primary ${
              activeState === 'normal'
                ? 'is-normal'
                : activeState === 'hover'
                  ? 'is-hover'
                  : 'is-pressed'
            }`}
          >
            <MousePointerClick className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Primary Button</span>
          </button>
        </div>

        {/* Interactive State Switcher */}
        <div
          role="group"
          aria-label="Hero illustration state selector"
          className="mt-7 inline-flex items-center p-1 rounded-xl bg-slate-100/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-white/10"
        >
          {CYCLE_STATES.map((st) => {
            const selected = activeState === st;
            const title =
              st === 'normal' ? 'Normal' : st === 'hover' ? 'Hover' : 'Pressed';
            return (
              <button
                key={st}
                type="button"
                onClick={() =>
                  setManualOverride((prev) => (prev === st ? null : st))
                }
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Live Readout */}
      <div className="relative z-10 pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
        <span>
          Active:{' '}
          <strong className="font-semibold text-slate-900 dark:text-white">
            {stateLabel}
          </strong>
        </span>
        <span className="font-mono text-[11px] tabular-nums">
          {transformReadout}
          {pulseCount > 0 ? ` · ${pulseCount} taps` : ''}
        </span>
      </div>
    </div>
  );
};
