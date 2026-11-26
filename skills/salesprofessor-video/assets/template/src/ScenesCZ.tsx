import React from 'react';
import {AbsoluteFill, interpolate, spring} from 'remotion';
import {C, FONT, RADIUS} from './brand';
import {Logo} from './Logo';
import {card, Check, clamp, Label, TopZone, useEnterExit} from './Scenes';
import {Word} from './script';

// ---------- 1. Partner message notification ----------
export const PartnerMessage: React.FC<{bodyAt: number}> = ({bodyAt}) => {
  const {frame, fps, enter, opacity} = useEnterExit();
  const body = spring({frame: frame - bodyAt, fps, config: {damping: 16}});
  return (
    <TopZone style={{opacity}}>
      <div
        style={{
          ...card,
          background: 'rgba(232,236,245,0.10)',
          width: 860,
          padding: '34px 40px',
          transform: `translateY(${(1 - enter) * -160}px)`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{width: 64, height: 64, borderRadius: RADIUS, background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <svg width="36" height="36" viewBox="0 0 24 24">
              <path fill="none" stroke={C.offwhite} strokeWidth="2.2" strokeLinejoin="round" d="M3 6h18v12H3z M3 7l9 6 9-6" />
            </svg>
          </div>
          <Label>Partner message</Label>
          <div style={{marginLeft: 'auto', fontFamily: FONT, fontWeight: 600, fontSize: 28, color: C.mist, opacity: 0.7}}>now</div>
        </div>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 82, color: C.offwhite, letterSpacing: -2, marginTop: 22, whiteSpace: 'nowrap', lineHeight: 1.05}}>
          Be Customer Zero
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: 40,
            color: C.mist,
            marginTop: 16,
            opacity: body,
            transform: `translateY(${(1 - body) * 16}px)`,
          }}
        >
          Use AI in your own business before you sell it.
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 2. Quote: "the universal starting point" ----------
export const StartingPoint: React.FC<{words: Word[]; sceneStart: number}> = ({words, sceneStart}) => {
  const {frame, fps, enter, opacity} = useEnterExit();
  const t = sceneStart + frame / fps;
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 880, transform: `translateY(${(1 - enter) * 40}px)`}}>
        <div style={{fontFamily: 'Georgia, serif', fontSize: 240, lineHeight: 0.6, height: 110, color: C.gold}}>&ldquo;</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '0 22px'}}>
          {words.map((w, i) => {
            const on = t >= w.start - 0.05;
            return (
              <span
                key={i}
                style={{
                  fontFamily: FONT,
                  fontWeight: 800,
                  fontSize: 104,
                  lineHeight: 1.08,
                  letterSpacing: -3,
                  color: C.offwhite,
                  opacity: on ? 1 : 0.2,
                }}
              >
                {w.text.replace(/\.$/, '')}
              </span>
            );
          })}
        </div>
        <div style={{marginTop: 30, fontFamily: FONT, fontWeight: 600, fontSize: 34, color: C.mist}}>
          Nicole Dezen, Chief Partner Officer, Microsoft
        </div>
        <div style={{marginTop: 6}}>
          <Label>Ignite</Label>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 3. Maturity bar counters ----------
const Bar: React.FC<{label: string; value: number; at: number; frame: number; fps: number; strong: boolean}> = ({
  label,
  value,
  at,
  frame,
  fps,
  strong,
}) => {
  const p = interpolate(frame - at, [0, 1.2 * fps], [0, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
  const shown = Math.round(value * p);
  const live = frame >= at;
  return (
    <div style={{marginTop: 34}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 40, color: C.offwhite, opacity: live ? 1 : 0.45}}>{label}</div>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 96, color: C.offwhite, letterSpacing: -2, opacity: live ? 1 : 0.25, lineHeight: 1}}>
          {live ? shown : 0}%
        </div>
      </div>
      <div style={{height: 34, marginTop: 14, borderRadius: RADIUS, background: 'rgba(232,236,245,0.12)', overflow: 'hidden'}}>
        <div style={{height: '100%', width: `${value * p}%`, borderRadius: RADIUS, background: strong ? C.offwhite : C.mist, opacity: strong ? 1 : 0.55}} />
      </div>
    </div>
  );
};

export const MaturityBars: React.FC<{highAt: number; lowAt: number}> = ({highAt, lowAt}) => {
  const {frame, fps, enter, opacity} = useEnterExit();
  return (
    <TopZone style={{opacity}}>
      <div style={{...card, width: 900, padding: '36px 46px 34px', transform: `translateY(${(1 - enter) * 40}px)`}}>
        <Label>More than half of staff use Microsoft AI</Label>
        <Bar label="High maturity partners" value={78} at={highAt} frame={frame} fps={fps} strong />
        <Bar label="Low maturity partners" value={12} at={lowAt} frame={frame} fps={fps} strong={false} />
        <div style={{marginTop: 30, fontFamily: FONT, fontWeight: 500, fontSize: 26, color: C.mist, opacity: 0.75}}>
          Source: IDC survey of 500 partners, sponsored by Microsoft
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 4. Toggle: Selling AI -> Using AI ----------
export const SellUseToggle: React.FC<{switchAt: number; warnAt: number}> = ({switchAt, warnAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const sw = spring({frame: frame - switchAt, fps, config: {damping: 15, stiffness: 140}});
  const warn = spring({frame: frame - warnAt, fps, config: {damping: 14}});
  const W = 360;
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
        <Label>Practise what you preach</Label>
        <div style={{position: 'relative', display: 'flex', ...card, borderRadius: 64, padding: 10}}>
          <div style={{position: 'absolute', top: 10, bottom: 10, left: 10 + sw * W, width: W, borderRadius: 54, background: C.blue}} />
          {['Selling AI', 'Using AI'].map((t, i) => (
            <div
              key={t}
              style={{
                position: 'relative',
                width: W,
                textAlign: 'center',
                padding: '28px 0',
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 56,
                color: C.offwhite,
                opacity: i === 1 ? 0.45 + sw * 0.55 : 1 - sw * 0.55,
              }}
            >
              {t}
            </div>
          ))}
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 40,
            color: C.mist,
            opacity: warn,
            transform: `translateY(${(1 - warn) * 16}px)`,
          }}
        >
          Selling without using = not credible
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 5. Checklist: every process / your people / live demo ----------
export const ProcessChecklist: React.FC<{ticks: number[]}> = ({ticks}) => {
  const {frame, fps, opacity} = useEnterExit();
  const items = ['Every process', 'Your people', 'Live demo'];
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 800}}>
        <Label>Walk the customer through your company</Label>
        {items.map((it, i) => {
          const at = ticks[i];
          const p = spring({frame: frame - (at - 8), fps, config: {damping: 14}});
          const tick = interpolate(frame - at, [0, 10], [0, 1], clamp);
          return (
            <div
              key={it}
              style={{...card, display: 'flex', alignItems: 'center', gap: 26, padding: '16px 32px', opacity: 0.35 + 0.65 * p, transform: `translateX(${(1 - p) * -60}px)`}}
            >
              <Check p={tick} size={64} />
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 58, color: C.offwhite}}>{it}</div>
            </div>
          );
        })}
      </div>
    </TopZone>
  );
};

// ---------- 6. End card ----------
export const EndCardCZ: React.FC = () => {
  const {frame, fps} = useEnterExit(1);
  const s = (d: number) => spring({frame: frame - d, fps, config: {damping: 16}});
  const fadeIn = interpolate(frame, [0, 8], [0, 1], clamp);
  const up = (d: number): React.CSSProperties => ({opacity: s(d), transform: `translateY(${(1 - s(d)) * 30}px)`});
  return (
    <AbsoluteFill
      style={{
        opacity: fadeIn,
        background: `linear-gradient(180deg, ${C.navy} 0%, ${C.ink} 100%)`,
        padding: '0 90px 360px',
        justifyContent: 'center',
      }}
    >
      <div style={{...up(0), transformOrigin: 'left center'}}>
        <Logo size={260} />
      </div>
      <div style={{...up(6), marginTop: 56, fontFamily: FONT, fontWeight: 800, fontSize: 104, lineHeight: 1.04, letterSpacing: -3, color: C.offwhite}}>
        Use it before
        <br />
        you sell it.
      </div>
      <div style={{...up(14), marginTop: 34, fontFamily: FONT, fontWeight: 600, fontSize: 40, color: C.mist, lineHeight: 1.3}}>
        The full story is on the SalesProfessor Substack.
      </div>
      <div style={{...up(24), marginTop: 56}}>
        <div style={{display: 'inline-block', background: C.gold, color: C.ink, fontFamily: FONT, fontWeight: 800, fontSize: 52, padding: '26px 46px', borderRadius: RADIUS}}>
          Comment ZERO
        </div>
        <div style={{marginTop: 26, fontFamily: FONT, fontWeight: 500, fontSize: 28, color: C.mist, opacity: 0.75}}>
          Professor Max is an AI avatar.
        </div>
      </div>
    </AbsoluteFill>
  );
};
