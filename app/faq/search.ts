const ignore = new Set(
  "the i a an my for to how do does is in can are texas when what of if and have me you it after long with need be as much".split(" "),
);
const equivalents = new Map(Object.entries({
  one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7",
  eight: "8", nine: "9", ten: "10", sixty: "60", paychecks: "paycheck",
  businesses: "business", employees: "employee", dbas: "dba", companies: "company",
}));
function normalize(s: string) {
  return s.toLowerCase().replace(/[.’']/g, "").replace(/(\d),(?=\d{3}\b)/g, "$1")
    .replace(/[^a-z0-9]+/g, " ").trim().split(" ").map(w => equivalents.get(w) ?? w).join(" ");
}
export function rank(query: string, question: { title: string; aliases: string; answer: string; body?: string }) {
  const phrase = normalize(query);
  if (!phrase) return 0;
  const words = phrase.split(" ").filter((w) => !ignore.has(w));
  if (!words.length) return 0;
  const fields = [question.title, question.aliases, question.answer, question.body ?? ""].map(normalize);
  if (fields[0] === phrase) return 10000;
  // Whole tokens for numbers, prefix matching for words as the owner types.
  const tokens = fields.map(field => field.split(" "));
  let score = 0;
  for (const word of words) {
    const numeric = /^\d+$/.test(word);
    const field = tokens.findIndex(parts => parts.some(t => numeric ? t === word : t.startsWith(word)));
    if (field === -1) return 0;
    score += [9, 5, 2, 1][field];
  }
  if (words.length > 1) {
    const match = fields.findIndex(f => (" " + f + " ").includes(" " + phrase + " "));
    if (match !== -1) score += [100, 30, 10, 3][match];
  }
  return score;
}
