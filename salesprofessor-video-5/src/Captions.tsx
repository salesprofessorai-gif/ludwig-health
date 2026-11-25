import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, RADIUS} from './brand';
import {CHUNKS, Chunk} from './script';

const HighlightChunk: React.FC<{chunk: Chunk; t: number; fps: number}> = ({chunk, t, fps}) => (
  <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 14px', maxWidth: 920}}>
    {chunk.words.map((w, i) => {
      const local = (t - w.start) * fps;
      const pop = spring({frame: local, fps, config: {damping: 14, stiffness: 220}});
      const active = t >= w.start && t < w.end + 0.05;
      const visible = t >= w.start - 0.02;
      const accent = w.emphasis && t >= w.start;
      return (
        <span
          key={i}
          style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 78,
            lineHeight: 1.1,
            letterSpacing: -1,
            padding: '4px 14px',
            borderRadius: RADIUS,
            color: C.offwhite,
            background: active || accent ? C.blue : 'transparent',
            opacity: visible ? 1 : 0.0,
            transform: `translateY(${(1 - pop) * 18}px) scale(${0.9 + pop * 0.1})`,
            textShadow: active || accent ? 'none' : '0 4px 18px rgba(6,13,26,0.85)',
          }}
        >
          {w.text}
        </span>
      );
    })}
  </div>
);

const PunchChunk: React.FC<{chunk: Chunk; t: number; fps: number}> = ({chunk, t, fps}) => (
  <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px 34px', maxWidth: 980}}>
    {chunk.words.map((w, i) => {
      const local = (t - w.start) * fps;
      const s = spring({frame: local, fps, config: {damping: 15, stiffness: 240}});
      return (
        <span
          key={i}
          style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 108,
            lineHeight: 1.08,
            letterSpacing: -3,
            color: C.offwhite,
            textTransform: 'uppercase',
            opacity: t >= w.start ? 1 : 0,
            transform: `scale(${interpolate(s, [0, 1], [0.55, 1])})`,
            textShadow: '0 6px 24px rgba(6,13,26,0.9)',
          }}
        >
          {w.text.replace(/[.,]$/, '')}
        </span>
      );
    })}
  </div>
);

const SignalChunk: React.FC<{chunk: Chunk; t: number; fps: number}> = ({chunk, t, fps}) => {
  const bar = interpolate((t - chunk.start) * fps, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: 940}}>
      <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 18px'}}>
        {chunk.words.map((w, i) => (
          <span
            key={i}
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 86,
              lineHeight: 1.08,
              letterSpacing: -2,
              color: C.offwhite,
              opacity: t >= w.start ? 1 : 0.25,
              textShadow: '0 6px 24px rgba(6,13,26,0.9)',
            }}
          >
            {w.text}
          </span>
        ))}
      </div>
      <div style={{height: 12, width: `${bar * 100}%`, background: C.gold, borderRadius: 4, marginTop: 6}} />
    </div>
  );
};

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const chunk = CHUNKS.find((c) => t >= c.start - 0.03 && t < c.end);
  if (!chunk || chunk.style === 'hidden') return null;
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 330}}>
      {chunk.style === 'highlight' && <HighlightChunk chunk={chunk} t={t} fps={fps} />}
      {chunk.style === 'punch' && <PunchChunk chunk={chunk} t={t} fps={fps} />}
      {chunk.style === 'signal' && <SignalChunk chunk={chunk} t={t} fps={fps} />}
    </AbsoluteFill>
  );
};
