import Link from "next/link";
import AttorneyConsultation from "./AttorneyConsultation";

export default function ApiAgreementArticle() {
  return (
    <article className="text-neutral-300 leading-relaxed">
      <p className="mt-4 leading-8">A customer hires you to build a dashboard that tells them which of their warehouses are taking the longest to fill orders.</p>
      <p className="mt-4 leading-8">The customer already pays for inventory management software that contains all the information you need. Their administrator authorizes the connection, your developer integrates the two applications, and within a few hours you have a working product.</p>
      <p className="mt-4 leading-8">The customer likes it enough to introduce you to three other businesses.</p>
      <p className="mt-4 leading-8">You now have an opportunity to turn what started as a custom software project into a subscription-based business.</p>
      <p className="mt-4 leading-8">Before investing additional money into developing that business, I would want to know what agreement allows you to access the information in the first place.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What Is an API Agreement?</h2>
      <p className="mt-4 leading-8">An <Link href="/glossary/application-programming-interface">application programming interface</Link>, commonly referred to as an API, allows different software applications to communicate with one another.</p>
      <p className="mt-4 leading-8">If you have ever connected your accounting software to your bank account, integrated a payment processor into your website or synchronized a scheduling application with your calendar, you have likely used an API.</p>
      <p className="mt-4 leading-8">An <Link href="/glossary/api-licensing-agreement">API agreement</Link> establishes the terms under which a developer or another business may access and use that connection.</p>
      <p className="mt-4 leading-8">Depending on the provider, those terms may be contained in a separate <Link href="/services/contracts-transactions/licensing-agreements">licensing agreement</Link>, developer agreement, partner agreement, terms of service or several different documents incorporated into one another.</p>
      <p className="mt-4 leading-8">Those agreements can establish restrictions concerning the following activities.</p>
      <ul className="mt-4 list-disc space-y-2 pl-6 leading-8">
        <li>The information your application may access and how it may be used.</li>
        <li>Whether you may charge customers for your application.</li>
        <li>How long you may retain information.</li>
        <li>Whether information may be shared with third parties.</li>
        <li>Whether you may develop competing products.</li>
        <li>The circumstances under which access may be suspended or terminated.</li>
      </ul>
      <p className="mt-4 leading-8">The fact that a provider makes an API available to developers does not necessarily mean the provider has authorized every commercial application a developer can build with it.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">My Customer Owns the Data. Why Would I Need Additional Permission?</h2>
      <p className="mt-4 leading-8">I think business owners can place too much emphasis on determining who owns the information.</p>
      <p className="mt-4 leading-8">Consider the inventory management example. Your customer may own its order history, customer records, inventory information and sales data. It may also have the contractual right to download that information and provide it to another business.</p>
      <p className="mt-4 leading-8">However, when your customer subscribed to its inventory management software, it likely agreed to certain restrictions governing its use of that software. Your company may have accepted an entirely separate agreement when it registered as a developer.</p>
      <p className="mt-4 leading-8">I would want to review both.</p>
      <p className="mt-4 leading-8">You may have every right to possess a particular business record and still be contractually restricted in how you obtain it, how you process it and what you subsequently do with it.</p>
      <p className="mt-4 leading-8">When evaluating a proposed software integration, I am often more interested in identifying the specific rights necessary to operate the business than establishing ownership of the information in the abstract.</p>
      <p className="mt-4 leading-8">Suppose your customer downloads its order history into an Excel spreadsheet and emails it to you instead.</p>
      <p className="mt-4 leading-8">You may be working with exactly the same information. In some circumstances, changing how your application receives information may resolve a contractual issue without substantially affecting the functionality of your product.</p>
      <p className="mt-4 leading-8">However, I would be careful about assuming that obtaining the same information through a different method automatically resolves the underlying restriction. Some agreements regulate the use of the information itself, regardless of how it was obtained.</p>
      <p className="mt-4 leading-8">You would still need to evaluate any applicable confidentiality obligations and privacy laws.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Can You Build a Commercial Product Around Someone Else’s API?</h2>
      <p className="mt-4 leading-8">There is a considerable difference between developing an internal reporting tool for one business and developing a software product that you intend to sell to hundreds of businesses.</p>
      <p className="mt-4 leading-8">An API provider may permit both. It may also require a <Link href="/glossary/commercial-use">commercial use</Link> license, participation in a partner program or additional approval before you can offer your product to paying customers.</p>
      <p className="mt-4 leading-8">This is something I would evaluate relatively early in the development process.</p>
      <p className="mt-4 leading-8">Assume you spend $50,000 developing an application around an existing platform. Your application works exactly as intended, you have customers willing to pay for it, and you are preparing to launch.</p>
      <p className="mt-4 leading-8">You then discover that the provider’s developer agreement restricts your intended commercial use.</p>
      <p className="mt-4 leading-8">Depending on the agreement, you may need to negotiate a separate license, modify your application, change your pricing structure or find another source for the information your product relies on.</p>
      <p className="mt-4 leading-8">Any one of those options could materially affect the profitability of your business.</p>
      <p className="mt-4 leading-8">If your entire business depends on a particular interpretation of an API agreement, I would be reluctant to make a substantial investment without resolving any material uncertainty concerning that interpretation.</p>
      <p className="mt-4 leading-8">Depending on the circumstances, that may involve obtaining written clarification from an authorized representative or negotiating a separate licensing agreement. If the agreement expressly prohibits your intended use, I would look at what it takes to amend that agreement before relying on an email from a support representative.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What About Information Your Software Creates?</h2>
      <p className="mt-4 leading-8">Suppose you begin charging each warehouse operator $400 per month to analyze its shipping performance.</p>
      <p className="mt-4 leading-8">After a year, you have accumulated enough information to tell each customer how its shipping times compare with other businesses using your software.</p>
      <p className="mt-4 leading-8">That comparison may become one of the most valuable features you offer. It also introduces an additional consideration. You are now using information obtained from one customer’s account to provide a benefit to another customer.</p>
      <p className="mt-4 leading-8">Some agreements specifically address <Link href="/glossary/aggregated-data">aggregated data</Link>, anonymized information, analytics and <Link href="/glossary/derived-data">information derived from underlying records</Link>. Others provide considerably less guidance.</p>
      <p className="mt-4 leading-8">If I were reviewing that product, I would want to see the actual report your customers receive.</p>
      <p className="mt-4 leading-8">There is a meaningful difference between providing an average based on the performance of 500 warehouses across the country and providing a comparison involving the only two distributors operating in a particular market.</p>
      <p className="mt-4 leading-8">Removing a company’s name from a report may accomplish very little if everyone receiving the report knows exactly which company the information concerns.</p>
      <p className="mt-4 leading-8">I would also want to determine what your agreements with your own customers say about your ability to use their information for these purposes.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Can You Send API Data to an Artificial Intelligence Provider?</h2>
      <p className="mt-4 leading-8">Assume your developer adds a feature that allows a customer to ask why a particular shipment was delayed.</p>
      <p className="mt-4 leading-8">To generate a response, your application sends the order history, shipping information and internal order notes to an artificial intelligence provider.</p>
      <p className="mt-4 leading-8">Those notes may contain customer names, delivery instructions, employee comments and information concerning a customer dispute.</p>
      <p className="mt-4 leading-8">Purchasing an enterprise subscription from an artificial intelligence provider may address several legitimate confidentiality and data security concerns. It does not, by itself, establish that your business has the contractual authority to provide that company with someone else’s information.</p>
      <p className="mt-4 leading-8">Even if the provider expressly agrees not to train its models on your information, I would still want to know whether you had permission to send it there in the first place.</p>
      <p className="mt-4 leading-8">For example, <a href="https://developers.google.com/workspace/workspace-api-user-data-developer-policy">Google’s Workspace API User Data and Developer Policy</a> imposes specific restrictions on transferring covered user information to third parties and using that information to develop or improve artificial intelligence models. Other providers may have different requirements.</p>
      <p className="mt-4 leading-8">When evaluating an AI integration, I would want to understand what information is being transmitted, whether it is necessary to perform the requested function and whether the applicable agreements permit the transmission.</p>
      <p className="mt-4 leading-8">I would also review how long the provider retains that information, whether it is available for human review or additional processing and what your business has represented to its customers about its use.</p>
      <p className="mt-4 leading-8">Sometimes the solution may be relatively straightforward. If your application only needs the promised shipping date and the actual shipping date to perform a calculation, there may be very little reason to transmit the customer’s entire order history.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">How Long Can You Keep the Information?</h2>
      <p className="mt-4 leading-8">Assume your first substantial commercial customer requires two years of historical reporting.</p>
      <p className="mt-4 leading-8">For purposes of this example, the API agreement permits you to temporarily store information for 30 days.</p>
      <p className="mt-4 leading-8">Your sales team has already offered to preserve the customer’s reporting history for the duration of its subscription.</p>
      <p className="mt-4 leading-8">What are you going to provide that customer on day 31?</p>
      <p className="mt-4 leading-8">You may be able to negotiate additional storage rights, retrieve historical information directly from the provider, obtain the information through another authorized source or retain certain calculations without maintaining the underlying records.</p>
      <p className="mt-4 leading-8">Whether any of those approaches will work depends on the applicable agreements and the technical requirements of your product.</p>
      <p className="mt-4 leading-8">These <Link href="/glossary/data-retention">data retention</Link> restrictions can also affect your obligations when a customer terminates its subscription, requests a copy of its information or withdraws authorization to access its account.</p>
      <p className="mt-4 leading-8">I would want those requirements addressed before committing your company to obligations in a <Link href="/insights/master-services-agreement-drafting">Master Services Agreement</Link> or <Link href="/insights/customer-order-form-drafting">customer order form</Link>.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What Happens if the API Provider Terminates Your Access?</h2>
      <p className="mt-4 leading-8">If your company has 40 customers paying $400 per month, you have $16,000 in monthly subscription revenue.</p>
      <p className="mt-4 leading-8">How much of that revenue depends on your continued access to a single API?</p>
      <p className="mt-4 leading-8">Some providers reserve considerable discretion to modify their services, restrict access, discontinue features or terminate developer accounts.</p>
      <p className="mt-4 leading-8">For example, Section 8 of <a href="https://developers.google.com/terms">Google’s general APIs Terms of Service</a> reserves broad rights to discontinue APIs, individual features or a developer’s access. The agreement also establishes certain obligations concerning stored information following termination.</p>
      <p className="mt-4 leading-8">An API agreement can be perfectly acceptable from a contractual standpoint and still present a considerable business risk.</p>
      <p className="mt-4 leading-8">If a third-party provider can discontinue your access on relatively short notice, substantially increase your operating costs or restrict a feature responsible for most of your revenue, I would want to understand how your business intends to manage that dependency.</p>
      <p className="mt-4 leading-8">Before entering into long-term agreements with your customers, consider whether you would still be obligated to provide the service, what refunds you might owe and how your customers would retrieve their information while you develop an alternative.</p>
      <p className="mt-4 leading-8">There may be circumstances where accepting that risk makes considerably more sense than developing an alternative. That should be an informed business decision.</p>
      <p className="mt-4 leading-8">There is also a practical consideration for businesses hiring independent developers. If your developer registered the application through an account that they personally control, determine whether your company can obtain control of that account and any associated approvals.</p>
      <p className="mt-4 leading-8">Your company may <Link href="/insights/you-paid-a-developer-to-build-your-app">own the underlying software</Link> and still have considerable difficulty operating it after the developer leaves.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">What if Your Business Provides the API?</h2>
      <p className="mt-4 leading-8">If you operate an inventory management platform, you may welcome third-party applications that make your software more useful to customers.</p>
      <p className="mt-4 leading-8">You may feel considerably differently about a developer using your infrastructure to build a competing product.</p>
      <p className="mt-4 leading-8">Your API agreement should reflect the commercial relationships you are willing to support.</p>
      <p className="mt-4 leading-8">Depending on your business, that may involve establishing permitted uses, commercial licensing requirements, security obligations, restrictions on redistributing information, usage limits, audit rights and procedures for suspending or terminating access.</p>
      <p className="mt-4 leading-8">I would also encourage businesses to involve their development team in that process. If your agreement prohibits a particular activity, it is worth understanding whether your company has any practical ability to identify when that activity occurs.</p>
      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">Reviewing an API Agreement Before You Launch</h2>
      <p className="mt-4 leading-8">When reviewing an API agreement, I would want to understand how your business intends to make money, what information your application requires and how that information moves through your software.</p>
      <p className="mt-4 leading-8">A short demonstration using sample information can sometimes answer questions that are difficult to resolve by reading the agreement alone.</p>
      <p className="mt-4 leading-8">I would generally want to review the following documents, where applicable.</p>
      <ul className="mt-4 list-disc space-y-2 pl-6 leading-8">
        <li>API licensing and developer agreements.</li>
        <li>Partner agreements and approval requirements.</li>
        <li>Applicable terms of service and developer policies.</li>
        <li>Your proposed customer agreements.</li>
        <li>Your privacy policy and <Link href="/glossary/data-processing-agreement">data processing agreements</Link>.</li>
        <li>Agreements with third-party service providers, including any <Link href="/glossary/subprocessor">subprocessors</Link> receiving customer information.</li>
      </ul>
      <p className="mt-4 leading-8">For a straightforward integration, a <Link href="/services/contracts-transactions/contract-drafting-review">review of the API agreement</Link> may be sufficient. Before committing substantial capital, you may benefit from a written analysis of how the licensing terms affect your business model. As you add integrations, that review may become part of an <Link href="/services/people-operations/outside-general-counsel">ongoing outside general counsel relationship</Link>.</p>
      <p className="mt-4 leading-8">If your business depends on continued access to another company’s software, the agreement governing that relationship deserves the same attention you would give any other agreement critical to operating your business.</p>
      {process.env.VERCEL_ENV === "preview" && (
        <p className="mt-6 leading-8">
          Related questions about <Link href="/faq/api-access">commercial API access</Link> and <Link href="/faq/api-data">storing and sharing API data</Link>.
        </p>
      )}
      <AttorneyConsultation
        topic="api"
        heading="Does your software depend on a third-party API?"
        description="If you are developing an application, preparing to launch a software product or evaluating an existing integration, we can discuss your intended use of the information and identify which agreements may need to be reviewed before you commit additional resources."
      />
    </article>
  );
}
