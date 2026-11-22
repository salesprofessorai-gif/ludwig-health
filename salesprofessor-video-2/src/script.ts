// Script with sentence timings measured from the audio's pauses (silencedetect).
// Word timings inside a sentence are distributed by word length.

export type CaptionStyle = 'highlight' | 'punch' | 'signal' | 'hidden';

export type Sentence = {
  start: number; // seconds
  end: number;
  text: string;
  style: CaptionStyle;
  emphasis?: string[]; // words that get the accent treatment
};

export const SENTENCES: Sentence[] = [
  {start: 0.05, end: 0.77, text: "It's Monday morning.", style: 'punch'},
  {
    start: 0.97,
    end: 3.57,
    text: 'A cleaning robot stops halfway across a warehouse floor.',
    style: 'highlight',
    emphasis: ['robot', 'stops'],
  },
  {start: 3.83, end: 4.47, text: 'Who gets the call?', style: 'signal'},
  {
    start: 4.84,
    end: 6.18,
    text: 'Europe builds service robots.',
    style: 'highlight',
    emphasis: ['europe', 'service'],
  },
  {
    start: 6.41,
    end: 8.55,
    text: "Now put yourself in the customer's shoes.",
    style: 'highlight',
    emphasis: ["customer's"],
  },
  {start: 8.81, end: 9.82, text: "You've seen the demo.", style: 'punch'},
  {start: 9.97, end: 10.91, text: 'You like the machine.', style: 'punch'},
  {
    start: 11.2,
    end: 13.41,
    text: 'Before you sign, you ask one question.',
    style: 'highlight',
    emphasis: ['sign', 'question'],
  },
  {
    start: 13.75,
    end: 16.02,
    text: 'If it stops on Monday morning, who shows up?',
    style: 'hidden', // the full-screen quote card carries this line
  },
  {start: 16.55, end: 17.4, text: "If you're a dealer,", style: 'signal'},
  {
    start: 17.65,
    end: 20.79,
    text: 'can your salesperson put a name and a response time on that quote?',
    style: 'highlight',
    emphasis: ['name', 'response', 'time'],
  },
];

export type Word = {
  text: string;
  start: number;
  end: number;
  sentence: number;
  emphasis: boolean;
};

const clean = (w: string) => w.toLowerCase().replace(/[^a-z']/g, '');

export const WORDS: Word[] = SENTENCES.flatMap((s, si) => {
  const parts = s.text.split(' ');
  const weights = parts.map((p) => clean(p).length + 2);
  const total = weights.reduce((a, b) => a + b, 0);
  let t = s.start;
  return parts.map((p, i) => {
    const d = ((s.end - s.start) * weights[i]) / total;
    const w: Word = {
      text: p,
      start: t,
      end: t + d,
      sentence: si,
      emphasis: (s.emphasis ?? []).includes(clean(p)),
    };
    t += d;
    return w;
  });
});

export type Chunk = {words: Word[]; start: number; end: number; style: CaptionStyle};

// Groups of max 3 words, broken at punctuation.
export const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  SENTENCES.forEach((s, si) => {
    const ws = WORDS.filter((w) => w.sentence === si);
    const max = s.style === 'punch' || s.style === 'signal' ? 4 : 3;
    let cur: Word[] = [];
    ws.forEach((w, i) => {
      cur.push(w);
      const last = i === ws.length - 1;
      if (cur.length >= max || /[,.?]$/.test(w.text) || last) {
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
