"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, CalendarDays, ChevronDown, Menu, X } from "lucide-react";
import PracticeArtwork from "./PracticeArtwork";
import styles from "./SiteHeader.module.css";
import VertalisWord from "./VertalisWord";

const counsel = "/services/people-operations/outside-general-counsel";
const services = [
  ["Company & Ownership", "/services/company-ownership"],
  ["Contracts & Transactions", "/services/contracts-transactions"],
  ["People & Operations", "/services/people-operations"],
  ["Growth & Capital", "/services/growth-capital"],
  ["Disputes & Litigation", "/services/disputes-litigation"],
] as const;

const about = [
  ["Meet Tim Nichols", "/about/tim-nichols"],
  ["Our approach", "/#about"],
  ["Founder guidance", "/about/founders"],
  ["Governance", "/about/governance"],
  ["Capital strategy", "/about/investors"],
  ["Employees & the business", "/about/employees"],
  ["Intellectual property", "/about/ip"],
] as const;

const resources = [
  ["Articles & practical guides", "/insights"],
  ["Business law glossary", "/glossary"],
  ...(process.env.NEXT_PUBLIC_FAQ_ENABLED === "true" ? [["Small business FAQ", "/faq"] as const] : []),
] as const;

type Disclosure = "services" | "about" | "resources";
type NavigationItems = ReadonlyArray<readonly [string, string]>;
const contactHref = "/consultation?view=message";
const bookingHref = "/consultation?view=schedule";


function HeaderContent({ pathname }: { pathname: string }) {
  const [desktopOpen, setDesktopOpen] = useState<Disclosure | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<"services" | "about" | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const mobileNavigation = useRef<HTMLDivElement>(null);
  const desktopNavigation = useRef<HTMLElement>(null);
  const desktopToggles = useRef<Partial<Record<Disclosure, HTMLButtonElement | null>>>({});
  const mobileToggles = useRef<Partial<Record<"services" | "about", HTMLButtonElement | null>>>({});

  const closeNavigation = () => {
    setDesktopOpen(null);
    setMobileOpen(false);
    setMobileSection(null);
  };

  useEffect(() => {
    const onOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setDesktopOpen(null);
        setMobileOpen(false);
        setMobileSection(null);
      }
    };
    // Match Tailwind's lg breakpoint, including browser font-size preferences.
    const breakpoint = window.matchMedia("(min-width: 64rem)");
    const onBreakpointChange = (event: MediaQueryListEvent) => {
      const focused = document.activeElement;
      if (event.matches) {
        if (focused === mobileToggle.current || mobileNavigation.current?.contains(focused)) {
          desktopToggles.current.services?.focus({ preventScroll: true });
        }
      } else if (desktopNavigation.current?.contains(focused)) {
        mobileToggle.current?.focus({ preventScroll: true });
      }
      setDesktopOpen(null);
      setMobileOpen(false);
      setMobileSection(null);
    };
    document.addEventListener("pointerdown", onOutsidePointer);
    breakpoint.addEventListener("change", onBreakpointChange);
    return () => {
      document.removeEventListener("pointerdown", onOutsidePointer);
      breakpoint.removeEventListener("change", onBreakpointChange);
    };
  }, []);

  function onEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Escape") return;
    if (desktopOpen) {
      event.preventDefault();
      desktopToggles.current[desktopOpen]?.focus();
      setDesktopOpen(null);
    } else if (mobileSection) {
      event.preventDefault();
      mobileToggles.current[mobileSection]?.focus();
      setMobileSection(null);
    } else if (mobileOpen) {
      event.preventDefault();
      mobileToggle.current?.focus();
      setMobileOpen(false);
    }
  }

  function active(href: string) {
    return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  }

  function navigationLinks(items: NavigationItems) {
    return items.map(([label, href]) => (
      <li key={href}>
        <Link href={href} onClick={closeNavigation} aria-current={pathname === href ? "page" : undefined}
          data-current={active(href)} className={styles.menuLink}>
          {items === services && <PracticeArtwork slug={href.slice("/services/".length)} />}
          <span>{label}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </li>
    ));
  }

  function desktopDisclosure(id: Disclosure, label: string, items: NavigationItems, href?: string): ReactNode {
    const expanded = desktopOpen === id;
    const selected = href ? (active(href) && !active(counsel)) || (id === "resources" && (active("/glossary") || active("/faq"))) : active("/about");
    return (
      <div className={styles.group} data-current={selected} data-open={expanded}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setDesktopOpen(current => current === id ? null : current);
          }
        }}>
        <div className="flex items-center">
          {href && <Link href={href} onClick={closeNavigation} aria-current={pathname === href ? "page" : undefined}
            className={styles.navLink}>{label}</Link>}
          <button type="button" ref={element => { desktopToggles.current[id] = element; }}
            onClick={() => setDesktopOpen(expanded ? null : id)}
            aria-label={href ? `${expanded ? "Close" : "Show"} ${id === "resources" ? "resource" : "service"} links` : undefined}
            aria-expanded={expanded} aria-controls={`desktop-${id}-links`}
            className={href ? styles.toggle : styles.navLink}>
            {!href && label}
            <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
        </div>
        <div id={`desktop-${id}-links`} hidden={!expanded} className={styles.dropdown}>
          <ul className={styles.panel} aria-label={`${label} links`}>
            {navigationLinks(items)}
            {id === "services" && <li><Link className={styles.all} href="/services" onClick={closeNavigation}>Explore all services <ArrowUpRight aria-hidden="true" size={16} /></Link></li>}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <header ref={headerRef} onKeyDown={onEscape}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) closeNavigation();
      }}
      className={`site-header ${styles.header}`}>
      <div className={`site-container ${styles.bar}`}>
        <Link href="/" onClick={closeNavigation} aria-label="Vertalis Legal Counsel home" className={styles.brand}>
          <Image src="/logo.png" alt="" width={58} height={58} priority sizes="58px"
            className={styles.shield} />
          <div className="leading-tight">
            <VertalisWord className={styles.word} style={{ color: "#dc8040", textShadow: "0 1px 12px #c060201a" }} />
            <p className={styles.tag}>Legal Counsel, PLLC</p>
          </div>
        </Link>

        <nav ref={desktopNavigation} aria-label="Main navigation" className={styles.nav}>
          {desktopDisclosure("services", "Services", services, "/services")}
          <Link href={counsel} onClick={closeNavigation} data-current={active(counsel)} className={`${styles.group} ${styles.navLink}`}>Outside Counsel</Link>
          {desktopDisclosure("about", "About", about)}
          {desktopDisclosure("resources", "Insights", resources, "/insights")}
          <Link href={contactHref} onClick={closeNavigation} className={`${styles.group} ${styles.navLink}`} data-current={active("/consultation")}>Contact</Link>
        </nav>
        <div className={styles.booking}>
          <Link href={bookingHref} onClick={closeNavigation} aria-label="Book a consultation" className={styles.cta}>
            <CalendarDays size={18} aria-hidden="true" />
            <span>Book<span className={styles.longLabel}> a consultation</span></span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <button ref={mobileToggle} type="button" onClick={() => {
          setMobileOpen(open => !open);
          setMobileSection(null);
          setDesktopOpen(null);
        }} aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} aria-controls="mobile-navigation"
          className={styles.hamburger}>
          {mobileOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </div>

      <div ref={mobileNavigation} id="mobile-navigation" hidden={!mobileOpen}
        className={styles.mobile}>
        <div className="site-container py-5">
          <nav aria-label="Mobile navigation">
            <Link href="/" onClick={closeNavigation} data-current={active("/")} className={`${styles.menuLink} text-neutral-300`}>Home</Link>
            <div className={styles.mobileGroup}>
              <div className="flex items-center justify-between">
                <Link href="/services" onClick={closeNavigation} data-current={active("/services")} className={`${styles.menuLink} flex-1 font-medium text-white`}>Services</Link>
                <button ref={element => { mobileToggles.current.services = element; }} type="button"
                  onClick={() => setMobileSection(current => current === "services" ? null : "services")}
                  aria-label={`${mobileSection === "services" ? "Close" : "Show"} service links`} aria-expanded={mobileSection === "services"} aria-controls="mobile-service-links" className={styles.toggle}>
                  <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${mobileSection === "services" ? "rotate-180" : ""}`} />
                </button>
              </div>
              <ul id="mobile-service-links" hidden={mobileSection !== "services"} className={styles.mobilePanel}>{navigationLinks(services)}</ul>
            </div>
            <div className={styles.mobileGroup}>
              <button ref={element => { mobileToggles.current.about = element; }} type="button"
                onClick={() => setMobileSection(current => current === "about" ? null : "about")}
                aria-expanded={mobileSection === "about"} aria-controls="mobile-about-links" data-current={active("/about")}
                className={`${styles.menuLink} w-full justify-between font-medium text-white`}>
                About <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${mobileSection === "about" ? "rotate-180" : ""}`} />
              </button>
              <ul id="mobile-about-links" hidden={mobileSection !== "about"} className={styles.mobilePanel}>{navigationLinks(about)}</ul>
            </div>
            <Link href={counsel} onClick={closeNavigation} data-current={active(counsel)} className={styles.menuLink}>Outside General Counsel</Link>
            <Link href="/insights" onClick={closeNavigation} data-current={active("/insights")} className={`${styles.menuLink} text-neutral-300`}>Insights & guides</Link>
            <Link href="/glossary" onClick={closeNavigation} data-current={active("/glossary")} className={`${styles.menuLink} text-neutral-300`}>Business law glossary</Link>
            {process.env.NEXT_PUBLIC_FAQ_ENABLED === "true" && <Link href="/faq" onClick={closeNavigation} data-current={active("/faq")} className={`${styles.menuLink} text-neutral-300`}>Small business FAQ</Link>}
            <Link href={contactHref} onClick={closeNavigation} data-current={active("/consultation")} className={`${styles.menuLink} text-neutral-300`}>Contact</Link>
          </nav>
          <Link href={bookingHref} onClick={closeNavigation} className={`${styles.cta} mt-4 w-full`}>Schedule a free consultation</Link>
          <p className="mt-4 text-center text-sm leading-6 text-neutral-400">Business counsel for Frisco & North Texas.</p>
        </div>
      </div>
    </header>
  );
}

export function Header() {
  const pathname = usePathname();
  // Route changes remount the disclosures in their closed state.
  return <HeaderContent key={pathname} pathname={pathname} />;
}
