import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { useMemo } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
}

interface ParticleFieldProps {
  count?: number;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  count = 30,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Generate subtle particles
  const particles = useMemo<Particle[]>(() => {
    const result: Particle[] = [];
    for (let i = 0; i < count; i++) {
      result.push({
        id: i,
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.3 + 0.1,
        opacity: Math.random() * 0.15 + 0.05,
      });
    }
    return result;
  }, [count, width, height]);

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
      {particles.map((particle) => {
        // Very slow, subtle floating
        const yOffset = Math.sin(frame * 0.008 * particle.speed + particle.id) * 15;
        const xOffset = Math.cos(frame * 0.005 * particle.speed + particle.id) * 10;

        // Subtle fade in
        const fadeIn = interpolate(frame, [0, 120], [0, 1], {
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={particle.id}
            style={{
              position: "absolute",
              left: particle.x + xOffset,
              top: particle.y + yOffset,
              width: particle.size,
              height: particle.size,
              borderRadius: "50%",
              backgroundColor: "rgba(255, 255, 255, 0.6)",
              opacity: particle.opacity * fadeIn,
            }}
          />
        );
      })}
    </div>
  );
};
