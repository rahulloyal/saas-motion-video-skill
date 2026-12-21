import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TextureOverlay, TexturePreset } from "./SurfaceTextures";
import { LightDirection, StudioKeyLight } from "./LightingAndShadows";

export interface StagePreset {
  baseGradient: string;
  orb1: string;
  orb2: string;
  orb3: string;
  dotColor: string;
  isDark?: boolean;
  verticalStripes?: string;
}

export interface BrandStageColors {
  /** Scraped primary brand accent hex (e.g. from brand_manifest.json) */
  primary: string;
  /** Optional scraped secondary accent hex — defaults to soft tonal mix of primary */
  secondary?: string;
  /** Dark vs light surface canvas */
  isDark?: boolean;
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return `rgba(100, 116, 139, ${alpha})`;
  }
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export const STAGE_PRESETS: Record<
  | "cleanBokeh"
  | "studioLight"
  | "warmStone"
  | "graphite"
  | "deepCharcoal"
  | "cobaltStripes"
  | "horizonBlue"
  | "violetVignette"
  | "champagne"
  | "sapphire"
  | "aqua"
  | "lavender"
  | "alabaster"
  | "obsidian"
  | "midnightSlate",
  StagePreset
> = {
  // Neutral studio bright white with whisper-soft cool depth (brand-agnostic default)
  cleanBokeh: {
    baseGradient: "linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)",
    orb1: "rgba(148, 163, 184, 0.14)",
    orb2: "rgba(100, 116, 139, 0.09)",
    orb3: "rgba(226, 232, 240, 0.28)",
    dotColor: "rgba(15, 23, 42, 0.06)",
  },
  // Pure architectural studio light — zero hue bias, matches any brand color
  studioLight: {
    baseGradient: "linear-gradient(165deg, #FFFFFF 0%, #F5F6F8 58%, #ECEFF3 100%)",
    orb1: "rgba(15, 23, 42, 0.04)",
    orb2: "rgba(100, 116, 139, 0.06)",
    orb3: "rgba(255, 255, 255, 0.45)",
    dotColor: "rgba(15, 23, 42, 0.055)",
  },
  // Warm neutral editorial paper tone — great for productivity, docs, finance, luxury
  warmStone: {
    baseGradient: "linear-gradient(160deg, #FAF8F5 0%, #F2EEE8 55%, #E9E3DA 100%)",
    orb1: "rgba(168, 162, 158, 0.14)",
    orb2: "rgba(120, 113, 108, 0.09)",
    orb3: "rgba(214, 211, 209, 0.24)",
    dotColor: "rgba(28, 25, 23, 0.07)",
  },
  // Neutral dark graphite — strictly monochrome, lets ANY brand accent pop (zero purple/pink)
  graphite: {
    baseGradient: "linear-gradient(165deg, #0D0E10 0%, #16181C 52%, #111316 100%)",
    orb1: "rgba(148, 163, 184, 0.09)",
    orb2: "rgba(100, 116, 139, 0.07)",
    orb3: "rgba(71, 85, 105, 0.08)",
    dotColor: "rgba(255, 255, 255, 0.055)",
    isDark: true,
  },
  // Warm architectural charcoal for hardware / editorial reveals
  deepCharcoal: {
    baseGradient: "radial-gradient(ellipse at 50% 42%, #24262B 0%, #111214 68%, #090A0C 100%)",
    orb1: "rgba(255, 255, 255, 0.055)",
    orb2: "rgba(148, 163, 184, 0.06)",
    orb3: "rgba(51, 65, 85, 0.08)",
    dotColor: "rgba(255, 255, 255, 0.05)",
    isDark: true,
  },
  // Vertical cobalt soft-light bar wash (use ONLY for blue-accent brands)
  cobaltStripes: {
    baseGradient: "linear-gradient(180deg, #FFFFFF 0%, #EFF6FF 100%)",
    orb1: "rgba(37, 99, 235, 0.16)",
    orb2: "rgba(59, 130, 246, 0.14)",
    orb3: "rgba(96, 165, 250, 0.12)",
    dotColor: "rgba(37, 99, 235, 0.05)",
    verticalStripes:
      "repeating-linear-gradient(90deg, rgba(59,130,246,0.10) 0px, rgba(59,130,246,0.10) 44px, rgba(255,255,255,0.0) 44px, rgba(255,255,255,0.0) 110px)",
  },
  // Crisp white upper stage + solid blue horizon (use ONLY for blue-accent brands)
  horizonBlue: {
    baseGradient: "linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 54%, #1D4ED8 54.4%, #2563EB 100%)",
    orb1: "rgba(37, 99, 235, 0.09)",
    orb2: "rgba(59, 130, 246, 0.07)",
    orb3: "rgba(255, 255, 255, 0.04)",
    dotColor: "rgba(15, 23, 42, 0.04)",
  },
  // OPT-IN ONLY: Use ONLY if violet/purple is explicitly in the scraped brand palette!
  violetVignette: {
    baseGradient: "radial-gradient(circle at 50% 54%, #F5F3FF 0%, #6D28D9 52%, #090612 94%)",
    orb1: "rgba(167, 139, 250, 0.16)",
    orb2: "rgba(139, 92, 246, 0.14)",
    orb3: "rgba(109, 40, 217, 0.10)",
    dotColor: "rgba(255, 255, 255, 0.04)",
    isDark: true,
  },
  champagne: {
    baseGradient: "linear-gradient(158deg, #F5EFE8 0%, #ECE3DA 52%, #E8DDD4 100%)",
    orb1: "rgba(180, 120, 80, 0.12)",
    orb2: "rgba(160, 110, 75, 0.09)",
    orb3: "rgba(180, 145, 130, 0.12)",
    dotColor: "rgba(17, 24, 39, 0.07)",
  },
  sapphire: {
    baseGradient: "linear-gradient(155deg, #EDF1FC 0%, #E2E9FA 50%, #E7EEFA 100%)",
    orb1: "rgba(37, 99, 235, 0.13)",
    orb2: "rgba(59, 130, 246, 0.10)",
    orb3: "rgba(148, 163, 184, 0.12)",
    dotColor: "rgba(17, 24, 39, 0.07)",
  },
  aqua: {
    baseGradient: "linear-gradient(158deg, #E8F4F2 0%, #DCEEEB 50%, #E7F2F0 100%)",
    orb1: "rgba(13, 148, 136, 0.15)",
    orb2: "rgba(15, 118, 110, 0.10)",
    orb3: "rgba(16, 185, 129, 0.11)",
    dotColor: "rgba(17, 24, 39, 0.07)",
  },
  // OPT-IN ONLY: Use ONLY if lavender/purple is explicitly in the scraped brand palette!
  lavender: {
    baseGradient: "linear-gradient(158deg, #EFEBF9 0%, #E4DFF5 52%, #EAEFFA 100%)",
    orb1: "rgba(109, 40, 217, 0.13)",
    orb2: "rgba(91, 33, 182, 0.10)",
    orb3: "rgba(139, 92, 246, 0.09)",
    dotColor: "rgba(17, 24, 39, 0.07)",
  },
  alabaster: {
    baseGradient: "linear-gradient(160deg, #F8F6F0 0%, #F2EFE7 55%, #ECE8DF 100%)",
    orb1: "rgba(120, 113, 108, 0.11)",
    orb2: "rgba(168, 162, 158, 0.10)",
    orb3: "rgba(120, 113, 108, 0.08)",
    dotColor: "rgba(41, 37, 36, 0.08)",
  },
  obsidian: {
    baseGradient: "linear-gradient(165deg, #0A0B0E 0%, #10131A 55%, #0D1016 100%)",
    orb1: "rgba(148, 163, 184, 0.10)",
    orb2: "rgba(100, 116, 139, 0.08)",
    orb3: "rgba(71, 85, 105, 0.09)",
    dotColor: "rgba(255, 255, 255, 0.055)",
    isDark: true,
  },
  midnightSlate: {
    baseGradient: "linear-gradient(160deg, #0D0F14 0%, #151922 52%, #11141B 100%)",
    orb1: "rgba(148, 163, 184, 0.10)",
    orb2: "rgba(100, 116, 139, 0.08)",
    orb3: "rgba(71, 85, 105, 0.07)",
    dotColor: "rgba(255, 255, 255, 0.05)",
    isDark: true,
  },
};

function buildBrandPreset(brand: BrandStageColors): StagePreset {
  const dark = Boolean(brand.isDark);
  const secondary = brand.secondary ?? brand.primary;
  return {
    baseGradient: dark
      ? "linear-gradient(165deg, #0A0B0E 0%, #111318 55%, #0D0F14 100%)"
      : "linear-gradient(168deg, #FFFFFF 0%, #F8FAFC 58%, #F1F5F9 100%)",
    orb1: hexToRgba(brand.primary, dark ? 0.18 : 0.13),
    orb2: hexToRgba(secondary, dark ? 0.12 : 0.09),
    orb3: hexToRgba(brand.primary, dark ? 0.08 : 0.07),
    dotColor: dark ? "rgba(255, 255, 255, 0.055)" : "rgba(15, 23, 42, 0.055)",
    isDark: dark,
  };
}

/**
 * Multi-stop Atmospheric Mesh & Brand-Locked Stage.
 *
 * COLOR DISCIPLINE:
 * Prefer passing `brandColors={{ primary, secondary, isDark }}` pulled from `brand_manifest.json`
 * OR neutral studio presets (`cleanBokeh`, `studioLight`, `warmStone`, `graphite`, `deepCharcoal`).
 * Never use `violetVignette` or `lavender` unless purple/violet is part of the real brand palette.
 */
export const StageGradient: React.FC<{
  preset?: keyof typeof STAGE_PRESETS;
  /** Optional strict brand palette override (generates tonal, non-rainbow ambient washes). */
  brandColors?: BrandStageColors;
  showGrid?: boolean;
  /** Optional subtle procedural surface texture (pick at most one per scene). */
  texture?: TexturePreset;
  textureOpacity?: number;
  /** Coherent studio key-light rig ("soft" default, "dramatic" for hero/dark scenes, "none" off). */
  lighting?: "soft" | "dramatic" | "none";
  lightFrom?: LightDirection;
  children?: React.ReactNode;
}> = ({
  preset = "cleanBokeh",
  brandColors,
  showGrid = false,
  texture,
  textureOpacity,
  lighting = "soft",
  lightFrom = "top-left",
  children,
}) => {
  const frame = useCurrentFrame();
  const m = brandColors ? buildBrandPreset(brandColors) : STAGE_PRESETS[preset];

  const drift1X = 28 + Math.sin(frame * 0.018) * 6;
  const drift1Y = 26 + Math.cos(frame * 0.015) * 5;
  const drift2X = 76 + Math.cos(frame * 0.016) * 6;
  const drift2Y = 64 + Math.sin(frame * 0.02) * 5;

  return (
    <AbsoluteFill style={{ background: m.baseGradient, overflow: "hidden" }}>
      {m.verticalStripes && (
        <AbsoluteFill
          style={{
            backgroundImage: m.verticalStripes,
            filter: "blur(26px)",
            transform: `translateX(${(Math.sin(frame * 0.02) * 18).toFixed(1)}px)`,
            pointerEvents: "none",
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          left: `${drift1X}%`,
          top: `${drift1Y}%`,
          width: 960,
          height: 960,
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, ${m.orb1} 0%, transparent 68%)`,
          filter: "blur(68px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: `${drift2X}%`,
          top: `${drift2Y}%`,
          width: 880,
          height: 880,
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, ${m.orb2} 0%, transparent 70%)`,
          filter: "blur(72px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "88%",
          width: 1020,
          height: 760,
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, ${m.orb3} 0%, transparent 70%)`,
          filter: "blur(74px)",
          pointerEvents: "none",
        }}
      />
      {showGrid && (
        <AbsoluteFill
          style={{
            backgroundImage: `radial-gradient(${m.dotColor} 1.2px, transparent 1.2px)`,
            backgroundSize: "36px 36px",
            opacity: 0.42,
            pointerEvents: "none",
          }}
        />
      )}
      {lighting !== "none" && (
        <StudioKeyLight
          direction={lightFrom}
          dark={Boolean(m.isDark)}
          intensity={lighting === "dramatic" ? 1.35 : 0.85}
          keyColor={brandColors ? hexToRgba(brandColors.primary, m.isDark ? 0.14 : 0.12) : undefined}
        />
      )}
      {texture && (
        <TextureOverlay preset={texture} opacity={textureOpacity} dark={m.isDark} edgeFade={texture === "architecturalGrid" || texture === "halftoneDots"} />
      )}
      {children}
    </AbsoluteFill>
  );
};
