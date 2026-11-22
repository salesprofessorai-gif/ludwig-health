import React from 'react';
import {Composition} from 'remotion';
import {FPS} from './brand';
import {CustomerZero, TOTAL_SECONDS} from './CustomerZero';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="CustomerZero"
    component={CustomerZero}
    durationInFrames={Math.round(TOTAL_SECONDS * FPS)}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
