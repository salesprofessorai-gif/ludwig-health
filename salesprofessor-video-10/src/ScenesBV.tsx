import React from 'react';
import {AbsoluteFill, interpolate, random, spring, useCurrentFrame} from 'remotion';
import {C, FONT, RADIUS} from './brand';
import {Logo} from './Logo';
import {card, Check, clamp, Label, TopZone, useEnterExit} from './Scenes';

// ---------- AI motifs (restrained: one per scene) ----------

// Four-point AI sparkle, gently pulsing and turning.
export const Sparkle: React.FC<{size?: number; color?: string; delay?: number}> = ({size = 56, color = C.offwhite, delay = 0}) => {
  const frame = useCurrentFrame() - delay;
  const s = 0.85 + 0.15 * Math.sin(frame / 6);
  const r = frame * 1.2;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{transform: `scale(${s}) rotate(${r}deg)`}}>
      <path fill={color} d="M12 0 C13 7 17 11 24 12 C17 13 13 17 12 24 C11 17 7 13 0 12 C7 11 11 7 12 0 Z" />
    </svg>
  );
};

// Slowly drifting node network for the top of the frame.
export const NodeNetwork: React.FC<{opacity?: number}> = ({opacity = 0.5}) => {
  const frame = useCurrentFrame();
  const N = 26;
  const pts = Array.from({length: N}).map((_, i) => {
    const x0 = random(`x${i}`) * 1080;
    const y0 = 120 + random(`y${i}`) * 620;
    const a = random(`a${i}`) * Math.PI * 2;
    return {x: x0 + Math.cos(a + frame / 90) * 26, y: y0 + Math.sin(a + frame / 80) * 20};
  });
  const fade = interpolate(frame, [0, 20], [0, 1], clamp);
  return (
    <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: opacity * fade}}>
      {pts.map((p, i) =>
        pts.slice(i + 1).map((q, j) => {
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          return d < 230 ? <line key={`${i}-${j}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={C.mist} strokeOpacity={0.25 * (1 - d / 230)} strokeWidth="2" /> : null;
        })
      )}
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={i % 5 === 0 ? 6 : 4} fill={i % 5 === 0 ? C.offwhite : C.mist} opacity={i % 5 === 0 ? 0.8 : 0.45} />
      ))}
    </svg>
  );
};

// ---------- 1. 95% hook with source ----------
export const HookStat: React.FC = () => {
  const {frame, fps, enter, opacity} = useEnterExit();
  const n = Math.round(interpolate(frame, [4, 4 + 1.4 * fps], [0, 95], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)}));
  return (
    <>
      <NodeNetwork opacity={opacity * 0.6} />
      <TopZone style={{opacity}}>
        <div style={{width: 900, transform: `translateY(${(1 - enter) * 40}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <Sparkle size={44} />
            <Label>Generative AI pilots</Label>
          </div>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 230, lineHeight: 1, letterSpacing: -8, color: C.offwhite, marginTop: 6}}>{n}%</div>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 46, color: C.offwhite, marginTop: 6}}>deliver no measurable business return</div>
          <div style={{fontFamily: FONT, fontWeight: 500, fontSize: 26, color: C.mist, opacity: 0.8, marginTop: 18}}>
            Source: MIT NANDA, The GenAI Divide: State of AI in Business 2025
          </div>
        </div>
      </TopZone>
    </>
  );
};

// ---------- 2. 100 dots: 95 fade, 5 light up ----------
export const FivePercent: React.FC<{elseAt: number}> = ({elseAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const dim = interpolate(frame, [6, 20], [1, 0.18], clamp);
  const lit = spring({frame: frame - 10, fps, config: {damping: 12}});
  const txt = spring({frame: frame - elseAt, fps, config: {damping: 14}});
  const five = new Set([44, 45, 54, 55, 46]);
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 26px)', gap: 10}}>
          {Array.from({length: 100}).map((_, i) => {
            const on = five.has(i);
            // AI "glitch": a few dims flicker while fading
            const flick = !on && frame < 22 && random(`g${i}-${Math.floor(frame / 3)}`) > 0.85 ? 0.5 : 1;
            return (
              <div
                key={i}
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 13,
                  background: on ? C.gold : C.mist,
                  opacity: on ? 0.3 + 0.7 * lit : dim * flick,
                  transform: on ? `scale(${0.8 + 0.3 * lit})` : 'none',
                }}
              />
            );
          })}
        </div>
        <div style={{width: 470}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 120, color: C.offwhite, lineHeight: 1, letterSpacing: -4}}>5%</div>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 40, color: C.mist, marginTop: 10}}>didn't buy a better tool.</div>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.offwhite, marginTop: 12, opacity: txt, transform: `translateY(${(1 - txt) * 14}px)`}}>
            They started somewhere else.
          </div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 3. Tool-first chat: typing effect ----------
export const ToolFirstChat: React.FC<{replyAt: number; typeAt?: number}> = ({replyAt, typeAt = 6}) => {
  const {frame, fps, opacity} = useEnterExit();
  const q = 'Can we get Copilot?';
  const typed = Math.floor(interpolate(frame, [typeAt, typeAt + q.length * 1.6], [0, q.length], clamp));
  const cursor = Math.floor(frame / 8) % 2 === 0;
  const r = spring({frame: frame - replyAt, fps, config: {damping: 14}});
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 860}}>
        <Label>The first conversation: tool first</Label>
        <div style={{marginTop: 22, display: 'flex', flexDirection: 'column', gap: 18}}>
          <div style={{alignSelf: 'flex-start', ...card, background: 'rgba(232,236,245,0.12)', borderRadius: 28, padding: '22px 32px'}}>
            <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 26, color: C.mist}}>Customer</div>
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 52, color: C.offwhite}}>
              {q.slice(0, typed)}
              <span style={{opacity: typed < q.length || cursor ? 1 : 0}}>|</span>
            </div>
          </div>
          <div style={{alignSelf: 'flex-end', background: C.offwhite, borderRadius: 28, padding: '22px 32px', opacity: r, transform: `translateY(${(1 - r) * 20}px)`}}>
            <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 26, color: C.ink, opacity: 0.6}}>MSP</div>
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 52, color: C.ink}}>Here's your licence quote.</div>
          </div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 4. Workflow scan: where does work get stuck ----------
export const WorkflowScan: React.FC<{stuckAt: number}> = ({stuckAt}) => {
  const {frame, fps, enter, opacity} = useEnterExit();
  const steps = ['Intake', 'Approve', 'Deliver', 'Invoice'];
  const scan = interpolate(frame, [8, stuckAt], [0, 0.5], clamp); // scanner stops at step 2
  const hit = spring({frame: frame - stuckAt, fps, config: {damping: 10}});
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 900, transform: `translateY(${(1 - enter) * 40}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <Sparkle size={40} />
          <Label>AI assessment: workflow first</Label>
        </div>
        <div style={{position: 'relative', display: 'flex', gap: 14, marginTop: 30}}>
          {steps.map((s, i) => {
            const stuck = i === 1 && frame >= stuckAt;
            return (
              <div
                key={s}
                style={{
                  ...card,
                  flex: 1,
                  textAlign: 'center',
                  padding: '30px 0',
                  fontFamily: FONT,
                  fontWeight: 800,
                  fontSize: 38,
                  color: C.offwhite,
                  border: stuck ? `4px solid ${C.offwhite}` : card.border,
                  background: stuck ? C.blue : card.background,
                  transform: stuck ? `scale(${1 + 0.08 * hit})` : 'none',
                }}
              >
                {s}
              </div>
            );
          })}
          {/* scan line */}
          <div style={{position: 'absolute', top: -10, bottom: -10, left: `${scan * 100}%`, width: 6, borderRadius: 3, background: C.mist, opacity: frame < stuckAt ? 0.9 : 0, boxShadow: `0 0 24px ${C.mist}`}} />
        </div>
        <div style={{marginTop: 26, fontFamily: FONT, fontWeight: 800, fontSize: 48, color: C.offwhite, opacity: hit, textAlign: 'center'}}>Work gets stuck here</div>
      </div>
    </TopZone>
  );
};

// ---------- 5. Four questions, tool last ----------
export const FourQuestions: React.FC<{at: number[]}> = ({at}) => {
  const {frame, fps, opacity} = useEnterExit();
  const qs = ['Where is work stuck?', 'Which outcome?', 'Are they ready?', 'Which tool fits'];
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 14, width: 820}}>
        {qs.map((q, i) => {
          const p = spring({frame: frame - at[i], fps, config: {damping: 14}});
          const last = i === 3;
          return (
            <div
              key={q}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 22,
                padding: '14px 26px',
                borderRadius: RADIUS,
                background: last ? C.blue : 'rgba(232,236,245,0.07)',
                border: last ? `2px solid ${C.mist}` : '2px solid rgba(232,236,245,0.22)',
                opacity: 0.2 + 0.8 * p,
                transform: `translateX(${(1 - p) * 50}px)`,
              }}
            >
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.mist, width: 44}}>{i + 1}</div>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, color: C.offwhite}}>{q}</div>
              {last && <div style={{marginLeft: 'auto', fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.mist}}>only then</div>}
            </div>
          );
        })}
      </div>
    </TopZone>
  );
};

// ---------- 6. What it means for the MSP ----------
export const OutcomeList: React.FC<{ticks: number[]}> = ({ticks}) => {
  const {frame, fps, opacity} = useEnterExit();
  const items = ['Outcome conversations', 'Clear improvement plan', 'Governance before go-live', 'An honest "not yet"'];
  return (
    <TopZone style={{opacity}}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 12, width: 860}}>
        <Label>Instead of licence quotes</Label>
        {items.map((it, i) => {
          const p = spring({frame: frame - (ticks[i] - 6), fps, config: {damping: 14}});
          const tick = interpolate(frame - ticks[i], [0, 10], [0, 1], clamp);
          return (
            <div key={it} style={{...card, display: 'flex', alignItems: 'center', gap: 22, padding: '12px 28px', opacity: 0.3 + 0.7 * p, transform: `translateX(${(1 - p) * -50}px)`}}>
              <Check p={tick} size={56} />
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 48, color: C.offwhite}}>{it}</div>
            </div>
          );
        })}
      </div>
    </TopZone>
  );
};

// ---------- 7. Assessment first, implementation second ----------
export const FirstSecond: React.FC<{secondAt: number; sideAt: number}> = ({secondAt, sideAt}) => {
  const {frame, fps, opacity} = useEnterExit();
  const a = spring({frame: frame - 2, fps, config: {damping: 14}});
  const b = spring({frame: frame - secondAt, fps, config: {damping: 14}});
  const side = spring({frame: frame - sideAt, fps, config: {damping: 14}});
  const box = (n: string, t: string, p: number, strong: boolean) => (
    <div style={{...card, flex: 1, padding: '28px 30px', background: strong ? C.blue : card.background, opacity: 0.2 + 0.8 * p, transform: `scale(${0.9 + 0.1 * p})`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.mist}}>{n}</div>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, color: C.offwhite}}>{t}</div>
    </div>
  );
  return (
    <TopZone style={{opacity}}>
      <div style={{width: 900}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          {box('1', 'Assessment', a, true)}
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 60, color: C.mist, opacity: b}}>→</div>
          {box('2', 'Implementation', b, false)}
        </div>
        <div style={{marginTop: 30, display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'center', opacity: side, transform: `translateY(${(1 - side) * 16}px)`}}>
          <Sparkle size={40} />
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 46, color: C.offwhite}}>Land on the right side of that number</div>
        </div>
      </div>
    </TopZone>
  );
};

// ---------- 8. End card: slogan, partner, CTA ----------
export const EndCardPartner: React.FC<{headline: React.ReactNode; sub: string; cta: string; partner: string}> = ({headline, sub, cta, partner}) => {
  const {frame, fps} = useEnterExit(1);
  const s = (d: number) => spring({frame: frame - d, fps, config: {damping: 16}});
  const fadeIn = interpolate(frame, [0, 8], [0, 1], clamp);
  const up = (d: number): React.CSSProperties => ({opacity: s(d), transform: `translateY(${(1 - s(d)) * 30}px)`});
  return (
    <AbsoluteFill style={{opacity: fadeIn, background: `linear-gradient(180deg, ${C.navy} 0%, ${C.ink} 100%)`, padding: '0 90px 360px', justifyContent: 'center'}}>
      <div style={up(0)}>
        <Logo size={240} />
      </div>
      <div style={{...up(6), marginTop: 50, fontFamily: FONT, fontWeight: 800, fontSize: 110, lineHeight: 1.02, letterSpacing: -3, color: C.offwhite}}>{headline}</div>
      <div style={{...up(14), marginTop: 34, fontFamily: FONT, fontWeight: 600, fontSize: 40, color: C.mist, lineHeight: 1.3}}>{sub}</div>
      <div style={{...up(22), marginTop: 44}}>
        <div style={{display: 'inline-block', background: C.gold, color: C.ink, fontFamily: FONT, fontWeight: 800, fontSize: 50, padding: '24px 44px', borderRadius: RADIUS}}>{cta}</div>
        <div style={{marginTop: 30, fontFamily: FONT, fontWeight: 700, fontSize: 32, color: C.offwhite}}>{partner}</div>
        <div style={{marginTop: 12, fontFamily: FONT, fontWeight: 500, fontSize: 28, color: C.mist, opacity: 0.75}}>Professor Max is an AI avatar.</div>
      </div>
    </AbsoluteFill>
  );
};
