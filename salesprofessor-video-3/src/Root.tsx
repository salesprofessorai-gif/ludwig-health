import React from 'react';
import {Composition} from 'remotion';
import {FPS} from './brand';
import {ClaudeUKCopilot, TOTAL_SECONDS} from './ClaudeUKCopilot';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="ClaudeUKCopilot"
    component={ClaudeUKCopilot}
    durationInFrames={Math.round(TOTAL_SECONDS * FPS)}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
