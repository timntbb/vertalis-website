export const VERTEX_LABEL = "VERTALIS";

export const TIMELINE = {
  start: 2.4,
  nodes: [4.2, 6.6, 9.0, 11.4, 13.8],
  vertex: 17.2,
  end: 19,
  hold: 23.6,
  loop: 24.8,
} as const;

export const REVEALS: number[] = [...TIMELINE.nodes, TIMELINE.vertex];
const smooth = (value: number) => {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
};
/** Soft flash at an anchor: quick rise, slow settle to a steady ember. */
export function flashAt(t: number, anchor: number): number {
  const x = t - (REVEALS[anchor] ?? TIMELINE.vertex);
  if (x <= 0) return 0;
  if (x < 0.18) return x / 0.18;
  return 0.3 + 0.7 * Math.exp(-(x - 0.18) * 3);
}

/** Callout visibility: readable on reveal, steps back, returns for the wide shot. */
export function labelAlpha(t: number, anchor: number): number {
  if (anchor !== REVEALS.length - 1) return 0;
  return smooth((t - TIMELINE.end) / 0.5);
}

/** Stage fade that makes the loop and the reset gentle. */
export function stageFade(t: number): number {
  return Math.min(smooth(t / 1.3), 1 - smooth((t - TIMELINE.hold) / (TIMELINE.loop - 0.1 - TIMELINE.hold)));
}
