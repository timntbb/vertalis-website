import InsightTable from "./InsightTable";
import AttorneyConsultation from "./AttorneyConsultation";
import Link from "next/link";

export default function RemoveMemberLLCArticle() {
  return (
    <article className="text-neutral-300 leading-relaxed">
      <p className="mt-6 leading-8">
        A Texas LLC cannot ordinarily remove a member simply because the other owners want them gone.
      </p>
      <p className="mt-4 leading-8">
        The first place to look is the company agreement, called an operating agreement. If it contains a valid expulsion, <Link href="/glossary/buyout">buyout</Link>, or transfer mechanism, the company may have a path forward. If it does not, Texas law generally does not give the other members an automatic right to vote away someone’s ownership.
      </p>
      <p className="mt-4 leading-8">
        That distinction surprises business owners because control, employment, and ownership often feel like the same thing.
      </p>
      <p className="mt-4 leading-8">
        They are not.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Ownership Is Not the Same as Employment or Management
      </h2>
      <p className="mt-6 leading-8">
        Consider a three-member company.
      </p>
      <p className="mt-4 leading-8">
        One member stops working, refuses to attend meetings, and begins creating problems with customers. The other two members vote to terminate that person and remove their access to the company’s accounts.
      </p>
      <p className="mt-4 leading-8">
        Those actions may end the person’s employment or management authority. They do not necessarily eliminate the person’s ownership interest.
      </p>
      <p className="mt-4 leading-8">
        A <Link href="/glossary/membership-interest">membership interest</Link> is an economic interest in the LLC. A management position is the authority to participate in running it. Texas law treats those rights separately.
      </p>
      <p className="mt-4 leading-8">
        A member may therefore lose their position as president, manager, employee, or authorized signer while continuing to own part of the company.
      </p>
      <p className="mt-4 leading-8">
        That can leave the business in an uncomfortable position: the former operator is gone, but the owner remains.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Texas Does Not Provide an Automatic Right to Expel a Member
      </h2>
      <p className="mt-6 leading-8">
        The default rule is unusually direct.
      </p>
      <p className="mt-4 leading-8">
        <a href="https://tcss.legis.texas.gov/resources/BO/htm/BO.101.htm#:~:text=Sec.%20101.107.">Section 101.107</a> of the Texas Business Organizations Code provides that a member of a Texas LLC may not withdraw or be expelled from the company.
      </p>
      <p className="mt-4 leading-8">
        That is the statutory starting point.
      </p>
      <p className="mt-4 leading-8">
        Texas LLC law gives owners significant freedom to establish different rules in their Operating Agreement. The agreement can create circumstances under which a member may withdraw, be expelled, or be required to sell their interest.
      </p>
      <p className="mt-4 leading-8">
        This makes the Operating Agreement the center of the analysis.
      </p>
      <p className="mt-4 leading-8">
        The question is not simply whether the other owners have enough votes. The question is whether the governing documents give those votes the legal effect the owners expect.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Start With the Operating Agreement
      </h2>
      <p className="mt-6 leading-8">
        A properly drafted <Link href="/insights/operating-agreement-backbone-of-your-company">operating agreement</Link> may identify specific events that trigger removal or a mandatory buyout.
      </p>
      <p className="mt-4 leading-8">
        Those events might include:
      </p>
      <ul className="mt-4 ml-6 list-disc space-y-2 leading-8">
        <li>Material breach of the Operating Agreement</li>
        <li>Fraud, theft, or misuse of company property</li>
        <li>Failure to make an agreed capital contribution</li>
        <li>Loss of a required professional license</li>
        <li>Competition with the company</li>
        <li>Bankruptcy or insolvency</li>
        <li>Criminal conduct affecting the business</li>
        <li>Failure to perform agreed responsibilities</li>
        <li>Death or permanent disability</li>
        <li>A specified vote of the other members</li>
      </ul>
      <p className="mt-4 leading-8">
        Finding a triggering event is only the beginning.
      </p>
      <p className="mt-4 leading-8">
        The agreement should also explain who decides whether the event occurred, what vote is required, how the member’s interest will be valued, when payment is due, and whether the purchase price can be reduced for damages caused by the member.
      </p>
      <p className="mt-4 leading-8">
        Without those mechanics, a removal provision can create a second dispute instead of resolving the first.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Can I remove a member if we never signed an operating agreement?</h2>
      <p className="mt-4 leading-8">Possibly, but I would start by determining whether you actually have a company agreement.</p>
      <p className="mt-4 leading-8">Texas law recognizes written, oral and implied company agreements under <a href="https://tcss.legis.texas.gov/resources/BO/htm/BO.101.htm#:~:text=Sec.%20101.001.">Section 101.001</a>. Under <a href="https://tcss.legis.texas.gov/resources/BO/htm/BO.101.htm#:~:text=Sec.%20101.052.">Section 101.052</a>(g), a member may also be bound by an existing company agreement even if that member never signed it.</p>
      <p className="mt-4 leading-8">Suppose three individuals form a Texas LLC. An attorney prepares a thirty-page operating agreement and emails it to all three members. Nobody signs it.</p>
      <p className="mt-4 leading-8">For the next four years, the members divide profits according to the percentages identified in the agreement, make the capital contributions contemplated by the agreement and conduct annual meetings using the procedures outlined in the agreement.</p>
      <p className="mt-4 leading-8">One member then stops working in the business. The remaining two members pull up the original document and discover a provision allowing them to purchase a member’s interest if that member fails to perform certain responsibilities.</p>
      <p className="mt-4 leading-8">Can they enforce it?</p>
      <p className="mt-4 leading-8">I would want to see considerably more than the unsigned document, starting with the <Link href="/insights/are-oral-email-and-text-agreements-enforceable-in-texas">emails and communications between the members</Link>.</p>
      <InsightTable label="Evidence" rows={[
        [
                "Evidence",
                "What it may help establish"
        ],
        [
                "Emails circulating the agreement",
                "Whether the document was proposed, accepted or still being negotiated"
        ],
        [
                "Earlier drafts and revisions",
                "Which provisions remained disputed"
        ],
        [
                "Meeting minutes and written consents",
                "Whether the owners previously relied on the agreement"
        ],
        [
                "Distributions and financial records",
                "Whether the parties followed particular economic arrangements"
        ],
        [
                "Communications concerning removal",
                "Whether the parties discussed or accepted the specific removal mechanism"
        ],
        [
                "Signature and effective-date provisions",
                "Whether execution was intended as a condition of effectiveness"
        ]
]} />
      <p className="mt-4 leading-8">The fact that all three members agreed to divide profits in a particular manner may be persuasive evidence of that arrangement. I would be considerably more cautious about concluding that the same conduct establishes an agreement allowing two members to forcibly purchase the third member’s interest.</p>
      <p className="mt-4 leading-8">I would also want to know whether anyone objected to the removal provision, whether the parties conditioned the agreement’s effectiveness on execution and whether a different agreement was already in place.</p>
      <p className="mt-4 leading-8">There is a considerable difference between establishing that the members reached an agreement concerning certain aspects of the business and establishing that a particular thirty-page document governs their entire relationship.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">A Vote Alone May Not Be Enough</h2>
      <p className="mt-4 leading-8">In <a href="https://law.justia.com/cases/texas/fifth-court-of-appeals/2026/05-25-01351-cv.html"><em>Inman v. Loe</em></a>, the Dallas Court of Appeals considered a dispute involving an LLC member who had been excluded from company operations and was subsequently the subject of a formal vote attempting to remove him from the company.</p>
      <p className="mt-4 leading-8">The company agreement addressed voluntary withdrawal and the removal of individuals from management positions. It did not provide the involuntary member expulsion procedure the other owner attempted to exercise.</p>
      <p className="mt-4 leading-8">In determining when the claims accrued, the court distinguished the earlier exclusion from management from the later attempt to deprive Inman of his ownership interest. The court reversed the trial court’s judgment and remanded the case for further proceedings.</p>
      <p className="mt-4 leading-8">If your operating agreement authorizes you to remove a manager, read the provision carefully before assuming it also allows you to acquire that person’s ownership interest.</p>
      <AttorneyConsultation topic="removal" heading="Trying to remove a member from your LLC?" description="Talk with Tim about your company’s ownership structure, any agreements between the members and the circumstances that led you to consider removal." />
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        What If the Agreement Does Not Permit Removal?
      </h2>
      <p className="mt-6 leading-8">
        When the Operating Agreement contains no workable expulsion provision, the available options become narrower.
      </p>
      <h3 className="mt-8 text-xl font-semibold tracking-[-0.025em] text-white md:text-2xl">
        Negotiate a Buyout
      </h3>
      <p className="mt-6 leading-8">
        The cleanest solution is often a negotiated purchase of the departing member’s interest.
      </p>
      <p className="mt-4 leading-8">
        The parties must agree on value, payment terms, releases, tax treatment, and any continuing obligations. The Operating Agreement may also restrict transfers or require approval from other members.
      </p>
      <p className="mt-4 leading-8">
        A buyout does not require the parties to like each other.
      </p>
      <p className="mt-4 leading-8">
        It requires them to decide that a controlled separation is less expensive than continued conflict.
      </p>
      <h3 className="mt-8 text-xl font-semibold tracking-[-0.025em] text-white md:text-2xl">
        Separate the Member From Management
      </h3>
      <p className="mt-6 leading-8">
        Even when the company cannot remove someone as an owner, it may be able to remove that person from an operational role.
      </p>
      <p className="mt-4 leading-8">
        The available authority depends on whether the LLC is member-managed or manager-managed and what the certificate of formation and Operating Agreement provide.
      </p>
      <p className="mt-4 leading-8">
        This can protect the business while the ownership dispute is resolved. But it must be done carefully. Cutting off information, distributions, or other membership rights without authority can generate additional claims.
      </p>
      <h3 className="mt-8 text-xl font-semibold tracking-[-0.025em] text-white md:text-2xl">
        Enforce Existing Obligations
      </h3>
      <p className="mt-6 leading-8">
        A member’s misconduct may support claims for breach of the Operating Agreement, misuse of company assets, fraud, or other violations depending on the documents and facts.
      </p>
      <p className="mt-4 leading-8">
        The appropriate remedy may be damages, an injunction, an accounting, or enforcement of a contractual obligation. Forfeiture of ownership does not automatically follow.
      </p>
      <p className="mt-4 leading-8">
        That difference matters.
      </p>
      <p className="mt-4 leading-8">
        A member who breaches an agreement does not necessarily stop being an owner. Unless the agreement establishes forfeiture, dilution, or a mandatory sale as a consequence, the company may have a claim without having a removal right.
      </p>
      <h3 className="mt-8 text-xl font-semibold tracking-[-0.025em] text-white md:text-2xl">
        Consider Judicial Winding Up
      </h3>
      <p className="mt-6 leading-8">
        In severe cases, an owner may ask a court to order the winding up and termination of the LLC.
      </p>
      <p className="mt-4 leading-8">
        <a href="https://tcss.legis.texas.gov/resources/BO/htm/BO.11.htm#:~:text=Sec.%2011.314.">Section 11.314</a> of the Texas Business Organizations Code permits that remedy under limited circumstances, including when another owner’s conduct makes it not reasonably practicable to continue the business with that owner or when the company cannot reasonably operate in conformity with its governing documents.
      </p>
      <p className="mt-4 leading-8">
        But <Link href="/glossary/judicial-winding-up">judicial winding up</Link> is not a routine method for expelling one member.
      </p>
      <p className="mt-4 leading-8">
        It places the company itself at risk of termination. It is pressure at the entity level, not a simple ownership-editing tool.
      </p>
      <p className="mt-4 leading-8">
        For an operating business with employees, customers, contracts, and valuable goodwill, that can be a very expensive form of leverage.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Filing Something With the Secretary of State Does Not Transfer Ownership
      </h2>
      <p className="mt-6 leading-8">
        Texas LLC ownership is not maintained through a public shareholder registry.
      </p>
      <p className="mt-4 leading-8">
        The Texas Secretary of State accepts certain filings identifying governing persons, but it does not decide who legally owns a membership interest. The Secretary of State’s own business-entity guidance explains that LLC ownership changes are governed by the applicable law and the company’s governing documents.
      </p>
      <p className="mt-4 leading-8">
        Removing someone’s name from a filing therefore does not, by itself, cancel their membership interest.
      </p>
      <p className="mt-4 leading-8">
        Ownership must be changed through a legally effective transfer, redemption, buyout, expulsion provision, or other authorized transaction.
      </p>
      <p className="mt-4 leading-8">
        The paperwork should reflect the transaction. It does not replace it.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        What the Remaining Members Should Not Do
      </h2>
      <p className="mt-6 leading-8">
        When a relationship deteriorates, business owners often act first and examine the documents later.
      </p>
      <p className="mt-4 leading-8">
        That is where a manageable dispute becomes expensive.
      </p>
      <p className="mt-4 leading-8">
        The remaining members should not assume they can:
      </p>
      <ul className="mt-4 ml-6 list-disc space-y-2 leading-8">
        <li>Vote away an ownership interest without contractual authority</li>
        <li>Backdate amendments or transfer documents</li>
        <li>Reallocate the removed member’s percentage informally</li>
        <li>Stop required distributions as punishment</li>
        <li>Transfer company assets to a new entity to avoid the member</li>
        <li>Treat removal from employment as the loss of ownership</li>
        <li>Amend the agreement without satisfying its voting requirements</li>
      </ul>
      <p className="mt-4 leading-8">
        Those actions may create claims against both the company and the people directing them.
      </p>
      <p className="mt-4 leading-8">
        The goal is not merely to force the difficult member out of the building. It is to create a separation that will remain enforceable after the dispute receives legal scrutiny.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        The Best Removal Process Is Written Before It Is Needed
      </h2>
      <p className="mt-6 leading-8">
        Member-removal disputes are usually drafting problems that reveal themselves under pressure.
      </p>
      <p className="mt-4 leading-8">
        A strong Operating Agreement establishes:
      </p>
      <ul className="mt-4 ml-6 list-disc space-y-2 leading-8">
        <li>Grounds for removal</li>
        <li>The required approval threshold</li>
        <li>Notice and hearing procedures</li>
        <li>Whether the affected member may vote</li>
        <li>A valuation method</li>
        <li>Payment timing and security</li>
        <li>Treatment of outstanding loans and guarantees</li>
        <li>Access to company information</li>
        <li>Releases and restrictive covenants</li>
        <li>A process for resolving valuation disputes</li>
      </ul>
      <p className="mt-4 leading-8">
        Without that structure, the members may spend more time fighting over how to separate than deciding whether separation is necessary.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Structure Creates the Exit
      </h2>
      <p className="mt-6 leading-8">
        A difficult member cannot always be removed from a Texas LLC simply because the other owners have lost confidence in them.
      </p>
      <p className="mt-4 leading-8">
        The Operating Agreement may provide the answer. A negotiated buyout may create one. Serious misconduct may justify litigation or other protective relief.
      </p>
      <p className="mt-4 leading-8">
        But when none of those paths exists, the other members cannot safely manufacture an expulsion process after the relationship has already broken down.
      </p>
      <p className="mt-4 leading-8">
        Ownership can survive a change in job title.
      </p>
      <p className="mt-4 leading-8">
        The time to design the exit is before anyone needs to use it.
      </p>
    </article>
  );
}
