import { Composition } from "remotion";
import { TarkibaShowcase } from "./compositions/TarkibaShowcase";

// Video dimensions and settings
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const VIDEO_FPS = 60; // Higher FPS for smoother animations

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Main Showcase Video - 45 seconds at 60fps for smooth motion */}
      <Composition
        id="TarkibaShowcase"
        component={TarkibaShowcase}
        durationInFrames={45 * VIDEO_FPS}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{}}
      />

      {/* Short Hero Loop - 15 seconds */}
      <Composition
        id="HeroLoop"
        component={TarkibaShowcase}
        durationInFrames={15 * VIDEO_FPS}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{}}
      />

      {/* Social Media Square - 30 seconds */}
      <Composition
        id="SocialSquare"
        component={TarkibaShowcase}
        durationInFrames={30 * VIDEO_FPS}
        fps={VIDEO_FPS}
        width={1080}
        height={1080}
        defaultProps={{}}
      />
    </>
  );
};
