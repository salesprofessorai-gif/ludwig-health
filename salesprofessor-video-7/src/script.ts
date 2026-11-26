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
  {start: 0.11, end: 2.97, text: "Hi, I'm Professor Max from SalesProfessor.ai.", style: 'highlight', emphasis: ["professor max"]},
  {start: 3.25, end: 4.8, text: "Most resellers know how to deliver.", style: 'highlight', emphasis: ["deliver."]},
  {start: 5.12, end: 6.84, text: "Fewer have a steady new business engine.", style: 'highlight', emphasis: ["new business engine."]},
  {start: 7.13, end: 9.54, text: "Everyone is busy, so new business gets left behind.", style: 'highlight', emphasis: ["left behind."], anchors: {"left": 9.0}},
  {start: 9.84, end: 11.83, text: "We fix that on two sides, with one approach.", style: 'signal'},
  {start: 12.34, end: 15.38, text: "Today: prospecting, cold calling, follow-up and coaching your people.", style: 'highlight', emphasis: ["prospecting,", "cold calling,", "follow-up", "coaching"], anchors: {"cold": 13.12, "followup": 14.1}},
  {start: 15.83, end: 22.23, text: "Tomorrow: turning AI, automation and robotics into managed services you can position, price and sell.", style: 'highlight', emphasis: ["managed services"], anchors: {"turning": 16.68, "position": 20.29, "price": 21.62}},
  {start: 22.35, end: 26.13, text: "Behind it is 30 years in the European print, IT and workplace channel.", style: 'highlight', emphasis: ["30 years"], anchors: {"print": 24.29}},
  {start: 26.57, end: 27.82, text: "Hands-on, not theory.", style: 'punch', anchors: {"not": 27.24}},
  {start: 28.3, end: 29.87, text: "Want to see where your new business stalls?", style: 'signal'},
  {start: 30.35, end: 32.53, text: "Book a free New Business Analysis call.", style: 'highlight', emphasis: ["free new business analysis"]},
  {start: 32.96, end: 35.71, text: "Go to salesprofessor.ai and book your call.", style: 'highlight', emphasis: ["salesprofessor.ai"]},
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
