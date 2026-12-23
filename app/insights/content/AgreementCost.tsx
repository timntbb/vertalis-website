import Link from "next/link";
import { agreementPath, fees } from "@/components/llcFees";

export default function AgreementCost(){
  return <article className="text-neutral-300 leading-relaxed">
    <p>At Vertalis, a custom <Link href={agreementPath+"#fees"}>Texas LLC operating agreement</Link> costs {fees[0]} for a single member, {fees[1]} for two or three members and {fees[2]} for four or more. That starting price applies to the LLC as a whole. A twelve-member family business that needs rules for passing ownership to the next generation may pay considerably more. We’ll confirm the fee in writing before you hire us.</p>
    <p>Before comparing that price with another quote, I would find out what the attorney intends to do with the information you provide.</p>
    <h2>What does a 50% interest entitle you to?</h2>
    <p>Assume you put $100,000 into a business. Your partner left a job paying $85,000 a year to run it. The two of you agreed to split ownership equally.</p>
    <p>At the end of the first year, after paying expenses and setting aside operating reserves, the company has $40,000 available. Your partner expects a check for $20,000. You expect the entire $40,000 to go toward recovering your initial investment.</p>
    <p>Both of you would have given the attorney exactly the same answer if the only question on the intake form was what percentage of the business you owned.</p>
    <p>How did the company record the $100,000? Did you loan the money to the LLC? Did the two of you agree that your capital would be returned before you split the remaining cash? Was your partner supposed to receive compensation for running the company?</p>
    <p>If the money was a loan, I would want to see the repayment terms. If it was a capital contribution, I would want to know how the two of you intended to treat that contribution when the company made distributions. Have your CPA review how the proposed arrangement will be handled for tax purposes.</p>
    <h2>Why would a single owner pay for an agreement?</h2>
    <p>Suppose you own a landscaping company. Your operations manager orders supplies, schedules crews and deals with customers while you’re on a job site. You’re comfortable letting him replace a mower. You want to approve the financing on a new truck yourself.</p>
    <p>Start with the authority you want that manager to have. Then compare the agreement with the instructions you’ve given your bank, equipment suppliers and employees. An internal spending limit alone may do very little to resolve a disagreement with a supplier who was told the manager could place orders on your behalf.</p>
    <p>Texas calls an operating agreement a company agreement. <a href="https://tcss.legis.texas.gov/resources/BO/htm/BO.101.htm#101.001">Section 101.001 of the Texas Business Organizations Code</a> expressly recognizes an agreement with only one member. Whether you need help drafting one depends in part on <Link href="/insights/operating-agreement-backbone-of-your-company">how your business operates</Link> and what you already have in place.</p>
    <h2>What changes when you add a fourth member?</h2>
    <p>Take a company with four equal owners. An agreement requiring approval by members holding at least 75% of the ownership interests allows three of them to approve a sale. Change the requirement to more than 75% and all four have to agree.</p>
    <p>Now give one owner 55% and each of the others 15%. Under the first provision, the three smaller owners together hold only 45%. The majority owner needs two of those members to reach the threshold. A provision requiring three votes, with each member getting one vote, produces a considerably different result.</p>
    <p>Run the numbers before you sign. You may be comfortable with three people approving an equipment purchase and want a different rule for selling the company.</p>
    <h2>Will you be charged again for a buyout provision?</h2>
    <p>Our drafting fee includes working through customary buyout terms. Suppose a departing owner’s interest is worth $200,000. The company has $35,000 in the bank and payroll is due Friday. An agreement requiring payment in full within ten days gives the remaining owners very little time to arrange financing.</p>
    <p>Consider who will buy the interest, how the price will be determined and how long the buyer will have to pay. Hiring an appraiser, negotiating an existing departure or preparing a separate purchase agreement involves additional work outside the drafting fee.</p>
    <h2>What if you already have an agreement?</h2>
    <p>Bring the signed copy and each amendment. If you only need to change a manager’s spending authority, a limited amendment may be sufficient. If you’ve changed ownership several times and have conflicting provisions in different documents, a restatement may be easier to work with. We use the same pricing structure for straightforward restatements.</p>
    <p>Check the amendment provision before assuming a majority vote will be enough. Under <a href="https://tcss.legis.texas.gov/resources/BO/htm/BO.101.htm#101.052">Sections 101.052 through 101.054</a>, the default rule requires each member’s consent to amend, but the company agreement can generally change that rule.</p>
    <h2>What should you ask before hiring an attorney?</h2>
    <p>Ask who the attorney will represent, whether you’ll have an opportunity to discuss the draft and what happens if the owners disagree about a provision. For an existing LLC, Vertalis generally represents the company. Our fee includes an attorney walkthrough, one consolidated round of revisions and final Word and PDF copies with signing instructions. Negotiating among owners and designing specialized investor or tax arrangements require a separate scope.</p>
    <p>Before your call, work through the <Link href="/insights/texas-llc-operating-agreement-checklist">operating agreement checklist</Link>. If you and your business partner give different answers to the $40,000 question, that’s a good place to start.</p>
    <p><Link href={agreementPath+"#fees"}>Build a checklist for your LLC</Link> or <Link href="/consultation?view=schedule">Schedule a Free Consultation</Link>.</p>
  </article>;
}
