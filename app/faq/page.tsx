import PageHero from "@/components/PageHero";
import { siteUrl } from "@/lib/site";
import Directory from "./Directory";
const title = "Texas Small Business FAQ | Vertalis Legal Counsel";
const description = "Find quick answers on Texas LLC fees, DBAs, annual filings, final pay and more, with examples and links to official guidance.";
const url = siteUrl + "/faq";
export const metadata = {title,description,alternates:{canonical:url},openGraph:{title,description,url},twitter:{title,description}};
export default function FAQ(){
  return <main id="main-content">
    <PageHero eyebrow="Vertalis • Small business FAQ" title={<>Texas business questions.<br/><span className="display-accent">Quick answers.</span></>} description="Start with a question. Each answer includes an example, a next step and the official source."/>
    <Directory/>
  </main>
}
