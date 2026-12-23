import Link from "next/link";
import { path, packages, money } from "@/app/services/website-legal-package/packages";
import s from "./Package.module.css";

const titles:Record<string,string>={
  "services":"Website legal packages",
  "website-terms-of-use":"What will customers agree to on your site?",
  "website-terms-of-use-texas":"Ready to update your website terms?",
  "online-contract-acceptance":"Where will customers accept your terms?",
  "website-mobile-app-privacy-policy":"Do your notices match the way your app works?",
  "privacy-policy-requirements":"Need a policy for your website?",
  "website-tracking-customer-data":"Which tools receive your customers’ data?",
  "starting-an-online-marketplace":"What should buyers and sellers agree to?",
  "online-marketplace-launch-documents":"Ready to draft your platform documents?",
};
export default function WebsiteLink({slug}:{slug:string}){
  if(!titles[slug])return null;
  return <aside className={s.wrap} aria-label="Website legal packages"><div className={s.promo}>
    <p className={s.label}>Online business / From {money(packages[0].price)}</p>
    <h2 className={s.heading}>{titles[slug]}</h2>
    <p>Compare terms, privacy policies and implementation guidance for business websites, online stores, software and marketplaces.</p>
    <div className={s.actions}><Link className={s.primary} href={path}>Compare website packages</Link><Link className={s.link} href={path+"#finder"}>Find my package</Link></div>
  </div></aside>;
}
