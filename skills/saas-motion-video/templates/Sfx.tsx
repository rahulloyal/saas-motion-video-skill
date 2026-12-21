import React from "react";
import { Audio, Sequence, staticFile, useVideoConfig } from "remotion";

export type SfxPreset =
  | "glitch"
  | "glitchLaser"
  | "zoomIn"
  | "zoomOut"
  | "whip"
  | "crashZoom"
  | "portalDive"
  | "pop"
  | "click"
  | "impact"
  | "chime";

const SFX_PRESETS: Record<SfxPreset, { file: string; volume: number; lead: number; durationInFrames: number }> = {
  glitch: { file: "sfx/pixabay_glitch_whoosh.mp3", volume: 0.36, lead: 0.03, durationInFrames: 75 },
  glitchLaser: { file: "sfx/laser_sweep.wav", volume: 0.28, lead: 0.02, durationInFrames: 60 },
  zoomIn: { file: "sfx/cine_whoosh_fast.mp3", volume: 0.36, lead: 0.08, durationInFrames: 75 },
  zoomOut: { file: "sfx/whoosh.wav", volume: 0.34, lead: 0.06, durationInFrames: 60 },
  whip: { file: "sfx/whip.wav", volume: 0.35, lead: 0.06, durationInFrames: 60 },
  crashZoom: { file: "sfx/fast_whoosh.mp3", volume: 0.38, lead: 0.08, durationInFrames: 75 },
  portalDive: { file: "sfx/cine_whoosh_impact.mp3", volume: 0.42, lead: 0.1, durationInFrames: 95 },
  pop: { file: "sfx/ui_pop.mp3", volume: 0.3, lead: 0, durationInFrames: 45 },
  click: { file: "sfx/click_tactile.wav", volume: 0.34, lead: 0, durationInFrames: 45 },
  impact: { file: "sfx/impact_drop.wav", volume: 0.44, lead: 0, durationInFrames: 90 },
  chime: { file: "sfx/chime_luxury.wav", volume: 0.38, lead: 0, durationInFrames: 90 },
};

export const Sfx: React.FC<{
  at: number;
  src: string;
  volume?: number;
  lead?: number;
  durationInFrames?: number;
}> = ({ at, src, volume = 0.4, lead = 0, durationInFrames = 90 }) => {
  const { fps } = useVideoConfig();
  const from = Math.max(0, Math.round(at - lead * fps));
  return (
    <Sequence from={from} durationInFrames={durationInFrames} layout="none">
      <Audio src={src} volume={volume} />
    </Sequence>
  );
};

/**
 * Typed SFX Cue mapped to bundled `public/sfx/*` assets with tuned lead-time alignment.
 */
export const SfxCue: React.FC<{
  at: number;
  preset: SfxPreset;
  volume?: number;
  lead?: number;
  durationInFrames?: number;
}> = ({ at, preset, volume, lead, durationInFrames }) => {
  const cfg = SFX_PRESETS[preset];
  return (
    <Sfx
      at={at}
      src={staticFile(cfg.file)}
      volume={volume ?? cfg.volume}
      lead={lead ?? cfg.lead}
      durationInFrames={durationInFrames ?? cfg.durationInFrames}
    />
  );
};

/**
 * Dedicated Glitch SFX pairing: triggers `pixabay_glitch_whoosh.mp3` right on the slice
 * onset + an optional crisp digital transient (`switch_pop.wav` or `laser_sweep.wav`).
 */
export const GlitchSfx: React.FC<{
  at: number;
  volume?: number;
  withAccent?: boolean;
  accentStyle?: "laser" | "pop";
}> = ({ at, volume = 0.36, withAccent = true, accentStyle = "pop" }) => (
  <>
    <SfxCue at={at} preset="glitch" volume={volume} />
    {withAccent && (
      <Sfx
        at={at + 1}
        src={staticFile(accentStyle === "laser" ? "sfx/laser_sweep.wav" : "sfx/switch_pop.wav")}
        volume={Math.min(0.45, volume * 0.65)}
        durationInFrames={45}
      />
    )}
  </>
);

/**
 * Dedicated Zoom-In / Zoom-Out SFX pairing: aligns whoosh swell with peak zoom velocity
 * and optionally drops a subtle tactile lock accent when the zoom settles.
 */
export const ZoomSfx: React.FC<{
  at: number;
  mode: "in" | "out" | "crash" | "portal";
  volume?: number;
  lockAtFrame?: number;
}> = ({ at, mode, volume, lockAtFrame }) => {
  const preset: SfxPreset =
    mode === "in" ? "zoomIn" : mode === "out" ? "zoomOut" : mode === "crash" ? "crashZoom" : "portalDive";
  return (
    <>
      <SfxCue at={at} preset={preset} volume={volume} />
      {typeof lockAtFrame === "number" && (
        <SfxCue at={lockAtFrame} preset="pop" volume={(volume ?? 0.36) * 0.62} />
      )}
    </>
  );
};
