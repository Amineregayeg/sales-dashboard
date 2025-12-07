import { interpolate, spring, useVideoConfig } from "remotion";

interface CallToActionProps {
  title: string;
  subtitle: string;
  buttonText: string;
  frame: number;
}

export const CallToAction: React.FC<CallToActionProps> = ({
  title,
  subtitle,
  buttonText,
  frame,
}) => {
  const { fps } = useVideoConfig();

  // Smooth entry animations
  const titleOpacity = interpolate(frame, [0, 40], [0, 1], {
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [0, 50], [30, 0], {
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [25, 60], [0, 1], {
    extrapolateRight: "clamp",
  });
  const subtitleY = interpolate(frame, [25, 60], [20, 0], {
    extrapolateRight: "clamp",
  });

  const buttonProgress = spring({
    frame: frame - 50,
    fps,
    config: { damping: 20, stiffness: 100, mass: 0.8 },
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        maxWidth: 900,
      }}
    >
      {/* Title */}
      <h2
        style={{
          color: "#f8fafc",
          fontSize: 56,
          fontWeight: 700,
          fontFamily: "Inter, system-ui, sans-serif",
          marginBottom: 24,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          lineHeight: 1.2,
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </h2>

      {/* Subtitle */}
      <p
        style={{
          color: "#94a3b8",
          fontSize: 22,
          fontFamily: "Inter, system-ui, sans-serif",
          marginBottom: 48,
          opacity: subtitleOpacity,
          transform: `translateY(${subtitleY}px)`,
          maxWidth: 600,
          lineHeight: 1.5,
        }}
      >
        {subtitle}
      </p>

      {/* CTA Button */}
      <div
        style={{
          transform: `scale(${buttonProgress})`,
          opacity: buttonProgress,
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
            padding: "20px 48px",
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            gap: 12,
            boxShadow: "0 20px 40px rgba(59, 130, 246, 0.25)",
          }}
        >
          <span
            style={{
              color: "#ffffff",
              fontSize: 20,
              fontWeight: 600,
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            {buttonText}
          </span>

          {/* Arrow */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="M12 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      {/* Trust indicators */}
      <div
        style={{
          marginTop: 60,
          display: "flex",
          gap: 60,
          opacity: interpolate(frame, [90, 120], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        {[
          { value: "10K+", label: "Active Users" },
          { value: "99.9%", label: "Uptime" },
          { value: "24/7", label: "Support" },
        ].map((stat, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span
              style={{
                color: "#f8fafc",
                fontSize: 24,
                fontWeight: 700,
                fontFamily: "Inter, system-ui, sans-serif",
              }}
            >
              {stat.value}
            </span>
            <span
              style={{
                color: "#64748b",
                fontSize: 14,
                fontFamily: "Inter, system-ui, sans-serif",
              }}
            >
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
