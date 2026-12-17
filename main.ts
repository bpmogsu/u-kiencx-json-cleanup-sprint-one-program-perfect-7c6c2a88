import { mkdirSync, writeFileSync } from "node:fs";

// The judged artifact: a self-contained Node.js 22 program (standard
// library only, no imports at all) that reads a JSON array of records
// from stdin, keeps the first record for each id, sorts the survivors
// by ascending numeric id, and writes exactly that JSON array to
// stdout. Kept under the 1000-character gate with room to spare.
const judgedProgram = `// JSON cleanup: first record per id wins; survivors sort by numeric id.
const chunks = [];
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => chunks.push(chunk));
process.stdin.on("end", () => {
  const text = chunks.join("").trim();
  const records = text === "" ? [] : JSON.parse(text);

  // One pass indexes the first record seen for each id;
  // later duplicates, whatever their fields, are dropped.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }

  // Direct comparison orders negatives and large safe
  // integers exactly, with no subtraction overflow.
  const survivors = [...firstById.values()].sort((left, right) =>
    left.id < right.id ? -1 : left.id > right.id ? 1 : 0
  );

  // Records themselves are untouched, so every field survives.
  process.stdout.write(JSON.stringify(survivors) + "\\n");
});
`;

// The harness gate reads this exact path; create it if the sandbox
// has not, so a bare local run behaves the same as the graded run.
const entryPath = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(entryPath, judgedProgram, "utf8");
