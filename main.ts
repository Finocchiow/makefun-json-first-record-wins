// Keep the first record for each id, then order survivors by numeric id.
const fs = require("fs");

const records = JSON.parse(fs.readFileSync(0, "utf8"));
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
