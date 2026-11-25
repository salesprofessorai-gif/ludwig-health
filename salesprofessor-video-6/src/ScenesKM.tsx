import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring} from 'remotion';
import {C, FONT, RADIUS} from './brand';
import {card, Check, clamp, Label, TopZone, useEnterExit} from './Scenes';
import {PrinterIcon, RobotIcon} from './ScenesRB';
import {Sparkle} from './ScenesBV';
import {Word} from './script';

const PaperIcon: React.FC<{size?: number}> = ({size = 90}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={C.offwhite} strokeWidth="3.5" strokeLinejoin="round">
    <path d="M14 14h30l6 6v32H14z" />
    <path d="M10 20h4M10 28h4M10 36h4" />
    <path d="M22 30h20M22 38h20M22 46h14" />
  </svg>
);
const BoxIcon: React.FC<{size?: number}> = ({size = 90}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={C.offwhite} strokeWidth="3.5" strokeLinejoin="round">
    <path d="M8 20l24-10 24 10v26L32 56 8 46z" />
    <path d="M8 20l24 10 24-10M32 30v26" />
  </svg>
);
const PersonIcon: React.FC<{on: boolean}> = ({on}) => (
  <svg width="70" height="90" viewBox="0 0 24 30">
    <circle cx="12" cy="7" r="5" fill={on ? C.offwhite : 'none'} stroke={C.offwhite} strokeWidth="1.6" strokeDasharray={on ? '0' : '2 2'} />
    <path d="M2 29c0-6 4-10 10-10s10 4 10 10" fill={on ? C.offwhite : 'none'} stroke={C.offwhite} strokeWidth="1.6" strokeDasharray={on ? '0' : '2 2'} />
  </svg>
);

// ---------- 1. USA: robot runs the print room ----------
export const USAWorkflow: React.FC<{at: number[]}> = ({at}) => {
  const {frame, fps, opacity} = useEnterExit();
  const stations = [
    {label: 'Refill paper', icon: <PaperIcon />},
    {label: 'Collect jobs', icon: <PrinterIcon size={90} />},
    {label: 'Ready to ship', icon: <BoxIcon />},
  ];
  // robot x position follows the spoken steps
  const pos = interpolate(frame, [at[0], at[0] + 12, at[1], at[1] + 12, at[2], at[2] + 12], [0, 0, 0, 1, 1, 2], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const bob = Math.sin(frame / 3) * 4;
  const chip = spring({frame, fps, config: {damping: 12}});
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 900}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, transform: `translateX(${(1 - chip) * -300}px)`}}>
          <div style={{background: C.blue, color: C.offwhite, fontFamily: FONT, fontWeight: 800, fontSize: 34, padding: '8px 18px', borderRadius: RADIUS, letterSpacing: 3}}>USA</div>
          <Label>Robots in print production, today</Label>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 26}}>
          {stations.map((s, i) => {
            const done = frame >= at[i] + 8;
            const tick = interpolate(frame - at[i] - 8, [0, 10], [0, 1], clamp);
            const p = spring({frame: frame - (at[i] - 6), fps, config: {damping: 11}});
            return (
              <div key={s.label} style={{...card, width: 270, padding: '20px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, background: done ? 'rgba(0,20,137,0.55)' : card.background, opacity: 0.35 + 0.65 * p, transform: `scale(${0.85 + 0.15 * p})`}}>
                {s.icon}
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: C.offwhite}}>{s.label}</div>
                <div style={{height: 46}}>{done && <Check p={tick} size={46} />}</div>
              </div>
            );
          })}
        </div>
        {/* track + robot */}
        <div style={{position: 'relative', height: 90, marginTop: 14}}>
          <div style={{position: 'absolute', top: 44, left: 60, right: 60, height: 4, background: 'rgba(232,236,245,0.3)', borderRadius: 2}} />
          <div style={{position: 'absolute', left: 135 + pos * 315 - 45, top: bob, width: 90, height: 90, borderRadius: '50%', background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 6px rgba(232,236,245,0.15)'}}>
            <RobotIcon size={66} spin={frame * 12} />
          </div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 2. 15 intelligent features + robotic transport ----------
export const KMFeatures: React.FC<{fifteenAt: number; workingAt: number; fromAt: number}> = ({fifteenAt, workingAt, fromAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const n = Math.round(interpolate(frame, [fifteenAt, fifteenAt + 24], [0, 15], {...clamp, easing: Easing.out(Easing.cubic)}));
  const top = spring({frame: frame - (fifteenAt - 4), fps, config: {damping: 10}});
  const lane = spring({frame: frame - workingAt, fps, config: {damping: 14}});
  const cart = interpolate(frame, [fromAt, fromAt + 30], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 900}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 30, opacity: top, transform: `scale(${0.7 + 0.3 * top})`, transformOrigin: 'left center'}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 200, lineHeight: 0.9, letterSpacing: -8, color: C.offwhite}}>{n}</div>
          <div>
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <Sparkle size={38} />
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, color: C.offwhite}}>intelligent features</div>
            </div>
            <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 34, color: C.mist, marginTop: 6}}>Konica Minolta AccurioPress</div>
          </div>
        </div>
        <div style={{marginTop: 34, opacity: lane, transform: `translateY(${(1 - lane) * 30}px)`}}>
          <Label>Robotic transport · with Horizon</Label>
          <div style={{position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14}}>
            {['Press', 'Finishing'].map((t, i) => (
              <div key={t} style={{...card, width: 230, textAlign: 'center', padding: '22px 0', fontFamily: FONT, fontWeight: 800, fontSize: 42, color: C.offwhite, background: i === 1 && cart > 0.95 ? C.blue : card.background}}>
                {t}
              </div>
            ))}
            <div style={{position: 'absolute', left: 250, right: 250, top: '50%', height: 4, background: 'rgba(232,236,245,0.3)'}} />
            <div style={{position: 'absolute', left: 250 + cart * 300 - 10, top: 'calc(50% - 42px)', width: 84, height: 84, borderRadius: '50%', background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <RobotIcon size={60} spin={frame * 14} />
            </div>
          </div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 3. Staff shortage, workload, AI + robotics ----------
export const StaffWorkload: React.FC<{ifAt: number; reduceAt: number; goodAt: number}> = ({ifAt, reduceAt, goodAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const help = spring({frame: frame - ifAt, fps, config: {damping: 12}});
  const load = interpolate(frame, [reduceAt, reduceAt + 24], [0.95, 0.5], {...clamp, easing: Easing.out(Easing.cubic)});
  const good = spring({frame: frame - goodAt, fps, config: {damping: 9, stiffness: 200}});
  const strain = frame < reduceAt ? Math.sin(frame * 1.8) * 3 : 0;
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 900}}>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 8}}>
          {[true, true, false, false, false].map((on, i) => (
            <PersonIcon key={i} on={on} />
          ))}
          <div style={{marginLeft: 18, fontFamily: FONT, fontWeight: 800, fontSize: 46, color: C.offwhite}}>Staff shortage</div>
        </div>
        <div style={{marginTop: 26}}>
          <div style={{display: 'flex', justifyContent: 'space-between'}}>
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 36, color: C.offwhite}}>Workload</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, opacity: help, transform: `scale(${0.6 + 0.4 * help})`}}>
              <Sparkle size={34} />
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.offwhite}}>AI + robotics</div>
            </div>
          </div>
          <div style={{height: 46, marginTop: 12, borderRadius: RADIUS, background: 'rgba(232,236,245,0.12)', overflow: 'hidden', transform: `translateX(${strain}px)`}}>
            <div style={{height: '100%', width: `${load * 100}%`, background: C.offwhite, borderRadius: RADIUS}} />
          </div>
        </div>
        <div style={{marginTop: 26, display: 'inline-flex', alignItems: 'center', gap: 16, opacity: good, transform: `scale(${good})`}}>
          <Check p={1} size={58} />
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 50, color: C.offwhite}}>A good initiative</div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 4. Full-screen quote: customers do not buy AI ----------
export const LorenzQuote: React.FC<{words: Word[]; sceneStart: number}> = ({words, sceneStart}) => {
  const {frame, fps, enter, opacity} = useEnterExit(6);
  const t = sceneStart + frame / fps;
  const who = spring({frame, fps, config: {damping: 14}});
  return (
    <AbsoluteFill style={{opacity, background: `linear-gradient(160deg, ${C.navy} 0%, ${C.ink} 100%)`, padding: '0 90px', justifyContent: 'center'}}>
      <div style={{opacity: who, transform: `translateY(${(1 - who) * 20}px)`}}>
        <Label>Olaf Lorenz, Konica Minolta</Label>
      </div>
      <div style={{fontFamily: 'Georgia, serif', fontSize: 300, lineHeight: 0.6, height: 140, color: C.gold, marginTop: 30, transform: `scale(${enter})`, transformOrigin: 'left'}}>&ldquo;</div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: '0 26px'}}>
        {words.map((w, i) => {
          const on = t >= w.start - 0.05;
          const pop = spring({frame: Math.round((t - w.start) * fps), fps, config: {damping: 10}});
          return (
            <span key={i} style={{fontFamily: FONT, fontWeight: 800, fontSize: 128, lineHeight: 1.06, letterSpacing: -4, color: C.offwhite, opacity: on ? 1 : 0.15, display: 'inline-block', transform: on ? `scale(${0.85 + 0.15 * pop})` : 'none'}}>
              {i === 0 ? w.text.charAt(0).toUpperCase() + w.text.slice(1) : w.text.replace(/\.$/, '')}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 5. They buy: uptime, consistency, productivity ----------
export const TheyBuy: React.FC<{at: number[]}> = ({at}) => {
  const {frame, fps, opacity} = useEnterExit();
  const items = ['Uptime', 'Consistency', 'Productivity'];
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
        <Label>Customers buy</Label>
        {items.map((it, i) => {
          const p = spring({frame: frame - at[i], fps, config: {damping: 8, stiffness: 220}});
          return (
            <div key={it} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '10px 34px', borderRadius: RADIUS, background: i === 0 ? C.blue : 'rgba(232,236,245,0.08)', border: '2px solid rgba(232,236,245,0.25)', opacity: Math.min(1, p * 1.5), transform: `scale(${0.4 + 0.6 * p}) rotate(${(1 - p) * (i % 2 ? 6 : -6)}deg)`}}>
              <Check p={interpolate(frame - at[i], [4, 14], [0, 1], clamp)} size={60} />
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 72, color: C.offwhite}}>{it}</div>
            </div>
          );
        })}
      </div>
    </TopZone>
  );
};

// ---------- 6. Digital + physical ----------
export const DigitalPhysical: React.FC<{digitalAt: number; physicalAt: number}> = ({digitalAt, physicalAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const a = spring({frame: frame - 2, fps, config: {damping: 12}});
  const d = spring({frame: frame - digitalAt, fps, config: {damping: 10}});
  const ph = spring({frame: frame - physicalAt, fps, config: {damping: 10}});
  const pulse = (p: number) => 1 + 0.08 * p * Math.max(0, Math.sin(frame / 4));
  const side = (title: string, sub: string, icon: React.ReactNode, p: number, from: number) => (
    <div style={{...card, flex: 1, padding: '28px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, background: p > 0.3 ? C.blue : card.background, transform: `translateX(${(1 - a) * from}px) scale(${pulse(p)})`}}>
      {icon}
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, color: C.offwhite}}>{title}</div>
      <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 32, color: C.mist}}>{sub}</div>
    </div>
  );
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 900}}>
        <div style={{textAlign: 'center'}}>
          <Label>AI + robotics: automating processes</Label>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 22}}>
          {side('Digital', 'AI', <Sparkle size={90} />, d, -500)}
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 80, color: C.mist, opacity: a}}>+</div>
          {side('Physical', 'Robotics', <RobotIcon size={90} spin={frame * 10} />, ph, 500)}
        </div>
      </div>
    </TopZone>
  );
};
