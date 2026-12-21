import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AttorneyConsultation from "@/app/insights/content/AttorneyConsultation";
import { CounselTools } from "./CounselTools";
import { pages } from "@/app/faq/registry";
import { findOffering } from "@/app/services/offerings";
import s from "./Counsel.module.css";

const path = "/services/people-operations/outside-general-counsel";
const areas = [
  ["Commercial agreements","A customer sends back your contract with a new indemnity clause. What can sales agree to without another round of negotiations?", "contracts-transactions/master-services-agreements"],
  ["Employees and contractors","A salesperson gives notice the week before a large commission is due. Review the compensation plan before deciding what to pay.", "people-operations/employment-agreements"],
  ["Company ownership","A key employee wants equity. Decide what happens to their interest if they leave.", "company-ownership/ownership-changes"],
  ["Business operations","A vendor renewal is approaching. Check the notice requirements and assign someone to act before the deadline.", "contracts-transactions/contract-drafting-review"],
  ["Growth and acquisitions","Your company is buying a competitor. Identify the contracts that need consent before you commit to a closing date.", "growth-capital/business-purchases"],
  ["Disputes","A customer withholds payment on one job. Check what the agreement says before stopping work on another.", "disputes-litigation/breach-of-contract"],
];
const faq = [
  ["Fees and billing","counsel-cost"],
  ["When to hire counsel","counsel-fit"],
  ["What the engagement covers","counsel-scope"],
  ["Working with your attorney","working-with-counsel"],
  ["Comparing arrangements","counsel-options"],
];
const examples = [
  ["As needed","Hourly counsel","Your lease comes up for renewal in June. You may go several months before you need legal help again. You pay for the time spent on the work you authorize."],
  ["Recurring work","Monthly counsel","Your team regularly sends customer contracts and employment questions. A monthly arrangement can cover agreed work within defined limits, with a process for approving additional work."],
  ["Leadership support","Fractional general counsel","You want counsel involved in management meetings, negotiations and planning. Together we identify the decisions that need legal input and the responsibilities your team will retain."],
];

export function CounselFeature({ compact = false }: { compact?: boolean }) {
  return <section className={s.feature}>
    <div className={"site-container " + s.split}>
      <div><p className={s.label}>Outside General Counsel</p><h2>Your business has grown. <em>So have its legal needs.</em></h2></div>
      <div>{!compact && <p>How often do you find yourself explaining the same customer relationship to a lawyer every time a new contract comes across your desk?</p>}
      <p>Work with an attorney who knows how your business operates, from the terms your sales team negotiates to the agreements you use when hiring.</p>
      <Link className={s.line} href={path}>Explore Outside General Counsel <ArrowUpRight size={18} aria-hidden /></Link></div>
    </div>
  </section>;
}

export function CounselPage() {
  const service = findOffering("people-operations","outside-general-counsel")!;
  const topics = faq.filter(([,slug]) => pages.some(p => p.slug === slug));
  return <div className={s.counsel}>
    <header className={s.hero}><div className="site-container">
      <p className={s.label}>Outside General Counsel · Texas</p>
      <h1>An attorney who <em>knows your business.</em></h1>
      <p>When a customer asks you to change your contract, it helps to have an attorney who already knows what you sell, what you’ve promised and how you get paid.</p>
      <div className={s.actions}><Link href="/consultation?view=schedule" className="button-primary">Schedule a Free Consultation <ArrowUpRight size={17} aria-hidden /></Link><a href="#review" className={s.line}>How it works ↓</a></div>
    </div></header>
    <div className={s.paper}><section id="review" className={"site-container "+s.band}>
      <p className={s.label}>Day-to-day decisions</p><h2>What does outside general counsel handle?</h2>
      <div className={s.areas}>{areas.map(([title,body,url],i)=><Link key={title} href={"/services/"+url}>
        <span className={s.label}>0{i+1}<ArrowUpRight size={20} aria-hidden /></span><h3>{title}</h3><p>{body}</p>
      </Link>)}</div>
    </section></div>
    <section id="common-needs" className={"site-container "+s.split}>
      <div><p className={s.label}>{service.question}</p><h2>What does that look like on a <em>Tuesday afternoon?</em></h2></div>
      <div><p>Your largest customer wants a new services agreement signed by Friday. An employee just gave notice and is leaving for a competitor. Your landlord has sent a proposed lease amendment.</p>
      <p>The first thing I’d want to know about that lease is why the landlord wants to change it. If you’re selling the business in six months, a change to the assignment provision could affect whether you can close the sale.</p>
      <p>That’s the benefit of having an attorney who knew about the sale before the amendment arrived.</p>
      {service.needs.map(({situation,response})=><details className={s.detail} key={situation}><summary>{situation}</summary><p>{response}</p></details>)}
      <div aria-label="Background reading" className={s.reading}>
        <Link href="/insights/fractional-general-counsel">Fractional counsel in practice</Link>{" "}
        <Link href="/insights/contract-chaos">Keeping contracts consistent</Link>{" "}
        <Link href="/glossary/authority-to-bind-a-company">Authority to bind a company</Link>{" "}
        <Link href="/glossary/fractional-general-counsel">Counsel terminology</Link>{" "}
      </div></div>
    </section>
    <div className={s.paper}><section id="pricing" className={"site-container "+s.band}>
      <p className={s.label}>Scope and fees</p><h2>How often do you need a lawyer?</h2>
      <p className={s.intro}>Start with the last three matters that took you away from running your company. Which ones are likely to come up again next month?</p>
      <div className={s.models}>{examples.map(([frequency,title,body])=><div key={title}><p className={s.label}>{frequency}</p><h3>{title}</h3><p>{body}</p></div>)}</div>
      <div className={s.note}><h3>What might you budget?</h3>
      <p>For planning purposes, consider $1,500 to $3,500 per month for recurring contract and employment questions, or $5,000 or more for substantial involvement in leadership meetings and negotiations.</p>
      <p>These are illustrations. Your fee depends on the work, volume and deadlines we agree on. Discussing a potential acquisition, for example, is a different assignment from negotiating the purchase and handling the closing. Confirm separately scoped work and fees before it begins.</p></div>
      <CounselTools />
    </section></div>
    <section id="questions-title" className={"site-container "+s.split}>
      <div><p className={s.label}>Questions from owners</p><h2>Before you hire <em>outside counsel.</em></h2></div>
      <div>{service.questions.map(({question,answer})=><details className={s.detail} key={question}><summary><h3>{question}</h3></summary><p>{answer}</p></details>)}
      <div data-markdown="omit">{topics.map(([title,slug])=><Link className={s.row} key={slug} href={"/faq/"+slug}>{title}<ArrowUpRight aria-hidden size={19}/></Link>)}</div></div>
    </section>
    <section id="talk" className={"site-container "+s.split}>
      <div><p className={s.label}>Meet your attorney</p><h2>Tim Nichols</h2>
      <p>Before practicing law, I worked in engineering and project management. I know how quickly a contract issue can turn into a scheduling problem for the people responsible for delivering the work.</p>
      <Link className={s.line} href="/about/tim-nichols">About Tim · JD, MBA · Air Force veteran ↗</Link></div>
      <AttorneyConsultation topic="gc-service" heading="Let’s talk about your business." description="Tell me what your company does and which decisions keep landing on your desk. We can discuss whether to start with one project or explore an ongoing arrangement."/>
    </section>
  </div>;
}
