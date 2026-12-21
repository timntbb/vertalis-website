import Image from "next/image";
import Link from "next/link";
import VertalisWord from "@/components/VertalisWord";
import { siteInfo } from "@/lib/site";

const serviceLinks = [
  { label: "Company & Ownership", href: "/services/company-ownership" },
  { label: "Contracts & Transactions", href: "/services/contracts-transactions" },
  { label: "People & Operations", href: "/services/people-operations" },
  { label: "Growth & Capital", href: "/services/growth-capital" },
  { label: "Disputes & Litigation", href: "/services/disputes-litigation" },
] as const;

const resourceLinks = [
  { label: "Business Insights", href: "/insights" },
  { label: "Business Law Glossary", href: "/glossary" },
  ...(process.env.NEXT_PUBLIC_FAQ_ENABLED === "true" ? [{ label: "Small Business FAQ", href: "/faq" }] : []),
] as const;

const firmLinks = [
  { label: "Our Approach", href: "/#about" },
  { label: "Meet Tim Nichols", href: "/about/tim-nichols" },
  { label: "Contact Vertalis", href: "/consultation?view=message" },
] as const;

const socialLinks = [
  { label: "LinkedIn", href: siteInfo.founder.sameAs[0] },
  { label: "Instagram", href: siteInfo.sameAs[0] },
  { label: "YouTube", href: siteInfo.sameAs[1] },
] as const;

type FooterLinksProps = {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
  className?: string;
};

function FooterLinks({ title, links, className = "" }: FooterLinksProps) {
  return (
    <nav aria-label={`${title} in footer`} className={className}>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-3 space-y-1">
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="inline-flex min-h-9 items-center rounded-sm py-1 text-sm leading-6 text-neutral-300 transition-colors hover:text-[#e88d47]"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function SiteFooter() {
  return (
    <footer className="site-footer border-t border-white/10 bg-[#0a0a0c] text-neutral-300">
      <div className="site-container py-14 sm:py-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-[1.35fr_1.1fr_0.9fr_0.85fr] lg:gap-x-10">
          <div className="col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label={`${siteInfo.legalName} home`}
              className="inline-flex items-center gap-3 rounded-sm"
            >
              <Image
                src="/logo.png"
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
              <span>
                <VertalisWord
                  as="span"
                  className="block text-3xl font-semibold leading-none tracking-tight"
                  style={{ color: "#c06020", textShadow: "none" }}
                />
                <span className="mt-2 block text-sm tracking-[0.1em] text-neutral-300">
                  Legal Counsel, PLLC
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-base leading-7 text-neutral-300">
              Business counsel for growing companies in Frisco and across North
              Texas.
            </p>
            <a
              href={`mailto:${siteInfo.email}`}
              className="text-link mt-3 inline-flex min-h-11 items-center text-sm"
            >
              {siteInfo.email}
            </a>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
              {socialLinks.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center rounded-sm text-sm text-neutral-300 transition-colors hover:text-[#e88d47]"
                >
                  {label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>
          <FooterLinks
            title="Legal services"
            links={serviceLinks}
            className="col-span-2 sm:col-span-1"
          />
          <FooterLinks title="Resources" links={resourceLinks} />
          <FooterLinks title="The firm" links={firmLinks} />
        </div>

        <div className="mt-10 border-t border-white/10 pt-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-neutral-400">
              © {new Date().getFullYear()} {siteInfo.legalName}
            </p>
            <Link
              href="/terms-of-use"
              className="inline-flex min-h-9 items-center self-start rounded-sm text-sm text-neutral-300 transition-colors hover:text-[#e88d47]"
            >
              Privacy / Terms of Use
            </Link>
          </div>
          <p className="mt-4 max-w-4xl text-sm leading-6 text-neutral-400">
            This website provides general information, not legal advice.
            Contacting Vertalis or scheduling a consultation does not create an
            attorney-client relationship. Please do not send confidential or
            sensitive information before an engagement is confirmed.
          </p>
        </div>
      </div>
    </footer>
  );
}
