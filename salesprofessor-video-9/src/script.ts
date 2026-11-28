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
  {start: 0.92, end: 4.37, text: "When AI writes the software, who manages the quality?", style: 'highlight', emphasis: ["who manages the quality?"], anchors: {"who": 3.08}},
  {start: 4.91, end: 14.5, text: "On 23 November 2026, Anthropic launched Claude Ship: agents that review, fix and where policy allows, approve pull requests on GitHub.", style: 'highlight', emphasis: ["claude ship:", "review,", "fix", "approve"], anchors: {"anthropic": 7.33, "agents": 9.19, "fix": 10.49, "where": 10.88, "approve": 12.57}},
  {start: 14.96, end: 20.97, text: "GitHub says that as of September, developers started more than 40% of pull requests on GitHub with an agent.", style: 'highlight', emphasis: ["40%", "with an agent."], anchors: {"developers": 16.96}},
  {start: 21.46, end: 24.14, text: "Claude Ship does not make the quality question go away.", style: 'signal'},
  {start: 24.66, end: 28.81, text: "Anthropic says it may miss bugs, security vulnerabilities or other issues.", style: 'highlight', emphasis: ["miss bugs,", "security vulnerabilities"], anchors: {"it": 25.61, "security": 26.8}},
  {start: 29.21, end: 32.83, text: "Somebody still decides who signs off and who answers when it goes wrong.", style: 'highlight', emphasis: ["signs off", "answers"], anchors: {"and": 31.26, "when": 32.3}},
  {start: 33.49, end: 40.17, text: "The next MSP opportunity may not be writing software, but managing the reliability of software written by AI.", style: 'highlight', emphasis: ["managing the reliability"], anchors: {"may": 35.33, "but": 37.05}},
  {start: 40.7, end: 42.12, text: "Who manages that quality today?", style: 'highlight', emphasis: ["quality"]},
  {start: 42.62, end: 43.18, text: "Comment below.", style: 'punch'},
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
