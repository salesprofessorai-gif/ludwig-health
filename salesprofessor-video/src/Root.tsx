import React from 'react';
import {Composition} from 'remotion';
import {FPS} from './brand';
import {TOTAL_SECONDS, WhoShowsUp} from './WhoShowsUp';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="WhoShowsUp"
    component={WhoShowsUp}
    durationInFrames={Math.round(TOTAL_SECONDS * FPS)}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
