import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { ChromaticAberrationStage, FisheyeLensStage } from "./OpticsAndGlass";

export interface PhysicsPulse {
  atFrame: number;
  /** Peak camera displacement in px (recommended 6..18 for crisp hits) */
  strength?: number;
  /** Peak motion blur in px (recommended 1..5 to keep typography legible) */
  blur?: number;
  /** Real SVG RGB chromatic aberration split in px (recommended 1.5..6; 0 = off) */
  chromatic?: number;
  /** Optional channel-specific chromatic blur in px (recommended 0..3.5) */
  chromaticBlur?: number;
  /** Real radial barrel/fisheye lens kick 0..1 (recommended 0.12..0.42; 0 = off) */
  fisheye?: number;
  /** Exponential decay window in frames (recommended 10..18) */
  duration?: number;
}

/**
 * Controlled Apple-style Optical Camera Rig (upgraded with real optical filters):
 * - Exponentially damped impact camera shake + subtle velocity blur
 * - True SVG sRGB chromatic aberration & optional chromatic blur strictly on drops/snaps
 * - True radial barrel/fisheye pixel warp strictly on intentional punch beats
 * - Optional 3D perspective tilt (`perspective`, `rotateX`, `rotateY`, `rotateZ`)
 * - Smooth continuous camera drift so frames never feel static
 *
 * RESTRAINT RULE: Keep resting frames at 0 chromatic & 0 fisheye so typography stays razor-sharp.
 */
export const OpticalCamera: React.FC<{
  pulses?: PhysicsPulse[];
  zoomFrom?: number;
  zoomTo?: number;
  zoomFrames?: number;
  perspective?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  originX?: string;
  originY?: string;
  children: React.ReactNode;
}> = ({
  pulses = [],
  zoomFrom = 1.0,
  zoomTo = 1.03,
  zoomFrames = 180,
  perspective,
  rotateX = 0,
  rotateY = 0,
  rotateZ = 0,
  originX = "50%",
  originY = "50%",
  children,
}) => {
  const frame = useCurrentFrame();

  let dx = 0;
  let dy = 0;
  let rot = 0;
  let kickScale = 0;
  let blurPx = 0;
  let chromaPx = 0;
  let chromaBlurPx = 0;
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
      chromaPx = Math.max(chromaPx, (p.chromatic ?? 0) * decay);
      chromaBlurPx = Math.max(chromaBlurPx, (p.chromaticBlur ?? 0) * decay);
      fishPower = Math.max(fishPower, (p.fisheye ?? 0) * decay);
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

  const totalScale = baseZoom + kickScale;
  const has3D = Boolean(perspective || rotateX || rotateY || rotateZ);
  const transform3D = has3D
    ? `perspective(${(perspective ?? 1300).toFixed(0)}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${(rotateZ + rot).toFixed(3)}deg)`
    : `rotate(${rot.toFixed(3)}deg)`;

  const content = (
    <AbsoluteFill
      style={{
        transform: `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) ${transform3D} scale(${totalScale.toFixed(4)})`,
        transformOrigin: `${originX} ${originY}`,
        transformStyle: has3D ? "preserve-3d" : undefined,
        filter: blurPx > 0.35 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );

  // Filters automatically bypass when inactive (zero overhead on resting frames).
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <FisheyeLensStage amount={fishPower} vignetteOpacity={0.14}>
        <ChromaticAberrationStage amount={chromaPx} blurAmount={chromaBlurPx} angleDeg={0}>
          {content}
        </ChromaticAberrationStage>
      </FisheyeLensStage>
    </AbsoluteFill>
  );
};
