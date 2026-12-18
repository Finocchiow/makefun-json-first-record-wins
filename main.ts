// Keep the first record for each id, then order survivors by numeric id.
const fs = require("fs");

const input = fs.readFileSync(0, "utf8");
// An empty stdin is treated as an empty array, so the program still completes.
const records = input.trim() === "" ? [] : JSON.parse(input);
// One pass: Map.has makes the first record for an id win, fields untouched.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// A ternary comparator keeps the sign exact at the safe-integer extremes,
// where subtracting one id from another could round the difference.
const sorted = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);
process.stdout.write(JSON.stringify(sorted));
