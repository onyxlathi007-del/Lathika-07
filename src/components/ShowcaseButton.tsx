import React, { useRef, useState } from 'react';
import {
  BUTTON_STATES,
  ButtonStateId,
  ButtonVariantSpec,
} from '../data/buttonverseSpecs';

interface RippleItem {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface ShowcaseButtonProps {
  variant: ButtonVariantSpec;
  displayState: ButtonStateId;
  label: string;
  onInteract?: (
    variantName: string,
    stateName: string,
    eventType: 'Hovered' | 'Pressed' | 'Clicked'
  ) => void;
}

export const ShowcaseButton: React.FC<ShowcaseButtonProps> = ({
  variant,
  displayState,
  label,
  onInteract,
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<RippleItem[]>([]);
  const nextRippleId = useRef(0);

  const stateMeta =
    BUTTON_STATES.find((s) => s.id === displayState) ?? BUTTON_STATES[0];

  const spawnRipple = (clientX?: number, clientY?: number) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x =
      clientX !== undefined && clientX !== 0
        ? clientX - rect.left - size / 2
        : rect.width / 2 - size / 2;
    const y =
      clientY !== undefined && clientY !== 0
        ? clientY - rect.top - size / 2
        : rect.height / 2 - size / 2;

    const id = nextRippleId.current++;
    setRipples((prev) => [...prev.slice(-3), { id, x, y, size }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((item) => item.id !== id));
    }, 540);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    spawnRipple(e.clientX, e.clientY);
    onInteract?.(variant.name, stateMeta.label, 'Pressed');
  };

  const handleMouseEnter = () => {
    onInteract?.(variant.name, stateMeta.label, 'Hovered');
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (e.detail === 0) {
      spawnRipple();
    }
    onInteract?.(variant.name, stateMeta.label, 'Clicked');
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onPointerDown={handlePointerDown}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      aria-label={`${variant.name} — ${stateMeta.label}`}
      className={`bv-btn bv-btn--${variant.id} ${stateMeta.cssClass}`}
    >
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          aria-hidden="true"
          className="bv-ripple"
          style={{
            left: `${ripple.x}px`,
            top: `${ripple.y}px`,
            width: `${ripple.size}px`,
            height: `${ripple.size}px`,
            backgroundColor: variant.rippleColor,
          }}
        />
      ))}
      <span className="relative z-10 truncate">{label}</span>
    </button>
  );
};
