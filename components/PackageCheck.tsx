"use client";
import { useRef, useState } from "react";
import { checks, packagePlan } from "./packagePlan";
import { trackEvent } from "@/lib/analytics";
import s from "./Package.module.css";

export function PackageCheck() {
  const [a,set] = useState<number[]>([]);
  const [step,go] = useState(0);
  const focus = useRef<HTMLDivElement>(null);
  const result = step === checks.length ? packagePlan(a) : null;
  function move(n: number) {
    go(n);
    requestAnimationFrame(() => focus.current?.focus());
  }
  return <div className={s.tool} data-markdown="omit">
    <div ref={focus} tabIndex={-1} className={s.prompt}>
      <p className={s.label}>{result ? "Your discussion list" : "Question "+(step+1)+" of "+checks.length}</p>
      <h3 id="package-prompt">{result ? result.separate ? "Start with a separate scope discussion" : "Agreements worth discussing" : checks[step][0]}</h3>
    </div>
    {result ? <>
      <p>{result.separate ? "Negotiations and specialized work fall outside the advertised package. We’ll discuss separate pricing before any work begins." : "These are suggestions for your consultation. Your written proposal will identify the documents included and the exact fee."}</p>
      <dl>{result.items.map(([name,copy])=><div key={name}><dt>{name}</dt><dd>{copy}</dd></div>)}</dl>
      <a className={s.primary} href="#package-consultation">Discuss your needs</a>
    </> : <div className={s.options} role="group" aria-labelledby="package-prompt">
      {checks[step].slice(1).map((label,i)=><button key={label} type="button" aria-pressed={a[step]===i} onClick={()=>{
        if (!a.length) trackEvent("contract_check_start");
        const copy=[...a]; copy[step]=i; set(copy);
      }}>{label}</button>)}
    </div>}
    <div className={s.nav}>
      {step>0 && <button type="button" onClick={()=>move(step-1)}>Back</button>}
      {a.length>0 && <button type="button" onClick={()=>{set([]);move(0);}}>Reset</button>}
      {!result && <button type="button" className={s.primary} disabled={a[step]===undefined} onClick={()=>{
        if (step+1===checks.length) trackEvent("contract_check_complete");
        move(step+1);
      }}>{step===checks.length-1?"See my list":"Next"}</button>}
    </div>
  </div>;
}
