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
  {
    start: 0.08,
    end: 3.22,
    text: 'Microsoft just told its partners: be Customer Zero.',
    style: 'highlight',
    emphasis: ['customer', 'zero'],
    anchors: {be: 2.1},
  },
  {
    start: 3.92,
    end: 6.66,
    text: 'Use AI in your own business before you sell it.',
    style: 'highlight',
    emphasis: ['own', 'business'],
  },
  {
    start: 7.14,
    end: 12.72,
    text: "At Ignite, Microsoft's Chief Partner Officer Nicole Dezen called it the universal starting point.",
    style: 'highlight',
    emphasis: ['starting', 'point'],
  },
  {
    start: 13.09,
    end: 22.89,
    text: 'In a Microsoft sponsored IDC survey of 500 partners, 78 percent of high maturity partners said more than half of their staff regularly use Microsoft AI.',
    style: 'highlight',
    emphasis: ['78', 'percent'],
    anchors: {'78': 17.22},
  },
  {
    start: 23.33,
    end: 25.58,
    text: 'For low maturity partners: 12 percent.',
    style: 'highlight',
    emphasis: ['12', 'percent'],
    anchors: {'12': 24.93},
  },
  {start: 26.21, end: 27.47, text: 'So practise what you preach.', style: 'signal'},
  {
    start: 27.75,
    end: 31.98,
    text: 'If your own sales team does not use AI, you are not credible selling it.',
    style: 'highlight',
    emphasis: ['not', 'credible'],
  },
  {
    start: 32.33,
    end: 34.26,
    text: 'Walk your customer through your own company.',
    style: 'highlight',
    emphasis: ['own', 'company'],
  },
  {start: 34.49, end: 36.43, text: 'Show AI in every process.', style: 'punch'},
  {start: 36.72, end: 38.14, text: 'Let your people run the demo.', style: 'punch'},
  {start: 38.73, end: 41.17, text: 'The full story is on the SalesProfessor Substack.', style: 'hidden'},
  {
    start: 41.43,
    end: 43.19,
    text: 'Comment ZERO and I will send you the link.',
    style: 'highlight',
    emphasis: ['zero'],
  },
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
      out.push({text: p, start: t, end: t + d, sentence: si, emphasis: (s.emphasis ?? []).includes(clean(p))});
      t += d;
    });
  }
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
