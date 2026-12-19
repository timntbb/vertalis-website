const ignore = new Set(
  "the i a an my for to how do does is in can are texas when what of if and have me you it after long with need be as much".split(
    " ",
  ),
);
function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/[.’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
export function rank(query: string, question: { title: string; aliases: string; answer: string }) {
  const phrase = normalize(query);
  if (!phrase) return 0;
  const words = phrase.split(" ").filter((w) => !ignore.has(w));
  if (!words.length) return 0;
  const fields = [question.title, question.aliases, question.answer].map(normalize);
  let score = fields[0] === phrase ? 1000 : fields[0].includes(phrase) ? 100 : 0;
  for (const word of words) {
    const field = fields.findIndex((s) => s.split(" ").some((t) => t.startsWith(word)));
    if (field === -1) return 0;
    score += [9, 5, 1][field];
  }
  return score;
}
