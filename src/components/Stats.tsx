import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";

const stats = [
  { value: 150, suffix: "+", label: "Clientes activos" },
  { value: 98, suffix: "%", label: "Satisfacción" },
  { value: 3, suffix: "M+", label: "Alcance mensual" },
  { value: 45, suffix: "%", label: "ROI promedio" },
];

export const Stats: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        background:
          "radial-gradient(ellipse at top left, #1a0a2e 0%, #0a0a0a 70%)",
      }}
    >
      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 120,
          opacity: fadeIn,
          fontSize: 48,
          fontWeight: 700,
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        Resultados que <span style={{ color: "#a855f7" }}>hablan</span>
      </div>

      {/* Stats row */}
      <div
        style={{
          display: "flex",
          gap: 80,
          marginTop: 40,
        }}
      >
        {stats.map((stat, index) => {
          const delay = index * 8 + 10;

          const scaleAnim = spring({
            frame: frame - delay,
            fps,
            config: { damping: 10, stiffness: 100 },
          });

          const countUp = Math.min(
            stat.value,
            Math.round(
              interpolate(frame, [delay, delay + 30], [0, stat.value], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            )
          );

          const itemOpacity = interpolate(
            frame,
            [delay, delay + 10],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          return (
            <div
              key={index}
              style={{
                opacity: itemOpacity,
                transform: `scale(${scaleAnim})`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  fontSize: 80,
                  fontWeight: 900,
                  color: "#a855f7",
                  fontFamily: "Arial, sans-serif",
                  lineHeight: 1,
                }}
              >
                {countUp}
                {stat.suffix}
              </div>
              <div
                style={{
                  fontSize: 22,
                  color: "#d4d4d8",
                  fontFamily: "Arial, sans-serif",
                  marginTop: 12,
                  fontWeight: 400,
                }}
              >
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
