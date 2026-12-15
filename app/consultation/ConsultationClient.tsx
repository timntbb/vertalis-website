"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRight, CalendarDays, ChevronDown, MessageSquare } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { siteInfo } from "@/lib/site";

const bookingLink = "https://cal.com/vertalislc/legal-consultation";
const BookingCalendar = dynamic(() => import("./BookingCalendar"), {
  ssr: false,
  loading: () => <p role="status" className="calendar-status">Loading available times…</p>,
});

type ConsultationView = "message" | "schedule";
type FormState = {
  name: string; email: string; phone: string; company: string;
  companyWebsite: string; matterType: string; details: string; website: string;
};
const initialForm: FormState = {
  name: "", email: "", phone: "", company: "", companyWebsite: "", matterType: "", details: "", website: "",
};

export default function ConsultationClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const view: ConsultationView = searchParams.get("view") === "message" ? "message" : "schedule";
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const sending = useRef(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const modeButtons = useRef<Record<ConsultationView, HTMLButtonElement | null>>({ message: null, schedule: null });
  const pendingModeFocus = useRef<ConsultationView | null>(null);

  useEffect(() => {
    // Only a control inside a disappearing panel requests this focus transfer.
    if (pendingModeFocus.current !== view) return;
    pendingModeFocus.current = null;
    modeButtons.current[view]?.focus();
  }, [view]);

  const chooseView = (nextView: ConsultationView, focusSelectedMode = false) => {
    pendingModeFocus.current = focusSelectedMode ? nextView : null;
    const params = new URLSearchParams(searchParams.toString());
    params.set("view", nextView);
    router.replace(`/consultation?${params.toString()}`, { scroll: false });
    if (nextView === "schedule" && view !== "schedule") {
      trackEvent("consultation_click", { source: "consultation" });
    }
  };

  const update = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(previous => ({ ...previous, [event.target.name]: event.target.value }));
    setError("");
    setSubmitted(false);
  };

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending.current || submitted) return;
    setError("");
    if (!form.name.trim() || !form.email.trim() || !form.details.trim()) {
      setError("Please enter your name, email, and a brief message.");
      return;
    }
    sending.current = true;
    setSubmitting(true);
    try {
      const message = [
        form.phone.trim() ? `Phone: ${form.phone.trim()}` : "",
        form.matterType ? `Matter type: ${form.matterType}` : "",
        form.companyWebsite.trim() ? `Company website: ${form.companyWebsite.trim()}` : "",
        `Message:\n${form.details.trim()}`,
      ].filter(Boolean).join("\n\n");
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name.trim(), email: form.email.trim(), company: form.company.trim(), message, website: form.website }),
      });
      const data = await response.json();
      if (!response.ok || data.success !== true) throw new Error("Delivery was not confirmed.");
      setSubmitted(true);
      if (!form.website) trackEvent("generate_lead", { source: "consultation", method: "contact_form" });
    } catch {
      setError("We couldn’t confirm delivery. Your entries are still here. Please try again or use the email or calendar link below.");
    } finally {
      sending.current = false;
      setSubmitting(false);
    }
  };

  const notice = (
    <p id="consultation-notice">
      Please omit confidential or sensitive details. A message or booking does not create an attorney-client relationship.{" "}
      <Link href="/terms-of-use">Privacy &amp; terms</Link>
    </p>
  );

  return (
    <section className="contact-desk" aria-label="Contact Vertalis">
      <div className="contact-options" role="group" aria-label="Choose how to connect">
        <button ref={element => { modeButtons.current.message = element; }} type="button" aria-pressed={view === "message"} aria-controls="consultation-panel" onClick={() => chooseView("message")}>
          <MessageSquare aria-hidden="true" size={20} /> Send a message
        </button>
        <button ref={element => { modeButtons.current.schedule = element; }} type="button" aria-pressed={view === "schedule"} aria-controls="consultation-panel" onClick={() => chooseView("schedule")}>
          <CalendarDays aria-hidden="true" size={20} /> Schedule a free consultation
        </button>
      </div>
      <div id="consultation-panel">
        {view === "message" ? (
          <form onSubmit={send} aria-labelledby="message-heading" aria-busy={submitting} className="contact-message">
            <h2 id="message-heading" className="sr-only">Send a message to Tim Nichols</h2>
            <fieldset disabled={submitting}>
              <legend className="sr-only">Your contact information and message</legend>
              <div className="contact-fields">
                <label className="contact-label">Full name
                  <input name="name" value={form.name} onChange={update} autoComplete="name" maxLength={120} required />
                </label>
                <label className="contact-label">Email
                  <input name="email" type="email" value={form.email} onChange={update} autoComplete="email" maxLength={254} required />
                </label>
                <label className="contact-label contact-wide">Your message
                  <textarea rows={3} aria-describedby="consultation-notice" name="details" value={form.details} onChange={update} maxLength={4000} placeholder="What’s happening, and is there a deadline?" required />
                </label>
              </div>

              <details className="contact-extra">
                <summary className="extra-trigger">
                  Phone &amp; company details <span className="contact-hint">(optional)</span>
                  <ChevronDown aria-hidden="true" size={17} />
                </summary>
                <div className="contact-fields">
                  <label className="contact-label">Company name <span className="contact-hint">(optional)</span>
                    <input name="company" value={form.company} onChange={update} autoComplete="organization" maxLength={160} />
                  </label>
                  <label className="contact-label">Phone <span className="contact-hint">(optional)</span>
                    <input name="phone" type="tel" value={form.phone} onChange={update} autoComplete="tel" maxLength={40} />
                  </label>
                  <label className="contact-label contact-wide">Company website <span className="contact-hint">(optional)</span>
                    <input name="companyWebsite" type="url" onInvalid={event => { const extra = event.currentTarget.closest("details"); if (extra) extra.open = true; }} value={form.companyWebsite} onChange={update} autoComplete="url" maxLength={500} placeholder="https://yourcompany.com" />
                  </label>
                  <label className="contact-label contact-wide">General matter type <span className="contact-hint">(optional)</span>
                    <select name="matterType" value={form.matterType} onChange={update}>
                      <option value="">Select a matter type</option>
                      {["Company & Ownership", "Contracts & Transactions", "People & Operations", "Growth & Capital", "Business Disputes", "Ongoing / Outside General Counsel", "Other"].map(option => <option key={option}>{option}</option>)}
                    </select>
                  </label>
                </div>
              </details>
              <div hidden aria-hidden="true"><label>Website<input name="website" value={form.website} onChange={update} tabIndex={-1} autoComplete="off" /></label></div>
            </fieldset>
            {notice}
            {error && <p role="alert" className="contact-error">{error} <a href={`mailto:${siteInfo.email}`}>Email Tim</a> · <a href={bookingLink} target="_blank" rel="noopener noreferrer">Open the booking calendar</a></p>}
            {submitted && <p role="status" className="contact-success">Your message has been sent to Vertalis. Thank you for getting in touch.</p>}
            <div className="contact-submit">
              <button type="submit" disabled={submitting || submitted} className="button-primary">
                {submitting ? "Sending…" : submitted ? "Message sent" : "Send message"}
              </button>
              {submitting && <span role="status">Please wait while your message is sent.</span>}
              {!submitting && !submitted && <p>Prefer a call? <button type="button" onClick={() => chooseView("schedule", true)}>View available times</button></p>}
            </div>
          </form>
        ) : (
          <section className="contact-schedule" aria-labelledby="schedule-heading">
            <div className="schedule-intro">
              <div>
                <h2 id="schedule-heading">Choose a time with Tim</h2>
                <p>Book directly to discuss your goals and deadlines. If Vertalis can help, you’ll discuss scope and fees before work begins.</p>
              </div>
              <a href={bookingLink} target="_blank" rel="noopener noreferrer"
                onClick={() => trackEvent("consultation_click", { source: "consultation" })}>Open calendar in a new tab <ArrowUpRight aria-hidden="true" size={17} /></a>
            </div>
            {notice}
            <BookingCalendar name={form.name.trim()} email={form.email.trim()} />
            <p className="calendar-help">If you can’t find a time, <button type="button" onClick={() => chooseView("message", true)}>send a message</button>.</p>
          </section>
        )}
      </div>
    </section>
  );
}
