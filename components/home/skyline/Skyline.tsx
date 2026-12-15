"use client";

import { useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import FootageScene from "./FootageScene";
import styles from "./skyline.module.css";

export default function Skyline() {
  const [paused, setPaused] = useState(false);
  const [replay, setReplay] = useState(0);

  return (
    <>
      <div className={styles.artwork} aria-hidden="true">
        <FootageScene paused={paused} replay={replay} />
      </div>
      <div className={styles.controls}>
        <button type="button" aria-label={paused ? "Play skyline" : "Pause skyline"} onClick={() => setPaused(value => !value)}>
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>
        <button type="button" aria-label="Replay skyline" onClick={() => {
          setPaused(false);
          setReplay(value => value + 1);
        }}>
          <RotateCcw size={16} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
