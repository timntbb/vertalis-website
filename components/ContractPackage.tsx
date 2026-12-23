import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import s from "./Package.module.css";

export const path = "/services/business-contract-package";
export const fee = "$1,200–$2,500";
export const timing = "For qualifying matters, we aim to deliver initial drafts within one to two business days after engagement, advance payment and complete intake. We confirm availability before you hire us.";

const prompts: Record<string,string> = {
  "business-contract-drafting-cost": "Which agreements would you actually use?",
  "three-contracts-before-your-first-customer": "Have a customer ready to sign?",
  "master-services-agreement-drafting": "Want an agreement you can use across projects?",
  "statement-of-work-drafting": "How will you handle the next request for extra work?",
  "customer-order-form-drafting": "Need an order form that works with your client agreement?",
  "contract-chaos": "Ready to replace a folder full of conflicting contracts?",
  "software-development-agreements": "Do you provide development services to other businesses?",
  "online-marketplace-launch-documents": "Selling implementation services alongside your software?",
  "contract-drafting-review": "Need a set of reusable client agreements?",
  "master-services-agreements": "Ready to standardize your client agreements?",
};

export function PackageCard({ slug }: { slug: string }) {
  if (!prompts[slug]) return null;
  const tech = slug === "online-marketplace-launch-documents" || slug === "software-development-agreements";
  return <aside className={s.wrap} aria-label="Business contract package">
    <div className={s.promo}>
      <p className={s.label}>Business contract package</p>
      <h2 className={s.heading}>{prompts[slug]}</h2>
      <p>{tech ? "We can discuss a reusable services agreement and project scope for your clients. Complex software licensing, marketplace compliance and negotiations are separately scoped." : "Get coordinated, editable contracts for your service business, written instructions and a walkthrough with Tim Nichols."}</p>
      <p className={s.price}>{fee} <span>flat fee for qualifying engagements</span></p>
      <div className={s.actions}><Link className={s.primary} href={path}>Explore the package <ArrowUpRight size={18} aria-hidden /></Link>
      <Link className={s.link} href="/consultation?view=schedule">Schedule a Free Consultation</Link></div>
    </div>
  </aside>;
}

export function PackageFeature() {
  return <section className={s.feature} aria-label="Business contract package">
    <div className={'site-container '+s.split}>
      <div><p className={s.label}>Business contract package</p>
      <h2 className={s.heading}>What do you send your <em>next customer?</em></h2></div>
      <div><p>Bring us a recent proposal. We’ll discuss the agreements you can reuse, what changes from project to project and how to document additional work.</p>
      <p className={s.price}>{fee} <span>flat fee for qualifying engagements</span></p>
      <p className={s.small}>{timing}</p>
      <div className={s.actions}><Link className={s.primary} href={path}>Explore the package <ArrowUpRight size={18} aria-hidden /></Link>
      <Link href={path+"#contract-check"} className={s.link}>Which contracts fit?</Link></div></div>
    </div>
  </section>;
}
