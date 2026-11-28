import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C, FPS} from './brand';
import {Captions} from './Captions';
import {CaptionShade, CornerLogo, Speaker, speakerScaleFor, useBrandFonts, ZoomKeys} from './Layout';
import {DigitalPhysical, KMFeatures, LorenzQuote, StaffWorkload, TheyBuy, USAWorkflow} from './ScenesKM';
import {EndCardCTA} from './ScenesUK';
import {sentenceStart, WORDS, wordStart} from './script';

const f = (s: number) => Math.round(s * FPS);
const rel = (sceneStart: number, at: number) => Math.round((at - sceneStart) * FPS);

export const SPEAKER_END = 36.96;
export const TOTAL_SECONDS = SPEAKER_END + 2.5;
const HEAD_TOP = 681;

const punch = (a: number, b: number, s: number): ZoomKeys => [
  [a - 0.15, 1],
  [a, s],
  [b, s],
  [b + 0.25, 1],
];
const ZOOM: ZoomKeys = [[0, 1], ...punch(9.62, 10.6, 1.08), ...punch(19.87, 20.84, 1.1), ...punch(25.95, 28.65, 1.1), ...punch(33.06, 34.04, 1.08)];

const SCN = {
  usa: [0, 8.0],
  km: [8.05, 15.25],
  staff: [15.3, 21.1],
  quote: [21.15, 25.85],
  buy: [25.9, 28.95],
  digital: [29.0, 34.3],
  end: [34.35, TOTAL_SECONDS],
} as const;

const Win: React.FC<{w: readonly [number, number]; children: React.ReactNode}> = ({w, children}) => (
  <Sequence from={f(w[0])} durationInFrames={f(w[1]) - f(w[0])}>
    {children}
  </Sequence>
);

export const PrintRobots: React.FC = () => {
  useBrandFonts();
  const s3 = WORDS.filter((w) => w.sentence === 3);
  const quoteWords = s3.slice(s3.findIndex((w) => w.text === 'customers'));
  return (
    <AbsoluteFill style={{background: C.ink}}>
      <Sequence durationInFrames={f(SPEAKER_END) + 2}>
        <Speaker zoom={ZOOM} base={speakerScaleFor(HEAD_TOP)} />
        <CaptionShade />
      </Sequence>

      <Win w={SCN.usa}>
        <USAWorkflow at={[rel(0, wordStart(0, 'refill')), rel(0, wordStart(0, 'collect')), rel(0, wordStart(0, 'ready'))]} />
      </Win>
      <Win w={SCN.km}>
        <KMFeatures fifteenAt={rel(SCN.km[0], wordStart(1, '15'))} workingAt={rel(SCN.km[0], wordStart(1, 'working'))} fromAt={rel(SCN.km[0], wordStart(1, 'from'))} />
      </Win>
      <Win w={SCN.staff}>
        <StaffWorkload ifAt={rel(SCN.staff[0], wordStart(2, 'if'))} reduceAt={rel(SCN.staff[0], wordStart(2, 'reduce'))} goodAt={rel(SCN.staff[0], wordStart(2, 'good'))} />
      </Win>
      <Win w={SCN.quote}>
        <LorenzQuote words={quoteWords} sceneStart={SCN.quote[0]} />
      </Win>
      <Win w={SCN.buy}>
        <TheyBuy at={[rel(SCN.buy[0], wordStart(4, 'uptime')), rel(SCN.buy[0], wordStart(4, 'consistency')), rel(SCN.buy[0], wordStart(4, 'productivity'))]} />
      </Win>
      <Win w={SCN.digital}>
        <DigitalPhysical digitalAt={rel(SCN.digital[0], wordStart(5, 'digital'))} physicalAt={rel(SCN.digital[0], wordStart(5, 'physical'))} />
      </Win>

      <Sequence durationInFrames={f(SCN.quote[0])}>
        <CornerLogo />
      </Sequence>
      <Sequence from={f(SCN.quote[1])} durationInFrames={f(SCN.end[0]) - f(SCN.quote[1])}>
        <CornerLogo />
      </Sequence>
      <Win w={SCN.end}>
        <EndCardCTA
          headline={
            <>
              AI + robotics
              <br />
              add value.
            </>
          }
          sub="Comment below and I'll send you the link."
          cta="Comment ROBOT"
        />
      </Win>
      <Sequence durationInFrames={f(SPEAKER_END) + f(0.5)}>
        <Captions />
      </Sequence>
    </AbsoluteFill>
  );
};
