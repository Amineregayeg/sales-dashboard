import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

interface TransitionWipeProps {
  direction?: "left" | "right" | "up" | "down";
  color?: string;
}

export const TransitionWipe: React.FC<TransitionWipeProps> = ({
  direction = "left",
  color = "#3b82f6",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth progress
  const progress = spring({
    frame,
    fps,
    config: { damping: 30, stiffness: 100, mass: 1 },
  });

  // Fade out
  const opacity = interpolate(frame, [fps * 1, fps * 1.8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const getTransform = () => {
    const translateAmount = progress * 110 - 10;
    switch (direction) {
      case "left":
        return `translateX(${translateAmount}%)`;
      case "right":
        return `translateX(${-translateAmount}%)`;
      case "up":
        return `translateY(${translateAmount}%)`;
      case "down":
        return `translateY(${-translateAmount}%)`;
      default:
        return `translateX(${translateAmount}%)`;
    }
  };

  const isHorizontal = direction === "left" || direction === "right";

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        opacity,
        pointerEvents: "none",
      }}
    >
      {/* Main wipe - subtle gradient line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: isHorizontal ? "8px" : "100%",
          height: isHorizontal ? "100%" : "8px",
          background: `linear-gradient(${isHorizontal ? "180deg" : "90deg"}, transparent, ${color}80, ${color}, ${color}80, transparent)`,
          transform: getTransform(),
          filter: "blur(1px)",
        }}
      />

      {/* Subtle glow trail */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: isHorizontal ? "60px" : "100%",
          height: isHorizontal ? "100%" : "60px",
          background: `linear-gradient(${isHorizontal ? "90deg" : "180deg"}, transparent, ${color}15, transparent)`,
          transform: getTransform(),
          filter: "blur(20px)",
        }}
      />
    </div>
  );
};
