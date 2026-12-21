import React from "react";
import { Audio, Sequence, useVideoConfig } from "remotion";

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
