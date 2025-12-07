import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface WaveBackgroundProps {
  opacity?: number;
}

export const WaveBackground: React.FC<WaveBackgroundProps> = ({
  opacity = 0.08,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Very subtle, slow-moving gradient
  const gradientShift = frame * 0.1;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Primary subtle gradient orb */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "10%",
          width: "60%",
          height: "60%",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)",
          filter: "blur(100px)",
          transform: `translate(${Math.sin(gradientShift * 0.01) * 30}px, ${Math.cos(gradientShift * 0.008) * 20}px)`,
          opacity: interpolate(frame, [0, 60], [0, 1], { extrapolateRight: "clamp" }),
        }}
      />

      {/* Secondary subtle gradient orb */}
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "5%",
          width: "50%",
          height: "50%",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, transparent 70%)",
          filter: "blur(120px)",
          transform: `translate(${Math.cos(gradientShift * 0.012) * 25}px, ${Math.sin(gradientShift * 0.01) * 15}px)`,
          opacity: interpolate(frame, [0, 90], [0, 1], { extrapolateRight: "clamp" }),
        }}
      />

      {/* Very subtle noise texture overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
};
