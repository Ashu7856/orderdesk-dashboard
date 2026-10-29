const fromInput = document.getElementById("from");
const toInput = document.getElementById("to");
const rowsEl = document.getElementById("rows");
const countEl = document.getElementById("count");

document.getElementById("tz").textContent =
  "Showing times in " + Intl.DateTimeFormat().resolvedOptions().timeZone;

let orders = [];

function formatPlaced(iso) {
  return new Date(iso).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
}

function render() {
  const visible = DateFilter.filterByDateRange(orders, fromInput.value, toInput.value);
  countEl.textContent = `${visible.length} of ${orders.length} orders`;
  rowsEl.innerHTML = visible.length
    ? visible.map((o) => `<tr><td>${o.id}</td><td>${o.customer}</td><td>${formatPlaced(o.createdAt)}</td><td class="num">$${o.total.toFixed(2)}</td></tr>`).join("")
    : `<tr><td colspan="4">No orders in this date range. Try widening the dates.</td></tr>`;
}

fromInput.addEventListener("change", render);
toInput.addEventListener("change", render);
document.getElementById("clear").addEventListener("click", () => {
  fromInput.value = "";
  toInput.value = "";
  render();
});

fetch("/api/orders").then((r) => r.json()).then((data) => { orders = data; render(); });
