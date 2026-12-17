# JSON Cleanup Sprint: One Program, Perfect Output

`main.ts` (Node 22) writes the judged program to `/output/entry.txt`
(929 characters, inside the 1-1000 gate).

The judged program itself:

- reads a JSON array of records from stdin (chunked, UTF-8, no imports,
  so it runs identically as CommonJS or ESM);
- keeps the first record for each `id` in one pass with a `Map`
  (`has()` guard, so later duplicates with different data are dropped);
- sorts survivors by ascending numeric `id` using direct comparison,
  so negatives and large safe integers order exactly;
- writes exactly the resulting JSON array to stdout, records untouched
  so every field is preserved; an empty array (or empty input) yields
  `[]`.

Verified locally against: empty array, duplicates carrying different
data, negative ids, `Number.MAX_SAFE_INTEGER` and its negation,
2-vs-10 numeric ordering, pretty-printed input with unicode/escapes,
`-0` vs `0`, and a 5,000-record randomized case byte-compared with a
Python reference.
