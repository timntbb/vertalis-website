import { searchMetadata } from "@/lib/search-metadata";
import { plans, usd } from "@/components/reviews/plans";
import WebsiteLink from "@/components/WebsiteLink";
import { AgreementLink } from "@/components/AgreementOffer";
import { PackageCard } from "@/components/ContractPackage";
import RelatedOfferings from "@/components/RelatedOfferings";
import Breadcrumbs from "@/components/Breadcrumbs";
import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import RelatedGlossaryTerms from "@/components/RelatedGlossaryTerms";
import VertalisTextBox from "@/components/VertalisTextBox";
import { JsonLd, getPersonReference, getPublisher } from "@/components/StructuredData";
import { articleImages } from "@/lib/article-images";
import { siteUrl } from "@/lib/site";
import { insightDateToIso, insightDay } from "@/lib/insight-dates";
import ArticleContents from "../ArticleContents";
import "../reading.css";
import { getInsightPost, insightPosts } from "../data";
import { getDisplayCategoryLabel, getDisplayCategorySlug } from "../categories";
import { practices } from "../../services/data";

// Curated relationships: only show relevant published articles, never generic recent posts.
const launchNotes: Record<string, string> = {
  "master-services-agreement-drafting": "Hiring a developer for your marketplace? Compare the MSA with the obligations you intend to assume toward buyers and sellers.",
  "statement-of-work-drafting": "If your developer is integrating payments, include a test for a refund after the seller has been paid.",
  "you-paid-a-developer-to-build-your-app": "Before final payment, check whether a replacement developer could release an update using accounts your company controls.",
  "api-agreements-customer-data": "Planning to turn seller inventory data into a paid reporting feature? Review the permissions before pricing development.",
  "website-mobile-app-privacy-policy": "For a marketplace, include seller verification and buyer communications when identifying the information your application handles.",
  "website-terms-of-use-texas": "When a buyer becomes a seller, consider how your application will record acceptance of the additional terms.",
  "online-marketplace-seller-chargebacks": "Before approving your developer’s work, test the payout and recovery procedures described in your seller agreement."
};

const relatedInsightSlugs: Record<string, string[]> = {
  "texas-llc-operating-agreement-cost": ["texas-llc-operating-agreement-checklist", "operating-agreement-backbone-of-your-company", "50-50-founder-equity-splits-hidden-risk-startup-deadlocks"],
  "business-contract-drafting-cost": ["three-contracts-before-your-first-customer", "master-services-agreement-drafting", "statement-of-work-drafting"],
  "online-marketplace-launch-documents": ["master-services-agreement-drafting", "statement-of-work-drafting", "online-marketplace-seller-chargebacks"],
  "contract-red-flags-texas-business-owners": ["contract-chaos", "master-services-agreement-drafting", "can-a-business-cancel-a-contract-after-signing-it-in-texas"],
  "texas-llc-operating-agreement-checklist": ["operating-agreement-backbone-of-your-company", "how-to-remove-a-member-from-a-texas-llc", "50-50-founder-equity-splits-hidden-risk-startup-deadlocks"],
  "first-employee-texas-legal-checklist": ["employee-vs-contractor-structure", "intellectual-property-employees-ownership-problem"],
  "business-partnership-falling-apart-texas": ["can-my-business-partner-force-me-out-of-a-texas-llc", "how-to-remove-a-member-from-a-texas-llc", "business-partner-taking-money-from-company-texas"],

  "operating-agreement-backbone-of-your-company": ["50-50-founder-equity-splits-hidden-risk-startup-deadlocks", "how-to-remove-a-member-from-a-texas-llc"],
  "50-50-founder-equity-splits-hidden-risk-startup-deadlocks": ["operating-agreement-backbone-of-your-company", "can-my-business-partner-make-decisions-without-me"],
  "how-to-remove-a-member-from-a-texas-llc": ["operating-agreement-backbone-of-your-company", "can-my-business-partner-force-me-out-of-a-texas-llc"],
  "can-my-business-partner-force-me-out-of-a-texas-llc": ["how-to-remove-a-member-from-a-texas-llc"],
  "how-can-a-member-leave-a-texas-llc": ["operating-agreement-backbone-of-your-company", "how-to-remove-a-member-from-a-texas-llc"],
  "can-my-business-partner-make-decisions-without-me": ["operating-agreement-backbone-of-your-company", "50-50-founder-equity-splits-hidden-risk-startup-deadlocks"],
  "business-partner-taking-money-from-company-texas": ["can-my-business-partner-make-decisions-without-me"],
  "what-happens-to-a-texas-llc-when-a-member-dies": ["operating-agreement-backbone-of-your-company"],
  "what-is-a-series-llc-in-texas": ["series-llc-vs-separate-llcs-in-texas"],
  "series-llc-vs-separate-llcs-in-texas": ["what-is-a-series-llc-in-texas"],
  "when-can-a-texas-llc-owner-be-held-personally-liable": ["personal-guarantee-for-a-business-loan"],
  "personal-guarantee-for-a-business-loan": ["when-can-a-texas-llc-owner-be-held-personally-liable"],
  "contract-chaos": ["master-services-agreement-drafting"],
  "client-wont-pay-invoice-texas": ["customer-order-form-drafting"],
  "what-to-review-before-signing-a-commercial-lease-in-texas": ["can-a-business-get-out-of-a-commercial-lease-in-texas"],
  "can-a-business-get-out-of-a-commercial-lease-in-texas": ["what-to-review-before-signing-a-commercial-lease-in-texas"],
  "intellectual-property-risks-startups": ["you-paid-a-developer-to-build-your-app", "intellectual-property-employees-ownership-problem"],
  "intellectual-property-employees-ownership-problem": ["you-paid-a-developer-to-build-your-app", "intellectual-property-risks-startups"],
  "online-marketplace-seller-chargebacks": ["website-terms-of-use-texas", "api-agreements-customer-data", "website-mobile-app-privacy-policy"],
  "website-terms-of-use-texas": ["website-mobile-app-privacy-policy", "api-agreements-customer-data", "online-marketplace-seller-chargebacks"],
  "website-mobile-app-privacy-policy": ["website-terms-of-use-texas", "api-agreements-customer-data", "you-paid-a-developer-to-build-your-app"],
  "api-agreements-customer-data": ["website-mobile-app-privacy-policy", "you-paid-a-developer-to-build-your-app", "master-services-agreement-drafting"],
  "you-paid-a-developer-to-build-your-app": ["api-agreements-customer-data", "intellectual-property-employees-ownership-problem", "intellectual-property-risks-startups"],
  "master-services-agreement-drafting": ["statement-of-work-drafting", "customer-order-form-drafting"],
  "statement-of-work-drafting": ["master-services-agreement-drafting", "customer-order-form-drafting"],
  "customer-order-form-drafting": ["master-services-agreement-drafting", "statement-of-work-drafting"],
  "three-contracts-before-your-first-customer": ["master-services-agreement-drafting", "statement-of-work-drafting", "customer-order-form-drafting"],
};

type InsightPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return insightPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: InsightPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getInsightPost(slug);

  if (!post) {
    return {};
  }

  const canonical = `${siteUrl}/insights/${post.slug}`;
  const seoPost = post as typeof post & {
    seoTitle?: string;
    seoDescription?: string;
  };
  const title = seoPost.seoTitle ?? post.title;
  const description = seoPost.seoDescription ?? post.excerpt;

  return {
    title,
    description,
    ...searchMetadata[`/insights/${post.slug}`],
    alternates: {
      canonical,
    },
    openGraph: { ...sharedOpenGraph,
      title,
      description,
      type: "article",
      url: canonical,
      siteName: "Vertalis",
    },
    twitter: { ...sharedTwitter,
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function InsightPostPage({ params }: InsightPostPageProps) {
  const { slug } = await params;
  const post = getInsightPost(slug);

  if (!post) {
    notFound();
  }

  const reviewPlan = slug==="contract-red-flags-texas-business-owners" ? plans.contract :
    slug==="what-to-review-before-signing-a-commercial-lease-in-texas" ? plans.lease : null;
  const sidebarPosts = (relatedInsightSlugs[post.slug] ?? [])
    .filter((relatedSlug) => relatedSlug !== post.slug)
    .map(getInsightPost)
    .filter((relatedPost): relatedPost is NonNullable<typeof relatedPost> => Boolean(relatedPost))
    .slice(0, 3);
  const hideHeroSummary =
    post.slug === "contract-chaos" ||
    post.slug === "intellectual-property-employees-ownership-problem";
  const heroSummary = hideHeroSummary ? "" : post.subtitle || post.excerpt;
  const seoPost = post as typeof post & {
    seoDescription?: string;
  };
  const faqLink = new Map([
    ["texas-llc-operating-agreement-checklist", ["/faq/formation-cost#managers-or-members", "Who goes on Form 205?"]],
    ["series-llc-vs-separate-llcs-in-texas", ["/faq/assumed-name#multiple-dbas", "Can one LLC operate under several DBAs?"]],
    ["first-employee-texas-legal-checklist", ["/faq/final-pay#paycheck-deadline", "When is a final paycheck due?"]],
  ]).get(post.slug);
  const recurring = new Map([
    ["contract-chaos", "Who reviews exceptions when your standard agreements change?"],
    ["master-services-agreement-drafting", "Are you negotiating the same clauses with every customer?"],
    ["statement-of-work-drafting", "Who handles changes in scope across your projects?"],
    ["first-employee-texas-legal-checklist", "Who will advise your managers as the team grows?"],
    ["employee-vs-contractor-structure", "Do you regularly bring on employees and contractors?"],
    ["you-paid-a-developer-to-build-your-app", "How do you handle recurring software and licensing agreements?"],
  ]).get(post.slug);
  const articleUrl = `${siteUrl}/insights/${post.slug}`;
  const publishedIso = insightDateToIso(post.date);
  const updatedIso = insightDateToIso(post.updatedDate);
  const displayCategory = getDisplayCategorySlug(post);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${articleUrl}#article`,
    url: articleUrl,
    mainEntityOfPage: articleUrl,
    articleSection: getDisplayCategoryLabel(displayCategory),
    isPartOf: { "@type": "CollectionPage", url: `${siteUrl}/insights`, name: "Vertalis Insights" },
    inLanguage: "en-US",
    headline: post.title,
    image: articleImages(post.slug),
    description: seoPost.seoDescription ?? post.excerpt,
    datePublished: insightDay(post.date),
    dateModified: insightDay(post.updatedDate),
    author: getPersonReference(),
    publisher: getPublisher(),
  };
  const relatedServiceSlugs = displayCategory === "employees"
    ? ["people-operations"]
    : displayCategory === "business-disputes"
      ? ["disputes-litigation", "company-ownership"]
      : displayCategory === "contracts-risk"
    ? ["contracts-transactions"]
    : displayCategory === "intellectual-property"
      ? ["people-operations", "contracts-transactions"]
      : displayCategory === "capital-growth"
        ? ["growth-capital"]
        : displayCategory === "governance"
          ? ["company-ownership", "disputes-litigation"]
          : ["company-ownership"];
  const relatedServices = relatedServiceSlugs
    .map((slug) => practices.find((practice) => practice.slug === slug))
    .filter((practice): practice is (typeof practices)[number] => Boolean(practice));

  return (
    <main id="main-content" tabIndex={-1} className="insight-article-page min-h-screen">
      <JsonLd data={articleSchema} />
      <header className="insight-article-header">
        <div className="site-container insight-article-heading">
          <Breadcrumbs items={[
            { name: "Home", url: `${siteUrl}/` },
            { name: "Insights", url: `${siteUrl}/insights` },
            { name: post.title, url: articleUrl },
          ]} />
          <p className="section-kicker">{getDisplayCategoryLabel(displayCategory)}</p>
          <h1 className="insight-article-title">{post.title}</h1>
          {heroSummary && <p className="insight-article-deck">{heroSummary}</p>}
          <p className="insight-byline">
            <span>By <Link href="/about/tim-nichols" className="font-medium text-[#e88d47] underline underline-offset-4">Tim Nichols</Link></span>
            {post.date && <><span aria-hidden="true">·</span><time dateTime={publishedIso}>{post.date}</time></>}
            {post.readTime && <><span aria-hidden="true">·</span><span>{post.readTime}</span></>}
            {post.updatedDate && <><span aria-hidden="true">·</span><span>Updated <time dateTime={updatedIso}>{post.updatedDate}</time></span></>}
          </p>
        </div>
      </header>

      {post.fullWidthTool ? (
        <section className="py-10 md:py-14"><div className="site-container">{post.content}</div></section>
      ) : (
        <section className="insight-reader-section" aria-label="Article and reading navigation">
          <div className="site-container insight-reader-grid grid gap-8 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-12">
            <aside data-markdown="omit" className="insight-reading-rail lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1 lg:self-start">
              <div>
                <ArticleContents key={post.slug} />
                <div className="mt-8 hidden border-t border-white/15 pt-6 lg:block">
                  <p className="text-base font-semibold text-white">Put this in context.</p>
                  <p className="mt-3 text-sm leading-7 text-neutral-300">If this raises a question about your business, start with a conversation.</p>
                  <Link href="/consultation?view=schedule" className="button-primary mt-5 w-full">Discuss your business</Link>
                  <Link href="/insights" className="text-link mt-5 inline-flex min-h-11 items-center">Browse all insights</Link>
                </div>
              </div>
            </aside>
            <div id="insight-article" className="insight-reading min-w-0 max-w-[70ch] lg:col-start-1 lg:row-start-1">
              {post.content ? post.content : (
                <article>
                  {post.sections.map((section, index) => (
                    <section key={section.heading ?? index}>
                      {section.heading && <h2>{section.heading}</h2>}
                      {section.paragraphs?.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
                      {section.emphasis && <p className="font-semibold text-white">{section.emphasis}</p>}
                      {section.bullets && <ul className="ml-6 list-disc space-y-3">{section.bullets.map((bullet, bulletIndex) => <li key={bulletIndex}>{bullet}</li>)}</ul>}
                    </section>
                  ))}
                </article>
              )}
            </div>
          </div>
        </section>
      )}

      {post.slug !== "online-marketplace-launch-documents" && <PackageCard slug={post.slug} />}
      {reviewPlan && <aside className="site-container pb-10 text-neutral-300">
        <Link className="text-link" href={reviewPlan.href+"#fees"}>{reviewPlan.action} from {usd(reviewPlan.tiers[0].price)}</Link>
      </aside>}
      <WebsiteLink slug={post.slug} />
      <AgreementLink slug={post.slug} />
      {launchNotes[post.slug] && (
        <aside className="site-container pb-10 text-neutral-300">
          <p className="max-w-[70ch] leading-8">{launchNotes[post.slug]}{" "}
            <Link className="text-link" href="/insights/online-marketplace-launch-documents">Review the marketplace launch checklist</Link>
          </p>
        </aside>
      )}

      {sidebarPosts.length > 0 && <section aria-labelledby="related-reading-heading" className="insight-related border-t border-white/10 py-10 md:py-12">
        <div className="site-container">
          <h2 id="related-reading-heading" className="text-2xl font-semibold tracking-tight text-white">Continue reading</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {sidebarPosts.map(item => <Link key={item.slug} href={`/insights/${item.slug}`} className="architectural-card flex h-full flex-col p-6 transition-colors hover:border-[#c06020]/55">
              <h3 className="text-lg font-semibold leading-7 text-white">{item.title}</h3>
              <p className="mt-3 line-clamp-3 text-base leading-7 text-neutral-300">{item.excerpt}</p>
              <span className="mt-auto pt-5 text-sm font-medium text-[#e88d47] underline underline-offset-4">Read insight</span>
            </Link>)}
          </div>
        </div>
      </section>}

      {recurring && <aside className="site-container py-8" data-markdown="omit">
        <p className="mb-3 text-lg">{recurring}</p>
        <Link className="text-link" href="/services/people-operations/outside-general-counsel">Explore Outside General Counsel ↗</Link>
      </aside>}
      <RelatedGlossaryTerms insightSlug={post.slug} />
      <section className="insight-related-services border-y border-white/10 py-10" aria-labelledby="related-services-heading">
        <div className="site-container">
          <p className="section-kicker">Related legal services</p>
          <h2 id="related-services-heading" className="mt-3 text-2xl font-semibold tracking-tight text-white">Practical counsel for the next step.</h2>
          {faqLink && <Link className="text-link mt-5 inline-block" href={faqLink[0]}>{faqLink[1]}</Link>}
          <div className="mt-5 flex flex-wrap gap-3"><RelatedOfferings kind="insights" slug={post.slug} />{relatedServices.map(service => <Link key={service.slug} href={`/services/${service.slug}`} className="button-secondary">{service.title}</Link>)}</div>
        </div>
      </section>
      <section id="contact" className="py-10 md:py-14"><div className="site-container"><VertalisTextBox /></div></section>
    </main>
  );
}
