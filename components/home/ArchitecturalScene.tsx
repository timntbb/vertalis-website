"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "@/app/home.module.css";

const lights = [
  [388, 23],
  [388, 156],
  [548, 287],
  [520, 347],
  [524, 481],
  [240, 288],
  [678, 240],
];

export default function ArchitecturalScene() {
  const scene = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = scene.current;
    if (!element) return;

    let intersects = false;
    const updateVisibility = () => setVisible(intersects && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting;
      updateVisibility();
    });

    observer.observe(element);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  return (
    <>
      <div
        ref={scene}
        className={`${styles.scene} ${visible && !paused ? styles.sceneRunning : ""}`}
        aria-hidden="true"
      >
        <Image
          src="/design/structure.webp"
          alt=""
          width={1440}
          height={1152}
          preload
          sizes="(max-width: 600px) 108vw, (max-width: 800px) 90vw, (max-width: 1000px) 78vw, 70vw"
          className={styles.sceneImage}
        />
        <svg viewBox="0 0 720 576" preserveAspectRatio="none" focusable="false" className={styles.sceneLines}>
          <path d="M196 180L367 0 M388 0V156L548 287 M156 574L520 347L616 427 M286 520L524 481V350" />
          {lights.map(([x, y], index) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2" style={{ animationDelay: `-${index * 0.72}s` }} />
          ))}
        </svg>
      </div>
      <button
        type="button"
        className={styles.motion}
        aria-label={paused ? "Play artwork animation" : "Pause artwork animation"}
        onClick={() => setPaused((current) => !current)}
      >
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </button>
    </>
  );
}
