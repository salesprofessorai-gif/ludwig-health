import React from 'react';
import {AbsoluteFill, interpolate, spring} from 'remotion';
import {C, FONT, RADIUS} from './brand';
import {Logo} from './Logo';
import {card, Check, clamp, Label, TopZone, useEnterExit} from './Scenes';

// Small on/off switch
const Switch: React.FC<{on: number}> = ({on}) => (
  <div style={{position: 'relative', width: 116, height: 64, borderRadius: 32, background: on > 0.5 ? C.blue : 'rgba(232,236,245,0.18)', border: `2px solid rgba(232,236,245,0.35)`}}>
    <div style={{position: 'absolute', top: 6, left: 6 + on * 52, width: 48, height: 48, borderRadius: 24, background: C.offwhite}} />
  </div>
);

// ---------- 1. Calendar + "Claude models" toggle ----------
export const CalendarToggle: React.FC<{onAt: number}> = ({onAt}) => {
  const {frame, fps, enter, opacity} = useEnterExit();
  const on = spring({frame: frame - onAt, fps, config: {damping: 15, stiffness: 160}});
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 44, transform: `translateY(${(1 - enter) * 40}px)`}}>
        <div style={{width: 300, borderRadius: RADIUS, overflow: 'hidden', background: C.offwhite, textAlign: 'center'}}>
          <div style={{background: C.blue, color: C.offwhite, fontFamily: FONT, fontWeight: 800, fontSize: 36, letterSpacing: 6, padding: '14px 0'}}>DECEMBER</div>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 190, color: C.ink, lineHeight: 1.1, letterSpacing: -6}}>9</div>
        </div>
        <div style={{...card, padding: '30px 34px', width: 500}}>
          <Label>UK Copilot tenants</Label>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 50, color: C.offwhite, marginTop: 14}}>Claude models</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 20}}>
            <Switch on={on} />
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: C.offwhite, whiteSpace: 'nowrap'}}>
              {on > 0.5 ? (
                <>
                  ON <span style={{color: C.gold}}>(default)</span>
                </>
              ) : (
                <span style={{opacity: 0.6}}>OFF</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 2. Admin notice: no selection -> enabled for all users ----------
export const AdminNotice: React.FC<{flipAt: number}> = ({flipAt}) => {
  const {frame, fps, enter, opacity} = useEnterExit();
  const p = spring({frame: frame - flipAt, fps, config: {damping: 14}});
  const flipped = frame >= flipAt;
  return (
    <TopZone style={{opacity}}>
      <div style={{...card, width: 880, padding: '36px 44px', transform: `translateY(${(1 - enter) * 40}px)`}}>
        <Label>Admin notice</Label>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 56, color: C.offwhite, marginTop: 14}}>Claude models</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 26}}>
          <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 34, color: C.mist}}>Admin selection</div>
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 38,
              padding: '16px 26px',
              borderRadius: RADIUS,
              color: C.offwhite,
              border: flipped ? `3px solid ${C.blue}` : '3px dashed rgba(232,236,245,0.45)',
              background: flipped ? C.blue : 'transparent',
              transform: `scale(${1 + 0.06 * p * (frame - flipAt < 10 ? 1 : 0)})`,
            }}
          >
            {flipped ? 'Enabled for all users' : 'No selection made'}
          </div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 3. Regions UK / EU / EFTA ----------
export const RegionChips: React.FC<{euAt: number; eftaAt: number; dateAt: number}> = ({euAt, eftaAt, dateAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const chips: [string, number][] = [
    ['UK', 0],
    ['EU', euAt],
    ['EFTA', eftaAt],
  ];
  const d = spring({frame: frame - dateAt, fps, config: {damping: 14}});
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
        <div style={{display: 'flex', gap: 24}}>
          {chips.map(([c, at]) => {
            const p = spring({frame: frame - at, fps, config: {damping: 12}});
            return (
              <div key={c} style={{...card, minWidth: 200, textAlign: 'center', padding: '26px 30px', fontFamily: FONT, fontWeight: 800, fontSize: 72, color: C.offwhite, opacity: 0.25 + 0.75 * p, transform: `scale(${0.8 + 0.2 * p})`}}>
                {c}
              </div>
            );
          })}
        </div>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 56, color: C.offwhite, opacity: d, transform: `translateY(${(1 - d) * 16}px)`}}>
          Same date: 9 December
        </div>
        <div style={{fontFamily: FONT, fontWeight: 500, fontSize: 26, color: C.mist, opacity: 0.75}}>
          Source: Microsoft Message Center MC1546435 and MC1546438
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 4. Settings panel with radio buttons ----------
export const SettingsPanel: React.FC<{noAt: number; specificAt: number}> = ({noAt, specificAt}) => {
  const {frame, fps, enter, opacity} = useEnterExit();
  const sel = frame >= noAt ? 2 : 0;
  const pulse = interpolate(frame - specificAt, [0, 8, 24], [0, 1, 0], clamp);
  const opts = ['All users', 'Specific users and groups', 'No users'];
  return (
    <TopZone style={{opacity}}>
      <div style={{...card, width: 900, padding: '32px 42px', transform: `translateY(${(1 - enter) * 40}px)`}}>
        <Label>AI providers operating as Microsoft subprocessors</Label>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, color: C.offwhite, marginTop: 12}}>Anthropic</div>
        <div style={{marginTop: 16}}>
          {opts.map((o, i) => {
            const on = sel === i;
            return (
              <div
                key={o}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 22,
                  padding: '12px 14px',
                  borderRadius: RADIUS,
                  background: i === 1 ? `rgba(232,236,245,${0.12 * pulse})` : on && i === 2 ? 'rgba(0,20,137,0.45)' : 'transparent',
                }}
              >
                <div style={{width: 40, height: 40, borderRadius: 20, border: `4px solid ${C.offwhite}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  {on && <div style={{width: 20, height: 20, borderRadius: 10, background: C.offwhite}} />}
                </div>
                <div style={{fontFamily: FONT, fontWeight: on ? 800 : 600, fontSize: 40, color: C.offwhite, opacity: on ? 1 : 0.7}}>{o}</div>
              </div>
            );
          })}
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 5a. Full-screen question ----------
export const WhoTells: React.FC = () => {
  const {frame, fps, opacity} = useEnterExit(6);
  const s = spring({frame, fps, config: {damping: 14}});
  const bar = interpolate(frame, [6, 18], [0, 1], clamp);
  return (
    <AbsoluteFill style={{opacity, background: `linear-gradient(160deg, ${C.navy} 0%, ${C.ink} 100%)`, justifyContent: 'center', padding: '0 90px'}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 150, lineHeight: 1.0, letterSpacing: -5, color: C.offwhite, transform: `scale(${0.92 + 0.08 * s})`, transformOrigin: 'left center'}}>
        WHO TELLS
        <br />
        THE
        <br />
        CUSTOMER?
      </div>
      <div style={{height: 14, width: `${bar * 70}%`, background: C.gold, borderRadius: 4, marginTop: 40}} />
    </AbsoluteFill>
  );
};

// ---------- 5b. Phone notification from the partner ----------
export const PhoneNotification: React.FC = () => {
  const {frame, fps, enter, opacity} = useEnterExit();
  const buzz = frame < 14 ? Math.sin(frame * 2.2) * 6 * (1 - frame / 14) : 0;
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 820, transform: `translateY(${(1 - enter) * -120}px) translateX(${buzz}px)`}}>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.mist, textAlign: 'center', marginBottom: 18, letterSpacing: 2}}>Customer's phone</div>
        <div style={{background: 'rgba(249,249,246,0.95)', borderRadius: 28, padding: '28px 34px', boxShadow: '0 20px 60px rgba(6,13,26,0.6)'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{width: 56, height: 56, borderRadius: 14, background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.offwhite}}>P</div>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C.ink}}>Partner</div>
            <div style={{marginLeft: 'auto', fontFamily: FONT, fontWeight: 600, fontSize: 28, color: C.ink, opacity: 0.5}}>now</div>
          </div>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 46, color: C.ink, marginTop: 16, lineHeight: 1.2}}>
            Your Copilot settings change on 9 December
          </div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 6. Train your people ----------
export const TrainChecklist: React.FC<{ticks: number[]}> = ({ticks}) => {
  const {frame, fps, opacity} = useEnterExit();
  const items = ['Copilot', 'ChatGPT', 'Claude'];
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 760}}>
        <Label>Train your people</Label>
        {items.map((it, i) => {
          const at = ticks[i];
          const p = spring({frame: frame - (at - 6), fps, config: {damping: 14}});
          const tick = interpolate(frame - at, [0, 10], [0, 1], clamp);
          return (
            <div key={it} style={{...card, display: 'flex', alignItems: 'center', gap: 26, padding: '16px 32px', opacity: 0.35 + 0.65 * p, transform: `translateX(${(1 - p) * -60}px)`}}>
              <Check p={tick} size={64} />
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 58, color: C.offwhite}}>{it}</div>
            </div>
          );
        })}
      </div>
    </TopZone>
  );
};

// ---------- 7. Generic end card with comment CTA ----------
export const EndCardCTA: React.FC<{headline: React.ReactNode; cta: string; sub?: string}> = ({headline, cta, sub}) => {
  const {frame, fps} = useEnterExit(1);
  const s = (d: number) => spring({frame: frame - d, fps, config: {damping: 16}});
  const fadeIn = interpolate(frame, [0, 8], [0, 1], clamp);
  const up = (d: number): React.CSSProperties => ({opacity: s(d), transform: `translateY(${(1 - s(d)) * 30}px)`});
  return (
    <AbsoluteFill style={{opacity: fadeIn, background: `linear-gradient(180deg, ${C.navy} 0%, ${C.ink} 100%)`, padding: '0 90px 360px', justifyContent: 'center'}}>
      <div style={up(0)}>
        <Logo size={260} />
      </div>
      <div style={{...up(6), marginTop: 56, fontFamily: FONT, fontWeight: 800, fontSize: 100, lineHeight: 1.04, letterSpacing: -3, color: C.offwhite}}>{headline}</div>
      {sub && <div style={{...up(14), marginTop: 34, fontFamily: FONT, fontWeight: 600, fontSize: 40, color: C.mist, lineHeight: 1.3}}>{sub}</div>}
      <div style={{...up(22), marginTop: 56}}>
        <div style={{display: 'inline-block', background: C.gold, color: C.ink, fontFamily: FONT, fontWeight: 800, fontSize: 52, padding: '26px 46px', borderRadius: RADIUS}}>{cta}</div>
        <div style={{marginTop: 26, fontFamily: FONT, fontWeight: 500, fontSize: 28, color: C.mist, opacity: 0.75}}>Professor Max is an AI avatar.</div>
      </div>
    </AbsoluteFill>
  );
};
