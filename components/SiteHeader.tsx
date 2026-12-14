"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import VertalisWord from "./VertalisWord";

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
] as const;

type Disclosure = "services" | "about" | "resources";
type NavigationItems = ReadonlyArray<readonly [string, string]>;
const contactHref = "/consultation?view=message";
const bookingHref = "/consultation?view=schedule";

const navLinkClass = "inline-flex min-h-11 items-center rounded-md px-2.5 text-sm font-medium transition-colors hover:text-[#e88d47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e88d47]";
const submenuLinkClass = "flex min-h-11 items-center rounded-md px-3.5 py-2.5 text-sm leading-6 transition-colors hover:bg-white/[0.06] hover:text-[#e88d47] focus-visible:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-[#e88d47]";
const toggleClass = "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-neutral-300 transition-colors hover:bg-white/[0.06] hover:text-[#e88d47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e88d47]";

function HeaderContent({ pathname }: { pathname: string }) {
  const [desktopOpen, setDesktopOpen] = useState<Disclosure | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<"services" | "about" | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const mobileNavigation = useRef<HTMLDivElement>(null);
  const desktopNavigation = useRef<HTMLElement>(null);
  const desktopBooking = useRef<HTMLDivElement>(null);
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
      } else if (desktopNavigation.current?.contains(focused) || desktopBooking.current?.contains(focused)) {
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

  function navigationLinks(items: NavigationItems, mobile = false) {
    return items.map(([label, href]) => (
      <li key={href}>
        <Link href={href} onClick={closeNavigation} aria-current={pathname === href ? "page" : undefined}
          className={`${submenuLinkClass} ${active(href) ? "bg-white/[0.05] text-[#e88d47]" : "text-neutral-300"} ${mobile ? "pl-5" : ""}`}>
          {label}
        </Link>
      </li>
    ));
  }

  function desktopDisclosure(id: Disclosure, label: string, items: NavigationItems, href?: string): ReactNode {
    const expanded = desktopOpen === id;
    const selected = href ? active(href) : pathname.startsWith("/about/");
    return (
      <div className="relative"
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setDesktopOpen(current => current === id ? null : current);
          }
        }}>
        <div className="flex items-center">
          {href && <Link href={href} onClick={closeNavigation} aria-current={pathname === href ? "page" : undefined}
            className={`${navLinkClass} pr-0.5 ${selected ? "text-[#e88d47]" : "text-neutral-200"}`}>{label}</Link>}
          <button type="button" ref={element => { desktopToggles.current[id] = element; }}
            onClick={() => setDesktopOpen(expanded ? null : id)}
            aria-label={href ? `${expanded ? "Close" : "Show"} ${id === "resources" ? "resource" : "service"} links` : undefined}
            aria-expanded={expanded} aria-controls={`desktop-${id}-links`}
            className={href ? toggleClass : `${navLinkClass} gap-2 ${selected || expanded ? "text-[#e88d47]" : "text-neutral-200"}`}>
            {!href && label}
            <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
        </div>
        <div id={`desktop-${id}-links`} hidden={!expanded} className="absolute left-0 top-full z-50 w-[290px] pt-3">
          <ul className="max-h-[calc(100dvh-120px)] overflow-y-auto overscroll-contain rounded-md border border-white/[0.13] bg-[#111115] p-2 shadow-[0_18px_50px_rgba(0,0,0,0.45)]" aria-label={`${label} links`}>
            {navigationLinks(items)}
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
      className="site-header fixed inset-x-0 top-0 z-50 h-[76px] border-b border-white/[0.09] bg-[#0a0a0c]/95 shadow-[0_4px_24px_rgba(0,0,0,0.18)] backdrop-blur-md lg:h-[84px]">
      <div className="site-container flex h-full items-center justify-between gap-4">
        <Link href="/" onClick={closeNavigation} aria-label="Vertalis Legal Counsel home"
          className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e88d47] lg:gap-3">
          <Image src="/logo.png" alt="" width={58} height={58} priority sizes="58px"
            className="h-[50px] w-[50px] object-contain lg:h-[58px] lg:w-[58px]" />
          <div className="leading-tight">
            <VertalisWord className="text-[1.55rem] font-semibold tracking-tight lg:text-[1.65rem]" />
            <p className="mt-0.5 text-xs leading-5 tracking-[0.015em] text-neutral-300 lg:text-[0.8125rem]">Legal Counsel, PLLC</p>
          </div>
        </Link>

        <nav ref={desktopNavigation} aria-label="Main navigation" className="ml-auto hidden items-center gap-1 lg:flex xl:gap-2">
          {desktopDisclosure("services", "Services", services, "/services")}
          {desktopDisclosure("about", "About", about)}
          {desktopDisclosure("resources", "Insights", resources, "/insights")}
          <Link href={contactHref} onClick={closeNavigation} className={`${navLinkClass} text-neutral-200`}>Contact</Link>
        </nav>
        <div ref={desktopBooking} className="hidden shrink-0 lg:block">
          <Link href={bookingHref} onClick={closeNavigation} className="button-primary header-booking px-5 text-sm">
            Book a consultation <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <button ref={mobileToggle} type="button" onClick={() => {
          setMobileOpen(open => !open);
          setMobileSection(null);
          setDesktopOpen(null);
        }} aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} aria-controls="mobile-navigation"
          className={`${toggleClass} border border-white/15 lg:hidden`}>
          {mobileOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </div>

      <div ref={mobileNavigation} id="mobile-navigation" hidden={!mobileOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-76px)] overflow-y-auto overscroll-contain border-b border-white/15 bg-[#0d0d11] shadow-[0_20px_40px_rgba(0,0,0,0.3)] lg:hidden">
        <div className="site-container py-5">
          <nav aria-label="Mobile navigation">
            <Link href="/" onClick={closeNavigation} className={`${submenuLinkClass} text-neutral-300`}>Home</Link>
            <div className="my-1 rounded-md border border-white/10">
              <div className="flex items-center justify-between">
                <Link href="/services" onClick={closeNavigation} className={`${submenuLinkClass} flex-1 font-medium text-white`}>Services</Link>
                <button ref={element => { mobileToggles.current.services = element; }} type="button"
                  onClick={() => setMobileSection(current => current === "services" ? null : "services")}
                  aria-label={`${mobileSection === "services" ? "Close" : "Show"} service links`} aria-expanded={mobileSection === "services"} aria-controls="mobile-service-links" className={toggleClass}>
                  <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${mobileSection === "services" ? "rotate-180" : ""}`} />
                </button>
              </div>
              <ul id="mobile-service-links" hidden={mobileSection !== "services"} className="border-t border-white/[0.07] p-1.5">{navigationLinks(services, true)}</ul>
            </div>
            <div className="my-1 rounded-md border border-white/10">
              <button ref={element => { mobileToggles.current.about = element; }} type="button"
                onClick={() => setMobileSection(current => current === "about" ? null : "about")}
                aria-expanded={mobileSection === "about"} aria-controls="mobile-about-links"
                className={`${submenuLinkClass} w-full justify-between font-medium text-white`}>
                About <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${mobileSection === "about" ? "rotate-180" : ""}`} />
              </button>
              <ul id="mobile-about-links" hidden={mobileSection !== "about"} className="border-t border-white/[0.07] p-1.5">{navigationLinks(about, true)}</ul>
            </div>
            <Link href="/insights" onClick={closeNavigation} className={`${submenuLinkClass} text-neutral-300`}>Insights & guides</Link>
            <Link href="/glossary" onClick={closeNavigation} className={`${submenuLinkClass} text-neutral-300`}>Business law glossary</Link>
            <Link href={contactHref} onClick={closeNavigation} className={`${submenuLinkClass} text-neutral-300`}>Contact</Link>
          </nav>
          <Link href={bookingHref} onClick={closeNavigation} className="button-primary mt-4 w-full">Schedule a free consultation</Link>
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
