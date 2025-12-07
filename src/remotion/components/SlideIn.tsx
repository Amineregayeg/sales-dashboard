import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import React from "react";

interface SlideInProps {
  children: React.ReactNode;
  direction?: "left" | "right" | "up" | "down";
  delay?: number;
}

export const SlideIn: React.FC<SlideInProps> = ({
  children,
  direction = "left",
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delay);

  const progress = spring({
    frame: adjustedFrame,
    fps,
    config: {
      damping: 100,
      stiffness: 200,
      mass: 0.8,
    },
  });

  const opacity = interpolate(adjustedFrame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  const getTransform = () => {
    const distance = 100;
    switch (direction) {
      case "left":
        return `translateX(${interpolate(progress, [0, 1], [-distance, 0])}px)`;
      case "right":
        return `translateX(${interpolate(progress, [0, 1], [distance, 0])}px)`;
      case "up":
        return `translateY(${interpolate(progress, [0, 1], [-distance, 0])}px)`;
      case "down":
        return `translateY(${interpolate(progress, [0, 1], [distance, 0])}px)`;
      default:
        return "none";
    }
  };

  return (
    <div
      style={{
        opacity,
        transform: getTransform(),
      }}
    >
      {children}
    </div>
  );
};
