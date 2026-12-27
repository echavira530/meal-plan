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
  const map = new Map();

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
        const key = `${(ing.name || "").toLowerCase()}|${(ing.unit || "").toLowerCase()}`;
        const existing = map.get(key);
        const qty = (ing.qty || 0) * scale;
        const estTotal = (ing.estCost || 0) * scale;
        if (existing) {
          existing.qty += qty;
          existing.estTotal += estTotal;
          existing.days.add(d);
          if (ing.store) existing.stores.add(ing.store);
        } else {
          map.set(key, {
            key,
            name: ing.name,
            unit: ing.unit || "",
            aisle: ing.aisle || "Pantry",
            qty,
            estTotal,
            days: new Set([d]),
            stores: new Set(ing.store ? [ing.store] : []),
          });
        }
      }
    }
  }

  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
}

export function renderGroceries() {
  const state = getState();
  const daysBar = document.getElementById("grocery-days");
  const container = document.getElementById("grocery-groups");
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