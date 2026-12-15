import { useEffect, useRef } from "react";
import { TIMELINE, VERTEX_LABEL, flashAt, labelAlpha, stageFade } from "./timeline";
import styles from "./skyline.module.css";

type Playback = { setPaused(paused: boolean): void; replay(): void };
import {
  START_LABEL,
  STILL,
  STOPS,
  pathAt,
  placeFilm,
  startAlpha,
  trailAt,
  type P2,
} from "./footage";

const COPPER = "224,122,60";
const EMBER = "192,96,32";

/** The Ascent on real footage: the copper line is drawn over the filmed skyline. */
export default function FootageScene({ paused, replay }: { paused: boolean; replay: number }) {
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const origin = useRef<HTMLDivElement>(null);
  const handle = useRef<Playback | null>(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    const root = stage.current;
    const clip = video.current;
    const sheet = canvas.current;
    const ctx = sheet?.getContext("2d");
    if (!root || !clip || !sheet || !ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motion.matches;
    let held = pausedRef.current;
    let failed = false;
    let inView = true;
    let width = 1;
    let height = 1;
    let place = placeFilm(1, 1);
    let scale = 1;

    const now = () => (failed || (reduced) ? STILL : clip.currentTime);

    const glow = (p: readonly [number, number], radius: number, rgb: string, alpha: number) => {
      if (alpha <= 0.003) return;
      const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], radius);
      g.addColorStop(0, `rgba(${rgb},${alpha})`);
      g.addColorStop(0.12, `rgba(${rgb},${alpha * 0.75})`);
      g.addColorStop(0.35, `rgba(${rgb},${alpha * 0.18})`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(p[0] - radius, p[1] - radius, radius * 2, radius * 2);
    };

    const draw = (t: number) => {
      const at = (p: P2): [number, number] => [place.x + p[0] * place.w, place.y + p[1] * place.h];
      const unit = Math.min(height, 900);
      const trail = trailAt(t);
      ctx.clearRect(0, 0, width, height);
      // The antenna itself, standing on the tallest tower throughout the film.
      const mast = pathAt(t).slice(-2).map(at);
      const foot = mast[0];
      const tip = mast[1];
      if (foot && tip) {
        // Only its soft shadow is kept (the stroke itself lands off the sheet),
        // so the mast is as out of focus and dim as the towers around it.
        const away = 20000;
        ctx.save();
        ctx.shadowColor = "rgba(112,108,106,0.5)";
        ctx.shadowBlur = 4 * scale;
        ctx.shadowOffsetX = away;
        ctx.beginPath();
        ctx.moveTo(foot[0] - away / scale, foot[1]);
        ctx.lineTo(tip[0] - away / scale, tip[1] + 4);
        ctx.lineCap = "butt";
        ctx.strokeStyle = "#000";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.restore();
      }
      if (trail.points.length > 1) {
        ctx.beginPath();
        trail.points.forEach((p, i) => {
          const [x, y] = at(p);
          if (i) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        });
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        // A fine metal thread rather than a marker stroke: a hairline that runs
        // from dark bronze where it began to pale gold at its leading end, with
        // a quiet, slowly breathing glow along its whole length.
        const warmth = 0.85 + 0.15 * Math.sin(t * 1.3);
        const from = at(trail.points[0] ?? trail.head)[0];
        const to = Math.max(from + 1, at(trail.head)[0]);
        const metal = ctx.createLinearGradient(from, 0, to, 0);
        metal.addColorStop(0, "rgba(150,88,50,0.5)");
        metal.addColorStop(0.55, "rgba(214,128,72,0.85)");
        metal.addColorStop(0.9, "rgba(236,160,104,0.95)");
        metal.addColorStop(1, "rgba(255,222,188,1)");
        ctx.lineJoin = "miter";
        ctx.miterLimit = 6;
        ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = `rgba(${EMBER},${(0.045 * warmth).toFixed(3)})`;
        ctx.lineWidth = 16;
        ctx.stroke();
        ctx.strokeStyle = `rgba(${EMBER},${(0.1 * warmth).toFixed(3)})`;
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.globalCompositeOperation = "source-over";
        ctx.save();
        ctx.shadowColor = `rgba(${COPPER},${(0.55 * warmth).toFixed(3)})`;
        ctx.shadowBlur = 9 * scale;
        ctx.strokeStyle = metal;
        ctx.lineWidth = 1.25;
        ctx.stroke();
        ctx.restore();
      }
      ctx.globalCompositeOperation = "lighter";
      const last = STOPS.length - 1;
      trail.anchors.forEach((anchor, i) => {
        const f = flashAt(t, i);
        const summit = i === last;
        const breathe = summit ? 0.85 + 0.15 * Math.sin(t * 1.5) : 1;
        glow(at(anchor), unit * (summit ? 0.026 : 0.011), "236,160,104", Math.min(1, f / 0.3) * breathe * (summit ? 0.8 : 0.6));
        const burst = Math.max(0, (f - 0.3) / 0.7);
        glow(at(anchor), unit * (summit ? 0.055 : 0.034) * (1.6 - 0.6 * burst), "255,200,160", burst * 0.45);
      });
      if (t > TIMELINE.start && t < TIMELINE.vertex + 0.4)
        glow(
          at(trail.head),
          unit * (0.014 + 0.002 * Math.sin(t * 9)),
          "255,210,176",
          Math.min(1, (t - TIMELINE.start) * 3),
        );
      ctx.globalCompositeOperation = "source-over";

      const tag = label.current;
      const top = trail.anchors[last];
      if (tag && top) {
        const [x, y] = at(top);
        tag.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        tag.style.opacity = labelAlpha(t, last).toFixed(3);
      }
      const begin = origin.current;
      const first = pathAt(t)[0];
      if (begin && first) {
        const [x, y] = at(first);
        begin.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        begin.style.opacity = startAlpha(t).toFixed(3);
      }
      root.style.opacity = failed || (reduced) ? "1" : stageFade(t).toFixed(3);
    };

    const layout = () => {
      const rect = root.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      place = placeFilm(width, height);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      sheet.width = Math.round(width * ratio);
      sheet.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      scale = ratio;
      clip.style.left = `${place.x.toFixed(1)}px`;
      clip.style.top = `${place.y.toFixed(1)}px`;
      clip.style.width = `${place.w.toFixed(1)}px`;
      clip.style.height = `${place.h.toFixed(1)}px`;
      root.dataset["layout"] = width < 600 ? "compact" : "wide";
      root.dataset["film"] = place.band ? "band" : place.low ? "low" : "full";
      draw(now());
    };

    const apply = () => {
      if (failed) return;
      if (held || reduced || !inView || document.hidden) clip.pause();
      else clip.play().catch(() => undefined);
    };

    // The line is redrawn for each frame the film actually shows, so it stays
    // on the rooftops; older browsers fall back to the screen's own rhythm.
    let frame = 0;
    const perFrame = "requestVideoFrameCallback" in clip;
    const onFilm: VideoFrameRequestCallback = (_now, meta) => {
      draw(reduced ? STILL : meta.mediaTime);
      frame = clip.requestVideoFrameCallback(onFilm);
    };
    const onScreen = () => {
      if (!clip.paused) draw(now());
      frame = requestAnimationFrame(onScreen);
    };
    if (perFrame) frame = clip.requestVideoFrameCallback(onFilm);
    else frame = requestAnimationFrame(onScreen);

    const redraw = () => draw(now());
    const onError = () => {
      failed = true;
      redraw();
    };
    const onMotion = () => {
      reduced = motion.matches;
      if (!reduced) clip.currentTime = 0;
      apply();
      redraw();
    };
    clip.addEventListener("seeked", redraw);
    clip.addEventListener("loadeddata", redraw);
    clip.addEventListener("error", onError);
    motion.addEventListener("change", onMotion);
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      apply();
    });
    visibility.observe(root);
    document.addEventListener("visibilitychange", apply);
    const sizes = new ResizeObserver(layout);
    sizes.observe(root);

    layout();

    apply();
    root.dataset["ready"] = "true";

    const api = {
      setPaused(next: boolean) {
        held = next;
        apply();
      },
      replay() {
          clip.currentTime = 0;
        apply();
      },
      dispose() {
        if (perFrame) clip.cancelVideoFrameCallback(frame);
        else cancelAnimationFrame(frame);
        clip.removeEventListener("seeked", redraw);
        clip.removeEventListener("loadeddata", redraw);
        clip.removeEventListener("error", onError);
        motion.removeEventListener("change", onMotion);
        sizes.disconnect();
        visibility.disconnect();
        document.removeEventListener("visibilitychange", apply);
        clip.pause();
      },
    };
    handle.current = api;
    return () => {
      api.dispose();
      handle.current = null;
    };
  }, []);

  useEffect(() => {
    pausedRef.current = paused;
    handle.current?.setPaused(paused);
  }, [paused]);

  useEffect(() => {
    if (replay > 0) handle.current?.replay();
  }, [replay]);

  return (
    <div className={styles.stage} ref={stage} data-testid="ascent-stage">
      <video
        ref={video}
        className={styles.film}
        src="/design/skyline/dallas-dusk-flight.mp4"
        poster="/design/skyline/dallas-dusk-still.webp"
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        tabIndex={-1}
      />
      <div className={styles.veil} />
      <canvas ref={canvas} />
      <div className={`${styles.callout} ${styles.origin}`} ref={origin}>
        <span>{START_LABEL}</span>
      </div>
      <div className={`${styles.callout} ${styles.summit}`} data-side="left" ref={label}>
        <svg viewBox="0 0 18 60" aria-hidden="true">
          <path d="M0 60 18 0" />
        </svg>
        <span>{VERTEX_LABEL}</span>
      </div>
    </div>
  );
}
