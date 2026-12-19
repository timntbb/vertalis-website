import Link from "next/link";
import InsightTable from "./InsightTable";

export default function IpEmployeesOwnershipArticle() {
  return (
    <article className="text-neutral-300 leading-relaxed">
      <p className="mt-4 leading-8">You hire a software engineer to develop a new application for your company. During the course of employment, the engineer writes the source code, develops several internal tools and identifies a potentially patentable improvement to the product.</p>
      <p className="mt-4 leading-8">Six months later, the engineer resigns.</p>
      <p className="mt-4 leading-8">Your company paid the engineer’s salary, provided the computer and funded the development of the application. Do you own everything the engineer created?</p>
      <p className="mt-4 leading-8">The answer depends in part on what was created, the circumstances surrounding its development and the agreements you entered into with the employee.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Copyrights and inventions require different analysis</h2>
      <p className="mt-4 leading-8">Federal copyright law generally treats an employer as the author and copyright owner of a qualifying <Link href="/glossary/work-made-for-hire">work made for hire</Link> created by an employee within the scope of employment, unless the parties expressly agree otherwise as to ownership in a signed writing. See <a href="https://www.copyright.gov/title17/92chap1.html">17 U.S.C. § 101</a> and <a href="https://www.copyright.gov/title17/92chap2.html">§ 201(b)</a>.</p>
      <p className="mt-4 leading-8">Patent ownership presents a different issue. Rights in a patentable invention generally originate with the inventor, and the employment agreement, applicable legal doctrines and any subsequent assignment become particularly important. The Supreme Court addressed this starting point in <a href="https://supreme.justia.com/cases/federal/us/563/776/">Stanford v. Roche</a>, 563 U.S. 776 (2011).</p>
      <p className="mt-4 leading-8">If your business develops software, manufactures products or employs individuals to develop new technology, I would want to review both issues.</p>
      <InsightTable label="Ownership questions by type of work" rows={[
        [
                "What was created?",
                "What I would review"
        ],
        [
                "Software written by an employee",
                "Employment status, assigned duties and copyright ownership"
        ],
        [
                "Potentially patentable invention",
                "Inventorship, assignment language and employment responsibilities"
        ],
        [
                "Company training materials",
                "Scope of employment and copyright ownership"
        ],
        [
                "Preexisting software brought into the business",
                "Prior ownership and applicable licensing rights"
        ],
        [
                "Weekend side project",
                "Employment agreement, development history and overlap with assigned work"
        ],
        [
                "Software created by a freelancer",
                "Contractor agreement, copyright assignment and licensing terms"
        ]
]} />
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What if the employee created it at home?</h2>
      <p className="mt-4 leading-8">Assume you hire an accountant who develops a mobile application for scheduling youth baseball games on the weekends.</p>
      <p className="mt-4 leading-8">Now assume you hire a software engineer to develop scheduling software for recreational sports organizations, and that employee develops a competing scheduling application on the weekends.</p>
      <p className="mt-4 leading-8">Both employees used personal computers. Both worked outside regular business hours.</p>
      <p className="mt-4 leading-8">I would approach those situations very differently.</p>
      <p className="mt-4 leading-8">Working from home and using personal equipment may be relevant evidence. I would also want to know what each employee was hired to do, what information they used, when development began and what their employment agreements require.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What did the employee already own?</h2>
      <p className="mt-4 leading-8">Suppose you hire a developer who spent the last three years building a software library that reduces development time considerably. You hired that particular developer, in part, because of their experience building the library.</p>
      <p className="mt-4 leading-8">If you intend to incorporate it into your company’s commercial product, determine what rights you are acquiring before the developer begins using it.</p>
      <p className="mt-4 leading-8">The employee may have no intention of transferring ownership of three years of independent work simply because you offered them a position. Your company may nevertheless need substantial rights to use, modify and distribute that software.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What if you started building your own company while employed elsewhere?</h2>
      <p className="mt-4 leading-8">Suppose you spend six months building a product while working for another company. You leave your job, hire two developers and begin raising capital. An investor asks for the agreement you signed with your former employer.</p>
      <p className="mt-4 leading-8">The first version of the software predates your resignation. The version you are selling today includes code written by all three of you. How much of that first version is still in the product?</p>
      <p className="mt-4 leading-8">I would start with the development history. Preserve the original repository, dated commits and records identifying who contributed each component. Compare that timeline with your assigned responsibilities, the projects you worked on for your employer and the terms of any invention assignment.</p>
      <p className="mt-4 leading-8">If you used customer data, internal tools or confidential specifications from your former employer, moving the code to a personal account does little to resolve that concern.</p>
      <p className="mt-4 leading-8">When you <Link href="/services/people-operations/confidentiality-ip-assignment">review confidentiality and invention assignment provisions</Link>, identify what you agreed to transfer and what you agreed to keep confidential. Separately, review any <Link href="/services/people-operations/noncompetes-restrictive-covenants">restrictions on competitive employment</Link>. A restriction on soliciting customers answers a different question from who owns the code.</p>
      <p className="mt-4 leading-8">Before approaching investors, address any gaps in the <Link href="/insights/intellectual-property-risks-startups">startup’s intellectual property records</Link>. If a founder wrote code before the company existed, find out how the company acquired the rights to that code.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What changes when you hire a freelancer?</h2>
      <p className="mt-4 leading-8">A freelancer’s invoice may establish what you paid for a project without establishing ownership. For a specially commissioned work to qualify as a work made for hire, it must fall within a statutory category and the parties must expressly agree in a signed writing. An ordinary voluntary copyright transfer generally requires a writing signed by the owner or the owner’s authorized agent under <a href="https://www.copyright.gov/title17/92chap2.html">17 U.S.C. § 204(a)</a>.</p>
      <p className="mt-4 leading-8">Check the actual <Link href="/insights/employee-vs-contractor-structure">working relationship</Link> and the signed agreements to <Link href="/insights/you-paid-a-developer-to-build-your-app">determine who owns software created by a developer</Link>. Ask which components came from subcontractors and which are licensed from someone else.</p>
      <p className="mt-4 leading-8">If I were reviewing the intellectual property records of a company preparing for an acquisition, I would want to identify the individuals responsible for creating its most valuable assets and trace how the company acquired its rights from each of them.</p>
      <p className="mt-4 leading-8">That is a considerably easier exercise when the appropriate documents are signed before the individuals begin working for you.</p>
    </article>
  );
}
