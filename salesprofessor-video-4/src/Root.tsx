import React from 'react';
import {Composition} from 'remotion';
import {FPS} from './brand';
import {AssessmentFirst, TOTAL_SECONDS} from './AssessmentFirst';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="AssessmentFirst"
    component={AssessmentFirst}
    durationInFrames={Math.round(TOTAL_SECONDS * FPS)}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
