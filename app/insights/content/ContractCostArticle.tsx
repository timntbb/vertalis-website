import Link from "next/link";
import { fee } from "@/components/ContractPackage";

export default function ContractCostArticle() {
  return <article className="text-neutral-300 leading-relaxed">
    <p>A customer has agreed to pay your consulting firm $6,000 to review its operations at one location. Your proposal identifies what you intend to do and when you expect to finish. You would like an attorney to prepare the agreement before you start.</p>
    <p>How much should you expect to spend?</p>
    <p>At Vertalis, our <Link href="/services/business-contract-package">Business Contract Package</Link> ranges from {fee} for qualifying engagements. We quote one flat fee after discussing what you sell and which agreements you need. That is our fee for a defined set of reusable documents. An individual contract can be quoted separately.</p>
    <h2>What are you asking the attorney to prepare?</h2>
    <p>If you expect to do this particular job once, it may make sense to put the terms of the relationship and the description of the work in a single agreement.</p>
    <p>Now assume the customer operates forty locations. Depending on how the first review goes, you may be asked to visit several more over the next year. The customer wants the same payment terms for each location, but your fee will vary depending on travel and the number of employees you interview.</p>
    <p>In that situation, I would consider using a <Link href="/insights/master-services-agreement-drafting">Master Services Agreement</Link> with a short <Link href="/insights/statement-of-work-drafting">Statement of Work</Link> for each assignment. The customer can agree to the general terms once. You can then document the location, fee and schedule each time they call.</p>
    <p>Before choosing that arrangement, I would ask who actually owns the locations. Forty offices operated by one company present a different contracting issue than forty independently owned franchises using the same name.</p>
    <h2>What moves a project toward the higher end of the range?</h2>
    <p>Consider what you give your customer after the site visit. You may prepare a report using a scoring system you developed several years ago. You want the customer to circulate the report internally. You also intend to use the same scoring system for everyone else you work with.</p>
    <p>If your customer expects to own everything associated with the project, the two of you may have considerably different expectations about what the $6,000 purchases.</p>
    <p>I would want to understand what you developed before the engagement, what you are preparing specifically for the customer and what each of you intends to do with the finished work. If you hire someone else to assist with the report, I would also want to see what that person agreed to deliver to you.</p>
    <p>That review can take more time than preparing several short order forms. Counting the number of pages or documents gives you very little information about how much work is involved.</p>
    <h2>What happens when the customer changes the assignment?</h2>
    <p>On Wednesday, the customer asks whether you can visit a second location while you are in town. You agree. The additional visit requires another day of work and a hotel reservation.</p>
    <p>Before booking the room, I would confirm who can approve the additional expense and whether the customer expects the second visit to be included in the original $6,000. A short <Link href="/glossary/change-order">change order</Link> can identify the additional fee and any change in the date you will deliver the report.</p>
    <p>When comparing proposals from attorneys, find out whether you will receive that supporting form and instructions explaining when to use it. Ask who will fill it out, who needs to sign and what to do if the customer sends its own purchase order.</p>
    <h2>Should you have your own contract if customers send you theirs?</h2>
    <p>If every customer requires you to sign its agreement, I would start by reviewing the document you are actually being asked to sign. Preparing your own set of forms may have limited value if your customers will never use them.</p>
    <p>On the other hand, if you routinely send proposals and begin work as soon as someone replies by email, a reusable agreement and a consistent approval process may be worth discussing.</p>
    <p>Our package includes editable Word documents, written instructions, the revisions identified in your proposal and an attorney walkthrough. Negotiating a customer’s revisions, complex licensing and specialized regulatory matters require a separate scope and fee.</p>
    <h2>What should you have ready for a consultation?</h2>
    <p>Think about the last customer you signed. How did you calculate the price? At what point did you expect to get paid? If your customer called tomorrow and cancelled the project, what expenses would you already have incurred?</p>
    <p>That conversation helps us determine whether you need <Link href="/services/contracts-transactions/contract-drafting-review">individual drafting or review</Link>, a set of reusable agreements or help negotiating an existing contract. Keep confidential details out of the scheduling form. We can discuss how to share a representative proposal after checking for conflicts.</p>
    <p>See <Link href="/faq/business-contract-package">questions about pricing, revisions and turnaround</Link> or <Link href="/consultation?view=schedule">Schedule a Free Consultation</Link>.</p>
  </article>;
}
