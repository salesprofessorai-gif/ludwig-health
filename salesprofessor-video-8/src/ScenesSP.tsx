import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring} from 'remotion';
import {C, FONT, RADIUS} from './brand';
import {Logo} from './Logo';
import {card, Check, clamp, Label, TopZone, useEnterExit} from './Scenes';
import {RobotIcon} from './ScenesRB';
import {Sparkle} from './ScenesBV';

// ---------- 1. Logo hero intro ----------
export const LogoIntro: React.FC = () => {
  const {frame, fps, opacity} = useEnterExit();
  const s = spring({frame: frame - 2, fps, config: {damping: 9, stiffness: 150}});
  const ring = (frame % 30) / 30;
  const tag = spring({frame: frame - 18, fps, config: {damping: 13}});
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 44}}>
        <div style={{position: 'relative', width: 330, height: 330}}>
          {[0, 0.5].map((o) => {
            const p = (ring + o) % 1;
            return <div key={o} style={{position: 'absolute', inset: -p * 70, borderRadius: '50%', border: `4px solid ${C.mist}`, opacity: (1 - p) * 0.45 * s}} />;
          })}
          <div style={{transform: `scale(${s}) rotate(${(1 - s) * -200}deg)`}}>
            <Logo size={330} />
          </div>
        </div>
        <div style={{opacity: tag, transform: `translateX(${(1 - tag) * 60}px)`}}>
          <Label>Meet</Label>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 64, color: C.offwhite, lineHeight: 1.05, marginTop: 8}}>
            Professor
            <br />
            Max
          </div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 2. Delivery vs. new business engine ----------
export const EngineStalls: React.FC<{engineAt: number; busyAt: number; leftAt: number}> = ({engineAt, busyAt, leftAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const d = spring({frame: frame - 2, fps, config: {damping: 12}});
  const e = spring({frame: frame - engineAt, fps, config: {damping: 12}});
  // gauge needle sputters, then drops
  const needle = frame < engineAt ? -60 : interpolate(frame - engineAt, [0, 10, 18, 26, 40], [-60, 20, -10, 10, -70], clamp) + Math.sin(frame) * 3;
  const busy = spring({frame: frame - busyAt, fps, config: {damping: 12}});
  const left = interpolate(frame, [leftAt, leftAt + 16], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 900, display: 'flex', flexDirection: 'column', gap: 18}}>
        <div style={{...card, display: 'flex', alignItems: 'center', gap: 22, padding: '18px 30px', opacity: d, transform: `translateX(${(1 - d) * -200}px)`}}>
          <Check p={interpolate(frame, [6, 16], [0, 1], clamp)} size={60} />
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 50, color: C.offwhite}}>Delivery</div>
          <div style={{marginLeft: 'auto', fontFamily: FONT, fontWeight: 600, fontSize: 30, color: C.mist}}>most resellers</div>
        </div>
        <div style={{...card, display: 'flex', alignItems: 'center', gap: 22, padding: '14px 30px', opacity: 0.2 + 0.8 * e}}>
          <svg width="90" height="60" viewBox="0 0 90 60">
            <path d="M8 52 A37 37 0 0 1 82 52" fill="none" stroke={C.mist} strokeOpacity="0.5" strokeWidth="6" strokeLinecap="round" />
            <line x1="45" y1="52" x2="45" y2="18" stroke={C.gold} strokeWidth="5" strokeLinecap="round" transform={`rotate(${needle} 45 52)`} />
            <circle cx="45" cy="52" r="5" fill={C.offwhite} />
          </svg>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 50, color: C.offwhite}}>New business engine</div>
        </div>
        <div style={{display: 'flex', gap: 12, alignItems: 'center', height: 80, opacity: busy}}>
          {['Busy', 'Busy', 'Busy'].map((b, i) => (
            <div key={i} style={{background: C.blue, color: C.offwhite, fontFamily: FONT, fontWeight: 800, fontSize: 36, padding: '14px 24px', borderRadius: RADIUS, transform: `translateY(${(1 - spring({frame: frame - busyAt - i * 3, fps, config: {damping: 10}})) * -80}px)`}}>
              {b}
            </div>
          ))}
          <div style={{...card, fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C.offwhite, padding: '14px 24px', transform: `translateX(${left * 700}px) rotate(${left * 10}deg)`, opacity: 1 - left}}>New business</div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 3. Two sides, one approach ----------
export const TwoSides: React.FC<{oneAt: number}> = ({oneAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const l = spring({frame: frame - 2, fps, config: {damping: 11}});
  const r = spring({frame: frame - 8, fps, config: {damping: 11}});
  const one = spring({frame: frame - oneAt, fps, config: {damping: 10}});
  const side = (t: string, sub: string, p: number, from: number, strong: boolean) => (
    <div style={{...card, flex: 1, padding: '30px 26px', textAlign: 'center', background: strong ? C.blue : card.background, transform: `translateX(${(1 - p) * from}px)`, opacity: p}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 64, color: C.offwhite}}>{t}</div>
      <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 32, color: C.mist, marginTop: 6}}>{sub}</div>
    </div>
  );
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 900}}>
        <div style={{display: 'flex', gap: 20}}>
          {side('Today', 'New business', l, -500, true)}
          {side('Tomorrow', 'Managed AI & robotics', r, 500, false)}
        </div>
        <div style={{position: 'relative', height: 120, marginTop: 10, opacity: one}}>
          <svg width="900" height="60" style={{position: 'absolute', top: 0}}>
            <path d="M225 4 V30 H675 V4 M450 30 V56" fill="none" stroke={C.mist} strokeWidth="4" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - one} />
          </svg>
          <div style={{position: 'absolute', top: 60, left: 0, right: 0, textAlign: 'center'}}>
            <span style={{display: 'inline-block', background: C.gold, color: C.ink, fontFamily: FONT, fontWeight: 800, fontSize: 42, padding: '8px 26px', borderRadius: RADIUS, transform: `scale(${one})`}}>One approach</span>
          </div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 4. Today: four services ticking ----------
export const TodayList: React.FC<{ticks: number[]}> = ({ticks}) => {
  const {frame, fps, opacity} = useEnterExit();
  const items = ['Prospecting', 'Cold calling', 'Follow-up', 'Coaching your people'];
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 860}}>
        <div style={{display: 'inline-block', background: C.blue, color: C.offwhite, fontFamily: FONT, fontWeight: 800, fontSize: 38, padding: '8px 22px', borderRadius: RADIUS, letterSpacing: 3}}>TODAY</div>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 18}}>
          {items.map((it, i) => {
            const p = spring({frame: frame - (ticks[i] - 4), fps, config: {damping: 9, stiffness: 200}});
            return (
              <div key={it} style={{...card, display: 'flex', alignItems: 'center', gap: 16, padding: '18px 22px', opacity: 0.25 + 0.75 * p, transform: `scale(${0.8 + 0.2 * p})`}}>
                <Check p={interpolate(frame - ticks[i], [0, 10], [0, 1], clamp)} size={52} />
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.offwhite}}>{it}</div>
              </div>
            );
          })}
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 5. Tomorrow: AI, automation, robotics -> managed services -> position, price, sell ----------
export const TomorrowManaged: React.FC<{managedAt: number; steps: number[]}> = ({managedAt, steps}) => {
  const {frame, fps, opacity} = useEnterExit();
  const chips: [string, React.ReactNode][] = [
    ['AI', <Sparkle key="s" size={40} />],
    ['Automation', <svg key="a" width="40" height="40" viewBox="0 0 24 24" style={{transform: `rotate(${frame * 6}deg)`}}><path fill={C.offwhite} d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm9 3h-2.1a7 7 0 0 0-1-2.4l1.5-1.5-1.4-1.4-1.5 1.5a7 7 0 0 0-2.4-1V3h-2v2.1a7 7 0 0 0-2.4 1L8.2 4.7 6.8 6.1l1.5 1.5a7 7 0 0 0-1 2.4H5v2h2.1a7 7 0 0 0 1 2.4l-1.5 1.5 1.4 1.4 1.5-1.5a7 7 0 0 0 2.4 1V21h2v-2.1a7 7 0 0 0 2.4-1l1.5 1.5 1.4-1.4-1.5-1.5a7 7 0 0 0 1-2.4H21z" /></svg>],
    ['Robotics', <RobotIcon key="r" size={40} spin={frame * 10} />],
  ];
  const merge = interpolate(frame, [managedAt, managedAt + 14], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const box = spring({frame: frame - managedAt - 8, fps, config: {damping: 10}});
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 900}}>
        <div style={{display: 'inline-block', border: `3px solid ${C.mist}`, color: C.offwhite, fontFamily: FONT, fontWeight: 800, fontSize: 36, padding: '6px 20px', borderRadius: RADIUS, letterSpacing: 3}}>TOMORROW</div>
        <div style={{position: 'relative', height: 110, marginTop: 18}}>
          {chips.map(([t, icon], i) => {
            const p = spring({frame: frame - 4 - i * 6, fps, config: {damping: 11}});
            const x0 = i * 300;
            return (
              <div key={t} style={{...card, position: 'absolute', left: x0 + (300 - x0) * merge, top: 0, width: 280, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, opacity: p * (1 - merge * 0.9), transform: `scale(${(0.7 + 0.3 * p) * (1 - 0.3 * merge)})`}}>
                {icon}
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 42, color: C.offwhite}}>{t}</div>
              </div>
            );
          })}
          <div style={{position: 'absolute', left: 180, width: 540, top: 0, height: 100, borderRadius: RADIUS, background: C.offwhite, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: box, transform: `scale(${0.6 + 0.4 * box})`}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 54, color: C.ink}}>Managed services</div>
          </div>
        </div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 18, marginTop: 24}}>
          {['Position', 'Price', 'Sell'].map((t, i) => {
            const p = spring({frame: frame - steps[i], fps, config: {damping: 8, stiffness: 220}});
            return (
              <div key={t} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '12px 24px', borderRadius: RADIUS, background: C.blue, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 40}px)`}}>
                <Check p={interpolate(frame - steps[i], [2, 12], [0, 1], clamp)} size={44} />
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.offwhite}}>{t}</div>
              </div>
            );
          })}
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 6. 30 years in the channel, hands-on ----------
export const ThirtyYears: React.FC<{yearsAt: number; chipsAt: number[]; handsAt: number; notAt: number}> = ({yearsAt, chipsAt, handsAt, notAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const n = Math.round(interpolate(frame, [yearsAt - 6, yearsAt + 18], [0, 30], {...clamp, easing: Easing.out(Easing.cubic)}));
  const hands = spring({frame: frame - handsAt, fps, config: {damping: 8, stiffness: 200}});
  const strike = interpolate(frame, [notAt, notAt + 10], [0, 1], clamp);
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 900, display: 'flex', alignItems: 'center', gap: 40}}>
        <div style={{textAlign: 'center'}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 220, lineHeight: 0.9, letterSpacing: -8, color: C.offwhite}}>{n}</div>
          <Label>years</Label>
        </div>
        <div style={{flex: 1}}>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 34, color: C.mist}}>European channel</div>
          <div style={{display: 'flex', gap: 12, marginTop: 14}}>
            {['Print', 'IT', 'Workplace'].map((t, i) => {
              const p = spring({frame: frame - chipsAt[i], fps, config: {damping: 9}});
              return (
                <div key={t} style={{...card, padding: '14px 22px', fontFamily: FONT, fontWeight: 800, fontSize: 42, color: C.offwhite, opacity: Math.min(1, p * 1.5), transform: `scale(${0.5 + 0.5 * p})`}}>
                  {t}
                </div>
              );
            })}
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 26, opacity: hands}}>
            <div style={{background: C.gold, color: C.ink, fontFamily: FONT, fontWeight: 800, fontSize: 44, padding: '10px 22px', borderRadius: RADIUS, transform: `rotate(-4deg) scale(${0.5 + 0.5 * hands})`}}>HANDS-ON</div>
            <div style={{position: 'relative', fontFamily: FONT, fontWeight: 700, fontSize: 42, color: C.mist}}>
              theory
              <div style={{position: 'absolute', left: 0, top: '52%', height: 5, width: `${strike * 100}%`, background: C.offwhite, borderRadius: 3}} />
            </div>
          </div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 7. Where does your new business stall? ----------
export const WhereStall: React.FC = () => {
  const {frame, fps, opacity} = useEnterExit();
  const s = spring({frame, fps, config: {damping: 11}});
  const scan = interpolate(frame, [6, 36], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const steps = ['Prospect', 'Call', 'Meeting', 'Proposal', 'Deal'];
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 900, opacity: s, transform: `scale(${0.85 + 0.15 * s})`}}>
        <Label>Your new business pipeline</Label>
        <div style={{position: 'relative', display: 'flex', gap: 10, marginTop: 20}}>
          {steps.map((t, i) => {
            const hit = i === 2 && scan > 0.45;
            return (
              <div key={t} style={{...card, flex: 1, textAlign: 'center', padding: '24px 0', fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.offwhite, background: hit ? C.blue : card.background, border: hit ? `3px solid ${C.offwhite}` : card.border}}>
                {t}
              </div>
            );
          })}
          <div style={{position: 'absolute', top: -10, bottom: -10, left: `${Math.min(scan, 0.5) * 100}%`, width: 6, borderRadius: 3, background: C.mist, boxShadow: `0 0 24px ${C.mist}`, opacity: scan < 0.5 ? 0.9 : 0}} />
        </div>
        <div style={{marginTop: 26, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 120, color: C.offwhite, opacity: interpolate(scan, [0.5, 0.7], [0, 1], clamp)}}>?</div>
      </div>
    </TopZone>
  );
};

// ---------- 8. End card: book your call ----------
export const EndCardBook: React.FC = () => {
  const {frame, fps} = useEnterExit(1);
  const s = (d: number) => spring({frame: frame - d, fps, config: {damping: 13}});
  const fadeIn = interpolate(frame, [0, 8], [0, 1], clamp);
  const up = (d: number): React.CSSProperties => ({opacity: s(d), transform: `translateY(${(1 - s(d)) * 40}px)`});
  const pulse = 1 + 0.04 * Math.sin(frame / 6);
  return (
    <AbsoluteFill style={{opacity: fadeIn, background: `linear-gradient(180deg, ${C.navy} 0%, ${C.ink} 100%)`, padding: '0 90px 380px', justifyContent: 'center'}}>
      <div style={{...up(0), transform: `scale(${0.6 + 0.4 * s(0)}) rotate(${(1 - s(0)) * -90}deg)`, transformOrigin: 'left center'}}>
        <Logo size={280} />
      </div>
      <div style={{...up(6), marginTop: 46, fontFamily: FONT, fontWeight: 800, fontSize: 92, lineHeight: 1.04, letterSpacing: -3, color: C.offwhite}}>
        Free New Business
        <br />
        Analysis call
      </div>
      <div style={{...up(14), marginTop: 22, fontFamily: FONT, fontWeight: 600, fontSize: 40, color: C.mist}}>See where your new business stalls.</div>
      <div style={{...up(22), marginTop: 44}}>
        <div style={{display: 'inline-block', background: C.gold, color: C.ink, fontFamily: FONT, fontWeight: 800, fontSize: 54, padding: '24px 46px', borderRadius: RADIUS, transform: `scale(${pulse})`}}>Book your call</div>
        <div style={{marginTop: 26, fontFamily: FONT, fontWeight: 800, fontSize: 48, color: C.offwhite}}>salesprofessor.ai</div>
        <div style={{marginTop: 10, fontFamily: FONT, fontWeight: 500, fontSize: 28, color: C.mist, opacity: 0.75}}>Professor Max is an AI avatar.</div>
      </div>
    </AbsoluteFill>
  );
};
