import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

interface AnimatedLogo3DProps {
  scale?: number;
}

export const AnimatedLogo3D: React.FC<AnimatedLogo3DProps> = ({ scale = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle floating animation
  const float = Math.sin(frame / 60) * 8;

  // Subtle glow pulse
  const glowIntensity = Math.sin(frame / 40) * 0.15 + 0.85;

  // Smooth entrance
  const entranceProgress = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 80, mass: 1.2 },
  });

  const entranceOpacity = interpolate(frame, [0, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        transform: `scale(${scale * entranceProgress}) translateY(${float}px)`,
        opacity: entranceOpacity,
      }}
    >
      {/* Subtle glow behind logo */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 250,
          height: 250,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.25) 0%, transparent 70%)",
          filter: "blur(40px)",
          opacity: glowIntensity,
        }}
      />

      {/* Logo - styled T */}
      <div
        style={{
          position: "relative",
          width: 180,
          height: 180,
          borderRadius: 36,
          background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 20px 60px rgba(59, 130, 246, ${glowIntensity * 0.4})`,
        }}
      >
        <span
          style={{
            color: "#ffffff",
            fontSize: 90,
            fontWeight: 800,
            fontFamily: "Inter, system-ui, sans-serif",
          }}
        >
          T
        </span>
      </div>
    </div>
  );
};

// Fallback logo component if image doesn't exist
export const LogoFallback: React.FC<{ size?: number }> = ({ size = 180 }) => {
  const frame = useCurrentFrame();
  const glowIntensity = Math.sin(frame / 40) * 0.15 + 0.85;

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.2,
        background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: `0 20px 60px rgba(59, 130, 246, ${glowIntensity * 0.4})`,
      }}
    >
      <span
        style={{
          color: "#ffffff",
          fontSize: size * 0.5,
          fontWeight: 800,
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        T
      </span>
    </div>
  );
};
