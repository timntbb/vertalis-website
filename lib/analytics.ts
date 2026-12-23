import contentIds from "./content-ids.json";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

type Mode = "schedule" | "message";
const places = ["attorney_card", "navigation", "footer", "reading_rail", "article", "contact_box", "service_detail", "content", "direct", "unknown"] as const;
type Place = typeof places[number];
type Context = { question_id?: string; landing_id: string; origin_id: string; cta_location: Place; at: number };
const paths = new Map<string, string>(Object.entries(contentIds));
const validIds = new Set(paths.values());
const key = "vertalis:consultation:v2";
const ttl = 30 * 60 * 1000;
let context: Context | undefined;
let enabled = false;

function page() {
  return paths.get(window.location.pathname) ?? "unknown";
}

// Resolve a known section on the current page. Never store or transmit the hash.
function faqOrigin() {
  if (!window.location.pathname.startsWith("/faq/")) return undefined;
  const anchor = window.location.hash.slice(1);
  if (!/^[a-z0-9-]+$/.test(anchor)) return undefined;
  const id = document.getElementById?.(anchor)?.dataset.questionId;
  return id && /^Q[0-9]{3,6}$/.test(id) ? id : undefined;
}

function fresh(): Context {
  const id = page();
  return { landing_id: id, origin_id: "unknown", cta_location: id === contentIds["/consultation"] ? "direct" : "unknown", at: Date.now() };
}

function remember(next: Context) {
  context = next;
  try {
    window.sessionStorage.setItem(key, JSON.stringify(next));
  } catch {
    // Memory still works on client navigation when storage is blocked.
  }
}

function current() {
  if (!context || context.at > Date.now() || Date.now() - context.at >= ttl) return fresh();
  return context;
}

// Called once by the production layout. A fresh external or direct visit starts over.
export function startAnalytics() {
  enabled = true;
  if (context) return;
  let next = fresh();
  try {
    const nav = window.performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const sameSite = document.referrer && new URL(document.referrer).origin === window.location.origin;
    if (sameSite || nav?.type === "reload" || nav?.type === "back_forward") {
      const saved = JSON.parse(window.sessionStorage.getItem(key) ?? "null");
      if (saved && Number.isFinite(saved.at) && saved.at <= Date.now() && Date.now() - saved.at < ttl) {
        next.landing_id = validIds.has(saved.landing_id) ? saved.landing_id : "unknown";
        if (page() === contentIds["/consultation"]) {
          if (typeof saved.question_id === "string" && /^Q[0-9]{3,6}$/.test(saved.question_id)) {
            next.question_id = saved.question_id;
          }
          next.origin_id = validIds.has(saved.origin_id) ? saved.origin_id : "unknown";
          next.cta_location = places.includes(saved.cta_location) ? saved.cta_location : "unknown";
        }
      }
    }
  } catch {
    // Invalid storage and unsupported navigation APIs cannot block the site.
  }
  remember(next);
}

const actions = {
  flat_fee_home_click: {},
  flat_review_click: {}, flat_drafting_click: {}, flat_llc_click: {}, flat_lease_click: {}, flat_website_click: {},
  review_check_start: {}, review_check_complete: {},
  lease_check_start: {}, lease_check_complete: {},
  lease_calc_start: {}, lease_calc_complete: {},
  website_check_start: {}, website_check_complete: {},
  llc_check_start: {}, llc_check_complete: {},
  contract_check_start: {},
  contract_check_complete: {},
  counsel_assessment: {},
  counsel_comparison: {},
  counsel_print: {},
  consultation_click: {},
  consultation_mode_change: {},
  calendar_external: { method: "cal_external" },
  calendar_ready: { method: "cal_embed" },
  calendar_slow: { method: "cal_embed" },
  calendar_error: { method: "cal_embed" },
  generate_lead: { method: "contact_form" },
  booking_requested: { method: "cal_embed" },
  booking_confirmed: { method: "cal_embed" },
};

// Rebuild every payload from fixed labels. Never forward event objects, form fields or booking IDs.
export function trackEvent(name: keyof typeof actions, mode?: Mode) {
  if (!enabled || typeof window === "undefined" || !Object.prototype.hasOwnProperty.call(actions, name)) return;
  try {
    const { landing_id, origin_id, cta_location, question_id } = current();
    remember({ landing_id, origin_id, cta_location, question_id, at: Date.now() });
    const params = {
      tracking_version: "v2", landing_id, origin_id, cta_location,
      ...(question_id ? { question_id } : {}),
      ...actions[name],
      ...(mode === "schedule" || mode === "message" ? { destination_mode: mode } : {}),
      // Do not include arbitrary query values or fragments on these custom events.
      page_location: window.location.origin + (paths.has(window.location.pathname) ? window.location.pathname : "/"),
    };
    if (window.gtag) window.gtag("event", name, params);
    else {
      window.dataLayer ??= [];
      // The Google tag queue expects an arguments object.
      const queue = window.dataLayer;
      const enqueue = function (...args: unknown[]) {
        if (args.length) queue.push(arguments);
      };
      enqueue("event", name, params);
    }
  } catch {
    // Measurement must never interrupt an inquiry or booking.
  }
}

// The directory never passes the search string or a fragment to analytics.
const faqActions = ["faq_search", "faq_no_results", "faq_topic", "faq_select", "faq_copy", "faq_insight", "faq_service"] as const;
export function trackFaq(name: typeof faqActions[number], id?: string) {
  if (!enabled || !faqActions.includes(name) || typeof window === "undefined") return;
  try {
    window.gtag?.("event", name, {
      tracking_version: "v2", content_id: page(), landing_id: current().landing_id,
      ...(id && /^Q[0-9]{3,6}$/.test(id) ? { question_id: id } : {}),
      page_location: window.location.origin + (paths.has(window.location.pathname) ? window.location.pathname : "/"),
    });
  } catch {
    // Navigation always takes priority.
  }
}

export function trackAttorneyCard() {
  if (!enabled) return;
  remember({ ...current(), question_id: faqOrigin(), origin_id: page(), cta_location: "attorney_card", at: Date.now() });
  trackEvent("consultation_click", "schedule");
}

function placement(link: Element): Place {
  if (link.closest("[data-attorney-card]")) return "attorney_card";
  if (link.closest("footer")) return "footer";
  if (link.closest(".insight-reading-rail")) return "reading_rail";
  if (link.closest("article")) return "article";
  if (link.closest('[aria-label="Talk with Vertalis"]')) return "contact_box";
  if (link.closest("main.offering")) return "service_detail";
  if (link.closest("main")) return "content";
  return link.closest("header, nav") ? "navigation" : "content";
}

export function trackLink(event: MouseEvent) {
  if (!enabled || !(event.target instanceof Element)) return;
  const link = event.target.closest("a[href]");
  if (!link || link.hasAttribute("download")) return;
  const href = link.getAttribute("href");
  if (!href || href.startsWith("#")) return;
  let url: URL;
  try { url = new URL(href, window.location.href); } catch { return; }
  if (url.origin === window.location.origin) {
    const target=paths.get(url.pathname);
    if (window.location.pathname==="/" && target==="V236") trackEvent("flat_fee_home_click");
    if (page()==="V236") {
      const projectEvents: Record<string,keyof typeof actions> = {
        V019:"flat_review_click", V231:"flat_drafting_click", V014:"flat_llc_click",
        V021:"flat_lease_click", V235:"flat_website_click",
      };
      if (target && projectEvents[target]) trackEvent(projectEvents[target]);
    }
  }
  if (url.origin === "https://cal.com" && url.pathname === "/vertalislc/legal-consultation") {
    trackEvent("calendar_external", "schedule");
    return;
  }
  if (window.location.pathname.startsWith("/faq") && link.closest("main") && url.origin === window.location.origin) {
    if (url.pathname.startsWith("/insights/")) trackFaq("faq_insight");
    if (url.pathname.startsWith("/services/")) trackFaq("faq_service");
  }
  if (url.origin !== window.location.origin || url.pathname !== "/consultation") return;
  const prior = current();
  const origin = page();
  const separate = event.ctrlKey || event.metaKey || event.shiftKey || link.getAttribute("target") === "_blank";
  if (origin !== contentIds["/consultation"]) {
    context = { ...prior, question_id: faqOrigin(), origin_id: origin, cta_location: placement(link) };
  }
  trackEvent("consultation_click", url.searchParams.get("view") === "message" ? "message" : "schedule");
  if (separate) remember(prior);
}

// Per-document deduplication only. No booking identifier is stored or sent to GA.
const trackedBookings = new Map<string, string>();
export function trackBooking(data?: { uid?: string; status?: string }) {
  if (!enabled || !data?.uid || (data.status !== "ACCEPTED" && data.status !== "PENDING")) return;
  const previous = trackedBookings.get(data.uid);
  if (previous === "ACCEPTED" || previous === data.status) return;
  trackedBookings.set(data.uid, data.status);
  trackEvent(data.status === "ACCEPTED" ? "booking_confirmed" : "booking_requested", "schedule");
}
