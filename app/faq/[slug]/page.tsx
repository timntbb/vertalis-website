import Link from "next/link";
import { notFound } from "next/navigation";
import {siteUrl} from "@/lib/site";
import PageHero from "@/components/PageHero";
import {questions} from "../data";
import s from "../faq.module.css";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return questions.map(({slug})=>({slug}))}
async function lookup({params}:Props){
  const {slug}=await params;
  return questions.find(q=>q.slug===slug)??notFound();
}
export async function generateMetadata(p:Props){
  const q=await lookup(p);
  const url=siteUrl+"/faq/"+q.slug;
  const title=q.title+" | Vertalis";
  const description=q.answer.length>155?q.answer.slice(0,151).replace(/\s+\S*$/,"")+"…":q.answer;
  return {title,description,alternates:{canonical:url},openGraph:{title,description,url},twitter:{title,description}};
}
export default async function Answer(p:Props){
  const q=await lookup(p);
  const service=q.topic==="Pay & hiring"?"people-operations":"company-ownership";
  return <main id="main-content">
    <PageHero art={false} eyebrow={q.topic} title={q.title} description={q.answer}/>
    <article className={s.wrap}>
      <Link href="/faq">← All small business questions</Link>
      <h2>For example</h2><p>{q.example}</p>
      <h2>What to check next</h2><p>{q.action}</p>
      <p><a href={q.source[1]}>{q.source[0]} ↗</a></p>
      <small>December 18, 2026 · General information only. Your circumstances may change the answer.</small>
      <h2>Related questions</h2>
      {questions.filter(x=>x.topic===q.topic&&x.slug!==q.slug).map(x=><Link className={s.row} href={"/faq/"+x.slug} key={x.slug}>{x.title} ↗</Link>)}
      <p><Link href={"/services/"+service}>Explore legal services</Link> · <Link href="/insights">Read Insights</Link></p>
      <Link className="button-primary" href="/consultation?view=schedule">Talk with Vertalis ↗</Link>
    </article>
  </main>
}
