import React, { useId, useMemo } from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DEFAULT_FONT_STACK } from "./MotionPrimitives";

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "");
}

const BASE64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function bytesToBase64(bytes: Uint8Array): string {
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const b1 = i + 1 < bytes.length ? bytes[i + 1] : 0;
    const b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
    const triple = (b0 << 16) | (b1 << 8) | b2;
    out += BASE64_CHARS[(triple >> 18) & 0x3f];
    out += BASE64_CHARS[(triple >> 12) & 0x3f];
    out += i + 1 < bytes.length ? BASE64_CHARS[(triple >> 6) & 0x3f] : "=";
    out += i + 2 < bytes.length ? BASE64_CHARS[triple & 0x3f] : "=";
  }
  return out;
}

/**
 * Generates an uncompressed 24-bit BMP data URI encoding a radial optical displacement map.
 * R channel = X offset (128 neutral), G channel = Y offset (128 neutral), B = 128.
 * Pure TypeScript + zero external assets/canvas — deterministic in headless Chromium & SSR.
 */
function buildDisplacementBmp(
  size: number,
  sample: (nx: number, ny: number) => { dx: number; dy: number }
): string {
  const rowStride = Math.ceil((size * 3) / 4) * 4;
  const pixelBytes = rowStride * size;
  const headerSize = 54;
  const total = headerSize + pixelBytes;
  const buf = new Uint8Array(total);
  const view = new DataView(buf.buffer);

  // BMP header
  buf[0] = 0x42; // 'B'
  buf[1] = 0x4d; // 'M'
  view.setUint32(2, total, true);
  view.setUint32(10, headerSize, true);
  // DIB BITMAPINFOHEADER
  view.setUint32(14, 40, true);
  view.setInt32(18, size, true);
  view.setInt32(22, -size, true); // top-down scanlines
  view.setUint16(26, 1, true);
  view.setUint16(28, 24, true);
  view.setUint32(34, pixelBytes, true);

  for (let y = 0; y < size; y++) {
    const ny = (y / (size - 1)) * 2 - 1; // -1..1
    const rowOff = headerSize + y * rowStride;
    for (let x = 0; x < size; x++) {
      const nx = (x / (size - 1)) * 2 - 1; // -1..1
      const { dx, dy } = sample(nx, ny);
      const r = Math.max(0, Math.min(255, Math.round(128 + dx * 127)));
      const g = Math.max(0, Math.min(255, Math.round(128 + dy * 127)));
      const p = rowOff + x * 3;
      // BMP pixel layout is BGR
      buf[p] = 128;
      buf[p + 1] = g;
      buf[p + 2] = r;
    }
  }
  return `data:image/bmp;base64,${bytesToBase64(buf)}`;
}

const mapCache = new Map<string, string>();

/**
 * Deterministic barrel / pincushion fisheye displacement map (cached per key).
 * Positive polarity = barrel (fisheye bulge); negative = pincushion.
 */
function getBarrelMapUri(size = 96): string {
  const key = `barrel-${size}`;
  const cached = mapCache.get(key);
  if (cached) return cached;
  const uri = buildDisplacementBmp(size, (nx, ny) => {
    const r2 = nx * nx + ny * ny;
    // Cubic radial falloff: flat in the center (readable text!), curved near edges.
    const mag = Math.min(1, r2) * 0.65;
    return { dx: nx * mag, dy: ny * mag };
  });
  mapCache.set(key, uri);
  return uri;
}

/**
 * Deterministic rounded-bevel optical glass displacement map for Apple-style Liquid Glass.
 * Keeps the central interior flat so embedded UI stays crisp while curving light around the rim.
 */
function getGlassBevelMapUri(size = 96, bevelWidth = 0.24): string {
  const bw = Math.max(0.08, Math.min(0.45, Number(bevelWidth.toFixed(2))));
  const key = `bevel-${size}-${bw}`;
  const cached = mapCache.get(key);
  if (cached) return cached;
  const uri = buildDisplacementBmp(size, (nx, ny) => {
    const ax = Math.abs(nx);
    const ay = Math.abs(ny);
    const inner = 1 - bw;
    // Smooth convex ramp only inside the perimeter bezel ring
    const ex = ax > inner ? (ax - inner) / bw : 0;
    const ey = ay > inner ? (ay - inner) / bw : 0;
    const sx = Math.sin(ex * Math.PI * 0.5) * Math.sign(nx);
    const sy = Math.sin(ey * Math.PI * 0.5) * Math.sign(ny);
    return { dx: -sx * 0.85, dy: -sy * 0.85 };
  });
  mapCache.set(key, uri);
  return uri;
}

/* ============================================================================
 * 1. APPLE-STYLE LIQUID GLASS (True Edge Refraction + Specular Bevel Rim)
 * ============================================================================ */

/**
 * True optical Liquid Glass surface using SVG `<feDisplacementMap>` + `backdrop-filter`
 * (with automatic `blur() + saturate()` fallback for non-Chromium engines).
 *
 * RESTRAINT RULE:
 * Reserve strictly for 1–2 hero floating surfaces (e.g., dock bar, floating focus lens,
 * primary interactive card) where rich imagery/gradients sit behind the glass.
 * NEVER wrap decorative eyebrow labels, tiny micro-tags, or plain headlines in glass boxes.
 */
export const LiquidGlassPanel: React.FC<{
  children: React.ReactNode;
  refractionMode?: "bevel" | "liquid" | "subtle";
  /** Displacement strength in px (recommended 12..34 for bevel, 6..18 for liquid). */
  distortionScale?: number;
  /** Bevel width fraction (0.08..0.42) — only for refractionMode="bevel". */
  bevelWidth?: number;
  blurPx?: number;
  saturate?: number;
  borderRadius?: number;
  /** Subtle neutral glass tint — keep translucent so backdrop refraction reads clearly. */
  tintColor?: string;
  /** Dark stage switches specular highlight intensity cleanly. */
  dark?: boolean;
  /** Specular top-left light angle in degrees. */
  rimLightAngle?: number;
  /** Optional subtle optical prism rim fringe (0..1, keep low e.g. 0.15–0.35). */
  prismEdge?: number;
  padding?: React.CSSProperties["padding"];
  style?: React.CSSProperties;
}> = ({
  children,
  refractionMode = "bevel",
  distortionScale = 22,
  bevelWidth = 0.24,
  blurPx = 10,
  saturate = 1.65,
  borderRadius = 28,
  tintColor,
  dark = false,
  rimLightAngle = 135,
  prismEdge = 0.18,
  padding = 24,
  style,
}) => {
  const uid = sanitizeId(useId());
  const filterId = `lg-${refractionMode}-${uid}`;
  const bevelUri = useMemo(() => getGlassBevelMapUri(96, bevelWidth), [bevelWidth]);

  const effectiveScale = refractionMode === "subtle" ? Math.min(10, distortionScale * 0.45) : distortionScale;
  const resolvedTint = tintColor ?? (dark ? "rgba(255, 255, 255, 0.08)" : "rgba(255, 255, 255, 0.34)");
  const prismOp = Math.max(0, Math.min(0.6, prismEdge));

  return (
    <div
      style={{
        position: "relative",
        borderRadius,
        overflow: "hidden",
        background: resolvedTint,
        backdropFilter: `blur(${blurPx}px) saturate(${saturate}) url(#${filterId})`,
        WebkitBackdropFilter: `blur(${blurPx}px) saturate(${saturate})`,
        boxShadow: dark
          ? "0 24px 56px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255,255,255,0.42), inset 0 -1px 0 rgba(255,255,255,0.08)"
          : "0 22px 48px rgba(15, 23, 42, 0.14), inset 0 1.5px 1px rgba(255,255,255,0.88), inset 0 -1px 1px rgba(15,23,42,0.08)",
        padding,
        transform: "translateZ(0)",
        ...style,
      }}
    >
      {/* Hidden SVG optical refraction definition — unique sanitized ID prevents collisions */}
      <svg
        width="0"
        height="0"
        style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
        aria-hidden="true"
      >
        <defs>
          <filter
            id={filterId}
            x="-12%"
            y="-12%"
            width="124%"
            height="124%"
            colorInterpolationFilters="sRGB"
          >
            {refractionMode === "bevel" ? (
              <>
                <feImage
                  href={bevelUri}
                  preserveAspectRatio="none"
                  result="bevelMap"
                />
                <feGaussianBlur in="bevelMap" stdDeviation="2.5" result="smoothMap" />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="smoothMap"
                  scale={effectiveScale}
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </>
            ) : (
              <>
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency={refractionMode === "liquid" ? "0.014 0.018" : "0.008 0.012"}
                  numOctaves={2}
                  seed={5}
                  result="noise"
                />
                <feGaussianBlur in="noise" stdDeviation="3.5" result="smoothMap" />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="smoothMap"
                  scale={effectiveScale}
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </>
            )}
          </filter>
        </defs>
      </svg>

      {/* Directional Specular Bevel Rim Mask */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          padding: 1.5,
          background: dark
            ? `linear-gradient(${rimLightAngle}deg, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.08) 38%, rgba(255,255,255,0.02) 66%, rgba(255,255,255,0.28) 100%)`
            : `linear-gradient(${rimLightAngle}deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.22) 42%, rgba(15,23,42,0.06) 72%, rgba(255,255,255,0.68) 100%)`,
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Subtle Optical Top Specular Glint */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "-12%",
          right: "-12%",
          height: "44%",
          background: `linear-gradient(180deg, rgba(255,255,255,${dark ? 0.16 : 0.34}) 0%, rgba(255,255,255,0) 100%)`,
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Subtle Chromatic Prism Rim Dispersion (optical glass edge shimmer, never garish neon) */}
      {prismOp > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "inherit",
            boxShadow: `inset 1px 1px 0 rgba(255, 255, 255, ${prismOp.toFixed(2)}), inset -1.5px 0 6px rgba(125, 211, 252, ${(prismOp * 0.55).toFixed(2)}), inset 1.5px 0 6px rgba(254, 215, 170, ${(prismOp * 0.45).toFixed(2)})`,
            pointerEvents: "none",
            zIndex: 3,
          }}
        />
      )}

      <div style={{ position: "relative", zIndex: 4 }}>{children}</div>
    </div>
  );
};

/* ============================================================================
 * 2. CHROMATIC ABERRATION & CHROMATIC BLUR (True SVG sRGB Screen Recombine)
 * ============================================================================ */

/**
 * True optical Chromatic Aberration + optional directional Chromatic Blur using
 * SVG `<feColorMatrix>` -> `<feOffset>` -> `<feGaussianBlur>` -> chained `<feBlend mode="screen">`
 * inside `color-interpolation-filters="sRGB"` (prevents Chromium's linearRGB darkening bug).
 *
 * RESTRAINT RULE:
 * Automatically bypasses the filter when `amount < 0.15 && blurAmount < 0.15` so static
 * frames stay razor-sharp. Use briefly on fast transitions, impact hits (6–12f), or reveals.
 */
export const ChromaticAberrationStage: React.FC<{
  /** RGB channel separation in pixels (0 = off; recommended 1.5–6 subtle, 6–12 punch). */
  amount: number;
  /** Split direction in degrees (0 = horizontal, 90 = vertical, 45 = diagonal). */
  angleDeg?: number;
  /** Optional channel-specific chromatic blur on R/B channels (0 = crisp split). */
  blurAmount?: number;
  /** Wrap full stage fill or inline element. */
  inline?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ amount, angleDeg = 0, blurAmount = 0, inline = false, style, children }) => {
  const uid = sanitizeId(useId());
  const filterId = `ca-${uid}`;
  const active = Math.abs(amount) >= 0.15 || blurAmount >= 0.15;

  const Wrapper = inline ? "div" : AbsoluteFill;

  if (!active) {
    return inline ? <div style={style}>{children}</div> : <AbsoluteFill style={style}>{children}</AbsoluteFill>;
  }

  const rad = (angleDeg * Math.PI) / 180;
  const dx = Math.cos(rad) * amount;
  const dy = Math.sin(rad) * amount;
  const bx = Math.abs(Math.cos(rad)) * blurAmount + blurAmount * 0.2;
  const by = Math.abs(Math.sin(rad)) * blurAmount + blurAmount * 0.2;

  return (
    <Wrapper
      style={{
        filter: `url(#${filterId})`,
        ...style,
      }}
    >
      <svg
        width="0"
        height="0"
        style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
        aria-hidden="true"
      >
        <defs>
          <filter
            id={filterId}
            x="-8%"
            y="-8%"
            width="116%"
            height="116%"
            colorInterpolationFilters="sRGB"
          >
            {/* Isolate Red channel & shift */}
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="rBase"
            />
            <feOffset in="rBase" dx={(-dx).toFixed(2)} dy={(-dy).toFixed(2)} result="rShift" />
            {blurAmount >= 0.15 ? (
              <feGaussianBlur in="rShift" stdDeviation={`${bx.toFixed(2)} ${by.toFixed(2)}`} result="rOut" />
            ) : (
              <feOffset in="rShift" dx="0" dy="0" result="rOut" />
            )}

            {/* Green channel remains anchored for sharp typography readability */}
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="gOut"
            />

            {/* Isolate Blue channel & shift opposite */}
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
              result="bBase"
            />
            <feOffset in="bBase" dx={dx.toFixed(2)} dy={dy.toFixed(2)} result="bShift" />
            {blurAmount >= 0.15 ? (
              <feGaussianBlur in="bShift" stdDeviation={`${(bx * 1.15).toFixed(2)} ${(by * 1.15).toFixed(2)}`} result="bOut" />
            ) : (
              <feOffset in="bShift" dx="0" dy="0" result="bOut" />
            )}

            {/* Additive screen recombination (optical light synthesis, zero darkening) */}
            <feBlend in="gOut" in2="rOut" mode="screen" result="rg" />
            <feBlend in="rg" in2="bOut" mode="screen" />
          </filter>
        </defs>
      </svg>
      {children}
    </Wrapper>
  );
};

/**
 * Luxury Chromatic Blur-Converge Text Entrance:
 * Splits RGB channels + subtle directional chromatic blur on entry, then converges cleanly
 * to crisp solid ink on settle (recommended strictly for 1–2 hero reveals per video).
 */
export const ChromaticTextReveal: React.FC<{
  text: string;
  startFrame?: number;
  durationFrames?: number;
  peakSplit?: number;
  fontSize?: number;
  fontWeight?: number;
  fontFamily?: string;
  color?: string;
  align?: "left" | "center";
}> = ({
  text,
  startFrame = 0,
  durationFrames = 22,
  peakSplit = 5.5,
  fontSize = 84,
  fontWeight = 800,
  fontFamily = DEFAULT_FONT_STACK,
  color = "#F8FAFC",
  align = "center",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 16, stiffness: 205, mass: 0.78 },
  });
  const decay = interpolate(frame - startFrame, [0, durationFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const split = peakSplit * decay;
  const blur = Math.min(4.2, split * 0.6);

  return (
    <ChromaticAberrationStage inline amount={split} blurAmount={blur} angleDeg={0}>
      <div
        style={{
          fontFamily,
          fontSize,
          fontWeight,
          color,
          letterSpacing: "-0.04em",
          lineHeight: 1.04,
          textAlign: align,
          opacity: interpolate(p, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
          transform: `translateY(${interpolate(p, [0, 1], [28, 0]).toFixed(1)}px) scale(${interpolate(p, [0, 1], [0.94, 1]).toFixed(4)})`,
        }}
      >
        {text}
      </div>
    </ChromaticAberrationStage>
  );
};

/* ============================================================================
 * 3. FISHEYE / BARREL & PINCUSHION LENS DISTORTION (Real Pixel Warping)
 * ============================================================================ */

/**
 * True optical Fisheye / Barrel (positive `amount`) or Pincushion (negative `amount`)
 * pixel warp via deterministic radial BMP `<feImage>` + `<feDisplacementMap>`.
 *
 * Includes automatic corner-scale compensation so black edge gaps never appear.
 *
 * TIP (Remotion v4.0.464+): For `<Video>` / `<Img>` / `<HtmlInCanvas>` layers where
 * `@remotion/effects` is installed, you can also pass native
 * `barrelDistortion({ amount: 0.25 })` and `chromaticAberration({ amount: 6 })`.
 *
 * RESTRAINT RULE:
 * Limit strong fisheye warps to 1–2 intentional wide-angle punch beats per video.
 * Automatically bypasses SVG filter when `|amount| < 0.015`.
 */
export const FisheyeLensStage: React.FC<{
  /** Distortion intensity: -1..1. Positive = barrel/fisheye, Negative = pincushion. */
  amount: number;
  /** Maximum displacement in px at amount=1 (recommended 60..140). */
  maxScalePx?: number;
  /** Subtle edge lens vignette (0..0.45). */
  vignetteOpacity?: number;
  /** Optional auto zoom compensation to hide edge warping. Defaults true. */
  autoCompensateZoom?: boolean;
  children: React.ReactNode;
}> = ({
  amount,
  maxScalePx = 110,
  vignetteOpacity = 0.14,
  autoCompensateZoom = true,
  children,
}) => {
  const uid = sanitizeId(useId());
  const filterId = `fish-${uid}`;
  const barrelUri = useMemo(() => getBarrelMapUri(96), []);
  const clamped = Math.max(-1, Math.min(1, amount));
  const active = Math.abs(clamped) >= 0.015;

  if (!active) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }

  const dispScale = clamped * maxScalePx;
  const compScale = autoCompensateZoom ? 1 + Math.abs(clamped) * 0.16 : 1;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${compScale.toFixed(4)})`,
          filter: `url(#${filterId})`,
        }}
      >
        <svg
          width="0"
          height="0"
          style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
          aria-hidden="true"
        >
          <defs>
            <filter
              id={filterId}
              x="-10%"
              y="-10%"
              width="120%"
              height="120%"
              colorInterpolationFilters="sRGB"
            >
              <feImage href={barrelUri} preserveAspectRatio="none" result="barrelMap" />
              <feDisplacementMap
                in="SourceGraphic"
                in2="barrelMap"
                scale={dispScale.toFixed(2)}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
        {children}
      </AbsoluteFill>
      {vignetteOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at 50% 50%, transparent 56%, rgba(9, 12, 20, ${(vignetteOpacity * Math.min(1, Math.abs(clamped) * 2.2)).toFixed(3)}) 100%)`,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 4. TRUE 3D PERSPECTIVE CAMERA RIG & PARALLAX DEPTH PLANES
 * ============================================================================ */

export interface CameraKeyframe3D {
  frame: number;
  perspective?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  panX?: number;
  panY?: number;
  dollyZ?: number;
}

/**
 * Multi-keyframe animated 3D Perspective Camera Rig.
 * Wrap one or more `<DepthLayer3D z={...}>` children to get authentic spatial parallax,
 * orbit tilts, and dolly depth travel (not flat 2D zooming).
 */
export const Camera3DStage: React.FC<{
  keyframes: CameraKeyframe3D[];
  originX?: string;
  originY?: string;
  children: React.ReactNode;
}> = ({ keyframes, originX = "50%", originY = "50%", children }) => {
  const frame = useCurrentFrame();
  const sorted = useMemo(() => [...keyframes].sort((a, b) => a.frame - b.frame), [keyframes]);

  const interpProp = (getter: (k: CameraKeyframe3D) => number | undefined, fallback: number) => {
    if (sorted.length === 0) return fallback;
    if (sorted.length === 1) return getter(sorted[0]) ?? fallback;
    const frames = sorted.map((k) => k.frame);
    const values = sorted.map((k) => getter(k) ?? fallback);
    return interpolate(frame, frames, values, {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
  };

  const perspective = interpProp((k) => k.perspective, 1200);
  const rotateX = interpProp((k) => k.rotateX, 0);
  const rotateY = interpProp((k) => k.rotateY, 0);
  const rotateZ = interpProp((k) => k.rotateZ, 0);
  const panX = interpProp((k) => k.panX, 0);
  const panY = interpProp((k) => k.panY, 0);
  const dollyZ = interpProp((k) => k.dollyZ, 0);

  return (
    <AbsoluteFill
      style={{
        perspective: `${perspective.toFixed(0)}px`,
        perspectiveOrigin: `${originX} ${originY}`,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          transformStyle: "preserve-3d",
          transform: `translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, ${dollyZ.toFixed(1)}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg)`,
          transformOrigin: `${originX} ${originY}`,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Spatial Depth Plane inside `<Camera3DStage>`.
 * Use negative `z` (e.g. -220) for background layers and positive `z` (e.g. +90) for hero UI.
 * Optional `autoCompensateScale` preserves visual framing while keeping true parallax.
 */
export const DepthLayer3D: React.FC<{
  z: number;
  perspective?: number;
  autoCompensateScale?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ z, perspective = 1200, autoCompensateScale = true, style, children }) => {
  const scale = autoCompensateScale ? Math.max(0.35, (perspective - z) / perspective) : 1;
  return (
    <AbsoluteFill
      style={{
        transform: `translateZ(${z.toFixed(1)}px) scale(${scale.toFixed(4)})`,
        transformStyle: "preserve-3d",
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 5. PRO ZOOM SYSTEMS (Dolly/Vertigo Zoom, Velocity Crash Zoom, Portal Dive)
 * ============================================================================ */

/**
 * Hitchcock / Vertigo Dolly Zoom:
 * Pulls background scale away while pushing foreground subject closer to create dramatic
 * spatial depth compression without dizzying camera shake.
 */
export const DollyZoomStage: React.FC<{
  startFrame?: number;
  durationFrames?: number;
  /** Direction of tension shift: "compress" zooms FG in & BG out; "expand" reverses. */
  direction?: "compress" | "expand";
  strength?: number;
  background: React.ReactNode;
  foreground: React.ReactNode;
}> = ({
  startFrame = 0,
  durationFrames = 64,
  direction = "compress",
  strength = 0.28,
  background,
  foreground,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - startFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.2, 1),
  });
  const bgScale =
    direction === "compress"
      ? interpolate(p, [0, 1], [1 + strength * 1.15, 1.0])
      : interpolate(p, [0, 1], [1.0, 1 + strength * 1.15]);
  const fgScale =
    direction === "compress"
      ? interpolate(p, [0, 1], [1.0, 1 + strength])
      : interpolate(p, [0, 1], [1 + strength, 1.0]);
  const persp =
    direction === "compress"
      ? interpolate(p, [0, 1], [1700, 820])
      : interpolate(p, [0, 1], [820, 1700]);

  return (
    <AbsoluteFill style={{ overflow: "hidden", perspective: `${persp.toFixed(0)}px` }}>
      <AbsoluteFill style={{ transform: `scale(${bgScale.toFixed(4)})` }}>{background}</AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${fgScale.toFixed(4)})`, transformStyle: "preserve-3d" }}>
        {foreground}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Velocity-Aware Crash / Punch Zoom targeting an exact UI point `(originX%, originY%)`.
 * Motion blur & optional subtle chromatic split scale automatically with frame-to-frame
 * velocity — so fast zooms feel silky & physical, and resting frames stay razor-sharp.
 */
export const CrashZoomStage: React.FC<{
  startFrame?: number;
  durationFrames?: number;
  fromScale?: number;
  toScale?: number;
  originX?: string;
  originY?: string;
  /** Multiply velocity-derived motion blur (0 disables blur). */
  motionBlurGain?: number;
  /** Subtle chromatic split strictly at peak zoom velocity (0 disables). */
  chromaticGain?: number;
  children: React.ReactNode;
}> = ({
  startFrame = 0,
  durationFrames = 22,
  fromScale = 1,
  toScale = 1.65,
  originX = "50%",
  originY = "50%",
  motionBlurGain = 1.0,
  chromaticGain = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const sampleScale = (f: number) =>
    interpolate(f - startFrame, [0, durationFrames], [fromScale, toScale], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    });

  const sNow = sampleScale(frame);
  const sPrev = sampleScale(frame - 1);
  const vel = Math.abs(sNow - sPrev); // e.g., 0 at rest, 0.08..0.14 at peak whip
  const blurPx = Math.min(8, vel * 52 * motionBlurGain);
  const chromaPx = Math.min(6, vel * 34 * chromaticGain);

  const inner = (
    <AbsoluteFill
      style={{
        transform: `scale(${sNow.toFixed(4)})`,
        transformOrigin: `${originX} ${originY}`,
        filter: blurPx > 0.25 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );

  return chromaticGain > 0 ? (
    <ChromaticAberrationStage amount={chromaPx} angleDeg={0}>
      {inner}
    </ChromaticAberrationStage>
  ) : (
    inner
  );
};

/**
 * Portal Zoom-Through Transition: dive straight through a button/card/lens into the next beat.
 */
export const ZoomThroughPortal: React.FC<{
  mode: "exitDive" | "enterRise";
  startFrame?: number;
  durationFrames?: number;
  originX?: string;
  originY?: string;
  children: React.ReactNode;
}> = ({ mode, startFrame = 0, durationFrames = 20, originX = "50%", originY = "50%", children }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - startFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: mode === "exitDive" ? Easing.in(Easing.exp) : Easing.out(Easing.exp),
  });
  const scale = mode === "exitDive" ? interpolate(p, [0, 1], [1, 8.5]) : interpolate(p, [0, 1], [0.22, 1]);
  const blur = mode === "exitDive" ? interpolate(p, [0, 0.55, 1], [0, 3, 12]) : interpolate(p, [0, 0.45, 1], [12, 3, 0]);
  const opacity =
    mode === "exitDive"
      ? interpolate(p, [0.55, 1], [1, 0], { extrapolateLeft: "clamp" })
      : interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        transform: `scale(${scale.toFixed(4)})`,
        transformOrigin: `${originX} ${originY}`,
        filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined,
        opacity,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
