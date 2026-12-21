import React, { useId } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

export type TexturePreset =
  | "filmGrain"
  | "frostedNoise"
  | "paperStock"
  | "halftoneDots"
  | "brushedMetal"
  | "architecturalGrid"
  | "linenWeave"
  | "scanlines";

const DEFAULT_OPACITY: Record<TexturePreset, number> = {
  filmGrain: 0.055,
  frostedNoise: 0.045,
  paperStock: 0.06,
  halftoneDots: 0.065,
  brushedMetal: 0.05,
  architecturalGrid: 0.06,
  linenWeave: 0.045,
  scanlines: 0.04,
};

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "");
}

/**
 * Procedural, zero-asset Surface Texture Overlay kit for Remotion (1080p/4K crisp).
 *
 * RESTRAINT RULE:
 * Pick at most ONE subtle background texture per scene (default opacity 0.04–0.065).
 * Textures exist strictly to eliminate sterile gradient banding and add physical tactility —
 * never crank opacity high enough to compete with typography or product UI.
 */
export const TextureOverlay: React.FC<{
  preset: TexturePreset;
  /** Keep subtle (recommended 0.025–0.09). Defaults to preset-tuned safe value. */
  opacity?: number;
  /** Dark stage switches blend mode and tint automatically. */
  dark?: boolean;
  /** Animate fractal film grain seed at authentic film cadence (~12fps). */
  animateGrain?: boolean;
  /** Optional brand-tinted line/dot color (strictly neutral or primary brand color). */
  tintColor?: string;
  /** Scale multiplier for grids, halftones, and weaves. */
  scale?: number;
  /** Fade texture smoothly toward viewport edges with a radial vignette mask. */
  edgeFade?: boolean;
  zIndex?: number;
}> = ({
  preset,
  opacity,
  dark = false,
  animateGrain = true,
  tintColor,
  scale = 1,
  edgeFade = false,
  zIndex = 6,
}) => {
  const frame = useCurrentFrame();
  const uid = sanitizeId(useId());
  const finalOpacity = Math.max(0, Math.min(0.28, opacity ?? DEFAULT_OPACITY[preset]));
  const ink = tintColor ?? (dark ? "rgba(255, 255, 255, 0.85)" : "rgba(15, 23, 42, 0.85)");
  const maskStyle: React.CSSProperties = edgeFade
    ? {
        WebkitMaskImage: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,1) 38%, rgba(0,0,0,0) 98%)",
        maskImage: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,1) 38%, rgba(0,0,0,0) 98%)",
      }
    : {};

  // Authentic 12fps stepped cadence at 60fps composition (every 5 frames).
  const grainSeed = animateGrain ? Math.floor(frame / 5) % 24 : 3;

  if (preset === "filmGrain" || preset === "frostedNoise" || preset === "paperStock") {
    const filterId = `tex-${preset}-${uid}`;
    const baseFreq =
      preset === "filmGrain"
        ? (0.72 / Math.max(0.5, scale)).toFixed(3)
        : preset === "frostedNoise"
        ? (1.15 / Math.max(0.5, scale)).toFixed(3)
        : (0.045 / Math.max(0.5, scale)).toFixed(3);
    const octaves = preset === "paperStock" ? 4 : preset === "filmGrain" ? 3 : 2;
    const blendMode: React.CSSProperties["mixBlendMode"] = dark ? "screen" : "multiply";

    return (
      <AbsoluteFill
        style={{
          opacity: finalOpacity,
          mixBlendMode: blendMode,
          pointerEvents: "none",
          zIndex,
          ...maskStyle,
        }}
      >
        <svg
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: "block", width: "100%", height: "100%" }}
          aria-hidden="true"
        >
          <defs>
            <filter id={filterId} x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feTurbulence
                type="fractalNoise"
                baseFrequency={preset === "paperStock" ? `${baseFreq} ${(Number(baseFreq) * 2.2).toFixed(3)}` : baseFreq}
                numOctaves={octaves}
                seed={preset === "filmGrain" ? grainSeed : 7}
                stitchTiles="stitch"
                result="noise"
              />
              <feColorMatrix type="saturate" values={preset === "paperStock" ? "0.18" : "0"} in="noise" result="mono" />
              <feComponentTransfer in="mono">
                <feFuncR type="linear" slope={preset === "paperStock" ? "1.25" : "1.6"} intercept={preset === "paperStock" ? "-0.10" : "-0.30"} />
                <feFuncG type="linear" slope={preset === "paperStock" ? "1.22" : "1.6"} intercept={preset === "paperStock" ? "-0.10" : "-0.30"} />
                <feFuncB type="linear" slope={preset === "paperStock" ? "1.16" : "1.6"} intercept={preset === "paperStock" ? "-0.10" : "-0.30"} />
              </feComponentTransfer>
            </filter>
          </defs>
          <rect width="100%" height="100%" filter={`url(#${filterId})`} />
        </svg>
      </AbsoluteFill>
    );
  }

  if (preset === "brushedMetal") {
    const filterId = `tex-metal-${uid}`;
    return (
      <AbsoluteFill
        style={{
          opacity: finalOpacity,
          mixBlendMode: dark ? "screen" : "multiply",
          pointerEvents: "none",
          zIndex,
          ...maskStyle,
        }}
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <filter id={filterId} x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feTurbulence
                type="fractalNoise"
                baseFrequency={`${(0.012 / scale).toFixed(4)} ${(0.78 / scale).toFixed(3)}`}
                numOctaves={2}
                seed={11}
                stitchTiles="stitch"
                result="streak"
              />
              <feColorMatrix type="saturate" values="0" in="streak" />
            </filter>
          </defs>
          <rect width="100%" height="100%" filter={`url(#${filterId})`} />
        </svg>
      </AbsoluteFill>
    );
  }

  if (preset === "halftoneDots") {
    const cell = Math.max(8, Math.round(18 * scale));
    const r = Math.max(1.2, 2.2 * scale);
    return (
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${ink} ${r.toFixed(1)}px, transparent ${(r + 0.6).toFixed(1)}px)`,
          backgroundSize: `${cell}px ${cell}px`,
          backgroundPosition: `0 0, ${cell / 2}px ${cell / 2}px`,
          opacity: finalOpacity,
          pointerEvents: "none",
          zIndex,
          ...maskStyle,
        }}
      />
    );
  }

  if (preset === "architecturalGrid") {
    const major = Math.max(32, Math.round(96 * scale));
    const minor = Math.round(major / 4);
    return (
      <AbsoluteFill
        style={{
          backgroundImage: [
            `linear-gradient(to right, ${ink} 1px, transparent 1px)`,
            `linear-gradient(to bottom, ${ink} 1px, transparent 1px)`,
            `linear-gradient(to right, ${ink} 0.5px, transparent 0.5px)`,
            `linear-gradient(to bottom, ${ink} 0.5px, transparent 0.5px)`,
          ].join(", "),
          backgroundSize: `${major}px ${major}px, ${major}px ${major}px, ${minor}px ${minor}px, ${minor}px ${minor}px`,
          opacity: finalOpacity,
          pointerEvents: "none",
          zIndex,
          ...maskStyle,
        }}
      />
    );
  }

  if (preset === "linenWeave") {
    const size = Math.max(6, Math.round(10 * scale));
    return (
      <AbsoluteFill
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, ${ink} 0px, ${ink} 1px, transparent 1px, transparent ${size}px), repeating-linear-gradient(-45deg, ${ink} 0px, ${ink} 1px, transparent 1px, transparent ${size}px)`,
          opacity: finalOpacity,
          pointerEvents: "none",
          zIndex,
          ...maskStyle,
        }}
      />
    );
  }

  // scanlines
  const lineGap = Math.max(2, Math.round(4 * scale));
  return (
    <AbsoluteFill
      style={{
        backgroundImage: `repeating-linear-gradient(0deg, ${ink} 0px, ${ink} 1px, transparent 1px, transparent ${lineGap}px)`,
        opacity: finalOpacity,
        pointerEvents: "none",
        zIndex,
        ...maskStyle,
      }}
    />
  );
};
