import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C, FPS} from './brand';
import {Captions} from './Captions';
import {CaptionShade, CornerLogo, Speaker, speakerScaleFor, useBrandFonts, ZoomKeys} from './Layout';
import {BackflipSLA, NewsTicker, NovemberQuestion, OctoberDistributors, TrillionValue} from './ScenesPS';
import {EndCardCTA} from './ScenesUK';
import {sentenceStart, wordStart} from './script';

const f = (s: number) => Math.round(s * FPS);
const rel = (sceneStart: number, at: number) => Math.round((at - sceneStart) * FPS);

export const SPEAKER_END = 43.08;
export const TOTAL_SECONDS = SPEAKER_END + 2.5;
const HEAD_TOP = 693;

const punch = (a: number, b: number, s: number): ZoomKeys => [
  [a - 0.15, 1],
  [a, s],
  [b, s],
  [b + 0.25, 1],
];
const ZOOM: ZoomKeys = [[0, 1], ...punch(6.83, 9.3, 1.1), ...punch(33.65, 35.5, 1.06), ...punch(37.65, 38.63, 1.1)];

const SCN = {
  oct: [0, 4.3],
  nov: [4.35, 9.6],
  value: [9.65, 21.45],
  news: [21.5, 33.45],
  sla: [33.5, 38.95],
  end: [39.0, TOTAL_SECONDS],
} as const;

const Win: React.FC<{w: readonly [number, number]; children: React.ReactNode}> = ({w, children}) => (
  <Sequence from={f(w[0])} durationInFrames={f(w[1]) - f(w[0])}>
    {children}
  </Sequence>
);

export const PostSale: React.FC = () => {
  useBrandFonts();
  return (
    <AbsoluteFill style={{background: C.ink}}>
      <Sequence durationInFrames={f(SPEAKER_END) + 2}>
        <Speaker zoom={ZOOM} base={speakerScaleFor(HEAD_TOP)} />
        <CaptionShade />
      </Sequence>

      <Win w={SCN.oct}>
        <OctoberDistributors robotAt={rel(0, wordStart(0, 'robot'))} />
      </Win>
      <Win w={SCN.nov}>
        <NovemberQuestion
          questionAt={rel(SCN.nov[0], wordStart(1, 'question'))}
          whoAt={rel(SCN.nov[0], wordStart(1, 'who'))}
          onceAt={rel(SCN.nov[0], wordStart(1, 'once'))}
        />
      </Win>
      <Win w={SCN.value}>
        <TrillionValue
          physicalAt={rel(SCN.value[0], wordStart(2, 'physical'))}
          byAt={rel(SCN.value[0], wordStart(2, 'by'))}
          withAt={rel(SCN.value[0], wordStart(2, 'with'))}
          hardwareAt={rel(SCN.value[0], wordStart(2, 'hardware'))}
        />
      </Win>
      <Win w={SCN.news}>
        <NewsTicker at={[rel(SCN.news[0], wordStart(3, 'volvo')), rel(SCN.news[0], wordStart(3, 'pudu')), rel(SCN.news[0], wordStart(3, 'and'))]} />
      </Win>
      <Win w={SCN.sla}>
        <BackflipSLA waitAt={rel(SCN.sla[0], sentenceStart(5))} breakAt={rel(SCN.sla[0], wordStart(5, 'breaks'))} />
      </Win>

      <Sequence durationInFrames={f(SCN.end[0])}>
        <CornerLogo />
      </Sequence>
      <Win w={SCN.end}>
        <EndCardCTA
          headline={
            <>
              Which part of
              <br />
              post-sale service
              <br />
              will you keep?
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
