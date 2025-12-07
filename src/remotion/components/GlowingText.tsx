import { useCurrentFrame, interpolate } from "remotion";

interface GlowingTextProps {
  text: string;
  fontSize?: number;
  gradient?: string[];
  glowColor?: string;
  animateLetters?: boolean;
}

export const GlowingText: React.FC<GlowingTextProps> = ({
  text,
  fontSize = 48,
  gradient = ["#3b82f6", "#8b5cf6"],
  glowColor = "rgba(59, 130, 246, 0.3)",
  animateLetters = false,
}) => {
  const frame = useCurrentFrame();

  // Very subtle glow pulse
  const glowPulse = Math.sin(frame / 50) * 0.1 + 0.9;

  // Gradient string
  const gradientString = `linear-gradient(135deg, ${gradient.join(", ")})`;

  if (animateLetters) {
    const letters = text.split("");
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        {letters.map((letter, index) => {
          const delay = index * 2;
          const letterOpacity = interpolate(frame, [delay, delay + 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const letterY = interpolate(frame, [delay, delay + 25], [20, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <span
              key={index}
              style={{
                display: "inline-block",
                fontSize,
                fontWeight: 700,
                fontFamily: "Inter, system-ui, sans-serif",
                background: gradientString,
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                opacity: letterOpacity,
                transform: `translateY(${letterY}px)`,
                letterSpacing: "-0.02em",
              }}
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          );
        })}
      </div>
    );
  }

  return (
    <div
      style={{
        fontSize,
        fontWeight: 700,
        fontFamily: "Inter, system-ui, sans-serif",
        background: gradientString,
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        textAlign: "center",
        letterSpacing: "-0.02em",
        filter: `drop-shadow(0 0 ${20 * glowPulse}px ${glowColor})`,
      }}
    >
      {text}
    </div>
  );
};
