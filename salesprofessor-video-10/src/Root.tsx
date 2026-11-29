import React from 'react';
import {Composition} from 'remotion';
import {FPS} from './brand';
import {PostSale, TOTAL_SECONDS} from './PostSale';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="PostSale"
    component={PostSale}
    durationInFrames={Math.round(TOTAL_SECONDS * FPS)}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
