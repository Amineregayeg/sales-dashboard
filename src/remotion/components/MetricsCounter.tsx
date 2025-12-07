import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

interface MetricsCounterProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delay?: number;
  color?: string;
}

export const MetricsCounter: React.FC<MetricsCounterProps> = ({
  label,
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  delay = 0,
  color = "#3b82f6",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth entry
  const entryProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 25, stiffness: 100, mass: 0.8 },
  });

  // Count animation
  const countProgress = interpolate(frame - delay, [0, fps * 1.2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const currentValue = value * Math.min(1, countProgress);
  const displayValue = decimals > 0 ? currentValue.toFixed(decimals) : Math.round(currentValue);

  // Opacity
  const opacity = interpolate(frame, [delay, delay + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Slide up
  const slideY = interpolate(frame, [delay, delay + 30], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${slideY}px) scale(${entryProgress})`,
        background: "rgba(15, 23, 42, 0.6)",
        backdropFilter: "blur(20px)",
        borderRadius: 14,
        padding: "20px 28px",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        minWidth: 200,
      }}
    >
      {/* Label */}
      <div
        style={{
          color: "#64748b",
          fontSize: 13,
          fontWeight: 500,
          fontFamily: "Inter, system-ui, sans-serif",
          marginBottom: 6,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        }}
      >
        {label}
      </div>

      {/* Value */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
        {prefix && (
          <span
            style={{
              color: color,
              fontSize: 18,
              fontWeight: 600,
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            {prefix}
          </span>
        )}
        <span
          style={{
            color: "#f8fafc",
            fontSize: 32,
            fontWeight: 700,
            fontFamily: "Inter, system-ui, sans-serif",
            letterSpacing: "-0.02em",
          }}
        >
          {Number(displayValue).toLocaleString()}
        </span>
        {suffix && (
          <span
            style={{
              color: color,
              fontSize: 18,
              fontWeight: 600,
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            {suffix}
          </span>
        )}
      </div>

      {/* Subtle progress indicator */}
      <div
        style={{
          marginTop: 10,
          height: 2,
          background: "rgba(255, 255, 255, 0.06)",
          borderRadius: 1,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${countProgress * 100}%`,
            height: "100%",
            background: color,
            borderRadius: 1,
          }}
        />
      </div>
    </div>
  );
};
