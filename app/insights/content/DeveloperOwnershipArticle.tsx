import InsightTable from "./InsightTable";
import AttorneyConsultation from "./AttorneyConsultation";
import Link from "next/link";

export default function DeveloperOwnershipArticle() {
  return (
    <article className="text-neutral-300 leading-relaxed">
      <p className="mt-6 leading-8">
        Paying a developer to build an application does not necessarily mean your company owns the resulting code.
      </p>
      <p className="mt-4 leading-8">
        If the developer is an independent contractor, ownership depends heavily on the written agreement between the parties. Without an effective <Link href="/glossary/ip-assignment">intellectual property assignment</Link>, the developer may retain ownership of important parts of the product even after receiving full payment.
      </p>
      <p className="mt-4 leading-8">
        That distinction can remain invisible while the relationship is working.
      </p>
      <p className="mt-4 leading-8">
        It usually surfaces when the company tries to replace the developer, raise capital, license the software, or sell the business.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Paying for Development Is Not the Same as Buying the Copyright
      </h2>
      <p className="mt-6 leading-8">
        A development invoice tells you what the developer billed. A payment record may establish that your company paid it. To determine what rights changed hands, I would want to see the agreement and any assignment the developer signed.
      </p>
      <p className="mt-4 leading-8">
        Under federal <Link href="/glossary/copyright">copyright</Link> law, ownership generally begins with the author of the work. For qualifying work created by an employee within the scope of employment, the employer is generally considered the author. Independent contractors are treated differently.
      </p>
      <p className="mt-4 leading-8">
        A transfer of copyright ownership generally must be documented in a writing signed by the copyright owner or the owner’s authorized agent. That requirement appears in <a href="https://www.copyright.gov/title17/92chap2.html#204">17 U.S.C. § 204</a>.
      </p>
      <p className="mt-4 leading-8">
        Without that written transfer, the company may have paid for a functioning product while failing to acquire the underlying ownership rights.
      </p>
      <p className="mt-4 leading-8">
        The company might have permission to use the software. It might even have an implied license based on the parties’ conduct. But permission to use code is not necessarily the same as the right to modify it, distribute it, sublicense it, sell it, or prevent the developer from reusing it elsewhere.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Employees and Independent Developers Are Not the Same
      </h2>
      <p className="mt-6 leading-8">
        Software created by an <Link href="/insights/intellectual-property-employees-ownership-problem">employee within the scope of employment</Link> can qualify as a “<Link href="/glossary/work-made-for-hire">work made for hire</Link>.” In that situation, the employer is generally treated as the original copyright owner under <a href="https://www.copyright.gov/title17/92chap2.html#201">17 U.S.C. § 201</a>.
      </p>
      <p className="mt-4 leading-8">
        That rule does not automatically apply to freelancers, development agencies, or other independent contractors.
      </p>
      <p className="mt-4 leading-8">
        A specially commissioned contractor project qualifies as a work made for hire only in limited circumstances. The work must fall within one of the categories identified by federal law, and the parties must expressly agree in a signed writing that it is a work made for hire.
      </p>
      <p className="mt-4 leading-8">
        The U.S. Copyright Office identifies nine eligible categories. Software developed as a standalone product does not always fit cleanly within them.
      </p>
      <p className="mt-4 leading-8">
        That is why a contractor agreement should not depend exclusively on a work-made-for-hire clause. It should also contain a direct assignment transferring the applicable intellectual property rights to the company.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        What the Assignment Should Cover
      </h2>
      <p className="mt-6 leading-8">
        A strong development agreement should address the entire product, not merely “the code.”
      </p>
      <p className="mt-4 leading-8">
        Depending on the project, company ownership may need to cover:
      </p>
      <ul className="mt-4 ml-6 list-disc space-y-2 leading-8">
        <li>Source code and object code</li>
        <li>User interfaces and visual designs</li>
        <li>Technical documentation</li>
        <li>Database architecture</li>
        <li>Product specifications</li>
        <li>APIs and integrations</li>
        <li>Inventions and improvements</li>
        <li>Testing materials</li>
        <li>Configurations and deployment scripts</li>
        <li>Other deliverables created for the project</li>
      </ul>
      <p className="mt-4 leading-8">
        The assignment should use language that actually transfers the rights. A promise that the developer “will assign” ownership later may create another step that must be completed. Language providing that the developer “hereby assigns” the identified rights is generally intended to make the transfer effective through the agreement itself.
      </p>
      <p className="mt-4 leading-8">
        Patentable inventions require separate attention as well. Federal law provides that patent applications, patents, and interests in them may be assigned through a written instrument. See <a href="https://www.uspto.gov/web/offices/pac/mpep/s301.html">35 U.S.C. § 261</a>.
      </p>
      <p className="mt-4 leading-8">
        The drafting must match what the developer is actually being hired to create.
      </p>
      <p className="mt-4 leading-8">
        Generic language copied from an unrelated consulting agreement may leave gaps.
      </p>
      <p className="mt-4 leading-8">
        A <Link href="/services/people-operations/confidentiality-ip-assignment">review of your software IP assignment</Link> should account for what your developer actually built, what they brought into the project and what your company needs to continue operating the product.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Ownership and Control Are Different Problems
      </h2>
      <p className="mt-6 leading-8">
        Even a company with a valid intellectual property assignment can lose practical control of its product.
      </p>
      <p className="mt-4 leading-8">
        The developer may be the only person with access to:
      </p>
      <ul className="mt-4 ml-6 list-disc space-y-2 leading-8">
        <li>The source-code repository</li>
        <li>Cloud-hosting accounts</li>
        <li>Domain registrations</li>
        <li>App Store or Google Play accounts</li>
        <li>API credentials</li>
        <li>Deployment tools</li>
        <li>Production databases</li>
        <li>Encryption keys and administrative passwords</li>
      </ul>
      <p className="mt-4 leading-8">
        If those assets sit inside the developer’s personal accounts, terminating the relationship can create an immediate operational crisis.
      </p>
      <p className="mt-4 leading-8">
        Company-controlled accounts should be established early. The company should have administrator access, backup credentials, repository control, and a defined process for transferring technical materials when the engagement ends.
      </p>
      <p className="mt-4 leading-8">
        Owning the copyright does not help much if the business cannot access, deploy, or maintain the software.
      </p>
      <AttorneyConsultation topic="software" heading="Could you replace your developer tomorrow?" description="Talk with Tim about who owns your software, who controls your source code and what your company needs if the development relationship ends." />
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Preexisting Code, Open-Source Software, and Subcontractors
      </h2>
      <p className="mt-6 leading-8">
        Not every component used in an application will be created specifically for the company.
      </p>
      <p className="mt-4 leading-8">
        Developers often rely on preexisting libraries, reusable tools, licensed software, and open-source components. The agreement should distinguish between newly created deliverables and the developer’s preexisting technology.
      </p>
      <p className="mt-4 leading-8">
        Your developer may have spent years building a proprietary tool that it uses on every project. I would not necessarily expect the developer to sell you that tool for the price of building your application. I would want to make sure your company has the <Link href="/services/contracts-transactions/licensing-agreements">license rights</Link> it needs to continue operating, modifying and maintaining the application after the relationship ends.
      </p>
      <p className="mt-4 leading-8">
        There is nothing inherently wrong with a developer using open-source software. I would, however, want to know which components were used and what each <Link href="/glossary/open-source-license">open-source license</Link> allows your company to do with them. That becomes particularly important if you intend to distribute the software to customers or license it to another business.
      </p>
      <p className="mt-4 leading-8">
        Subcontractors must also be addressed.
      </p>
      <p className="mt-4 leading-8">
        If an agency delegates work to individual programmers, designers, or overseas development teams, the agency cannot necessarily transfer rights it never acquired. Each contributor should be subject to written obligations that flow ownership to the agency and ultimately to the company.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        What If the Product Has Already Been Built?
      </h2>
      <p className="mt-6 leading-8">
        A missing assignment is serious, but it may be fixable while the relationship remains cooperative.
      </p>
      <p className="mt-4 leading-8">
        The company should begin by identifying:
      </p>
      <ul className="mt-4 ml-6 list-disc space-y-2 leading-8">
        <li>Everyone who contributed to the product</li>
        <li>The agreements each contributor signed</li>
        <li>Where the code and infrastructure are located</li>
        <li>Which third-party components were used</li>
        <li>Whether the company controls the necessary accounts</li>
        <li>Whether prior assignments cover all deliverables</li>
      </ul>
      <p className="mt-4 leading-8">
        Any ownership gaps can then be addressed through confirmatory assignments, updated contractor agreements, account transfers, and delivery of repositories and technical documentation.
      </p>
      <p className="mt-4 leading-8">
        This becomes more difficult after a payment dispute, termination, or breakdown in the relationship. Once leverage changes, a developer may demand additional compensation before signing an assignment or transferring control.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Could another developer put out a release on Monday?</h2>
      <p className="mt-4 leading-8">Suppose you paid $75,000 to have an application built. Customers are using it, the subscription payments are coming in and you can log in as an administrator. Then the developer stops returning your calls.</p>
      <p className="mt-4 leading-8">You hire someone else to fix a billing problem. The first thing the new developer asks for is the version of the code currently running in production. You send over a ZIP file the original developer delivered six months ago. Three updates have gone out since then.</p>
      <p className="mt-4 leading-8">Your administrator account lets you issue a refund. It does very little for the person you just hired to correct the problem that caused the refund.</p>
      <InsightTable label="Could another developer put out a release on Monday?" rows={[
          ["Ask your team to demonstrate", "What you are checking"],
          ["Locate the deployed version in the company’s repository.", "Whether you have the current source, its history and access to the relevant dependencies."],
          ["Build that version in a separate test environment.", "Whether a replacement team can use the documentation and tools without the original developer’s personal accounts."],
          ["Identify who controls hosting, backups, the domain and billing integrations.", "Whether the company can administer and recover its accounts through authorized personnel."],
          ["Match each material component to an assignment or license.", "Whether the company has the rights it needs to operate, modify and transfer the product."],
        ]} />
      <p className="mt-4 leading-8">If you are still negotiating the development agreement, make the handoff part of the last milestone. I would spell out in the <Link href="/insights/statement-of-work-drafting">statement of work</Link> what the developer is required to deliver and how your company will verify that it received everything it paid for. For custom software, I would negotiate a test deployment by someone other than the original developer. Have that person build and run the application in an authorized test environment using the materials delivered to your company. If the final invoice is already due, read the payment and cure provisions before you decide to hold it. You may have agreed that the assignment takes effect only after payment in full.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
        Ownership Problems Surface During Due Diligence
      </h2>
      <p className="mt-6 leading-8">
        A company can operate for years without anyone closely examining its chain of title.
      </p>
      <p className="mt-4 leading-8">
        If you eventually <Link href="/services/growth-capital/business-purchases">sell your business</Link>, the buyer’s attorney may ask you to produce an assignment from a developer you hired five years ago. Finding that developer and negotiating an assignment becomes considerably more difficult when everyone involved knows you have a closing date approaching.
      </p>
      <p className="mt-4 leading-8">
        If the company cannot demonstrate how ownership moved from each creator to the business, the issue can delay financing, reduce valuation, require special indemnities, or stop a transaction entirely.
      </p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What would you show a buyer?</h2>
      <p className="mt-4 leading-8">A buyer asks for the agreement covering the developer who wrote the billing module. You produce your contract with the agency. The agency tells you it subcontracted that part of the project. Now you need to trace the rights from the person who wrote the module through the agency to your company, or identify the license that permits the use the buyer has in mind.</p>
    </article>
  );
}
