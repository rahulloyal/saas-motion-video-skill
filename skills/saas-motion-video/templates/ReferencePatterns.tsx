import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DEFAULT_FONT_STACK } from "./MotionPrimitives";
import { LightDirection, buildLayeredShadow } from "./LightingAndShadows";

/**
 * Pattern from Reference 1 & 2:
 * Inline animated UI pill / avatar cluster / prompt chip nestled cleanly inside a headline.
 * Morphs typography smoothly into product UI without cluttering the screen with device bezels.
 */
export const InlinePillHeadline: React.FC<{
  before: string;
  after?: string;
  pill: React.ReactNode;
  startFrame?: number;
  fontSize?: number;
  fontFamily?: string;
  inkColor?: string;
  accentColor?: string;
}> = ({
  before,
  after = "",
  pill,
  startFrame = 0,
  fontSize = 72,
  fontFamily = DEFAULT_FONT_STACK,
  inkColor = "#111827",
  accentColor = "#2563EB",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textP = spring({ frame: frame - startFrame, fps, config: { damping: 16, stiffness: 195 } });
  const pillP = spring({ frame: frame - (startFrame + 8), fps, config: { damping: 13, stiffness: 205 } });

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: Math.round(fontSize * 0.24),
        fontFamily,
        fontSize,
        fontWeight: 700,
        letterSpacing: "-0.04em",
        color: inkColor,
        opacity: textP,
        transform: `translateY(${interpolate(textP, [0, 1], [24, 0]).toFixed(1)}px)`,
      }}
    >
      <span>{before}</span>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          transform: `scale(${interpolate(pillP, [0, 1], [0.4, 1]).toFixed(4)})`,
          opacity: pillP,
        }}
      >
        {pill}
      </span>
      {after && <span style={{ color: accentColor }}>{after}</span>}
    </div>
  );
};

/**
 * Pattern from Reference 2 (Google Workspace Gemini):
 * Animated corner targeting brackets around a hero action keyword over a faint echoing word wall.
 */
export const FocusBracketReveal: React.FC<{
  word: string;
  startFrame?: number;
  fontSize?: number;
  bracketColor?: string;
  inkColor?: string;
  echoBackdrop?: boolean;
  sparkleSrc?: string;
  fontFamily?: string;
}> = ({
  word,
  startFrame = 0,
  fontSize = 84,
  bracketColor = "#1A73E8",
  inkColor = "#111827",
  echoBackdrop = true,
  sparkleSrc,
  fontFamily = DEFAULT_FONT_STACK,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({ frame: frame - startFrame, fps, config: { damping: 14, stiffness: 210 } });
  const padX = interpolate(p, [0, 1], [54, 28]);
  const padY = interpolate(p, [0, 1], [28, 14]);
  const driftX = (frame * 1.4) % 240;

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", overflow: "hidden" }}>
      {echoBackdrop && (
        <div
          style={{
            position: "absolute",
            inset: -120,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 18,
            opacity: 0.08,
            pointerEvents: "none",
          }}
        >
          {[0, 1, 2, 3, 4].map((row) => (
            <div
              key={row}
              style={{
                fontFamily,
                fontSize: 64,
                fontWeight: 700,
                color: inkColor,
                whiteSpace: "nowrap",
                transform: `translateX(${((row % 2 === 0 ? -1 : 1) * driftX).toFixed(1)}px)`,
              }}
            >
              {Array.from({ length: 8 })
                .map(() => word.toLowerCase())
                .join("   ")}
            </div>
          ))}
        </div>
      )}

      <div
        style={{
          position: "relative",
          padding: `${padY.toFixed(1)}px ${padX.toFixed(1)}px`,
          background: echoBackdrop ? "rgba(255,255,255,0.92)" : "transparent",
          borderRadius: 16,
          transform: `scale(${interpolate(p, [0, 1], [0.82, 1]).toFixed(4)})`,
          opacity: p,
        }}
      >
        {/* 4 Corner Targeting Brackets */}
        {[
          { top: 0, left: 0, borderTop: `5px solid ${bracketColor}`, borderLeft: `5px solid ${bracketColor}` },
          { top: 0, right: 0, borderTop: `5px solid ${bracketColor}`, borderRight: `5px solid ${bracketColor}` },
          { bottom: 0, left: 0, borderBottom: `5px solid ${bracketColor}`, borderLeft: `5px solid ${bracketColor}` },
          { bottom: 0, right: 0, borderBottom: `5px solid ${bracketColor}`, borderRight: `5px solid ${bracketColor}` },
        ].map((st, idx) => (
          <div key={idx} style={{ position: "absolute", width: 22, height: 22, ...st }} />
        ))}

        <div style={{ fontFamily, fontSize, fontWeight: 700, color: inkColor, letterSpacing: "-0.04em", lineHeight: 1 }}>
          {word}
        </div>

        {sparkleSrc && (
          <Img
            src={sparkleSrc}
            style={{
              position: "absolute",
              top: -18,
              right: -20,
              width: 38,
              height: 38,
              objectFit: "contain",
              transform: `rotate(${(frame * 2.5).toFixed(1)}deg) scale(${p.toFixed(3)})`,
            }}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Pattern from Reference 3 (Zelios):
 * Perspective-tilted 3D UI browser/app sheet with shallow DOF shadow, optional extruded 3D slab edge,
 * and subtle neutral perimeter rim (pass scraped brand color to `rimColor` when desired — zero default purple glow)
 * WITHOUT wrapping the interface inside a bulky laptop/phone hardware frame.
 */
export const TiltedSheet3D: React.FC<{
  width?: number;
  height?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  scale?: number;
  rimColor?: string;
  /** Optional subtle physical slab depth in px (0 = thin glass sheet, 6–14 = tactile 3D card). */
  depthThickness?: number;
  depthColor?: string;
  lightFrom?: LightDirection;
  dark?: boolean;
  children: React.ReactNode;
}> = ({
  width = 860,
  height = 540,
  rotateX = 7,
  rotateY = -10,
  rotateZ = -2,
  scale = 1,
  rimColor = "rgba(15, 23, 42, 0.14)",
  depthThickness = 0,
  depthColor = "#CBD5E1",
  lightFrom = "top-left",
  dark = false,
  children,
}) => (
  <div
    style={{
      position: "relative",
      width,
      height,
      transform: `perspective(1600px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(
        2
      )}deg) scale(${scale.toFixed(4)})`,
      transformStyle: "preserve-3d",
    }}
  >
    {depthThickness > 0 && (
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 26,
          background: depthColor,
          transform: `translateZ(-${depthThickness}px)`,
          boxShadow: buildLayeredShadow({ elevation: "hero", lightFrom, dark }),
          pointerEvents: "none",
        }}
      />
    )}
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: 26,
        background: "#FFFFFF",
        border: "1.5px solid rgba(255,255,255,0.92)",
        boxShadow: `${buildLayeredShadow({ elevation: "floating", lightFrom, dark, insetHighlight: true })}, 0 0 32px ${rimColor}`,
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  </div>
);

/**
 * Pattern from Reference 1 (Officely 00:09):
 * Dark-stage bright pinpoint star collapsing into concentric glowing shockwave rings
 * and snapping open the brand app icon tile cleanly.
 */
export const RadialShockwaveReveal: React.FC<{
  iconSrc: string;
  startFrame?: number;
  ringColor?: string;
  iconSize?: number;
}> = ({ iconSrc, startFrame = 0, ringColor = "#3B82F6", iconSize = 156 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dt = Math.max(0, frame - startFrame);

  const ring1 = interpolate(dt, [4, 34], [0.2, 4.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const ring1Op = interpolate(dt, [4, 18, 36], [0, 0.75, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const iconP = spring({ frame: dt - 12, fps, config: { damping: 13, stiffness: 205 } });

  return (
    <div style={{ position: "relative", width: iconSize * 3, height: iconSize * 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {[0, 1].map((idx) => {
        const s = ring1 * (idx === 0 ? 1 : 0.72);
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              width: iconSize,
              height: iconSize,
              borderRadius: "50%",
              border: `4px solid ${ringColor}`,
              boxShadow: `0 0 34px ${ringColor}`,
              transform: `scale(${s.toFixed(3)})`,
              opacity: ring1Op,
            }}
          />
        );
      })}
      <Img
        src={iconSrc}
        style={{
          width: iconSize,
          height: iconSize,
          borderRadius: Math.round(iconSize * 0.24),
          objectFit: "contain",
          transform: `scale(${iconP.toFixed(4)})`,
          boxShadow: `0 22px 54px ${ringColor}66`,
        }}
      />
    </div>
  );
};

/**
 * Pattern from Reference 1 (Officely 00:43):
 * Crisp numeric dial ticking up (e.g. 04 -> 10 minutes) or KPI counter morph.
 */
export const RollingDialCounter: React.FC<{
  fromValue: number;
  toValue: number;
  unitLabel: string;
  subLabel?: string;
  startFrame?: number;
  durationFrames?: number;
  accentColor?: string;
  inkColor?: string;
  padTwoDigits?: boolean;
  fontFamily?: string;
}> = ({
  fromValue,
  toValue,
  unitLabel,
  subLabel,
  startFrame = 0,
  durationFrames = 42,
  accentColor = "#2563EB",
  inkColor = "#0F172A",
  padTwoDigits = true,
  fontFamily = DEFAULT_FONT_STACK,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - startFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const val = Math.round(interpolate(p, [0, 1], [fromValue, toValue]));
  const formatted = padTwoDigits && val < 10 ? `0${val}` : `${val}`;

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 22, fontFamily }}>
      <div style={{ fontSize: 134, fontWeight: 800, color: inkColor, letterSpacing: "-0.05em", lineHeight: 0.92 }}>
        {formatted}
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
        <span style={{ fontSize: 52, fontWeight: 700, color: inkColor, letterSpacing: "-0.03em", lineHeight: 1.05 }}>{unitLabel}</span>
        {subLabel && (
          <span style={{ fontSize: 52, fontWeight: 700, color: accentColor, letterSpacing: "-0.03em", lineHeight: 1.05 }}>{subLabel}</span>
        )}
      </div>
    </div>
  );
};

/**
 * Pattern from Reference 2 (Google Workspace 00:14):
 * Circular orbital ring of app/integration icons rotating around a central spinning brand mark.
 */
export const OrbitalAppWheel: React.FC<{
  centerIconSrc: string;
  orbitIconSrcs: string[];
  radius?: number;
  centerSize?: number;
  orbitSize?: number;
  speedDegPerFrame?: number;
}> = ({
  centerIconSrc,
  orbitIconSrcs,
  radius = 275,
  centerSize = 112,
  orbitSize = 72,
  speedDegPerFrame = 0.55,
}) => {
  const frame = useCurrentFrame();
  const baseDeg = frame * speedDegPerFrame;

  return (
    <div style={{ position: "relative", width: radius * 2 + orbitSize, height: radius * 2 + orbitSize, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Img
        src={centerIconSrc}
        style={{
          width: centerSize,
          height: centerSize,
          objectFit: "contain",
          transform: `rotate(${(-baseDeg * 1.4).toFixed(1)}deg)`,
        }}
      />
      {orbitIconSrcs.map((src, idx) => {
        const angle = ((idx / Math.max(1, orbitIconSrcs.length)) * 360 + baseDeg) * (Math.PI / 180);
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        return (
          <div
            key={`${src}-${idx}`}
            style={{
              position: "absolute",
              width: orbitSize + 20,
              height: orbitSize + 20,
              borderRadius: 22,
              background: "#FFFFFF",
              boxShadow: buildLayeredShadow({ elevation: "card" }),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`,
            }}
          >
            <Img src={src} style={{ width: orbitSize, height: orbitSize, objectFit: "contain" }} />
          </div>
        );
      })}
    </div>
  );
};
