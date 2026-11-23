import React from 'react';
import {Composition} from 'remotion';
import {FPS} from './brand';
import {RobotCall, TOTAL_SECONDS} from './RobotCall';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="RobotCall"
    component={RobotCall}
    durationInFrames={Math.round(TOTAL_SECONDS * FPS)}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
