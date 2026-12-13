"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect, useState } from "react";
import { trackBooking } from "@/lib/analytics";

export default function BookingCalendar({ name, email }: { name: string; email: string }) {
  const [ready, setReady] = useState(false);
  const [slow, setSlow] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;
    const timer = window.setTimeout(() => { if (!cancelled) setSlow(true); }, 12000);
    void (async () => {
      try {
        const cal = await getCalApi({ namespace: "legal-consultation" });
        if (cancelled) return;
        const onReady = () => {
          window.clearTimeout(timer);
          if (!cancelled) { setReady(true); setSlow(false); }
        };
        const onFailed = () => {
          window.clearTimeout(timer);
          if (!cancelled) setUnavailable(true);
        };
        const onBooking = (event: CustomEvent<{ data: { uid?: string; status?: string } }>) => {
          trackBooking(event.detail.data);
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
          theme: "dark",
          cssVarsPerTheme: { light: { "cal-brand": "#B65E2E" }, dark: { "cal-brand": "#B65E2E" } },
          hideEventTypeDetails: true,
          layout: "month_view",
        });
      } catch {
        window.clearTimeout(timer);
        if (!cancelled) setUnavailable(true);
      }
    })();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      unsubscribe?.();
    };
  }, []);

  if (unavailable) {
    return <div role="status" className="rounded-2xl border border-white/15 bg-[#111216] p-6 text-base leading-8 text-neutral-300">The embedded calendar is unavailable. Please use the direct calendar link above, email Tim, or switch to “Send a message.”</div>;
  }

  return (
    <div>
      {slow && !ready && <p role="status" className="mb-4 rounded-xl border border-[#c06020]/35 bg-[#c06020]/10 px-4 py-3 text-sm leading-6 text-neutral-200">The calendar is taking longer to load. You can use the direct calendar link above or send a message instead.</p>}
      <div className="relative min-h-[760px] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0b0b0d]" aria-label="Consultation booking calendar">
        {!ready && <p role="status" className="pointer-events-none absolute inset-x-4 top-10 text-center text-base text-neutral-300">Loading available times…</p>}
        <Cal namespace="legal-consultation" calLink="vertalislc/legal-consultation"
          style={{ width: "100%", height: "760px", overflow: "auto" }}
          config={{ layout: "month_view", useSlotsViewOnSmallScreen: "true", theme: "dark", ...(name ? { name } : {}), ...(email ? { email } : {}) }} />
      </div>
    </div>
  );
}
