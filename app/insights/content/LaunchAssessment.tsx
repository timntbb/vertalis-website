"use client";

import { useRef, useState } from "react";
import { type Answer, checklist, questions } from "./readiness";
import styles from "./LaunchAssessment.module.css";

export default function LaunchAssessment() {
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [step, setStep] = useState(0);
  const title = useRef<HTMLDivElement>(null);
  const done = step === questions.length;
  function move(next: number) {
    setStep(next);
    requestAnimationFrame(() => title.current?.focus());
  }
  return (
    <section data-markdown="omit" id="marketplace-assessment" aria-label="Marketplace legal readiness assessment" className={styles.demo}>
      <div className={styles.kicker}>Marketplace legal readiness assessment</div>
      <p>Build a planning checklist. No email required. Answers stay in this page’s memory and clear on reset or reload. This tool does not determine legal compliance.</p>
      <div tabIndex={-1} ref={title} className={styles.prompt}>
        <small>{done ? "Your results" : "Question " + (step + 1) + " of " + questions.length}</small>
        <strong className={styles.title}>{done ? "Your marketplace legal planning checklist" : questions[step]}</strong>
      </div>
      {!done ? <>
        <div className={styles.options} role="group" aria-label={questions[step]}>
          {(["Yes", "No", "Unsure"] as const).map(value => (
            <button type="button" key={value} aria-pressed={answers[step] === value} onClick={() => {
              const next = [...answers];
              next[step] = value;
              setAnswers(next);
            }}>{value}</button>
          ))}
        </div>
      </> : <>
        <p>Based on your responses, consider the following before launch. Items marked unsure are included for review where relevant.</p>
        <dl className={styles.list}>{checklist(answers).map(([stage, action]) =>
          <div key={stage}><dt>{stage}</dt><dd>{action}</dd></div>
        )}</dl>
      </>}
      <div className={styles.actions}>
        {step > 0 && <button type="button" onClick={() => move(step - 1)}>Back</button>}
        {answers.length > 0 && <button type="button" onClick={() => { setAnswers([]); move(0); }}>Reset</button>}
        {!done && <button type="button" className={styles.next} disabled={!answers[step]} onClick={() => move(step + 1)}>{step === questions.length - 1 ? "See checklist" : "Next"}</button>}
      </div>
    </section>
  );
}
