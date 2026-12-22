"use client";

import { useState } from "react";
import styles from "./CheckoutDemo.module.css";

const options = [
  ["Footer link", "A purchase click alone tells you very little about whether the buyer saw the terms. Here, the only reference appears below the button."],
  ["Notice by button", "The notice connects the button to the agreement. Its visibility on a phone and the wording of the action still matter. A click alone does not establish that the buyer read the terms."],
  ["Separate checks", "This version records agreement to the terms separately from authorization of recurring charges. Both steps are required in this example. The records still need to be tied to the actual buyer."],
];

export default function CheckoutDemo() {
  const [choice, setChoice] = useState(0);
  const [terms, setTerms] = useState(false);
  const [charges, setCharges] = useState(false);
  const [open, setOpen] = useState(false);
  const [stamp, setStamp] = useState("");
  const blocked = choice === 2 && !(terms && charges);

  function reset(next: number) {
    setChoice(next);
    setTerms(false);
    setCharges(false);
    setOpen(false);
    setStamp("");
  }

  const link = (
    <button type="button" className={styles.link} aria-expanded={open} aria-controls="sample-terms" onClick={() => setOpen(!open)}>
      Terms of Use
    </button>
  );

  return (
    <section aria-label="Compare three fictional checkout designs" data-markdown="omit" className={styles.demo}>
      <div className={styles.kicker}>Interactive example</div>
      <strong className={styles.title}>What does the buyer accept?</strong>
      <p>Choose a checkout and try the button. No payment, account or agreement is created. The sample record stays on this page.</p>
      <div className={styles.choices} role="group" aria-label="Checkout design">
        {options.map(([label], i) => (
          <button type="button" key={label} aria-pressed={i === choice} onClick={() => reset(i)}>{i+1}. {label}</button>
        ))}
      </div>
      <div className={styles.paper}>
        <div className={styles.kicker}>Sample checkout</div>
        <div className={styles.price}><strong>Professional plan</strong><b>$49.99 / month</b></div>
        <div>Renews monthly until cancelled. Cancel in Billing before the next charge.</div>
        {choice === 1 && <div className={styles.notice}>By selecting Subscribe, you agree to the {link}.</div>}
        {choice === 2 && (
          <div className={styles.checks}>
            <div><input id="demo-agreement" type="checkbox" aria-label="I agree to the sample Terms of Use" checked={terms} onChange={e => {setTerms(e.target.checked);setStamp("");}} />
              <span><label htmlFor="demo-agreement">I agree to the </label>{link}.</span></div>
            <div><input id="demo-charges" type="checkbox" checked={charges} onChange={e => {setCharges(e.target.checked);setStamp("");}} />
              <label htmlFor="demo-charges">I authorize recurring monthly charges of $49.99 until I cancel.</label></div>
          </div>
        )}
        <button className={styles.buy} type="button" disabled={blocked} onClick={() => setStamp(new Date().toISOString())}>
          {choice === 0 ? "Continue" : choice === 1 ? "Subscribe" : "Subscribe · $49.99/month"}
        </button>
        {blocked && <small>Select both boxes to try this example.</small>}
        {choice === 0 && <div className={styles.foot}>{link}</div>}
        <div hidden={!open} id="sample-terms" className={styles.sample}>
          <strong>Sample terms · Version 3.2</strong>
          <div>Access begins when you subscribe. The plan renews at $49.99 each month until you cancel. Cancellation through Billing stops future renewals. You keep access through the paid period.</div>
        </div>
      </div>
      <div className={styles.note}>{options[choice][1]}</div>
      <div aria-live="polite" aria-atomic="true">
        {stamp && (
          <div className={styles.record}>
            <strong>Sample transaction record</strong>
            <dl>
              {[
                ["Account / order","USER-10482 / ORDER-80219"],
                ["UTC time",stamp],
                ["Interface","Checkout 2." + (choice + 2) + " · " + options[choice][0]],
                ["Terms displayed by link","Version 3.2 · TOU-3.2.pdf"],
                ["Action",choice === 0 ? "Continue" : "Subscribe"],
                ["Terms acceptance",terms ? "Box selected" : choice === 1 ? "Notice and button click" : "No explicit acceptance"],
                ["Recurring authorization",charges ? "Box selected · $49.99 monthly" : "No separate checkbox event"]
              ].map(([key,value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
        )}
      </div>
      <button type="button" className={styles.reset} onClick={() => reset(choice)}>Reset example</button>
    </section>
  );
}
