import { useCurrentFrame, useVideoConfig, spring, interpolate, Img, staticFile } from "remotion";

export const LogoAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: {
      damping: 100,
      stiffness: 200,
      mass: 0.5,
    },
  });

  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const rotation = interpolate(frame, [0, 30], [-10, 0], {
    extrapolateRight: "clamp",
  });

  // Glow effect that pulses
  const glowIntensity = interpolate(
    Math.sin(frame / 30) * 0.5 + 0.5,
    [0, 1],
    [0.3, 0.6]
  );

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale}) rotate(${rotation}deg)`,
        marginBottom: 40,
        position: "relative",
      }}
    >
      {/* Glow effect */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 200,
          height: 200,
          background: `radial-gradient(circle, rgba(59, 130, 246, ${glowIntensity}) 0%, transparent 70%)`,
          borderRadius: "50%",
          filter: "blur(20px)",
        }}
      />

      {/* Logo placeholder - using text for now */}
      <div
        style={{
          width: 120,
          height: 120,
          borderRadius: 24,
          background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          boxShadow: "0 20px 60px rgba(59, 130, 246, 0.4)",
        }}
      >
        <span
          style={{
            color: "#ffffff",
            fontSize: 48,
            fontWeight: 800,
            fontFamily: "Inter, sans-serif",
          }}
        >
          T
        </span>
      </div>
    </div>
  );
};
