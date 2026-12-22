import Link from "next/link";
import AttorneyConsultation from "./AttorneyConsultation";
import CheckoutDemo from "./CheckoutDemo";

export default function OnlineTermsArticle() {
  return (
    <article className="text-neutral-300 leading-relaxed">
      <p className="mt-4 leading-8">Assume you have spent the last year developing a software application.</p>
      <p className="mt-4 leading-8">You hired an attorney to prepare your terms of use, privacy policy and customer agreements. You negotiated agreements with your software providers, established your payment processing system and completed your initial product testing.</p>
      <p className="mt-4 leading-8">Your developer adds a link to your terms of use at the bottom of your website, and you begin accepting customers.</p>
      <p className="mt-4 leading-8">Six months later, a customer initiates a dispute concerning a $6,000 annual subscription. You review your terms of use and identify several provisions that you believe should resolve the dispute in your favor.</p>
      <p className="mt-4 leading-8">Your customer responds that they never agreed to your terms of use.</p>
      <p className="mt-4 leading-8">How are you going to establish that they did?</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What Are Terms of Use?</h2>
      <p className="mt-4 leading-8">Businesses frequently use <Link href="/glossary/terms-of-use">terms of use</Link>, terms of service and terms and conditions to describe the agreement governing a customer’s use of a website, application or online service.</p>
      <p className="mt-4 leading-8">If your website simply identifies your business, describes your services and provides contact information, your contractual considerations may be relatively limited.</p>
      <p className="mt-4 leading-8">If your entire business operates through that website, I would consider having appropriately drafted terms of use a relatively fundamental component of operating the business.</p>
      <p className="mt-4 leading-8">A software company providing accounting services to other businesses may be particularly concerned with access to financial records, licensing restrictions and its potential liability if the service becomes unavailable.</p>
      <p className="mt-4 leading-8">If you operate an online marketplace, I would also want to know who is selling the product, who receives payment and what happens when a buyer pays for something they never receive.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Are Online Agreements Legally Binding in Texas?</h2>
      <p className="mt-4 leading-8">Yes. Under appropriate circumstances, a contract formed electronically can be just as enforceable as a traditional written agreement signed by both parties.</p>
      <p className="mt-4 leading-8">Under <a href="https://tcss.legis.texas.gov/resources/BC/htm/BC.322.htm">Sections 322.005, 322.007 and 322.009 of the Texas Business &amp; Commerce Code</a>, whether the parties agreed to conduct a transaction electronically can depend on their conduct and the surrounding circumstances. An agreement generally cannot be denied legal effect solely because it was formed electronically. You still need to establish who performed the electronic act and what that person agreed to.</p>
      <p className="mt-4 leading-8">When you negotiate a contract with a commercial customer, you can generally produce a copy of the final agreement bearing an authorized representative’s signature.</p>
      <p className="mt-4 leading-8">When your business operates entirely online, your software may be responsible for performing several of those functions. I would want to understand exactly how it performs them.</p>
      <p className="mt-4 leading-8">I discuss some of the same evidentiary issues in <Link href="/insights/are-oral-email-and-text-agreements-enforceable-in-texas">Are Oral, Email and Text Agreements Enforceable in Texas?</Link></p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Is Putting Your Terms of Use at the Bottom of Your Website Sufficient?</h2>
      <p className="mt-4 leading-8">Consider how someone actually purchases your product.</p>
      <p className="mt-4 leading-8">They may click on an advertisement, arrive directly at a product page, select an item and complete their purchase using an expedited payment option. They may never visit your homepage or scroll to the bottom of your website.</p>
      <p className="mt-4 leading-8">If your business intends to rely on a <Link href="/glossary/limitation-of-liability">limitation of liability</Link>, enforce a refund policy or require arbitration, I would be considerably more interested in what the customer encountered during checkout than where your developer placed the hyperlink in the footer.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What Is the Difference Between Clickwrap and Browsewrap Agreements?</h2>
      <p className="mt-4 leading-8">A <Link href="/glossary/clickwrap-agreement">clickwrap agreement</Link> generally requires a user to take an affirmative action indicating acceptance. For example, a customer may have to check a box stating that they agree to your terms before they can create an account.</p>
      <p className="mt-4 leading-8">A <Link href="/glossary/browsewrap-agreement">browsewrap agreement</Link> generally attempts to establish acceptance through use of the website. The terms may be available through a link without requiring the customer to take any separate action indicating agreement.</p>
      <p className="mt-4 leading-8">With a <Link href="/glossary/sign-in-wrap-agreement">sign-in wrap agreement</Link>, language immediately adjacent to a registration or purchase button explains that completing the associated action constitutes acceptance.</p>
      <p className="mt-4 leading-8">Try purchasing the same fictional subscription three different ways below. After each attempt, look at what the transaction record would allow you to establish.</p>
      <CheckoutDemo />
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Does a Customer Actually Have to Check a Box?</h2>
      <p className="mt-4 leading-8">Not necessarily.</p>
      <p className="mt-4 leading-8">In <a href="https://law.justia.com/cases/texas/fifth-court-of-appeals/2020/05-19-00669-cv.html"><em>HomeAdvisor, Inc. v. Waddell</em></a>, the Dallas Court of Appeals considered what individuals saw when requesting referrals through HomeAdvisor’s website. The court examined the language associated with the submit button, the appearance of the link and the relationship between submitting a request and accepting the terms.</p>
      <p className="mt-4 leading-8">The court concluded that the individuals received sufficient notice and unambiguously manifested their agreement. It reversed the trial court’s denial of HomeAdvisor’s motion to compel arbitration.</p>
      <p className="mt-4 leading-8">If I have the opportunity to establish how a business obtains customer acceptance before the software is developed, I would generally prefer to require an affirmative indication of acceptance for a material transaction.</p>
      <p className="mt-4 leading-8">I would rather spend my client’s money developing a reasonable acceptance procedure than arguing over whether a customer should have noticed a hyperlink.</p>
      <p className="mt-4 leading-8">For a $6,000 subscription, I would also have your developer demonstrate every available payment option on a phone. Requiring a checkbox on your standard checkout page accomplishes very little for transactions that bypass that page entirely.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What Happens When You Cannot Prove a Customer Agreed?</h2>
      <p className="mt-4 leading-8">In <a href="https://law.justia.com/cases/texas/fourteenth-court-of-appeals/2023/14-22-00844-cv.html"><em>StubHub, Inc. v. Ball</em></a>, the Houston Fourteenth Court of Appeals addressed StubHub’s attempt to enforce an arbitration agreement against one of its customers.</p>
      <p className="mt-4 leading-8">Among the issues considered was whether StubHub had presented sufficient evidence concerning the account registration process the customer encountered in 2012. The evidence did not sufficiently establish how the agreement had been brought to the customer’s attention and accepted. The court affirmed the denial of StubHub’s motion to compel arbitration.</p>
      <p className="mt-4 leading-8">Consider how many times your application may change over the next ten years.</p>
      <p className="mt-4 leading-8">You may redesign your registration process, replace your payment processor, release a mobile application, change developers and substantially revise your terms of use.</p>
      <p className="mt-4 leading-8">If someone disputes an agreement they entered into five years ago, providing a screenshot of your current registration page may accomplish very little.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What Information Should Your Software Retain?</h2>
      <p className="mt-4 leading-8">In <a href="https://law.justia.com/cases/texas/supreme-court/2021/20-0290.html"><em>Aerotek, Inc. v. Boyd</em></a>, the Texas Supreme Court examined detailed evidence concerning an employer’s electronic onboarding process. The procedures the employer established and the records its system produced allowed it to establish who electronically signed the agreements despite the employees’ denials.</p>
      <p className="mt-4 leading-8">Although that case involved employment agreements, I think the analysis is particularly useful for software businesses.</p>
      <p className="mt-4 leading-8">If I were reviewing your registration process, I would ask your developer to select a completed transaction using a test account and walk me through the following steps.</p>
      <ul className="mt-4 list-disc space-y-2 pl-6 leading-8">
        <li>Identify the customer account and the person who performed the action. Explain how the application authenticated that person.</li>
        <li>Retrieve the date, time and transaction reference associated with the purchase.</li>
        <li>Produce the exact version of the agreement presented to that customer.</li>
        <li>Show what the customer saw on the device and checkout path they used, including the notice, link and button language.</li>
        <li>Identify the action the customer took and demonstrate whether the software permitted them to proceed without completing a required step.</li>
        <li>Locate the corresponding billing authorization and any subsequent cancellation, refund or change to the subscription.</li>
      </ul>
      <p className="mt-4 leading-8">These are practical recommendations. The records necessary to establish <Link href="/glossary/electronic-assent">electronic assent</Link> will depend on the transaction. You may be able to preserve a representative screen for each version of your checkout process without recording individual customers entering personal information.</p>
      <p className="mt-4 leading-8">I would limit collection to what you can justify and establish appropriate security and <Link href="/glossary/data-retention">retention procedures</Link> for those records.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Which Version of Your Terms Did the Customer Accept?</h2>
      <p className="mt-4 leading-8">Assume a customer creates an account on January 1. On March 1, you revise your refund policy. On June 1, you add a mandatory arbitration provision. On September 1, the customer initiates a dispute.</p>
      <p className="mt-4 leading-8">Your database indicates that the customer accepted your terms of use on January 1. Unfortunately, the only copy of your terms is the document currently available on your website.</p>
      <p className="mt-4 leading-8">What did your customer agree to on January 1?</p>
      <p className="mt-4 leading-8">I would generally recommend maintaining previous versions of your agreements and associating each customer’s acceptance with the applicable version. If the only thing your system retains is a link, have your developer show you where that link takes you after the document has been replaced.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Can You Change Your Terms of Use Whenever You Want?</h2>
      <p className="mt-4 leading-8">Changing the email address customers utilize to contact your support department is considerably different from changing the amount they are obligated to pay or eliminating their ability to pursue an existing claim.</p>
      <p className="mt-4 leading-8">In <a href="https://www.ca5.uscourts.gov/opinions/pub/10/10-20845-CV0.wpd.pdf"><em>Carey v. 24 Hour Fitness USA, Inc.</em></a>, the Fifth Circuit, applying Texas law, concluded that an employer’s ability to change its arbitration obligations retroactively rendered the arbitration agreement illusory.</p>
      <p className="mt-4 leading-8">That decision involved an employment handbook. When reviewing an online agreement, I would start with the existing amendment provision, the proposed change, how notice will be delivered and when the change will take effect.</p>
      <p className="mt-4 leading-8">For material changes to pricing, cancellation rights or dispute procedures, I would consider obtaining affirmative acceptance of the revised agreement. Decide what happens if a customer declines, particularly if they have already paid for a year of service.</p>
      <p className="mt-4 leading-8">I would be especially cautious about applying new restrictions to a dispute that has already occurred.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Should Your Website Require Arbitration?</h2>
      <p className="mt-4 leading-8">Before recommending <Link href="/glossary/arbitration">arbitration</Link>, I would want to know what a typical dispute involves, how much money is likely to be at issue and who would pay the filing and administrative fees.</p>
      <p className="mt-4 leading-8">A company selling $10 monthly subscriptions to thousands of consumers may have considerably different concerns from a company negotiating $100,000 enterprise software licenses. I would also consider what it would cost to defend a large number of similar individual claims.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What About Automatic Renewals and Recurring Subscription Charges?</h2>
      <p className="mt-4 leading-8">Assume your application offers a 14-day free trial that automatically converts into a $49.99 monthly subscription.</p>
      <p className="mt-4 leading-8">Your terms of use explain the arrangement in considerable detail. Your registration screen simply states “Start Your Free Trial.” A customer provides their credit card information without encountering any additional explanation of the recurring payment obligation.</p>
      <p className="mt-4 leading-8">For covered online consumer transactions involving <Link href="/glossary/negative-option-billing">negative option billing</Link>, the federal <a href="https://uscode.house.gov/us/usc/t15/s8403/">Restore Online Shoppers’ Confidence Act</a> generally requires a business to disclose material terms clearly and conspicuously before obtaining billing information, obtain express informed consent before charging the consumer and provide a simple way to stop recurring charges.</p>
      <p className="mt-4 leading-8">For a trial beginning January 1, the customer might see the following disclosure before entering any billing information.</p>
      <blockquote className="my-6 border-l-2 border-[#c06020] pl-5 leading-8">14-day free trial. Your first charge of $49.99 will occur on January 15, 2027. You will be charged $49.99 each month thereafter until you cancel. Cancel through your account’s billing settings before January 15 to avoid the first charge.</blockquote>
      <p className="mt-4 leading-8">I would review the actual dates, cutoff time, authorization procedure and cancellation functionality together. Additional requirements may apply depending on what you sell and where your customers are located.</p>
      <p className="mt-4 leading-8">The Eighth Circuit <a href="https://ecf.ca8.uscourts.gov/opndir/25/07/243137P.pdf">vacated the FTC’s expanded negative option rule in 2025</a>. That decision did not eliminate the separate requirements of the federal statute.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What Happens When a Customer Cancels Their Subscription?</h2>
      <p className="mt-4 leading-8">Assume one of your employees receives an email requesting cancellation of a $600 annual subscription and responds that the account has been cancelled and the customer will not receive any additional charges.</p>
      <p className="mt-4 leading-8">Your employee deactivates the account within your application but fails to cancel the recurring subscription maintained by your payment processor. The customer is subsequently charged another $600.</p>
      <p className="mt-4 leading-8">Your terms require customers to cancel through the billing section of their account.</p>
      <p className="mt-4 leading-8">Before advising you to rely on that provision, I would want to review the correspondence, the employee’s authority to handle cancellations and whether the customer could still access the billing page after your employee deactivated the account.</p>
      <p className="mt-4 leading-8">If a customer can establish an account and purchase a subscription in less than two minutes without speaking to anyone, I would question why that customer needs to call your office during business hours and speak with multiple employees to cancel the same subscription.</p>
      <p className="mt-4 leading-8">Whenever reasonably practical, I would make cancellation available through the same general method the customer used to subscribe. I would also have someone confirm that completing that process actually stops the next charge.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What if Someone Creates an Account on Behalf of Their Employer?</h2>
      <p className="mt-4 leading-8">Assume an employee utilizes a company email address to establish an account and subsequently upgrades it to a $25,000 annual subscription.</p>
      <p className="mt-4 leading-8">Did that employee have the <Link href="/glossary/authority-to-bind-a-company">authority to enter into that agreement</Link> on behalf of their employer?</p>
      <p className="mt-4 leading-8">I would want to know what the company authorized, what it communicated to your business and how it handled the transaction once it learned about it. An email address alone tells me very little about an employee’s purchasing authority.</p>
      <p className="mt-4 leading-8">As the value and complexity of your customer relationships increase, it may make considerably more sense to utilize a <Link href="/services/contracts-transactions/master-services-agreements">Master Services Agreement</Link> and a separate <Link href="/insights/customer-order-form-drafting">customer order form</Link>.</p>
      <p className="mt-4 leading-8">Compare the <Link href="/insights/master-services-agreement-drafting">negotiated MSA</Link> with the online agreement. If the order form establishes a fixed price for two years, you need to know which agreement controls before applying a price increase posted on your website.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Having an Attorney Review Your Website or Application</h2>
      <p className="mt-4 leading-8">If you hired me to prepare the terms of use for your software, I would generally want you to show me how someone becomes a customer.</p>
      <p className="mt-4 leading-8">I would want to see how they establish an account, select a subscription, authorize a payment, cancel their services and communicate with your business when something goes wrong.</p>
      <p className="mt-4 leading-8">Your <Link href="/insights/website-mobile-app-privacy-policy">privacy policy</Link>, <Link href="/insights/api-agreements-customer-data">API agreements</Link>, payment processing agreements and customer-facing terms may all establish obligations affecting those activities.</p>
      <p className="mt-4 leading-8">Depending on the <Link href="/services/contracts-transactions/contract-drafting-review">scope of the engagement</Link>, it may make sense to provide your development team with instructions concerning where the agreement should appear, how customers should indicate acceptance, what disclosures should accompany particular transactions and what information should be maintained following acceptance.</p>
      <p className="mt-4 leading-8">Once those changes have been implemented, I would generally recommend reviewing the completed process before making it available to customers. Technical testing and security work should be scoped separately.</p>
      {process.env.VERCEL_ENV === "preview" && (
        <p className="mt-6 leading-8">
          Related questions about <Link href="/faq/website-terms-of-use">website terms</Link>, <Link href="/faq/online-contract-acceptance">electronic acceptance</Link> and <Link href="/faq/subscription-cancellation-refunds">subscriptions, cancellations and refunds</Link>.
        </p>
      )}
      <AttorneyConsultation
        topic="online-terms"
        heading="Are your customers agreeing to the terms you intend to enforce?"
        description="If you are developing a website, subscription service or online marketplace, we can discuss your customer agreements, registration process, payment procedures and the records your business maintains when customers accept your terms."
      />
    </article>
  );
}
