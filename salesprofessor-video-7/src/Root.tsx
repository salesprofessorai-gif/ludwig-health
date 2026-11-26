import React from 'react';
import {Composition} from 'remotion';
import {FPS} from './brand';
import {CompanyIntro, TOTAL_SECONDS} from './CompanyIntro';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="CompanyIntro"
    component={CompanyIntro}
    durationInFrames={Math.round(TOTAL_SECONDS * FPS)}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
