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
  {start: 0.1, end: 4.73, text: "95% of generative AI pilots deliver no measurable business return.", style: 'highlight', emphasis: ["95%", "no measurable"]},
  {start: 4.86, end: 6.28, text: "That's MIT, not me.", style: 'punch'},
  {start: 6.78, end: 7.72, text: "The other 5%?", style: 'punch'},
  {start: 7.89, end: 9.13, text: "They didn't buy a better tool.", style: 'highlight', emphasis: ["better", "tool."]},
  {start: 9.67, end: 10.86, text: "They started somewhere else.", style: 'highlight', emphasis: ["somewhere", "else."]},
  {start: 11.29, end: 12.91, text: "The difference is the first conversation.", style: 'highlight', emphasis: ["first conversation."]},
  {start: 13.3, end: 17.68, text: "Most MSPs start with the tool: a customer asks for Copilot, you quote the licence.", style: 'highlight', emphasis: ["tool:", "licence."]},
  {start: 18.14, end: 19.83, text: "An AI assessment starts with the workflow.", style: 'highlight', emphasis: ["workflow."]},
  {start: 20.46, end: 21.52, text: "Where does work get stuck?", style: 'punch'},
  {start: 22.1, end: 23.69, text: "What outcome does the customer want?", style: 'punch'},
  {start: 24.26, end: 24.84, text: "Are they ready?", style: 'punch'},
  {start: 25.38, end: 26.75, text: "Only then, which tool fits.", style: 'highlight', emphasis: ["which", "tool", "fits."]},
  {start: 27.62, end: 30.97, text: "For you, that means business-outcome conversations instead of licence quotes.", style: 'highlight', emphasis: ["business-outcome conversations"]},
  {start: 31.63, end: 32.86, text: "A clear improvement plan.", style: 'highlight', emphasis: ["improvement", "plan."]},
  {start: 33.37, end: 35.8, text: "Governance and readiness settled before go-live.", style: 'highlight', emphasis: ["governance", "readiness"]},
  {start: 36.33, end: 38.44, text: "And an honest answer when it is \"not yet\".", style: 'highlight', emphasis: ["not yet\"."]},
  {start: 39.02, end: 41.3, text: "Assessment first, implementation second.", style: 'signal'},
  {start: 41.71, end: 44.67, text: "That is how you help customers land on the right side of that number.", style: 'highlight', emphasis: ["right side"]},
  {start: 45.57, end: 48.91, text: "Start to use Bizvantage assessments for European MSPs:", style: 'highlight', emphasis: ["bizvantage"]},
  {start: 49.37, end: 51.49, text: "Click on the link below for more information.", style: 'highlight', emphasis: ["link below"]},
  {start: 51.95, end: 52.66, text: "Sell smarter.", style: 'hidden'},
  {start: 53.08, end: 53.83, text: "Grow faster.", style: 'hidden'},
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
    const max = s.style === 'punch' || s.style === 'signal' ? 4 : 3;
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
