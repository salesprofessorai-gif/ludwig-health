import React from 'react';
import {Composition} from 'remotion';
import {FPS} from './brand';
import {PrintRobots, TOTAL_SECONDS} from './PrintRobots';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="PrintRobots"
    component={PrintRobots}
    durationInFrames={Math.round(TOTAL_SECONDS * FPS)}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
