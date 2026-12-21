import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DEFAULT_FONT_STACK } from "./MotionPrimitives";

/**
 * Staggered Word-by-Word Framer-Motion Spring + Blur-in Reveal.
 * Supports selective oversized emphasis word for rich typography contrast.
 */
export const WordByWordPop: React.FC<{
  words: Array<{ text: string; color?: string; scale?: number; weight?: number }>;
  startFrame?: number;
  staggerFrames?: number;
  fontSize?: number;
  fontFamily?: string;
  align?: "left" | "center";
  maxWidth?: number;
}> = ({
  words,
  startFrame = 0,
  staggerFrames = 4,
  fontSize = 68,
  fontFamily = DEFAULT_FONT_STACK,
  align = "center",
  maxWidth = 920,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        maxWidth,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        alignItems: "baseline",
        columnGap: Math.round(fontSize * 0.24),
        rowGap: Math.round(fontSize * 0.12),
      }}
    >
      {words.map((w, idx) => {
        const p = spring({
          frame: frame - (startFrame + idx * staggerFrames),
          fps,
          config: { damping: 14, stiffness: 215, mass: 0.72 },
        });
        const y = interpolate(p, [0, 1], [32, 0]);
        const blur = interpolate(p, [0, 0.5, 1], [11, 2, 0], { extrapolateRight: "clamp" });
        const sc = interpolate(p, [0, 1], [0.88, w.scale ?? 1]);
        const op = interpolate(p, [0, 0.25], [0, 1], { extrapolateRight: "clamp" });

        return (
          <span
            key={`${w.text}-${idx}`}
            style={{
              display: "inline-block",
              fontFamily,
              fontSize: Math.round(fontSize * (w.scale ?? 1)),
              fontWeight: w.weight ?? 800,
              color: w.color ?? "#111827",
              letterSpacing: "-0.04em",
              lineHeight: 1.04,
              transform: `translateY(${y.toFixed(1)}px) scale(${sc.toFixed(4)})`,
              filter: blur > 0.25 ? `blur(${blur.toFixed(1)}px)` : undefined,
              opacity: op,
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};

/**
 * Editorial Scale Hierarchy: Small muted kicker + oversized display figure/word + tight subline.
 */
export const EditorialScaleLockup: React.FC<{
  kicker: string;
  hero: string;
  subline?: string;
  accentColor?: string;
  inkColor?: string;
  mutedColor?: string;
  startFrame?: number;
  heroSize?: number;
  fontFamily?: string;
}> = ({
  kicker,
  hero,
  subline,
  accentColor = "#2563EB",
  inkColor = "#111827",
  mutedColor = "#64748B",
  startFrame = 0,
  heroSize = 116,
  fontFamily = DEFAULT_FONT_STACK,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = spring({ frame: frame - startFrame, fps, config: { damping: 16, stiffness: 200 } });
  const p2 = spring({ frame: frame - (startFrame + 6), fps, config: { damping: 14, stiffness: 195 } });
  const p3 = spring({ frame: frame - (startFrame + 14), fps, config: { damping: 16, stiffness: 190 } });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 8 }}>
      <div
        style={{
          fontFamily,
          fontSize: 30,
          fontWeight: 600,
          color: mutedColor,
          letterSpacing: "-0.02em",
          opacity: p1,
          transform: `translateY(${interpolate(p1, [0, 1], [18, 0]).toFixed(1)}px)`,
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          fontFamily,
          fontSize: heroSize,
          fontWeight: 800,
          color: accentColor,
          letterSpacing: "-0.05em",
          lineHeight: 0.96,
          opacity: p2,
          filter: p2 < 0.85 ? `blur(${((1 - p2) * 10).toFixed(1)}px)` : undefined,
          transform: `translateY(${interpolate(p2, [0, 1], [36, 0]).toFixed(1)}px) scale(${interpolate(p2, [0, 1], [0.92, 1]).toFixed(4)})`,
        }}
      >
        {hero}
      </div>
      {subline && (
        <div
          style={{
            marginTop: 6,
            fontFamily,
            fontSize: 38,
            fontWeight: 700,
            color: inkColor,
            letterSpacing: "-0.03em",
            opacity: p3,
            transform: `translateY(${interpolate(p3, [0, 1], [22, 0]).toFixed(1)}px)`,
          }}
        >
          {subline}
        </div>
      )}
    </div>
  );
};
