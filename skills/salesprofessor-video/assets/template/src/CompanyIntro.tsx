import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C, FPS} from './brand';
import {Captions} from './Captions';
import {CaptionShade, CornerLogo, Speaker, speakerScaleFor, useBrandFonts, ZoomKeys} from './Layout';
import {EndCardBook, EngineStalls, LogoIntro, ThirtyYears, TodayList, TomorrowManaged, TwoSides, WhereStall} from './ScenesSP';
import {sentenceStart, wordStart} from './script';

const f = (s: number) => Math.round(s * FPS);
const rel = (sceneStart: number, at: number) => Math.round((at - sceneStart) * FPS);

export const SPEAKER_END = 35.84;
export const TOTAL_SECONDS = SPEAKER_END + 2.5;
const HEAD_TOP = 681;

const punch = (a: number, b: number, s: number): ZoomKeys => [
  [a - 0.15, 1],
  [a, s],
  [b, s],
  [b + 0.25, 1],
];
const ZOOM: ZoomKeys = [[0, 1], ...punch(9.84, 11.83, 1.1), ...punch(26.57, 27.82, 1.12), ...punch(28.3, 29.87, 1.08)];

const SCN = {
  intro: [0, 3.15],
  engine: [3.2, 9.75],
  sides: [9.8, 12.25],
  today: [12.3, 15.7],
  tomorrow: [15.75, 22.3],
  years: [22.35, 28.1],
  stall: [28.15, 30.25],
  end: [30.3, TOTAL_SECONDS],
} as const;

const Win: React.FC<{w: readonly [number, number]; children: React.ReactNode}> = ({w, children}) => (
  <Sequence from={f(w[0])} durationInFrames={f(w[1]) - f(w[0])}>
    {children}
  </Sequence>
);

export const CompanyIntro: React.FC = () => {
  useBrandFonts();
  return (
    <AbsoluteFill style={{background: C.ink}}>
      <Sequence durationInFrames={f(SPEAKER_END) + 2}>
        <Speaker zoom={ZOOM} base={speakerScaleFor(HEAD_TOP)} />
        <CaptionShade />
      </Sequence>

      <Win w={SCN.intro}>
        <LogoIntro />
      </Win>
      <Win w={SCN.engine}>
        <EngineStalls engineAt={rel(SCN.engine[0], sentenceStart(2))} busyAt={rel(SCN.engine[0], sentenceStart(3))} leftAt={rel(SCN.engine[0], wordStart(3, 'left'))} />
      </Win>
      <Win w={SCN.sides}>
        <TwoSides oneAt={rel(SCN.sides[0], wordStart(4, 'one'))} />
      </Win>
      <Win w={SCN.today}>
        <TodayList
          ticks={[rel(SCN.today[0], wordStart(5, 'prospecting')), rel(SCN.today[0], wordStart(5, 'cold')), rel(SCN.today[0], wordStart(5, 'followup')), rel(SCN.today[0], wordStart(5, 'coaching'))]}
        />
      </Win>
      <Win w={SCN.tomorrow}>
        <TomorrowManaged
          managedAt={rel(SCN.tomorrow[0], wordStart(6, 'managed'))}
          steps={[rel(SCN.tomorrow[0], wordStart(6, 'position')), rel(SCN.tomorrow[0], wordStart(6, 'price')), rel(SCN.tomorrow[0], wordStart(6, 'sell'))]}
        />
      </Win>
      <Win w={SCN.years}>
        <ThirtyYears
          yearsAt={rel(SCN.years[0], wordStart(7, '30'))}
          chipsAt={[rel(SCN.years[0], wordStart(7, 'print')), rel(SCN.years[0], wordStart(7, 'print') + 0.45), rel(SCN.years[0], wordStart(7, 'workplace'))]}
          handsAt={rel(SCN.years[0], sentenceStart(8))}
          notAt={rel(SCN.years[0], wordStart(8, 'not'))}
        />
      </Win>
      <Win w={SCN.stall}>
        <WhereStall />
      </Win>

      <Sequence from={f(SCN.intro[1])} durationInFrames={f(SCN.end[0]) - f(SCN.intro[1])}>
        <CornerLogo />
      </Sequence>
      <Win w={SCN.end}>
        <EndCardBook />
      </Win>
      <Sequence durationInFrames={f(SPEAKER_END) + f(0.5)}>
        <Captions />
      </Sequence>
    </AbsoluteFill>
  );
};
