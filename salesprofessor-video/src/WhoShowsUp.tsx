import React, {useEffect, useState} from 'react';
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  interpolate,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {C, FPS} from './brand';
import {Captions} from './Captions';
import {Logo} from './Logo';
import {
  Checklist,
  Contract,
  CustomerView,
  DealerQuote,
  EndCard,
  Europe,
  IncomingCall,
  MondayClock,
  QuoteCard,
  Warehouse,
} from './Scenes';
import {WORDS, wordStart} from './script';

const f = (s: number) => Math.round(s * FPS);

export const SPEAKER_END = 21.15;
export const TOTAL_SECONDS = SPEAKER_END + 3.05;

// Punch-in zoom keyframes for the speaker [seconds, scale]
const ZOOM: [number, number][] = [
  [0, 1],
  [3.7, 1],
  [3.85, 1.16],
  [4.6, 1.16],
  [4.85, 1],
  [8.7, 1],
  [8.85, 1.07],
  [11.0, 1.07],
  [11.2, 1],
  [16.4, 1],
  [16.55, 1.14],
  [17.5, 1.14],
  [17.7, 1],
];

const Speaker: React.FC<{base: number}> = ({base}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const scale = interpolate(
    t,
    ZOOM.map((z) => z[0]),
    ZOOM.map((z) => z[1]),
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 55%, #13234a 0%, ${C.navy} 45%, ${C.ink} 100%)`}}>
      {/* Black studio background + 'lighten' lets the brand navy show through */}
      <AbsoluteFill style={{transform: `scale(${base})`, transformOrigin: '50% 100%', mixBlendMode: 'lighten'}}>
        <AbsoluteFill style={{transform: `scale(${scale})`, transformOrigin: '50% 48%'}}>
          <OffthreadVideo src={staticFile('speaker.mp4')} style={{width: '100%', height: '100%'}} />
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Wordmark: React.FC = () => <Logo size={150} style={{position: 'absolute', top: 40, left: 50}} />;

const CaptionShade: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(6,13,26,0) 62%, rgba(6,13,26,0.75) 100%)'}} />
);

export const WhoShowsUp: React.FC<{speakerScale?: number}> = ({speakerScale = 1.15}) => {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['400', '600', '700', '800'].map((w) => document.fonts.load(`${w} 80px "DM Sans"`)))
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);

  const quoteWords = WORDS.filter((w) => w.sentence === 8);
  const rel = (sceneStart: number, at: number) => Math.round((at - sceneStart) * FPS);

  return (
    <AbsoluteFill style={{background: C.ink}}>
      <Sequence durationInFrames={f(SPEAKER_END) + 2}>
        <Speaker base={speakerScale} />
        <CaptionShade />
      </Sequence>

      {/* B-roll and graphics, timed to the script */}
      <Sequence from={0} durationInFrames={f(0.95)}>
        <MondayClock />
      </Sequence>
      <Sequence from={f(0.9)} durationInFrames={f(3.72) - f(0.9)}>
        <Warehouse />
      </Sequence>
      <Sequence from={f(3.72)} durationInFrames={f(4.75) - f(3.72)}>
        <IncomingCall />
      </Sequence>
      <Sequence from={f(4.75)} durationInFrames={f(6.35) - f(4.75)}>
        <Europe />
      </Sequence>
      <Sequence from={f(6.35)} durationInFrames={f(8.7) - f(6.35)}>
        <CustomerView />
      </Sequence>
      <Sequence from={f(8.75)} durationInFrames={f(11.1) - f(8.75)}>
        <Checklist secondAt={rel(8.75, 9.97)} />
      </Sequence>
      <Sequence from={f(11.1)} durationInFrames={f(13.62) - f(11.1)}>
        <Contract questionAt={rel(11.1, wordStart(7, 'one'))} />
      </Sequence>
      <Sequence from={f(13.62)} durationInFrames={f(16.4) - f(13.62)}>
        <QuoteCard words={quoteWords} sceneStart={f(13.62) / FPS} />
      </Sequence>
      <Sequence from={f(16.45)} durationInFrames={f(SPEAKER_END) - f(16.45)}>
        <DealerQuote
          nameAt={rel(16.45, wordStart(10, 'name'))}
          responseAt={rel(16.45, wordStart(10, 'response'))}
          endAt={rel(16.45, wordStart(10, 'quote'))}
        />
      </Sequence>

      <Sequence durationInFrames={f(SPEAKER_END)}>
        <Wordmark />
        <Captions />
      </Sequence>

      <Sequence from={f(SPEAKER_END)}>
        <EndCard />
      </Sequence>
    </AbsoluteFill>
  );
};
