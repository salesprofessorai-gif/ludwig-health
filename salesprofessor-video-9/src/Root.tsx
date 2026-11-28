import React from 'react';
import {Composition} from 'remotion';
import {FPS} from './brand';
import {AIQuality, TOTAL_SECONDS} from './AIQuality';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="AIQuality"
    component={AIQuality}
    durationInFrames={Math.round(TOTAL_SECONDS * FPS)}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
