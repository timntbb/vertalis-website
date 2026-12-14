"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { CalendarDays, ChevronDown, MessageSquare } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { siteInfo } from "@/lib/site";

const bookingLink = "https://cal.com/vertalislc/legal-consultation";
const BookingCalendar = dynamic(() => import("./BookingCalendar"), {
  ssr: false,
  loading: () => <div className="flex min-h-80 items-center justify-center rounded-2xl border border-white/10 bg-[#101115]"><p role="status" className="text-base text-neutral-300">Loading available times…</p></div>,
});

type ConsultationView = "message" | "schedule";
type FormState = {
  name: string; email: string; phone: string; company: string;
  companyWebsite: string; matterType: string; details: string; website: string;
};
const initialForm: FormState = {
  name: "", email: "", phone: "", company: "", companyWebsite: "", matterType: "", details: "", website: "",
};

const inputClass = "mt-2 w-full rounded-xl border border-white/20 bg-[#0c0d11] px-4 py-3.5 text-base text-white outline-none transition-colors placeholder:text-neutral-500 focus:border-[#efb184] focus:ring-1 focus:ring-[#efb184] disabled:opacity-60";
const labelClass = "block text-sm font-medium leading-6 text-neutral-200";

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
      setError("We couldn’t confirm delivery. Your entries are still here. Please try again, email Tim, or open the booking calendar below.");
    } finally {
      sending.current = false;
      setSubmitting(false);
    }
  };

  return (
    <section className="py-9 md:py-12" aria-label="Contact Vertalis">
      <div className="site-container">
        <div role="group" aria-label="Choose how to connect" className="grid max-w-3xl gap-3 sm:grid-cols-2">
          <button ref={element => { modeButtons.current.schedule = element; }} type="button" aria-pressed={view === "schedule"} aria-controls="consultation-panel" onClick={() => chooseView("schedule")}
            className={`${view === "schedule" ? "button-primary" : "button-secondary"} min-h-14`}>
            <CalendarDays aria-hidden="true" className="h-5 w-5 shrink-0" /> Schedule a free consultation
          </button>
          <button ref={element => { modeButtons.current.message = element; }} type="button" aria-pressed={view === "message"} aria-controls="consultation-panel" onClick={() => chooseView("message")}
            className={`${view === "message" ? "button-primary" : "button-secondary"} min-h-14`}>
            <MessageSquare aria-hidden="true" className="h-5 w-5 shrink-0" /> Send a message
          </button>
        </div>

        <p id="consultation-notice" className="mt-6 max-w-4xl border-l-2 border-[#c06020]/60 pl-4 text-sm leading-6 text-neutral-300">
          Please keep your inquiry general and do not include confidential or sensitive information. Contacting Vertalis or booking a consultation does not create an attorney-client relationship. <Link href="/terms-of-use" className="text-[#efb184] underline underline-offset-4">Privacy & terms</Link>.
        </p>

        <div id="consultation-panel" className="mt-8" aria-describedby="consultation-notice">
          {view === "message" ? (
            <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-12">
              <form onSubmit={send} aria-labelledby="message-heading" aria-busy={submitting}
                className="rounded-2xl border border-white/[0.12] bg-[#111216] p-5 md:p-8">
                <h2 id="message-heading" className="text-2xl font-semibold tracking-tight text-white">Send a short message</h2>
                <p className="mt-2 text-base leading-7 text-neutral-300">A few details are enough to start. The three fields below are required.</p>
                <fieldset disabled={submitting} className="mt-7">
                  <legend className="sr-only">Your contact information and message</legend>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className={labelClass}>Full name <span className="font-normal text-neutral-400">(required)</span>
                      <input className={inputClass} name="name" value={form.name} onChange={update} autoComplete="name" maxLength={120} required />
                    </label>
                    <label className={labelClass}>Email <span className="font-normal text-neutral-400">(required)</span>
                      <input className={inputClass} name="email" type="email" value={form.email} onChange={update} autoComplete="email" maxLength={254} required />
                    </label>
                    <label className={`${labelClass} sm:col-span-2`}>What would you like to discuss? <span className="font-normal text-neutral-400">(required)</span>
                      <textarea className={`${inputClass} min-h-40 resize-y`} name="details" value={form.details} onChange={update} maxLength={4000} placeholder="A brief, general description of the issue or decision." required />
                    </label>
                  </div>

                  <details className="group mt-6 rounded-xl border border-white/[0.12]">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-sm font-medium text-neutral-200 [&::-webkit-details-marker]:hidden">
                      Add company details <span className="ml-auto font-normal text-neutral-400">Optional</span>
                      <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="grid gap-5 border-t border-white/10 p-4 sm:grid-cols-2">
                      <label className={labelClass}>Company name <span className="font-normal text-neutral-400">(optional)</span>
                        <input className={inputClass} name="company" value={form.company} onChange={update} autoComplete="organization" maxLength={160} />
                      </label>
                      <label className={labelClass}>Phone <span className="font-normal text-neutral-400">(optional)</span>
                        <input className={inputClass} name="phone" type="tel" value={form.phone} onChange={update} autoComplete="tel" maxLength={40} />
                      </label>
                      <label className={`${labelClass} sm:col-span-2`}>Company website <span className="font-normal text-neutral-400">(optional)</span>
                        <input className={inputClass} name="companyWebsite" type="url" value={form.companyWebsite} onChange={update} autoComplete="url" maxLength={500} placeholder="https://yourcompany.com" />
                      </label>
                      <label className={`${labelClass} sm:col-span-2`}>General matter type <span className="font-normal text-neutral-400">(optional)</span>
                        <select className={inputClass} name="matterType" value={form.matterType} onChange={update}>
                          <option value="">Select a matter type</option>
                          {["Company & Ownership", "Contracts & Transactions", "People & Operations", "Growth & Capital", "Business Disputes", "Ongoing / Outside General Counsel", "Other"].map(option => <option key={option}>{option}</option>)}
                        </select>
                      </label>
                    </div>
                  </details>
                  <div hidden aria-hidden="true"><label>Website<input name="website" value={form.website} onChange={update} tabIndex={-1} autoComplete="off" /></label></div>
                </fieldset>

                {error && <p role="alert" className="mt-5 rounded-xl border border-red-300/25 bg-red-300/[0.06] px-4 py-3 text-sm leading-6 text-red-200">{error}</p>}
                {submitted && <p role="status" className="mt-5 rounded-xl border border-[#c06020]/40 bg-[#c06020]/10 px-4 py-3 text-base leading-7 text-[#efb184]">Your message has been sent to Vertalis. Thank you for getting in touch.</p>}
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button type="submit" disabled={submitting || submitted} className="button-primary">
                    {submitting ? "Sending…" : submitted ? "Message sent" : "Send message"}
                  </button>
                  {submitting && <span role="status" className="text-sm text-neutral-300">Please wait while your message is sent.</span>}
                </div>
                <p className="mt-5 text-sm leading-6 text-neutral-400">Prefer email? <a href={`mailto:${siteInfo.email}`} className="text-[#efb184] underline underline-offset-4">{siteInfo.email}</a> · <a href={bookingLink} target="_blank" rel="noopener noreferrer" className="text-[#efb184] underline underline-offset-4">Open the booking calendar</a></p>
              </form>

              <aside className="self-start border-t border-white/15 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-2" aria-label="Other ways to connect">
                <p className="eyebrow">A conversation first</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white">Prefer to talk it through?</h2>
                <p className="mt-4 text-base leading-8 text-neutral-300">Use the calendar to choose an available time for a free consultation. You do not need to send this form first.</p>
                <button type="button" onClick={() => chooseView("schedule", true)} className="button-secondary mt-6">View available times</button>
                <p className="mt-6 text-sm leading-7 text-neutral-400">For business contracts, ownership, people, growth, and commercial disputes across Frisco and North Texas.</p>
              </aside>
            </div>
          ) : (
            <div aria-labelledby="schedule-heading">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 id="schedule-heading" className="text-2xl font-semibold tracking-tight text-white">Choose a time that works for you.</h2>
                  <p className="mt-2 text-base leading-7 text-neutral-300">Select an available date and time in the calendar below.</p>
                </div>
                <a href={bookingLink} target="_blank" rel="noopener noreferrer" className="text-link inline-flex min-h-11 shrink-0 items-center"
                  onClick={() => trackEvent("consultation_click", { source: "consultation" })}>Open calendar in a new tab</a>
              </div>
              <BookingCalendar name={form.name.trim()} email={form.email.trim()} />
              <p className="mt-5 text-base leading-7 text-neutral-300">Having trouble finding a time? <a href={`mailto:${siteInfo.email}`} className="text-link">Email Tim</a> or <button type="button" onClick={() => chooseView("message", true)} className="inline-flex min-h-11 items-center text-[#efb184] underline underline-offset-4">send a message</button>.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
