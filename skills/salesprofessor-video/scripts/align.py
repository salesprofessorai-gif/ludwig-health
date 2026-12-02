#!/usr/bin/env python3
"""Align a known script to a talking-head clip without speech recognition.

Usage: python3 align.py <video> <script.txt>
  script.txt: the exact spoken text (as pasted into HeyGen). Sentences are split
  on . ? ! automatically; you may also put one sentence per line.

How it works
  1. Speech segments from pauses (ffmpeg silencedetect, >= 0.08 s).
  2. Syllable nuclei per segment from the loudness envelope (energy peaks).
  3. Dynamic programming assigns consecutive segments to each sentence, so that
     duration and syllable count match the sentence's estimated syllables, and
     sentence ends prefer longer pauses.
Prints one line per sentence: start, end, text - ready for SENTENCES in script.ts.
Always sanity-check a few boundaries on a contact sheet; it is an estimate.
"""
import re
import subprocess
import sys
import tempfile

import numpy as np

SPECIAL = {'ai': 2, 'msps': 4, 'msp': 3, 'mit': 3, 'copilot': 3, 'chatgpt': 4, 'uk': 2, 'eu': 2, 'efta': 2,
           'idc': 3, 'bizvantage': 3, 'claude': 1, 'admin': 2, 'admins': 2}
ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
        'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']


def num_words(n):
    if n < 20:
        return ONES[n]
    if n < 100:
        return TENS[n // 10] + ('' if n % 10 == 0 else ' ' + ONES[n % 10])
    if n < 1000:
        return ONES[n // 100] + ' hundred' + ('' if n % 100 == 0 else ' ' + num_words(n % 100))
    return 'one thousand'


def syllables(text):
    total = 0
    for raw in text.replace('-', ' ').split():
        w = raw.lower()
        digits = re.sub(r'[^0-9]', '', w)
        if digits and digits == re.sub(r'[^0-9a-z]', '', w).rstrip('%'):
            words = num_words(int(digits)).split() + (['percent'] if '%' in w else [])
            total += sum(syllables(x) for x in words)
            continue
        w = re.sub(r'[^a-z]', '', w)
        if not w:
            continue
        if w in SPECIAL:
            total += SPECIAL[w]
            continue
        n = len(re.findall(r'[aeiouy]+', w))
        if w.endswith('e') and n > 1 and not w.endswith('le'):
            n -= 1
        total += max(1, n)
    return total


def speech_segments(video):
    out = subprocess.run(['ffmpeg', '-hide_banner', '-i', video, '-af', 'silencedetect=noise=-32dB:d=0.08', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    marks = [float(x) for x in re.findall(r'silence_(?:start|end): ([0-9.]+)', out)]
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video],
                               capture_output=True, text=True).stdout)
    starts = [0.0] + marks[1::2]
    ends = marks[0::2] + [dur]
    return [(s, e) for s, e in zip(starts, ends) if e - s > 0.15]


def energy_peaks(video):
    with tempfile.NamedTemporaryFile(suffix='.raw') as f:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', video, '-ac', '1', '-ar', '16000', '-f', 's16le', f.name], check=True)
        x = np.fromfile(f.name, dtype=np.int16).astype(float)
    hop = 160
    n = len(x) // hop
    db = 20 * np.log10(np.sqrt(np.mean(x[:n * hop].reshape(n, hop) ** 2, axis=1)) + 1)
    sm = np.convolve(db, np.ones(5) / 5, 'same')
    top = sm.max()
    peaks = []
    for i in range(12, len(sm) - 12):
        if sm[i] == sm[i - 6:i + 7].max() and sm[i] > top - 32 and sm[i] - sm[i - 12:i].min() > 3 and sm[i] - sm[i:i + 12].min() > 3:
            peaks.append(i * hop / 16000)
    return peaks


def split_sentences(text):
    text = ' '.join(text.split())
    parts = re.split(r'(?<=[.?!:])\s+(?=[A-Z0-9"“])', text)
    return [p.strip() for p in parts if p.strip()]


def align(segs, peaks, sents):
    S, N = len(sents), len(segs)
    syl = [syllables(s) for s in sents]
    dur = [e - s for s, e in segs]
    pk = [sum(1 for p in peaks if s - 0.02 <= p <= e + 0.02) for s, e in segs]
    rate = sum(syl) / sum(dur)  # syllables per second of speech
    pscale = sum(pk) / max(1, sum(syl))  # detected peaks per syllable
    gap_after = [segs[i + 1][0] - segs[i][1] for i in range(N - 1)] + [1.0]
    INF = float('inf')
    # cost[k][j]: best cost for first k sentences using first j segments
    cost = [[INF] * (N + 1) for _ in range(S + 1)]
    back = [[0] * (N + 1) for _ in range(S + 1)]
    cost[0][0] = 0.0
    for k in range(1, S + 1):
        for j in range(k, N - (S - k) + 1):
            for i in range(k - 1, j):
                if cost[k - 1][i] == INF:
                    continue
                d = sum(dur[i:j])
                exp_d = syl[k - 1] / rate
                c_dur = ((d - exp_d) ** 2) / max(exp_d, 0.4)
                c_pk = ((sum(pk[i:j]) - syl[k - 1] * pscale) ** 2) / max(syl[k - 1] * pscale, 2) * 0.3
                c_gap = -1.2 * min(gap_after[j - 1], 0.9)  # prefer sentence ends at long pauses
                c = cost[k - 1][i] + c_dur + c_pk + c_gap
                if c < cost[k][j]:
                    cost[k][j], back[k][j] = c, i
    j = N
    spans = []
    for k in range(S, 0, -1):
        i = back[k][j]
        spans.append((segs[i][0], segs[j - 1][1]))
        j = i
    return list(reversed(spans))


def main():
    video, script = sys.argv[1], sys.argv[2]
    sents = split_sentences(open(script).read())
    segs = speech_segments(video)
    peaks = energy_peaks(video)
    if len(segs) < len(sents):
        sys.exit(f'Only {len(segs)} speech segments for {len(sents)} sentences: align by hand.')
    spans = align(segs, peaks, sents)
    # Plausibility check: syllables per second of actual speech in each span.
    rates = []
    for (s, e), t in zip(spans, sents):
        speech = sum(min(e, b) - max(s, a) for a, b in segs if b > s and a < e)
        rates.append(syllables(t) / max(speech, 0.1))
    med = float(np.median(rates))
    flagged = 0
    for (s, e), t, r in zip(spans, sents, rates):
        warn = ''
        if len(t.split()) > 3 and (r > med * 1.3 or r < med * 0.7):  # very short lines are too noisy to judge
            warn = f'   <-- CHECK: {r:.1f} syl/s vs median {med:.1f}; boundary probably off by a segment'
            flagged += 1
        print(f'{s:6.2f} {e:6.2f}  {t}{warn}')
    if flagged:
        print(f'\n{flagged} sentence(s) flagged. Move the boundary to a neighbouring pause so both sentences get a plausible rate,')
        print('then confirm on a still (caption vs. lip movement / scene).')


if __name__ == '__main__':
    main()
