import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ChromaticAberrationStage } from "./OpticsAndGlass";
import { GlitchSfx, ZoomSfx } from "./Sfx";

/**
 * Smooth keyframed directional Zoom-In / Zoom-Out Whip with anticipation,
 * velocity-linked optical motion blur, optional RGB chromatic fringe, and synced Zoom SFX.
 */
export const ZoomWhipTransition: React.FC<{
  mode: "in" | "out";
  startFrame?: number;
  durationFrames?: number;
  originX?: string;
  originY?: string;
  /** Optional peak RGB aberration in px at max whip velocity (0 = clean zoom whip). */
  chromaticPeak?: number;
  /** Automatically pair directional zoom whoosh SFX (`cine_whoosh_fast` / `whoosh`). */
  withSfx?: boolean;
  sfxVolume?: number;
  children: React.ReactNode;
}> = ({
  mode,
  startFrame = 0,
  durationFrames = 22,
  originX = "50%",
  originY = "50%",
  chromaticPeak = 0,
  withSfx = true,
  sfxVolume,
  children,
}) => {
  const frame = useCurrentFrame();
  const sampleScale = (f: number) => {
    const p = interpolate(f - startFrame, [0, durationFrames], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return mode === "in"
      ? interpolate(p, [0, 0.14, 0.55, 1], [1.28, 1.31, 1.04, 1.0], {
          easing: Easing.bezier(0.22, 1, 0.36, 1),
        })
      : interpolate(p, [0, 0.16, 0.62, 1], [1.0, 1.025, 0.88, 0.84], {
          easing: Easing.bezier(0.32, 0, 0.24, 1),
        });
  };

  const scale = sampleScale(frame);
  const vel = Math.abs(scale - sampleScale(frame - 1));
  const blur = Math.min(10, vel * 150);
  const chroma = Math.min(chromaticPeak, vel * 95 * (chromaticPeak / 4 || 0));
  const pOp = interpolate(frame - startFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity =
    mode === "in"
      ? interpolate(pOp, [0, 0.28], [0, 1], { extrapolateRight: "clamp" })
      : interpolate(pOp, [0.58, 1], [1, 0], { extrapolateLeft: "clamp" });

  const inner = (
    <AbsoluteFill
      style={{
        transform: `scale(${scale.toFixed(4)})`,
        transformOrigin: `${originX} ${originY}`,
        filter: blur > 0.3 ? `blur(${blur.toFixed(2)}px)` : undefined,
        opacity,
      }}
    >
      {children}
    </AbsoluteFill>
  );

  const stage =
    chromaticPeak > 0.2 ? (
      <ChromaticAberrationStage amount={chroma} blurAmount={Math.min(2.5, chroma * 0.35)} angleDeg={0}>
        {inner}
      </ChromaticAberrationStage>
    ) : (
      inner
    );

  return (
    <>
      {withSfx && <ZoomSfx at={startFrame + Math.round(durationFrames * 0.28)} mode={mode} volume={sfxVolume} />}
      {stage}
    </>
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
 * Controlled Digital Glitch Slice (6-10 frames max) with multi-band horizontal displacement,
 * sRGB chromatic split, and automatically synced Glitch SFX (`pixabay_glitch_whoosh.mp3`).
 */
export const SubtleGlitchSlice: React.FC<{
  atFrame: number;
  durationFrames?: number;
  intensity?: number;
  /** Automatically pair `GlitchSfx` at `atFrame` (set false if layering multiple slices on the same beat). */
  withSfx?: boolean;
  sfxVolume?: number;
  accentStyle?: "laser" | "pop";
  children: React.ReactNode;
}> = ({ atFrame, durationFrames = 8, intensity = 10, withSfx = true, sfxVolume = 0.36, accentStyle = "pop", children }) => {
  const frame = useCurrentFrame();
  const dt = frame - atFrame;
  const active = dt >= 0 && dt < durationFrames;

  const sfxNode = withSfx ? <GlitchSfx at={atFrame} volume={sfxVolume} accentStyle={accentStyle} /> : null;

  if (!active) {
    return (
      <>
        {sfxNode}
        <AbsoluteFill>{children}</AbsoluteFill>
      </>
    );
  }

  const envelope = Math.sin((dt / Math.max(1, durationFrames - 1)) * Math.PI);
  const jitterX = Math.sin(dt * 4.7) * intensity * (0.55 + envelope * 0.45);
  const chroma = Math.max(2, intensity * 0.55 * (0.5 + envelope * 0.5));

  return (
    <>
      {sfxNode}
      <ChromaticAberrationStage amount={chroma} blurAmount={Math.min(2.2, chroma * 0.32)} angleDeg={0}>
        <AbsoluteFill>
          <AbsoluteFill style={{ transform: `translateX(${jitterX.toFixed(1)}px)` }}>{children}</AbsoluteFill>
          <AbsoluteFill
            style={{
              clipPath: `inset(${(dt * 11) % 62}% 0 ${(28 + dt * 7) % 48}% 0)`,
              transform: `translateX(${(-jitterX * 1.45).toFixed(1)}px)`,
              opacity: 0.78,
              pointerEvents: "none",
            }}
          >
            {children}
          </AbsoluteFill>
          <AbsoluteFill
            style={{
              clipPath: `inset(${(48 + dt * 13) % 72}% 0 ${(8 + dt * 9) % 24}% 0)`,
              transform: `translateX(${(jitterX * 1.25).toFixed(1)}px)`,
              opacity: 0.65,
              pointerEvents: "none",
            }}
          >
            {children}
          </AbsoluteFill>
        </AbsoluteFill>
      </ChromaticAberrationStage>
    </>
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
