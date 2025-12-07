import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
  Img,
  staticFile,
} from "remotion";

// Reusable animation components
import { AnimatedText } from "../components/AnimatedText";
import { FadeIn } from "../components/FadeIn";
import { SlideIn } from "../components/SlideIn";
import { GradientBackground } from "../components/GradientBackground";
import { LogoAnimation } from "../components/LogoAnimation";
import { FeatureCard } from "../components/FeatureCard";
import { ChartAnimation } from "../components/ChartAnimation";

interface LandingVideoProps {
  title: string;
  subtitle: string;
}

export const LandingVideo: React.FC<LandingVideoProps> = ({
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill>
      {/* Background */}
      <GradientBackground />

      {/* Scene 1: Logo & Title (0-5 seconds) */}
      <Sequence from={0} durationInFrames={5 * fps}>
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <LogoAnimation />
          <AnimatedText
            text={title}
            fontSize={80}
            delay={30}
            color="#ffffff"
            fontWeight={700}
          />
          <AnimatedText
            text={subtitle}
            fontSize={32}
            delay={60}
            color="rgba(255,255,255,0.8)"
            fontWeight={400}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Scene 2: Features Overview (5-15 seconds) */}
      <Sequence from={5 * fps} durationInFrames={10 * fps}>
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 100,
          }}
        >
          <FadeIn delay={0}>
            <h2
              style={{
                color: "#ffffff",
                fontSize: 48,
                fontWeight: 600,
                marginBottom: 60,
                textAlign: "center",
              }}
            >
              Powerful Analytics Features
            </h2>
          </FadeIn>

          <div
            style={{
              display: "flex",
              gap: 40,
              justifyContent: "center",
            }}
          >
            <SlideIn direction="left" delay={15}>
              <FeatureCard
                icon="chart"
                title="Sales Analytics"
                description="Real-time dashboard with comprehensive metrics"
                color="#3b82f6"
              />
            </SlideIn>

            <SlideIn direction="up" delay={30}>
              <FeatureCard
                icon="forecast"
                title="AI Forecasting"
                description="Predict future sales with ML models"
                color="#8b5cf6"
              />
            </SlideIn>

            <SlideIn direction="right" delay={45}>
              <FeatureCard
                icon="insights"
                title="Smart Insights"
                description="Automated business recommendations"
                color="#10b981"
              />
            </SlideIn>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Scene 3: Chart Animation (15-25 seconds) */}
      <Sequence from={15 * fps} durationInFrames={10 * fps}>
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 80,
          }}
        >
          <FadeIn delay={0}>
            <h2
              style={{
                color: "#ffffff",
                fontSize: 42,
                fontWeight: 600,
                marginBottom: 40,
              }}
            >
              Visualize Your Data
            </h2>
          </FadeIn>

          <ChartAnimation />
        </AbsoluteFill>
      </Sequence>

      {/* Scene 4: Call to Action (25-30 seconds) */}
      <Sequence from={25 * fps} durationInFrames={5 * fps}>
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FadeIn delay={0}>
            <div
              style={{
                background: "rgba(255,255,255,0.1)",
                backdropFilter: "blur(20px)",
                borderRadius: 24,
                padding: "60px 100px",
                textAlign: "center",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <h2
                style={{
                  color: "#ffffff",
                  fontSize: 56,
                  fontWeight: 700,
                  marginBottom: 20,
                }}
              >
                Start Analyzing Today
              </h2>
              <p
                style={{
                  color: "rgba(255,255,255,0.8)",
                  fontSize: 24,
                  marginBottom: 40,
                }}
              >
                Transform your sales data into actionable insights
              </p>
              <div
                style={{
                  background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                  color: "#ffffff",
                  fontSize: 24,
                  fontWeight: 600,
                  padding: "20px 60px",
                  borderRadius: 12,
                  display: "inline-block",
                }}
              >
                Explore Dashboard
              </div>
            </div>
          </FadeIn>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
