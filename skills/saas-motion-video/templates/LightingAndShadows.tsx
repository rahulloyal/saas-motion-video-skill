import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

export type LightDirection = "top-left" | "top-right" | "top-center" | "left" | "right";
export type ShadowElevation = "flat" | "subtle" | "card" | "floating" | "hero" | "modal";

const DIRECTION_VECTORS: Record<LightDirection, { x: number; y: number; angleDeg: number }> = {
  "top-left": { x: 1, y: 1, angleDeg: 135 },
  "top-right": { x: -1, y: 1, angleDeg: 225 },
  "top-center": { x: 0, y: 1, angleDeg: 180 },
  left: { x: 1, y: 0.35, angleDeg: 105 },
  right: { x: -1, y: 0.35, angleDeg: 255 },
};

const ELEVATION_SCALE: Record<ShadowElevation, { contact: number; key: number; ambient: number; alpha: number }> = {
  flat: { contact: 0, key: 0, ambient: 0, alpha: 0 },
  subtle: { contact: 2, key: 8, ambient: 20, alpha: 0.08 },
  card: { contact: 4, key: 16, ambient: 42, alpha: 0.13 },
  floating: { contact: 6, key: 26, ambient: 64, alpha: 0.18 },
  hero: { contact: 10, key: 38, ambient: 92, alpha: 0.24 },
  modal: { contact: 12, key: 44, ambient: 112, alpha: 0.28 },
};

function hexToRgbTuple(hex?: string): string | null {
  if (!hex) return null;
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  return `${parseInt(full.slice(0, 2), 16)}, ${parseInt(full.slice(2, 4), 16)}, ${parseInt(full.slice(4, 6), 16)}`;
}

export function getRimLightAngle(lightFrom: LightDirection = "top-left"): number {
  return DIRECTION_VECTORS[lightFrom].angleDeg;
}

/**
 * Generates a physically grounded 3-layer directional CSS boxShadow:
 * 1) Tight contact shadow directly beneath the element
 * 2) Directional cast shadow opposite the key-light vector
 * 3) Wide soft ambient penumbra (+ optional subtle brand color bounce on hero surfaces)
 */
export function buildLayeredShadow({
  elevation = "card",
  lightFrom = "top-left",
  dark = false,
  tintHex,
  insetHighlight = false,
}: {
  elevation?: ShadowElevation;
  lightFrom?: LightDirection;
  dark?: boolean;
  tintHex?: string;
  insetHighlight?: boolean;
} = {}): string {
  if (elevation === "flat") return "none";

  const vec = DIRECTION_VECTORS[lightFrom];
  const cfg = ELEVATION_SCALE[elevation];
  const ink = dark ? "0, 0, 0" : "15, 23, 42";
  const mult = dark ? 1.85 : 1.0;

  const a1 = Math.min(0.65, cfg.alpha * 0.72 * mult).toFixed(3);
  const a2 = Math.min(0.62, cfg.alpha * 0.92 * mult).toFixed(3);
  const a3 = Math.min(0.55, cfg.alpha * 0.58 * mult).toFixed(3);

  const cX = Math.round(vec.x * cfg.contact * 0.4);
  const cY = Math.round(vec.y * cfg.contact);
  const kX = Math.round(vec.x * cfg.key * 0.45);
  const kY = Math.round(vec.y * cfg.key);
  const ambX = Math.round(vec.x * cfg.ambient * 0.18);
  const ambY = Math.round(vec.y * cfg.ambient * 0.65);

  const layers = [
    `${cX}px ${cY}px ${Math.round(cfg.contact * 2.2)}px rgba(${ink}, ${a1})`,
    `${kX}px ${kY}px ${Math.round(cfg.key * 1.9)}px rgba(${ink}, ${a2})`,
    `${ambX}px ${ambY}px ${Math.round(cfg.ambient * 1.4)}px rgba(${ink}, ${a3})`,
  ];

  const tintRgb = hexToRgbTuple(tintHex);
  if (tintRgb && (elevation === "floating" || elevation === "hero" || elevation === "modal")) {
    layers.push(
      `${Math.round(kX * 0.5)}px ${Math.round(kY * 0.75)}px ${Math.round(cfg.ambient * 0.95)}px rgba(${tintRgb}, ${
        dark ? "0.18" : "0.11"
      })`
    );
  }

  if (insetHighlight) {
    layers.push(
      dark
        ? "inset 0 1px 0 rgba(255, 255, 255, 0.34), inset 0 -1px 0 rgba(255, 255, 255, 0.08)"
        : "inset 0 1.5px 1px rgba(255, 255, 255, 0.88), inset 0 -1px 1px rgba(15, 23, 42, 0.06)"
    );
  }

  return layers.join(", ");
}

/**
 * Perspective elliptical contact shadow resting on the studio surface beneath 3D mockups or floating sheets.
 */
export const GroundedContactShadow: React.FC<{
  width?: number;
  height?: number;
  lightFrom?: LightDirection;
  dark?: boolean;
  opacity?: number;
  blurPx?: number;
  tintColor?: string;
  style?: React.CSSProperties;
}> = ({
  width = 340,
  height = 42,
  lightFrom = "top-left",
  dark = false,
  opacity,
  blurPx = 22,
  tintColor,
  style,
}) => {
  const vec = DIRECTION_VECTORS[lightFrom];
  const baseOpacity = opacity ?? (dark ? 0.55 : 0.28);
  const core = tintColor ?? (dark ? "rgba(0, 0, 0, 0.85)" : "rgba(15, 23, 42, 0.55)");

  return (
    <div
      style={{
        width,
        height,
        borderRadius: "50%",
        background: `radial-gradient(ellipse at 50% 50%, ${core} 0%, transparent 72%)`,
        filter: `blur(${blurPx}px)`,
        opacity: baseOpacity,
        transform: `translate(${Math.round(vec.x * 14)}px, ${Math.round(vec.y * 8)}px)`,
        pointerEvents: "none",
        ...style,
      }}
    />
  );
};

/**
 * Studio Key-Light & Ambient Fill Rig:
 * Establishes a consistent physical light source across a scene so shadows, bevel rims,
 * and glass specular highlights share one believable 3D lighting direction.
 */
export const StudioKeyLight: React.FC<{
  direction?: LightDirection;
  dark?: boolean;
  intensity?: number;
  /** Optional subtle brand/warmth tint for the key-light hotspot. */
  keyColor?: string;
  /** Subtle ambient bounce light from the opposite corner for natural fill. */
  bounceFill?: boolean;
  animateDrift?: boolean;
  zIndex?: number;
}> = ({
  direction = "top-left",
  dark = false,
  intensity = 1,
  keyColor,
  bounceFill = true,
  animateDrift = true,
  zIndex = 2,
}) => {
  const frame = useCurrentFrame();
  const driftX = animateDrift ? Math.sin(frame * 0.02) * 3.5 : 0;
  const driftY = animateDrift ? Math.cos(frame * 0.017) * 2.5 : 0;

  const anchor =
    direction === "top-left"
      ? { x: 18 + driftX, y: 12 + driftY, bx: 84, by: 88 }
      : direction === "top-right"
      ? { x: 82 + driftX, y: 12 + driftY, bx: 16, by: 88 }
      : direction === "top-center"
      ? { x: 50 + driftX * 0.6, y: 8 + driftY, bx: 50, by: 92 }
      : direction === "left"
      ? { x: 10 + driftX, y: 48 + driftY, bx: 88, by: 52 }
      : { x: 90 + driftX, y: 48 + driftY, bx: 12, by: 52 };

  const clamped = Math.max(0, Math.min(2, intensity));
  const resolvedKey =
    keyColor ?? (dark ? `rgba(255, 255, 255, ${(0.11 * clamped).toFixed(3)})` : `rgba(255, 255, 255, ${(0.62 * clamped).toFixed(3)})`);
  const fillColor = dark
    ? `rgba(148, 163, 184, ${(0.06 * clamped).toFixed(3)})`
    : `rgba(226, 232, 240, ${(0.28 * clamped).toFixed(3)})`;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex }}>
      {/* Primary directional studio softbox hotspot */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 68% 58% at ${anchor.x.toFixed(1)}% ${anchor.y.toFixed(
            1
          )}%, ${resolvedKey} 0%, transparent 72%)`,
          mixBlendMode: dark ? "screen" : "normal",
        }}
      />
      {/* Gentle opposite fill bounce so shadows stay rich, never crushed */}
      {bounceFill && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse 58% 48% at ${anchor.bx}% ${anchor.by}%, ${fillColor} 0%, transparent 74%)`,
            mixBlendMode: dark ? "screen" : "normal",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/**
 * Back-Rim Edge Separation Halo for hero hardware & floating UI on dark or richly colored stages.
 */
export const RimLightHalo: React.FC<{
  width?: number;
  height?: number;
  color?: string;
  opacity?: number;
  blurPx?: number;
  style?: React.CSSProperties;
}> = ({
  width = 560,
  height = 560,
  color = "rgba(255, 255, 255, 0.22)",
  opacity = 0.75,
  blurPx = 72,
  style,
}) => (
  <div
    style={{
      position: "absolute",
      width,
      height,
      borderRadius: "50%",
      background: `radial-gradient(circle, ${color} 0%, transparent 68%)`,
      filter: `blur(${blurPx}px)`,
      opacity,
      pointerEvents: "none",
      ...style,
    }}
  />
);

/**
 * Crisp optical specular sheen passing across glass panels, mockups, or hero cards.
 */
export const SpecularSweep: React.FC<{
  startFrame?: number;
  durationFrames?: number;
  angleDeg?: number;
  opacity?: number;
  loopEveryFrames?: number;
}> = ({ startFrame = 0, durationFrames = 44, angleDeg = 118, opacity = 0.26, loopEveryFrames }) => {
  const frame = useCurrentFrame();
  const rel = loopEveryFrames && loopEveryFrames > durationFrames ? (frame - startFrame) % loopEveryFrames : frame - startFrame;
  if (frame < startFrame || rel < 0 || rel > durationFrames) return null;

  const p = interpolate(rel, [0, durationFrames], [-30, 130], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${angleDeg}deg, transparent ${(p - 14).toFixed(1)}%, rgba(255, 255, 255, ${opacity}) ${p.toFixed(
          1
        )}%, transparent ${(p + 14).toFixed(1)}%)`,
        pointerEvents: "none",
      }}
    />
  );
};
