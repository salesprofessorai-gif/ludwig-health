// Script with sentence timings measured from the audio's pauses (silencedetect).
// Word timings inside a sentence are distributed by spoken length; `anchors`
// pin individual words to a measured start time (e.g. a number the graphics react to).

export type CaptionStyle = 'highlight' | 'punch' | 'signal' | 'hidden';

export type Sentence = {
  start: number; // seconds
  end: number;
  text: string;
  style: CaptionStyle;
  emphasis?: string[]; // words that get the accent treatment
  anchors?: Record<string, number>; // word -> measured start time
};

export const SENTENCES: Sentence[] = [
  {start: 0.93, end: 4.44, text: "When an AI agent gets something wrong in front of a customer, who pays?", style: 'highlight', emphasis: ["who pays?"], anchors: {"who": 3.96}},
  {start: 4.93, end: 12.83, text: "From 9 December 2026, new European product liability rules cover software, including AI, placed on the market from that date.", style: 'highlight', emphasis: ["9 december 2026,", "software,", "including ai,"], anchors: {"new": 7.1, "cover": 9.21, "including": 10.21, "placed": 11.33}},
  {start: 13.22, end: 17.51, text: "If you sell or run AI agents for customers, that date matters to you.", style: 'highlight', emphasis: ["that date matters"], anchors: {"that": 16.09}},
  {start: 17.91, end: 18.74, text: "Picture the chain.", style: 'punch'},
  {start: 19.06, end: 20.0, text: "A model provider.", style: 'punch'},
  {start: 20.2, end: 20.72, text: "A builder.", style: 'punch'},
  {start: 20.84, end: 21.63, text: "An MSP.", style: 'punch'},
  {start: 21.86, end: 22.44, text: "A business.", style: 'punch'},
  {start: 22.78, end: 25.49, text: "And at the end, the customer who gets the wrong answer.", style: 'highlight', emphasis: ["wrong answer."]},
  {start: 26.0, end: 27.56, text: "The claim does not start at the top.", style: 'highlight', emphasis: ["not", "top."]},
  {start: 27.94, end: 28.94, text: "It lands at the bottom.", style: 'signal'},
  {start: 29.42, end: 37.19, text: "Each step up only works if a contract term holds the line: a warranty, an indemnity, a liability cap that matches the one below it.", style: 'highlight', emphasis: ["warranty,", "indemnity,", "liability cap"], anchors: {"warranty": 32.92, "indemnity": 33.86, "liability": 34.87, "matches": 35.97}},
  {start: 37.6, end: 39.77, text: "Where that term is missing, the claim stops with you.", style: 'highlight', emphasis: ["stops with you."], anchors: {"the": 38.76}},
  {start: 39.88, end: 42.34, text: "And some rules do not care what you signed.", style: 'highlight', emphasis: ["do not care"]},
  {start: 42.75, end: 45.74, text: "Liability to an injured person cannot be contracted away.", style: 'highlight', emphasis: ["cannot be contracted away."], anchors: {"cannot": 44.79}},
  {start: 47.28, end: 52.4, text: "And if you substantially modify an agent after go-live, you can be treated as its manufacturer.", style: 'highlight', emphasis: ["substantially modify", "manufacturer."], anchors: {"treated": 50.85}},
  {start: 52.91, end: 55.34, text: "So before you sell an agent, ask five questions.", style: 'signal'},
  {start: 55.87, end: 57.93, text: "Do you promise more than your supplier gives you?", style: 'highlight', emphasis: ["promise more"]},
  {start: 58.46, end: 60.15, text: "Do your terms cover AI output?", style: 'highlight', emphasis: ["ai output?"]},
  {start: 60.84, end: 62.81, text: "Who changes the agent, and is it logged?", style: 'highlight', emphasis: ["logged?"]},
  {start: 63.16, end: 64.55, text: "Who decides when it is wrong?", style: 'highlight', emphasis: ["who decides"]},
  {start: 64.83, end: 66.32, text: "And does your insurance cover it?", style: 'highlight', emphasis: ["insurance"]},
  {start: 66.95, end: 68.22, text: "This is not legal advice.", style: 'punch'},
  {start: 68.73, end: 70.94, text: "Talk to a lawyer before you change your contracts.", style: 'highlight', emphasis: ["lawyer"]},
  {start: 71.37, end: 73.24, text: "Who carries the risk in your chain today?", style: 'highlight', emphasis: ["risk"]},
  {start: 73.57, end: 75.63, text: "Comment AI below for your free checklist.", style: 'highlight', emphasis: ["comment ai", "free checklist."]},
];

export type Word = {
  text: string;
  start: number;
  end: number;
  sentence: number;
  emphasis: boolean;
};

export const clean = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, '');

// Rough spoken length of a word (numbers are spoken as words).
const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const spokenNumber = (n: number): string => {
  if (n < 20) return ONES[n];
  if (n < 100) return `${TENS[Math.floor(n / 10)]} ${ONES[n % 10]}`.trim();
  if (n < 1000) return `${ONES[Math.floor(n / 100)]} hundred ${n % 100 ? spokenNumber(n % 100) : ''}`.trim();
  if (n >= 2000 && n < 2100) return `twenty ${n % 100 < 10 ? 'oh ' + ONES[n % 100] : spokenNumber(n % 100)}`; // years
  return String(n);
};
const weight = (w: string) => {
  const c = clean(w);
  const spoken = /^\d+$/.test(c) ? spokenNumber(Number(c)) : c === 'ai' ? 'a i' : c;
  return spoken.replace(/[^a-z]/g, '').length + 2 * spoken.split(' ').length;
};

export const WORDS: Word[] = SENTENCES.flatMap((s, si) => {
  const parts = s.text.split(' ');
  // Fixed points: sentence start, anchored words, sentence end.
  const points: [number, number][] = [[0, s.start]];
  parts.forEach((p, i) => {
    const a = s.anchors?.[clean(p)];
    if (a !== undefined && i > 0) points.push([i, a]);
  });
  points.push([parts.length, s.end]);
  const out: Word[] = [];
  for (let k = 0; k < points.length - 1; k++) {
    const [i0, t0] = points[k];
    const [i1, t1] = points[k + 1];
    const ws = parts.slice(i0, i1).map(weight);
    const total = ws.reduce((a, b) => a + b, 0);
    let t = t0;
    parts.slice(i0, i1).forEach((p, j) => {
      const d = ((t1 - t0) * ws[j]) / total;
      out.push({text: p, start: t, end: t + d, sentence: si, emphasis: false});
      t += d;
    });
  }
  // Emphasis: single words or multi-word phrases, matched on consecutive words.
  const cleaned = out.map((w) => clean(w.text));
  (s.emphasis ?? []).forEach((phrase) => {
    const toks = phrase.split(' ').map(clean);
    for (let i = 0; i + toks.length <= cleaned.length; i++) {
      if (toks.every((tk, j) => cleaned[i + j] === tk)) toks.forEach((_, j) => (out[i + j].emphasis = true));
    }
  });
  return out;
});

export type Chunk = {words: Word[]; start: number; end: number; style: CaptionStyle};

// Groups of max 3 words (4 for punch/signal), broken at punctuation.
export const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  SENTENCES.forEach((s, si) => {
    const ws = WORDS.filter((w) => w.sentence === si);
    const max = s.style === 'punch' ? 4 : 3; // signal (big + gold bar) max 3 words so it never runs off screen
    let cur: Word[] = [];
    ws.forEach((w, i) => {
      cur.push(w);
      const last = i === ws.length - 1;
      if (cur.length >= max || /[,.?:]$/.test(w.text) || last) {
        out.push({words: cur, start: cur[0].start, end: cur[cur.length - 1].end, style: s.style});
        cur = [];
      }
    });
  });
  // Hold each chunk until the next one starts (max 0.5s extra).
  out.forEach((c, i) => {
    const next = out[i + 1];
    c.end = next ? Math.min(next.start, c.end + 0.5) : c.end + 0.4;
  });
  return out;
})();

export const wordStart = (sentence: number, word: string) =>
  WORDS.find((w) => w.sentence === sentence && clean(w.text) === word)?.start ?? 0;

export const sentenceStart = (i: number) => SENTENCES[i].start;
export const sentenceEnd = (i: number) => SENTENCES[i].end;
