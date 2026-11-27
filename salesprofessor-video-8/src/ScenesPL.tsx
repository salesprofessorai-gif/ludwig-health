import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring} from 'remotion';
import {C, FONT, RADIUS} from './brand';
import {card, Check, clamp, Label, TopZone, useEnterExit} from './Scenes';
import {RobotIcon} from './ScenesRB';
import {Sparkle} from './ScenesBV';

const Cross: React.FC<{size?: number; color?: string}> = ({size = 40, color = C.offwhite}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M6 6l12 12M18 6L6 18" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
  </svg>
);

// ---------- 1. Agent gives a wrong answer: who pays? ----------
export const WrongAnswer: React.FC<{whoAt: number}> = ({whoAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const q = spring({frame: frame - 2, fps, config: {damping: 12}});
  const a = spring({frame: frame - 16, fps, config: {damping: 12}});
  const wrong = frame > 40;
  const glitch = wrong && frame < 52 ? (Math.floor(frame / 2) % 2 ? 6 : -6) : 0;
  const stamp = spring({frame: frame - whoAt, fps, config: {damping: 8, stiffness: 220}});
  return (
    <TopZone style={{opacity}}>
      <div style={{position: 'relative', width: 860}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
          <div style={{alignSelf: 'flex-start', background: 'rgba(232,236,245,0.12)', border: '2px solid rgba(232,236,245,0.25)', borderRadius: 28, padding: '18px 30px', opacity: q, transform: `translateX(${(1 - q) * -80}px)`}}>
            <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 26, color: C.mist}}>Customer</div>
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 48, color: C.offwhite}}>Is this covered?</div>
          </div>
          <div style={{alignSelf: 'flex-end', display: 'flex', alignItems: 'center', gap: 16, background: C.offwhite, borderRadius: 28, padding: '18px 30px', opacity: a, transform: `translateX(${(1 - a) * 80 + glitch}px)`}}>
            <RobotIcon size={56} color={C.ink} />
            <div>
              <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 26, color: C.ink, opacity: 0.6}}>AI agent</div>
              <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 48, color: C.ink, textDecoration: wrong ? 'line-through' : 'none'}}>Yes, fully covered.</div>
            </div>
            {wrong && (
              <div style={{width: 60, height: 60, borderRadius: 30, background: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Cross size={34} />
              </div>
            )}
          </div>
        </div>
        <div style={{position: 'absolute', right: 0, top: -6, background: C.gold, color: C.ink, fontFamily: FONT, fontWeight: 800, fontSize: 64, padding: '10px 30px', borderRadius: RADIUS, opacity: stamp, transform: `scale(${stamp === 0 ? 0 : 2 - stamp}) rotate(5deg)`}}>WHO PAYS?</div>
      </div>
    </TopZone>
  );
};

// ---------- 2. 9 December 2026: new EU product liability rules ----------
export const DateRules: React.FC<{newAt: number; coverAt: number; inclAt: number; placedAt: number}> = ({newAt, coverAt, inclAt, placedAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const cal = spring({frame: frame - 2, fps, config: {damping: 10}});
  const t = spring({frame: frame - newAt, fps, config: {damping: 12}});
  const chip = (at: number) => spring({frame: frame - at, fps, config: {damping: 9, stiffness: 200}});
  const pl = spring({frame: frame - placedAt, fps, config: {damping: 13}});
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 40, width: 900}}>
        <div style={{position: 'relative', width: 270, flexShrink: 0, transform: `scale(${cal}) rotateX(${(1 - cal) * 90}deg)`}}>
          <svg width="330" height="330" viewBox="0 0 330 330" style={{position: 'absolute', left: -30, top: -30}}>
            {Array.from({length: 12}).map((_, i) => {
              const ang = (i / 12) * Math.PI * 2 + frame / 60;
              return <circle key={i} cx={165 + Math.cos(ang) * 158} cy={165 + Math.sin(ang) * 158} r={6} fill={C.mist} opacity={0.6} />;
            })}
          </svg>
          <div style={{borderRadius: RADIUS, overflow: 'hidden', background: C.offwhite, textAlign: 'center'}}>
            <div style={{background: C.blue, color: C.offwhite, fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: 4, padding: '10px 0'}}>DECEMBER</div>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 150, color: C.ink, lineHeight: 1.05, letterSpacing: -4}}>9</div>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.ink, paddingBottom: 12}}>2026</div>
          </div>
        </div>
        <div style={{flex: 1}}>
          <div style={{opacity: t, transform: `translateY(${(1 - t) * 20}px)`}}>
            <Label>New EU rules</Label>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 54, color: C.offwhite, lineHeight: 1.05, marginTop: 6}}>Product liability</div>
          </div>
          <div style={{display: 'flex', gap: 12, marginTop: 18}}>
            {[
              ['Software', coverAt],
              ['incl. AI', inclAt],
            ].map(([txt, at]) => {
              const p = chip(at as number);
              return (
                <div key={txt as string} style={{display: 'flex', alignItems: 'center', gap: 10, background: C.blue, color: C.offwhite, fontFamily: FONT, fontWeight: 800, fontSize: 40, padding: '10px 20px', borderRadius: RADIUS, opacity: Math.min(1, p * 1.5), transform: `scale(${0.4 + 0.6 * p})`}}>
                  {txt === 'incl. AI' && <Sparkle size={30} />}
                  {txt}
                </div>
              );
            })}
          </div>
          <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 30, color: C.mist, marginTop: 16, opacity: pl}}>placed on the market from that date</div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 3. Sell or run AI agents: this date matters to you ----------
export const AppliesToYou: React.FC<{thatAt: number}> = ({thatAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const s1 = spring({frame: frame - 2, fps, config: {damping: 11}});
  const s2 = spring({frame: frame - 8, fps, config: {damping: 11}});
  const hit = spring({frame: frame - thatAt, fps, config: {damping: 9}});
  const rings = (frame % 24) / 24;
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
          {[
            ['You sell AI agents', s1],
            ['You run AI agents', s2],
          ].map(([t, p]) => (
            <div key={t as string} style={{...card, display: 'flex', alignItems: 'center', gap: 14, padding: '18px 26px', fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.offwhite, transform: `translateX(${(1 - (p as number)) * -300}px)`}}>
              <RobotIcon size={46} spin={frame * 8} />
              {t}
            </div>
          ))}
        </div>
        <div style={{position: 'relative', width: 230, height: 230, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: hit, transform: `scale(${0.5 + 0.5 * hit})`}}>
          {[0, 0.5].map((o) => {
            const p = (rings + o) % 1;
            return <div key={o} style={{position: 'absolute', inset: 40 - p * 40, borderRadius: '50%', border: `4px solid ${C.mist}`, opacity: 1 - p}} />;
          })}
          <div style={{width: 170, height: 170, borderRadius: '50%', background: C.blue, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.offwhite, lineHeight: 1.1}}>
              9 Dec
              <br />
              matters
              <br />
              to you
            </div>
          </div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 4. The liability chain (build, land, climb, stop with you) ----------
type ChainProps = {
  nodeAt: number[]; // 5 nodes appear
  wrongAt: number;
  notTopAt: number;
  landAt: number;
  warrantyAt: number;
  indemnityAt: number;
  capAt: number;
  stopAt: number;
};
export const LiabilityChain: React.FC<ChainProps> = ({nodeAt, wrongAt, notTopAt, landAt, warrantyAt, indemnityAt, capAt, stopAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const names = ['Model provider', 'Builder', 'MSP', 'Business', 'Customer'];
  const X = (i: number) => 80 + i * 185; // node centres (900 wide)
  const NY = 170; // node centre y
  // claim token position (node index), moving right-to-left = "up the chain"
  const pos = interpolate(
    frame,
    [landAt, warrantyAt + 4, warrantyAt + 18, indemnityAt + 4, indemnityAt + 18, capAt + 4, capAt + 14, capAt + 26],
    [4, 4, 3, 3, 2, 2, 1.55, 2],
    {...clamp, easing: Easing.inOut(Easing.cubic)}
  );
  const drop = spring({frame: frame - landAt, fps, config: {damping: 9, stiffness: 160}});
  const tokenOn = frame >= landAt;
  const stopped = frame >= stopAt;
  const you = spring({frame: frame - stopAt, fps, config: {damping: 9}});
  const notTop = interpolate(frame, [notTopAt, notTopAt + 8], [0, 1], clamp);
  const terms: [string, number, number][] = [
    ['Warranty', 3, warrantyAt],
    ['Indemnity', 2, indemnityAt],
    ['Liability cap', 1, capAt],
  ];
  const broken = frame >= stopAt - 6;
  return (
    <TopZone style={{opacity}}>
      <div style={{position: 'relative', width: 900, height: 420}}>
        <div style={{position: 'absolute', top: 0, left: 0, right: 0, display: 'flex', justifyContent: 'space-between'}}>
          <Label>Top of the chain</Label>
          <Label>Bottom</Label>
        </div>
        {/* links */}
        {[0, 1, 2, 3].map((i) => {
          const vis = interpolate(frame, [nodeAt[i + 1], nodeAt[i + 1] + 8], [0, 1], clamp);
          const isBroken = i === 1 && broken;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: X(i) + 58,
                width: 185 - 116,
                top: NY - 3,
                height: 0,
                borderTop: `6px ${isBroken ? 'dashed' : 'solid'} rgba(232,236,245,${isBroken ? 0.35 : 0.6})`,
                opacity: vis,
                transform: isBroken ? `rotate(${Math.sin(frame / 2) * 3}deg)` : 'none',
              }}
            />
          );
        })}
        {/* contract terms on the links */}
        {terms.map(([t, link, at]) => {
          const p = spring({frame: frame - at, fps, config: {damping: 10, stiffness: 200}});
          const missing = link === 1 && broken;
          return (
            <div
              key={t}
              style={{
                position: 'absolute',
                left: X(link) + 92 - 90,
                width: 180,
                top: NY + 118,
                textAlign: 'center',
                opacity: Math.min(1, p * 1.5),
                transform: `scale(${0.5 + 0.5 * p})`,
              }}
            >
              <div style={{display: 'inline-block', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 800, fontSize: 25, color: missing ? C.mist : C.offwhite, padding: '6px 12px', borderRadius: RADIUS, background: missing ? 'transparent' : C.blue, border: missing ? '2px dashed rgba(232,236,245,0.5)' : '2px solid transparent', textDecoration: missing ? 'line-through' : 'none'}}>
                {t}
              </div>
              {missing && <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C.mist, marginTop: 4}}>missing</div>}
            </div>
          );
        })}
        {/* nodes */}
        {names.map((n, i) => {
          const p = spring({frame: frame - nodeAt[i], fps, config: {damping: 10, stiffness: 180}});
          const isYou = i === 2 && stopped;
          const dim = i === 0 ? 1 - 0.5 * notTop : 1;
          return (
            <div key={n} style={{position: 'absolute', left: X(i) - 80, top: NY - 58, width: 160, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, p * 1.5) * dim, transform: `scale(${(0.4 + 0.6 * p) * (isYou ? 1 + 0.12 * you : 1)})`}}>
              <div style={{width: 116, height: 116, borderRadius: '50%', background: isYou ? C.gold : i === 4 ? C.offwhite : C.blue, border: `3px solid ${C.mist}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: isYou ? 40 : 46, color: isYou || i === 4 ? C.ink : C.offwhite}}>
                {isYou ? 'YOU' : i + 1}
              </div>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.offwhite, textAlign: 'center', marginTop: 8, lineHeight: 1.1}}>{n}</div>
            </div>
          );
        })}
        {/* not at the top */}
        <div style={{position: 'absolute', left: X(0) - 26, top: NY - 122, opacity: notTop * (frame < landAt + 20 ? 1 : 0)}}>
          <Cross size={52} />
        </div>
        {/* wrong answer at the customer */}
        <div style={{position: 'absolute', left: X(4) - 85, top: 26, width: 170, textAlign: 'center', opacity: interpolate(frame, [wrongAt, wrongAt + 8], [0, 1], clamp) * (tokenOn ? 0 : 1), fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.mist}}>
          wrong answer
        </div>
        {/* claim token */}
        {tokenOn && (
          <div
            style={{
              position: 'absolute',
              left: X(pos) - 64,
              top: NY - 116 - (1 - drop) * 120,
              width: 128,
              textAlign: 'center',
              background: C.offwhite,
              color: C.ink,
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 30,
              letterSpacing: 2,
              padding: '6px 0',
              borderRadius: RADIUS,
              boxShadow: '0 10px 24px rgba(6,13,26,0.6)',
            }}
          >
            CLAIM
          </div>
        )}
        {/* stops with you */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', opacity: you, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.offwhite}}>
          Term missing? The claim stops with you.
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 5. Some liability cannot be contracted away ----------
export const NoContractingAway: React.FC<{cannotAt: number}> = ({cannotAt}) => {
  const {frame, fps, enter, opacity} = useEnterExit();
  const sign = interpolate(frame, [8, 30], [0, 1], clamp);
  const strike = interpolate(frame, [cannotAt, cannotAt + 10], [0, 1], clamp);
  const stamp = spring({frame: frame - cannotAt - 6, fps, config: {damping: 8, stiffness: 220}});
  return (
    <TopZone style={{opacity}}>
      <div style={{position: 'relative', transform: `translateY(${(1 - enter) * 40}px) rotate(-1.5deg)`}}>
        <div style={{width: 760, padding: '34px 44px', background: C.offwhite, borderRadius: RADIUS}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 42, color: C.ink}}>Your contract</div>
          {[86, 70].map((w, i) => (
            <div key={i} style={{height: 12, width: `${w}%`, background: C.mist, borderRadius: 4, marginTop: 14}} />
          ))}
          <div style={{position: 'relative', display: 'inline-block', marginTop: 18, fontFamily: FONT, fontWeight: 700, fontSize: 36, color: C.ink}}>
            Clause 9: all liability excluded
            <div style={{position: 'absolute', left: -6, top: '52%', height: 6, width: `calc(${strike * 100}% + 12px)`, background: C.blue, borderRadius: 3}} />
          </div>
          <svg width="560" height="70" viewBox="0 0 560 70" style={{marginTop: 10}}>
            <path d="M10 46 C 50 6, 80 66, 120 34 S 190 10, 220 46 S 300 60, 330 26 S 420 22, 460 50" fill="none" stroke={C.blue} strokeWidth="5" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - sign} />
            <line x1="0" y1="62" x2="560" y2="62" stroke={C.ink} strokeWidth="3" />
          </svg>
        </div>
        <div style={{position: 'absolute', right: -40, bottom: -50, border: `6px solid ${C.blue}`, background: C.offwhite, color: C.blue, fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: 2, padding: '10px 20px', borderRadius: RADIUS, textAlign: 'center', lineHeight: 1.15, opacity: stamp, transform: `scale(${stamp === 0 ? 0 : 2 - stamp}) rotate(-7deg)`}}>
          INJURY CLAIMS:
          <br />
          CANNOT BE CONTRACTED AWAY
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 6. Substantial modification -> you become the manufacturer ----------
export const BecomeManufacturer: React.FC<{modAt: number; roleAt: number}> = ({modAt, roleAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const card1 = spring({frame: frame - 2, fps, config: {damping: 12}});
  const wrench = frame >= modAt ? Math.sin((frame - modAt) / 2.5) * 30 * Math.max(0, 1 - (frame - modAt) / 40) : 0;
  const modified = frame >= modAt + 24;
  const role = spring({frame: frame - roleAt, fps, config: {damping: 8, stiffness: 200}});
  const flipped = frame >= roleAt;
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 34, width: 900}}>
        <div style={{...card, width: 400, padding: '26px 28px', opacity: card1, transform: `scale(${0.8 + 0.2 * card1})`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <RobotIcon size={70} spin={frame * 6} />
            <div>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 42, color: C.offwhite}}>AI agent</div>
              <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 32, color: modified ? C.offwhite : C.mist}}>{modified ? 'v2.0 · modified' : 'v1.0 · live'}</div>
            </div>
          </div>
          <div style={{marginTop: 18, display: 'flex', alignItems: 'center', gap: 14, opacity: frame >= modAt ? 1 : 0.25}}>
            <svg width="56" height="56" viewBox="0 0 24 24" style={{transform: `rotate(${wrench}deg)`}}>
              <path fill={C.offwhite} d="M22.7 19.3l-6.4-6.4a6 6 0 0 0-7.6-7.6l3.6 3.6-2.8 2.8-3.6-3.6a6 6 0 0 0 7.6 7.6l6.4 6.4a1 1 0 0 0 1.4 0l1.4-1.4a1 1 0 0 0 0-1.4z" />
            </svg>
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 32, color: C.offwhite}}>Substantial change after go-live</div>
          </div>
        </div>
        <div style={{flex: 1, textAlign: 'center'}}>
          <Label>Your role</Label>
          <div style={{marginTop: 14, display: 'inline-block', padding: '20px 30px', borderRadius: RADIUS, background: flipped ? C.gold : 'rgba(232,236,245,0.1)', color: flipped ? C.ink : C.offwhite, fontFamily: FONT, fontWeight: 800, fontSize: flipped ? 48 : 52, transform: flipped ? `scale(${role}) rotateY(${(1 - role) * 180}deg)` : 'none'}}>
            {flipped ? 'Manufacturer' : 'MSP'}
          </div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 7. Five questions ----------
export const FiveQuestions: React.FC<{at: number[]}> = ({at}) => {
  const {frame, fps, opacity} = useEnterExit();
  const qs = ['Promise more than your supplier?', 'Terms cover AI output?', 'Changes made and logged by whom?', 'Who decides it is wrong?', 'Does insurance cover it?'];
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 880}}>
        <Label>Before you sell an agent: 5 questions</Label>
        <div style={{display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14}}>
          {qs.map((q, i) => {
            const p = spring({frame: frame - at[i], fps, config: {damping: 11, stiffness: 180}});
            const active = frame >= at[i] && (i === 4 || frame < at[i + 1]);
            return (
              <div key={q} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '10px 22px', borderRadius: RADIUS, background: active ? C.blue : 'rgba(232,236,245,0.07)', border: '2px solid rgba(232,236,245,0.22)', opacity: 0.15 + 0.85 * p, transform: `translateX(${(1 - p) * 80}px)`}}>
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: C.mist, width: 34}}>{i + 1}</div>
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.offwhite}}>{q}</div>
              </div>
            );
          })}
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 8. Not legal advice ----------
export const NotLegalAdvice: React.FC<{lawyerAt: number}> = ({lawyerAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const s = spring({frame, fps, config: {damping: 12}});
  const l = spring({frame: frame - lawyerAt, fps, config: {damping: 12}});
  const tilt = Math.sin(frame / 10) * 6;
  return (
    <TopZone style={{opacity}}>
      <div style={{...card, display: 'flex', alignItems: 'center', gap: 34, padding: '34px 40px', width: 860, opacity: s, transform: `scale(${0.85 + 0.15 * s})`}}>
        <svg width="140" height="140" viewBox="0 0 64 64" fill="none" stroke={C.offwhite} strokeWidth="3.2" strokeLinecap="round">
          <line x1="32" y1="8" x2="32" y2="56" />
          <line x1="20" y1="56" x2="44" y2="56" />
          <g transform={`rotate(${tilt} 32 14)`}>
            <line x1="10" y1="14" x2="54" y2="14" />
            <path d="M10 14 L4 32 H16 Z" />
            <path d="M54 14 L48 32 H60 Z" />
          </g>
        </svg>
        <div>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 60, color: C.offwhite}}>Not legal advice</div>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 38, color: C.mist, marginTop: 10, opacity: l, transform: `translateY(${(1 - l) * 16}px)`}}>Talk to a lawyer before you change your contracts.</div>
        </div>
      </div>
    </TopZone>
  );
};

export {Check, AbsoluteFill};
