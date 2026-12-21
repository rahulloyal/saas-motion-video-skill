import React from "react";
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DEFAULT_FONT_STACK } from "./MotionPrimitives";
import { LightDirection, buildLayeredShadow } from "./LightingAndShadows";

/**
 * Authentic Streaming Prompt Input (for AI / Search / Command-driven apps like Gemini, Linear, Notion).
 */
export const StreamingPromptBar: React.FC<{
  promptText: string;
  startFrame?: number;
  charsPerFrame?: number;
  sendAtFrame?: number;
  accentColor?: string;
  logoSrc?: string;
  dark?: boolean;
  lightFrom?: LightDirection;
  fontFamily?: string;
}> = ({
  promptText,
  startFrame = 10,
  charsPerFrame = 0.85,
  sendAtFrame = 95,
  accentColor = "#4285F4",
  logoSrc,
  dark = false,
  lightFrom = "top-left",
  fontFamily = DEFAULT_FONT_STACK,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entry = spring({ frame: frame - startFrame, fps, config: { damping: 15, stiffness: 195 } });
  const typedCount = Math.min(promptText.length, Math.max(0, Math.floor((frame - startFrame - 6) * charsPerFrame)));
  const isSending = frame >= sendAtFrame && frame < sendAtFrame + 10;
  const caretOn = Math.floor(frame / 14) % 2 === 0;

  return (
    <div
      style={{
        width: "100%",
        borderRadius: 28,
        background: dark ? "rgba(24, 27, 36, 0.92)" : "rgba(255, 255, 255, 0.96)",
        border: `1.5px solid ${dark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.10)"}`,
        boxShadow: buildLayeredShadow({ elevation: "floating", lightFrom, dark, insetHighlight: true }),
        padding: "18px 22px",
        display: "flex",
        alignItems: "center",
        gap: 16,
        transform: `translateY(${interpolate(entry, [0, 1], [28, 0]).toFixed(1)}px) scale(${entry.toFixed(4)})`,
        opacity: entry,
      }}
    >
      {logoSrc && <Img src={logoSrc} style={{ width: 34, height: 34, objectFit: "contain", flexShrink: 0 }} />}
      <div
        style={{
          flex: 1,
          fontFamily,
          fontSize: 25,
          fontWeight: 500,
          color: dark ? "#F8FAFC" : "#0F172A",
          letterSpacing: "-0.02em",
        }}
      >
        {promptText.slice(0, typedCount)}
        {frame < sendAtFrame && (
          <span
            style={{
              display: "inline-block",
              width: 3,
              height: 26,
              marginLeft: 3,
              verticalAlign: "-4px",
              background: accentColor,
              opacity: caretOn ? 1 : 0.15,
            }}
          />
        )}
      </div>
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: "50%",
          background: typedCount >= promptText.length ? accentColor : dark ? "#2A2F3D" : "#E2E8F0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${isSending ? 0.88 : 1})`,
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
};

/**
 * Authentic Brand Thinking / Reasoning Shimmer (rotates real brand mark + tonal shimmering lines).
 * Pass `accentGradient` built strictly from the scraped brand palette — avoids default purple/pink slop.
 */
export const ThinkingShimmer: React.FC<{
  label?: string;
  logoSrc?: string;
  accentGradient?: string;
  dark?: boolean;
  fontFamily?: string;
}> = ({
  label = "Thinking...",
  logoSrc,
  accentGradient = "linear-gradient(90deg, #1E293B, #64748B, #1E293B)",
  dark = false,
  fontFamily = DEFAULT_FONT_STACK,
}) => {
  const frame = useCurrentFrame();
  const spin = frame * 3.5;
  const shimmerPos = ((frame * 3.2) % 160) - 30;

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 14, padding: "10px 4px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {logoSrc && (
          <Img
            src={logoSrc}
            style={{ width: 32, height: 32, objectFit: "contain", transform: `rotate(${spin.toFixed(1)}deg)` }}
          />
        )}
        <span style={{ fontFamily, fontSize: 22, fontWeight: 700, color: dark ? "#CBD5E1" : "#475569" }}>{label}</span>
      </div>
      {[92, 76, 58].map((w, idx) => (
        <div
          key={idx}
          style={{
            width: `${w}%`,
            height: 14,
            borderRadius: 99,
            background: dark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.07)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: accentGradient,
              opacity: 0.38,
              clipPath: `inset(0 ${Math.max(0, 100 - shimmerPos)}% 0 ${Math.max(0, shimmerPos - 35)}%)`,
            }}
          />
        </div>
      ))}
    </div>
  );
};

/**
 * Live Word-Streamed Response Card (smooth Framer-style text reveal after thinking phase).
 */
export const StreamedResponseCard: React.FC<{
  title?: string;
  body: string;
  startFrame?: number;
  wordsPerFrame?: number;
  accentColor?: string;
  dark?: boolean;
  lightFrom?: LightDirection;
  fontFamily?: string;
  children?: React.ReactNode;
}> = ({
  title,
  body,
  startFrame = 0,
  wordsPerFrame = 0.35,
  accentColor = "#2563EB",
  dark = false,
  lightFrom = "top-left",
  fontFamily = DEFAULT_FONT_STACK,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entry = spring({ frame: frame - startFrame, fps, config: { damping: 16, stiffness: 195 } });
  const words = body.split(" ");
  const visibleCount = Math.min(words.length, Math.max(0, Math.floor((frame - startFrame - 4) * wordsPerFrame)));

  return (
    <div
      style={{
        width: "100%",
        borderRadius: 26,
        background: dark ? "rgba(22, 26, 35, 0.94)" : "rgba(255, 255, 255, 0.96)",
        border: `1.5px solid ${dark ? "rgba(255,255,255,0.11)" : "rgba(15,23,42,0.09)"}`,
        boxShadow: buildLayeredShadow({ elevation: "card", lightFrom, dark, insetHighlight: true }),
        padding: "24px 26px",
        transform: `translateY(${interpolate(entry, [0, 1], [24, 0]).toFixed(1)}px)`,
        opacity: entry,
      }}
    >
      {title && (
        <div
          style={{
            fontFamily,
            fontSize: 20,
            fontWeight: 800,
            color: accentColor,
            marginBottom: 10,
            letterSpacing: "-0.01em",
          }}
        >
          {title}
        </div>
      )}
      <div
        style={{
          fontFamily,
          fontSize: 24,
          fontWeight: 500,
          lineHeight: 1.48,
          color: dark ? "#E2E8F0" : "#1E293B",
        }}
      >
        {words.slice(0, visibleCount).join(" ")}
      </div>
      {children}
    </div>
  );
};

/**
 * Interactive Cubic Bezier SVG Wire for Drag-and-Drop Visual Workflow Pipelines.
 */
export const BezierWire: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress: number;
  active?: boolean;
  activeColor?: string;
  idleColor?: string;
}> = ({ x1, y1, x2, y2, progress, active = false, activeColor = "#0D9488", idleColor = "rgba(17,24,39,0.22)" }) => {
  const midY = (y1 + y2) / 2;
  const d = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
  return (
    <path
      d={d}
      fill="none"
      stroke={active ? activeColor : idleColor}
      strokeWidth={active ? 6 : 4}
      strokeDasharray="640"
      strokeDashoffset={640 * (1 - Math.max(0, Math.min(1, progress)))}
      strokeLinecap="round"
    />
  );
};
