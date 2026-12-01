import React from "react";
import { Composition } from "remotion";
import { PomodoroVideo } from "./video";

export const RemotionRoot: React.FC = () => (
  <>
    <style>{'@import url("https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&display=swap");'}</style>
    <Composition
      id="PomodoroVideo"
      component={PomodoroVideo}
      durationInFrames={1650}
      fps={30}
      width={720}
      height={1280}
    />
  </>
);
