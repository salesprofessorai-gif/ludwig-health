import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C, FPS} from './brand';
import {Captions} from './Captions';
import {CaptionShade, CornerLogo, Speaker, speakerScaleFor, useBrandFonts, ZoomKeys} from './Layout';
import {EndCardCZ, MaturityBars, PartnerMessage, ProcessChecklist, SellUseToggle, StartingPoint} from './ScenesCZ';
import {sentenceStart, WORDS, wordStart} from './script';

const f = (s: number) => Math.round(s * FPS);
const rel = (sceneStart: number, at: number) => Math.round((at - sceneStart) * FPS);

export const SPEAKER_END = 43.36;
const HEAD_TOP = 680; // measured in the raw HeyGen export
export const TOTAL_SECONDS = SPEAKER_END + 2.5;

const ZOOM: ZoomKeys = [
  [0, 1],
  [2.0, 1],
  [2.15, 1.12],
  [3.3, 1.12],
  [3.55, 1],
  [24.8, 1],
  [24.93, 1.08],
  [25.6, 1.08],
  [25.85, 1],
  [26.1, 1],
  [26.25, 1.12],
  [27.5, 1.12],
  [27.75, 1],
];

// Scene windows [start, end] in seconds, aligned to the sentences.
const SCN = {
  message: [0, 6.85],
  quote: [6.95, 12.95],
  bars: [13.0, 26.0],
  toggle: [26.05, 32.15],
  checklist: [32.2, 38.55],
  end: [38.6, TOTAL_SECONDS],
} as const;

const Win: React.FC<{w: readonly [number, number]; children: React.ReactNode}> = ({w, children}) => (
  <Sequence from={f(w[0])} durationInFrames={f(w[1]) - f(w[0])}>
    {children}
  </Sequence>
);

export const CustomerZero: React.FC = () => {
  useBrandFonts();
  const s2 = WORDS.filter((w) => w.sentence === 2);
  const quoteWords = s2.slice(s2.findIndex((w) => w.text === 'the'));

  return (
    <AbsoluteFill style={{background: C.ink}}>
      <Sequence durationInFrames={f(SPEAKER_END) + 2}>
        <Speaker zoom={ZOOM} base={speakerScaleFor(HEAD_TOP)} />
        <CaptionShade />
      </Sequence>

      <Win w={SCN.message}>
        <PartnerMessage bodyAt={rel(SCN.message[0], sentenceStart(1))} />
      </Win>
      <Win w={SCN.quote}>
        <StartingPoint words={quoteWords} sceneStart={SCN.quote[0]} />
      </Win>
      <Win w={SCN.bars}>
        <MaturityBars highAt={rel(SCN.bars[0], wordStart(3, '78'))} lowAt={rel(SCN.bars[0], wordStart(4, '12'))} />
      </Win>
      <Win w={SCN.toggle}>
        <SellUseToggle switchAt={rel(SCN.toggle[0], wordStart(5, 'practise'))} warnAt={rel(SCN.toggle[0], wordStart(6, 'credible'))} />
      </Win>
      <Win w={SCN.checklist}>
        <ProcessChecklist
          ticks={[
            rel(SCN.checklist[0], wordStart(8, 'every')),
            rel(SCN.checklist[0], wordStart(9, 'people')),
            rel(SCN.checklist[0], wordStart(9, 'demo')),
          ]}
        />
      </Win>

      <Sequence durationInFrames={f(SCN.end[0])}>
        <CornerLogo />
      </Sequence>
      <Win w={SCN.end}>
        <EndCardCZ />
      </Win>
      <Sequence durationInFrames={f(SPEAKER_END) + f(0.5)}>
        <Captions />
      </Sequence>
    </AbsoluteFill>
  );
};
