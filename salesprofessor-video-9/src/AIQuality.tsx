import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C, FPS} from './brand';
import {Captions} from './Captions';
import {CaptionShade, CornerLogo, Speaker, speakerScaleFor, useBrandFonts, ZoomKeys} from './Layout';
import {AIWritesCode, FortyPercent, MSPOpportunity, QualityGap, ShipPipeline, WhoDecides} from './ScenesQA';
import {EndCardCTA} from './ScenesUK';
import {sentenceStart, wordStart} from './script';

const f = (s: number) => Math.round(s * FPS);
const rel = (sceneStart: number, at: number) => Math.round((at - sceneStart) * FPS);

export const SPEAKER_END = 44.12;
export const TOTAL_SECONDS = SPEAKER_END + 2.5;
const HEAD_TOP = 682;

const punch = (a: number, b: number, s: number): ZoomKeys => [
  [a - 0.15, 1],
  [a, s],
  [b, s],
  [b + 0.25, 1],
];
const ZOOM: ZoomKeys = [[0, 1], ...punch(3.08, 4.37, 1.1), ...punch(22.04, 24.14, 1.1), ...punch(37.05, 38.99, 1.08)];

const SCN = {
  hook: [0, 4.7],
  ship: [4.75, 14.75],
  forty: [14.8, 21.25],
  gap: [21.3, 29.05],
  decides: [29.1, 33.3],
  msp: [33.35, 40.5],
  end: [40.55, TOTAL_SECONDS],
} as const;

const Win: React.FC<{w: readonly [number, number]; children: React.ReactNode}> = ({w, children}) => (
  <Sequence from={f(w[0])} durationInFrames={f(w[1]) - f(w[0])}>
    {children}
  </Sequence>
);

export const AIQuality: React.FC = () => {
  useBrandFonts();
  return (
    <AbsoluteFill style={{background: C.ink}}>
      <Sequence durationInFrames={f(SPEAKER_END) + 2}>
        <Speaker zoom={ZOOM} base={speakerScaleFor(HEAD_TOP)} />
        <CaptionShade />
      </Sequence>

      <Win w={SCN.hook}>
        <AIWritesCode whoAt={rel(0, wordStart(0, 'who'))} />
      </Win>
      <Win w={SCN.ship}>
        <ShipPipeline
          launchAt={rel(SCN.ship[0], wordStart(1, 'anthropic'))}
          at={[rel(SCN.ship[0], wordStart(1, 'agents')), rel(SCN.ship[0], wordStart(1, 'fix')), rel(SCN.ship[0], wordStart(1, 'approve'))]}
          policyAt={rel(SCN.ship[0], wordStart(1, 'where'))}
        />
      </Win>
      <Win w={SCN.forty}>
        <FortyPercent devAt={rel(SCN.forty[0], wordStart(2, 'developers'))} />
      </Win>
      <Win w={SCN.gap}>
        <QualityGap missAt={rel(SCN.gap[0], wordStart(4, 'it'))} securityAt={rel(SCN.gap[0], wordStart(4, 'security'))} />
      </Win>
      <Win w={SCN.decides}>
        <WhoDecides answersAt={rel(SCN.decides[0], wordStart(5, 'and'))} wrongAt={rel(SCN.decides[0], wordStart(5, 'when'))} />
      </Win>
      <Win w={SCN.msp}>
        <MSPOpportunity mayAt={rel(SCN.msp[0], wordStart(6, 'may'))} butAt={rel(SCN.msp[0], wordStart(6, 'but'))} />
      </Win>

      <Sequence durationInFrames={f(SCN.end[0])}>
        <CornerLogo />
      </Sequence>
      <Win w={SCN.end}>
        <EndCardCTA
          headline={
            <>
              Who manages
              <br />
              that quality
              <br />
              today?
            </>
          }
          cta="Comment below"
        />
      </Win>
      <Sequence durationInFrames={f(SPEAKER_END) + f(0.5)}>
        <Captions />
      </Sequence>
    </AbsoluteFill>
  );
};
