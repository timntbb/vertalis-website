import Link from "next/link";
import { Button } from "@/components/Button";
import PageHero from "@/components/PageHero";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-[65vh] bg-[#0a0a0c] text-neutral-100">
      <PageHero
        eyebrow="Page not found · 404"
        title={<>Let’s find the right <span className="display-accent">starting point.</span></>}
        description="This address doesn’t lead to a page on the Vertalis website. You can explore our services, find a practical guide, or get in touch."
      >
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/services">Explore legal services</Button>
            <Button href="/insights" variant="secondary">Browse Insights</Button>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/" className="text-link inline-flex min-h-11 items-center">Return home</Link>
            <Link href="/consultation?view=message" className="text-link inline-flex min-h-11 items-center">Contact Vertalis</Link>
          </div>
      </PageHero>
    </main>
  );
}
