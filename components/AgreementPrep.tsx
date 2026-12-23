"use client";
import { trackEvent } from "@/lib/analytics";
import { useRef, useState } from "react";
import { tiers, fees } from "./llcFees";
import s from "./Package.module.css";
import a from "./Agreement.module.css";

type Question = [string, ...[string,string][]];
const start: Question = ["What do you have in place today?",
  ["No written agreement","Gather your certificate of formation and any emails or notes documenting earlier commitments."],
  ["An agreement we want to replace","Locate the signed agreement, schedules, amendments and any required approvals for changes."],
  ["Still forming the LLC","Identify the planned members and managers. Discuss the formation filing and who will be the client before drafting."]];
const single: Question = ["Who handles company business when you’re away?",
  ["Only me","Identify payments and deadlines that could be missed during your absence."],
  ["A manager or employee","List what that person can sign and check the bank’s separate authorization requirements."],
  ["I haven’t decided","Think about who could keep payroll running and which decisions should wait for you."]];
const control: Question = ["Who makes day-to-day decisions?",
  ["One person","Set a spending limit and list commitments that require a second approval, including leases."],
  ["Several owners or managers","List who can act alone and how you’ll resolve a tie."],
  ["Still deciding","Choose a recent purchase and work through who should have approved it."]];
const vote: Question = ["How should major decisions be approved?",
  ["By ownership percentage","Test a proposed sale against the actual ownership percentages and voting threshold."],
  ["One vote per member","Check whether a group with a minority economic interest could approve a loan."],
  ["Depends on the decision","List decisions requiring a higher vote and whether any member should have a veto."]];
const plans: Question = ["What do you expect to change?",
  ["I may add an owner","Consider what the new owner would contribute and which rights you intend to keep."],
  ["I’m planning for succession","Check how transfer provisions fit with your estate plan and who could manage the company."],
  ["I expect to remain the only owner","Identify records your bank or a future buyer might request to confirm signing authority."]];
const cash: Question = ["How will the owners contribute?",
  ["Similar contributions","Record each contribution and decide what happens if more cash is needed."],
  ["Different amounts of cash or labor","Separate loans from capital and discuss compensation for work before distributing profits."],
  ["Outside investment or preferred returns","Gather proposed investor terms. Special allocations or distribution waterfalls need separate pricing."]];
const exit: Question = ["What should happen when someone leaves?",
  ["Company or member buyout","Discuss the trigger, valuation date, down payment and installment period."],
  ["Sale to a third party","Consider consent rights and whether existing members can match an outside offer."],
  ["We haven’t decided","Work through a voluntary departure, death and disability separately."]];
const finish: Question = ["Is there anything else to address?",
  ["Just drafting and advice on options","List the decisions you’d like to walk through with counsel."],
  ["Negotiations or an existing disagreement","Discuss conflicts and separate representation before sharing details. Negotiation and disputes fall outside the drafting fee."],
  ["Tax planning or a separate transfer","Identify any CPA guidance and transfer documents needed. Additional work is quoted separately."]];

export default function AgreementPrep(){
  const [tier,select] = useState<number|null>(null);
  const [answers,set] = useState<number[]>([]);
  const [index,go] = useState(-1);
  const [notice,notify] = useState("");
  const panel=useRef<HTMLDivElement>(null);
  const questions = tier===0 ? [start,single,plans,finish] : [start,control,...(tier===2?[vote]:[]),cash,exit,finish];
  const q=questions[index];
  const summary=questions.map(([title,...options],i)=>({title,choice:options[answers[i]]}));
  const separate=answers[0]===2 || answers[questions.length-1]>0 || (tier!==0 && answers[questions.indexOf(cash)]===2);
  const started=useRef(false), completed=useRef(false);
  function move(i:number){
    if(i===0 && index<0 && !started.current){started.current=true;trackEvent("llc_check_start");}
    if(i===questions.length && !completed.current){completed.current=true;trackEvent("llc_check_complete");}
    go(i);notify("");
    requestAnimationFrame(()=>{panel.current?.focus({preventScroll:true});panel.current?.scrollIntoView({block:"start"});});
  }
  function reset(t:number|null){started.current=false;completed.current=false;
    select(t);set([]);go(-1);notify("");
  }
  async function copy(){
    if(tier===null)return;
    try{
      await navigator.clipboard.writeText([tiers[tier].members,"Texas LLC operating agreement consultation",...summary.map(x=>x.title+" "+x.choice[0]+"\n"+x.choice[1])].join("\n\n"));
      notify("Checklist copied.");
    }catch{notify("Select the checklist text to copy it manually.");}
  }
  return <section id="fees" className={s.ivory} aria-labelledby="fees-title">
    <div className={"site-container "+a.box}>
      <p className={s.label}>Drafting fees per Texas LLC</p>
      <h2 className={s.heading} id="fees-title">How many members <em>will you have?</em></h2>
      <p>Select the number of owners the agreement will cover. Count each member once, even if that person also manages the company.</p>
      <div className={a.cards} role="group" aria-label="Number of LLC members">
        {tiers.map((t,i)=><button type="button" key={t.price} aria-pressed={tier===i} onClick={()=>{if(tier!==i)reset(i);}}>
          <b>{t.members}{tier===i?" ✓":""}</b><strong>{fees[i]}</strong><span>{t.focus}</span>
        </button>)}
      </div>
      <p>For four or more members, <strong>$1,800 is the starting fee.</strong> The final quote depends on the number of owners and the complexity of your voting, buyout and succession arrangements. We’ll confirm the fee in writing before you hire us.</p>
      <p>Pricing covers a custom agreement or straightforward restatement. Negotiations, ownership disputes, specialized investor or tax structures, formation filings and separate transfer documents are priced separately.</p>
      <div ref={panel} className={a.panel} tabIndex={-1}>
        <p aria-live="polite" className={s.label}>{tier===null?"Optional consultation checklist":tiers[tier].members+" · "+fees[tier]+" drafting fee"}</p>
        {index<0 ? <>
          <p>Prepare a list of questions for your call. Your selections stay in this tab and are never submitted with a booking.</p>
          <div className={s.actions}>{tier!==null && <button className={s.primary} onClick={()=>move(0)}>Build my checklist</button>}
          <a href="#llc-consultation" className={s.link}>Schedule a Free Consultation</a></div>
        </> : <>
          {q ? <><h3 id="prep-title">{index+1} of {questions.length} · {q[0]}</h3>
            <div className={s.options} role="group" aria-labelledby="prep-title">
              {q.slice(1).map((option,i)=><button key={i} aria-pressed={answers[index]===i} onClick={()=>set(old=>{const next=[...old];next[index]=i;return next;})}>{option[0]}</button>)}
            </div></> :
            <><h3>Your consultation checklist</h3>
              {separate && <p><strong>Discuss scope first.</strong> Your answers suggest additional work beyond drafting. We’ll confirm the client, scope and any separate fees before engagement.</p>}
              <ul>{summary.map(x=><li key={x.title}>{x.choice[1]}</li>)}</ul>
              <p>After a conflict check, we’ll explain how to share documents securely.</p>
              <div className={s.actions}><a className={s.primary} href="#llc-consultation">Schedule a Free Consultation</a>
                <button className={s.link} onClick={copy}>Copy checklist</button></div><p role="status">{notice}</p>
            </>}
          <div className={s.nav}><button onClick={()=>move(index-1)}>Back</button>
            <button onClick={()=>{reset(null);document.getElementById("fees")?.querySelector("button")?.focus();}}>Start over</button>
            {q && <button className={s.primary} disabled={answers[index]===undefined} onClick={()=>move(index+1)}>{index===questions.length-1?"See my checklist":"Next"}</button>}</div>
        </>}
      </div>
    </div>
  </section>;
}
