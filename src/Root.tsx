import React from "react";
import { Composition } from "remotion";
import { NovaMarketingVideo } from "./NovaMarketingVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="NovaMarketing"
        component={NovaMarketingVideo}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
