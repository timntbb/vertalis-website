const drawings: Record<string, string> = {
  "company-ownership": "M5 18 24 8l19 10-19 10Z M5 18v13l19 10 19-10V18 M24 28v13 M15 23v13 M34 23v13 M15 13l19 10 M33 13 15 23",
  "contracts-transactions": "M8 14 28 4l12 6v24L20 44 8 38Z M8 14l12 6 20-10 M20 20v24 M14 17v24 M25 25l10-5 M25 31l10-5 M25 37l6-3",
  "people-operations": "M24 4 34 9 24 14 14 9Z M14 9v11l10 5 10-5V9 M24 14v11 M4 26l10-5 10 5-10 5Z M4 26v11l10 5 10-5V26 M14 31v11 M24 26l10-5 10 5-10 5Z M44 26v11l-10 5-10-5 M34 31v11",
  "growth-capital": "M5 28l10-5 9 5-10 5Z M5 28v9l9 5 29-15V5L33 10v22 M14 33v9 M15 23v-4l9-5 9 5-9 5v13 M24 14V5l9-4 10 4 M15 19l9 5",
  "disputes-litigation": "M5 12l13-7 6 3v23l-13 7-6-3Z M5 12l6 3 13-7 M11 15v23 M24 17l13-7 6 3v23l-13 7-6-3Z M24 17l6 3 13-7 M30 20v23",
};

export default function PracticeArtwork({ slug }: { slug: string }) {
  return (
    <svg className="practice-mark" viewBox="0 0 48 48" aria-hidden="true" width="44" height="44">
      <path d={drawings[slug]} stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" strokeLinecap="round" fill="currentColor" fillOpacity=".07" />
    </svg>
  );
}
