import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, RADIUS} from './brand';
import {wordStart} from './script';
import {Logo} from './Logo';

// ---------- helpers ----------
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const useEnterExit = (fade = 7) => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 16, stiffness: 180}});
  const exit = interpolate(frame, [durationInFrames - fade, durationInFrames], [1, 0], clamp);
  return {frame, fps, enter, exit, opacity: Math.min(enter * 1.4, 1) * exit};
};

export const Label: React.FC<{children: React.ReactNode; color?: string}> = ({children, color = C.mist}) => (
  <div
    style={{
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: 30,
      letterSpacing: 6,
      textTransform: 'uppercase',
      color,
    }}
  >
    {children}
  </div>
);

// Graphics zone above the speaker's head (speaker at 115%: head top ≈ y 665).
export const ZONE = {top: 205, height: 440, scale: 0.88};
export const TopZone: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <AbsoluteFill style={{top: ZONE.top, height: ZONE.height, left: 70, right: 70, width: 'auto', alignItems: 'center', justifyContent: 'center', ...style}}>
    <div style={{transform: `scale(${ZONE.scale})`}}>{children}</div>
  </AbsoluteFill>
);

export const card: React.CSSProperties = {
  background: 'rgba(232,236,245,0.07)',
  border: `2px solid rgba(232,236,245,0.22)`,
  borderRadius: RADIUS,
};

export const Check: React.FC<{p: number; size?: number}> = ({p, size = 64}) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="30" fill={C.blue} opacity={Math.min(p * 2, 1)} />
    <path
      d="M18 33 L28 43 L47 22"
      fill="none"
      stroke={C.offwhite}
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="44"
      strokeDashoffset={44 * (1 - p)}
    />
  </svg>
);

// ---------- A: Monday morning clock ----------
export const MondayClock: React.FC = () => {
  const {frame, enter, opacity} = useEnterExit();
  const sweep = interpolate(frame, [0, 22], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const hourAngle = 210 * sweep; // ends at 7 o'clock
  const minAngle = 360 * 3 * sweep;
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 50, transform: `translateY(${(1 - enter) * 40}px)`}}>
        <svg width="240" height="240" viewBox="0 0 240 240">
          <circle cx="120" cy="120" r="110" fill="none" stroke={C.mist} strokeOpacity="0.35" strokeWidth="6" />
          {Array.from({length: 12}).map((_, i) => (
            <rect key={i} x="117" y="18" width="6" height="18" rx="2" fill={C.mist} opacity="0.6" transform={`rotate(${i * 30} 120 120)`} />
          ))}
          <rect x="114" y="62" width="12" height="62" rx="6" fill={C.offwhite} transform={`rotate(${hourAngle} 120 120)`} />
          <rect x="116" y="34" width="8" height="90" rx="4" fill={C.blue} stroke={C.mist} strokeWidth="2" transform={`rotate(${minAngle} 120 120)`} />
          <circle cx="120" cy="120" r="10" fill={C.offwhite} />
        </svg>
        <div>
          <Label>Monday</Label>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 130, color: C.offwhite, letterSpacing: -4, lineHeight: 1}}>
            07:00
          </div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- B: warehouse cut-away (full screen) ----------
export const Warehouse: React.FC = () => {
  const {frame, fps, opacity} = useEnterExit(6);
  const travel = interpolate(frame, [4, 48], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const startX = 150;
  const endX = 930;
  const x = startX + (endX - startX) * 0.5 * travel;
  const stopped = frame > 50;
  const stopP = spring({frame: frame - 50, fps, config: {damping: 12}});
  const pulse = ((frame - 50) % 24) / 24;
  const wobble = stopped ? Math.sin((frame - 50) * 1.6) * Math.max(0, 1 - (frame - 50) / 14) * 6 : 0;
  const pathY = 760;
  return (
    <AbsoluteFill
      style={{
        opacity,
        background: `linear-gradient(180deg, ${C.navy} 0%, ${C.ink} 100%)`,
        transform: `translateY(${(1 - Math.min(frame / 7, 1)) * 60}px)`,
      }}
    >
      {/* floor grid */}
      <svg width="1080" height="1920" style={{position: 'absolute'}}>
        {Array.from({length: 13}).map((_, i) => (
          <line key={'v' + i} x1={i * 90} y1="300" x2={i * 90} y2="1220" stroke={C.mist} strokeOpacity="0.07" strokeWidth="2" />
        ))}
        {Array.from({length: 11}).map((_, i) => (
          <line key={'h' + i} x1="0" y1={300 + i * 92} x2="1080" y2={300 + i * 92} stroke={C.mist} strokeOpacity="0.07" strokeWidth="2" />
        ))}
        {/* racks */}
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={110 + i * 225} y="400" width="180" height="230" rx="6" fill={C.mist} fillOpacity="0.08" stroke={C.mist} strokeOpacity="0.35" strokeWidth="3" />
            <rect x={110 + i * 225} y="890" width="180" height="230" rx="6" fill={C.mist} fillOpacity="0.08" stroke={C.mist} strokeOpacity="0.35" strokeWidth="3" />
          </g>
        ))}
        {/* planned path */}
        <line x1={startX} y1={pathY} x2={endX} y2={pathY} stroke={C.mist} strokeOpacity="0.35" strokeWidth="4" strokeDasharray="14 14" />
        {/* cleaned area */}
        <rect x={startX - 60} y={pathY - 70} width={Math.max(0, x - startX + 60)} height="140" fill={C.blue} fillOpacity="0.55" rx="6" />
        {/* pulse when stopped */}
        {stopped && (
          <circle cx={x} cy={pathY} r={80 + pulse * 120} fill="none" stroke={C.gold} strokeWidth="5" strokeOpacity={1 - pulse} />
        )}
        {/* robot */}
        <g transform={`translate(${x + wobble} ${pathY})`}>
          <rect x="-62" y="-62" width="124" height="124" rx="24" fill={C.offwhite} />
          <circle cx="0" cy="0" r="34" fill="none" stroke={C.navy} strokeWidth="8" strokeDasharray="12 8" transform={`rotate(${stopped ? 0 : frame * 18})`} />
          <circle cx="40" cy="-40" r="9" fill={stopped ? C.gold : C.blue} />
        </g>
      </svg>
      <div style={{position: 'absolute', top: 200, left: 90}}>
        <Label>Warehouse floor</Label>
      </div>
      {/* status chip */}
      <div
        style={{
          position: 'absolute',
          top: 1260,
          left: 90,
          right: 90,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: stopP,
          transform: `translateY(${(1 - stopP) * 20}px)`,
        }}
      >
        <div style={{background: C.gold, color: C.ink, fontFamily: FONT, fontWeight: 800, fontSize: 40, padding: '12px 26px', borderRadius: RADIUS, letterSpacing: 3}}>
          STOPPED
        </div>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 40, color: C.mist}}>Job 50% done</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- C: who gets the call ----------
export const IncomingCall: React.FC = () => {
  const {frame, enter, opacity} = useEnterExit();
  const ring = Math.sin(frame * 1.3) * 10;
  return (
    <TopZone style={{opacity}}>
      <div style={{...card, padding: '44px 56px', display: 'flex', alignItems: 'center', gap: 44, transform: `scale(${0.85 + enter * 0.15})`}}>
        <div style={{position: 'relative', width: 150, height: 150}}>
          {[0, 1].map((i) => {
            const p = ((frame + i * 10) % 20) / 20;
            return (
              <div key={i} style={{position: 'absolute', inset: -p * 50, borderRadius: '50%', border: `4px solid ${C.mist}`, opacity: (1 - p) * 0.5}} />
            );
          })}
          <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <svg width="78" height="78" viewBox="0 0 24 24" style={{transform: `rotate(${ring}deg)`}}>
              <path
                fill={C.offwhite}
                d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              />
            </svg>
          </div>
        </div>
        <div>
          <Label>Incoming service call</Label>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 96, color: C.offwhite, lineHeight: 1.05}}>Caller: ?</div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- D: Europe builds service robots ----------
export const Europe: React.FC = () => {
  const {frame, fps, opacity} = useEnterExit();
  const items = ['Cleaning', 'Logistics', 'Inspection'];
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 44}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
          <svg width="170" height="170" viewBox="0 0 170 170">
            {Array.from({length: 12}).map((_, i) => {
              const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
              const p = spring({frame: frame - i * 1.2, fps, config: {damping: 12}});
              return <circle key={i} cx={85 + Math.cos(a) * 66} cy={85 + Math.sin(a) * 66} r={9 * p} fill={C.mist} />;
            })}
          </svg>
          <div>
            <Label>Built in Europe</Label>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 84, color: C.offwhite, lineHeight: 1.05}}>Service robots</div>
          </div>
        </div>
        <div style={{display: 'flex', gap: 22}}>
          {items.map((it, i) => {
            const p = spring({frame: frame - 8 - i * 5, fps, config: {damping: 14}});
            return (
              <div key={it} style={{...card, padding: '18px 30px', fontFamily: FONT, fontWeight: 700, fontSize: 38, color: C.mist, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
                {it}
              </div>
            );
          })}
        </div>
      </div>
    </TopZone>
  );
};

// ---------- E: customer's shoes (perspective switch + viewfinder) ----------
export const CustomerView: React.FC = () => {
  const {frame, fps, opacity} = useEnterExit();
  const sw = spring({frame: frame - 14, fps, config: {damping: 15, stiffness: 140}});
  const corners = spring({frame: frame - 6, fps, config: {damping: 18}});
  const inset = 60 + (1 - corners) * 60;
  const L = 90;
  const cornerStyle = (pos: React.CSSProperties, b: React.CSSProperties): React.CSSProperties => ({
    position: 'absolute',
    width: L,
    height: L,
    ...pos,
    ...b,
  });
  const bw = `8px solid ${C.offwhite}`;
  return (
    <AbsoluteFill style={{opacity}}>
      {/* viewfinder around the speaker */}
      <div style={{position: 'absolute', top: 640 + (1 - corners) * 30, bottom: inset, left: inset + 60, right: inset + 60}}>
        <div style={cornerStyle({top: 0, left: 0}, {borderTop: bw, borderLeft: bw})} />
        <div style={cornerStyle({top: 0, right: 0}, {borderTop: bw, borderRight: bw})} />
        <div style={cornerStyle({bottom: 0, left: 0}, {borderBottom: bw, borderLeft: bw})} />
        <div style={cornerStyle({bottom: 0, right: 0}, {borderBottom: bw, borderRight: bw})} />
      </div>
      <TopZone>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36}}>
          <Label>Switch sides</Label>
          <div style={{position: 'relative', display: 'flex', ...card, borderRadius: 60, padding: 10}}>
            <div
              style={{
                position: 'absolute',
                top: 10,
                bottom: 10,
                left: 10 + sw * 330,
                width: 330,
                borderRadius: 50,
                background: C.blue,
              }}
            />
            {['Vendor', 'Customer'].map((t, i) => (
              <div
                key={t}
                style={{
                  position: 'relative',
                  width: 330,
                  textAlign: 'center',
                  padding: '26px 0',
                  fontFamily: FONT,
                  fontWeight: 800,
                  fontSize: 52,
                  color: C.offwhite,
                  opacity: i === 1 ? 0.45 + sw * 0.55 : 1 - sw * 0.55,
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
      </TopZone>
    </AbsoluteFill>
  );
};

// ---------- F: demo + machine checklist ----------
export const Checklist: React.FC<{secondAt: number}> = ({secondAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const rows = [
    {t: 'Demo seen', at: 0},
    {t: 'Machine fits', at: secondAt},
  ];
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 26, width: 760}}>
        {rows.map((r) => {
          const p = spring({frame: frame - r.at, fps, config: {damping: 14}});
          const tick = interpolate(frame - r.at, [4, 16], [0, 1], clamp);
          return (
            <div
              key={r.t}
              style={{...card, display: 'flex', alignItems: 'center', gap: 34, padding: '30px 40px', opacity: p, transform: `translateX(${(1 - p) * -80}px)`}}
            >
              <Check p={tick} size={84} />
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 70, color: C.offwhite}}>{r.t}</div>
            </div>
          );
        })}
      </div>
    </TopZone>
  );
};

// ---------- G: before you sign ----------
export const Contract: React.FC<{questionAt: number}> = ({questionAt}) => {
  const {frame, fps, enter, opacity} = useEnterExit();
  const sig = interpolate(frame, [10, 40], [0, 0.55], clamp); // pen stops halfway
  const q = spring({frame: frame - questionAt, fps, config: {damping: 9, stiffness: 200}});
  return (
    <TopZone style={{opacity}}>
      <div style={{position: 'relative', transform: `translateY(${(1 - enter) * 40}px) rotate(-2deg)`}}>
        <div style={{width: 720, padding: '44px 54px', background: C.offwhite, borderRadius: RADIUS}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 46, color: C.ink}}>Purchase agreement</div>
          <div style={{fontFamily: FONT, fontWeight: 500, fontSize: 28, color: C.ink, opacity: 0.6, marginTop: 4}}>Service robot · 1 unit</div>
          {[88, 74, 92, 60].map((w, i) => (
            <div key={i} style={{height: 14, width: `${w}%`, background: C.mist, borderRadius: 4, marginTop: i === 0 ? 34 : 16}} />
          ))}
          <svg width="600" height="110" viewBox="0 0 600 110" style={{marginTop: 24}}>
            <path
              d="M10 70 C 50 10, 80 100, 120 55 S 190 20, 220 70 S 300 90, 330 40 S 420 30, 460 75 S 540 60, 590 50"
              fill="none"
              stroke={C.blue}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="900"
              strokeDashoffset={900 * (1 - sig)}
            />
            <line x1="0" y1="96" x2="600" y2="96" stroke={C.ink} strokeWidth="3" />
          </svg>
          <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 24, color: C.ink, opacity: 0.6}}>Signature</div>
        </div>
        <div
          style={{
            position: 'absolute',
            right: -40,
            top: -46,
            background: C.blue,
            color: C.offwhite,
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 44,
            padding: '18px 30px',
            borderRadius: RADIUS,
            transform: `scale(${q}) rotate(4deg)`,
            boxShadow: '0 12px 40px rgba(6,13,26,0.5)',
          }}
        >
          1 question
        </div>
      </div>
    </TopZone>
  );
};

// ---------- H: the customer's question (full screen quote) ----------
export const QuoteCard: React.FC<{words: {text: string; start: number; end: number}[]; sceneStart: number}> = ({words, sceneStart}) => {
  const {frame, fps, enter, opacity} = useEnterExit(6);
  const t = sceneStart + frame / fps;
  return (
    <AbsoluteFill
      style={{
        opacity,
        background: `linear-gradient(160deg, ${C.navy} 0%, ${C.ink} 100%)`,
        padding: '0 90px',
        justifyContent: 'center',
      }}
    >
      <div style={{fontFamily: 'Georgia, serif', fontSize: 320, lineHeight: 0.6, color: C.gold, height: 150, transform: `scale(${enter})`, transformOrigin: 'left'}}>
        &ldquo;
      </div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: '4px 22px', marginTop: 30}}>
        {words.map((w, i) => {
          const on = t >= w.start;
          const active = t >= w.start && t < w.end + 0.06;
          return (
            <span
              key={i}
              style={{
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 104,
                lineHeight: 1.12,
                letterSpacing: -3,
                color: C.offwhite,
                opacity: on ? 1 : 0.18,
                background: active ? C.blue : 'transparent',
                borderRadius: RADIUS,
                padding: '0 10px',
                margin: '0 -10px',
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
      <div style={{marginTop: 60}}>
        <Label>The question every buyer asks</Label>
      </div>
    </AbsoluteFill>
  );
};

// ---------- I: the dealer's quote with empty service fields ----------
export const DealerQuote: React.FC<{nameAt: number; responseAt: number; endAt: number}> = ({nameAt, responseAt, endAt}) => {
  const {frame, fps, enter, opacity} = useEnterExit();
  const field = (label: string, at: number) => {
    const live = frame >= at;
    const p = spring({frame: frame - at, fps, config: {damping: 14}});
    const cursorOn = live && Math.floor(frame / 8) % 2 === 0;
    return (
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 20}}>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 36, color: C.ink}}>{label}</div>
        <div
          style={{
            width: 300,
            height: 64,
            borderRadius: RADIUS,
            border: `${live ? 5 : 3}px ${live ? 'solid' : 'dashed'} ${live ? C.blue : 'rgba(6,13,26,0.3)'}`,
            background: live ? `rgba(0,20,137,${0.06 * p})` : 'transparent',
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 18,
            transform: `scale(${1 + 0.05 * p * (frame - at < 12 ? 1 : 0)})`,
          }}
        >
          <div style={{width: 4, height: 36, background: C.blue, opacity: cursorOn ? 1 : 0}} />
        </div>
      </div>
    );
  };
  const stamp = spring({frame: frame - endAt, fps, config: {damping: 10, stiffness: 220}});
  return (
    <TopZone style={{opacity}}>
      <div style={{position: 'relative', transform: `translateY(${(1 - enter) * 40}px)`}}>
        <div style={{width: 780, padding: '40px 50px', background: C.offwhite, borderRadius: RADIUS}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 50, color: C.ink, letterSpacing: 2}}>QUOTE</div>
            <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 26, color: C.blue}}>Dealer proposal</div>
          </div>
          {['Service robot', 'Delivery & installation'].map((r) => (
            <div key={r} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18, paddingBottom: 14, borderBottom: `2px solid ${C.mist}`}}>
              <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 34, color: C.ink}}>{r}</div>
              <Check p={1} size={46} />
            </div>
          ))}
          {field('Service contact', nameAt)}
          {field('Response time', responseAt)}
        </div>
        <div
          style={{
            position: 'absolute',
            right: -30,
            bottom: -40,
            border: `6px solid ${C.blue}`,
            background: C.offwhite,
            color: C.blue,
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 46,
            letterSpacing: 4,
            padding: '10px 26px',
            borderRadius: RADIUS,
            transform: `scale(${stamp === 0 ? 0 : 2 - stamp}) rotate(-8deg)`,
            opacity: stamp,
          }}
        >
          MISSING?
        </div>
      </div>
    </TopZone>
  );
};

// ---------- J: end card ----------
export const EndCard: React.FC = () => {
  const {frame, fps} = useEnterExit(1);
  const s = (d: number) => spring({frame: frame - d, fps, config: {damping: 16}});
  const fadeIn = interpolate(frame, [0, 8], [0, 1], clamp);
  return (
    <AbsoluteFill
      style={{
        opacity: fadeIn,
        background: `linear-gradient(180deg, ${C.navy} 0%, ${C.ink} 100%)`,
        justifyContent: 'center',
        padding: '0 90px',
      }}
    >
      <div style={{opacity: s(0), transform: `scale(${0.85 + s(0) * 0.15})`, transformOrigin: 'left center'}}>
        <Logo size={300} />
      </div>
      <div style={{height: 4, width: 120 * s(4), background: C.blue, marginTop: 34, borderRadius: 2, boxShadow: `0 0 0 1px ${C.mist}33`}} />
      <div style={{marginTop: 60, fontFamily: FONT, fontWeight: 800, fontSize: 82, lineHeight: 1.08, letterSpacing: -2, color: C.offwhite}}>
        <div style={{opacity: s(6), transform: `translateY(${(1 - s(6)) * 30}px)`}}>The robot may become a commodity.</div>
        <div style={{opacity: s(16), transform: `translateY(${(1 - s(16)) * 30}px)`, color: C.mist, marginTop: 24}}>
          Managing the outcome shouldn&rsquo;t.
        </div>
      </div>
      <div style={{marginTop: 90, opacity: s(30), transform: `translateY(${(1 - s(30)) * 30}px)`}}>
        <div style={{display: 'inline-block', background: C.gold, color: C.ink, fontFamily: FONT, fontWeight: 800, fontSize: 44, padding: '26px 40px', borderRadius: RADIUS}}>
          Start with the 2030 Workplace Scan
        </div>
        <div style={{marginTop: 26, fontFamily: FONT, fontWeight: 600, fontSize: 40, color: C.mist}}>salesprofessor.ai</div>
      </div>
    </AbsoluteFill>
  );
};

export {wordStart};
