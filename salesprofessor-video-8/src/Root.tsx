import React from 'react';
import {Composition} from 'remotion';
import {FPS} from './brand';
import {AgentLiability, TOTAL_SECONDS} from './AgentLiability';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="AgentLiability"
    component={AgentLiability}
    durationInFrames={Math.round(TOTAL_SECONDS * FPS)}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
