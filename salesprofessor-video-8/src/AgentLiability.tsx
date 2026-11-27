import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C, FPS} from './brand';
import {Captions} from './Captions';
import {CaptionShade, CornerLogo, Speaker, speakerScaleFor, useBrandFonts, ZoomKeys} from './Layout';
import {AppliesToYou, BecomeManufacturer, DateRules, FiveQuestions, LiabilityChain, NoContractingAway, NotLegalAdvice, WrongAnswer} from './ScenesPL';
import {EndCardCTA} from './ScenesUK';
import {sentenceStart, wordStart} from './script';

const f = (s: number) => Math.round(s * FPS);
const rel = (sceneStart: number, at: number) => Math.round((at - sceneStart) * FPS);

export const SPEAKER_END = 76.6;
export const TOTAL_SECONDS = SPEAKER_END + 2.5;
const HEAD_TOP = 685;

const punch = (a: number, b: number, s: number): ZoomKeys => [
  [a - 0.15, 1],
  [a, s],
  [b, s],
  [b + 0.25, 1],
];
const ZOOM: ZoomKeys = [[0, 1], ...punch(3.96, 4.44, 1.1), ...punch(27.94, 28.94, 1.1), ...punch(38.76, 39.77, 1.08), ...punch(44.79, 45.74, 1.08), ...punch(66.95, 68.22, 1.08)];

const SCN = {
  wrong: [0, 4.75],
  date: [4.8, 13.05],
  applies: [13.1, 17.8],
  chain: [17.85, 39.85],
  contract: [39.9, 46.3],
  manufacturer: [46.35, 52.75],
  five: [52.8, 66.75],
  legal: [66.8, 71.25],
  end: [71.3, TOTAL_SECONDS],
} as const;

const Win: React.FC<{w: readonly [number, number]; children: React.ReactNode}> = ({w, children}) => (
  <Sequence from={f(w[0])} durationInFrames={f(w[1]) - f(w[0])}>
    {children}
  </Sequence>
);

export const AgentLiability: React.FC = () => {
  useBrandFonts();
  const c0 = SCN.chain[0];
  return (
    <AbsoluteFill style={{background: C.ink}}>
      <Sequence durationInFrames={f(SPEAKER_END) + 2}>
        <Speaker zoom={ZOOM} base={speakerScaleFor(HEAD_TOP)} />
        <CaptionShade />
      </Sequence>

      <Win w={SCN.wrong}>
        <WrongAnswer whoAt={rel(0, wordStart(0, 'who'))} />
      </Win>
      <Win w={SCN.date}>
        <DateRules
          newAt={rel(SCN.date[0], wordStart(1, 'new'))}
          coverAt={rel(SCN.date[0], wordStart(1, 'cover'))}
          inclAt={rel(SCN.date[0], wordStart(1, 'including'))}
          placedAt={rel(SCN.date[0], wordStart(1, 'placed'))}
        />
      </Win>
      <Win w={SCN.applies}>
        <AppliesToYou thatAt={rel(SCN.applies[0], wordStart(2, 'that'))} />
      </Win>
      <Win w={SCN.chain}>
        <LiabilityChain
          nodeAt={[4, 5, 6, 7].map((i) => rel(c0, sentenceStart(i))).concat(rel(c0, wordStart(8, 'customer')))}
          wrongAt={rel(c0, wordStart(8, 'wrong'))}
          notTopAt={rel(c0, sentenceStart(9))}
          landAt={rel(c0, sentenceStart(10))}
          warrantyAt={rel(c0, wordStart(11, 'warranty'))}
          indemnityAt={rel(c0, wordStart(11, 'indemnity'))}
          capAt={rel(c0, wordStart(11, 'liability'))}
          stopAt={rel(c0, wordStart(12, 'the'))}
        />
      </Win>
      <Win w={SCN.contract}>
        <NoContractingAway cannotAt={rel(SCN.contract[0], wordStart(14, 'cannot'))} />
      </Win>
      <Win w={SCN.manufacturer}>
        <BecomeManufacturer modAt={rel(SCN.manufacturer[0], wordStart(15, 'substantially'))} roleAt={rel(SCN.manufacturer[0], wordStart(15, 'treated'))} />
      </Win>
      <Win w={SCN.five}>
        <FiveQuestions at={[17, 18, 19, 20, 21].map((i) => rel(SCN.five[0], sentenceStart(i)))} />
      </Win>
      <Win w={SCN.legal}>
        <NotLegalAdvice lawyerAt={rel(SCN.legal[0], sentenceStart(23))} />
      </Win>

      <Sequence durationInFrames={f(SCN.end[0])}>
        <CornerLogo />
      </Sequence>
      <Win w={SCN.end}>
        <EndCardCTA
          headline={
            <>
              Who carries
              <br />
              the risk in
              <br />
              your chain?
            </>
          }
          sub="Free checklist: 5 questions before you sell an AI agent."
          cta="Comment AI"
        />
      </Win>
      <Sequence durationInFrames={f(SPEAKER_END) + f(0.5)}>
        <Captions />
      </Sequence>
    </AbsoluteFill>
  );
};
