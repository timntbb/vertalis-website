import Image from "next/image";
import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
  art?: boolean;
};

/** Shared interior-page expression of the approved architectural design. */
export default function PageHero({ eyebrow, title, description, children, className = "", art = true }: PageHeroProps) {
  return (
    <section className={`page-hero ${className}`}>
      {art && <div className="page-hero__art" aria-hidden="true">
        <Image src="/design/structure.webp" alt="" fill sizes="(max-width: 640px) 80vw, 58vw" />
      </div>}
      <div className="site-container page-hero__inner">
        {eyebrow && <p className="section-kicker">{eyebrow}</p>}
        <h1 className="page-hero__title">{title}</h1>
        {description && <div className="page-hero__description">{description}</div>}
        {children && <div className="page-hero__actions">{children}</div>}
      </div>
    </section>
  );
}
