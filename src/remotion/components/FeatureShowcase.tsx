import { interpolate, spring, Img, staticFile } from "remotion";

interface FeatureShowcaseProps {
  frame: number;
  fps: number;
}

interface Feature {
  image: string;
  title: string;
  description: string;
}

export const FeatureShowcase: React.FC<FeatureShowcaseProps> = ({ frame, fps }) => {
  const features: Feature[] = [
    {
      image: "screenshot-analytics.png",
      title: "Real-Time Analytics",
      description: "Track sales metrics and KPIs with live dashboard updates",
    },
    {
      image: "screenshot-forecast.png",
      title: "AI Forecasting",
      description: "Predict future trends with machine learning algorithms",
    },
    {
      image: "screenshot-reports.png",
      title: "Smart Reports",
      description: "Generate comprehensive reports with actionable insights",
    },
  ];

  // Which feature is currently highlighted
  const cycleDuration = fps * 3; // 3 seconds per feature
  const activeIndex = Math.floor((frame / cycleDuration) % features.length);

  return (
    <div
      style={{
        display: "flex",
        gap: 40,
        alignItems: "stretch",
        maxWidth: 1400,
        padding: "0 60px",
      }}
    >
      {features.map((feature, index) => {
        const delay = 30 + index * 25;
        const isActive = index === activeIndex;

        // Smooth entry
        const entryProgress = spring({
          frame: frame - delay,
          fps,
          config: { damping: 25, stiffness: 120, mass: 0.8 },
        });

        // Opacity
        const opacity = interpolate(frame, [delay, delay + 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        // Subtle Y movement
        const slideY = interpolate(frame, [delay, delay + 40], [40, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        // Active state scale
        const activeScale = isActive
          ? interpolate(
              Math.sin((frame - delay) / 30),
              [-1, 1],
              [1, 1.02]
            )
          : 1;

        return (
          <div
            key={index}
            style={{
              opacity: opacity * entryProgress,
              transform: `translateY(${slideY}px) scale(${entryProgress * activeScale})`,
              flex: 1,
              background: isActive
                ? "rgba(255, 255, 255, 0.05)"
                : "rgba(255, 255, 255, 0.02)",
              backdropFilter: "blur(20px)",
              borderRadius: 20,
              overflow: "hidden",
              border: isActive
                ? "1px solid rgba(59, 130, 246, 0.3)"
                : "1px solid rgba(255, 255, 255, 0.08)",
              boxShadow: isActive
                ? "0 25px 50px rgba(0, 0, 0, 0.3)"
                : "0 10px 30px rgba(0, 0, 0, 0.2)",
              transition: "border 0.5s ease, box-shadow 0.5s ease, background 0.5s ease",
            }}
          >
            {/* Screenshot area */}
            <div
              style={{
                width: "100%",
                height: 220,
                background: "linear-gradient(135deg, #1e293b, #0f172a)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                position: "relative",
              }}
            >
              {/* Try to load screenshot, show placeholder if not available */}
              <Img
                src={staticFile(feature.image)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: isActive ? 1 : 0.7,
                  transition: "opacity 0.5s ease",
                }}
                onError={() => {}}
              />

              {/* Gradient overlay */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 60,
                  background: "linear-gradient(transparent, rgba(15, 23, 42, 0.9))",
                }}
              />
            </div>

            {/* Text content */}
            <div style={{ padding: 28 }}>
              <h3
                style={{
                  color: "#f8fafc",
                  fontSize: 22,
                  fontWeight: 600,
                  fontFamily: "Inter, system-ui, sans-serif",
                  marginBottom: 10,
                  letterSpacing: "-0.02em",
                }}
              >
                {feature.title}
              </h3>

              <p
                style={{
                  color: "#94a3b8",
                  fontSize: 15,
                  lineHeight: 1.6,
                  fontFamily: "Inter, system-ui, sans-serif",
                  margin: 0,
                }}
              >
                {feature.description}
              </p>
            </div>

            {/* Active indicator line */}
            {isActive && (
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
