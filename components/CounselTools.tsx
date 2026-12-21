"use client";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import s from "./Counsel.module.css";

const items = [
  ["Contracts","Which customer or vendor terms keep coming back for approval?"],
  ["People","Are offer letters, commissions and separation procedures consistent with how the company operates?"],
  ["Owners","Do the company records reflect who owns the business and who can sign?"],
  ["Renewals","Who tracks notice dates for leases, insurance and software?"],
  ["Data and IP","Have you documented rights to the software, designs and data you use?"],
  ["Growth","Which financing, sale or expansion decisions need attention this year?"],
];
const usd = (n:number) => n.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2});
export function CounselTools(){
  const [freq,setFreq]=useState("");
  const [depth,setDepth]=useState("");
  const [show,setShow]=useState(false);
  const [cost,setCost]=useState<number[]>();
  return <div className={s.tools} data-markdown="omit">
    <p className={s.label}>Planning tools</p>
    <h2>Compare your options</h2>
    <p>No email required. Your answers and figures stay on this page. Refresh to clear them.</p>
    <details id="assessment"><summary>Which arrangement fits my business?</summary>
      <form onChange={()=>setShow(false)} onSubmit={e=>{e.preventDefault();setShow(true);trackEvent("counsel_assessment")}}>
        <label>How often have you needed legal input recently?
          <select required value={freq} onChange={e=>setFreq(e.target.value)}><option value="">Choose frequency</option><option value="rare">Occasional projects</option><option value="regular">Several times a month</option><option value="often">Most weeks</option></select>
        </label>
        <label>What would you like your attorney to handle?
          <select required value={depth} onChange={e=>setDepth(e.target.value)}><option value="">Choose involvement</option><option value="project">One transaction or issue</option><option value="ongoing">Routine agreements and business decisions</option><option value="lead">Planning and management meetings</option></select>
        </label>
        <button className="button-primary">See a starting point</button>
      </form>
      <div role="status">{show && <p className={s.result}>{depth==="project"?"Start with a project estimate. Separate the immediate assignment from recurring work before committing to a monthly fee.":freq==="rare"?"Consider hourly advice first. List the decisions coming up next quarter and see whether the work will recur.":depth==="lead"?"Discuss fractional counsel. Bring a sample meeting calendar and decide who will own negotiations and follow-up.":"Compare monthly support with hourly billing. Bring three months of typical requests and estimate how many fall inside the proposed scope."}</p>}</div>
    </details>
    <details id="cost-comparison"><summary>Compare hourly and monthly costs</summary>
      <p>Use your own estimates for the same work. Add any monthly overages or excluded work to the monthly figure. This assumes steady demand over 12 months and excludes expenses and taxes.</p>
      <form onChange={()=>setCost(undefined)} onSubmit={e=>{
        e.preventDefault();
        const values=new FormData(e.currentTarget);
        const n=(key:string)=>Number(values.get(key));
        setCost([n("hours")*n("rate"),n("fee")+n("extra")]);trackEvent("counsel_comparison");
      }}>
        {[["rate","Hourly rate ($)","350"],["hours","Hours per month","6"],["fee","Monthly fee ($)","2500"],["extra","Additional monthly charges ($)","0"]].map(([key,title,placeholder])=>
          <label key={key}>{title}<input type="number" inputMode="decimal" name={key} required min={key==="extra"?0:0.01} step="0.01" max={key==="hours"?744:1000000} autoComplete="off" placeholder={"Example: "+placeholder} defaultValue={key==="extra"?"0":undefined}/></label>)}
        <button className="button-primary">Calculate costs</button>
      </form>
      <div role="status">{cost && <div className={s.result}><p>Hourly billing · {usd(cost[0])} monthly / {usd(cost[0]*12)} annually</p><p>Monthly arrangement · {usd(cost[1])} monthly / {usd(cost[1]*12)} annually</p><p>{Math.abs(cost[0]-cost[1])<0.005?"The estimates are equal.":(cost[0]<cost[1]?"Hourly billing":"The monthly arrangement")+" costs "+usd(Math.abs(cost[0]-cost[1]))+" less per month under these assumptions."}</p></div>}</div>
    </details>
    <details id="annual-review"><summary>Annual business legal review checklist</summary>
      <div className={s.print}><h3>Vertalis Legal Counsel · Annual business review</h3><p>Mark the areas to discuss with your team. Assign an owner and a review date for each one.</p>
      {items.map(([area,q])=><label className={s.check} key={area}><input type="checkbox"/><span><strong>{area}</strong> · {q}</span></label>)}
      <p>Tim Nichols · vertalislegal.com · General planning only</p></div>
      <button className="button-primary" onClick={()=>{trackEvent("counsel_print");window.print()}}>Print or save checklist as PDF</button>
    </details>
  </div>
}
