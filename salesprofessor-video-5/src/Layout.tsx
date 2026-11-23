import React, {useEffect, useState} from 'react';
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  interpolate,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {C} from './brand';
import {Logo} from './Logo';

// Speaker size: scale from bottom-centre so the head top lands at y ≈ 665
// (the approved look). Measure the head top in the raw clip (prepare_video.sh prints it).
// Example: first HeyGen export had head top 828 -> 1.15; Canva-sized looks (head ≈ 680) -> 1.0.
export const TARGET_HEAD_TOP = 665;
export const speakerScaleFor = (headTop: number) =>
  Math.max(1, Math.round(((1920 - TARGET_HEAD_TOP) / (1920 - headTop)) * 100) / 100);
export const SPEAKER_SCALE = 1.15;

export type ZoomKeys = [number, number][]; // [seconds, scale] punch-in keyframes

// Speaker on pure black + 'lighten' lets the brand backdrop show through.
// Keep the backdrop dark: a brighter glow would shine through dark clothing.
export const Speaker: React.FC<{zoom: ZoomKeys; base?: number}> = ({zoom, base = SPEAKER_SCALE}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scale = interpolate(frame / fps, zoom.map((z) => z[0]), zoom.map((z) => z[1]), {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 55%, #13234a 0%, ${C.navy} 45%, ${C.ink} 100%)`}}>
      <AbsoluteFill style={{transform: `scale(${base})`, transformOrigin: '50% 100%', mixBlendMode: 'lighten'}}>
        <AbsoluteFill style={{transform: `scale(${scale})`, transformOrigin: '50% 48%'}}>
          <OffthreadVideo src={staticFile('speaker.mp4')} style={{width: '100%', height: '100%'}} />
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const CornerLogo: React.FC = () => <Logo size={150} style={{position: 'absolute', top: 40, left: 50}} />;

export const CaptionShade: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(6,13,26,0) 62%, rgba(6,13,26,0.75) 100%)'}} />
);

// Block rendering until DM Sans is loaded.
export const useBrandFonts = () => {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['400', '600', '700', '800'].map((w) => document.fonts.load(`${w} 80px "DM Sans"`)))
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);
};
