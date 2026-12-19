import Link from "next/link";
import InsightTable from "./InsightTable";
import AttorneyConsultation from "./AttorneyConsultation";

export default function FirstEmployeeTexasChecklistArticle() {
  return (
    <article className="text-neutral-300 leading-relaxed">
      <p className="mt-4 leading-8">You have interviewed several candidates, agreed to pay someone $25 an hour and told them they can start Monday.</p>
      <p className="mt-4 leading-8">What do you need to accomplish between now and Monday morning?</p>
      <p className="mt-4 leading-8">If you have been operating the business by yourself, there is a reasonable possibility that you have never processed payroll, completed an employment eligibility verification or registered for unemployment taxes.</p>
      <p className="mt-4 leading-8">You may also be wondering whether you need an employment agreement, whether you have to purchase workers’ compensation insurance and whether it would be easier to pay the person as an independent contractor.</p>
      <p className="mt-4 leading-8">Before you put someone to work, I would address the following nine items.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Texas first-employee hiring checklist</h2>
      <InsightTable label="Texas first-employee hiring checklist" rows={[
        [
                "When",
                "What to do"
        ],
        [
                "Before making an offer",
                "Determine worker classification, compensation and overtime eligibility."
        ],
        [
                "Before the employee starts",
                "Establish payroll, confirm your EIN, prepare employment documents and evaluate insurance."
        ],
        [
                "First day of employment",
                "Have the employee complete Form I-9 Section 1, request Form W-4 and provide applicable notices."
        ],
        [
                "Within three business days after work begins",
                "Complete Form I-9 Section 2. For a hire lasting fewer than three business days, complete both sections by the first day."
        ],
        [
                "Within 10 days of becoming subject to Texas unemployment law",
                "File the required employer status report with TWC."
        ],
        [
                "Within 20 calendar days of starting work for wages",
                "Submit the Texas new-hire report for a covered hire."
        ],
        [
                "Within 30 days of hiring your first employee",
                "File DWC Form-005 if required as a workers’ compensation nonsubscriber."
        ],
        [
                "Each payday",
                "Process wages, applicable overtime and withholding."
        ],
        [
                "Quarterly and annually",
                "Complete applicable employment tax filings and wage reports. Check separate tax deposit deadlines."
        ]
]} />
        <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">1. Determine Whether the Position Is Employment or Independent Contracting</h2>
      <p className="mt-4 leading-8">Before deciding how to pay someone, <Link href="/insights/employee-vs-contractor-structure">determine whether the worker is properly classified</Link>. If you set the schedule, provide the equipment and tell the individual how to perform each assignment, I would want to know what independent business that person is operating.</p>
      <p className="mt-4 leading-8">Calling someone a contractor in an agreement or issuing a Form 1099 does not establish the answer. The applicable standards can differ for employment taxes, unemployment benefits and overtime.</p>
        <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">2. Establish Your Employer Tax and Payroll Accounts</h2>
      <p className="mt-4 leading-8">Confirm your federal employer identification number and set up payroll before the first check is due. If a payroll provider will handle withholding, deposits and reporting, ask which filings it handles and how you can confirm the payments were made.</p>
      <p className="mt-4 leading-8">For most ordinary commercial employers, one way to become liable for Texas unemployment taxes is to pay at least $1,500 in wages during a calendar quarter. Another is to employ at least one individual for part of a day in twenty separate calendar weeks during the year.</p>
      <p className="mt-4 leading-8">Other circumstances can establish liability, and different thresholds apply to certain employers.</p>
      <p className="mt-4 leading-8">If you are paying your first employee $1,000 a week, you can reach the quarterly wage threshold with your second weekly paycheck in the same quarter.</p>
      <p className="mt-4 leading-8">The <a href="https://www.law.cornell.edu/regulations/texas/40-Tex-Admin-Code-SS-815-107">ten-day deadline for your status report</a> generally runs from the date you become subject to the Texas Unemployment Compensation Act. Review the applicable requirements and <a href="https://apps.twc.texas.gov/UITAXREG/info.html">register directly with the Texas Workforce Commission</a>.</p>
        <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">3. Determine the Employee&#39;s Pay Structure and Classification</h2>
        <p className="mt-5 leading-8">The company should determine whether the employee will be paid hourly, by salary, or through an arrangement involving commissions or bonuses. It must also evaluate whether the position is exempt or nonexempt under applicable wage and hour laws. Paying someone a salary does not automatically exempt that employee from overtime requirements. Under the Texas Payday Law, nonexempt employees generally must be paid at least twice a month, while exempt employees must be paid at least monthly. Compensation terms should clearly address pay frequency, eligibility for bonuses or commissions, and any applicable overtime obligations. Ambiguity in compensation arrangements frequently becomes a problem when employment ends.</p>
      <h3 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What does a $25-an-hour employee actually cost?</h3>
      <p className="mt-4 leading-8">Suppose you hire someone at $25 an hour to work forty hours a week.</p>
      <p className="mt-4 leading-8">Assuming fifty-two paid weeks, you have committed to $52,000 in annual wages. You should also account for the employer’s share of Social Security and Medicare taxes, unemployment taxes, insurance, equipment and any benefits you intend to provide.</p>
      <p className="mt-4 leading-8">Now suppose the employee regularly works an additional five hours each week and is covered by the <a href="https://www.dol.gov/general/topic/workhours/overtime">federal overtime requirements</a> without an applicable exemption. Assume $25 is the regular rate and the employee works all fifty-two weeks.</p>
      <InsightTable label="Illustrative annual cost of a $25-an-hour employee" rows={[
        [
                "Expense",
                "Annual amount"
        ],
        [
                "Regular wages",
                "$52,000"
        ],
        [
                "Five overtime hours per week at $37.50",
                "$9,750"
        ],
        [
                "Total gross wages",
                "$61,750"
        ],
        [
                "Employer Social Security and Medicare at 7.65%",
                "$4,723.88"
        ],
        [
                "Illustrative annual cost before other expenses",
                "$66,473.88"
        ]
]} />
      <p className="mt-4 leading-8">You started with a $52,000 position and are now spending considerably more before accounting for unemployment taxes, insurance, benefits or the cost of providing the employee with somewhere to work.</p>
      <p className="mt-4 leading-8">I would want to understand those numbers before extending the offer.</p>
        <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">4. Prepare a Clear Written Offer or Employment Agreement</h2>
        <p className="mt-5 leading-8">Texas generally recognizes at-will employment, meaning either party may ordinarily end the employment relationship without cause, subject to contractual restrictions and applicable law. That does not eliminate the value of written terms. An offer letter or employment agreement should identify the position, compensation, work location, expected responsibilities, start date, and any applicable conditions of employment. It should also be consistent with the intended at-will relationship unless the parties deliberately negotiate different terms. Carelessly drafted language can create disputes about guaranteed employment periods, compensation, or termination rights.</p>
      <p className="mt-4 leading-8">When <Link href="/services/people-operations/employment-agreements">reviewing an employment agreement</Link>, I am just as interested in how the employment relationship will end as I am in how it will begin. If you are hiring a salesperson, for example, what happens to a commission on a deal they negotiated before leaving your company but that closes thirty days after their departure?</p>
      <p className="mt-4 leading-8">If you expect that salesperson to bring customers with them, ask about <Link href="/services/people-operations/noncompetes-restrictive-covenants">restrictions imposed by a previous employer</Link> before relying on those sales projections.</p>
      <AttorneyConsultation topic="hiring" heading="Getting ready to hire your first employee?" description="Talk with Tim about the position you are creating, how you intend to compensate the employee and which agreements and policies may be appropriate for your business." />
        <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">5. Complete Employment Eligibility Verification and New-Hire Reporting</h2>
      <p className="mt-4 leading-8">If your employee begins working for pay on Monday, the employee generally needs to complete Section 1 of Form I-9 no later than Monday. Assuming a normal business week, you generally have until Thursday to complete Section 2.</p>
      <p className="mt-4 leading-8">If you hire someone for fewer than three business days, both sections must be completed by the first day of employment.</p>
      <p className="mt-4 leading-8">Give the employee the list of acceptable documents and allow them to choose which qualifying documents to present. Follow the USCIS document examination procedures.</p>
      <p className="mt-4 leading-8">Form W-4 tells payroll how to calculate federal income tax withholding. Texas new-hire reporting is a separate step. Confirm who will submit the report for qualifying hires and rehires within twenty calendar days from the date the employee starts earning wages.</p>
        <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">6. Protect Confidential Information and Intellectual Property</h2>
      <p className="mt-4 leading-8">If you hire a designer to build a library of marketing materials, find out whether the designer intends to use templates developed for a previous customer. You need to know which materials your company can use, change and distribute.</p>
      <p className="mt-4 leading-8">Consider how you will <Link href="/services/people-operations/confidentiality-ip-assignment">protect the intellectual property your employees create</Link>, who can access customer files and how the company will recover those files when someone leaves. I discuss <Link href="/insights/intellectual-property-employees-ownership-problem">ownership of employee work</Link> in more detail separately.</p>
        <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">7. Establish Workplace Policies Before Problems Develop</h2>
        <p className="mt-5 leading-8">A business with only one employee may not need an extensive employee handbook, but it still needs clear operating expectations. Depending on the role and workplace, relevant policies may address attendance, timekeeping, overtime authorization, confidentiality, workplace conduct, discrimination, harassment, safety, and the use of company systems. As the company grows, additional legal requirements may apply based on workforce size, industry, and location. Policies should reflect how the business actually operates and should not contradict employment agreements or applicable law. A policy that exists only on paper provides limited protection if the company routinely ignores it.</p>
      <p className="mt-4 leading-8">Assign someone responsibility for <Link href="/services/people-operations/outside-general-counsel">ongoing employment and workplace policies</Link>. If a supervisor regularly asks employees to respond to customers after clocking out, I would start by finding out how those hours are being recorded and paid.</p>
        <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">8. Evaluate Workers&#39; Compensation and Other Insurance Needs</h2>
      <p className="mt-4 leading-8">Texas gives most private employers considerable flexibility in deciding whether to purchase workers’ compensation insurance. Personally, I would want to understand exactly what the company stands to lose if an employee suffers a serious injury before deciding that the savings justify going without coverage.</p>
      <p className="mt-4 leading-8">If your employee spends the day sitting at a desk, that calculation may look considerably different than if your employee spends the day installing commercial roofing.</p>
      <p className="mt-4 leading-8">Check whether the work or a contract requires coverage. If you operate without coverage, review the employee notice and posting requirements. A nonsubscriber with at least one nonexempt employee generally must file <a href="https://www.tdi.texas.gov/forms/dwc/dwc005nocovst.pdf">DWC Form-005</a> within thirty days of hiring the first employee and again between February 1 and April 30 each year.</p>
        <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">9. Build a Repeatable Hiring and Offboarding Process</h2>
      <p className="mt-4 leading-8">Suppose you terminate your first employee on a Friday. Your normal payroll is not scheduled to run for another two weeks.</p>
      <p className="mt-4 leading-8">Under the <a href="https://tcss.legis.texas.gov/resources/LA/htm/LA.61.htm">Texas Payday Law</a>, an employee who is discharged generally must receive all wages due within six calendar days after discharge. An employee who voluntarily resigns generally must receive their final wages by the next regularly scheduled payday.</p>
      <p className="mt-4 leading-8">You also need to determine whether the employee has earned any outstanding commissions, bonuses or other compensation and when those amounts are due under the applicable agreements and policies.</p>
      <p className="mt-4 leading-8">I would establish a procedure for addressing those items before you find yourself trying to resolve them during a termination meeting. Include who will recover equipment, preserve company records and disable access.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Forms and resources for Texas employers</h2>
      <ul className="mt-4 ml-6 list-disc space-y-2 leading-8"><li><a href="https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number">IRS Employer Identification Number</a> for employer registration</li><li><a href="https://www.uscis.gov/i-9">USCIS Form I-9</a> for employment eligibility verification</li><li><a href="https://www.irs.gov/forms-pubs/about-form-w-4">IRS Form W-4</a> for income tax withholding</li><li><a href="https://apps.twc.texas.gov/UITAXREG/info.html">Texas Workforce Commission</a> for unemployment tax registration</li><li><a href="https://www.texasattorneygeneral.gov/child-support/employers/new-hire-reporting">Texas New Hire Reporting</a> for qualifying hires and rehires</li><li><a href="https://www.tdi.texas.gov/WC/nonsubscriber.html">Texas Department of Insurance</a> for nonsubscriber reporting</li><li><a href="https://www.irs.gov/publications/p15">IRS Publication 15</a> for employer taxes and deposit schedules</li></ul>
        <p className="mt-8"><Link href="/consultation?view=schedule" className="font-semibold text-[#d37a43] underline decoration-[#d37a43]/40 underline-offset-4">Schedule a Free Consultation</Link></p>
    </article>
  );
}
