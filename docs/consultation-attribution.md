# Consultation measurement v2

Preview only until approved. No redesign or external settings changes.

Use GA4's own session acquisition dimensions for incoming traffic. Never pass an internal source, medium, campaign, raw query, booking UID, or intake field as a custom parameter. The production-only AnalyticsEvents mount enables measurement. Tests invoke the production handlers with a synthetic recorder. Normal previews do not send analytics or write attribution storage.

## Reporting contract

| Event | Interpretation |
| --- | --- |
| consultation_click | Existing internal link to the consultation page. Split by destination_mode (message or schedule). Base route defaults to schedule. |
| consultation_mode_change | In-page change between modes. Exclude from CTA totals. |
| calendar_ready / calendar_slow / calendar_error | Once each per calendar mount. A delayed embed can recover. |
| calendar_external | Direct Cal link activation. Completion is unknown. |
| booking_requested / booking_confirmed | PENDING or ACCEPTED from Cal. Count confirmations only for bookings. |
| generate_lead | Successful non-honeypot contact response. Keep separate from bookings. |

After release approval, register event-scoped custom dimensions for tracking_version, landing_id, origin_id, cta_location and destination_mode if absent. Record the rollout date. Compare v2 separately from earlier clicks. Join IDs to lib/content-ids.json. Assign a new stable ID for each new public page and never renumber existing IDs. Unknown routes stay unknown. Direct calendar arrivals have no originating CTA. The original CTA placement follows the visitor through mode changes.

The client retains only allowlisted content IDs, placement and a timestamp in tab session storage with a 30-minute attribution window since initialization or last tracked action. No names, user identifiers or booking references. Blocked storage falls back to memory. Cross-device, separate-tab, late acceptance and external completion cannot reliably join. Deduplication is per document. Use a future private reconciliation flow for reloads, later changes and signed matters.

Run node --test tests/analytics.test.mjs tests/consultation.test.mjs. Test a normal production-mode build with Google transport intercepted before release. Verify acquisition with tagged and untagged synthetic URLs, inspect automatic GA location/referrer and form signals separately, and confirm the business's privacy and retention choices. Do not infer a complete path from aggregate event counts. Roll back by reverting this change as a unit.
