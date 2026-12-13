export type ButtonVariantId =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'success'
  | 'danger';

export type ButtonStateId = 'normal' | 'hover' | 'pressed';

export type PlaygroundSizeId = 'sm' | 'md' | 'lg';

export interface StateMeta {
  id: ButtonStateId;
  label: string;
  caption: string;
  cssClass: string;
}

export interface ButtonVariantSpec {
  id: ButtonVariantId;
  index: string;
  name: string;
  description: string;
  defaultBg: string;
  defaultText: string;
  defaultBorder: string;
  isOutline: boolean;
  rippleColor: string;
  stateTokens: Record<ButtonStateId, { tokenLabel: string; motionLabel: string }>;
}

export interface PlaygroundConfig {
  variantId: ButtonVariantId;
  label: string;
  bgColor: string;
  textColor: string;
  borderRadius: number;
  size: PlaygroundSizeId;
  glowIntensity: number;
  isOutline: boolean;
}

export const BUTTON_STATES: StateMeta[] = [
  {
    id: 'normal',
    label: 'Normal State',
    caption: 'Default resting elevation',
    cssClass: 'is-normal',
  },
  {
    id: 'hover',
    label: 'Hover State',
    caption: 'Elevated -2px lift & halo',
    cssClass: 'is-hover',
  },
  {
    id: 'pressed',
    label: 'Pressed State',
    caption: '0.96 scale & inset compression',
    cssClass: 'is-pressed',
  },
];

export const BUTTON_VARIANTS: ButtonVariantSpec[] = [
  {
    id: 'primary',
    index: '01',
    name: 'Primary Button',
    description: 'High-emphasis gradient action for primary screen conversions.',
    defaultBg: '#4F46E5',
    defaultText: '#FFFFFF',
    defaultBorder: '#818CF8',
    isOutline: false,
    rippleColor: 'rgba(255, 255, 255, 0.38)',
    stateTokens: {
      normal: { tokenLabel: '#3B82F6 → #8B5CF6', motionLabel: 'scale(1)' },
      hover: { tokenLabel: '#2563EB → #7C3AED', motionLabel: 'translateY(-2px)' },
      pressed: { tokenLabel: '#1D4ED8 → #6D28D9', motionLabel: 'scale(0.96)' },
    },
  },
  {
    id: 'secondary',
    index: '02',
    name: 'Secondary Button',
    description: 'Frosted tonal surface for complementary user actions.',
    defaultBg: '#334155',
    defaultText: '#F8FAFC',
    defaultBorder: '#64748B',
    isOutline: false,
    rippleColor: 'rgba(199, 210, 254, 0.34)',
    stateTokens: {
      normal: { tokenLabel: 'Slate 700 · Frosted', motionLabel: 'scale(1)' },
      hover: { tokenLabel: 'Slate 600 · Lift', motionLabel: 'translateY(-2px)' },
      pressed: { tokenLabel: 'Slate 800 · Inset', motionLabel: 'scale(0.96)' },
    },
  },
  {
    id: 'outline',
    index: '03',
    name: 'Outline Button',
    description: 'Luminous cyan-bordered action for secondary navigation.',
    defaultBg: '#06B6D4',
    defaultText: '#22D3EE',
    defaultBorder: '#22D3EE',
    isOutline: true,
    rippleColor: 'rgba(34, 211, 238, 0.3)',
    stateTokens: {
      normal: { tokenLabel: '1.5px Cyan Border', motionLabel: 'scale(1)' },
      hover: { tokenLabel: '14% Cyan Tint', motionLabel: 'translateY(-2px)' },
      pressed: { tokenLabel: '26% Cyan Fill', motionLabel: 'scale(0.96)' },
    },
  },
  {
    id: 'success',
    index: '04',
    name: 'Success Button',
    description: 'Emerald-teal confirmation for verified or completed tasks.',
    defaultBg: '#059669',
    defaultText: '#FFFFFF',
    defaultBorder: '#34D399',
    isOutline: false,
    rippleColor: 'rgba(255, 255, 255, 0.36)',
    stateTokens: {
      normal: { tokenLabel: '#059669 → #0D9488', motionLabel: 'scale(1)' },
      hover: { tokenLabel: '#047857 → #0F766E', motionLabel: 'translateY(-2px)' },
      pressed: { tokenLabel: '#065F46 → #115E59', motionLabel: 'scale(0.96)' },
    },
  },
  {
    id: 'danger',
    index: '05',
    name: 'Danger Button',
    description: 'High-visibility crimson-rose button for destructive choices.',
    defaultBg: '#E11D48',
    defaultText: '#FFFFFF',
    defaultBorder: '#FB7185',
    isOutline: false,
    rippleColor: 'rgba(255, 255, 255, 0.36)',
    stateTokens: {
      normal: { tokenLabel: '#E11D48 → #DC2626', motionLabel: 'scale(1)' },
      hover: { tokenLabel: '#BE123C → #B91C1C', motionLabel: 'translateY(-2px)' },
      pressed: { tokenLabel: '#9F1239 → #991B1B', motionLabel: 'scale(0.96)' },
    },
  },
];

export const PLAYGROUND_SWATCHES = [
  { name: 'Electric Indigo', bg: '#4F46E5', text: '#FFFFFF' },
  { name: 'Cyber Cyan', bg: '#0891B2', text: '#FFFFFF' },
  { name: 'Neon Violet', bg: '#7C3AED', text: '#FFFFFF' },
  { name: 'Emerald Pulse', bg: '#059669', text: '#FFFFFF' },
  { name: 'Crimson Core', bg: '#E11D48', text: '#FFFFFF' },
  { name: 'Obsidian Frost', bg: '#1E293B', text: '#F8FAFC' },
];

export const PLAYGROUND_SIZES: Record<
  PlaygroundSizeId,
  { label: string; width: number; height: number; fontSize: number }
> = {
  sm: { label: 'Small', width: 156, height: 42, fontSize: 13 },
  md: { label: 'Medium', width: 188, height: 48, fontSize: 14 },
  lg: { label: 'Large', width: 228, height: 56, fontSize: 15 },
};

/** Adjusts hex brightness by percentage (-100 to +100) for dynamic hover/pressed states */
export function shiftHexColor(hex: string, percent: number): string {
  const clean = hex.replace('#', '');
  if (!/^[0-9A-Fa-f]{6}$/.test(clean)) return hex;
  const num = parseInt(clean, 16);
  const amt = Math.round(2.55 * percent);
  const r = Math.min(255, Math.max(0, (num >> 16) + amt));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amt));
  const b = Math.min(255, Math.max(0, (num & 0x0000ff) + amt));
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1).toUpperCase()}`;
}

export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  if (!/^[0-9A-Fa-f]{6}$/.test(clean)) return `rgba(79, 70, 229, ${alpha})`;
  const num = parseInt(clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function buildPlaygroundCss(config: PlaygroundConfig): string {
  const sizeSpec = PLAYGROUND_SIZES[config.size];
  const hoverBg = config.isOutline
    ? hexToRgba(config.bgColor, 0.14)
    : shiftHexColor(config.bgColor, -10);
  const pressedBg = config.isOutline
    ? hexToRgba(config.bgColor, 0.25)
    : shiftHexColor(config.bgColor, -20);
  const glowAlpha = (config.glowIntensity / 100) * 0.55;
  const normalBg = config.isOutline ? 'transparent' : config.bgColor;
  const borderColor = config.isOutline ? config.bgColor : shiftHexColor(config.bgColor, 12);

  return `.bv-custom-button {
  width: ${sizeSpec.width}px;
  height: ${sizeSpec.height}px;
  padding: 0 20px;
  border-radius: ${config.borderRadius}px;
  background-color: ${normalBg};
  color: ${config.textColor};
  border: 1.5px solid ${borderColor};
  font-size: ${sizeSpec.fontSize}px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 16px ${hexToRgba(config.bgColor, Number((glowAlpha * 0.65).toFixed(2)))};
  transition: all 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.bv-custom-button:hover {
  background-color: ${hoverBg};
  transform: translateY(-2px);
  box-shadow: 0 12px 28px -4px ${hexToRgba(config.bgColor, Number(glowAlpha.toFixed(2)))};
}

.bv-custom-button:active {
  background-color: ${pressedBg};
  transform: scale(0.96);
  box-shadow: inset 0 3px 7px rgba(0, 0, 0, 0.45);
}`;
}
