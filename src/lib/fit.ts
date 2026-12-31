/* A phone's headings fill the column. `fit(text)` measures a heading in
   Archivo Black, in em: the width of its longest line, breaking lines
   longer than MAX where they balance. The phone's sheet
   (styles/phone.css) divides the column by it (--fit), so a title is
   as big as its own words allow, in both languages, with no script. */
const W: Record<string, number> = {
  i: 0.333, j: 0.333, l: 0.333, ì: 0.333, f: 0.389, r: 0.444, t: 0.444, z: 0.556, s: 0.611, v: 0.611, y: 0.611,
  w: 0.944, m: 1, I: 0.389, J: 0.667, L: 0.667, F: 0.667, E: 0.722, P: 0.722, S: 0.722, T: 0.722, Z: 0.722,
  A: 0.778, B: 0.778, C: 0.778, D: 0.778, R: 0.778, V: 0.778, X: 0.778, Y: 0.778, G: 0.833, H: 0.833, K: 0.833,
  N: 0.833, O: 0.833, Q: 0.833, U: 0.833, M: 0.944, W: 1, " ": 0.333, ".": 0.333, ",": 0.333, ":": 0.333,
  "!": 0.333, "-": 0.333, "·": 0.333, "'": 0.278, "’": 0.278, "?": 0.611, "&": 0.889,
};
/** The headings' tracking (-0.02em), kept a little loose: a safe side. */
const TRACK = -0.016;
/** A line longer than this is broken: under ~33px on a 390px phone. */
const MAX = 10.6;

const width = (s: string): number => [...s].reduce((w, ch) => w + (W[ch] ?? 0.667) + TRACK, 0);

/** The longest line, with `words` laid on at most `n` lines as evenly as they go. */
function longest(words: string[], n: number): number {
  if (n === 1) return width(words.join(" "));
  let best = Infinity;
  for (let i = 1; i <= words.length; i++) {
    const head = width(words.slice(0, i).join(" "));
    if (head >= best) break;
    best = Math.min(best, Math.max(head, i < words.length ? longest(words.slice(i), n - 1) : 0));
  }
  return best;
}

export function fit(text: string): string {
  const em = Math.max(
    ...text.split("\n").map((line) => {
      const words = line.trim().split(/\s+/);
      let n = 1;
      while (n < words.length && longest(words, n) > MAX) n++;
      return longest(words, n);
    }),
  );
  return `--fit:${em.toFixed(2)}`;
}
