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
  {start: 0.14, end: 2.4, text: "When a customer's printer stops, they call you.", style: 'highlight', emphasis: ["printer", "call you."]},
  {start: 2.73, end: 5.14, text: "When their cleaning robot stops, who gets that call?", style: 'signal'},
  {start: 5.48, end: 9.65, text: "SalesProfessor.ai is now the European ambassador for Crickets Continuum.", style: 'highlight', emphasis: ["european ambassador"]},
  {start: 10.05, end: 13.05, text: "For Europe's print and MPS dealers, the timing matters.", style: 'highlight', emphasis: ["timing matters."]},
  {start: 13.36, end: 16.71, text: "Office print is a mature market but volumes and revenues are declining.", style: 'highlight', emphasis: ["are declining."]},
  {start: 17.15, end: 22.26, text: "Global shipments of professional service robots grew 24% in 2025 alone.", style: 'highlight', emphasis: ["24%"], anchors: {"grew": 20.08}},
  {start: 22.78, end: 27.14, text: "We see an opportunity for MPS dealers to grow for years, potentially decades.", style: 'highlight', emphasis: ["years,", "decades."], anchors: {"potentially": 25.55}},
  {start: 27.59, end: 30.98, text: "You already manage fleets, dispatch engineers and sell uptime.", style: 'highlight', emphasis: ["fleets,", "engineers", "uptime."]},
  {start: 31.43, end: 34.09, text: "With the right training, you can bring those skills to robotics.", style: 'highlight', emphasis: ["robotics."]},
  {start: 34.54, end: 38.26, text: "Bundle the robot, monitoring and maintenance into one monthly contract.", style: 'highlight', emphasis: ["one monthly contract."], anchors: {"monitoring": 35.6}},
  {start: 38.72, end: 40.54, text: "Your customer gets a predictable cost.", style: 'punch'},
  {start: 40.8, end: 43.61, text: "You build recurring revenue in accounts you already serve.", style: 'highlight', emphasis: ["recurring revenue"]},
  {start: 44.58, end: 50.13, text: "Comment \"Robot\" and we'll send you a free assessment to see how ready your dealership is for managed robotics.", style: 'highlight', emphasis: ["\"robot\"", "free assessment"]},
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
