import React from "react";
import { Composition } from "remotion";
import { PomodoroVideo } from "./video";
export const RemotionRoot: React.FC = () => (
  <Composition id="PomodoroVideo" component={PomodoroVideo} durationInFrames={1800} fps={30} width={1920} height={1080} />
);