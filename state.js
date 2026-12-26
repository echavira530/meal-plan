(function (global) {
  "use strict";

  const STORAGE_KEY = "tastyschedule_rocksolid_v1";
  const ACCOUNTS_STORAGE_KEY = "tastyschedule_accounts_v1";

  function createDefaultState(deps) {
    const clone = deps.clone;
    const defaultSchedule = deps.defaultSchedule;
    const initialRecipes = deps.INITIAL_RECIPES || global.INITIAL_RECIPES || {};
    const discoveryCatalog = deps.DISCOVERY_CATALOG || global.DISCOVERY_CATALOG || {};

    return {
      activeTab: "recipes",
      selectedDay: "Monday",
      householdSize: 4,
      allergies: [],
      onlyAllergenSafe: false,
      recipes: clone(initialRecipes),
      discovery: clone(discoveryCatalog),
      schedule: defaultSchedule(4),
      manualItems: [],
      checked: {},
      savedCategory: "ALL",
      savedQuery: "",
      lookupQuery: "Chicken Adobo",
      groceryGroupMode: "aisle",
      aisleFilter: "ALL",
      storeFilter: "ALL"
    };
  }

  function loadState(deps) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState(deps);
      const parsed = JSON.parse(raw);
      const def = createDefaultState(deps);
      return {
        ...def,
        ...parsed,
        householdSize: Math.min(25, Math.max(1, parseInt(parsed.householdSize, 10) || 4)),
        recipes: { ...def.recipes, ...(parsed.recipes || {}) },
        discovery: { ...def.discovery, ...(parsed.discovery || {}) },
        schedule: parsed.schedule || def.schedule,
        manualItems: Array.isArray(parsed.manualItems) ? parsed.manualItems : [],
        checked: parsed.checked && typeof parsed.checked === "object" ? parsed.checked : {},
        allergies: Array.isArray(parsed.allergies) ? parsed.allergies : []
      };
    } catch (_) {
      return createDefaultState(deps);
    }
  }

  function saveState(nextState) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  global.TastyState = {
    STORAGE_KEY,
    ACCOUNTS_STORAGE_KEY,
    createDefaultState,
    loadState,
    saveState
  };
})(window);