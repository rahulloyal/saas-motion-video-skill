import React from "react";

/**
 * 3D Beveled iPhone / Android Flagship Frame with chamfer edge, side buttons,
 * optional Dynamic Island, contact shadow, and subtle specular glass sheen.
 */
export const BevelPhone3D: React.FC<{
  width?: number;
  height?: number;
  rotateY?: number;
  rotateX?: number;
  rotateZ?: number;
  scale?: number;
  hideDynamicIsland?: boolean;
  sheenPhase?: number;
  children: React.ReactNode;
}> = ({
  width = 370,
  height = 778,
  rotateY = -8,
  rotateX = 4,
  rotateZ = 0,
  scale = 1,
  hideDynamicIsland = false,
  sheenPhase = 0.3,
  children,
}) => {
  const bezel = 13;
  const outerR = 56;
  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        transform: `perspective(1800px) rotateY(${rotateY.toFixed(2)}deg) rotateX(${rotateX.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(4)})`,
        transformStyle: "preserve-3d",
      }}
    >
      <div style={{ position: "absolute", left: -4, top: 155, width: 4, height: 52, borderRadius: "4px 0 0 4px", background: "#CBD5E1" }} />
      <div style={{ position: "absolute", left: -4, top: 224, width: 4, height: 52, borderRadius: "4px 0 0 4px", background: "#CBD5E1" }} />
      <div style={{ position: "absolute", right: -4, top: 185, width: 4, height: 78, borderRadius: "0 4px 4px 0", background: "#CBD5E1" }} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: outerR,
          background: "linear-gradient(135deg, #FFFFFF 0%, #CBD5E1 30%, #94A3B8 68%, #E2E8F0 100%)",
          padding: 4,
          boxShadow: "0 40px 88px rgba(15,23,42,0.22), inset 0 2px 2px rgba(255,255,255,0.95)",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: outerR - 4,
            background: "#0F172A",
            padding: bezel - 4,
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              borderRadius: outerR - bezel,
              overflow: "hidden",
              background: "#FFFFFF",
            }}
          >
            {children}
            {!hideDynamicIsland && (
              <div
                style={{
                  position: "absolute",
                  top: 10,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 96,
                  height: 26,
                  borderRadius: 99,
                  background: "#0F172A",
                  zIndex: 20,
                }}
              />
            )}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `linear-gradient(120deg, transparent ${Math.round(sheenPhase * 100 - 20)}%, rgba(255,255,255,0.20) ${Math.round(
                  sheenPhase * 100
                )}%, transparent ${Math.round(sheenPhase * 100 + 20)}%)`,
                pointerEvents: "none",
                zIndex: 25,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 3D Beveled Windows / MacBook Laptop Mockup with anodized chassis deck & hinge notch.
 */
export const BevelLaptop3D: React.FC<{
  width?: number;
  rotateX?: number;
  rotateY?: number;
  scale?: number;
  children: React.ReactNode;
}> = ({ width = 760, rotateX = 5, rotateY = -4, scale = 1, children }) => {
  const screenH = Math.round(width * 0.625);
  return (
    <div
      style={{
        width,
        transform: `perspective(1700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale.toFixed(4)})`,
        transformStyle: "preserve-3d",
      }}
    >
      <div
        style={{
          width,
          height: screenH,
          borderRadius: "24px 24px 10px 10px",
          background: "linear-gradient(145deg, #E2E8F0 0%, #94A3B8 100%)",
          padding: 4,
          boxShadow: "0 34px 72px rgba(15, 23, 42, 0.20), inset 0 1px 2px rgba(255,255,255,0.95)",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "20px 20px 8px 8px",
            background: "#0F172A",
            padding: "12px 12px 10px",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 4,
              left: "50%",
              width: 5,
              height: 5,
              marginLeft: -2.5,
              borderRadius: "50%",
              background: "#334155",
            }}
          />
          <div style={{ width: "100%", height: "100%", borderRadius: 10, overflow: "hidden", background: "#FFFFFF" }}>
            {children}
          </div>
        </div>
      </div>

      <div
        style={{
          width: width + 44,
          marginLeft: -22,
          height: 22,
          borderRadius: "4px 4px 18px 18px",
          background: "linear-gradient(180deg, #F1F5F9 0%, #CBD5E1 65%, #94A3B8 100%)",
          boxShadow: "0 18px 34px rgba(15, 23, 42, 0.22)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            width: 110,
            height: 6,
            marginLeft: -55,
            borderRadius: "0 0 6px 6px",
            background: "#94A3B8",
          }}
        />
      </div>
    </div>
  );
};

export const CursorPointer: React.FC<{ x: number; y: number; pressing?: boolean; dark?: boolean }> = ({
  x,
  y,
  pressing = false,
  dark = true,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: `scale(${pressing ? 0.86 : 1})`,
      transformOrigin: "4px 4px",
      filter: "drop-shadow(0 10px 18px rgba(17,24,39,0.26))",
      zIndex: 60,
      pointerEvents: "none",
    }}
  >
    <svg width="42" height="48" viewBox="0 0 28 32" fill="none">
      <path
        d="M4 3L23 15.5L14.4 17.8L18.5 26.8L14.7 28.4L10.6 19.4L4.2 24.4V3Z"
        fill={dark ? "#111827" : "#FFFFFF"}
        stroke={dark ? "#FFFFFF" : "#111827"}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);
