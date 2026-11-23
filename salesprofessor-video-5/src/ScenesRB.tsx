import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT, RADIUS} from './brand';
import {Logo} from './Logo';
import {card, Check, clamp, Label, TopZone, useEnterExit} from './Scenes';

// ---------- icons ----------
export const PrinterIcon: React.FC<{size?: number; color?: string}> = ({size = 150, color = C.offwhite}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth="3.5" strokeLinejoin="round">
    <rect x="16" y="6" width="32" height="14" rx="2" />
    <rect x="6" y="20" width="52" height="24" rx="4" />
    <rect x="16" y="36" width="32" height="22" rx="2" fill={C.navy} />
    <line x1="22" y1="44" x2="42" y2="44" />
    <line x1="22" y1="51" x2="36" y2="51" />
    <circle cx="49" cy="28" r="2.5" fill={color} />
  </svg>
);

export const RobotIcon: React.FC<{size?: number; color?: string; spin?: number}> = ({size = 150, color = C.offwhite, spin = 0}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth="3.5">
    <circle cx="32" cy="34" r="24" />
    <circle cx="32" cy="34" r="13" strokeDasharray="6 5" transform={`rotate(${spin} 32 34)`} />
    <rect x="26" y="6" width="12" height="6" rx="3" fill={color} />
    <circle cx="44" cy="22" r="3" fill={color} />
  </svg>
);

const PhoneIcon: React.FC<{size?: number}> = ({size = 70}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path
      fill={C.offwhite}
      d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
    />
  </svg>
);

const Pop: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties; from?: number}> = ({at, children, style, from = 0.4}) => {
  const frame = useCurrentFrame();
  const fps = 30;
  const p = spring({frame: frame - at, fps, config: {damping: 9, stiffness: 220}});
  return <div style={{opacity: Math.min(1, p * 1.5), transform: `scale(${from + (1 - from) * p})`, ...style}}>{children}</div>;
};

// ---------- 1+2. Printer stops -> robot stops -> who gets the call? ----------
export const WhoGetsTheCall: React.FC<{robotAt: number; questionAt: number}> = ({robotAt, questionAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const isRobot = frame >= robotAt;
  const local = isRobot ? frame - robotAt : frame;
  const shake = local > 10 && local < 24 ? Math.sin(local * 2.4) * 10 : 0;
  const swap = spring({frame: frame - robotAt, fps, config: {damping: 13}});
  const stopped = local > 10;
  const blink = stopped && Math.floor(local / 6) % 2 === 0;
  const ring = Math.sin(frame * 1.4) * 12;
  const q = spring({frame: frame - questionAt, fps, config: {damping: 6, stiffness: 180}});
  const bounce = frame > questionAt ? Math.abs(Math.sin((frame - questionAt) / 5)) * 14 : 0;
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
        <div style={{...card, width: 360, height: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, transform: `translateX(${shake}px)`}}>
          <div style={{transform: isRobot ? `scale(${swap}) rotate(${(1 - swap) * -90}deg)` : 'none'}}>
            {isRobot ? <RobotIcon size={170} spin={stopped ? 0 : frame * 12} /> : <PrinterIcon size={170} />}
          </div>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: 4, padding: '8px 18px', borderRadius: RADIUS, background: stopped ? C.gold : 'transparent', color: stopped ? C.ink : C.mist, opacity: stopped ? (blink ? 1 : 0.55) : 0.7}}>
            {stopped ? 'STOPPED' : isRobot ? 'CLEANING' : 'PRINTING'}
          </div>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, width: 380}}>
          <div style={{position: 'relative', width: 150, height: 150}}>
            {[0, 1].map((i) => {
              const p = ((frame + i * 10) % 20) / 20;
              return <div key={i} style={{position: 'absolute', inset: -p * 50, borderRadius: '50%', border: `4px solid ${C.mist}`, opacity: (1 - p) * 0.5}} />;
            })}
            <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${ring}deg)`}}>
              <PhoneIcon size={76} />
            </div>
          </div>
          {!isRobot ? (
            <Pop at={18}>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 58, color: C.offwhite}}>They call you</div>
            </Pop>
          ) : (
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 150, lineHeight: 1, color: C.offwhite, opacity: q, transform: `translateY(${-bounce}px) scale(${0.5 + 0.5 * q})`}}>?</div>
          )}
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 3. Ambassador announcement (full screen) ----------
export const Ambassador: React.FC = () => {
  const {frame, fps, opacity} = useEnterExit(6);
  const s = (d: number) => spring({frame: frame - d, fps, config: {damping: 12}});
  const burst = interpolate(frame, [10, 40], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const spin = frame * 0.6;
  return (
    <AbsoluteFill style={{opacity, background: `radial-gradient(ellipse at 50% 38%, #13234a 0%, ${C.navy} 50%, ${C.ink} 100%)`, alignItems: 'center', paddingTop: 220}}>
      {/* expanding ring of 12 stars */}
      <svg width="1080" height="900" style={{position: 'absolute', top: 120, left: 0}}>
        {Array.from({length: 12}).map((_, i) => {
          const a = (i / 12) * Math.PI * 2 + (spin * Math.PI) / 180;
          const r = 170 + burst * 300;
          return <circle key={i} cx={540 + Math.cos(a) * r} cy={420 + Math.sin(a) * r} r={10} fill={C.mist} opacity={0.25 + 0.55 * burst} />;
        })}
      </svg>
      <div style={{opacity: s(0), transform: `scale(${0.6 + 0.4 * s(0)})`}}>
        <Logo size={200} />
      </div>
      <div style={{marginTop: 30, opacity: s(8), transform: `translateY(${(1 - s(8)) * 40}px)`}}>
        <div style={{display: 'inline-block', background: C.gold, color: C.ink, fontFamily: FONT, fontWeight: 800, fontSize: 40, letterSpacing: 6, padding: '14px 30px', borderRadius: RADIUS}}>
          EUROPEAN AMBASSADOR
        </div>
      </div>
      <div style={{marginTop: 22, fontFamily: FONT, fontWeight: 600, fontSize: 38, color: C.mist, opacity: s(14)}}>for</div>
      {/* Partner logo (supplied by Edwin), shown unaltered; the rounded mask hides a few stray corner pixels */}
      <div
        style={{
          marginTop: 22,
          width: 330,
          height: 330,
          borderRadius: 28,
          overflow: 'hidden',
          boxShadow: `0 0 0 3px rgba(232,236,245,0.25), 0 24px 60px rgba(6,13,26,0.6)`,
          opacity: s(18),
          transform: `scale(${0.5 + 0.5 * s(18)}) rotate(${(1 - s(18)) * -8}deg)`,
        }}
      >
        <Img src={staticFile('crickets-logo.jpg')} style={{width: 346, height: 346, margin: -8}} />
      </div>
      <div style={{marginTop: 26, fontFamily: FONT, fontWeight: 800, fontSize: 84, letterSpacing: -2, color: C.offwhite, opacity: s(26), transform: `translateY(${(1 - s(26)) * 24}px)`}}>
        Crickets Continuum
      </div>
    </AbsoluteFill>
  );
};

// ---------- 4. Print & MPS dealers, timing matters ----------
export const TimingMatters: React.FC<{timingAt: number}> = ({timingAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const chips = ['Print dealers', 'MPS dealers'];
  const t = spring({frame: frame - timingAt, fps, config: {damping: 10}});
  const hand = frame * 9;
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 50}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
          {chips.map((c, i) => {
            const p = spring({frame: frame - i * 6, fps, config: {damping: 12}});
            return (
              <div key={c} style={{...card, padding: '22px 34px', fontFamily: FONT, fontWeight: 800, fontSize: 54, color: C.offwhite, transform: `translateX(${(1 - p) * -400}px)`}}>
                {c}
              </div>
            );
          })}
          <Label>Europe</Label>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, opacity: t, transform: `scale(${0.6 + 0.4 * t})`}}>
          <svg width="210" height="230" viewBox="0 0 100 110">
            <rect x="42" y="2" width="16" height="10" rx="3" fill={C.offwhite} />
            <circle cx="50" cy="62" r="44" fill="none" stroke={C.offwhite} strokeWidth="6" />
            <line x1="50" y1="62" x2="50" y2="28" stroke={C.gold} strokeWidth="6" strokeLinecap="round" transform={`rotate(${hand} 50 62)`} />
            <circle cx="50" cy="62" r="5" fill={C.offwhite} />
          </svg>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, color: C.offwhite}}>Timing matters</div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 5+6. Mature print vs growing robots ----------
export const MarketLines: React.FC<{robotsAt: number; grewAt: number}> = ({robotsAt, grewAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const W = 860;
  const H = 300;
  const printP = interpolate(frame, [4, 34], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const robotP = interpolate(frame, [robotsAt, grewAt + 20], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const n = Math.round(interpolate(frame, [grewAt, grewAt + 30], [0, 24], clamp));
  const badge = spring({frame: frame - grewAt, fps, config: {damping: 8, stiffness: 200}});
  // illustrative shapes only: a plateau and a rising curve
  const printPath = `M0 ${H * 0.45} C ${W * 0.3} ${H * 0.3}, ${W * 0.55} ${H * 0.32}, ${W} ${H * 0.34}`;
  const robotPath = `M0 ${H * 0.95} C ${W * 0.45} ${H * 0.9}, ${W * 0.7} ${H * 0.6}, ${W} ${H * 0.05}`;
  return (
    <TopZone style={{opacity}}>
      <div style={{width: W}}>
        <div style={{display: 'flex', gap: 34, marginBottom: 14}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <div style={{width: 30, height: 6, background: C.mist, borderRadius: 3}} />
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 32, color: C.mist}}>Office print: mature</div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, opacity: robotP > 0 ? 1 : 0.3}}>
            <div style={{width: 30, height: 6, background: C.offwhite, borderRadius: 3}} />
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 32, color: C.offwhite}}>Service robots</div>
          </div>
        </div>
        <div style={{position: 'relative'}}>
          <svg width={W} height={H} style={{overflow: 'visible'}}>
            <path d={printPath} fill="none" stroke={C.mist} strokeOpacity="0.7" strokeWidth="8" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - printP} />
            <path d={robotPath} fill="none" stroke={C.offwhite} strokeWidth="10" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - robotP} />
          </svg>
          <div
            style={{
              position: 'absolute',
              right: 10,
              top: 70,
              background: C.gold,
              color: C.ink,
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 72,
              padding: '10px 26px',
              borderRadius: RADIUS,
              transform: `scale(${badge}) rotate(${-4 * badge}deg)`,
            }}
          >
            +{n}%
          </div>
        </div>
        <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 28, color: C.mist, opacity: badge * 0.85, marginTop: 6}}>Global shipments of professional service robots, 2025</div>
      </div>
    </TopZone>
  );
};

// ---------- 7. Years -> decades ----------
export const YearsDecades: React.FC<{yearsAt: number; decadesAt: number}> = ({yearsAt, decadesAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const a1 = interpolate(frame, [4, yearsAt + 6], [0, 0.45], {...clamp, easing: Easing.out(Easing.cubic)});
  const a2 = interpolate(frame, [decadesAt - 4, decadesAt + 14], [0.45, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const len = frame >= decadesAt - 4 ? a2 : a1;
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 880}}>
        <Label>Opportunity for dealers</Label>
        <div style={{position: 'relative', height: 220, marginTop: 30}}>
          <div style={{position: 'absolute', top: 90, left: 0, height: 16, width: `${len * 92}%`, background: C.offwhite, borderRadius: 8}} />
          <div style={{position: 'absolute', top: 62, left: `calc(${len * 92}% - 6px)`, width: 0, height: 0, borderTop: '36px solid transparent', borderBottom: '36px solid transparent', borderLeft: `56px solid ${C.offwhite}`}} />
          <Pop at={yearsAt} style={{position: 'absolute', left: '28%', top: 130}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 64, color: C.mist}}>Years</div>
          </Pop>
          <Pop at={decadesAt} style={{position: 'absolute', right: 0, top: 130}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 84, color: C.offwhite}}>Decades</div>
          </Pop>
          <Pop at={2} style={{position: 'absolute', left: 0, top: 0}}>
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 40, color: C.offwhite}}>Grow</div>
          </Pop>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 8+9. Skills you have -> robotics ----------
export const SkillsToRobotics: React.FC<{ticks: number[]; mergeAt: number}> = ({ticks, mergeAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const skills = ['Fleets', 'Dispatch', 'Uptime'];
  const m = spring({frame: frame - mergeAt, fps, config: {damping: 14, stiffness: 120}});
  const robot = spring({frame: frame - mergeAt - 10, fps, config: {damping: 9}});
  return (
    <TopZone style={{opacity}}>
      <div style={{position: 'relative', width: 900, height: 420}}>
        {skills.map((s, i) => {
          const p = spring({frame: frame - (ticks[i] - 4), fps, config: {damping: 11}});
          const tick = interpolate(frame - ticks[i], [0, 10], [0, 1], clamp);
          const x0 = i * 300;
          const x = x0 + (300 - x0) * m;
          return (
            <div
              key={s}
              style={{
                ...card,
                position: 'absolute',
                left: x,
                top: 40 + m * 40,
                width: 280,
                padding: '26px 0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
                opacity: (0.25 + 0.75 * p) * (1 - m * 0.9),
                transform: `scale(${(0.7 + 0.3 * p) * (1 - m * 0.4)})`,
              }}
            >
              <Check p={tick} size={60} />
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 50, color: C.offwhite}}>{s}</div>
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 250, top: 30, width: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: robot, transform: `scale(${0.5 + 0.5 * robot})`}}>
          <div style={{width: 200, height: 200, borderRadius: '50%', background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 0 ${10 + Math.sin(frame / 5) * 6}px rgba(232,236,245,0.15)`}}>
            <RobotIcon size={140} spin={frame * 10} />
          </div>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 56, color: C.offwhite}}>Robotics</div>
          <Label>+ the right training</Label>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 10. Bundle into one monthly contract ----------
export const BundleContract: React.FC<{at: number[]}> = ({at}) => {
  const {frame, fps, opacity} = useEnterExit();
  const items = ['Robot', 'Monitoring', 'Maintenance'];
  const close = spring({frame: frame - (at[2] + 26), fps, config: {damping: 10}});
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 860}}>
        <div style={{display: 'flex', gap: 16, height: 120, alignItems: 'flex-end'}}>
          {items.map((it, i) => {
            const drop = spring({frame: frame - at[i], fps, config: {damping: 9, stiffness: 160}});
            return (
              <div key={it} style={{...card, background: 'rgba(232,236,245,0.14)', padding: '18px 26px', fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.offwhite, transform: `translateY(${(1 - drop) * -300 + close * 60}px)`, opacity: Math.min(1, drop * 2) * (1 - close)}}>
                {it}
              </div>
            );
          })}
        </div>
        <div style={{marginTop: 26, width: 760, borderRadius: RADIUS, background: C.offwhite, padding: '28px 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transform: `scale(${1 + 0.05 * close})`}}>
          <div>
            <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 28, color: C.ink, opacity: 0.6}}>Contract</div>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 58, color: C.ink}}>1 monthly contract</div>
          </div>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.blue, opacity: close}}>All-in</div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 11+12. Predictable cost / recurring revenue ----------
export const CostRevenue: React.FC<{revenueAt: number}> = ({revenueAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const r = spring({frame: frame - revenueAt, fps, config: {damping: 12}});
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', gap: 24, width: 900}}>
        <div style={{...card, flex: 1, padding: '26px 28px'}}>
          <Label>Customer</Label>
          <div style={{display: 'flex', gap: 10, alignItems: 'flex-end', height: 130, marginTop: 18}}>
            {Array.from({length: 8}).map((_, i) => {
              const p = spring({frame: frame - 4 - i * 3, fps, config: {damping: 12}});
              return <div key={i} style={{flex: 1, height: 100 * p, background: C.mist, opacity: 0.8, borderRadius: 4}} />;
            })}
          </div>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 42, color: C.offwhite, marginTop: 14}}>Predictable cost</div>
        </div>
        <div style={{...card, flex: 1, padding: '26px 28px', background: r > 0.05 ? C.blue : card.background, opacity: 0.3 + 0.7 * r, transform: `scale(${0.9 + 0.1 * r})`}}>
          <Label>You</Label>
          <div style={{height: 130, marginTop: 18, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <svg width="130" height="130" viewBox="0 0 24 24" style={{transform: `rotate(${frame * 6}deg)`}}>
              <path d="M20 12a8 8 0 1 1-2.34-5.66" fill="none" stroke={C.offwhite} strokeWidth="2.4" strokeLinecap="round" />
              <path d="M20 4v5h-5" fill="none" stroke={C.offwhite} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 42, color: C.offwhite, marginTop: 14}}>Recurring revenue</div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 13. End card ----------
export const EndCardRobot: React.FC = () => {
  const {frame, fps} = useEnterExit(1);
  const s = (d: number) => spring({frame: frame - d, fps, config: {damping: 14}});
  const fadeIn = interpolate(frame, [0, 8], [0, 1], clamp);
  const up = (d: number): React.CSSProperties => ({opacity: s(d), transform: `translateY(${(1 - s(d)) * 40}px)`});
  const pulse = 1 + 0.04 * Math.sin(frame / 6);
  return (
    <AbsoluteFill style={{opacity: fadeIn, background: `linear-gradient(180deg, ${C.navy} 0%, ${C.ink} 100%)`, padding: '0 90px 380px', justifyContent: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 30, ...up(0)}}>
        <Logo size={220} />
        <div style={{width: 150, height: 150, borderRadius: '50%', background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <RobotIcon size={104} spin={frame * 8} />
        </div>
      </div>
      <div style={{...up(6), marginTop: 46, fontFamily: FONT, fontWeight: 800, fontSize: 96, lineHeight: 1.04, letterSpacing: -3, color: C.offwhite}}>
        How ready is your
        <br />
        dealership?
      </div>
      <div style={{...up(14), marginTop: 26, fontFamily: FONT, fontWeight: 600, fontSize: 40, color: C.mist}}>Free managed robotics readiness assessment</div>
      <div style={{...up(22), marginTop: 44}}>
        <div style={{display: 'inline-block', background: C.gold, color: C.ink, fontFamily: FONT, fontWeight: 800, fontSize: 54, padding: '24px 46px', borderRadius: RADIUS, transform: `scale(${pulse})`}}>Comment ROBOT</div>
        <div style={{marginTop: 30, fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.offwhite}}>European ambassador for Crickets Continuum</div>
        <div style={{marginTop: 10, fontFamily: FONT, fontWeight: 500, fontSize: 28, color: C.mist, opacity: 0.75}}>Professor Max is an AI avatar.</div>
      </div>
    </AbsoluteFill>
  );
};
