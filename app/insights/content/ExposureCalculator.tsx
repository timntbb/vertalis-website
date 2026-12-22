"use client";

import { useState } from "react";
import { exposure } from "./exposure";
import styles from "./ExposureCalculator.module.css";

const initial = ["100000", "10", "25000", "20", "0", "0"];
const fields = ["Monthly marketplace sales ($)", "Commission (%)", "Disputed sales ($)", "Reserve on seller proceeds (%)", "Recovery of released funds (%)", "Total additional dispute fees ($)"];
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 2 });
const money = (cents: number) => usd.format(cents / 100);

export default function ExposureCalculator() {
  const [values, setValues] = useState(initial);
  const result = exposure(values);
  return (
    <section className={styles.demo} id="chargeback-calculator" data-markdown="omit" aria-label="Marketplace chargeback calculator">
      <div className={styles.kicker}>Marketplace chargeback calculator</div>
      <strong className={styles.title}>What if the seller has already been paid?</strong>
      <p>Use sample figures only. Calculations stay on this page. Enter amounts without commas or currency symbols.</p>
      <div className={styles.grid}>
        {fields.map((label, i) => (
          <label key={label}>{label}
            <input type="number" inputMode="decimal" min="0" max={[1,3,4].includes(i) ? 100 : 1e9} step="0.01" required
              value={values[i]} onChange={event => {
                const next = [...values];
                next[i] = event.target.value;
                setValues(next);
              }} />
          </label>
        ))}
      </div>
      <button type="button" onClick={() => setValues(initial)}>Reset example</button>
      <div aria-live="polite" aria-atomic="true">
        {result ? <>
          <p>Processor debit including fees <strong>{money(result.debit)}</strong>. Commission returned to buyers {money(result.commission)}. Seller share {money(result.seller)}. Typical monthly commissions {money(result.monthly)}.</p>
          <div className={styles.grid}>
            {result.scenarios.map(({ held, released, recovered, loss, months }, i) => (
              <div className={styles.paper} key={i}>
                <strong>{["Immediate payout", "Partial reserve", "Held until fulfillment"][i]}</strong>
                <dl>
                  <dt>Held</dt><dd>{money(held)}</dd>
                  <dt>Released</dt><dd>{money(released)}</dd>
                  <dt>Recovered</dt><dd>{money(recovered)}</dd>
                  <dt>Cash loss with fees</dt><dd><strong>{money(loss)}</strong></dd>
                  <dt>Months of commissions</dt><dd>{months === null ? "N/A" : months > 0 && months < 0.01 ? "<0.01" : months.toFixed(2)}</dd>
                </dl>
              </div>
            ))}
          </div>
        </> : <p>Complete every field. Use 0 to 100 for percentages and $0 to $1 billion for amounts, with up to two decimal places.</p>}
      </div>
      <p>Assumes every dispute is lost before fulfillment, held funds can legally be applied, and fees are nonrefundable. Recovery applies only to money already released. Lost commissions are shown separately. Excludes other processing costs. These examples do not establish your authority to hold funds.</p>
    </section>
  );
}
