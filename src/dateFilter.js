// Date range filter used by the orders dashboard.
// Works in the browser (window.DateFilter) and in Node (require).

/**
 * Keep only orders created within [fromDate, toDate], inclusive.
 *
 * @param {Array<{id: string, createdAt: string}>} orders  createdAt is an ISO-8601 UTC timestamp
 * @param {string} fromDate  "YYYY-MM-DD" chosen in the date picker (empty = no lower bound)
 * @param {string} toDate    "YYYY-MM-DD" chosen in the date picker (empty = no upper bound)
 */
function filterByDateRange(orders, fromDate, toDate) {
  return orders.filter((order) => {
    const orderDay = order.createdAt.slice(0, 10);
    if (fromDate && orderDay < fromDate) return false;
    if (toDate && orderDay > toDate) return false;
    return true;
  });
}

const api = { filterByDateRange };
if (typeof module !== "undefined" && module.exports) module.exports = api;
if (typeof window !== "undefined") window.DateFilter = api;
