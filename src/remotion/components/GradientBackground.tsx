import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const GradientBackground: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle animation of gradient position
  const gradientAngle = interpolate(frame, [0, 900], [135, 180], {
    extrapolateRight: "extend",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${gradientAngle}deg,
          #0f172a 0%,
          #1e1b4b 25%,
          #312e81 50%,
          #1e1b4b 75%,
          #0f172a 100%)`,
      }}
    >
      {/* Animated particles/stars effect */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(ellipse at 20% 30%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
                       radial-gradient(ellipse at 80% 70%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
                       radial-gradient(ellipse at 50% 50%, rgba(16, 185, 129, 0.1) 0%, transparent 60%)`,
        }}
      />

      {/* Grid pattern overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />
    </AbsoluteFill>
  );
};
