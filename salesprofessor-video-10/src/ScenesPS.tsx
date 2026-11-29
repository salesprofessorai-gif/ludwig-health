import React from 'react';
import {Easing, interpolate, spring} from 'remotion';
import {C, FONT, RADIUS} from './brand';
import {card, clamp, Label, TopZone, useEnterExit} from './Scenes';
import {RobotIcon} from './ScenesRB';
import {Sparkle} from './ScenesBV';

const MonthChip: React.FC<{month: string; flip?: number}> = ({month, flip = 1}) => (
  <div style={{width: 150, borderRadius: RADIUS, overflow: 'hidden', background: C.offwhite, textAlign: 'center', transform: `rotateX(${(1 - flip) * 90}deg)`}}>
    <div style={{background: C.blue, height: 22}} />
    <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 50, color: C.ink, padding: '10px 0'}}>{month}</div>
  </div>
);

const StoreIcon: React.FC<{size?: number}> = ({size = 90}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={C.offwhite} strokeWidth="3.5" strokeLinejoin="round">
    <path d="M8 24l6-14h36l6 14" />
    <path d="M8 24h48v4a8 8 0 0 1-16 0 8 8 0 0 1-16 0 8 8 0 0 1-16 0z" />
    <path d="M12 34v22h40V34M26 56V42h12v14" />
  </svg>
);

const Pin: React.FC<{size?: number}> = ({size = 40}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path fill={C.offwhite} d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
);

// ---------- 1. October: robot makers look for distributors ----------
export const OctoberDistributors: React.FC<{robotAt: number}> = ({robotAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const m = spring({frame: frame - 2, fps, config: {damping: 11}});
  const r = spring({frame: frame - robotAt, fps, config: {damping: 11}});
  const travel = interpolate(frame, [robotAt + 10, robotAt + 50], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const st = spring({frame: frame - robotAt - 26, fps, config: {damping: 10}});
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 34, width: 900}}>
        <MonthChip month="OCT" flip={m} />
        <div style={{position: 'relative', flex: 1, height: 220}}>
          <div style={{position: 'absolute', left: 0, top: 30, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: r, transform: `scale(${0.6 + 0.4 * r})`}}>
            <div style={{width: 130, height: 130, borderRadius: '50%', background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <RobotIcon size={90} spin={frame * 8} />
            </div>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.offwhite}}>Robot makers</div>
          </div>
          <div style={{position: 'absolute', left: 150, right: 190, top: 92, height: 6, background: 'rgba(232,236,245,0.25)', borderRadius: 3}}>
            <div style={{height: '100%', width: `${travel * 100}%`, background: C.offwhite, borderRadius: 3}} />
          </div>
          <div style={{position: 'absolute', right: 0, top: 30, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: st, transform: `scale(${0.5 + 0.5 * st})`}}>
            <div style={{...card, width: 150, height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <StoreIcon />
            </div>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.offwhite}}>Distributors</div>
          </div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 2. November: who keeps the robots running once sold? ----------
export const NovemberQuestion: React.FC<{questionAt: number; whoAt: number; onceAt: number}> = ({questionAt, whoAt, onceAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const flip = spring({frame: frame - 2, fps, config: {damping: 10}});
  const sold = spring({frame: frame - onceAt, fps, config: {damping: 8, stiffness: 220}});
  const q = spring({frame: frame - whoAt, fps, config: {damping: 7, stiffness: 180}});
  const bounce = frame > whoAt ? Math.abs(Math.sin((frame - whoAt) / 5)) * 12 : 0;
  const label = spring({frame: frame - questionAt, fps, config: {damping: 12}});
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 34, width: 900}}>
        <MonthChip month="NOV" flip={flip} />
        <div style={{flex: 1}}>
          <div style={{opacity: label}}>
            <Label>The question changed</Label>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 28, marginTop: 16}}>
            <div style={{position: 'relative'}}>
              <div style={{width: 160, height: 160, borderRadius: '50%', background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <RobotIcon size={110} spin={frame * 4} />
              </div>
              <div style={{position: 'absolute', right: -40, top: -14, background: C.gold, color: C.ink, fontFamily: FONT, fontWeight: 800, fontSize: 30, padding: '6px 14px', borderRadius: RADIUS, transform: `scale(${sold === 0 ? 0 : 2 - sold}) rotate(12deg)`, opacity: sold}}>SOLD</div>
            </div>
            <div style={{opacity: q, transform: `translateY(${-bounce}px) scale(${0.5 + 0.5 * q})`}}>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 46, color: C.offwhite, lineHeight: 1.1}}>
                Who keeps it
                <br />
                running?
              </div>
            </div>
          </div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 3. McKinsey: $1 trillion, deployment & field ops vs hardware / software ----------
export const TrillionValue: React.FC<{physicalAt: number; byAt: number; withAt: number; hardwareAt: number}> = ({physicalAt, byAt, withAt, hardwareAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const head = spring({frame: frame - physicalAt, fps, config: {damping: 9}});
  const year = spring({frame: frame - byAt, fps, config: {damping: 10}});
  const bars = interpolate(frame, [withAt, withAt + 50], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const cmp = interpolate(frame, [hardwareAt, hardwareAt + 16], [0, 1], clamp);
  const pile = Math.min(1, head) * 1;
  const data: [string, number, boolean][] = [
    ['Hardware', 0.55, false],
    ['Software', 0.5, false],
    ['Deployment & field ops', 0.95, true],
  ];
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 900}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, opacity: pile, transform: `scale(${0.7 + 0.3 * head})`, transformOrigin: 'left center'}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 130, lineHeight: 0.9, letterSpacing: -5, color: C.offwhite}}>$1T+</div>
          <div>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <Sparkle size={30} />
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.offwhite}}>Physical AI value</div>
            </div>
            <div style={{display: 'inline-block', marginTop: 8, background: C.offwhite, color: C.ink, fontFamily: FONT, fontWeight: 800, fontSize: 32, padding: '4px 14px', borderRadius: RADIUS, transform: `scale(${year})`}}>by 2035</div>
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 22, height: 170, marginTop: 22, opacity: bars > 0 ? 1 : 0}}>
          {data.map(([t, h, strong]) => (
            <div key={t} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
              <div style={{width: '100%', height: 120 * h * (strong ? bars : Math.min(1, bars * 1.4)), background: strong ? C.offwhite : 'rgba(232,236,245,0.35)', borderRadius: RADIUS, boxShadow: strong && cmp > 0.5 ? `0 0 0 4px ${C.gold}` : 'none'}} />
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.offwhite, whiteSpace: 'nowrap'}}>{t}</div>
            </div>
          ))}
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10, fontFamily: FONT, fontWeight: 500, fontSize: 24, color: C.mist, opacity: 0.8}}>
          <span>Source: McKinsey · bars illustrative</span>
          <span style={{opacity: cmp}}>potentially worth more</span>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 4. Same month, three moves ----------
export const NewsTicker: React.FC<{at: number[]}> = ({at}) => {
  const {frame, fps, opacity} = useEnterExit();
  const items: [string, string, string][] = [
    ['Ghent', 'Volvo Cars trains Hexagon humanoids', 'Deployment'],
    ['Neuss', 'Pudu opens a European service hub', 'Service'],
    ['China', 'SoftBank–ABB robotics deal blocked in China', 'Control'],
  ];
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 900}}>
        <Label>At the same time</Label>
        <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 14}}>
          {items.map(([place, text, tag], i) => {
            const p = spring({frame: frame - at[i], fps, config: {damping: 11, stiffness: 180}});
            const active = frame >= at[i] && (i === 2 || frame < at[i + 1]);
            return (
              <div key={place} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 20px', borderRadius: RADIUS, background: active ? C.blue : 'rgba(232,236,245,0.07)', border: '2px solid rgba(232,236,245,0.25)', opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 500}px)`}}>
                <Pin size={40} />
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.mist, width: 100}}>{place}</div>
                <div style={{flex: 1, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.offwhite}}>{text}</div>
                <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 24, color: C.offwhite, border: `2px solid ${C.mist}`, borderRadius: RADIUS, padding: '2px 10px'}}>{tag}</div>
              </div>
            );
          })}
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 5. Back-flip vs. three months waiting for a spare part ----------
export const BackflipSLA: React.FC<{waitAt: number; breakAt: number}> = ({waitAt, breakAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  // the robot flips: jump up and rotate 360°
  const t = (frame % 45) / 45;
  const jump = Math.sin(Math.min(1, t * 1.6) * Math.PI) * 70;
  const rot = interpolate(t, [0.1, 0.55], [0, 360], clamp);
  const w = spring({frame: frame - waitAt, fps, config: {damping: 11}});
  const days = Math.round(interpolate(frame, [waitAt, breakAt], [0, 90], clamp));
  const br = spring({frame: frame - breakAt, fps, config: {damping: 7, stiffness: 220}});
  const shake = frame > breakAt && frame < breakAt + 12 ? Math.sin(frame * 3) * 8 : 0;
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', gap: 22, width: 900, alignItems: 'stretch'}}>
        <div style={{...card, flex: 1, padding: '20px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: 300}}>
          <div style={{transform: `translateY(${-jump}px) rotate(${rot}deg)`}}>
            <RobotIcon size={110} />
          </div>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.offwhite, marginTop: 20}}>Looks great</div>
        </div>
        <div style={{...card, flex: 1.3, padding: '24px 26px', opacity: 0.25 + 0.75 * w, transform: `translateX(${shake}px)`, background: br > 0.2 ? 'rgba(232,236,245,0.04)' : card.background}}>
          <Label>Waiting for a spare part</Label>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 10}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 110, color: C.offwhite, lineHeight: 1, letterSpacing: -4}}>{days}</div>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.mist}}>days</div>
          </div>
          <div style={{marginTop: 18, display: 'inline-flex', alignItems: 'center', gap: 12, padding: '10px 20px', borderRadius: RADIUS, background: br > 0.2 ? C.gold : C.blue, color: br > 0.2 ? C.ink : C.offwhite, fontFamily: FONT, fontWeight: 800, fontSize: 40, transform: `scale(${1 + 0.15 * br * Math.max(0, 1 - (frame - breakAt) / 20)})`}}>
            {br > 0.2 ? 'SLA broken' : 'SLA'}
          </div>
        </div>
      </div>
    </TopZone>
  );
};
