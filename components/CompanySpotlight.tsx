"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./CompanySpotlight.module.css";

// Optical widths account for the different proportions of badges and wordmarks.
const companies = [
  { file: "nbound", name: "NBOUND", width: 80 },
  { file: "barracks-brine-co", name: "Barracks Brine Co.", width: 46 },
  { file: "collide", name: "Collide", width: 66 },
  { file: "km-construction-pros", name: "KM Construction Pros", width: 86 },
  { file: "stylized-a", name: "Auto Mastery", width: 50 },
  { file: "dhg-and-co", name: "DHG & Co.", width: 78 },
  { file: "snipeon", name: "SnipeOn", width: 46, monochrome: true },
  { file: "vivawise", name: "VivaWise", width: 46, monochrome: true },
];

export default function CompanySpotlight({ compact = false }: { compact?: boolean }) {
  const logos = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = logos.current;
    if (compact || !node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting && entry.intersectionRatio >= .18;
      if (visible) setStarted(true);
      setInView(visible);
    }, { threshold: .18 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [compact]);

  return (
    <section aria-labelledby="company-heading"
      className={styles.showcase} data-compact={compact} data-started={started}
      data-paused={paused || !inView}>
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="company-heading">Companies we’ve worked with</h2>
          {!compact && <div className={styles.title}>Behind the businesses <em>building what’s next.</em></div>}
          {started && <button className={styles.control} type="button"
            aria-label={paused ? "Resume logo animation" : "Pause logo animation"}
            onClick={() => setPaused(value => !value)}>
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>}
        </div>
        <div aria-hidden="true" className={styles.rule} />
        <ul ref={logos} className={styles.logos} aria-labelledby="company-heading">
          {companies.map(({ file, name, width, monochrome }, index) => (
            <li key={file} style={{ "--sequence": index, "--size": width + "%" } as CSSProperties}>
              <span className="sr-only">{name}</span>
              <div className={styles.mark}>
                <Image className={monochrome ? styles.monochrome : undefined} src={`/companies/${file}.webp`} alt="" fill unoptimized />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
