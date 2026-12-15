// Pure rules for the real-footage opening: where the copper line sits on the
// filmed skyline at each moment, and how much of it has been drawn. The rooftop
// positions come from track.ts; nothing here touches the page, so it is testable.
import { REVEALS, TIMELINE } from "./timeline";
import { STEP, TRACK } from "./track";

/** A point as fractions of the film frame: x from the left, y from the top. */
export type P2 = [number, number];

export const FILM = { width: 1280, height: 720 } as const;
/** The composition shown when motion is reduced: the finished line, wide shot. */
export const STILL = 21;
/** Height of the added antenna, in film pixels. */
const MAST = 50;

const px = (n: number) => n / FILM.width;
const py = (n: number) => n / FILM.height;

function need<T>(value: T | undefined): T {
  if (value === undefined) throw new Error("Ascent: missing value");
  return value;
}

/** Tracked rooftop corners at a moment of the film, blended between samples. */
function corners(time: number): P2[] {
  const k = Math.min(TRACK.length - 1, Math.max(0, time / STEP));
  const a = need(TRACK[Math.floor(k)]);
  const b = need(TRACK[Math.min(TRACK.length - 1, Math.floor(k) + 1)]);
  const w = k - Math.floor(k);
  const out: P2[] = [];
  for (let i = 0; i < a.length; i += 2)
    out.push([
      need(a[i]) * (1 - w) + need(b[i]) * w,
      need(a[i + 1]) * (1 - w) + need(b[i + 1]) * w,
    ]);
  return out;
}

/**
 * The whole trajectory at a moment of the film: up the glass prism to its apex,
 * along two rooftops with a dip between them, up to the spire, down to the
 * tallest tower's shoulder, up its crown and straight up its antenna to the summit.
 */
export function pathAt(time: number): P2[] {
  const [apex, roofL, roofR, slabL, slabR, eave, spire, shoulder, crown] = corners(time).map(need);
  const at = (i: P2 | undefined) => need(i);
  const A = at(apex);
  const C = at(roofR);
  const D = at(slabR);
  const E = at(eave);
  const S = at(shoulder);
  return [
    [A[0] - px(36), A[1] + py(100)],
    A,
    at(roofL),
    C,
    [C[0], C[1] + py(26)],
    at(slabL),
    D,
    [D[0], D[1] + py(22)],
    E,
    at(spire),
    [S[0], E[1] - py(6)],
    S,
    at(crown),
    ...mastAt(at(crown)),
  ];
}

/**
 * The antenna added on the tallest tower: its foot at the middle of the roof
 * and its tip straight above. The footage has none, so it is drawn with the line.
 */
export function mastAt(crown: P2): [P2, P2] {
  const x = crown[0] + px(30);
  return [
    [x, crown[1]],
    [x, crown[1] - py(MAST)],
  ];
}

/** Words shown where the line begins. */
export const START_LABEL = "Growth Starts Here";

/** The opening words fade in as the line sets off and stay for the rest of the film. */
export function startAlpha(time: number): number {
  const x = Math.min(1, Math.max(0, (time - TIMELINE.start) / 0.8));
  return x * x * (3 - 2 * x);
}

/** Places on the path where the light flashes: five rooftops, then the summit. */
export const STOPS = [1, 2, 5, 9, 11, 14] as const;

const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

/** Running length of a path, measured in frame heights so both axes agree. */
export function lengthsOf(points: P2[]): number[] {
  const ratio = FILM.width / FILM.height;
  const lengths = [0];
  for (let i = 1; i < points.length; i++) {
    const a = need(points[i - 1]);
    const b = need(points[i]);
    lengths.push(need(lengths[i - 1]) + Math.hypot((b[0] - a[0]) * ratio, b[1] - a[1]));
  }
  return lengths;
}

/** Length of line drawn at a moment: each stop is reached exactly at its reveal. */
export function drawnAt(time: number, lengths: number[]): number {
  const total = need(lengths[lengths.length - 1]);
  if (time <= TIMELINE.start) return 0;
  if (time >= TIMELINE.vertex) return total;
  const stops: [number, number][] = [
    [TIMELINE.start, 0],
    ...STOPS.map((index, i): [number, number] => [need(REVEALS[i]), need(lengths[index])]),
  ];
  for (let i = 1; i < stops.length; i++) {
    const [t0, l0] = need(stops[i - 1]);
    const [t1, l1] = need(stops[i]);
    if (time <= t1) {
      const x = (time - t0) / (t1 - t0);
      // Slight hesitation at each rooftop, steady in between.
      return l0 + (l1 - l0) * (0.55 * x + 0.45 * smooth(x));
    }
  }
  return total;
}

export interface Trail {
  /** The drawn part of the line, ending at the travelling head. */
  points: P2[];
  head: P2;
  /** Where the six flashes sit right now. */
  anchors: P2[];
}

export function trailAt(time: number): Trail {
  const path = pathAt(time);
  const lengths = lengthsOf(path);
  const drawn = drawnAt(time, lengths);
  const anchors = STOPS.map((i) => need(path[i]));
  const points: P2[] = [];
  let head = need(path[0]);
  if (drawn > 0) {
    points.push(head);
    for (let i = 1; i < path.length; i++) {
      const l0 = need(lengths[i - 1]);
      const l1 = need(lengths[i]);
      const a = need(path[i - 1]);
      const b = need(path[i]);
      if (drawn >= l1) {
        points.push(b);
        head = b;
        continue;
      }
      const k = l1 === l0 ? 0 : (drawn - l0) / (l1 - l0);
      head = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
      points.push(head);
      break;
    }
  }
  return { points, head, anchors };
}

/**
 * Where the film sits inside a stage. It fills the stage, except on tall narrow
 * stages, where it stays wide enough to keep the whole line in view.
 */
/** Highest the summit climbs in the film, as a fraction of its height. */
const SUMMIT_Y = 0.05;

export function placeFilm(width: number, height: number) {
  const KEEP = 0.66; // share of the film's width that must stay visible
  const FOCUS = 0.47; // the line's centre, as a fraction of the film's width
  const ratio = FILM.width / FILM.height;
  let w = Math.max(width, height * ratio) * 1.04;
  let band = false;
  if (width / w < KEEP) {
    w = width / KEEP;
    band = true;
  }
  const h = w / ratio;
  const x = Math.min(0, Math.max(width - w, width / 2 - FOCUS * w));
  // Rooftops sit near the top of the film, so on wide stages the film is held
  // low enough to leave room above the summit for its label.
  const room = width < 600 ? 56 : 88;
  // It may sit a little below the top edge; the sky above then fades out.
  const y = band
    ? (height - h) / 2
    : Math.min(height * 0.1, Math.max(height - h, room - SUMMIT_Y * h));
  return { x, y, w, h, band, low: !band && y > 0 };
}
