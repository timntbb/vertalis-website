import Link from "next/link";
import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="flex min-h-[65vh] items-center bg-[#0a0a0c] py-16 text-neutral-100 md:py-24">
      <div className="site-container">
        <div className="max-w-2xl">
          <p className="eyebrow">Page not found · 404</p>
          <h1 className="mt-5 text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.1] tracking-[-0.045em]">Let’s find the right starting point.</h1>
          <p className="mt-5 text-lg leading-8 text-neutral-300">This address doesn’t lead to a page on the Vertalis website. You can explore our services, find a practical guide, or get in touch.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/services">Explore legal services</Button>
            <Button href="/insights" variant="secondary">Browse Insights</Button>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/" className="text-link inline-flex min-h-11 items-center">Return home</Link>
            <Link href="/consultation?view=message" className="text-link inline-flex min-h-11 items-center">Contact Vertalis</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
