(function (global) {
  "use strict";

  const AISLE_ALIASES = {
    "dairy & eggs": "Dairy & Refrigerated",
    "dairy & refrigerated": "Dairy & Refrigerated"
  };

  // Canonical catalog keyed by lowercase ingredient name from the backup.
  const CATALOG = {
    "alfredo sauce": { aisle: "Spices & Condiments", unit: "jar", packSize: 1, packUnit: "jar", packPrice: 3.99 },
    "applesauce": { aisle: "Pantry & Grains", unit: "cups", packSize: 3, packUnit: "cups", packPrice: 3.29 },
    "asparagus": { aisle: "Produce", unit: "bunch", packSize: 1, packUnit: "bunch", packPrice: 3.49 },
    "avocado": { aisle: "Produce", unit: "whole", gramsPerUnit: 150, packSize: 4, packUnit: "whole", packPrice: 4.49 },
    "baby carrots": { aisle: "Produce", unit: "bag", packSize: 1, packUnit: "bag", packPrice: 2.29 },
    "baby potatoes": { aisle: "Produce", unit: "lb", packSize: 1.5, packUnit: "lb", packPrice: 3.29 },
    "baby spinach": { aisle: "Produce", unit: "cups", packSize: 6, packUnit: "cups", packPrice: 3.49 },
    "bacon": { aisle: "Meat & Seafood", unit: "slices", slicesPerPack: 12, packSize: 12, packUnit: "slices", packPrice: 5.99 },
    "bananas": { aisle: "Produce", unit: "whole", packSize: 5, packUnit: "whole", packPrice: 1.79 },
    "basil pesto": { aisle: "Dairy & Refrigerated", unit: "cups", packSize: 1, packUnit: "cups", packPrice: 4.49 },
    "bay leaves": { aisle: "Spices & Condiments", unit: "whole", packSize: 10, packUnit: "whole", packPrice: 2.99 },
    "bell peppers": { aisle: "Produce", unit: "whole", packSize: 3, packUnit: "whole", packPrice: 3.99 },
    "black beans": { aisle: "Pantry & Grains", unit: "cans", packSize: 2, packUnit: "cans", packPrice: 2.59 },
    "blueberries": { aisle: "Produce", unit: "pint", packSize: 1, packUnit: "pint", packPrice: 3.99 },
    "bone-in chicken thighs": { aisle: "Meat & Seafood", unit: "lb", packSize: 2, packUnit: "lb", packPrice: 7.99 },
    "boneless pork chops": { aisle: "Meat & Seafood", unit: "lb", packSize: 1.5, packUnit: "lb", packPrice: 8.99 },
    "bbq sauce": { aisle: "Spices & Condiments", unit: "cups", packSize: 3, packUnit: "cups", packPrice: 3.49 },
    "breakfast chorizo": { aisle: "Meat & Seafood", unit: "lb", packSize: 1, packUnit: "lb", packPrice: 4.99 },
    "breakfast sausage links": { aisle: "Meat & Seafood", unit: "pack", packSize: 1, packUnit: "pack", packPrice: 5.49 },
    "brioche buns": { aisle: "Bakery & Bread", unit: "whole", packSize: 6, packUnit: "whole", packPrice: 4.29 },
    "broccoli crowns": { aisle: "Produce", unit: "whole", packSize: 2, packUnit: "whole", packPrice: 2.99 },
    "burger buns": { aisle: "Bakery & Bread", unit: "whole", packSize: 6, packUnit: "whole", packPrice: 3.29 },
    "butter": { aisle: "Dairy & Refrigerated", unit: "tbsp", packSize: 32, packUnit: "tbsp", packPrice: 4.49 },
    "caesar dressing": { aisle: "Spices & Condiments", unit: "cups", packSize: 1.5, packUnit: "cups", packPrice: 4.29 },
    "canned albacore tuna": { aisle: "Pantry & Grains", unit: "cans", packSize: 2, packUnit: "cans", packPrice: 4.99 },
    "carrots": { aisle: "Produce", unit: "whole", packSize: 6, packUnit: "whole", packPrice: 2.29 },
    "cherry tomatoes": { aisle: "Produce", unit: "pint", packSize: 1, packUnit: "pint", packPrice: 3.29 },
    "chicken breast": { aisle: "Meat & Seafood", unit: "lb", packSize: 1.5, packUnit: "lb", packPrice: 8.99 },
    "chicken broth": { aisle: "Pantry & Grains", unit: "cups", packSize: 4, packUnit: "cups", packPrice: 2.79 },
    "chickpeas": { aisle: "Pantry & Grains", unit: "cans", packSize: 2, packUnit: "cans", packPrice: 2.79 },
    "cilantro": { aisle: "Produce", unit: "bunch", packSize: 1, packUnit: "bunch", packPrice: 1.29 },
    "cod fillets": { aisle: "Meat & Seafood", unit: "lb", packSize: 1, packUnit: "lb", packPrice: 10.49 },
    "coleslaw mix": { aisle: "Produce", unit: "bag", packSize: 1, packUnit: "bag", packPrice: 2.99 },
    "corn/flour tortillas": { aisle: "Bakery & Bread", unit: "whole", packSize: 12, packUnit: "whole", packPrice: 3.49 },
    "cornbread mix": { aisle: "Pantry & Grains", unit: "box", packSize: 1, packUnit: "box", packPrice: 1.99 },
    "crackers": { aisle: "Pantry & Grains", unit: "box", packSize: 1, packUnit: "box", packPrice: 3.49 },
    "crumbled feta cheese": { aisle: "Dairy & Refrigerated", unit: "cups", packSize: 1, packUnit: "cups", packPrice: 3.99 },
    "deli roast beef": { aisle: "Meat & Seafood", unit: "lb", packSize: 1, packUnit: "lb", packPrice: 7.49 },
    "deli sliced ham": { aisle: "Meat & Seafood", unit: "lb", packSize: 1, packUnit: "lb", packPrice: 6.49 },
    "deli sliced turkey": { aisle: "Meat & Seafood", unit: "lb", packSize: 1, packUnit: "lb", packPrice: 6.99 },
    "diced tomatoes": { aisle: "Pantry & Grains", unit: "can", packSize: 1, packUnit: "can", packPrice: 1.79 },
    "egg noodles": { aisle: "Pantry & Grains", unit: "cups", packSize: 6, packUnit: "cups", packPrice: 2.99 },
    "english cucumber": { aisle: "Produce", unit: "whole", packSize: 2, packUnit: "whole", packPrice: 2.49 },
    "fajita seasoning": { aisle: "Spices & Condiments", unit: "packet", packSize: 1, packUnit: "packet", packPrice: 1.49 },
    "fettuccine pasta": { aisle: "Pantry & Grains", unit: "lb", packSize: 1, packUnit: "lb", packPrice: 2.49 },
    "flank/skirt steak": { aisle: "Meat & Seafood", unit: "lb", packSize: 1.5, packUnit: "lb", packPrice: 13.99 },
    "flatbreads": { aisle: "Bakery & Bread", unit: "whole", packSize: 4, packUnit: "whole", packPrice: 3.99 },
    "flour tortillas": { aisle: "Bakery & Bread", unit: "whole", packSize: 8, packUnit: "whole", packPrice: 3.49 },
    "fresh limes": { aisle: "Produce", unit: "whole", packSize: 6, packUnit: "whole", packPrice: 1.99 },
    "fresh parsley": { aisle: "Produce", unit: "bunch", packSize: 1, packUnit: "bunch", packPrice: 1.49 },
    "frozen french fries": { aisle: "Frozen", unit: "bag", packSize: 1, packUnit: "bag", packPrice: 3.99 },
    "garlic": { aisle: "Produce", unit: "cloves", packSize: 6, packUnit: "cloves", packPrice: 0.99 },
    "granola": { aisle: "Pantry & Grains", unit: "cups", packSize: 6, packUnit: "cups", packPrice: 4.49 },
    "grated parmesan": { aisle: "Dairy & Refrigerated", unit: "cups", packSize: 1, packUnit: "cups", packPrice: 4.29 },
    "greek yogurt": { aisle: "Dairy & Refrigerated", unit: "oz", packSize: 32, packUnit: "oz", packPrice: 5.49 },
    "green beans": { aisle: "Produce", unit: "lb", packSize: 1, packUnit: "lb", packPrice: 2.99 },
    "grilled chicken strips": { aisle: "Meat & Seafood", unit: "lb", packSize: 1, packUnit: "lb", packPrice: 7.49 },
    "ground beef": { aisle: "Meat & Seafood", unit: "lb", packSize: 1, packUnit: "lb", packPrice: 6.99 },
    "ground beef patties": { aisle: "Meat & Seafood", unit: "lb", packSize: 1.5, packUnit: "lb", packPrice: 9.49 },
    "ground cinnamon": { aisle: "Spices & Condiments", unit: "tsp", packSize: 20, packUnit: "tsp", packPrice: 2.99 },
    "honey": { aisle: "Spices & Condiments", unit: "tbsp", packSize: 16, packUnit: "tbsp", packPrice: 5.49 },
    "honeycrisp apples": { aisle: "Produce", unit: "whole", packSize: 4, packUnit: "whole", packPrice: 4.99 },
    "hummus": { aisle: "Dairy & Refrigerated", unit: "tub", packSize: 1, packUnit: "tub", packPrice: 3.99 },
    "italian sausage": { aisle: "Meat & Seafood", unit: "lb", packSize: 1, packUnit: "lb", packPrice: 6.49 },
    "jasmine rice": { aisle: "Pantry & Grains", unit: "cups", packSize: 8, packUnit: "cups", packPrice: 4.99 },
    "kidney beans": { aisle: "Pantry & Grains", unit: "cans", packSize: 2, packUnit: "cans", packPrice: 2.69 },
    "large eggs": { aisle: "Dairy & Refrigerated", unit: "whole", packSize: 12, packUnit: "whole", packPrice: 4.29 },
    "large flour tortillas": { aisle: "Bakery & Bread", unit: "whole", packSize: 6, packUnit: "whole", packPrice: 3.79 },
    "lemon": { aisle: "Produce", unit: "whole", packSize: 3, packUnit: "whole", packPrice: 1.99 },
    "long-grain white rice": { aisle: "Pantry & Grains", unit: "cups", packSize: 6, packUnit: "cups", packPrice: 3.79 },
    "marinara sauce": { aisle: "Spices & Condiments", unit: "cups", packSize: 3, packUnit: "cups", packPrice: 3.49 },
    "mayonnaise": { aisle: "Spices & Condiments", unit: "cups", packSize: 2, packUnit: "cups", packPrice: 4.29 },
    "olive oil": { aisle: "Spices & Condiments", unit: "tbsp", packSize: 16, packUnit: "tbsp", packPrice: 7.99 },
    "pancake mix": { aisle: "Pantry & Grains", unit: "cups", packSize: 8, packUnit: "cups", packPrice: 4.29 },
    "peanut butter": { aisle: "Pantry & Grains", unit: "cups", packSize: 4, packUnit: "cups", packPrice: 3.99 },
    "peeled shrimp": { aisle: "Meat & Seafood", unit: "lb", packSize: 1, packUnit: "lb", packPrice: 10.99 },
    "penne pasta": { aisle: "Pantry & Grains", unit: "lb", packSize: 1, packUnit: "lb", packPrice: 2.29 },
    "pinto beans": { aisle: "Pantry & Grains", unit: "can", packSize: 1, packUnit: "can", packPrice: 1.49 },
    "popcorn kernels": { aisle: "Pantry & Grains", unit: "cups", packSize: 4, packUnit: "cups", packPrice: 2.99 },
    "pork shoulder": { aisle: "Meat & Seafood", unit: "lb", packSize: 2, packUnit: "lb", packPrice: 9.99 },
    "potato gnocchi": { aisle: "Pantry & Grains", unit: "lb", packSize: 1, packUnit: "lb", packPrice: 3.49 },
    "quinoa": { aisle: "Pantry & Grains", unit: "cups", packSize: 6, packUnit: "cups", packPrice: 4.99 },
    "red seedless grapes": { aisle: "Produce", unit: "lb", packSize: 2, packUnit: "lb", packPrice: 4.99 },
    "rolled oats": { aisle: "Pantry & Grains", unit: "cups", packSize: 10, packUnit: "cups", packPrice: 3.99 },
    "romaine lettuce": { aisle: "Produce", unit: "heads", packSize: 2, packUnit: "heads", packPrice: 3.29 },
    "roma tomatoes": { aisle: "Produce", unit: "whole", packSize: 4, packUnit: "whole", packPrice: 2.49 },
    "russet potatoes": { aisle: "Produce", unit: "lb", packSize: 5, packUnit: "lb", packPrice: 3.99 },
    "salmon fillets": { aisle: "Meat & Seafood", unit: "lb", packSize: 1, packUnit: "lb", packPrice: 11.99 },
    "salsa": { aisle: "Spices & Condiments", unit: "cups", packSize: 2, packUnit: "cups", packPrice: 3.49 },
    "salsa verde": { aisle: "Spices & Condiments", unit: "cups", packSize: 2, packUnit: "cups", packPrice: 3.49 },
    "sesame oil": { aisle: "Spices & Condiments", unit: "tbsp", packSize: 16, packUnit: "tbsp", packPrice: 4.79 },
    "shaved parmesan": { aisle: "Dairy & Refrigerated", unit: "cups", packSize: 1, packUnit: "cups", packPrice: 4.49 },
    "shelled edamame": { aisle: "Frozen", unit: "cups", packSize: 3, packUnit: "cups", packPrice: 2.99 },
    "shredded cheddar": { aisle: "Dairy & Refrigerated", unit: "cups", packSize: 2, packUnit: "cups", packPrice: 4.49 },
    "shredded mozzarella": { aisle: "Dairy & Refrigerated", unit: "cups", packSize: 2, packUnit: "cups", packPrice: 4.49 },
    "shredded rotisserie chicken": { aisle: "Meat & Seafood", unit: "lb", packSize: 1, packUnit: "lb", packPrice: 7.49 },
    "sliced cheddar cheese": { aisle: "Dairy & Refrigerated", unit: "slices", packSize: 12, packUnit: "slices", packPrice: 3.79 },
    "sliced mozzarella": { aisle: "Dairy & Refrigerated", unit: "slices", packSize: 8, packUnit: "slices", packPrice: 3.99 },
    "sliced mushrooms": { aisle: "Produce", unit: "cups", packSize: 2, packUnit: "cups", packPrice: 2.79 },
    "sliced swiss cheese": { aisle: "Dairy & Refrigerated", unit: "slices", packSize: 12, packUnit: "slices", packPrice: 3.99 },
    "slider buns": { aisle: "Bakery & Bread", unit: "whole", packSize: 12, packUnit: "whole", packPrice: 3.99 },
    "sourdough bread": { aisle: "Bakery & Bread", unit: "slices", packSize: 12, packUnit: "slices", packPrice: 4.49 },
    "sour cream": { aisle: "Dairy & Refrigerated", unit: "cups", packSize: 2, packUnit: "cups", packPrice: 2.99 },
    "soy sauce": { aisle: "Spices & Condiments", unit: "cups", packSize: 2, packUnit: "cups", packPrice: 3.29 },
    "spaghetti": { aisle: "Pantry & Grains", unit: "lb", packSize: 1, packUnit: "lb", packPrice: 1.99 },
    "stir-fry vegetable mix": { aisle: "Produce", unit: "bag", packSize: 1, packUnit: "bag", packPrice: 3.99 },
    "strawberries": { aisle: "Produce", unit: "pint", packSize: 1, packUnit: "pint", packPrice: 3.49 },
    "sweet corn kernels": { aisle: "Frozen", unit: "cups", packSize: 4, packUnit: "cups", packPrice: 2.99 },
    "teriyaki sauce": { aisle: "Spices & Condiments", unit: "cups", packSize: 2, packUnit: "cups", packPrice: 3.49 },
    "tomato sauce": { aisle: "Pantry & Grains", unit: "cans", packSize: 2, packUnit: "cans", packPrice: 2.39 },
    "tomato soup": { aisle: "Pantry & Grains", unit: "cans", packSize: 2, packUnit: "cans", packPrice: 3.99 },
    "tortilla chips": { aisle: "Pantry & Grains", unit: "bag", packSize: 1, packUnit: "bag", packPrice: 3.49 },
    "trail mix": { aisle: "Pantry & Grains", unit: "bag", packSize: 1, packUnit: "bag", packPrice: 4.79 },
    "whole milk": { aisle: "Dairy & Refrigerated", unit: "cups", packSize: 8, packUnit: "cups", packPrice: 3.89 },
    "whole wheat bread": { aisle: "Bakery & Bread", unit: "slices", packSize: 16, packUnit: "slices", packPrice: 3.69 },
    "yellow onion": { aisle: "Produce", unit: "whole", packSize: 1, packUnit: "whole", packPrice: 1.29 }
  };

  function normalizeName(name) {
    return String(name || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  function normalizeUnit(unit) {
    const u = String(unit || "").trim().toLowerCase();
    if (u === "cup") return "cups";
    if (u === "can") return "cans";
    if (u === "head") return "heads";
    if (u === "clove") return "cloves";
    if (u === "slice") return "slices";
    return u || "whole";
  }

  function normalizeAisle(aisle, key) {
    const raw = String(aisle || "").trim().toLowerCase();
    if (AISLE_ALIASES[raw]) return AISLE_ALIASES[raw];
    if (CATALOG[key]) return CATALOG[key].aisle;
    return aisle || "Pantry & Grains";
  }

  function toCanonicalQty(key, qty, unit) {
    const meta = CATALOG[key] || {};
    const u = normalizeUnit(unit);
    const n = Number(qty) || 0;

    if (key === "bacon" && u === "pack") {
      return { qty: n * (meta.slicesPerPack || 12), unit: "slices" };
    }
    if (key === "whole milk" && u === "gal") {
      return { qty: n * 16, unit: "cups" };
    }
    if (key === "greek yogurt" && u === "cups") {
      return { qty: n * 8, unit: "oz" };
    }
    if (meta.unit && u === meta.unit) {
      return { qty: n, unit: meta.unit };
    }
    return { qty: n, unit: u };
  }

  function formatUsFraction(value) {
    const whole = Math.floor(value + 1e-6);
    const rem = value - whole;
    const fracs = [
      [0, ""],
      [1 / 8, "1/8"],
      [3 / 16, "3/16"],
      [1 / 4, "1/4"],
      [3 / 8, "3/8"],
      [1 / 2, "1/2"],
      [5 / 8, "5/8"],
      [3 / 4, "3/4"],
      [7 / 8, "7/8"]
    ];
    let best = fracs[0];
    let bestDiff = Math.abs(rem);
    for (let i = 1; i < fracs.length; i++) {
      const diff = Math.abs(rem - fracs[i][0]);
      if (diff < bestDiff) {
        best = fracs[i];
        bestDiff = diff;
      }
    }
    if (best[0] === 0) return String(whole || 0);
    return whole > 0 ? `${whole} ${best[1]}` : best[1];
  }

  function formatUnitLabel(unit, qty) {
    const singular = qty === 1;
    if (unit === "cloves") return singular ? "clove" : "cloves";
    if (unit === "slices") return singular ? "slice" : "slices";
    if (unit === "cups") return singular ? "cup" : "cups";
    if (unit === "cans") return singular ? "can" : "cans";
    if (unit === "heads") return singular ? "head" : "heads";
    return unit;
  }

  function formatDisplayQty(row) {
    if (row.key === "whole milk" && row.unit === "cups" && row.qty >= 16) {
      const gallons = Math.floor(row.qty / 16);
      const remCups = row.qty - gallons * 16;
      if (remCups < 0.05) {
        return `${gallons} gal`;
      }
      return `${gallons} gal + ${formatUsFraction(remCups)} ${formatUnitLabel("cups", remCups)}`;
    }
    return `${formatUsFraction(row.qty)} ${formatUnitLabel(row.unit, row.qty)}`;
  }

  function aggregateGroceries(state) {
    const map = new Map();
    const includedDays = state.includedGroceryDays || {};
    const schedule = state.schedule || {};
    const recipes = Object.assign({}, state.discovery || {}, state.recipes || {});
    const householdScale = (Number(state.householdSize) || 4) / 4;

    function addEntry(item, scale) {
      const key = normalizeName(item.name);
      if (!key) return;
      const meta = CATALOG[key] || {};
      const aisle = normalizeAisle(item.aisle, key);
      const conv = toCanonicalQty(key, (Number(item.qty) || 0) * scale, item.unit);

      const existing = map.get(key) || {
        key,
        name: item.name,
        aisle,
        unit: conv.unit,
        qty: 0,
        packSize: meta.packSize || Number(item.packSize) || 1,
        packUnit: meta.packUnit || normalizeUnit(item.packUnit || conv.unit),
        packPrice: Number(item.packPrice) || meta.packPrice || 0,
        stores: Array.isArray(item.stores) && item.stores.length ? item.stores : meta.stores || []
      };

      existing.qty += conv.qty;
      map.set(key, existing);
    }

    Object.keys(schedule).forEach((day) => {
      if (!includedDays[day]) return;
      const dayMeals = schedule[day] || {};
      Object.keys(dayMeals).forEach((slot) => {
        const entry = dayMeals[slot];
        if (!entry || !entry.dish) return;
        const recipe = recipes[entry.dish];
        if (!recipe || !Array.isArray(recipe.ingredients)) return;
        const portions = Number(entry.portions) || Number(state.householdSize) || 4;
        const base = Number(recipe.baseServings) || 4;
        const scale = (portions / base) * (householdScale / (Number(state.householdSize) / 4));
        recipe.ingredients.forEach((ing) => addEntry(ing, scale));
      });
    });

    (state.manualItems || []).forEach((item) => addEntry(item, 1));

    const items = Array.from(map.values()).map((row) => {
      const packsNeeded = Math.max(1, Math.ceil(row.qty / (row.packSize || 1)));
      const estCost = Number((packsNeeded * row.packPrice).toFixed(2));
      return Object.assign({}, row, {
        packsNeeded,
        estCost,
        displayQty: formatDisplayQty(row)
      });
    });

    const estTotal = Number(items.reduce((sum, x) => sum + x.estCost, 0).toFixed(2));
    return { items, estTotal };
  }

  global.TastyGroceries = {
    CATALOG,
    normalizeName,
    normalizeUnit,
    normalizeAisle,
    formatUsFraction,
    aggregateGroceries
  };
})(window);