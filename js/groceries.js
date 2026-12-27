import { DAYS, getIncludedGroceryDays, setGroceryDayIncluded, setAllGroceryDaysIncluded } from "./state.js";

function getState() {
  return globalThis.state;
}

function callEscapeHtml(str) {
  return typeof globalThis.escapeHtml === "function" ? globalThis.escapeHtml(str) : String(str ?? "");
}

function callFormatQty(qty) {
  return typeof globalThis.formatQty === "function" ? globalThis.formatQty(qty) : String(qty ?? "");
}

function callSaveState() {
  if (typeof globalThis.saveState === "function") {
    globalThis.saveState();
  }
}

export function computeGroceries() {
  const state = getState();
  if (!state) return [];

  const daysMap = getIncludedGroceryDays();
  const tasty = globalThis.TastyGroceries;
  const fast = typeof tasty?.aggregateGroceries === "function"
    ? tasty.aggregateGroceries(state)
    : null;

  const map = new Map();

  const normalizeStores = (stores) => {
    if (stores instanceof Set) return Array.from(stores);
    if (Array.isArray(stores)) return stores;
    if (typeof stores === "string" && stores.trim()) return [stores.trim()];
    return [];
  };

  const upsert = (raw, fallbackKeyPrefix = "item") => {
    if (!raw || !raw.name) return;
    const name = String(raw.name).trim();
    const unit = String(raw.unit ?? "").trim();
    const aisle = typeof tasty?.normalizeAisle === "function"
      ? tasty.normalizeAisle(raw.aisle, name.toLowerCase())
      : (raw.aisle || "Other");
    const key = String(raw.key || `${fallbackKeyPrefix}:${name.toLowerCase()}|${unit.toLowerCase()}`);

    const incomingStores = normalizeStores(raw.stores);
    const existing = map.get(key);

    if (!existing) {
      map.set(key, {
        ...raw,
        key,
        name,
        unit,
        aisle,
        qty: typeof raw.qty === "number" ? raw.qty : Number(raw.qty) || 0,
        stores: new Set(incomingStores),
      });
      return;
    }

    const incomingQty = typeof raw.qty === "number" ? raw.qty : Number(raw.qty);
    if (Number.isFinite(incomingQty) && existing.unit === unit) {
      existing.qty = (Number(existing.qty) || 0) + incomingQty;
    }
    for (const s of incomingStores) existing.stores.add(s);
    if (typeof raw.packPrice === "number" && existing.packPrice == null) {
      existing.packPrice = raw.packPrice;
    }
  };

  if (Array.isArray(fast?.items) && fast.items.length > 0) {
    for (const item of fast.items) upsert(item, "fast");
  } else {
    for (const d of DAYS) {
      if (!daysMap[d]) continue;
      const plan = state.plan?.[d];
      if (!plan) continue;
      for (const slotKey of Object.keys(plan)) {
        const slot = plan[slotKey];
        const recName = slot?.dish;
        if (!recName) continue;
        const rec = typeof globalThis.findRecipe === "function" ? globalThis.findRecipe(recName) : null;
        if (!rec?.ingredients) continue;
        const scale = (state.householdSize || 1) / (rec.servings || 1);
        for (const ing of rec.ingredients) {
          upsert({
            ...ing,
            qty: typeof ing.qty === "number" ? ing.qty * scale : ing.qty,
          }, "plan");
        }
      }
    }
  }

  if (Array.isArray(state.manualItems)) {
    for (const item of state.manualItems) upsert(item, "manual");
  }

  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
}

export function renderGroceries() {
  const state = getState();
  const daysBar =
    document.getElementById("grocery-day-toggles") ||
    document.getElementById("grocery-days");
  const container =
    document.getElementById("grocery-groups-list") ||
    document.getElementById("grocery-groups");
  if (!state || !container) return;

  const all = computeGroceries().map((item) => ({
    ...item,
    checked: Boolean(state.checked?.[item.key]),
  }));

  if (daysBar) {
    const daysMap = getIncludedGroceryDays();
    daysBar.innerHTML = "";
    for (const d of DAYS) {
      const active = Boolean(daysMap[d]);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.textContent = d.slice(0, 3);
      chip.className = active
        ? "px-3 py-1.5 rounded-full text-xs font-bold bg-[#22b552] text-white"
        : "px-3 py-1.5 rounded-full text-xs font-bold bg-slate-100 text-slate-400 line-through";
      chip.addEventListener("click", () => {
        setGroceryDayIncluded(d, !active);
        renderGroceries();
      });
      daysBar.appendChild(chip);
    }
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.textContent = "All Days";
    resetBtn.className = "px-3 py-1.5 rounded-full text-xs font-bold border border-slate-200 text-slate-600";
    resetBtn.addEventListener("click", () => {
      setAllGroceryDaysIncluded(true);
      renderGroceries();
    });
    daysBar.appendChild(resetBtn);
  }

  const byAisle = new Map();
  for (const item of all) {
    const list = byAisle.get(item.aisle) || [];
    list.push(item);
    byAisle.set(item.aisle, list);
  }

  container.innerHTML = "";
  for (const [aisle, items] of byAisle.entries()) {
    const groupCard = document.createElement("div");
    groupCard.className = "rounded-2xl border border-slate-200 bg-white p-4";
    groupCard.innerHTML = `<h3 class="text-[12px] font-extrabold uppercase tracking-wider text-slate-700 truncate">${callEscapeHtml(aisle)}</h3><ul class="mt-2 space-y-2"></ul>`;
    const ul = groupCard.querySelector("ul");
    for (const item of items) {
      const li = document.createElement("li");
      li.className = "flex items-center justify-between gap-2";
      li.innerHTML = `
        <label class="flex items-center gap-2 min-w-0 cursor-pointer">
          <input type="checkbox" ${item.checked ? "checked" : ""} />
          <span class="${item.checked ? "line-through text-slate-400" : "text-slate-900 font-bold"}">${callEscapeHtml(callFormatQty(item.qty))} ${callEscapeHtml(item.unit)} ${callEscapeHtml(item.name)}</span>
        </label>
        <div class="flex flex-wrap gap-1">
          ${Array.from(item.stores).map((s) => `<span class="px-2 py-0.5 rounded-full bg-[#22b552]/12 text-[#167a37] text-[10px] font-bold">${callEscapeHtml(s)}</span>`).join("")}
        </div>
      `;
      li.querySelector("input").addEventListener("change", (e) => {
        state.checked = state.checked || {};
        state.checked[item.key] = e.target.checked;
        callSaveState();
        renderGroceries();
      });
      ul.appendChild(li);
    }
    container.appendChild(groupCard);
  }
}