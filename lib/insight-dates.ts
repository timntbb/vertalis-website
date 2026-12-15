const monthNames = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

/** Parse authored calendar dates without relying on the build machine's time zone. */
export function insightDateToIso(value?: string): string | undefined {
  if (!value) return undefined;
  const date = value.trim();
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const english = /^([A-Za-z]+)\s+(?:(\d{1,2}),\s+)?(\d{4})$/.exec(date);
  if (!iso && !english) return undefined;

  const year = Number(iso ? iso[1] : english![3]);
  const month = iso ? Number(iso[2]) - 1 : monthNames.indexOf(english![1].toLowerCase());
  // A placeholder day is used only for calendar validation.
  const day = Number(iso ? iso[3] : english![2] ?? 1);
  if (month < 0 || month > 11 || day < 1 || day > 31) return undefined;

  const parsed = new Date(0);
  parsed.setUTCFullYear(year, month, day);
  if (parsed.getUTCFullYear() !== year || parsed.getUTCMonth() !== month || parsed.getUTCDate() !== day) {
    return undefined;
  }
  return parsed.toISOString().slice(0, english && !english[2] ? 7 : 10);
}

// Article metadata and sitemap lastmod should never invent an exact day.
export function insightDay(value?: string): string | undefined {
  const iso = insightDateToIso(value);
  return iso?.length === 10 ? iso : undefined;
}
