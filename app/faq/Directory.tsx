"use client";
import Link from "next/link";
import {useState} from "react";
import {questions} from "./data";
import s from "./faq.module.css";
const topics=["All", ...new Set(questions.map(q=>q.topic))];
export default function Directory(){
  const [term,setTerm]=useState("");
  const [topic,setTopic]=useState("All");
  const words=term.toLowerCase().trim().split(/\s+/);
  const rows=questions.filter(q=>(topic==="All"||q.topic===topic)&&words.every(w=>[q.title,q.answer,q.example,q.action,q.topic,q.slug].join(" ").toLowerCase().includes(w)));
  return <div className={s.wrap}>
    <input type="search" aria-label="Search business questions" placeholder="Search by topic, like DBA or final pay" value={term} onChange={e=>setTerm(e.target.value)}/>
    <div className={s.filters}>{topics.map(t=><button key={t} aria-pressed={topic===t} onClick={()=>setTopic(t)}>{t}</button>)}</div>
    <p role="status">{rows.length} {rows.length===1?"question":"questions"}</p>
    {!rows.length&&<button onClick={()=>{setTerm("");setTopic("All")}}>Clear search and filters</button>}
    {rows.map(q=><Link className={s.row} key={q.slug} href={"/faq/"+q.slug}><small>{q.topic}</small><strong>{q.title} ↗</strong><span>{q.answer}</span></Link>)}
    <p>Looking for more detail? <Link href="/insights">Explore Insights</Link> or <Link href="/glossary">browse the glossary</Link>.</p>
  </div>
}
