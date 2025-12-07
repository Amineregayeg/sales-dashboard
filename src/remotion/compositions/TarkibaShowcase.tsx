import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from "remotion";

// Components
import { ParticleField } from "../components/ParticleField";
import { AnimatedLogo3D } from "../components/AnimatedLogo3D";
import { GlowingText } from "../components/GlowingText";
import { DataVisualization } from "../components/DataVisualization";
import { FeatureShowcase } from "../components/FeatureShowcase";
import { MetricsCounter } from "../components/MetricsCounter";
import { WaveBackground } from "../components/WaveBackground";
import { CallToAction } from "../components/CallToAction";
import { TransitionWipe } from "../components/TransitionWipe";

export const TarkibaShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#030712" }}>
      {/* Subtle animated background */}
      <WaveBackground />
      <ParticleField count={25} />

      {/* Scene 1: Logo Reveal (0-8 seconds) */}
      <Sequence from={0} durationInFrames={8 * fps}>
        <Scene1LogoReveal />
      </Sequence>

      {/* Transition 1 */}
      <Sequence from={7 * fps} durationInFrames={2 * fps}>
        <TransitionWipe direction="left" color="#3b82f6" />
      </Sequence>

      {/* Scene 2: Problem Statement (8-16 seconds) */}
      <Sequence from={8 * fps} durationInFrames={8 * fps}>
        <Scene2Problem />
      </Sequence>

      {/* Transition 2 */}
      <Sequence from={15 * fps} durationInFrames={2 * fps}>
        <TransitionWipe direction="right" color="#8b5cf6" />
      </Sequence>

      {/* Scene 3: Solution Features (16-28 seconds) */}
      <Sequence from={16 * fps} durationInFrames={12 * fps}>
        <Scene3Features />
      </Sequence>

      {/* Transition 3 */}
      <Sequence from={27 * fps} durationInFrames={2 * fps}>
        <TransitionWipe direction="up" color="#10b981" />
      </Sequence>

      {/* Scene 4: Data Visualization Demo (28-38 seconds) */}
      <Sequence from={28 * fps} durationInFrames={10 * fps}>
        <Scene4DataDemo />
      </Sequence>

      {/* Scene 5: Call to Action (38-45 seconds) */}
      <Sequence from={38 * fps} durationInFrames={7 * fps}>
        <Scene5CTA />
      </Sequence>
    </AbsoluteFill>
  );
};

// Scene 1: Logo Reveal
const Scene1LogoReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 80, mass: 1.2 },
  });

  const titleOpacity = interpolate(frame, [60, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [60, 100], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [100, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Logo */}
      <AnimatedLogo3D scale={logoScale} />

      {/* Title */}
      <div
        style={{
          marginTop: 50,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <GlowingText
          text="TARKIBA"
          fontSize={100}
          gradient={["#f8fafc", "#94a3b8"]}
          glowColor="rgba(59, 130, 246, 0.2)"
        />
      </div>

      {/* Subtitle */}
      <div style={{ marginTop: 16, opacity: subtitleOpacity }}>
        <span
          style={{
            color: "#64748b",
            fontSize: 28,
            fontFamily: "Inter, system-ui, sans-serif",
            fontWeight: 400,
            letterSpacing: "0.1em",
          }}
        >
          SALES ANALYTICS PLATFORM
        </span>
      </div>
    </AbsoluteFill>
  );
};

// Scene 2: Problem Statement - No emojis, professional text
const Scene2Problem: React.FC = () => {
  const frame = useCurrentFrame();

  const problems = [
    "Scattered data across multiple sources",
    "No visibility into future trends",
    "Hours wasted on manual reporting",
    "Missing actionable insights",
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 100,
      }}
    >
      {/* Title */}
      <div
        style={{
          opacity: interpolate(frame, [0, 40], [0, 1], { extrapolateRight: "clamp" }),
          transform: `translateY(${interpolate(frame, [0, 40], [30, 0], { extrapolateRight: "clamp" })}px)`,
          marginBottom: 60,
        }}
      >
        <GlowingText
          text="The Challenge"
          fontSize={64}
          gradient={["#f8fafc", "#cbd5e1"]}
          glowColor="rgba(239, 68, 68, 0.15)"
        />
      </div>

      {/* Problem list */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 24,
          maxWidth: 700,
        }}
      >
        {problems.map((problem, index) => {
          const delay = 50 + index * 20;
          const itemOpacity = interpolate(frame, [delay, delay + 30], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const itemX = interpolate(frame, [delay, delay + 35], [-40, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={index}
              style={{
                opacity: itemOpacity,
                transform: `translateX(${itemX}px)`,
                display: "flex",
                alignItems: "center",
                gap: 20,
                padding: "24px 32px",
                background: "rgba(239, 68, 68, 0.05)",
                border: "1px solid rgba(239, 68, 68, 0.15)",
                borderRadius: 12,
                backdropFilter: "blur(10px)",
              }}
            >
              {/* Number indicator */}
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 8,
                  background: "rgba(239, 68, 68, 0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#ef4444",
                  fontSize: 18,
                  fontWeight: 600,
                  fontFamily: "Inter, system-ui, sans-serif",
                }}
              >
                {index + 1}
              </div>
              <span
                style={{
                  color: "#e2e8f0",
                  fontSize: 22,
                  fontFamily: "Inter, system-ui, sans-serif",
                  fontWeight: 400,
                }}
              >
                {problem}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Scene 3: Solution Features
const Scene3Features: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          opacity: interpolate(frame, [0, 40], [0, 1], { extrapolateRight: "clamp" }),
          marginBottom: 50,
        }}
      >
        <GlowingText
          text="The Solution"
          fontSize={64}
          gradient={["#f8fafc", "#cbd5e1"]}
          glowColor="rgba(16, 185, 129, 0.15)"
        />
      </div>

      <FeatureShowcase frame={frame} fps={fps} />
    </AbsoluteFill>
  );
};

// Scene 4: Data Visualization Demo
const Scene4DataDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 60,
      }}
    >
      <div
        style={{
          opacity: interpolate(frame, [0, 40], [0, 1], { extrapolateRight: "clamp" }),
          marginBottom: 40,
        }}
      >
        <GlowingText
          text="Real-Time Analytics"
          fontSize={52}
          gradient={["#f8fafc", "#cbd5e1"]}
          glowColor="rgba(139, 92, 246, 0.15)"
        />
      </div>

      <div
        style={{
          display: "flex",
          gap: 50,
          alignItems: "center",
        }}
      >
        <DataVisualization frame={frame} fps={fps} />

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <MetricsCounter
            label="Total Revenue"
            value={118000}
            prefix="TND "
            delay={60}
            color="#10b981"
          />
          <MetricsCounter
            label="Orders"
            value={2573}
            delay={80}
            color="#3b82f6"
          />
          <MetricsCounter
            label="Avg. Order Value"
            value={45.9}
            prefix="TND "
            decimals={1}
            delay={100}
            color="#8b5cf6"
          />
          <MetricsCounter
            label="Growth"
            value={23.5}
            suffix="%"
            decimals={1}
            delay={120}
            color="#ec4899"
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Scene 5: Call to Action
const Scene5CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 80, mass: 1 },
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ transform: `scale(${scale})` }}>
        <CallToAction
          title="Start Transforming Your Data"
          subtitle="Join businesses making smarter decisions with AI-powered analytics"
          buttonText="Explore Dashboard"
          frame={frame}
        />
      </div>

      {/* Logo at bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          opacity: interpolate(frame, [80, 110], [0, 1], { extrapolateRight: "clamp" }),
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 10,
            background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              color: "#ffffff",
              fontSize: 24,
              fontWeight: 800,
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            T
          </span>
        </div>
        <span
          style={{
            color: "#64748b",
            fontSize: 20,
            fontFamily: "Inter, system-ui, sans-serif",
            fontWeight: 500,
          }}
        >
          tarkiba.tn
        </span>
      </div>
    </AbsoluteFill>
  );
};
