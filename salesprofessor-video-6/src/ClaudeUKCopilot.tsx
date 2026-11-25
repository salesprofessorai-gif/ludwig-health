import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C, FPS} from './brand';
import {Captions} from './Captions';
import {CaptionShade, CornerLogo, Speaker, speakerScaleFor, useBrandFonts, ZoomKeys} from './Layout';
import {
  AdminNotice,
  CalendarToggle,
  EndCardCTA,
  PhoneNotification,
  RegionChips,
  SettingsPanel,
  TrainChecklist,
  WhoTells,
} from './ScenesUK';
import {wordStart} from './script';

const f = (s: number) => Math.round(s * FPS);
const rel = (sceneStart: number, at: number) => Math.round((at - sceneStart) * FPS);

export const SPEAKER_END = 37.28;
export const TOTAL_SECONDS = SPEAKER_END + 2.5;
const HEAD_TOP = 685; // measured in the raw HeyGen export

const ZOOM: ZoomKeys = [
  [0, 1],
  [5.05, 1],
  [5.2, 1.12],
  [5.85, 1.12],
  [6.1, 1],
  [30.0, 1],
  [30.15, 1.1],
  [31.15, 1.1],
  [31.4, 1],
];

const SCN = {
  calendar: [0, 6.2],
  notice: [6.25, 10.95],
  regions: [11.0, 16.3],
  settings: [16.35, 22.65],
  question: [22.7, 24.3],
  phone: [24.3, 29.95],
  train: [30.0, 34.65],
  end: [34.7, TOTAL_SECONDS],
} as const;

const Win: React.FC<{w: readonly [number, number]; children: React.ReactNode}> = ({w, children}) => (
  <Sequence from={f(w[0])} durationInFrames={f(w[1]) - f(w[0])}>
    {children}
  </Sequence>
);

export const ClaudeUKCopilot: React.FC = () => {
  useBrandFonts();
  return (
    <AbsoluteFill style={{background: C.ink}}>
      <Sequence durationInFrames={f(SPEAKER_END) + 2}>
        <Speaker zoom={ZOOM} base={speakerScaleFor(HEAD_TOP)} />
        <CaptionShade />
      </Sequence>

      <Win w={SCN.calendar}>
        <CalendarToggle onAt={rel(SCN.calendar[0], wordStart(1, 'default'))} />
      </Win>
      <Win w={SCN.notice}>
        <AdminNotice flipAt={rel(SCN.notice[0], wordStart(2, 'enabled'))} />
      </Win>
      <Win w={SCN.regions}>
        <RegionChips
          euAt={rel(SCN.regions[0], wordStart(3, 'european'))}
          eftaAt={rel(SCN.regions[0], wordStart(3, 'efta'))}
          dateAt={rel(SCN.regions[0], wordStart(3, 'same'))}
        />
      </Win>
      <Win w={SCN.settings}>
        <SettingsPanel noAt={rel(SCN.settings[0], wordStart(4, 'no'))} specificAt={rel(SCN.settings[0], wordStart(4, 'specific'))} />
      </Win>
      <Win w={SCN.question}>
        <WhoTells />
      </Win>
      <Win w={SCN.phone}>
        <PhoneNotification />
      </Win>
      <Win w={SCN.train}>
        <TrainChecklist
          ticks={[
            rel(SCN.train[0], wordStart(9, 'copilot')),
            rel(SCN.train[0], wordStart(10, 'chatgpt')),
            rel(SCN.train[0], wordStart(10, 'claude')),
          ]}
        />
      </Win>

      <Sequence durationInFrames={f(SCN.end[0])}>
        <CornerLogo />
      </Sequence>
      <Win w={SCN.end}>
        <EndCardCTA
          headline={
            <>
              Tell them before
              <br />
              Microsoft does.
            </>
          }
          cta="Comment CLAUDE"
        />
      </Win>
      <Sequence durationInFrames={f(SPEAKER_END) + f(0.5)}>
        <Captions />
      </Sequence>
    </AbsoluteFill>
  );
};
