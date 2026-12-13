import React, { useCallback, useEffect, useState } from 'react';
import { ArrowDownRight, Check, Moon, SlidersHorizontal, Sun } from 'lucide-react';
import {
  BUTTON_STATES,
  BUTTON_VARIANTS,
  ButtonVariantId,
  PlaygroundConfig,
} from './data/buttonverseSpecs';
import { HeroIllustration } from './components/HeroIllustration';
import { PlaygroundSection } from './components/PlaygroundSection';
import { ShowcaseButton } from './components/ShowcaseButton';

const DEFAULT_PLAYGROUND_CONFIG: PlaygroundConfig = {
  variantId: 'primary',
  label: 'Primary Button',
  bgColor: '#4F46E5',
  textColor: '#FFFFFF',
  borderRadius: 12,
  size: 'md',
  glowIntensity: 75,
  isOutline: false,
};

interface InteractionReadout {
  variantName: string;
  stateName: string;
  eventType: 'Hovered' | 'Pressed' | 'Clicked';
  totalClicks: number;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [playgroundConfig, setPlaygroundConfig] = useState<PlaygroundConfig>(
    DEFAULT_PLAYGROUND_CONFIG
  );
  const [interaction, setInteraction] = useState<InteractionReadout | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedRecently, setCopiedRecently] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const handleLogInteraction = useCallback(
    (
      variantName: string,
      stateName: string,
      eventType: 'Hovered' | 'Pressed' | 'Clicked'
    ) => {
      setInteraction((prev) => ({
        variantName,
        stateName,
        eventType,
        totalClicks: (prev?.totalClicks ?? 0) + (eventType === 'Clicked' ? 1 : 0),
      }));
    },
    []
  );

  const handleSelectVariantPreset = useCallback((variantId: ButtonVariantId) => {
    const spec =
      BUTTON_VARIANTS.find((v) => v.id === variantId) ?? BUTTON_VARIANTS[0];
    setPlaygroundConfig({
      variantId: spec.id,
      label: spec.name,
      bgColor: spec.defaultBg,
      textColor: spec.defaultText,
      borderRadius: 12,
      size: 'md',
      glowIntensity: 75,
      isOutline: spec.isOutline,
    });
  }, []);

  const handleCustomizeFromMatrix = (variantId: ButtonVariantId) => {
    handleSelectVariantPreset(variantId);
    document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyCss = async (cssText: string) => {
    try {
      await navigator.clipboard.writeText(cssText);
      setCopiedRecently(true);
      setToastMessage('CSS copied to clipboard');
      window.setTimeout(() => setCopiedRecently(false), 2000);
      window.setTimeout(() => setToastMessage(null), 2600);
    } catch {
      setToastMessage('Clipboard permission unavailable');
      window.setTimeout(() => setToastMessage(null), 2600);
    }
  };

  const scrollToPlayground = () => {
    document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bv-ambient-bg text-slate-900 dark:text-slate-100">
      {/* Subtle Animated Purple / Electric Blue / Cyan Aurora Background */}
      <div aria-hidden="true" className="bv-aurora-layer">
        <div className="bv-orb bv-orb--purple" />
        <div className="bv-orb bv-orb--blue" />
        <div className="bv-orb bv-orb--cyan" />
      </div>

      {/* Top Navigation Bar (Clean 3-Zone Contract) */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-white/10 bg-white/75 dark:bg-[#050814]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            BUTTON<span className="bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">VERSE</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            <a
              href="#top"
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#showcase"
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              15-State Showcase
            </a>
            <a
              href="#playground"
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Playground
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/15 bg-white/80 dark:bg-slate-900/80 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8">
        {/* Hero Section */}
        <section className="pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-slate-200/80 dark:border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wide text-cyan-700 dark:text-cyan-400">
                BUTTONVERSE
                <span aria-hidden="true" className="mx-2 text-slate-400 dark:text-slate-600">·</span>
                The Ultimate Button Playground
              </p>

              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08] text-slate-900 dark:text-white text-balance">
                Explore Buttons{' '}
                <span className="bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">
                  Beyond Imagination.
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                Discover, Customize and Experience Interactive Button Designs. Inspect all 5 core UI button types across 15 live states, then fine-tune colors, radius, and sizing in real time.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToPlayground}
                  className="inline-flex items-center gap-2.5 h-12 px-6 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white text-sm font-semibold shadow-lg shadow-blue-600/30 hover:shadow-cyan-500/35 hover:-translate-y-0.5 active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Explore Playground</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#showcase"
                  className="inline-flex items-center h-12 px-6 rounded-xl border border-slate-300 dark:border-white/15 bg-white/70 dark:bg-slate-900/50 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors whitespace-nowrap shrink-0"
                >
                  View 15 States
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center gap-6 text-xs text-slate-600 dark:text-slate-400">
                <span>5 Core Variants</span>
                <span aria-hidden="true">·</span>
                <span>15 Interactive States</span>
                <span aria-hidden="true">·</span>
                <span>Live CSS Export</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroIllustration />
            </div>
          </div>
        </section>

        {/* Core Task Focus: 5 Buttons x 3 States = 15 Interactive States */}
        <section id="showcase" aria-labelledby="showcase-heading" className="py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400 mb-2">
                Core Component Matrix · 5 Variants × 3 States
              </p>
              <h2
                id="showcase-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white text-balance"
              >
                All 15 Interactive Button States
              </h2>
            </div>

            <div className="text-xs text-slate-600 dark:text-slate-400 min-h-[24px] flex items-center">
              {interaction ? (
                <span>
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    {interaction.variantName}
                  </strong>{' '}
                  ({interaction.stateName}) · {interaction.eventType}
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span className="font-mono tabular-nums">
                    Clicks: {interaction.totalClicks}
                  </span>
                </span>
              ) : (
                <span>
                  Hover or click any of the 15 buttons below to experience live transitions
                </span>
              )}
            </div>
          </div>

          {/* Glassmorphic Matrix Table */}
          <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/75 dark:bg-slate-900/55 backdrop-blur-xl overflow-hidden shadow-xl shadow-slate-900/5 dark:shadow-black/40">
            {/* Desktop Column Headers */}
            <div className="hidden lg:grid lg:grid-cols-[260px_repeat(3,minmax(0,1fr))] gap-6 px-8 py-4 border-b border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-slate-950/50 text-xs font-semibold">
              <div className="text-slate-600 dark:text-slate-400 flex items-center">
                Button Type
              </div>
              {BUTTON_STATES.map((state) => (
                <div key={state.id} className="text-center">
                  <span className="text-slate-900 dark:text-white">
                    {state.label}
                  </span>
                  <span className="block font-normal text-slate-500 dark:text-slate-400 mt-0.5">
                    {state.caption}
                  </span>
                </div>
              ))}
            </div>

            {/* 5 Button Rows */}
            <div className="divide-y divide-slate-200/80 dark:divide-white/10">
              {BUTTON_VARIANTS.map((variant) => (
                <div
                  key={variant.id}
                  className="p-6 sm:px-8 sm:py-7 grid grid-cols-1 lg:grid-cols-[260px_repeat(3,minmax(0,1fr))] gap-6 lg:items-center"
                >
                  {/* Variant Info */}
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-cyan-700 dark:text-cyan-400 tabular-nums">
                        {variant.index}.
                      </span>
                      <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                        {variant.name}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {variant.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCustomizeFromMatrix(variant.id)}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-cyan-400 hover:underline underline-offset-4 w-fit cursor-pointer"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Customize in Playground</span>
                    </button>
                  </div>

                  {/* 3 States Side-by-Side */}
                  <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                    {BUTTON_STATES.map((stateMeta) => {
                      const token = variant.stateTokens[stateMeta.id];
                      return (
                        <div
                          key={stateMeta.id}
                          className="flex flex-col items-center justify-center py-5 px-4 rounded-xl bg-slate-100/70 dark:bg-slate-950/60"
                        >
                          <span className="lg:hidden text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">
                            {stateMeta.label}
                          </span>

                          <ShowcaseButton
                            variant={variant}
                            displayState={stateMeta.id}
                            label={variant.name}
                            onInteract={handleLogInteraction}
                          />

                          <div className="mt-3.5 flex items-center gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            <span>{token.tokenLabel}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live Interactive Button Playground + Copy CSS */}
        <PlaygroundSection
          config={playgroundConfig}
          onChangeConfig={setPlaygroundConfig}
          onSelectVariantPreset={handleSelectVariantPreset}
          onReset={() => setPlaygroundConfig(DEFAULT_PLAYGROUND_CONFIG)}
          onCopyCss={handleCopyCss}
          copiedRecently={copiedRecently}
        />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200/80 dark:border-white/10 bg-white/75 dark:bg-[#050814]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white">
              BUTTON<span className="bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">VERSE</span>
            </span>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              The Ultimate Button Playground — Interactive UI/UX Button Showcase &amp; CSS Studio.
            </p>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            © 2026 BUTTONVERSE. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Copy CSS Success Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 px-4 py-3 rounded-xl border border-cyan-400/40 bg-slate-950/90 dark:bg-slate-900/95 text-white text-xs font-semibold shadow-2xl shadow-cyan-500/20 backdrop-blur-lg"
        >
          <Check className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
