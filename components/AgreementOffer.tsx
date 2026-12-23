import Link from "next/link";
import AttorneyConsultation from "@/app/insights/content/AttorneyConsultation";
import AgreementPrep from "./AgreementPrep";
import { agreementPath, costPath, fees } from "./llcFees";
import s from "./Package.module.css";
import a from "./Agreement.module.css";

const questions = [
  ["cost","How much does an attorney charge for a Texas LLC operating agreement?",`Vertalis charges ${fees[0]} for one member, ${fees[1]} for two or three and ${fees[2]} for four or more. For larger LLCs, we quote the fee based on the number of members and the complexity of the agreement. We confirm the price in writing before you hire us.`],
  ["template","Can I use a free operating agreement template?","You can start with one. Try applying it to a specific decision. If one owner wants to borrow $75,000 for equipment, can that owner approve the loan alone? Check the sections on management, voting and borrowing together."],
  ["single-member","Do I need a written agreement if I’m the only owner?","Texas recognizes a single-member company agreement. You can form an LLC without a written agreement, but documenting management and signing authority can help when a lender requests proof. Check bank mandates and estate documents separately."],
  ["after-formation","Can I get an operating agreement after forming my LLC?","Yes. Bring the certificate of formation and any records of what the members previously agreed to. Texas recognizes oral and implied company agreements, so the absence of a signed document doesn’t necessarily mean you’re starting from scratch."],
  ["restatement","Can you replace my existing agreement?","Yes. The same pricing structure applies to straightforward restatements. We’ll review the current agreement and amendments to identify what needs to change and whose consent is required. A focused amendment may make more sense for a single change."],
  ["buyout","Does the fee include buyout provisions?","Yes. We can address who may buy, how to establish the price and when payments are due. A valuation, separate purchase documents or negotiating an actual departure would be separate work."],
  ["representation","Can one attorney prepare the agreement for multiple members?","Yes. For an existing LLC, Vertalis generally represents the company. A member who needs advice about personal exposure or whether to accept the deal may need independent counsel. We confirm who the client is before starting work."],
  ["timing","How long does drafting take?","We aim to send the first draft within 3 to 5 business days after engagement and complete intake. We’ll confirm availability before you hire us. The final signing date depends on feedback and approvals."],
];
export function AgreementOffer({children}:{children:React.ReactNode}){
  return <div className={s.page}>
    <header className={s.hero}><div className="site-container">
      <p className={s.label}>Company &amp; Ownership · Frisco, Texas</p>
      <h1>Custom Texas LLC <em>Operating Agreements</em></h1>
      <p className={s.lead}>You put $100,000 into the business. Your partner runs it. You agreed to split ownership equally. When the company has money to distribute, do you get your $100,000 back first?</p>
      <p className={s.lead}>We draft your agreement around how you intend to run the company, pay the owners and handle a change in ownership.</p>
      <div className={s.actions}><a className={s.primary} href="#fees">Compare fees from {fees[0]}</a><a className={s.link} href="#llc-consultation">Schedule a Free Consultation</a></div>
    </div></header>
    <AgreementPrep />
    <section className={"site-container "+s.split} id="review">
      <div><p className={s.label}>Custom drafting</p><h2 className={s.heading}>What your <em>fee covers</em></h2>
        <p>We’ll discuss the decisions you’re comfortable letting a manager make alone. Hiring an employee may be routine. Signing a five-year lease on a second location may require a vote.</p>
        <p>For an existing LLC, we generally represent the company. We’ll confirm who can give instructions and how the members will provide feedback.</p>
        <div className={s.actions}><Link href={costPath} className={s.link}>How to compare operating agreement quotes</Link></div>
      </div>
      <ol className={s.steps}>{[
        ["Review the existing arrangements","We review your formation documents, any current agreement and amendments, and what each owner has committed to contribute."],
        ["Draft the agreement","We discuss options for authority, compensation, distributions and voting. Where relevant, we address transfers, member departures, deadlock, buyout pricing and payment terms, succession and dissolution."],
        ["Review it with Tim Nichols","We target a first draft within 3 to 5 business days after engagement and complete intake. Tim walks you through the terms and how they apply to your business."],
        ["Prepare for signature","Send one consolidated round of revisions. We provide the final agreement in Word and PDF with signing instructions."],
      ].map(([name,copy],i)=><li key={name}><span>0{i+1}</span><div><h3>{name}</h3><p>{copy}</p></div></li>)}</ol>
    </section>
    <section className={s.ivory} aria-labelledby="questions-title"><div className={"site-container "+a.box}>
      <h2 id="questions-title" className={s.heading}>Operating agreement <em>questions</em></h2>
      {questions.map(([id,name,answer])=><details key={id} id={id}><summary>{name}</summary><p>{answer}</p><a className={s.link} href={"#"+id}>Link to this question</a></details>)}
      <p className={s.small}>Texas law · <a className={s.link} href="https://tcss.legis.texas.gov/resources/BO/htm/BO.101.htm">Texas Business Organizations Code §§ 101.001, 101.052–101.054</a></p>
    </div></section>
    <div className={"site-container "+s.end}>
      <AttorneyConsultation topic="llc" heading="What still needs to be decided?" description="Tell Tim how many people will own the LLC and whether you have an agreement in place. The free call helps identify the right scope and fee. Drafting and legal review begin after engagement."/>
      <Link className={s.link} href="/consultation?view=schedule">Schedule a Free Consultation</Link>
    </div>
    {children}
  </div>;
}
const prompts:Record<string,string>={
  "texas-llc-operating-agreement-checklist":"Ready to put those decisions in writing?",
  "operating-agreement-backbone-of-your-company":"What would it cost to draft your agreement?",
  "50-50-founder-equity-splits-hidden-risk-startup-deadlocks":"Still able to agree on a way to break a tie?",
  "how-to-remove-a-member-from-a-texas-llc":"Updating the rules after a departure?",
};
export function AgreementLink({slug}:{slug:string}){
  if(!prompts[slug])return null;
  return <aside className={s.wrap} aria-label="Custom operating agreements"><div className={s.promo}>
    <p className={s.label}>Texas LLC operating agreements</p><h2 className={s.heading}>{prompts[slug]}</h2>
    <p>Compare fees for custom drafting and straightforward restatements. An active ownership dispute or a negotiated exit requires a separate engagement.</p>
    <div className={s.actions}><Link className={s.primary} href={agreementPath+"#fees"}>See fees by member count</Link>
    <Link className={s.link} href={costPath}>What does the fee cover?</Link></div>
  </div></aside>;
}
