import Link from "next/link";
import AttorneyConsultation from "@/app/insights/content/AttorneyConsultation";
import Assessment from "./Assessment";
import Calculator from "./Calculator";
import {plans,usd,type Kind} from "./plans";
import s from "../Package.module.css";
import w from "./review.module.css";

export default function Review({kind}:{kind:Kind}){
  const lease=kind==="lease";
  const p=plans[kind];
  const faq=lease?[
    ["guarantee","Is a personal guarantee included?","All three packages cover an ordinary personal guarantee associated with the lease. Redlining includes proposed changes where appropriate. Separate guarantors, side agreements or complex structures can affect the quote."],
    ["rounds","What counts as a negotiation round?","One round covers our review of one landlord draft and one consolidated response. The negotiation package includes up to two rounds and a final comparison. We’ll ask for approval before additional work."],
    ["rent","What if rent starts before the space is ready?","Bring the work letter and your expected opening date. We’ll compare when rent starts with delivery of the space, completion of improvements and any rent relief. The calculator assumes free months start at the beginning of the term."],
  ]:[
    ["redlines","Will I receive a contract I can send back?","Choose review and redlining or comprehensive review for a marked Word draft. The initial review package provides written findings and recommendations. Please ask for an editable file if one is available."],
    ["length","Does the page count determine my fee?","A short agreement may incorporate a long set of online terms. We’ll confirm the documents, industry, risks and requested changes before quoting. For a subcontract, identify any referenced prime contract."],
    ["response","What happens if the other side counters?","Comprehensive review covers one review of responsive revisions within the agreed scope. Further rounds and direct negotiation with the other party require a separate quote."],
  ];
  return <div className={s.page}>
    <section className={s.hero}><div className="site-container">
      <Link className={s.link} href="/services/flat-fee-projects">← All flat-fee projects</Link>
      <h1>{lease?<>Commercial lease <em>review</em></>:<>Commercial contract <em>review &amp; redlining</em></>}</h1>
      <p className={s.lead}>{p.intro}</p>
      <p className={s.price}>From {usd(p.tiers[0].price)} <span>{lease?"Texas commercial tenants":"Texas businesses"}</span></p>
      <div className={s.actions}><a className={s.primary} href="#fees">Compare flat fees</a>
        {lease&&<a className={s.link} href="#calculator">Calculate lease costs</a>}
        <a className={s.link} href="#assessment">Find my review level</a>
      </div>
      {!lease&&<Link className={s.link} href="/services/business-contract-package">Need a new agreement drafted?</Link>}
    </div></section>
    <section id="fees" className={s.ivory}><div className={"site-container "+w.pad}>
      <p className={s.label}>Starting fees</p><h2 className={s.heading}>Who will <em>send back changes?</em></h2>
      <div className={w.cards}>{p.tiers.map((t,i)=><article key={t.id} id={t.id}>
        <h3>{t.name}</h3><strong className={w.amount}>{usd(t.price)}+</strong>
        <p>{t.lead}</p><ul className={s.included}>{t.items.map(item=><li key={item}>{item}</li>)}</ul>
        <a className={s.link} href={lease?"#lease-consultation":"#package-consultation"}>Discuss option {i+1} ↓</a>
      </article>)}</div>
      <p>We’ll confirm the documents, revisions, timing and flat fee in writing before engagement. Document volume and complexity affect the quote. We ask for your approval before additional work. Disputes, litigation and specialized regulatory or tax advice fall outside these packages. Rush availability varies.</p>
    </div></section>
    <section className={"site-container "+s.split}>
      <div><p className={s.label}>Before signing</p><h2 className={s.heading}>{lease?"When does rent start?":"When will you get paid?"}</h2>
        <p>{lease?"Suppose the lease starts in March, but you can’t open until June. We’ll compare the dates in the lease and work letter to see who carries the cost of a delay.":"Suppose you finish a $60,000 project on Friday. Your invoice is due 30 days after acceptance, but the contract gives the customer no deadline to accept the work. We’ll look at how you can document completion and get the payment clock started."}</p>
      </div>
      <div><h3>What we review</h3><ul className={s.included}>{(lease?[
        "Rent increases, CAM, taxes, insurance and personal guarantees",
        "Buildout, allowances, delivery deadlines, repairs, HVAC and structural costs",
        "Permitted use, exclusivity, relocation and demolition rights",
        "Assignment, subletting, renewal, expansion and early exit",
        "Default, acceleration, casualty, condemnation and restoration at move-out",
      ]:[
        "Scope, exhibits, incorporated terms, acceptance and payment",
        "Indemnity, liability caps, guarantees and insurance",
        "Ownership of deliverables, confidentiality and exclusivity",
        "Automatic renewal, termination costs and dispute procedures",
      ]).map(line=><li key={line}>{line}</li>)}</ul>
      <Link className={s.link} href={lease?"/insights/what-to-review-before-signing-a-commercial-lease-in-texas":"/insights/contract-red-flags-texas-business-owners"}>{lease?"Read the commercial lease guide":"Read about contract red flags"}</Link></div>
    </section>
    {lease&&<Calculator/>}
    <Assessment kind={kind}/>
    <section className={s.ivory}><div className={"site-container "+w.pad}>
      <h2 className={s.heading}>Questions about <em>scope</em></h2>
      {faq.map(([id,title,answer])=><details id={id} key={id}><summary>{title}</summary><p>{answer}</p><a className={s.link} href={"#"+id}>Link to this question</a></details>)}
    </div></section>
    <div className={"site-container "+s.end}>
      <AttorneyConsultation topic={lease?"lease":"package"} heading="When do you need to respond?" description="Tell Tim what you received and what you want to change. The free call helps clarify scope, cost and availability. Document review begins after engagement."/>
      <Link className={s.link} href="/consultation?view=schedule">Schedule a Free Consultation</Link>
    </div>
  </div>;
}
