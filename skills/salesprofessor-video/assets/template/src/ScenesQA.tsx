import React from 'react';
import {Easing, interpolate, spring} from 'remotion';
import {C, FONT, RADIUS} from './brand';
import {card, Check, clamp, Label, TopZone, useEnterExit} from './Scenes';
import {Sparkle} from './ScenesBV';

const Shield: React.FC<{size?: number; children?: React.ReactNode; fill?: string}> = ({size = 150, children, fill = C.blue}) => (
  <div style={{position: 'relative', width: size, height: size * 1.15}}>
    <svg width={size} height={size * 1.15} viewBox="0 0 100 115" style={{position: 'absolute'}}>
      <path d="M50 4 L92 20 V55 C92 82 72 102 50 111 C28 102 8 82 8 55 V20 Z" fill={fill} stroke={C.mist} strokeWidth="4" />
    </svg>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
  </div>
);

const CODE = ['def approve(pr):', '  if pr.tests_pass:', '    merge(pr)', '  notify(team)', 'return status'];

// ---------- 1. AI writes the code: who manages quality? ----------
export const AIWritesCode: React.FC<{whoAt: number}> = ({whoAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const chars = Math.floor(interpolate(frame, [4, 60], [0, CODE.join('').length], clamp));
  let left = chars;
  const q = spring({frame: frame - whoAt, fps, config: {damping: 8, stiffness: 200}});
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
        <div style={{width: 560, borderRadius: RADIUS, overflow: 'hidden', border: '2px solid rgba(232,236,245,0.25)', background: 'rgba(6,13,26,0.7)'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', background: 'rgba(232,236,245,0.1)'}}>
            <Sparkle size={26} />
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 26, color: C.mist}}>AI is writing code…</div>
          </div>
          <div style={{padding: '16px 20px', fontFamily: 'Menlo, Consolas, monospace', fontSize: 32, lineHeight: 1.45, color: C.offwhite, minHeight: 250}}>
            {CODE.map((l, i) => {
              const show = l.slice(0, Math.max(0, left));
              left -= l.length;
              return (
                <div key={i} style={{whiteSpace: 'pre'}}>
                  {show}
                  {left < 0 && left > -l.length && Math.floor(frame / 6) % 2 === 0 ? '▍' : ''}
                </div>
              );
            })}
          </div>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, opacity: q, transform: `scale(${0.4 + 0.6 * q})`}}>
          <Shield size={170}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 96, color: C.offwhite}}>?</div>
          </Shield>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.offwhite}}>Quality: who?</div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 2. Claude Ship: review -> fix -> approve (where policy allows) ----------
export const ShipPipeline: React.FC<{launchAt: number; at: number[]; policyAt: number}> = ({launchAt, at, policyAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const date = spring({frame: frame - 2, fps, config: {damping: 11}});
  const launch = spring({frame: frame - launchAt, fps, config: {damping: 10}});
  const steps = ['Review', 'Fix', 'Approve'];
  const prPos = interpolate(frame, [at[0], at[0] + 10, at[1], at[1] + 10, at[2], at[2] + 10], [-0.6, 0, 0, 1, 1, 2], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const policy = spring({frame: frame - policyAt, fps, config: {damping: 10}});
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 900}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{background: C.offwhite, color: C.ink, fontFamily: FONT, fontWeight: 800, fontSize: 32, padding: '8px 18px', borderRadius: RADIUS, transform: `scale(${date})`}}>23 Nov 2026</div>
          <div style={{opacity: launch, transform: `translateX(${(1 - launch) * 60}px)`}}>
            <Label>Anthropic launches</Label>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 56, color: C.offwhite, lineHeight: 1}}>Claude Ship</div>
          </div>
        </div>
        <div style={{position: 'relative', display: 'flex', justifyContent: 'space-between', marginTop: 70}}>
          {steps.map((s, i) => {
            const done = frame >= at[i] + 10;
            const tick = interpolate(frame - at[i] - 10, [0, 10], [0, 1], clamp);
            const p = spring({frame: frame - (at[i] - 8), fps, config: {damping: 11}});
            return (
              <div key={s} style={{...card, width: 260, padding: '20px 0', textAlign: 'center', background: done ? C.blue : card.background, opacity: 0.3 + 0.7 * p}}>
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 46, color: C.offwhite}}>{s}</div>
                <div style={{height: 50, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>{done && <Check p={tick} size={46} />}</div>
              </div>
            );
          })}
          {/* the pull request travelling through the agents */}
          {frame >= at[0] - 4 && (
            <div style={{position: 'absolute', top: -62, left: 130 + prPos * 320 - 75, width: 150, textAlign: 'center', background: C.offwhite, color: C.ink, fontFamily: 'Menlo, Consolas, monospace', fontWeight: 700, fontSize: 28, padding: '6px 0', borderRadius: RADIUS, boxShadow: '0 10px 24px rgba(6,13,26,0.6)'}}>
              PR #128
            </div>
          )}
        </div>
        <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 12, opacity: policy, transform: `translateY(${(1 - policy) * 14}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, border: `2px dashed ${C.mist}`, borderRadius: RADIUS, padding: '6px 14px'}}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={C.offwhite} strokeWidth="2.2">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.offwhite}}>only where policy allows</div>
          </div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 3. 40%+ of pull requests started with an agent ----------
export const FortyPercent: React.FC<{devAt: number}> = ({devAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const n = Math.round(interpolate(frame, [devAt, devAt + 30], [0, 40], {...clamp, easing: Easing.out(Easing.cubic)}));
  const lit = Math.min(4, Math.floor(interpolate(frame, [devAt, devAt + 30], [0, 4.99], clamp)));
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 900}}>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 24}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 170, lineHeight: 0.85, letterSpacing: -6, color: C.offwhite}}>{n}%+</div>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 36, color: C.offwhite, paddingBottom: 12, whiteSpace: 'nowrap'}}>
            of pull requests
            <br />
            started with an agent
          </div>
        </div>
        <div style={{display: 'flex', gap: 12, marginTop: 26}}>
          {Array.from({length: 10}).map((_, i) => {
            const on = i < lit;
            const p = spring({frame: frame - 4 - i * 2, fps, config: {damping: 12}});
            return (
              <div key={i} style={{flex: 1, height: 84, borderRadius: RADIUS, background: on ? C.blue : 'rgba(232,236,245,0.1)', border: `2px solid rgba(232,236,245,${on ? 0.7 : 0.25})`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${(1 - p) * 40}px)`, opacity: p}}>
                {on ? <Sparkle size={34} /> : <div style={{fontFamily: 'Menlo, monospace', fontSize: 24, color: C.mist}}>PR</div>}
              </div>
            );
          })}
        </div>
        <div style={{fontFamily: FONT, fontWeight: 500, fontSize: 26, color: C.mist, opacity: 0.8, marginTop: 16}}>Source: GitHub, as of September 2026</div>
      </div>
    </TopZone>
  );
};

// ---------- 4. The quality question does not go away; it may miss issues ----------
export const QualityGap: React.FC<{missAt: number; securityAt: number}> = ({missAt, securityAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const shield = spring({frame: frame - 2, fps, config: {damping: 10}});
  const wobble = frame < missAt ? Math.sin(frame / 4) * 4 : 0;
  const scan = interpolate(frame, [missAt - 20, missAt + 40], [0, 1], clamp);
  const issues: [string, number][] = [
    ['Bugs', missAt],
    ['Security vulnerabilities', securityAt],
    ['Other issues', securityAt + 28],
  ];
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 36, width: 900}}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, transform: `scale(${shield}) rotate(${wobble}deg)`}}>
          <Shield size={170}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 96, color: C.offwhite}}>?</div>
          </Shield>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.offwhite, textAlign: 'center'}}>
            The quality
            <br />
            question stays
          </div>
        </div>
        <div style={{flex: 1, position: 'relative'}}>
          <Label>An agent review may miss</Label>
          <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 14}}>
            {issues.map(([t, at], i) => {
              const p = spring({frame: frame - at, fps, config: {damping: 9, stiffness: 200}});
              // issues "slip through": slide in from the left past the scan line
              return (
                <div key={t} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '12px 20px', borderRadius: RADIUS, background: 'rgba(232,236,245,0.08)', border: '2px solid rgba(232,236,245,0.25)', opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * -260}px)`}}>
                  <div style={{width: 40, height: 40, borderRadius: 20, background: i === 0 ? C.gold : C.offwhite, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 28}}>!</div>
                  <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.offwhite}}>{t}</div>
                </div>
              );
            })}
          </div>
          <div style={{position: 'absolute', top: 40, bottom: -10, left: `${scan * 100}%`, width: 5, background: C.mist, boxShadow: `0 0 20px ${C.mist}`, opacity: scan > 0 && scan < 1 ? 0.8 : 0}} />
          <div style={{fontFamily: FONT, fontWeight: 500, fontSize: 24, color: C.mist, opacity: 0.8, marginTop: 14}}>Source: Anthropic</div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 5. Somebody decides: who signs off, who answers ----------
export const WhoDecides: React.FC<{answersAt: number; wrongAt: number}> = ({answersAt, wrongAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const rows: [string, number][] = [
    ['Who signs off?', 0],
    ['Who answers when it goes wrong?', answersAt],
  ];
  const warn = spring({frame: frame - wrongAt, fps, config: {damping: 8}});
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 880}}>
        <Label>Somebody still decides</Label>
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 16}}>
          {rows.map(([t, at], i) => {
            const p = spring({frame: frame - at, fps, config: {damping: 12}});
            const live = frame >= at;
            return (
              <div key={t} style={{...card, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, padding: '20px 26px', opacity: 0.25 + 0.75 * p, transform: `translateX(${(1 - p) * 80}px)`}}>
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.offwhite, whiteSpace: 'nowrap'}}>{t}</div>
                <div style={{display: 'flex', alignItems: 'center', gap: 10, width: 150, flexShrink: 0, height: 64, borderRadius: RADIUS, border: `3px ${live ? 'solid' : 'dashed'} ${live ? C.offwhite : 'rgba(232,236,245,0.4)'}`, paddingLeft: 16, background: i === 1 && warn > 0.1 ? C.blue : 'transparent'}}>
                  <svg width="34" height="34" viewBox="0 0 24 30">
                    <circle cx="12" cy="7" r="5" fill="none" stroke={C.offwhite} strokeWidth="2" />
                    <path d="M2 29c0-6 4-10 10-10s10 4 10 10" fill="none" stroke={C.offwhite} strokeWidth="2" />
                  </svg>
                  <div style={{width: 4, height: 36, background: C.offwhite, opacity: live && Math.floor(frame / 8) % 2 === 0 ? 1 : 0}} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 6. The MSP opportunity: from writing software to managing its reliability ----------
export const MSPOpportunity: React.FC<{mayAt: number; butAt: number}> = ({mayAt, butAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const head = spring({frame: frame - 2, fps, config: {damping: 12}});
  const strike = interpolate(frame, [mayAt + 10, mayAt + 22], [0, 1], clamp);
  const b = spring({frame: frame - butAt, fps, config: {damping: 9, stiffness: 180}});
  const gauge = interpolate(frame, [butAt + 8, butAt + 40], [-80, 60], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 900}}>
        <div style={{opacity: head}}>
          <Label>The next MSP opportunity</Label>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 18}}>
          <div style={{...card, padding: '24px 22px', position: 'relative', opacity: 1 - 0.5 * strike}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: C.offwhite, whiteSpace: 'nowrap'}}>Writing software</div>
            <div style={{position: 'absolute', left: 16, right: 16, top: '50%', height: 6, background: C.offwhite, borderRadius: 3, transform: `scaleX(${strike})`, transformOrigin: 'left'}} />
          </div>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 60, color: C.mist, opacity: b}}>→</div>
          <div style={{flex: 1, padding: '20px 22px', borderRadius: RADIUS, background: C.blue, border: `3px solid ${C.mist}`, display: 'flex', alignItems: 'center', gap: 16, opacity: b, transform: `scale(${0.6 + 0.4 * b})`}}>
            <svg width="100" height="70" viewBox="0 0 90 60">
              <path d="M8 52 A37 37 0 0 1 82 52" fill="none" stroke={C.mist} strokeOpacity="0.6" strokeWidth="6" strokeLinecap="round" />
              <line x1="45" y1="52" x2="45" y2="18" stroke={C.gold} strokeWidth="5" strokeLinecap="round" transform={`rotate(${gauge} 45 52)`} />
              <circle cx="45" cy="52" r="5" fill={C.offwhite} />
            </svg>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.offwhite, lineHeight: 1.1}}>
              Managing the reliability
              <br />
              of AI-written software
            </div>
          </div>
        </div>
      </div>
    </TopZone>
  );
};
