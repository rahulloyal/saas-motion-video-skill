import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ChromaticAberrationStage } from "./OpticsAndGlass";

/**
 * Smooth directional Zoom-In / Zoom-Out Whip with optical motion blur
 * and optional velocity-linked chromatic fringe (pair with fast_whoosh / whip SFX).
 */
export const ZoomWhipTransition: React.FC<{
  mode: "in" | "out";
  startFrame?: number;
  durationFrames?: number;
  /** Optional peak RGB aberration in px at max whip blur (0 = clean zoom whip). */
  chromaticPeak?: number;
  children: React.ReactNode;
}> = ({ mode, startFrame = 0, durationFrames = 18, chromaticPeak = 0, children }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - startFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: mode === "in" ? Easing.out(Easing.cubic) : Easing.in(Easing.cubic),
  });

  const scale = mode === "in" ? interpolate(p, [0, 1], [1.26, 1.0]) : interpolate(p, [0, 1], [1.0, 0.86]);
  const blur = mode === "in" ? interpolate(p, [0, 0.5, 1], [10, 2, 0]) : interpolate(p, [0, 0.5, 1], [0, 3, 10]);
  const chroma = mode === "in" ? interpolate(p, [0, 0.45, 1], [chromaticPeak, chromaticPeak * 0.35, 0]) : interpolate(p, [0, 0.55, 1], [0, chromaticPeak * 0.35, chromaticPeak]);
  const opacity = mode === "in" ? interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }) : interpolate(p, [0.55, 1], [1, 0], { extrapolateLeft: "clamp" });

  const inner = (
    <AbsoluteFill
      style={{
        transform: `scale(${scale.toFixed(4)})`,
        filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined,
        opacity,
      }}
    >
      {children}
    </AbsoluteFill>
  );

  return chromaticPeak > 0.2 ? (
    <ChromaticAberrationStage amount={chroma} blurAmount={Math.min(2.5, chroma * 0.35)} angleDeg={0}>
      {inner}
    </ChromaticAberrationStage>
  ) : (
    inner
  );
};

/**
 * Elastic Beat-Drop Radial Iris Wipe (expand out at scene end, or shrink open at scene start).
 */
export const RadialIrisWipe: React.FC<{
  direction: "expand" | "reveal";
  startFrame: number;
  durationFrames?: number;
  gradient?: string;
}> = ({
  direction,
  startFrame,
  durationFrames = 26,
  gradient = "linear-gradient(135deg, #2563EB, #0D9488)",
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - startFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: direction === "expand" ? Easing.in(Easing.cubic) : Easing.out(Easing.cubic),
  });

  if (direction === "expand" && frame < startFrame) return null;
  if (direction === "reveal" && frame > startFrame + durationFrames) return null;

  const scale = direction === "expand" ? interpolate(p, [0, 1], [0, 28]) : interpolate(p, [0, 1], [28, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: 110,
        height: 110,
        marginLeft: -55,
        marginTop: -55,
        borderRadius: "50%",
        background: gradient,
        transform: `scale(${scale.toFixed(3)})`,
        zIndex: 85,
        pointerEvents: "none",
      }}
    />
  );
};

/**
 * Clip-path editorial mask reveal (smooth Framer Motion style).
 */
export const MaskSlideReveal: React.FC<{
  from?: "bottom" | "top" | "left" | "right";
  startFrame?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ from = "bottom", startFrame = 0, style, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 18, stiffness: 190, mass: 0.8 },
  });

  const pct = Math.max(0, Math.min(100, (1 - p) * 100));
  const clip =
    from === "bottom"
      ? `inset(${pct.toFixed(1)}% 0% 0% 0%)`
      : from === "top"
      ? `inset(0% 0% ${pct.toFixed(1)}% 0%)`
      : from === "left"
      ? `inset(0% ${pct.toFixed(1)}% 0% 0%)`
      : `inset(0% 0% 0% ${pct.toFixed(1)}%)`;

  const offset = interpolate(p, [0, 1], [24, 0]);
  const tx = from === "left" ? -offset : from === "right" ? offset : 0;
  const ty = from === "bottom" ? offset : from === "top" ? -offset : 0;

  return (
    <div
      style={{
        clipPath: clip,
        transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Controlled Digital Glitch Slice (6-10 frames max; pair with pixabay_glitch_whoosh.mp3).
 */
export const SubtleGlitchSlice: React.FC<{
  atFrame: number;
  durationFrames?: number;
  intensity?: number;
  children: React.ReactNode;
}> = ({ atFrame, durationFrames = 8, intensity = 10, children }) => {
  const frame = useCurrentFrame();
  const dt = frame - atFrame;
  const active = dt >= 0 && dt < durationFrames;

  if (!active) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }

  const jitterX = Math.sin(dt * 4.7) * intensity;
  const chroma = Math.max(2, intensity * 0.55);

  return (
    <ChromaticAberrationStage amount={chroma} blurAmount={Math.min(2, chroma * 0.3)} angleDeg={0}>
      <AbsoluteFill>
        <AbsoluteFill style={{ transform: `translateX(${jitterX.toFixed(1)}px)` }}>{children}</AbsoluteFill>
        <AbsoluteFill
          style={{
            clipPath: `inset(${(dt * 11) % 65}% 0 ${(30 + dt * 7) % 50}% 0)`,
            transform: `translateX(${(-jitterX * 1.4).toFixed(1)}px)`,
            opacity: 0.72,
            pointerEvents: "none",
          }}
        >
          {children}
        </AbsoluteFill>
      </AbsoluteFill>
    </ChromaticAberrationStage>
  );
};

/**
 * Diagonal Glass Light Sheen Sweep across banners, cards, or stages.
 */
export const AmbientBeamSweep: React.FC<{
  startFrame?: number;
  durationFrames?: number;
  opacity?: number;
}> = ({ startFrame = 0, durationFrames = 48, opacity = 0.24 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - startFrame, [0, durationFrames], [-35, 135], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  if (frame < startFrame || frame > startFrame + durationFrames) return null;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(115deg, transparent ${(p - 12).toFixed(1)}%, rgba(255,255,255,${opacity}) ${p.toFixed(
          1
        )}%, transparent ${(p + 12).toFixed(1)}%)`,
        pointerEvents: "none",
        zIndex: 40,
      }}
    />
  );
};
