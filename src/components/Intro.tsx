import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const titleOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [20, 40], [40, 0], {
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [40, 60], [0, 1], {
    extrapolateRight: "clamp",
  });

  const lineWidth = interpolate(frame, [30, 55], [0, 200], {
    extrapolateRight: "clamp",
  });

  const glowOpacity = interpolate(frame, [0, 30, 60, 90], [0, 0.6, 0.3, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        background:
          "radial-gradient(ellipse at center, #1a0a2e 0%, #0a0a0a 70%)",
      }}
    >
      {/* Glow effect */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(138,43,226,0.4) 0%, transparent 70%)",
          opacity: glowOpacity,
          filter: "blur(40px)",
        }}
      />

      {/* Logo / Icon */}
      <div
        style={{
          transform: `scale(${logoScale})`,
          fontSize: 80,
          fontWeight: 900,
          color: "#a855f7",
          fontFamily: "Arial, sans-serif",
          letterSpacing: -2,
          marginBottom: 10,
        }}
      >
        N
      </div>

      {/* Title */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          fontSize: 72,
          fontWeight: 800,
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
          letterSpacing: -1,
        }}
      >
        NOVA{" "}
        <span style={{ color: "#a855f7" }}>MARKETING</span>
      </div>

      {/* Decorative line */}
      <div
        style={{
          width: lineWidth,
          height: 3,
          background: "linear-gradient(90deg, transparent, #a855f7, transparent)",
          marginTop: 20,
          marginBottom: 20,
          borderRadius: 2,
        }}
      />

      {/* Subtitle */}
      <div
        style={{
          opacity: subtitleOpacity,
          fontSize: 28,
          color: "#d4d4d8",
          fontFamily: "Arial, sans-serif",
          fontWeight: 300,
          letterSpacing: 6,
          textTransform: "uppercase",
        }}
      >
        Impulsa tu marca al futuro
      </div>
    </AbsoluteFill>
  );
};
