"use client";
import {useRef,useState} from "react";
import {trackEvent} from "@/lib/analytics";
import {estimate,type Terms} from "./estimate";
import s from "../Package.module.css";
import w from "./review.module.css";

const example={area:"4000",rent:"8000",years:"5",increase:"3",cam:"2000",deposit:"0",free:"0",allowance:"0",build:"0"};
const labels:Record<keyof Terms,string>={area:"Square feet",rent:"Monthly base rent ($)",years:"Lease years",increase:"Annual base rent increase (%)",cam:"Monthly CAM / NNN ($)",deposit:"Security deposit ($)",free:"Free base rent (months)",allowance:"Total improvement allowance ($)",build:"Total buildout cost ($)"};
const keys=Object.keys(labels) as (keyof Terms)[];
const format=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"});
const money=(n:number)=>format.format(n/100);
export default function Calculator(){
  const [annual,mode]=useState(false);
  const [values,set]=useState(example);
  const [result,show]=useState<ReturnType<typeof estimate>|null>(null);
  const [error,warn]=useState("");
  const started=useRef(false);
  const output=useRef<HTMLDivElement>(null);
  function edit(){
    if(!started.current){trackEvent("lease_calc_start");started.current=true;}
    show(null);warn("");
  }
  function calculate(){
    edit();
    const terms={} as Terms;
    for(const key of keys)terms[key]=Number(values[key]);
    try{
      show(estimate(terms,annual));
      trackEvent("lease_calc_complete");
      requestAnimationFrame(()=>output.current?.focus());
    }catch{warn("Check the amounts. Use 1 to 50 whole years, 0 to 100% increases and no more free months than the term.");}
  }
  return <section id="calculator" className={s.ivory}>
    <div className={"site-container "+w.pad}>
      <p className={s.label}>Commercial lease calculator</p>
      <h2 className={s.heading}>What will the space <em>cost?</em></h2>
      <p>Try the example or enter your figures. Amounts stay in this tab. Leave optional costs blank for zero.</p>
      <div className={w.calc} data-markdown="omit">
        <div>
          <label>How is rent quoted?
            <select value={annual?"annual":"monthly"} onChange={e=>{edit();mode(e.target.value==="annual");set({...values,rent:""});}}>
              <option value="monthly">Monthly base rent</option><option value="annual">Annual rent per square foot</option>
            </select>
          </label>
          <div className={w.fields}>{keys.map(key=><label key={key}>
            {key==="rent"&&annual?"Annual $ per sq. ft.":key==="area"&&!annual?"Square feet (optional)":labels[key]}
            <input type="number" autoComplete="off" inputMode={key==="years"||key==="free"?"numeric":"decimal"} step={key==="years"||key==="free"?1:"any"} min="0" value={values[key]}
              onChange={e=>{edit();set({...values,[key]:e.target.value});}}/>
          </label>)}</div>
          {error&&<p role="alert">{error}</p>}
          <div className={s.actions}><button className={s.primary} onClick={calculate}>Calculate costs</button>
            <button className={s.link} onClick={()=>{mode(false);set(example);show(null);warn("");started.current=false;}}>Reset example</button></div>
        </div>
        <div className={w.output} ref={output} tabIndex={-1} aria-label="Cost estimate" role="region">
          {result ? <>
            <p className={s.label}>Projected cost over the term</p><strong className={w.amount}>{money(result.total)}</strong>
            <dl>{[["First-year rent and CAM",result.rows[0].total],["Total base rent",result.base],["Total CAM / NNN",result.extras],["Net buildout",result.netBuild],["Upfront cash estimate",result.upfront]].map(([label,n])=><div key={label}><dt>{label}</dt><dd>{money(Number(n))}</dd></div>)}</dl>
            <div className={w.scroll} tabIndex={0} role="region" aria-label="Annual cost schedule">
              <table><caption>Annual occupancy costs</caption><thead><tr><th>Year</th><th>Base rent</th><th>CAM / NNN</th><th>Total</th></tr></thead>
                <tbody>{result.rows.map(r=><tr key={r.year}><th scope="row">{r.year}</th><td>{money(r.rent)}</td><td>{money(r.cam)}</td><td>{money(r.total)}</td></tr>)}</tbody></table>
            </div>
          </> : <><p className={s.label}>Your estimate</p><h3>Compare the first year with the full term.</h3><p>Calculate to see annual rent, operating expenses, upfront cash and your projected total.</p></>}
          <p className={w.note}>Base rent increases on each anniversary. Free months apply first and waive base rent only. CAM and other monthly charges stay constant. Include taxes and insurance there once, if applicable.</p>
          <p className={w.note}>Upfront cash includes the deposit, first month due at move-in and net buildout assuming immediate use of the allowance. A later reimbursement may require more cash. The total includes net buildout once and excludes the refundable deposit, unentered costs, repairs and contingent liabilities.</p>
          <a className={s.link} href="#assessment">Check lease review options ↓</a>
        </div>
      </div>
    </div>
  </section>;
}
