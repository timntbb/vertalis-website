"use client";
import {useRef,useState} from "react";
import {trackEvent} from "@/lib/analytics";
import {plans,usd,type Kind} from "./plans";
import s from "../Package.module.css";
import w from "./review.module.css";

const deadline=["When do you need to respond?","Within two business days","Within a week","Later or not set"];
const questions={
  contract:[
    ["What did you receive?","Customer or vendor agreement","MSA or software agreement","Construction subcontract","Distribution or licensing agreement","Another business contract"],
    ["How long is the full set?","Up to 10 pages","11 to 25 pages","More than 25 pages","I’m not sure"],
    ["How many documents apply?","One agreement","Agreement plus exhibits or linked terms","Multiple related agreements","I’m not sure"],
    ["What is the approximate deal value?","Under $25,000","$25,000 to $100,000","Over $100,000","Variable or unknown"],
    ["Is there a personal guarantee?","Yes","No","I’m not sure"],
    ["What do you want to send back?","I only need advice","A redlined agreement","I’d like an attorney to negotiate"],
    ["Has the other side proposed changes?","No, this is the initial draft","Yes, I have their revised draft","I also want a later counterproposal reviewed"],
    deadline,
  ],
  lease:[
    ["Which best describes your situation?","New tenant reviewing a lease","Renewing or expanding a location","Existing dispute or early exit","I’m the landlord"],
    ["What documents came with the lease?","Lease and standard exhibits","Work letter or buildout requirements","Multiple amendments or side agreements","I’m not sure"],
    ["Will anyone personally guarantee the lease?","Yes","No","I’m not sure"],
    ["Who pays for major repairs, including HVAC?","The tenant","The landlord","Shared or unclear"],
    ["What expenses are added to rent?","CAM, taxes or insurance","None listed","I’m not sure"],
    ["Who will handle changes with the landlord?","I only want a review","I’ll send back attorney redlines","I want Tim to negotiate"],
    deadline,
  ],
};
function suggest(kind:Kind,a:number[]){
  const lease=kind==="lease";
  const separate=lease?a[0]>=2:a[5]===2;
  const tier=lease?a[5]:a[2]===2||a[6]===2?2:a[5]===1?1:0;
  const points=lease?[
    a[1]===1?"Compare construction deadlines, allowance reimbursement and rent commencement.":"Bring the full lease, exhibits and any amendments.",
    a[2]!==1&&"Identify who guarantees the lease and whether the obligation can end early.",
    a[3]!==1&&"Check who pays to repair or replace the HVAC system.",
    a[4]!==1&&"Ask for recent operating expense reconciliations and the current budget.",
  ]:[
    ["Identify payment triggers and what counts as acceptance.","Compare the order form, service terms, data rights and liability limits.","Identify prime contract terms incorporated into the subcontract.","Check territory, exclusivity and minimum commitments.","Identify the obligations that matter most to your business."][a[0]],
    (a[1]!==0||a[2]!==0)&&"Confirm total length and scope, including exhibits and linked documents, before pricing.",
    a[3]>=2&&"Compare potential exposure with anticipated revenue and insurance limits.",
    a[4]!==1&&"Flag any personal guarantee or individual signature line.",
    a[6]===1&&"Have the earlier draft available for comparison.",
  ];
  if(a[a.length-1]===0)points.push("Mention the deadline first. Confirm availability before relying on a turnaround time.");
  return {tier:separate?null:plans[kind].tiers[tier],points:points.filter(Boolean)};
}
export default function Assessment({kind}:{kind:Kind}){
  const lease=kind==="lease";
  const list=questions[kind];
  const [step,go]=useState(0);
  const [answers,set]=useState<number[]>([]);
  const panel=useRef<HTMLDivElement>(null);
  const started=useRef(false),completed=useRef(false);
  const q=list[step];
  const result=step===list.length?suggest(kind,answers):null;
  function move(n:number){
    if(n===list.length&&!completed.current){
      completed.current=true;
      trackEvent(lease?"lease_check_complete":"review_check_complete");
    }
    go(n);
    requestAnimationFrame(()=>{panel.current?.focus({preventScroll:true});panel.current?.scrollIntoView({block:"start"});});
  }
  return <section className={"site-container "+s.split} id="assessment">
    <div><p className={s.label}>Optional assessment</p>
      <h2 className={s.heading}>How much help <em>do you need?</em></h2>
      <p>Answer {list.length} questions for a suggested starting point and a checklist for your call. Your answers stay in this tab. The result is an estimate of scope, not a quote or legal opinion.</p>
      <a className={s.link} href={lease?"#lease-consultation":"#package-consultation"}>Skip to scheduling</a>
    </div>
    <div ref={panel} tabIndex={-1} className={s.tool+" "+s.prompt+" "+w.check} role="group" aria-labelledby="review-prompt" data-markdown="omit">
      {result ? <>
        <p className={s.label}>For your consultation</p>
        <h3 id="review-prompt">{result.tier?result.tier.name+" · "+usd(result.tier.price)+"+":"Discuss a separate scope"}</h3>
        <p>{result.tier?result.tier.lead:lease?"These flat fees cover tenant review before signing. Ask about availability and scope for your situation.":"Direct contract negotiations require a separate quote."}</p>
        <ul className={s.included}>{result.points.map(point=><li key={String(point)}>{point}</li>)}</ul>
        {result.tier&&<a href={"#"+result.tier.id} className={s.link}>Review included work</a>}
        <div><a href={lease?"#lease-consultation":"#package-consultation"} className={s.primary}>Schedule a Free Consultation</a></div>
      </>:<>
        <p className={s.label}>Question {step+1} of {list.length}</p>
        <h3 id="review-prompt">{q[0]}</h3>
        <div className={s.options}>{q.slice(1).map((item,i)=><button key={item} aria-pressed={answers[step]===i} onClick={()=>{
          if(!started.current){started.current=true;trackEvent(lease?"lease_check_start":"review_check_start");}
          set(old=>{const next=old.slice();next[step]=i;return next;});
        }}>{item}</button>)}</div>
      </>}
      <div className={s.nav}>
        {step>0&&<button onClick={()=>move(step-1)}>Back</button>}
        {answers.length>0&&<button onClick={()=>{started.current=false;completed.current=false;set([]);move(0);}}>Start over</button>}
        {!result&&<button disabled={answers[step]===undefined} className={s.primary} onClick={()=>move(step+1)}>{step===list.length-1?"See my results":"Next"}</button>}
      </div>
    </div>
  </section>;
}
