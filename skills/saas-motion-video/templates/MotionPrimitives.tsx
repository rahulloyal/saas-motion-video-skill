import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const DEFAULT_FONT_STACK = "'SF Pro Display', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

/**
 * Apple-style Blur-in + Fade-in Kinetic Headline with optional keyword highlight & caret.
 */
export const KineticTypeLine: React.FC<{
  text: string;
  highlight?: string;
  highlightColor?: string;
  startFrame?: number;
  fontSize?: number;
  fontWeight?: number;
  fontFamily?: string;
  color?: string;
  align?: "left" | "center";
  showCaret?: boolean;
  caretColor?: string;
}> = ({
  text,
  highlight,
  highlightColor = "#0D9488",
  startFrame = 0,
  fontSize = 76,
  fontWeight = 800,
  fontFamily = DEFAULT_FONT_STACK,
  color = "#111827",
  align = "center",
  showCaret = false,
  caretColor = "#0D9488",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 15, stiffness: 205, mass: 0.72 },
  });

  const y = interpolate(p, [0, 1], [38, 0]);
  const blur = interpolate(p, [0, 0.55, 1], [14, 2, 0], { extrapolateRight: "clamp" });
  const opacity = interpolate(p, [0, 0.28], [0, 1], { extrapolateRight: "clamp" });
  const caretOn = Math.floor(frame / 16) % 2 === 0;

  let content: React.ReactNode = text;
  if (highlight && text.includes(highlight)) {
    const idx = text.indexOf(highlight);
    content = (
      <>
        {text.slice(0, idx)}
        <span style={{ color: highlightColor }}>{highlight}</span>
        {text.slice(idx + highlight.length)}
      </>
    );
  }

  return (
    <div
      style={{
        fontFamily,
        fontSize,
        fontWeight,
        color,
        letterSpacing: "-0.04em",
        lineHeight: 1.06,
        textAlign: align,
        transform: `translateY(${y.toFixed(1)}px)`,
        filter: blur > 0.25 ? `blur(${blur.toFixed(1)}px)` : undefined,
        opacity,
      }}
    >
      {content}
      {showCaret && (
        <span
          style={{
            display: "inline-block",
            width: Math.max(4, Math.round(fontSize * 0.055)),
            height: Math.round(fontSize * 0.84),
            backgroundColor: caretColor,
            marginLeft: 6,
            verticalAlign: "-0.08em",
            borderRadius: 4,
            opacity: caretOn ? 1 : 0.15,
          }}
        />
      )}
    </div>
  );
};

/**
 * Spring directional wrapper with gentle motion blur settle.
 */
export const SpringEntrance: React.FC<{
  kind?: "bounceLeft" | "bounceRight" | "bounceUp" | "pop";
  startFrame?: number;
  distance?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ kind = "bounceUp", startFrame = 0, distance = 110, style, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 13, stiffness: 195, mass: 0.75 },
  });

  const tx =
    kind === "bounceLeft"
      ? interpolate(p, [0, 1], [distance, 0])
      : kind === "bounceRight"
      ? interpolate(p, [0, 1], [-distance, 0])
      : 0;
  const ty = kind === "bounceUp" ? interpolate(p, [0, 1], [distance, 0]) : 0;
  const sc = kind === "pop" ? interpolate(p, [0, 1], [0.68, 1]) : interpolate(p, [0, 1], [0.94, 1]);
  const blur = interpolate(p, [0, 0.45, 1], [8, 1.5, 0], { extrapolateRight: "clamp" });
  const op = interpolate(p, [0, 0.2], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${sc.toFixed(4)})`,
        filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined,
        opacity: op,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Authentic Apple 3D Emoji PNG inside a beveled clay-glass tile (use selectively!).
 */
export const AppleEmoji3D: React.FC<{
  name: string;
  size?: number;
  rotate?: number;
  startFrame?: number;
  bounceDir?: "up" | "left" | "right";
  tintBg?: string;
  plain?: boolean;
}> = ({
  name,
  size = 96,
  rotate = 0,
  startFrame = 0,
  bounceDir = "up",
  tintBg = "linear-gradient(135deg, #FFFFFF, #F1F5F9)",
  plain = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 12, stiffness: 205, mass: 0.72 },
  });
  const bob = Math.sin((frame - startFrame) * 0.06) * 7;
  const tx =
    bounceDir === "left" ? interpolate(p, [0, 1], [120, 0]) : bounceDir === "right" ? interpolate(p, [0, 1], [-120, 0]) : 0;
  const ty = bounceDir === "up" ? interpolate(p, [0, 1], [65, 0]) : 0;
  const sc = interpolate(p, [0, 1], [0.46, 1]);
  const op = interpolate(p, [0, 0.2], [0, 1], { extrapolateRight: "clamp" });

  if (plain) {
    return (
      <div
        style={{
          width: size,
          height: size,
          transform: `translate(${tx.toFixed(1)}px, ${(ty + bob).toFixed(1)}px) rotate(${rotate}deg) scale(${sc.toFixed(4)})`,
          opacity: op,
          filter: "drop-shadow(0 16px 26px rgba(15,23,42,0.22))",
        }}
      >
        <Img src={staticFile(`apple_emojis/${name}.png`)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
    );
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.28),
        background: tintBg,
        border: "1.5px solid rgba(255,255,255,0.95)",
        boxShadow:
          "0 20px 42px rgba(15,23,42,0.12), inset 0 2.5px 3px rgba(255,255,255,0.98), inset 0 -2px 4px rgba(15,23,42,0.06)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translate(${tx.toFixed(1)}px, ${(ty + bob).toFixed(1)}px) rotate(${rotate}deg) scale(${sc.toFixed(4)})`,
        opacity: op,
      }}
    >
      <Img
        src={staticFile(`apple_emojis/${name}.png`)}
        style={{
          width: Math.round(size * 0.6),
          height: Math.round(size * 0.6),
          objectFit: "contain",
          filter: "drop-shadow(0 6px 8px rgba(15,23,42,0.18))",
        }}
      />
    </div>
  );
};
