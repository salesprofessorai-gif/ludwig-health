import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C, FPS} from './brand';
import {Captions} from './Captions';
import {CaptionShade, CornerLogo, Speaker, speakerScaleFor, useBrandFonts, ZoomKeys} from './Layout';
import {EndCardPartner, FirstSecond, FivePercent, FourQuestions, HookStat, OutcomeList, ToolFirstChat, WorkflowScan} from './ScenesBV';
import {sentenceStart, wordStart} from './script';

const f = (s: number) => Math.round(s * FPS);
const rel = (sceneStart: number, at: number) => Math.round((at - sceneStart) * FPS);

export const SPEAKER_END = 54.0;
export const TOTAL_SECONDS = SPEAKER_END + 2.5;
const HEAD_TOP = 680; // measured in the raw HeyGen export (720p, normalised to 1080x1920)

const ZOOM: ZoomKeys = [
  [0, 1],
  [4.75, 1],
  [4.9, 1.1],
  [6.3, 1.1],
  [6.55, 1],
  [24.1, 1],
  [24.25, 1.1],
  [24.9, 1.1],
  [25.15, 1],
  [38.9, 1],
  [39.05, 1.07],
  [41.3, 1.07],
  [41.55, 1],
];

const SCN = {
  hook: [0, 6.45],
  five: [6.5, 11.1],
  chat: [11.15, 17.95],
  scan: [18.0, 21.65],
  questions: [21.7, 27.4],
  outcomes: [27.45, 38.8],
  firstSecond: [38.85, 45.35],
  end: [45.4, TOTAL_SECONDS],
} as const;

const Win: React.FC<{w: readonly [number, number]; children: React.ReactNode}> = ({w, children}) => (
  <Sequence from={f(w[0])} durationInFrames={f(w[1]) - f(w[0])}>
    {children}
  </Sequence>
);

export const AssessmentFirst: React.FC = () => {
  useBrandFonts();
  return (
    <AbsoluteFill style={{background: C.ink}}>
      <Sequence durationInFrames={f(SPEAKER_END) + 2}>
        <Speaker zoom={ZOOM} base={speakerScaleFor(HEAD_TOP)} />
        <CaptionShade />
      </Sequence>

      <Win w={SCN.hook}>
        <HookStat />
      </Win>
      <Win w={SCN.five}>
        <FivePercent elseAt={rel(SCN.five[0], sentenceStart(4))} />
      </Win>
      <Win w={SCN.chat}>
        <ToolFirstChat typeAt={rel(SCN.chat[0], wordStart(6, 'customer'))} replyAt={rel(SCN.chat[0], wordStart(6, 'you'))} />
      </Win>
      <Win w={SCN.scan}>
        <WorkflowScan stuckAt={rel(SCN.scan[0], wordStart(8, 'stuck'))} />
      </Win>
      <Win w={SCN.questions}>
        <FourQuestions at={[0, rel(SCN.questions[0], sentenceStart(9)), rel(SCN.questions[0], sentenceStart(10)), rel(SCN.questions[0], sentenceStart(11))]} />
      </Win>
      <Win w={SCN.outcomes}>
        <OutcomeList
          ticks={[
            rel(SCN.outcomes[0], wordStart(12, 'businessoutcome')),
            rel(SCN.outcomes[0], sentenceStart(13)),
            rel(SCN.outcomes[0], sentenceStart(14)),
            rel(SCN.outcomes[0], wordStart(15, 'honest')),
          ]}
        />
      </Win>
      <Win w={SCN.firstSecond}>
        <FirstSecond secondAt={rel(SCN.firstSecond[0], wordStart(16, 'implementation'))} sideAt={rel(SCN.firstSecond[0], wordStart(17, 'right'))} />
      </Win>

      <Sequence durationInFrames={f(SCN.end[0])}>
        <CornerLogo />
      </Sequence>
      <Win w={SCN.end}>
        <EndCardPartner
          headline={
            <>
              Sell smarter.
              <br />
              Grow faster.
            </>
          }
          sub="AI assessments for European MSPs"
          cta="Link below"
          partner="In partnership with Bizvantage.ai"
        />
      </Win>
      <Sequence durationInFrames={f(SPEAKER_END) + f(0.5)}>
        <Captions />
      </Sequence>
    </AbsoluteFill>
  );
};
