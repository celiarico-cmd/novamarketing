import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";

export const CallToAction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  const buttonOpacity = interpolate(frame, [20, 35], [0, 1], {
    extrapolateRight: "clamp",
  });

  const buttonY = interpolate(frame, [20, 35], [30, 0], {
    extrapolateRight: "clamp",
  });

  const pulse = interpolate(
    frame % 30,
    [0, 15, 30],
    [1, 1.05, 1],
  );

  const contactOpacity = interpolate(frame, [35, 50], [0, 1], {
    extrapolateRight: "clamp",
  });

  const glowOpacity = interpolate(frame, [0, 20, 40, 70], [0, 0.5, 0.8, 0.4], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        background:
          "radial-gradient(ellipse at center, #2d1054 0%, #0a0a0a 70%)",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(168,85,247,0.3) 0%, transparent 60%)",
          opacity: glowOpacity,
          filter: "blur(60px)",
        }}
      />

      {/* Main CTA text */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `scale(${titleScale})`,
          fontSize: 64,
          fontWeight: 800,
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
          textAlign: "center",
          lineHeight: 1.2,
          marginBottom: 40,
        }}
      >
        ¿Listo para
        <br />
        <span style={{ color: "#a855f7" }}>transformar</span> tu marca?
      </div>

      {/* CTA Button */}
      <div
        style={{
          opacity: buttonOpacity,
          transform: `translateY(${buttonY}px) scale(${pulse})`,
          padding: "20px 60px",
          borderRadius: 50,
          background: "linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)",
          fontSize: 28,
          fontWeight: 700,
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
          boxShadow: "0 4px 30px rgba(168,85,247,0.5)",
          letterSpacing: 1,
        }}
      >
        CONTÁCTANOS HOY
      </div>

      {/* Contact info */}
      <div
        style={{
          opacity: contactOpacity,
          marginTop: 40,
          fontSize: 22,
          color: "#a1a1aa",
          fontFamily: "Arial, sans-serif",
          textAlign: "center",
          lineHeight: 1.8,
        }}
      >
        www.novamarketing.com | hola@novamarketing.com
      </div>
    </AbsoluteFill>
  );
};
