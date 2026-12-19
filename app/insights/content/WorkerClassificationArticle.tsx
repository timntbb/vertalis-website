import Link from "next/link";
import InsightTable from "./InsightTable";
import AttorneyConsultation from "./AttorneyConsultation";

export default function WorkerClassificationArticle() {
  return (
    <article className="text-neutral-300 leading-relaxed">
      <p className="mt-4 leading-8">You have someone working for your company forty hours a week. You provide the equipment, establish the work schedule, assign the customers and require the individual to obtain approval before taking time off.</p>
      <p className="mt-4 leading-8">Every Friday, that person sends you an invoice through an LLC, and at the end of the year you issue a Form 1099.</p>
      <p className="mt-4 leading-8">Do you have an independent contractor?</p>
      <p className="mt-4 leading-8">I would have considerably more questions before reaching that conclusion.</p>
      <p className="mt-4 leading-8">Forming an LLC, signing an independent contractor agreement and deciding how you intend to report the compensation do not independently determine whether someone is an employee. I would start by asking who decides how the work gets done and how the individual makes money on each job.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Which government agency is asking?</h2>
      <p className="mt-4 leading-8">One of the difficulties with worker classification is that you can be answering several different legal questions concerning the same individual.</p>
      <p className="mt-4 leading-8">The IRS may be interested in whether you should have withheld employment taxes. The Texas Workforce Commission may be determining whether the individual is entitled to unemployment benefits. A federal court may be considering whether you owe the individual unpaid overtime.</p>
      <p className="mt-4 leading-8">The facts surrounding the working relationship may be the same in each proceeding. The applicable legal standards can differ.</p>
      <InsightTable label="Worker classification by legal issue" rows={[
        [
                "Authority",
                "Primary concern",
                "Relevant analysis"
        ],
        [
                "IRS",
                "Federal employment taxes",
                "Behavioral control, financial control and the parties’ relationship under common law"
        ],
        [
                "Texas Workforce Commission",
                "Texas unemployment compensation",
                "Freedom from direction or control under the agreement and in actual practice"
        ],
        [
                "Federal wage and hour law",
                "Minimum wage and overtime",
                "Economic dependence under applicable law and judicial precedent"
        ]
]} />
      <p className="mt-4 leading-8">Under the <a href="https://www.irs.gov/businesses/small-businesses-self-employed/employee-common-law-employee">IRS common-law rules</a>, retaining the right to direct how someone performs a job can matter even if you rarely exercise that right. An experienced technician may go months without a supervisor telling them how to repair anything.</p>
      <p className="mt-4 leading-8">For Texas unemployment purposes, <a href="https://tcss.legis.texas.gov/resources/LA/htm/LA.201.htm">Texas Labor Code § 201.041</a> generally treats services for wages or under a contract of hire as employment unless the business shows that the worker has been and will continue to be free from direction or control, both under the contract and in practice.</p>
      <p className="mt-4 leading-8">Under the Fair Labor Standards Act, the central question is whether the individual is economically dependent on the business for work or in business for themselves. The answer requires looking at the relationship as a whole.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What changes in January 2027?</h2>
      <p className="mt-4 leading-8">As of December 19, 2026, the Department of Labor describes its <a href="https://www.dol.gov/agencies/whd/fact-sheets/13-flsa-employment-relationship">2024 rule</a> as remaining in effect for private litigation, subject to ongoing legal challenges. The Department has directed its investigators to follow <a href="https://www.dol.gov/sites/dolgov/files/WHD/fab/fab2025-1.pdf">separate enforcement guidance</a>. A court will also consider controlling judicial precedent.</p>
      <p className="mt-4 leading-8">On November 23, 2026, the Department of Labor published a <a href="https://www.dol.gov/agencies/whd/flsa/misclassification/2026rulemaking/faqs">new final rule</a> addressing independent contractor classification under several federal employment laws. The rule is scheduled to take effect January 22, 2027.</p>
      <p className="mt-4 leading-8">Under the new framework, particular attention is given to the degree of control exercised over the work and the individual’s opportunity for profit or loss.</p>
      <p className="mt-4 leading-8">If you currently use independent contractors, I would take this opportunity to compare the agreements you have in place with the manner in which your business actually assigns, supervises and pays for the work.</p>
      <p className="mt-4 leading-8">The federal change does not eliminate the separate analysis required for federal employment taxes or Texas unemployment compensation.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Two companies hire the same electrician</h2>
      <InsightTable label="Two companies hire the same electrician" rows={[
        [
                "Working arrangement",
                "Company A",
                "Company B"
        ],
        [
                "Compensation",
                "Negotiated project price",
                "$35 per hour"
        ],
        [
                "Equipment",
                "Electrician supplies tools and vehicle",
                "Company supplies tools and vehicle"
        ],
        [
                "Schedule",
                "Electrician coordinates completion",
                "Company requires 8 a.m. to 5 p.m."
        ],
        [
                "Customers",
                "Multiple independent customers",
                "Company assigns daily customers"
        ],
        [
                "Helpers",
                "Electrician hires and pays assistants",
                "Company determines staffing"
        ],
        [
                "Financial exposure",
                "Electrician absorbs estimating mistakes",
                "Company absorbs ordinary project overruns"
        ]
]} />
      <p className="mt-4 leading-8">The individual performing the electrical work could have the same education, experience and professional license in both situations.</p>
      <p className="mt-4 leading-8">I would have considerably greater classification concerns with Company B.</p>
      <p className="mt-4 leading-8">No single item in this table conclusively determines the individual’s status. The point is to examine how much independence the individual actually exercises in operating their own business.</p>
      <AttorneyConsultation topic="classification" heading="Are your independent contractors properly classified?" description="Talk with Tim about how your company assigns work, supervises contractors and pays for their services, and whether your existing agreements reflect that relationship." />
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What could misclassification cost?</h2>
      <p className="mt-4 leading-8">Suppose you pay an individual $30 an hour for fifty hours of work each week. You pay the same hourly rate for every hour worked because you consider the individual an independent contractor.</p>
      <p className="mt-4 leading-8">Assume the individual is subsequently determined to be a covered, nonexempt employee and the $30 hourly rate represents the applicable regular rate. You already paid the straight-time portion for all fifty hours. The <a href="https://www.dol.gov/general/topic/workhours/overtime">overtime premium</a> is still outstanding.</p>
      <InsightTable label="Potential unpaid overtime premium" rows={[
        [
                "Calculation",
                "Amount"
        ],
        [
                "Additional overtime premium per hour",
                "$15"
        ],
        [
                "Overtime hours per week",
                "10"
        ],
        [
                "Additional compensation per week",
                "$150"
        ],
        [
                "Illustrative exposure over 52 weeks",
                "$7,800"
        ],
        [
                "Illustrative exposure for five similarly situated workers",
                "$39,000"
        ]
]} />
      <p className="mt-4 leading-8">That calculation addresses only the additional overtime premium under the assumptions above. Other potential costs of <Link href="/glossary/worker-misclassification">worker misclassification</Link> include liquidated damages, attorney’s fees, employment taxes, unemployment contributions and other liabilities.</p>
      <p className="mt-4 leading-8">I would also want to know how many other people your company pays under the same arrangement.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What has changed since you hired the contractor?</h2>
      <p className="mt-4 leading-8">You may have hired a consultant to deliver one report a month. A year later, that person opens your office each morning, trains your employees and needs your permission to take Friday off.</p>
      <p className="mt-4 leading-8">When you <Link href="/services/people-operations/independent-contractors">review your independent contractor agreements</Link>, ask the person supervising the work to walk you through last week’s assignments. Compare those answers with the agreement. If the individual develops software or other materials, check <Link href="/insights/intellectual-property-employees-ownership-problem">who owns the work</Link> as well.</p>
      <p className="mt-4 leading-8">If you decide to <Link href="/insights/first-employee-texas-legal-checklist">transition the position to employment</Link>, address payroll and timekeeping going forward and evaluate any exposure for the work already performed.</p>
    </article>
  );
}
