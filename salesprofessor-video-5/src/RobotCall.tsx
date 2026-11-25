import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C, FPS} from './brand';
import {Captions} from './Captions';
import {CaptionShade, CornerLogo, Speaker, speakerScaleFor, useBrandFonts, ZoomKeys} from './Layout';
import {Ambassador, BundleContract, CostRevenue, EndCardRobot, MarketLines, SkillsToRobotics, TimingMatters, WhoGetsTheCall, YearsDecades} from './ScenesRB';
import {sentenceStart, wordStart} from './script';

const f = (s: number) => Math.round(s * FPS);
const rel = (sceneStart: number, at: number) => Math.round((at - sceneStart) * FPS);

export const SPEAKER_END = 50.5;
export const TOTAL_SECONDS = SPEAKER_END + 2.5;
const HEAD_TOP = 681;

const punch = (a: number, b: number, s: number): ZoomKeys => [
  [a - 0.15, 1],
  [a, s],
  [b, s],
  [b + 0.25, 1],
];
const ZOOM: ZoomKeys = [
  [0, 1],
  ...punch(3.6, 5.15, 1.12),
  ...punch(11.6, 13.05, 1.08),
  ...punch(20.08, 21.4, 1.08),
  ...punch(25.55, 27.14, 1.08),
  ...punch(36.6, 38.26, 1.08),
];

const SCN = {
  call: [0, 5.35],
  ambassador: [5.4, 9.85],
  timing: [9.9, 13.2],
  market: [13.25, 22.5],
  years: [22.55, 27.4],
  skills: [27.45, 34.3],
  bundle: [34.35, 38.5],
  cost: [38.55, 44.3],
  end: [44.35, TOTAL_SECONDS],
} as const;

const Win: React.FC<{w: readonly [number, number]; children: React.ReactNode}> = ({w, children}) => (
  <Sequence from={f(w[0])} durationInFrames={f(w[1]) - f(w[0])}>
    {children}
  </Sequence>
);

export const RobotCall: React.FC = () => {
  useBrandFonts();
  return (
    <AbsoluteFill style={{background: C.ink}}>
      <Sequence durationInFrames={f(SPEAKER_END) + 2}>
        <Speaker zoom={ZOOM} base={speakerScaleFor(HEAD_TOP)} />
        <CaptionShade />
      </Sequence>

      <Win w={SCN.call}>
        <WhoGetsTheCall robotAt={rel(0, sentenceStart(1))} questionAt={rel(0, wordStart(1, 'who'))} />
      </Win>
      <Win w={SCN.ambassador}>
        <Ambassador />
      </Win>
      <Win w={SCN.timing}>
        <TimingMatters timingAt={rel(SCN.timing[0], wordStart(3, 'timing'))} />
      </Win>
      <Win w={SCN.market}>
        <MarketLines robotsAt={rel(SCN.market[0], sentenceStart(5))} grewAt={rel(SCN.market[0], wordStart(5, 'grew'))} />
      </Win>
      <Win w={SCN.years}>
        <YearsDecades yearsAt={rel(SCN.years[0], wordStart(6, 'years'))} decadesAt={rel(SCN.years[0], wordStart(6, 'decades'))} />
      </Win>
      <Win w={SCN.skills}>
        <SkillsToRobotics
          ticks={[rel(SCN.skills[0], wordStart(7, 'fleets')), rel(SCN.skills[0], wordStart(7, 'engineers')), rel(SCN.skills[0], wordStart(7, 'uptime'))]}
          mergeAt={rel(SCN.skills[0], wordStart(8, 'bring'))}
        />
      </Win>
      <Win w={SCN.bundle}>
        <BundleContract at={[rel(SCN.bundle[0], wordStart(9, 'robot')), rel(SCN.bundle[0], wordStart(9, 'monitoring')), rel(SCN.bundle[0], wordStart(9, 'maintenance'))]} />
      </Win>
      <Win w={SCN.cost}>
        <CostRevenue revenueAt={rel(SCN.cost[0], sentenceStart(11))} />
      </Win>

      <Sequence durationInFrames={f(SCN.ambassador[0])}>
        <CornerLogo />
      </Sequence>
      <Sequence from={f(SCN.ambassador[1])} durationInFrames={f(SCN.end[0]) - f(SCN.ambassador[1])}>
        <CornerLogo />
      </Sequence>
      <Win w={SCN.end}>
        <EndCardRobot />
      </Win>
      <Sequence durationInFrames={f(SPEAKER_END) + f(0.5)}>
        <Captions />
      </Sequence>
    </AbsoluteFill>
  );
};
