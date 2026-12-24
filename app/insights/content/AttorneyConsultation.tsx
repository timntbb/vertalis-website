"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { trackAttorneyCard } from "@/lib/analytics";
import { consultationScope } from "@/lib/consultation-scope";
import styles from "./AttorneyConsultation.module.css";

const Calendar = dynamic(() => import("../../consultation/BookingCalendar"), {
  ssr: false,
  loading: () => <div role="status">Loading available times…</div>,
});

type Props = {
  topic: "veterans" | "package" | "launch" | "marketplace" | "online-terms" | "privacy" | "api" | "lease" | "llc" | "software" | "sow" | "partnership" | "withdrawal" | "lockout" | "removal" | "hiring" | "classification" | "faq-final-pay" | "gc-service" | "gc-insight";
  heading: string;
  description: string;
};

export default function AttorneyConsultation({ topic, heading, description }: Props) {
  const id = topic + "-consultation";
  const label = topic + "-question";
  const [activated, setActivated] = useState(false);

  return (
    <aside data-attorney-card="" id={id} aria-labelledby={label} data-markdown="omit" className={styles.card}>
      <Link href="/about/tim-nichols" className={styles.bio}>
        <Image src="/about/tim-nichols/tim-headshot.jpg" alt="" width={72} height={72} />
        <span><strong>Tim Nichols</strong><span>Texas Business Attorney</span></span>
      </Link>
      <h3 id={label}>{heading}</h3>
      <p>{description}</p>
      <details onToggle={event => {
        const panel = event.currentTarget;
        if (!panel.open) return;
        setActivated(true);
        trackAttorneyCard();
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        panel.scrollIntoView({ block: "start", behavior: reduced ? "instant" : "smooth" });
      }}>
        <summary className="button-primary">
          <span className={styles.show}>Schedule a Free Consultation</span>
          <span className={styles.hide}>Hide calendar</span>
          <ChevronDown aria-hidden="true" size={18} />
        </summary>
        <div className={styles.panel}>
          <div className={styles.links}>
            <strong>Choose a time with Tim</strong>
            <a href="https://cal.com/vertalislc/legal-consultation" target="_blank" rel="noopener noreferrer">Open calendar in a new tab <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          {(topic === "faq-final-pay" || topic.startsWith("gc-")) && <p>{consultationScope}</p>}
          <p>Please omit confidential details. Booking does not create an attorney-client relationship.</p>
          {activated && <Calendar name="" email="" namespace={id} />}
          <Link className={styles.message} href="/consultation?view=message">Send a message instead</Link>
        </div>
      </details>
    </aside>
  );
}
