import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Intro } from "./components/Intro";
import { Services } from "./components/Services";
import { Stats } from "./components/Stats";
import { CallToAction } from "./components/CallToAction";

export const NovaMarketingVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Intro: frames 0-89 (3 seconds) */}
      <Sequence from={0} durationInFrames={90}>
        <Intro />
      </Sequence>

      {/* Services: frames 70-169 (with overlap transition) */}
      <Sequence from={70} durationInFrames={100}>
        <Services />
      </Sequence>

      {/* Stats: frames 160-239 */}
      <Sequence from={160} durationInFrames={80}>
        <Stats />
      </Sequence>

      {/* Call to Action: frames 230-299 */}
      <Sequence from={230} durationInFrames={70}>
        <CallToAction />
      </Sequence>
    </AbsoluteFill>
  );
};
