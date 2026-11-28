// FridayFinds — renders the deal grid and wires up search, filters and sort.
// All data comes from deals.js (local file, no network). The discount shown
// on every card is computed from the two prices, so it always adds up.

import { DEALS, CHECKED_AT, VERDICT_LABELS, CATEGORIES, STORES } from "./deals.js";

const grid = document.getElementById("deal-grid");
const countEl = document.getElementById("result-count");
const searchEl = document.getElementById("search");
const categoryEl = document.getElementById("category");
const storeEl = document.getElementById("store");
const discountEl = document.getElementById("min-discount");
const sortEl = document.getElementById("sort");
const emptyEl = document.getElementById("empty");
const resetBtn = document.getElementById("reset-filters");

const money = (n) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

function dollarsSaved(deal) {
  return deal.usual - deal.sale;
}

function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function tileClass(category) {
  return "tile tile-" + category.toLowerCase().replace(/[^a-z]+/g, "-");
}

function cardHtml(deal) {
  const pct = discountPct(deal);
  const saved = dollarsSaved(deal);
  return `
  <article class="card" data-id="${esc(deal.id)}">
    <div class="${tileClass(deal.category)}" aria-hidden="true"></div>
    <div class="card-body">
      <div class="card-top">
        <span class="store-badge">${esc(deal.store)}</span>
        <span class="cat-label">${esc(deal.category)}</span>
      </div>
      <h2 class="deal-name">${esc(deal.name)}</h2>
      <p class="prices">
        <span class="sale">${money(deal.sale)}</span>
        <span class="usual">${money(deal.usual)}</span>
        <span class="pct">-${pct}%</span>
      </p>
      <p class="saved">You save ${money(saved)}</p>
      <p class="verdict verdict-${esc(deal.verdict)}">
        <strong>${esc(VERDICT_LABELS[deal.verdict])}</strong> — ${esc(deal.verdictNote)}
      </p>
      <p class="checked">Checked ${esc(CHECKED_AT)} · ${esc(deal.source)}</p>
      <p class="ends">${esc(deal.ends)}</p>
      <a class="store-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
    </div>
  </article>`;
}

function readStateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return {
    q: params.get("q") ?? "",
    category: params.get("cat") ?? "all",
    store: params.get("store") ?? "all",
    minDiscount: Number(params.get("min") ?? 0),
    sort: params.get("sort") ?? "discount"
  };
}

function writeStateToUrl(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category !== "all") params.set("cat", state.category);
  if (state.store !== "all") params.set("store", state.store);
  if (state.minDiscount > 0) params.set("min", String(state.minDiscount));
  if (state.sort !== "discount") params.set("sort", state.sort);
  const query = params.toString();
  history.replaceState(null, "", query ? "?" + query : window.location.pathname);
}

function applyFilters(state) {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((deal) => {
    if (q && !(deal.name + " " + deal.store + " " + deal.category).toLowerCase().includes(q)) return false;
    if (state.category !== "all" && deal.category !== state.category) return false;
    if (state.store !== "all" && deal.store !== state.store) return false;
    if (discountPct(deal) < state.minDiscount) return false;
    return true;
  });
  if (state.sort === "discount") list.sort((a, b) => discountPct(b) - discountPct(a));
  else if (state.sort === "saved") list.sort((a, b) => dollarsSaved(b) - dollarsSaved(a));
  else if (state.sort === "price-asc") list.sort((a, b) => a.sale - b.sale);
  else if (state.sort === "price-desc") list.sort((a, b) => b.sale - a.sale);
  return list;
}

function render() {
  const state = {
    q: searchEl.value,
    category: categoryEl.value,
    store: storeEl.value,
    minDiscount: Number(discountEl.value),
    sort: sortEl.value
  };
  const list = applyFilters(state);
  grid.innerHTML = list.map(cardHtml).join("");
  const total = DEALS.length;
  countEl.textContent =
    list.length === total
      ? `Showing all ${total} verified deals`
      : `Showing ${list.length} of ${total} verified deals`;
  emptyEl.hidden = list.length !== 0;
  writeStateToUrl(state);
}

function fillOptions(select, values) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
}

function init() {
  fillOptions(categoryEl, CATEGORIES);
  fillOptions(storeEl, STORES);
  const initial = readStateFromUrl();
  searchEl.value = initial.q;
  if (CATEGORIES.includes(initial.category)) categoryEl.value = initial.category;
  if (STORES.includes(initial.store)) storeEl.value = initial.store;
  if ([0, 20, 30, 40, 50].includes(initial.minDiscount)) discountEl.value = String(initial.minDiscount);
  if (["discount", "saved", "price-asc", "price-desc"].includes(initial.sort)) sortEl.value = initial.sort;
  for (const el of [searchEl, categoryEl, storeEl, discountEl, sortEl]) {
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  }
  resetBtn.addEventListener("click", () => {
    searchEl.value = "";
    categoryEl.value = "all";
    storeEl.value = "all";
    discountEl.value = "0";
    sortEl.value = "discount";
    render();
  });
  document.getElementById("checked-at").textContent = CHECKED_AT;
  document.getElementById("deal-total").textContent = String(DEALS.length);
  render();
}

init();
