"use client";
import { trackEvent } from "@/lib/analytics";
import { useRef, useState } from "react";
import { money, packages } from "./packages";
import s from "@/components/Package.module.css";
import w from "./website.module.css";

const questions = [
  ["What is the main purpose of your site or app?", "Promote my business or collect inquiries", "Sell my products or services", "Provide software or a mobile app", "Connect customers with other sellers or providers"],
  ["Can customers create accounts?", "Yes", "No", "Still deciding"],
  ["What information do you collect?", "Contact or booking details", "Customer profiles, files or purchase history", "Only basic site usage data", "I’m not sure"],
  ["Can customers pay online?", "Yes, through my site or a payment link", "No", "We plan to add payments"],
  ["Do you offer subscriptions or automatic renewals?", "Yes", "No", "Planned"],
  ["Which tracking tools do you use?", "Analytics only", "Advertising pixels or retargeting", "Neither", "I’m not sure"],
  ["Can users upload or publish content?", "Yes, privately", "Yes, other users can see it", "No"],
  ["Can independent sellers or providers take orders or bookings through your platform?", "Yes", "No", "Planned"],
  ["Do you handle sensitive information or information about children?", "Yes", "No", "I’m not sure"],
  ["Where are your customers located?", "Texas only", "Multiple U.S. states", "Outside the U.S. as well", "I’m not sure"],
];

function recommend(a:number[]) {
  const tier = a[7]!==1 ? 3 : a[0]===0 && (a[3]!==1 || a[4]!==1) ? 1 : a[0];
  const notes = [
    a[1]!==1 && "Show where users accept terms, reset access and close accounts.",
    ["List the forms and booking services that receive customer details.","Map who can access customer records and how long you keep them.","Confirm which usage data your hosting provider collects.","Ask your developer which tools receive visitor data."][a[2]],
    a[3]!==1 && "Bring your checkout flow and payment processor’s refund settings.",
    a[4]!==1 && "Walk through renewal notices, cancellation screens and the last billing date.",
    a[5]!==2 && (a[5]===1 ? "Identify ad platforms and when pixels fire." : "Check your analytics and cookie settings with your developer."),
    a[6]!==2 && "Explain who may use uploads and how users can remove them.",
    tier===3 && "Map the order, payout and dispute process for each party.",
    a[8]!==1 && "Discuss sensitive data and age groups before settling the scope. Leave personal records out of the call.",
    a[9]!==0 && "Identify customer locations so we can discuss whether additional jurisdictional review is needed.",
  ].filter(Boolean);
  return {item:packages[tier], notes, custom:a[8]!==1 || a[9]!==0 || a[6]===1 || (tier===3 && a[0]===2)};
}

export default function WebsiteCheck(){
  const [answers,setAnswers]=useState<number[]>([]);
  const [step,setStep]=useState(0);
  const panel=useRef<HTMLDivElement>(null);
  const q=questions[step];
  const result=q ? null : recommend(answers);
  const started=useRef(false), completed=useRef(false);
  function go(next:number){
    if(next===1 && !started.current){started.current=true;trackEvent("website_check_start");}
    if(next===questions.length && !completed.current){completed.current=true;trackEvent("website_check_complete");}
    setStep(next);
    requestAnimationFrame(()=>{panel.current?.focus({preventScroll:true});panel.current?.scrollIntoView({block:"start"});});
  }
  return <div className={s.tool+" "+s.prompt+" "+w.check} ref={panel} tabIndex={-1} aria-label="Package finder" role="group">
    {q && <>
      <p className={s.label}>Question {step+1} of {questions.length}</p>
      <progress value={step+1} max={questions.length} aria-label="Question number"/>
      <h3 id="site-question">{q[0]}</h3>
      <div className={s.options} role="group" aria-labelledby="site-question">
        {q.slice(1).map((option,i)=><button type="button" key={option} aria-pressed={answers[step]===i} onClick={()=>setAnswers(old=>{const updated=[...old];updated[step]=i;return updated;})}>{option}</button>)}
      </div>
    </>}
    {result && <>
      <p className={s.label}>Suggested starting point</p>
      <h3>{result.item.name} · {money(result.item.price)}+</h3>
      <p>{result.custom ? "Let’s discuss scope before estimating your fee. Your setup may require additional review." : "We’ll confirm the documents and price after discussing your setup."}</p>
      <p><strong>For your call</strong></p>
      <ul className={s.included}>{result.notes.map(note=><li key={String(note)}>{note}</li>)}</ul>
      <div className={s.actions}><a href="#launch-consultation" className={s.primary}>Schedule a Free Consultation</a>
      <a className={s.link} href={"#"+result.item.id} onClick={()=>document.getElementById(result.item.id)?.setAttribute("open","")}>Review package details</a></div>
    </>}
    <div className={s.nav}>
      {step>0 && <button onClick={()=>go(step-1)}>Back</button>}
      {answers.length>0 && <button onClick={()=>{setAnswers([]);go(0);started.current=false;completed.current=false;}}>Start over</button>}
      {q && <button className={s.primary} disabled={answers[step]===undefined} onClick={()=>go(step+1)}>{step===questions.length-1?"See my results":"Next"}</button>}
    </div>
  </div>;
}
