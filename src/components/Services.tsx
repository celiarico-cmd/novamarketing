import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";

const services = [
  { icon: "🎯", title: "Estrategia Digital", desc: "Planes a medida para tu negocio" },
  { icon: "📱", title: "Social Media", desc: "Gestión y crecimiento orgánico" },
  { icon: "🚀", title: "Performance Ads", desc: "Campañas que convierten" },
  { icon: "🎨", title: "Branding", desc: "Identidad visual impactante" },
];

export const Services: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [0, 20], [30, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        background:
          "radial-gradient(ellipse at bottom right, #1a0a2e 0%, #0a0a0a 70%)",
        padding: 80,
      }}
    >
      {/* Section title */}
      <div
        style={{
          position: "absolute",
          top: 100,
          opacity: fadeIn,
          transform: `translateY(${titleY}px)`,
          fontSize: 48,
          fontWeight: 700,
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
          textAlign: "center",
        }}
      >
        Nuestros <span style={{ color: "#a855f7" }}>Servicios</span>
      </div>

      {/* Services grid */}
      <div
        style={{
          display: "flex",
          gap: 40,
          marginTop: 60,
        }}
      >
        {services.map((service, index) => {
          const delay = index * 10 + 15;
          const cardScale = spring({
            frame: frame - delay,
            fps,
            config: { damping: 12, stiffness: 80 },
          });

          const cardOpacity = interpolate(frame, [delay, delay + 15], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={index}
              style={{
                opacity: cardOpacity,
                transform: `scale(${cardScale})`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                width: 350,
                height: 300,
                borderRadius: 20,
                background:
                  "linear-gradient(145deg, rgba(168,85,247,0.15) 0%, rgba(168,85,247,0.05) 100%)",
                border: "1px solid rgba(168,85,247,0.3)",
                padding: 30,
              }}
            >
              <div style={{ fontSize: 56, marginBottom: 16 }}>{service.icon}</div>
              <div
                style={{
                  fontSize: 26,
                  fontWeight: 700,
                  color: "#ffffff",
                  fontFamily: "Arial, sans-serif",
                  marginBottom: 8,
                  textAlign: "center",
                }}
              >
                {service.title}
              </div>
              <div
                style={{
                  fontSize: 18,
                  color: "#a1a1aa",
                  fontFamily: "Arial, sans-serif",
                  textAlign: "center",
                }}
              >
                {service.desc}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
