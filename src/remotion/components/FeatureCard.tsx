import { useCurrentFrame, interpolate } from "remotion";

interface FeatureCardProps {
  icon: "chart" | "forecast" | "insights";
  title: string;
  description: string;
  color: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  color,
}) => {
  const frame = useCurrentFrame();

  // Subtle hover-like animation
  const yOffset = interpolate(
    Math.sin(frame / 40) * 0.5 + 0.5,
    [0, 1],
    [-5, 5]
  );

  const getIcon = () => {
    switch (icon) {
      case "chart":
        return (
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
            <path d="M3 3v18h18" />
            <path d="M18 17V9" />
            <path d="M13 17V5" />
            <path d="M8 17v-3" />
          </svg>
        );
      case "forecast":
        return (
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        );
      case "insights":
        return (
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        transform: `translateY(${yOffset}px)`,
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        borderRadius: 20,
        padding: 40,
        width: 320,
        border: `1px solid ${color}30`,
        boxShadow: `0 20px 40px ${color}20`,
      }}
    >
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: 16,
          background: `${color}20`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 24,
        }}
      >
        {getIcon()}
      </div>

      <h3
        style={{
          color: "#ffffff",
          fontSize: 24,
          fontWeight: 600,
          marginBottom: 12,
          fontFamily: "Inter, sans-serif",
        }}
      >
        {title}
      </h3>

      <p
        style={{
          color: "rgba(255,255,255,0.7)",
          fontSize: 16,
          lineHeight: 1.6,
          fontFamily: "Inter, sans-serif",
        }}
      >
        {description}
      </p>
    </div>
  );
};
