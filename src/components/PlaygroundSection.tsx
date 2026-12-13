import React, { useRef, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import {
  buildPlaygroundCss,
  BUTTON_VARIANTS,
  ButtonStateId,
  ButtonVariantId,
  hexToRgba,
  PLAYGROUND_SIZES,
  PLAYGROUND_SWATCHES,
  PlaygroundConfig,
  PlaygroundSizeId,
  shiftHexColor,
} from '../data/buttonverseSpecs';

interface RippleItem {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface PlaygroundSectionProps {
  config: PlaygroundConfig;
  onChangeConfig: (updater: (prev: PlaygroundConfig) => PlaygroundConfig) => void;
  onSelectVariantPreset: (variantId: ButtonVariantId) => void;
  onReset: () => void;
  onCopyCss: (cssText: string) => void;
  copiedRecently: boolean;
}

export const PlaygroundSection: React.FC<PlaygroundSectionProps> = ({
  config,
  onChangeConfig,
  onSelectVariantPreset,
  onReset,
  onCopyCss,
  copiedRecently,
}) => {
  const [forcedState, setForcedState] = useState<'live' | ButtonStateId>('live');
  const [pointerState, setPointerState] = useState<ButtonStateId>('normal');
  const [tapCount, setTapCount] = useState<number>(0);
  const [ripples, setRipples] = useState<RippleItem[]>([]);
  const previewBtnRef = useRef<HTMLButtonElement>(null);
  const rippleIdRef = useRef(0);

  const activeState: ButtonStateId =
    forcedState === 'live' ? pointerState : forcedState;

  const sizeSpec = PLAYGROUND_SIZES[config.size];
  const glowAlpha = (config.glowIntensity / 100) * 0.55;

  const normalBg = config.isOutline ? 'transparent' : config.bgColor;
  const hoverBg = config.isOutline
    ? hexToRgba(config.bgColor, 0.14)
    : shiftHexColor(config.bgColor, -10);
  const pressedBg = config.isOutline
    ? hexToRgba(config.bgColor, 0.26)
    : shiftHexColor(config.bgColor, -20);

  const borderColor = config.isOutline
    ? config.bgColor
    : shiftHexColor(config.bgColor, 14);

  const currentBg =
    activeState === 'normal'
      ? normalBg
      : activeState === 'hover'
        ? hoverBg
        : pressedBg;

  const currentTransform =
    activeState === 'normal'
      ? 'translateY(0) scale(1)'
      : activeState === 'hover'
        ? 'translateY(-2px) scale(1)'
        : 'translateY(0) scale(0.96)';

  const currentShadow =
    activeState === 'normal'
      ? `0 4px 16px ${hexToRgba(config.bgColor, glowAlpha * 0.65)}`
      : activeState === 'hover'
        ? `0 12px 28px -4px ${hexToRgba(config.bgColor, glowAlpha)}`
        : 'inset 0 3px 7px rgba(0, 0, 0, 0.45)';

  const generatedCss = buildPlaygroundCss(config);

  const triggerRipple = (clientX?: number, clientY?: number) => {
    if (!previewBtnRef.current) return;
    const rect = previewBtnRef.current.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x =
      clientX !== undefined && clientX !== 0
        ? clientX - rect.left - size / 2
        : rect.width / 2 - size / 2;
    const y =
      clientY !== undefined && clientY !== 0
        ? clientY - rect.top - size / 2
        : rect.height / 2 - size / 2;
    const id = rippleIdRef.current++;
    setRipples((prev) => [...prev.slice(-3), { id, x, y, size }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 540);
  };

  return (
    <section
      id="playground"
      aria-labelledby="playground-heading"
      className="py-16 border-t border-slate-200/80 dark:border-white/10"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400 mb-2">
            Interactive Studio · Live Customizer
          </p>
          <h2
            id="playground-heading"
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white text-balance"
          >
            Live Button Playground
          </h2>
        </div>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-md">
          Tune colors, border radius, button dimensions, and glow intensity in real time, then copy production-ready CSS.
        </p>
      </div>

      {/* Variant Preset Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div
          role="group"
          aria-label="Load base button preset"
          className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-white/10 backdrop-blur-md"
        >
          {BUTTON_VARIANTS.map((variant) => {
            const isActive = config.variantId === variant.id;
            return (
              <button
                key={variant.id}
                type="button"
                onClick={() => onSelectVariantPreset(variant.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {variant.name}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            onReset();
            setForcedState('live');
            setTapCount(0);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-white/15 bg-white/80 dark:bg-slate-900/60 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset Defaults</span>
        </button>
      </div>

      {/* Main 2-Column Glassmorphic Playground */}
      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/75 dark:bg-slate-900/55 backdrop-blur-xl overflow-hidden shadow-xl shadow-slate-900/5 dark:shadow-black/40">
        {/* Left Column: Live Interactive Preview + CSS Output */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-slate-200/80 dark:border-white/10">
          {/* Preview State Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Live Preview Stage
            </span>
            <div
              role="group"
              aria-label="Preview state mode"
              className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-950/70 border border-slate-200/70 dark:border-white/10"
            >
              {(
                [
                  { id: 'live', label: 'Interactive' },
                  { id: 'normal', label: 'Normal' },
                  { id: 'hover', label: 'Hover' },
                  { id: 'pressed', label: 'Pressed' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setForcedState(item.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    forcedState === item.id
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Centered Preview Arena */}
          <div className="relative py-14 px-6 rounded-xl bg-slate-100/70 dark:bg-[#050814]/80 flex flex-col items-center justify-center overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-56 h-56 rounded-full blur-3xl opacity-25 transition-colors duration-300"
              style={{ backgroundColor: config.bgColor }}
            />

            <button
              ref={previewBtnRef}
              type="button"
              onMouseEnter={() => setPointerState('hover')}
              onMouseLeave={() => setPointerState('normal')}
              onPointerDown={(e) => {
                setPointerState('pressed');
                triggerRipple(e.clientX, e.clientY);
              }}
              onPointerUp={() => setPointerState('hover')}
              onClick={(e) => {
                if (e.detail === 0) triggerRipple();
                setTapCount((c) => c + 1);
              }}
              style={{
                width: `${sizeSpec.width}px`,
                maxWidth: '100%',
                height: `${sizeSpec.height}px`,
                padding: '0 20px',
                borderRadius: `${config.borderRadius}px`,
                backgroundColor: currentBg,
                color: config.textColor,
                border: `1.5px solid ${borderColor}`,
                fontSize: `${sizeSpec.fontSize}px`,
                fontWeight: 600,
                transform: currentTransform,
                boxShadow: currentShadow,
                transition: 'all 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative inline-flex items-center justify-center whitespace-nowrap overflow-hidden cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-3"
            >
              {ripples.map((r) => (
                <span
                  key={r.id}
                  aria-hidden="true"
                  className="bv-ripple"
                  style={{
                    left: `${r.x}px`,
                    top: `${r.y}px`,
                    width: `${r.size}px`,
                    height: `${r.size}px`,
                    backgroundColor: 'rgba(255, 255, 255, 0.35)',
                  }}
                />
              ))}
              <span className="relative z-10 truncate">
                {config.label.trim() || 'Button Label'}
              </span>
            </button>

            <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600 dark:text-slate-400">
              <span>
                State:{' '}
                <strong className="font-semibold text-slate-900 dark:text-white capitalize">
                  {activeState}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {sizeSpec.width} × {sizeSpec.height} px
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Clicks: {tapCount}</span>
            </div>
          </div>

          {/* Generated CSS & Copy CSS Action */}
          <div className="rounded-xl bg-slate-950 text-slate-200 border border-slate-800 overflow-hidden">
            <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-slate-800 bg-slate-900/80">
              <span className="font-mono text-xs text-slate-400">
                custom-button.css
              </span>
              <button
                type="button"
                onClick={() => onCopyCss(generatedCss)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-semibold hover:brightness-110 active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedRecently ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied CSS</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy CSS</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 text-[12px] leading-relaxed font-mono overflow-x-auto text-cyan-100/95">
              <code>{generatedCss}</code>
            </pre>
          </div>
        </div>

        {/* Right Column: Interactive Customization Controls */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-7">
          <div className="space-y-6">
            {/* Label & Fill Mode */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="pg-label-input"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2"
                >
                  Button Text
                </label>
                <input
                  id="pg-label-input"
                  type="text"
                  maxLength={24}
                  value={config.label}
                  onChange={(e) =>
                    onChangeConfig((prev) => ({ ...prev, label: e.target.value }))
                  }
                  placeholder="Enter button label"
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-950/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Surface Style
                </span>
                <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-950/70 border border-slate-200/80 dark:border-white/10 h-10">
                  <button
                    type="button"
                    onClick={() =>
                      onChangeConfig((prev) => ({
                        ...prev,
                        isOutline: false,
                        textColor:
                          prev.textColor.toUpperCase() === prev.bgColor.toUpperCase()
                            ? '#FFFFFF'
                            : prev.textColor,
                      }))
                    }
                    className={`text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                      !config.isOutline
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Filled
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeConfig((prev) => ({
                        ...prev,
                        isOutline: true,
                        textColor: prev.bgColor,
                      }))
                    }
                    className={`text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                      config.isOutline
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Outline
                  </button>
                </div>
              </div>
            </div>

            {/* Color Customization */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Button Colors
                </span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {config.bgColor} · {config.textColor}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <label className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white/80 dark:bg-slate-950/60 cursor-pointer">
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Accent / Fill Color
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {config.bgColor}
                    </span>
                    <input
                      type="color"
                      aria-label="Button accent color"
                      value={config.bgColor}
                      onChange={(e) => {
                        const nextColor = e.target.value.toUpperCase();
                        onChangeConfig((prev) => ({
                          ...prev,
                          bgColor: nextColor,
                          textColor: prev.isOutline ? nextColor : prev.textColor,
                        }));
                      }}
                      className="w-7 h-7 rounded-md border-0 bg-transparent cursor-pointer"
                    />
                  </div>
                </label>

                <label className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white/80 dark:bg-slate-950/60 cursor-pointer">
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Text Color
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {config.textColor}
                    </span>
                    <input
                      type="color"
                      aria-label="Button text color"
                      value={config.textColor}
                      onChange={(e) =>
                        onChangeConfig((prev) => ({
                          ...prev,
                          textColor: e.target.value.toUpperCase(),
                        }))
                      }
                      className="w-7 h-7 rounded-md border-0 bg-transparent cursor-pointer"
                    />
                  </div>
                </label>
              </div>

              {/* Quick Swatches */}
              <div className="flex flex-wrap items-center gap-2">
                {PLAYGROUND_SWATCHES.map((swatch) => {
                  const selected =
                    config.bgColor.toUpperCase() === swatch.bg.toUpperCase();
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      title={swatch.name}
                      aria-label={`Apply ${swatch.name} color`}
                      onClick={() =>
                        onChangeConfig((prev) => ({
                          ...prev,
                          bgColor: swatch.bg,
                          textColor: prev.isOutline ? swatch.bg : swatch.text,
                        }))
                      }
                      className={`w-8 h-8 rounded-lg border transition-transform cursor-pointer hover:scale-105 ${
                        selected
                          ? 'ring-2 ring-cyan-400 ring-offset-2 ring-offset-white dark:ring-offset-slate-900 border-white'
                          : 'border-slate-300 dark:border-white/20'
                      }`}
                      style={{ backgroundColor: swatch.bg }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Border Radius Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="pg-radius-slider"
                  className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Border Radius
                </label>
                <span className="font-mono text-xs text-cyan-700 dark:text-cyan-400 tabular-nums">
                  {config.borderRadius}px
                </span>
              </div>
              <input
                id="pg-radius-slider"
                type="range"
                min={0}
                max={32}
                step={1}
                value={config.borderRadius}
                onChange={(e) =>
                  onChangeConfig((prev) => ({
                    ...prev,
                    borderRadius: Number(e.target.value),
                  }))
                }
                className="w-full accent-cyan-500 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-500 mt-1">
                <span>0px Sharp</span>
                <span>12px Standard</span>
                <span>32px Pill</span>
              </div>
            </div>

            {/* Button Size Selector */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Button Size
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {(['sm', 'md', 'lg'] as PlaygroundSizeId[]).map((sizeKey) => {
                  const meta = PLAYGROUND_SIZES[sizeKey];
                  const active = config.size === sizeKey;
                  return (
                    <button
                      key={sizeKey}
                      type="button"
                      onClick={() =>
                        onChangeConfig((prev) => ({ ...prev, size: sizeKey }))
                      }
                      className={`py-2.5 px-3 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-cyan-500 bg-cyan-50/70 dark:bg-cyan-500/15 text-slate-900 dark:text-white'
                          : 'border-slate-200 dark:border-white/10 bg-white/60 dark:bg-slate-950/40 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/25'
                      }`}
                    >
                      <span className="block text-xs font-semibold">
                        {meta.label}
                      </span>
                      <span className="block font-mono text-[11px] opacity-80 tabular-nums mt-0.5">
                        {meta.width} × {meta.height}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Glow Intensity Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="pg-glow-slider"
                  className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Glow Intensity
                </label>
                <span className="font-mono text-xs text-cyan-700 dark:text-cyan-400 tabular-nums">
                  {config.glowIntensity}%
                </span>
              </div>
              <input
                id="pg-glow-slider"
                type="range"
                min={0}
                max={100}
                step={5}
                value={config.glowIntensity}
                onChange={(e) =>
                  onChangeConfig((prev) => ({
                    ...prev,
                    glowIntensity: Number(e.target.value),
                  }))
                }
                className="w-full accent-violet-500 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
