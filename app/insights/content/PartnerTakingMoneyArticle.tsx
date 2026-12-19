import InsightTable from "./InsightTable";
import AttorneyConsultation from "./AttorneyConsultation";
import Link from "next/link";

export default function PartnerTakingMoneyArticle() {
  return (
    <article className="text-neutral-300 leading-relaxed">
      <p className="mt-6 leading-8">
        If your business partner is taking money from the company without authorization, you may be able to demand records, restrict future transactions, pursue repayment, seek emergency court relief, or bring claims on behalf of the company.
      </p>
      <p className="mt-4 leading-8">
        But the first step is determining what actually happened.
      </p>
      <p className="mt-4 leading-8">
        Not every questionable withdrawal is legally theft. The payment could be compensation, a <Link href="/glossary/distribution">distribution</Link>, reimbursement, repayment of a member loan, or another transaction the partner was authorized to approve.
      </p>
      <p className="mt-4 leading-8">
        The real question is whether the payment was permitted by the operating agreement, company approvals, and the partner’s authority.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Start With the Operating Agreement
      </h2>
      <p className="mt-6 leading-8">
        The operating agreement should establish how company money can be used and who has authority to authorize transactions.
      </p>
      <p className="mt-4 leading-8">
        Relevant provisions may address:
      </p>
      <ul className="mt-4 ml-6 list-disc space-y-2 leading-8">
        <li>Member and manager compensation</li>
        <li>Owner distributions</li>
        <li>Reimbursement of expenses</li>
        <li>Loans to members</li>
        <li>Related-party transactions</li>
        <li>Signing authority</li>
        <li>Spending limits</li>
        <li>Voting requirements</li>
        <li>Access to financial accounts</li>
        <li>Conflicts of interest</li>
      </ul>
      <p className="mt-4 leading-8">
        A payment that appears improper may be allowed under one of these provisions. The reverse is also true: a partner may have access to the bank account without having legal authority to use company funds for personal purposes.
      </p>
      <p className="mt-4 leading-8">
        Access is not the same as authorization.
      </p>
      <p className="mt-4 leading-8">
        Bank permissions determine what a person can physically do. The operating agreement and <Link href="/insights/can-my-business-partner-make-decisions-without-me">company approvals</Link> help determine what that person is legally permitted to do.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Where did the money come from?</h2>
      <p className="mt-4 leading-8">Suppose you discover that your business partner transferred $30,000 from the company’s operating account into a personal account.</p>
      <p className="mt-4 leading-8">I would want to know where that $30,000 came from.</p>
      <p className="mt-4 leading-8">If the company had $200,000 in accumulated profits and the owners regularly took distributions, the analysis may be considerably different than if the company drew $30,000 on a line of credit that morning to purchase equipment.</p>
      <p className="mt-4 leading-8">That distinction becomes particularly important if you <Link href="/insights/personal-guarantee-for-a-business-loan">personally guaranteed the line of credit</Link>.</p>
      <InsightTable label="Transaction" rows={[
        [
                "Transaction",
                "What I would want to review"
        ],
        [
                "Owner distribution",
                "Distribution provisions, prior distributions and available company funds"
        ],
        [
                "Salary or bonus",
                "Compensation arrangements and required approvals"
        ],
        [
                "Expense reimbursement",
                "Receipts, business purpose and reimbursement history"
        ],
        [
                "Repayment of a member loan",
                "Loan documents, accounting entries and repayment terms"
        ],
        [
                "Transfer of borrowed funds",
                "Loan restrictions, authorization, intended use and personal guarantees"
        ]
]} />
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Preserve the Financial Evidence
      </h2>
      <p className="mt-6 leading-8">
        Suspicion is not enough to establish what occurred.
      </p>
      <p className="mt-4 leading-8">
        Before confronting the partner or making accusations, preserve the records needed to reconstruct the transactions.
      </p>
      <p className="mt-4 leading-8">
        Those records may include:
      </p>
      <ul className="mt-4 ml-6 list-disc space-y-2 leading-8">
        <li>Bank and credit-card statements</li>
        <li>Canceled checks</li>
        <li>Wire-transfer records</li>
        <li>Accounting ledgers</li>
        <li>Expense reports and receipts</li>
        <li>Payroll records</li>
        <li>Tax filings</li>
        <li>Member loan documents</li>
        <li>Emails and text messages</li>
        <li>Written consents and meeting minutes</li>
      </ul>
      <p className="mt-4 leading-8">
        Download available records before access changes. Preserve them in their original form when possible, and do not alter company books to “correct” the issue without documenting the original entries.
      </p>
      <p className="mt-4 leading-8">
        The goal is to determine where the money went, who approved the transaction, how it was recorded, and whether similar payments occurred previously.
      </p>
      <p className="mt-4 leading-8">
        One unexplained charge may be an accounting mistake.
      </p>
      <p className="mt-4 leading-8">
        A pattern of disguised payments is a different problem.
      </p>
      <AttorneyConsultation topic="withdrawal" heading="Concerned about a withdrawal from your company’s account?" description="Talk with Tim about the transaction, your access to company records and whether upcoming financial obligations require prompt attention." />
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Texas LLC Members May Have Inspection Rights
      </h2>
      <p className="mt-6 leading-8">
        A partner controlling the company’s finances may refuse to provide records or claim that another member has no right to see them.
      </p>
      <p className="mt-4 leading-8">
        Texas law generally requires an LLC to maintain specified books and records. Under Texas Business Organizations Code <a href="https://tcss.legis.texas.gov/resources/BO/htm/BO.101.htm#:~:text=Sec.%20101.502.">§ 101.502</a>, a member or an assignee of a membership interest may submit a written request stating with reasonable particularity the purpose and records requested.
      </p>
      <p className="mt-4 leading-8">
        The inspection demand should be specific.
      </p>
      <p className="mt-4 leading-8">
        A request for “all company documents” can generate an argument about scope. A focused demand identifying bank statements, general ledgers, compensation records, distributions, and transactions involving the partner is more useful.
      </p>
      <p className="mt-4 leading-8">
        The operating agreement may provide additional procedures or rights. It should be reviewed before the demand is sent so that the request complies with the company’s governance structure.
      </p>
      <p className="mt-4 leading-8">
        Refusal to produce records does not prove misuse.
      </p>
      <p className="mt-4 leading-8">
        But it can become an important part of the dispute.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Avoid an Immediate Retaliatory Lockout
      </h2>
      <p className="mt-6 leading-8">
        When an owner discovers a suspicious transaction, the instinct may be to change every password, empty the account, terminate the partner, or announce that the partner has been removed from the company.
      </p>
      <p className="mt-4 leading-8">
        Those actions can create additional claims if they are not authorized.
      </p>
      <p className="mt-4 leading-8">
        A member generally cannot remove another member, seize that member’s ownership interest, or eliminate voting rights simply because misconduct is suspected. The authority to remove a manager, restrict account access, or approve emergency controls depends on the operating agreement, certificate of formation, bank documents, and applicable law.
      </p>
      <p className="mt-4 leading-8">
        Reasonable protective measures may still be necessary.
      </p>
      <p className="mt-4 leading-8">
        Depending on the company’s governance structure, those measures might include transaction alerts, dual-approval requirements, temporary spending limits, preservation notices, or revocation of access through an authorized company action.
      </p>
      <p className="mt-4 leading-8">
        The response should protect company assets without creating a second governance violation.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Determine Who Actually Owns the Claim
      </h2>
      <p className="mt-6 leading-8">
        If a partner takes money belonging to the LLC, the primary injury is often suffered by the company.
      </p>
      <p className="mt-4 leading-8">
        That matters because a member cannot always recover personally for an injury belonging to the entity. The claim may need to be brought derivatively, that is, by a member acting on behalf of the LLC.
      </p>
      <p className="mt-4 leading-8">
        Texas provides procedures for derivative proceedings involving LLCs in <a href="https://tcss.legis.texas.gov/resources/BO/htm/BO.101.htm#:~:text=Sec.%20101.451.">Sections 101.451 through 101.463</a> of the Business Organizations Code. Those provisions address matters including standing, demands, control of the litigation, and closely held LLCs.
      </p>
      <p className="mt-4 leading-8">
        A direct claim may exist when the partner violated a duty owed specifically to the individual member, such as breaching a contractual payment obligation or making a fraudulent statement directly to that member.
      </p>
      <p className="mt-4 leading-8">
        The distinction affects who brings the claim and who receives any recovery.
      </p>
      <p className="mt-4 leading-8">
        If company money was taken, a recovery may belong to the company rather than being paid directly to the complaining owner.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        The Available Claims Depend on the Relationship
      </h2>
      <p className="mt-6 leading-8">
        Potential claims may include breach of the operating agreement, breach of <Link href="/glossary/fiduciary-duty">fiduciary duty</Link>, fraud, conversion, an accounting, or requests for declaratory and injunctive relief.
      </p>
      <p className="mt-4 leading-8">
        But the labels should not be assumed.
      </p>
      <p className="mt-4 leading-8">
        In <a href="https://www.txcourts.gov/media/1460161/230329.pdf"><em>Bertucci v. Watkins</em></a>, 709 S.W.3d 534 (Tex. 2025), the Supreme Court of Texas explained that LLC members do not owe formal fiduciary duties to one another merely because they are co-members. Whether a duty exists may depend on the person’s role, the operating agreement, the relationship between the parties, and whether the claim is being asserted for the company. See Bertucci v. Watkins.
      </p>
      <p className="mt-4 leading-8">
        That distinction is important.
      </p>
      <p className="mt-4 leading-8">
        A manager entrusted with company funds may have obligations to the LLC even when the manager does not owe the same duty directly to another member.
      </p>
      <p className="mt-4 leading-8">
        The conduct and the company structure must be analyzed together.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Emergency Relief May Be Available
      </h2>
      <p className="mt-6 leading-8">
        If money is actively disappearing, waiting until the end of a lawsuit may leave nothing to recover.
      </p>
      <p className="mt-4 leading-8">
        In appropriate circumstances, a court may be asked for temporary injunctive relief intended to preserve accounts, records, or other company property while the dispute proceeds. Obtaining that relief generally requires evidence of an imminent, irreparable injury and compliance with specific procedural requirements.
      </p>
      <p className="mt-4 leading-8">
        More severe remedies may also be considered when the company can no longer function.
      </p>
      <p className="mt-4 leading-8">
        Under Texas Business Organizations Code <a href="https://tcss.legis.texas.gov/resources/BO/htm/BO.11.htm#:~:text=Sec.%2011.314.">§ 11.314</a>, a district court may order winding up of an LLC under limited circumstances, including when another owner’s conduct makes it not reasonably practicable to continue the business with that owner or when the company cannot reasonably operate in conformity with its governing documents.
      </p>
      <p className="mt-4 leading-8">
        Judicial winding up is not a routine remedy for every financial disagreement.
      </p>
      <p className="mt-4 leading-8">
        It is a last-stage remedy when the company’s structure has materially broken down.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What if the money is returned?</h2>
      <p className="mt-4 leading-8">Returning the money may resolve the most immediate concern. It may also leave several outstanding issues.</p>
      <p className="mt-4 leading-8">Did the company incur interest on borrowed funds? Did a vendor cancel an order because the company could not make a payment? Does the same person still have unrestricted authority to initiate another transfer?</p>
      <p className="mt-4 leading-8">If the owners intend to continue operating together, I would address those issues as part of the resolution.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Separate the Business Problem From the Personal Conflict
      </h2>
      <p className="mt-6 leading-8">
        Financial disputes between business partners become personal quickly.
      </p>
      <p className="mt-4 leading-8">
        That emotion can make every transaction look malicious and every response feel justified.
      </p>
      <p className="mt-4 leading-8">
        The stronger approach is structural:
      </p>
      <p className="mt-4 leading-8">
        Identify the transaction.
      </p>
      <p className="mt-4 leading-8">
        Determine the authority.
      </p>
      <p className="mt-4 leading-8">
        Preserve the evidence.
      </p>
      <p className="mt-4 leading-8">
        Protect the remaining assets.
      </p>
      <p className="mt-4 leading-8">
        Then decide whether the proper response is an accounting correction, repayment demand, governance action, negotiated separation, buyout, or litigation.
      </p>
      <p className="mt-4 leading-8">
        When company money is involved, speed matters.
      </p>
      <p className="mt-4 leading-8">
        But precision matters more.
      </p>
    </article>
  );
}
