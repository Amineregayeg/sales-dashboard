import { interpolate, spring, Img, staticFile } from "remotion";

interface DataVisualizationProps {
  frame: number;
  fps: number;
}

export const DataVisualization: React.FC<DataVisualizationProps> = ({ frame, fps }) => {
  // Entry animation
  const entryOpacity = interpolate(frame, [0, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  const entryScale = spring({
    frame,
    fps,
    config: { damping: 25, stiffness: 100, mass: 1 },
  });

  // Subtle floating effect
  const float = Math.sin(frame / 80) * 5;

  return (
    <div
      style={{
        opacity: entryOpacity,
        transform: `scale(${entryScale}) translateY(${float}px)`,
        position: "relative",
      }}
    >
      {/* Dashboard screenshot container */}
      <div
        style={{
          width: 700,
          height: 450,
          borderRadius: 16,
          overflow: "hidden",
          background: "linear-gradient(135deg, #1e293b, #0f172a)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          boxShadow: "0 40px 80px rgba(0, 0, 0, 0.4), 0 0 60px rgba(59, 130, 246, 0.1)",
          position: "relative",
        }}
      >
        {/* Browser-like header */}
        <div
          style={{
            height: 36,
            background: "rgba(30, 41, 59, 0.8)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
            display: "flex",
            alignItems: "center",
            padding: "0 16px",
            gap: 8,
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ef4444" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#eab308" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#22c55e" }} />
          <div
            style={{
              marginLeft: 20,
              padding: "4px 16px",
              background: "rgba(255, 255, 255, 0.05)",
              borderRadius: 6,
              color: "#64748b",
              fontSize: 12,
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            tarkiba.tn/dashboard
          </div>
        </div>

        {/* Dashboard screenshot */}
        <div
          style={{
            width: "100%",
            height: "calc(100% - 36px)",
            position: "relative",
          }}
        >
          <Img
            src={staticFile("screenshot-dashboard.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
            onError={() => {}}
          />

          {/* Animated highlight overlay */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: interpolate(frame % 300, [0, 300], [-100, 800]),
              width: 100,
              height: "100%",
              background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.03), transparent)",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>

      {/* Decorative elements */}
      <div
        style={{
          position: "absolute",
          top: -20,
          right: -20,
          width: 80,
          height: 80,
          borderRadius: 16,
          background: "linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2))",
          filter: "blur(30px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -30,
          left: -30,
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(16, 185, 129, 0.15), transparent)",
          filter: "blur(40px)",
        }}
      />
    </div>
  );
};
