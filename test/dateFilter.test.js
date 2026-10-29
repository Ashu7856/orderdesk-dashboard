const test = require("node:test");
const assert = require("node:assert");
const { filterByDateRange } = require("../src/dateFilter");

// Midday UTC timestamps, so these cases land on the same calendar day in most time zones.
const orders = [
  { id: "A", createdAt: "2026-10-26T12:00:00Z" },
  { id: "B", createdAt: "2026-10-27T12:00:00Z" },
  { id: "C", createdAt: "2026-10-28T12:00:00Z" },
];

const ids = (list) => list.map((o) => o.id);

test("returns everything when no dates are chosen", () => {
  assert.deepStrictEqual(ids(filterByDateRange(orders, "", "")), ["A", "B", "C"]);
});

test("filters by a single day", () => {
  assert.deepStrictEqual(ids(filterByDateRange(orders, "2026-10-27", "2026-10-27")), ["B"]);
});

test("range is inclusive on both ends", () => {
  assert.deepStrictEqual(ids(filterByDateRange(orders, "2026-10-26", "2026-10-27")), ["A", "B"]);
});

test("open-ended ranges work", () => {
  assert.deepStrictEqual(ids(filterByDateRange(orders, "2026-10-27", "")), ["B", "C"]);
  assert.deepStrictEqual(ids(filterByDateRange(orders, "", "2026-10-27")), ["A", "B"]);
});

test("returns nothing when no orders match", () => {
  assert.deepStrictEqual(filterByDateRange(orders, "2026-11-01", "2026-11-02"), []);
});
