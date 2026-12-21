import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

export interface PhysicsPulse {
  atFrame: number;
  /** Peak camera displacement in px (recommended 6..18 for crisp hits) */
  strength?: number;
  /** Peak motion blur in px (recommended 1..5 to keep typography legible) */
  blur?: number;
  /** RGB chromatic edge fringe split in px (recommended 2..9) */
  chromatic?: number;
  /** Subtle radial barrel lens kick 0..1 (recommended 0.15..0.55) */
  fisheye?: number;
  /** Exponential decay window in frames (recommended 10..18) */
  duration?: number;
}

/**
 * Controlled Apple-style Optical Camera Rig:
 * - Exponentially damped impact camera shake + subtle velocity blur
 * - Subtle optical RGB chromatic edge split & lens punch strictly on drops/snaps
 * - Smooth continuous camera drift so frames never feel static
 */
export const OpticalCamera: React.FC<{
  pulses?: PhysicsPulse[];
  zoomFrom?: number;
  zoomTo?: number;
  zoomFrames?: number;
  children: React.ReactNode;
}> = ({ pulses = [], zoomFrom = 1.0, zoomTo = 1.03, zoomFrames = 180, children }) => {
  const frame = useCurrentFrame();

  let dx = 0;
  let dy = 0;
  let rot = 0;
  let kickScale = 0;
  let blurPx = 0;
  let chromaPx = 0;
  let fishPower = 0;

  for (const p of pulses) {
    const dt = frame - p.atFrame;
    const dur = p.duration ?? 14;
    if (dt >= 0 && dt <= dur) {
      const decay = Math.exp(-dt * 0.22);
      const strength = p.strength ?? 10;
      dx += Math.sin(dt * 2.2) * strength * decay;
      dy += Math.cos(dt * 3.0) * (strength * 0.72) * decay;
      rot += Math.sin(dt * 1.9) * 0.65 * decay;
      kickScale += 0.025 * decay;
      blurPx = Math.max(blurPx, (p.blur ?? 2.5) * decay);
      chromaPx = Math.max(chromaPx, (p.chromatic ?? 4) * decay);
      fishPower = Math.max(fishPower, (p.fisheye ?? 0.25) * decay);
    }
  }

  const baseZoom =
    zoomFrom === zoomTo
      ? zoomFrom
      : interpolate(frame, [0, zoomFrames], [zoomFrom, zoomTo], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.25, 0.46, 0.45, 0.94),
        });

  const totalScale = baseZoom + kickScale + fishPower * 0.05;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) rotate(${rot.toFixed(3)}deg) scale(${totalScale.toFixed(4)})`,
          filter: blurPx > 0.35 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
        }}
      >
        {children}
      </AbsoluteFill>

      {chromaPx > 0.6 && (
        <>
          <AbsoluteFill
            style={{
              transform: `translate(${(-chromaPx).toFixed(1)}px, 0px) scale(${(totalScale * 1.005).toFixed(4)})`,
              opacity: Math.min(0.22, chromaPx * 0.02),
              mixBlendMode: "multiply",
              boxShadow: `inset ${chromaPx * 2}px 0 32px rgba(239, 68, 68, 0.48), inset -${chromaPx * 2}px 0 32px rgba(6, 182, 212, 0.48)`,
              pointerEvents: "none",
            }}
          />
          <AbsoluteFill
            style={{
              borderRadius: fishPower > 0.15 ? 42 : 0,
              boxShadow: `inset 0 0 ${Math.round(72 * fishPower)}px rgba(15, 23, 42, ${Math.min(0.18, fishPower * 0.22).toFixed(2)})`,
              pointerEvents: "none",
            }}
          />
        </>
      )}
    </AbsoluteFill>
  );
};
