"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect, useState } from "react";
import { trackBooking, trackEvent } from "@/lib/analytics";

export default function BookingCalendar({ name, email, namespace = "legal-consultation" }: { name: string; email: string; namespace?: string }) {
  const inlineArticle = namespace !== "legal-consultation";
  const theme = inlineArticle ? "dark" : "light";
  const [ready, setReady] = useState(false);
  const [slow, setSlow] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;
    const reported = new Set<string>();
    const report = (event: "calendar_slow" | "calendar_ready" | "calendar_error") => {
      if (cancelled || reported.has(event)) return;
      reported.add(event);
      trackEvent(event, "schedule");
    };
    const timer = window.setTimeout(() => {
      if (!cancelled) setSlow(true);
      report("calendar_slow");
    }, 7000);
    void (async () => {
      try {
        const cal = await getCalApi({ namespace });
        if (cancelled) return;
        const onReady = () => {
          window.clearTimeout(timer);
          if (!cancelled) { setReady(true); setSlow(false); report("calendar_ready"); }
        };
        const onFailed = () => {
          window.clearTimeout(timer);
          if (!cancelled) { setUnavailable(true); report("calendar_error"); }
        };
        const onBooking = (event: CustomEvent<{ data: { uid?: string; status?: string } }>) => {
          if (!cancelled) trackBooking(event.detail?.data);
        };
        cal("on", { action: "linkReady", callback: onReady });
        cal("on", { action: "linkFailed", callback: onFailed });
        cal("on", { action: "bookingSuccessfulV2", callback: onBooking });
        unsubscribe = () => {
          cal("off", { action: "linkReady", callback: onReady });
          cal("off", { action: "linkFailed", callback: onFailed });
          cal("off", { action: "bookingSuccessfulV2", callback: onBooking });
        };
        cal("ui", {
          theme,
          cssVarsPerTheme: { light: { "cal-brand": "#9C4313" }, dark: { "cal-brand": "#B65E2E" } },
          hideEventTypeDetails: true,
          layout: "month_view",
        });
      } catch {
        window.clearTimeout(timer);
        if (!cancelled) { setUnavailable(true); report("calendar_error"); }
      }
    })();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      unsubscribe?.();
    };
  }, [namespace, theme]);

  if (unavailable) {
    return <div role="status" className="calendar-status">The embedded calendar is unavailable. {namespace === "legal-consultation" ? "Please use the direct calendar link above, email Vertalis, or switch to “Send a message.”" : "Please use the direct calendar link above or send a message."}</div>;
  }

  return (
    <div>
      {slow && !ready && <p role="status" className="calendar-status">The calendar is taking longer to load. Try opening it in a new tab above or send a message instead.</p>}
      <div className="calendar-frame relative overflow-hidden bg-white" data-loading={!ready} aria-label="Consultation booking calendar">
        {!ready && !slow && <p role="status" className="pointer-events-none absolute inset-x-4 top-10 text-center text-base text-neutral-700">Loading available times…</p>}
        <Cal namespace={namespace} calLink="vertalislc/legal-consultation"
          style={{ width: "100%", ...(inlineArticle ? { height: "auto" } : { height: "760px", overflow: "auto" }) }}
          config={{ layout: "month_view", useSlotsViewOnSmallScreen: "true", theme, ...(name ? { name } : {}), ...(email ? { email } : {}) }} />
      </div>
    </div>
  );
}
