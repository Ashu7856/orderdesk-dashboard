// Prints which orders the filter returns for "Oct 28 only" in several time zones,
// next to what a person in that zone would expect. Handy for checking a fix by hand.
// Usage: npm run check:tz
const { execFileSync } = require("node:child_process");

if (process.argv[2] !== "--child") {
  for (const tz of ["UTC", "Asia/Kolkata", "America/Los_Angeles", "Pacific/Auckland"]) {
    console.log(`\n=== ${tz} ===`);
    execFileSync(process.execPath, [__filename, "--child"], { stdio: "inherit", env: { ...process.env, TZ: tz } });
  }
} else {
  const { filterByDateRange } = require("../src/dateFilter");
  const orders = require("../data/orders.json");
  const local = (iso) => new Date(iso).toLocaleDateString("en-CA"); // YYYY-MM-DD in local time
  const expected = orders.filter((o) => local(o.createdAt) === "2026-10-28").map((o) => o.id);
  const got = filterByDateRange(orders, "2026-10-28", "2026-10-28").map((o) => o.id);
  console.log("filter returned:", got.join(", ") || "(none)");
  console.log("should return  :", expected.join(", ") || "(none)");
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "OK" : "MISMATCH");
}
