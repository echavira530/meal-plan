// js/state.js
export const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const MANUAL_GROCERY_KEYS = [
  "extraGroceries",
  "manualGroceries",
  "customGroceries",
  "addedGroceries",
];

function getStateRef() {
  if (typeof globalThis.state === "object" && globalThis.state) {
    return globalThis.state;
  }
  if (globalThis.TastyState && typeof globalThis.TastyState.get === "function") {
    return globalThis.TastyState.get();
  }
  return null;
}

export function persistState() {
  if (typeof globalThis.saveState === "function") {
    globalThis.saveState();
    return;
  }
  const state = getStateRef();
  if (state && globalThis.TastyState && typeof globalThis.TastyState.saveState === "function") {
    globalThis.TastyState.saveState(state);
  }
}

export function getIncludedGroceryDays() {
  const state = getStateRef();
  if (!state) return {};

  if (!state.includedGroceryDays || typeof state.includedGroceryDays !== "object") {
    state.includedGroceryDays = {};
  }
  for (const d of DAYS) {
    if (typeof state.includedGroceryDays[d] !== "boolean") {
      state.includedGroceryDays[d] = true;
    }
  }
  if (!DAYS.some((d) => state.includedGroceryDays[d] === true)) {
    for (const d of DAYS) {
      state.includedGroceryDays[d] = true;
    }
  }
  return state.includedGroceryDays;
}

export function setGroceryDayIncluded(day, included) {
  const state = getStateRef();
  if (!state) return;

  const days = getIncludedGroceryDays();
  days[day] = Boolean(included);
  if (!DAYS.some((d) => days[d] === true)) {
    for (const d of DAYS) days[d] = true;
  }
  persistState();
}

export function setAllGroceryDaysIncluded(included) {
  const state = getStateRef();
  if (!state) return;

  const value = Boolean(included);
  state.includedGroceryDays = {};
  for (const d of DAYS) {
    state.includedGroceryDays[d] = value;
  }
  persistState();
}

export function clearManualGroceries() {
  const state = getStateRef();
  if (!state) return false;

  state.manualItems = [];
  for (const key of MANUAL_GROCERY_KEYS) {
    if (Array.isArray(state[key])) {
      state[key] = [];
    }
  }
  persistState();
  return true;
}

export function hasScheduledMeals() {
  const state = getStateRef();
  const schedule = state?.schedule;
  if (!schedule || typeof schedule !== "object") return false;

  return Object.values(schedule).some(
    (daySlots) =>
      daySlots &&
      typeof daySlots === "object" &&
      Object.values(daySlots).some((slot) => Boolean(slot && slot.dish))
  );
}

export function clearScheduledMeals() {
  const state = getStateRef();
  const schedule = state?.schedule;
  if (!schedule || typeof schedule !== "object") return false;

  for (const dayKey of Object.keys(schedule)) {
    const daySlots = schedule[dayKey];
    if (daySlots && typeof daySlots === "object") {
      for (const mealKey of Object.keys(daySlots)) {
        if (daySlots[mealKey] && typeof daySlots[mealKey] === "object") {
          daySlots[mealKey].dish = null;
        }
      }
    }
  }
  persistState();
  return true;
}