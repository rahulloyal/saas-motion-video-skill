import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

export interface StagePreset {
  baseGradient: string;
  orb1: string;
  orb2: string;
  orb3: string;
  dotColor: string;
  isDark?: boolean;
}

export const STAGE_PRESETS: Record<
  "champagne" | "sapphire" | "aqua" | "lavender" | "alabaster" | "obsidian" | "midnightSlate",
  StagePreset
> = {
  champagne: {
    baseGradient: "linear-gradient(158deg, #F5EFE8 0%, #ECE3DA 52%, #E8DDD4 100%)",
    orb1: "rgba(234, 88, 12, 0.15)",
    orb2: "rgba(217, 119, 6, 0.12)",
    orb3: "rgba(180, 145, 130, 0.14)",
    dotColor: "rgba(17, 24, 39, 0.085)",
  },
  sapphire: {
    baseGradient: "linear-gradient(155deg, #EDF1FC 0%, #E2E9FA 50%, #ECE8F8 100%)",
    orb1: "rgba(67, 56, 202, 0.15)",
    orb2: "rgba(37, 99, 235, 0.13)",
    orb3: "rgba(13, 148, 136, 0.10)",
    dotColor: "rgba(17, 24, 39, 0.085)",
  },
  aqua: {
    baseGradient: "linear-gradient(158deg, #E8F4F2 0%, #DCEEEB 50%, #E7F0FA 100%)",
    orb1: "rgba(13, 148, 136, 0.17)",
    orb2: "rgba(37, 99, 235, 0.12)",
    orb3: "rgba(16, 185, 129, 0.13)",
    dotColor: "rgba(17, 24, 39, 0.08)",
  },
  lavender: {
    baseGradient: "linear-gradient(158deg, #EFEBF9 0%, #E4DFF5 52%, #EAEFFA 100%)",
    orb1: "rgba(109, 40, 217, 0.14)",
    orb2: "rgba(67, 56, 202, 0.13)",
    orb3: "rgba(13, 148, 136, 0.10)",
    dotColor: "rgba(17, 24, 39, 0.085)",
  },
  alabaster: {
    baseGradient: "linear-gradient(160deg, #F8F6F0 0%, #F2EFE7 55%, #ECE8DF 100%)",
    orb1: "rgba(13, 148, 136, 0.15)",
    orb2: "rgba(217, 93, 36, 0.10)",
    orb3: "rgba(120, 113, 108, 0.09)",
    dotColor: "rgba(41, 37, 36, 0.10)",
  },
  // Restrained, physically feathered dark studio themes (never cheap neon glow)
  obsidian: {
    baseGradient: "linear-gradient(165deg, #0A0B0E 0%, #10131A 55%, #0D1016 100%)",
    orb1: "rgba(59, 130, 246, 0.14)",
    orb2: "rgba(16, 185, 129, 0.10)",
    orb3: "rgba(99, 102, 241, 0.09)",
    dotColor: "rgba(255, 255, 255, 0.065)",
    isDark: true,
  },
  midnightSlate: {
    baseGradient: "linear-gradient(160deg, #0D0F14 0%, #151922 52%, #11141B 100%)",
    orb1: "rgba(245, 158, 11, 0.12)",
    orb2: "rgba(56, 189, 248, 0.10)",
    orb3: "rgba(148, 163, 184, 0.08)",
    dotColor: "rgba(255, 255, 255, 0.06)",
    isDark: true,
  },
};

/**
 * Multi-stop Atmospheric Mesh Stage (never flat white or harsh neon AI gradients).
 */
export const StageGradient: React.FC<{
  preset?: keyof typeof STAGE_PRESETS;
  showGrid?: boolean;
  children?: React.ReactNode;
}> = ({ preset = "champagne", showGrid = true, children }) => {
  const frame = useCurrentFrame();
  const m = STAGE_PRESETS[preset];

  const drift1X = 28 + Math.sin(frame * 0.018) * 6;
  const drift1Y = 26 + Math.cos(frame * 0.015) * 5;
  const drift2X = 76 + Math.cos(frame * 0.016) * 6;
  const drift2Y = 64 + Math.sin(frame * 0.02) * 5;

  return (
    <AbsoluteFill style={{ background: m.baseGradient, overflow: "hidden" }}>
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
            opacity: 0.45,
            pointerEvents: "none",
          }}
        />
      )}
      {children}
    </AbsoluteFill>
  );
};
