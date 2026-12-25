      const INITIAL_RECIPES = {
        // --- BREAKFASTS (5) ---
        "Greek Yogurt Berry Parfait & Granola": {
          name: "Greek Yogurt Berry Parfait & Granola",
          mealCategory: "Breakfast",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten", "Tree Nuts"],
          instructions: "Spoon Greek yogurt into bowls and top with fresh strawberries, blueberries, and crunchy granola just before eating.",
          ingredients: [
            { name: "Greek yogurt", qty: 32, unit: "oz", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "oz", packPrice: 5.49, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Granola", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 4.49, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Strawberries", qty: 1, unit: "pint", aisle: "Produce", packSize: 1, packUnit: "pint", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Blueberries", qty: 1, unit: "pint", aisle: "Produce", packSize: 1, packUnit: "pint", packPrice: 3.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] }
          ]
        },
        "Scrambled Eggs, Bacon & Toast": {
          name: "Scrambled Eggs, Bacon & Toast",
          mealCategory: "Breakfast",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Eggs", "Gluten"],
          instructions: "Crisp the bacon in a skillet. Whisk eggs and scramble gently in melted butter until softly set; serve alongside toasted whole wheat bread.",
          ingredients: [
            { name: "Large eggs", qty: 8, unit: "whole", aisle: "Dairy & Refrigerated", packSize: 12, packUnit: "whole", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Bacon", qty: 1, unit: "pack", aisle: "Meat & Seafood", packSize: 1, packUnit: "pack", packPrice: 5.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Whole wheat bread", qty: 8, unit: "slices", aisle: "Bakery & Bread", packSize: 16, packUnit: "slices", packPrice: 3.69, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Fluffy Pancakes & Breakfast Sausage": {
          name: "Fluffy Pancakes & Breakfast Sausage",
          mealCategory: "Breakfast",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Eggs", "Gluten"],
          instructions: "Whisk pancake mix with milk and egg until just combined. Cook pancakes on a lightly oiled griddle while browning sausage links in a skillet.",
          ingredients: [
            { name: "Pancake mix", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.29, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Whole milk", qty: 1.5, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 8, packUnit: "cups", packPrice: 3.89, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Large eggs", qty: 1, unit: "whole", aisle: "Dairy & Refrigerated", packSize: 12, packUnit: "whole", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Breakfast sausage links", qty: 1, unit: "pack", aisle: "Meat & Seafood", packSize: 1, packUnit: "pack", packPrice: 5.49, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Cheesy Egg & Chorizo Breakfast Burritos": {
          name: "Cheesy Egg & Chorizo Breakfast Burritos",
          mealCategory: "Breakfast",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Eggs", "Gluten"],
          instructions: "Sauté chorizo until cooked through, pour in beaten eggs, and scramble with shredded cheddar. Spoon into warm flour tortillas and roll.",
          ingredients: [
            { name: "Large eggs", qty: 8, unit: "whole", aisle: "Dairy & Refrigerated", packSize: 12, packUnit: "whole", packPrice: 4.29, stores: ["Safeway", "Cardenas Markets", "Target"] },
            { name: "Breakfast chorizo", qty: 0.75, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 4.99, stores: ["Cardenas Markets", "Safeway", "Lucky"] },
            { name: "Flour tortillas", qty: 4, unit: "whole", aisle: "Bakery & Bread", packSize: 8, packUnit: "whole", packPrice: 3.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Shredded cheddar", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Cinnamon Banana Oatmeal Bowls": {
          name: "Cinnamon Banana Oatmeal Bowls",
          mealCategory: "Breakfast",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Simmer rolled oats with milk and cinnamon until creamy. Slice ripe bananas over the top and drizzle lightly with honey.",
          ingredients: [
            { name: "Rolled oats", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 10, packUnit: "cups", packPrice: 3.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Whole milk", qty: 4, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 8, packUnit: "cups", packPrice: 3.89, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Bananas", qty: 3, unit: "whole", aisle: "Produce", packSize: 5, packUnit: "whole", packPrice: 1.79, stores: ["Trader Joe's", "Safeway", "Cardenas Markets"] },
            { name: "Ground cinnamon", qty: 1, unit: "tsp", aisle: "Spices & Condiments", packSize: 20, packUnit: "tsp", packPrice: 2.99, stores: ["Safeway", "Target", "Whole Foods Market"] }
          ]
        },

        // --- LUNCHES (15) ---
        "Chicken Caesar Salad": {
          name: "Chicken Caesar Salad",
          mealCategory: "Lunch",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten", "Fish"],
          instructions: "Season and pan-sear sliced chicken breast until golden. Chop romaine lettuce and toss with Caesar dressing and shaved parmesan. Top with warm chicken and serve immediately.",
          ingredients: [
            { name: "Grilled chicken strips", qty: 1, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 7.49, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Romaine lettuce", qty: 2, unit: "heads", aisle: "Produce", packSize: 2, packUnit: "heads", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Caesar dressing", qty: 0.5, unit: "cup", aisle: "Spices & Condiments", packSize: 1.5, packUnit: "cups", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Shaved parmesan", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.49, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] }
          ]
        },
        "Hearty Chicken Noodle Soup": {
          name: "Hearty Chicken Noodle Soup",
          mealCategory: "Lunch",
          baseServings: 4,
          saved: true,
          allergens: ["Gluten", "Eggs"],
          instructions: "Simmer diced carrots and chicken breast in chicken broth for 18 minutes. Shred the chicken, return to pot with egg noodles, and simmer until tender.",
          ingredients: [
            { name: "Chicken breast", qty: 1, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Chicken broth", qty: 6, unit: "cups", aisle: "Pantry & Grains", packSize: 4, packUnit: "cups", packPrice: 2.79, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Carrots", qty: 3, unit: "whole", aisle: "Produce", packSize: 6, packUnit: "whole", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Egg noodles", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 2.99, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Turkey Avocado Club Wraps": {
          name: "Turkey Avocado Club Wraps",
          mealCategory: "Lunch",
          baseServings: 4,
          saved: true,
          allergens: ["Gluten"],
          instructions: "Cook bacon until crisp and drain. Layer deli turkey, bacon, and sliced avocado onto flour tortillas, roll tightly, and halve.",
          ingredients: [
            { name: "Deli sliced turkey", qty: 0.75, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Large flour tortillas", qty: 4, unit: "whole", aisle: "Bakery & Bread", packSize: 6, packUnit: "whole", packPrice: 3.79, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Avocado", qty: 2, unit: "whole", aisle: "Produce", packSize: 4, packUnit: "whole", packPrice: 4.49, stores: ["Cardenas Markets", "Trader Joe's", "Safeway"] },
            { name: "Bacon", qty: 6, unit: "slices", aisle: "Meat & Seafood", packSize: 12, packUnit: "slices", packPrice: 5.99, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Crispy Tuna Melts on Sourdough": {
          name: "Crispy Tuna Melts on Sourdough",
          mealCategory: "Lunch",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Eggs", "Gluten", "Fish"],
          instructions: "Mix drained tuna with mayonnaise, mound onto sourdough slices, top with cheddar cheese, and toast in a skillet or broiler until bubbly.",
          ingredients: [
            { name: "Canned albacore tuna", qty: 2, unit: "cans", aisle: "Pantry & Grains", packSize: 2, packUnit: "cans", packPrice: 4.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Sourdough bread", qty: 8, unit: "slices", aisle: "Bakery & Bread", packSize: 12, packUnit: "slices", packPrice: 4.49, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Sliced cheddar cheese", qty: 4, unit: "slices", aisle: "Dairy & Refrigerated", packSize: 12, packUnit: "slices", packPrice: 3.79, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Mayonnaise", qty: 0.33, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Cheesy Chicken Quesadillas": {
          name: "Cheesy Chicken Quesadillas",
          mealCategory: "Lunch",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Layer shredded chicken and shredded cheddar inside flour tortillas. Toast on a medium skillet until golden and cheese melts, then slice into wedges.",
          ingredients: [
            { name: "Shredded rotisserie chicken", qty: 1, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 7.49, stores: ["Safeway", "Lucky", "Whole Foods Market"] },
            { name: "Flour tortillas", qty: 4, unit: "whole", aisle: "Bakery & Bread", packSize: 8, packUnit: "whole", packPrice: 3.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Shredded cheddar", qty: 1.5, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Salsa", qty: 0.5, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Cardenas Markets"] }
          ]
        },
        "Caprese Grilled Cheese & Tomato Soup": {
          name: "Caprese Grilled Cheese & Tomato Soup",
          mealCategory: "Lunch",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Warm tomato soup in a saucepan. Assemble bread with sliced mozzarella and tomato, butter the outside, and toast until golden brown.",
          ingredients: [
            { name: "Tomato soup", qty: 2, unit: "cans", aisle: "Pantry & Grains", packSize: 2, packUnit: "cans", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Whole wheat bread", qty: 8, unit: "slices", aisle: "Bakery & Bread", packSize: 16, packUnit: "slices", packPrice: 3.69, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Sliced mozzarella", qty: 4, unit: "slices", aisle: "Dairy & Refrigerated", packSize: 8, packUnit: "slices", packPrice: 3.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Roma tomatoes", qty: 2, unit: "whole", aisle: "Produce", packSize: 4, packUnit: "whole", packPrice: 2.49, stores: ["Safeway", "Cardenas Markets", "Trader Joe's"] }
          ]
        },
        "Mediterranean Chickpea & Cucumber Bowls": {
          name: "Mediterranean Chickpea & Cucumber Bowls",
          mealCategory: "Lunch",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Rinse chickpeas and dice cucumber and tomatoes. Toss over greens with feta cheese and olive oil, then serve in bowls.",
          ingredients: [
            { name: "Chickpeas", qty: 2, unit: "cans", aisle: "Pantry & Grains", packSize: 2, packUnit: "cans", packPrice: 2.79, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "English cucumber", qty: 1, unit: "whole", aisle: "Produce", packSize: 2, packUnit: "whole", packPrice: 2.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Crumbled feta cheese", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 3.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Ham, Swiss & Apple Panini": {
          name: "Ham, Swiss & Apple Panini",
          mealCategory: "Lunch",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Layer sliced deli ham, Swiss cheese, and thin apple slices between bread. Press on a grill pan until melted and crisp.",
          ingredients: [
            { name: "Deli sliced ham", qty: 0.75, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.49, stores: ["Safeway", "Lucky", "Target"] },
            { name: "Sliced Swiss cheese", qty: 4, unit: "slices", aisle: "Dairy & Refrigerated", packSize: 12, packUnit: "slices", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Honeycrisp apples", qty: 1, unit: "whole", aisle: "Produce", packSize: 4, packUnit: "whole", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Sourdough bread", qty: 8, unit: "slices", aisle: "Bakery & Bread", packSize: 12, packUnit: "slices", packPrice: 4.49, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] }
          ]
        },
        "Southwest Black Bean & Corn Salad": {
          name: "Southwest Black Bean & Corn Salad",
          mealCategory: "Lunch",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Combine rinsed black beans, sweet corn, diced bell pepper, and chopped cilantro. Squeeze fresh lime juice over top and toss.",
          ingredients: [
            { name: "Black beans", qty: 2, unit: "cans", aisle: "Pantry & Grains", packSize: 2, packUnit: "cans", packPrice: 2.59, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Sweet corn kernels", qty: 1.5, unit: "cups", aisle: "Frozen", packSize: 4, packUnit: "cups", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Bell peppers", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Fresh limes", qty: 2, unit: "whole", aisle: "Produce", packSize: 6, packUnit: "whole", packPrice: 1.99, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] }
          ]
        },
        "Teriyaki Chicken & Edamame Rice Bowl": {
          name: "Teriyaki Chicken & Edamame Rice Bowl",
          mealCategory: "Lunch",
          baseServings: 4,
          saved: true,
          allergens: ["Soy"],
          instructions: "Simmer jasmine rice until tender. Pan-sear diced chicken with shelled edamame and teriyaki glaze, then spoon over rice.",
          ingredients: [
            { name: "Chicken breast", qty: 1, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Jasmine rice", qty: 1.5, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Shelled edamame", qty: 1, unit: "cup", aisle: "Frozen", packSize: 3, packUnit: "cups", packPrice: 2.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Teriyaki sauce", qty: 0.33, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Target"] }
          ]
        },
        "Egg Salad Sandwiches on Whole Wheat": {
          name: "Egg Salad Sandwiches on Whole Wheat",
          mealCategory: "Lunch",
          baseServings: 4,
          saved: true,
          allergens: ["Eggs", "Gluten"],
          instructions: "Hard-boil eggs, cool, and mash with mayonnaise and mustard. Spread generously between whole wheat bread slices with crisp lettuce.",
          ingredients: [
            { name: "Large eggs", qty: 6, unit: "whole", aisle: "Dairy & Refrigerated", packSize: 12, packUnit: "whole", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Mayonnaise", qty: 0.25, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Whole wheat bread", qty: 8, unit: "slices", aisle: "Bakery & Bread", packSize: 16, packUnit: "slices", packPrice: 3.69, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Romaine lettuce", qty: 1, unit: "head", aisle: "Produce", packSize: 2, packUnit: "heads", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "BBQ Pulled Chicken Sliders": {
          name: "BBQ Pulled Chicken Sliders",
          mealCategory: "Lunch",
          baseServings: 4,
          saved: true,
          allergens: ["Gluten"],
          instructions: "Warm shredded chicken with barbecue sauce until saucy and hot. Pile onto slider buns and serve with crunchy coleslaw.",
          ingredients: [
            { name: "Shredded rotisserie chicken", qty: 1, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 7.49, stores: ["Safeway", "Lucky", "Whole Foods Market"] },
            { name: "BBQ sauce", qty: 0.5, unit: "cup", aisle: "Spices & Condiments", packSize: 3, packUnit: "cups", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Slider buns", qty: 8, unit: "whole", aisle: "Bakery & Bread", packSize: 12, packUnit: "whole", packPrice: 3.99, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Coleslaw mix", qty: 1, unit: "bag", aisle: "Produce", packSize: 1, packUnit: "bag", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Creamy Pesto Pasta & Cherry Tomatoes": {
          name: "Creamy Pesto Pasta & Cherry Tomatoes",
          mealCategory: "Lunch",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten", "Tree Nuts"],
          instructions: "Cook penne pasta until tender and reserve a splash of cooking water. Toss pasta with basil pesto and halved cherry tomatoes.",
          ingredients: [
            { name: "Penne pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Basil pesto", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.49, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Cherry tomatoes", qty: 1, unit: "pint", aisle: "Produce", packSize: 1, packUnit: "pint", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Lemon Herb Chicken & Quinoa Salad": {
          name: "Lemon Herb Chicken & Quinoa Salad",
          mealCategory: "Lunch",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Simmer quinoa until fluffy. Dice cooked chicken and toss with quinoa, chopped parsley, olive oil, and fresh lemon juice.",
          ingredients: [
            { name: "Quinoa", qty: 1.5, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Chicken breast", qty: 1, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Fresh parsley", qty: 1, unit: "bunch", aisle: "Produce", packSize: 1, packUnit: "bunch", packPrice: 1.49, stores: ["Safeway", "Whole Foods Market", "Cardenas Markets"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "Beef & Cheddar Melt Wraps": {
          name: "Beef & Cheddar Melt Wraps",
          mealCategory: "Lunch",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Layer sliced roast beef, cheddar cheese, and baby spinach inside tortillas. Warm briefly until cheese softens and wrap.",
          ingredients: [
            { name: "Deli roast beef", qty: 0.75, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 7.49, stores: ["Safeway", "Lucky", "Whole Foods Market"] },
            { name: "Sliced cheddar cheese", qty: 4, unit: "slices", aisle: "Dairy & Refrigerated", packSize: 12, packUnit: "slices", packPrice: 3.79, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Baby spinach", qty: 2, unit: "cups", aisle: "Produce", packSize: 6, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Large flour tortillas", qty: 4, unit: "whole", aisle: "Bakery & Bread", packSize: 6, packUnit: "whole", packPrice: 3.79, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },

        // --- SNACKS (5) ---
        "Apple Slices with Peanut Butter & Trail Mix": {
          name: "Apple Slices with Peanut Butter & Trail Mix",
          mealCategory: "Snack",
          baseServings: 4,
          saved: true,
          allergens: ["Peanuts", "Tree Nuts"],
          instructions: "Core and slice apples into wedges. Portion peanut butter for dipping and pair with a handful of trail mix.",
          ingredients: [
            { name: "Honeycrisp apples", qty: 4, unit: "whole", aisle: "Produce", packSize: 4, packUnit: "whole", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Peanut butter", qty: 0.5, unit: "cup", aisle: "Pantry & Grains", packSize: 4, packUnit: "cups", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Trail mix", qty: 1, unit: "bag", aisle: "Pantry & Grains", packSize: 1, packUnit: "bag", packPrice: 4.79, stores: ["Trader Joe's", "Target", "Safeway"] }
          ]
        },
        "Tortilla Chips & Fresh Guacamole": {
          name: "Tortilla Chips & Fresh Guacamole",
          mealCategory: "Snack",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Mash ripe avocados with lime juice, diced tomato, and salt until chunky. Serve alongside crispy tortilla chips.",
          ingredients: [
            { name: "Avocado", qty: 3, unit: "whole", aisle: "Produce", packSize: 4, packUnit: "whole", packPrice: 4.49, stores: ["Cardenas Markets", "Trader Joe's", "Whole Foods Market"] },
            { name: "Tortilla chips", qty: 1, unit: "bag", aisle: "Pantry & Grains", packSize: 1, packUnit: "bag", packPrice: 3.49, stores: ["Trader Joe's", "Cardenas Markets", "Safeway"] },
            { name: "Fresh limes", qty: 1, unit: "whole", aisle: "Produce", packSize: 6, packUnit: "whole", packPrice: 1.99, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] }
          ]
        },
        "Hummus, Carrots & Cucumber Dippers": {
          name: "Hummus, Carrots & Cucumber Dippers",
          mealCategory: "Snack",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Cut baby carrots and cucumber into snack sticks and arrange around a bowl of creamy hummus.",
          ingredients: [
            { name: "Hummus", qty: 1, unit: "tub", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "tub", packPrice: 3.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Baby carrots", qty: 1, unit: "bag", aisle: "Produce", packSize: 1, packUnit: "bag", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "English cucumber", qty: 1, unit: "whole", aisle: "Produce", packSize: 2, packUnit: "whole", packPrice: 2.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Cheddar Cheese Cubes & Crackers": {
          name: "Cheddar Cheese Cubes & Crackers",
          mealCategory: "Snack",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Cube sharp cheddar cheese and serve with crisp crackers and a handful of red grapes.",
          ingredients: [
            { name: "Shredded cheddar", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Crackers", qty: 1, unit: "box", aisle: "Pantry & Grains", packSize: 1, packUnit: "box", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Red seedless grapes", qty: 1, unit: "lb", aisle: "Produce", packSize: 2, packUnit: "lb", packPrice: 4.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Stovetop Butter Popcorn": {
          name: "Stovetop Butter Popcorn",
          mealCategory: "Snack",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Heat oil in a large covered pot, pop popcorn kernels until popping slows, and toss with melted butter and a pinch of salt.",
          ingredients: [
            { name: "Popcorn kernels", qty: 0.5, unit: "cup", aisle: "Pantry & Grains", packSize: 4, packUnit: "cups", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Olive oil", qty: 1, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },

        // --- DINNERS (70) ---
        "Chicken Fajitas": {
          name: "Chicken Fajitas",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Slice chicken breast, bell peppers, and onions into strips. Sauté in olive oil with fajita seasoning until tender and slightly charred. Warm flour tortillas and serve with sour cream.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Bell peppers", qty: 3, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Yellow onion", qty: 1, unit: "whole", aisle: "Produce", packSize: 1, packUnit: "whole", packPrice: 1.29, stores: ["Safeway", "Cardenas Markets", "Trader Joe's"] },
            { name: "Flour tortillas", qty: 8, unit: "whole", aisle: "Bakery & Bread", packSize: 8, packUnit: "whole", packPrice: 3.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Fajita seasoning", qty: 1, unit: "packet", aisle: "Spices & Condiments", packSize: 1, packUnit: "packet", packPrice: 1.49, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Sour cream", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 2.99, stores: ["Safeway", "Cardenas Markets", "Target"] }
          ]
        },
        "Chicken Stir-Fry with Rice": {
          name: "Chicken Stir-Fry with Rice",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Soy"],
          instructions: "Simmer jasmine rice until tender and fluffy. Sear diced chicken with minced garlic, add stir-fry veggies, and toss with soy sauce and sesame oil over high heat.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Stir-fry vegetable mix", qty: 1, unit: "bag", aisle: "Produce", packSize: 1, packUnit: "bag", packPrice: 3.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Soy sauce", qty: 0.33, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Garlic", qty: 2, unit: "cloves", aisle: "Produce", packSize: 6, packUnit: "cloves", packPrice: 0.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Sesame oil", qty: 1, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 4.79, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] }
          ]
        },
        "Creamy Chicken Alfredo Pasta": {
          name: "Creamy Chicken Alfredo Pasta",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Boil fettuccine in salted water until al dente. Pan-sear sliced chicken, stir in Alfredo sauce and parmesan until smooth, and toss with pasta and chopped parsley.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Fettuccine pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Alfredo sauce", qty: 1, unit: "jar", aisle: "Spices & Condiments", packSize: 1, packUnit: "jar", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Grated parmesan", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Fresh parsley", qty: 1, unit: "bunch", aisle: "Produce", packSize: 1, packUnit: "bunch", packPrice: 1.49, stores: ["Safeway", "Whole Foods Market", "Cardenas Markets"] }
          ]
        },
        "Spaghetti & Meat Sauce": {
          name: "Spaghetti & Meat Sauce",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Brown ground beef with sliced mushrooms until cooked through. Stir in marinara sauce and simmer 15 minutes. Serve ladled over boiled spaghetti.",
          ingredients: [
            { name: "Ground beef", qty: 1, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Spaghetti", qty: 1, unit: "box", aisle: "Pantry & Grains", packSize: 1, packUnit: "box", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Marinara sauce", qty: 1, unit: "jar", aisle: "Spices & Condiments", packSize: 1, packUnit: "jar", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Sliced mushrooms", qty: 1, unit: "cup", aisle: "Produce", packSize: 2, packUnit: "cups", packPrice: 2.79, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Beef Tacos & Spanish Rice": {
          name: "Beef Tacos & Spanish Rice",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Cook long-grain rice with seasoning until tender. Brown ground beef until savory and spoon into warm tortillas with shredded cheddar.",
          ingredients: [
            { name: "Ground beef", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Corn/flour tortillas", qty: 12, unit: "whole", aisle: "Bakery & Bread", packSize: 12, packUnit: "whole", packPrice: 3.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Long-grain white rice", qty: 1, unit: "cup", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Cardenas Markets", "Target"] },
            { name: "Shredded cheddar", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Sheet-Pan Salmon & Asparagus": {
          name: "Sheet-Pan Salmon & Asparagus",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Fish"],
          instructions: "Roast baby potatoes for 12 minutes, add asparagus and salmon fillets with lemon slices, and bake at 400°F until salmon flakes easily.",
          ingredients: [
            { name: "Salmon fillets", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 11.99, stores: ["Whole Foods Market", "Safeway", "Trader Joe's"] },
            { name: "Asparagus", qty: 1, unit: "bunch", aisle: "Produce", packSize: 1, packUnit: "bunch", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Baby potatoes", qty: 1, unit: "lb", aisle: "Produce", packSize: 1.5, packUnit: "lb", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "Classic Beef Burgers & Fries": {
          name: "Classic Beef Burgers & Fries",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Bake frozen french fries until crisp. Sear beef patties to desired doneness, melt cheddar on top, and serve on toasted burger buns.",
          ingredients: [
            { name: "Ground beef patties", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 9.49, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Burger buns", qty: 6, unit: "whole", aisle: "Bakery & Bread", packSize: 6, packUnit: "whole", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Sliced cheddar cheese", qty: 6, unit: "slices", aisle: "Dairy & Refrigerated", packSize: 12, packUnit: "slices", packPrice: 3.79, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Frozen french fries", qty: 1, unit: "bag", aisle: "Frozen", packSize: 1, packUnit: "bag", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Carne Asada Burritos": {
          name: "Carne Asada Burritos",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Sear steak over high heat, rest briefly, and slice thinly. Layer with warmed pinto beans and sliced avocado inside large flour tortillas.",
          ingredients: [
            { name: "Flank/skirt steak", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 13.99, stores: ["Cardenas Markets", "Safeway", "Whole Foods Market"] },
            { name: "Large flour tortillas", qty: 6, unit: "whole", aisle: "Bakery & Bread", packSize: 6, packUnit: "whole", packPrice: 3.79, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Pinto beans", qty: 1, unit: "can", aisle: "Pantry & Grains", packSize: 1, packUnit: "can", packPrice: 1.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Avocado", qty: 1, unit: "whole", aisle: "Produce", packSize: 4, packUnit: "whole", packPrice: 4.49, stores: ["Cardenas Markets", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Classic Meatloaf & Mashed Potatoes": {
          name: "Classic Meatloaf & Mashed Potatoes",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Eggs", "Gluten"],
          instructions: "Mix ground beef, breadcrumbs, and egg, top with ketchup, and bake until cooked through. Boil potatoes and mash with butter and milk.",
          ingredients: [
            { name: "Ground beef", qty: 2, unit: "lb", aisle: "Meat & Seafood", packSize: 2, packUnit: "lb", packPrice: 12.99, stores: ["Safeway", "Lucky", "Target"] },
            { name: "Russet potatoes", qty: 2, unit: "lb", aisle: "Produce", packSize: 5, packUnit: "lb", packPrice: 3.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Large eggs", qty: 2, unit: "whole", aisle: "Dairy & Refrigerated", packSize: 12, packUnit: "whole", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Butter", qty: 3, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Teriyaki Beef & Broccoli": {
          name: "Teriyaki Beef & Broccoli",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Soy"],
          instructions: "Cook rice until fluffy. Sear sliced flank steak and broccoli florets, toss with teriyaki sauce until glossy, and serve over rice.",
          ingredients: [
            { name: "Flank/skirt steak", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 13.99, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Broccoli crowns", qty: 2, unit: "whole", aisle: "Produce", packSize: 2, packUnit: "whole", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Long-grain white rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Teriyaki sauce", qty: 0.5, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Target"] }
          ]
        },
        "BBQ Pulled Pork Sandwiches": {
          name: "BBQ Pulled Pork Sandwiches",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Gluten"],
          instructions: "Simmer pork shoulder in BBQ sauce until tender and easily shredded. Serve on brioche buns alongside crisp coleslaw.",
          ingredients: [
            { name: "Pork shoulder", qty: 2, unit: "lb", aisle: "Meat & Seafood", packSize: 2, packUnit: "lb", packPrice: 9.99, stores: ["Safeway", "Lucky", "Cardenas Markets"] },
            { name: "BBQ sauce", qty: 1, unit: "cup", aisle: "Spices & Condiments", packSize: 3, packUnit: "cups", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Brioche buns", qty: 6, unit: "whole", aisle: "Bakery & Bread", packSize: 6, packUnit: "whole", packPrice: 4.29, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Coleslaw mix", qty: 1, unit: "bag", aisle: "Produce", packSize: 1, packUnit: "bag", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Classic Beef Chili & Cornbread": {
          name: "Classic Beef Chili & Cornbread",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Eggs", "Gluten"],
          instructions: "Brown ground beef with onion and garlic, stir in kidney beans and diced tomatoes, and simmer 25 minutes. Bake cornbread alongside.",
          ingredients: [
            { name: "Ground beef", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Lucky", "Cardenas Markets"] },
            { name: "Kidney beans", qty: 2, unit: "cans", aisle: "Pantry & Grains", packSize: 2, packUnit: "cans", packPrice: 2.69, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Diced tomatoes", qty: 1, unit: "can", aisle: "Pantry & Grains", packSize: 1, packUnit: "can", packPrice: 1.79, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Cornbread mix", qty: 1, unit: "box", aisle: "Pantry & Grains", packSize: 1, packUnit: "box", packPrice: 1.99, stores: ["Trader Joe's", "Safeway", "Target"] }
          ]
        },
        "Lemon Garlic Baked Chicken & Rice": {
          name: "Lemon Garlic Baked Chicken & Rice",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Season chicken thighs with garlic, lemon, and butter, then bake until golden. Serve over steamed jasmine rice with green beans.",
          ingredients: [
            { name: "Bone-in chicken thighs", qty: 2, unit: "lb", aisle: "Meat & Seafood", packSize: 2, packUnit: "lb", packPrice: 7.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Baked Ziti with Italian Sausage": {
          name: "Baked Ziti with Italian Sausage",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Boil ziti until slightly underdone. Brown Italian sausage, toss with marinara and pasta, top with mozzarella, and bake until bubbling.",
          ingredients: [
            { name: "Italian sausage", qty: 1, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Penne pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Marinara sauce", qty: 1.5, unit: "cups", aisle: "Spices & Condiments", packSize: 3, packUnit: "cups", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Shredded mozzarella", qty: 1.5, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Garlic Butter Shrimp & Linguine": {
          name: "Garlic Butter Shrimp & Linguine",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten", "Shellfish"],
          instructions: "Boil pasta until al dente. Sauté peeled shrimp in butter and garlic for 3 minutes until pink, squeeze lemon over top, and toss with pasta.",
          ingredients: [
            { name: "Peeled shrimp", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 10.99, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Spaghetti", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Butter", qty: 3, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "Chicken Enchiladas Verdes": {
          name: "Chicken Enchiladas Verdes",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Fill warm tortillas with shredded chicken and jack cheese, roll into a baking dish, pour salsa verde over top, and bake until hot.",
          ingredients: [
            { name: "Shredded rotisserie chicken", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 7.49, stores: ["Safeway", "Lucky", "Whole Foods Market"] },
            { name: "Corn/flour tortillas", qty: 8, unit: "whole", aisle: "Bakery & Bread", packSize: 12, packUnit: "whole", packPrice: 3.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Salsa verde", qty: 1.5, unit: "cups", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Cardenas Markets", "Trader Joe's", "Safeway"] },
            { name: "Shredded cheddar", qty: 1.5, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Crispy Pork Carnitas Bowls": {
          name: "Crispy Pork Carnitas Bowls",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Braise pork shoulder until tender, crisp in a hot skillet, and serve over rice with black beans, cilantro, and lime wedges.",
          ingredients: [
            { name: "Pork shoulder", qty: 2, unit: "lb", aisle: "Meat & Seafood", packSize: 2, packUnit: "lb", packPrice: 9.99, stores: ["Cardenas Markets", "Safeway", "Lucky"] },
            { name: "Long-grain white rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Cardenas Markets", "Target"] },
            { name: "Black beans", qty: 1, unit: "can", aisle: "Pantry & Grains", packSize: 2, packUnit: "cans", packPrice: 2.59, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Fresh limes", qty: 2, unit: "whole", aisle: "Produce", packSize: 6, packUnit: "whole", packPrice: 1.99, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] }
          ]
        },
        "Honey Mustard Chicken & Roasted Potatoes": {
          name: "Honey Mustard Chicken & Roasted Potatoes",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Toss baby potatoes and chicken with olive oil, honey, and mustard, then roast at 415°F until browned and cooked through.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Baby potatoes", qty: 1.5, unit: "lb", aisle: "Produce", packSize: 1.5, packUnit: "lb", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Honey", qty: 3, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 5.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Classic Beef Stroganoff over Egg Noodles": {
          name: "Classic Beef Stroganoff over Egg Noodles",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Eggs", "Gluten"],
          instructions: "Sear sliced steak and mushrooms, simmer briefly in broth, stir in sour cream off high heat, and ladle over buttered egg noodles.",
          ingredients: [
            { name: "Flank/skirt steak", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 13.99, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Egg noodles", qty: 3, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 2.99, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Sliced mushrooms", qty: 1.5, unit: "cups", aisle: "Produce", packSize: 2, packUnit: "cups", packPrice: 2.79, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Sour cream", qty: 0.75, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 2.99, stores: ["Safeway", "Cardenas Markets", "Target"] }
          ]
        },
        "Sesame Ginger Salmon & Jasmine Rice": {
          name: "Sesame Ginger Salmon & Jasmine Rice",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Fish", "Soy"],
          instructions: "Steam jasmine rice. Pan-sear salmon fillets and brush with soy sauce, sesame oil, and garlic until glazed and tender.",
          ingredients: [
            { name: "Salmon fillets", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 11.99, stores: ["Whole Foods Market", "Safeway", "Trader Joe's"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Soy sauce", qty: 0.25, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Sesame oil", qty: 1, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 4.79, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] }
          ]
        },
        "Sheet-Pan Sausage, Peppers & Potatoes": {
          name: "Sheet-Pan Sausage, Peppers & Potatoes",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Slice sausage, bell peppers, and baby potatoes, toss with olive oil, and roast on a sheet pan at 400°F for 25 minutes.",
          ingredients: [
            { name: "Italian sausage", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Bell peppers", qty: 2, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Baby potatoes", qty: 1.5, unit: "lb", aisle: "Produce", packSize: 1.5, packUnit: "lb", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Chicken Parmesan & Spaghetti": {
          name: "Chicken Parmesan & Spaghetti",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Eggs", "Gluten"],
          instructions: "Bread chicken cutlets, pan-fry until golden, top with marinara and mozzarella, and melt until bubbly. Serve over spaghetti.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Spaghetti", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Marinara sauce", qty: 1.5, unit: "cups", aisle: "Spices & Condiments", packSize: 3, packUnit: "cups", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Shredded mozzarella", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Steak Fajita Rice Bowls": {
          name: "Steak Fajita Rice Bowls",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Sear sliced steak and bell peppers with fajita seasoning. Serve over rice with black beans, cheddar, and sour cream.",
          ingredients: [
            { name: "Flank/skirt steak", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 13.99, stores: ["Cardenas Markets", "Safeway", "Whole Foods Market"] },
            { name: "Bell peppers", qty: 2, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Long-grain white rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Cardenas Markets", "Target"] },
            { name: "Sour cream", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 2.99, stores: ["Safeway", "Cardenas Markets", "Target"] }
          ]
        },
        "Creamy Tuscano Chicken & Gnocchi": {
          name: "Creamy Tuscano Chicken & Gnocchi",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Simmer gnocchi and diced chicken with sun-dried tomatoes or marinara and spinach until creamy and tender.",
          ingredients: [
            { name: "Chicken breast", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Potato gnocchi", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Baby spinach", qty: 3, unit: "cups", aisle: "Produce", packSize: 6, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Grated parmesan", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Sloppy Joes & Crispy Oven Fries": {
          name: "Sloppy Joes & Crispy Oven Fries",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Gluten"],
          instructions: "Bake frozen french fries until golden. Brown ground beef with onion and simmer in tangy tomato sauce; spoon onto burger buns.",
          ingredients: [
            { name: "Ground beef", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Lucky", "Cardenas Markets"] },
            { name: "Burger buns", qty: 6, unit: "whole", aisle: "Bakery & Bread", packSize: 6, packUnit: "whole", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Tomato sauce", qty: 1, unit: "can", aisle: "Pantry & Grains", packSize: 2, packUnit: "cans", packPrice: 2.39, stores: ["Safeway", "Cardenas Markets", "Target"] },
            { name: "Frozen french fries", qty: 1, unit: "bag", aisle: "Frozen", packSize: 1, packUnit: "bag", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Teriyaki Salmon & Steamed Broccoli": {
          name: "Teriyaki Salmon & Steamed Broccoli",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Fish", "Soy"],
          instructions: "Pan-sear salmon fillets with teriyaki glaze until flaky. Steam broccoli crowns until bright green and serve with rice.",
          ingredients: [
            { name: "Salmon fillets", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 11.99, stores: ["Whole Foods Market", "Safeway", "Trader Joe's"] },
            { name: "Broccoli crowns", qty: 2, unit: "whole", aisle: "Produce", packSize: 2, packUnit: "whole", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Teriyaki sauce", qty: 0.5, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Jasmine rice", qty: 1.5, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] }
          ]
        },
        "Pork Chop Skillet & Applesauce": {
          name: "Pork Chop Skillet & Applesauce",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Pan-sear pork chops in butter and garlic until cooked through. Serve with roasted baby potatoes and sweet applesauce.",
          ingredients: [
            { name: "Boneless pork chops", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Lucky", "Whole Foods Market"] },
            { name: "Baby potatoes", qty: 1, unit: "lb", aisle: "Produce", packSize: 1.5, packUnit: "lb", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Applesauce", qty: 1, unit: "cup", aisle: "Pantry & Grains", packSize: 3, packUnit: "cups", packPrice: 3.29, stores: ["Trader Joe's", "Safeway", "Target"] }
          ]
        },
        "Beef & Black Bean Tostadas": {
          name: "Beef & Black Bean Tostadas",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Brown seasoned ground beef and warm black beans. Crisp tortillas and layer beef, beans, shredded cheddar, and salsa.",
          ingredients: [
            { name: "Ground beef", qty: 1, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Corn/flour tortillas", qty: 8, unit: "whole", aisle: "Bakery & Bread", packSize: 12, packUnit: "whole", packPrice: 3.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Black beans", qty: 1, unit: "can", aisle: "Pantry & Grains", packSize: 2, packUnit: "cans", packPrice: 2.59, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Shredded cheddar", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Creamy Garlic Chicken & Penne": {
          name: "Creamy Garlic Chicken & Penne",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Cook penne until tender. Sear diced chicken with garlic and stir into a creamy parmesan pan sauce, then toss with pasta.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Penne pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Grated parmesan", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Garlic", qty: 4, unit: "cloves", aisle: "Produce", packSize: 6, packUnit: "cloves", packPrice: 0.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "Mediterranean Baked Cod & Potatoes": {
          name: "Mediterranean Baked Cod & Potatoes",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Fish"],
          instructions: "Roast baby potatoes with olive oil, then top with cod fillets, diced tomatoes, and lemon slices and bake until flaky.",
          ingredients: [
            { name: "Cod fillets", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 10.49, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Baby potatoes", qty: 1, unit: "lb", aisle: "Produce", packSize: 1.5, packUnit: "lb", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Roma tomatoes", qty: 2, unit: "whole", aisle: "Produce", packSize: 4, packUnit: "whole", packPrice: 2.49, stores: ["Safeway", "Cardenas Markets", "Trader Joe's"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "BBQ Chicken Flatbread Pizzas": {
          name: "BBQ Chicken Flatbread Pizzas",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Spread BBQ sauce over flatbreads, top with shredded chicken, red onion, and mozzarella, and bake at 425°F until crisp and bubbly.",
          ingredients: [
            { name: "Shredded rotisserie chicken", qty: 1, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 7.49, stores: ["Safeway", "Lucky", "Whole Foods Market"] },
            { name: "Flatbreads", qty: 4, unit: "whole", aisle: "Bakery & Bread", packSize: 4, packUnit: "whole", packPrice: 3.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "BBQ sauce", qty: 0.5, unit: "cup", aisle: "Spices & Condiments", packSize: 3, packUnit: "cups", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Shredded mozzarella", qty: 1.5, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Ginger Soy Meatballs & Rice": {
          name: "Ginger Soy Meatballs & Rice",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Eggs", "Gluten", "Soy"],
          instructions: "Bake beef meatballs until browned, toss in a savory soy sauce and honey glaze, and serve over steamed rice with broccoli.",
          ingredients: [
            { name: "Ground beef", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Long-grain white rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Cardenas Markets", "Target"] },
            { name: "Soy sauce", qty: 0.25, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Honey", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 5.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Cajun Chicken & Sausage Pasta": {
          name: "Cajun Chicken & Sausage Pasta",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Boil penne until tender. Sear sliced chicken and sausage with bell pepper and seasoning, then toss with pasta and parmesan.",
          ingredients: [
            { name: "Chicken breast", qty: 1, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Italian sausage", qty: 0.75, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Penne pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Bell peppers", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "Mexican Shredded Beef & Rice": {
          name: "Mexican Shredded Beef & Rice",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Simmer beef chuck or flank with salsa and cumin until tender and shreddable. Serve over rice with cilantro and cheese.",
          ingredients: [
            { name: "Flank/skirt steak", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 13.99, stores: ["Cardenas Markets", "Safeway", "Whole Foods Market"] },
            { name: "Salsa", qty: 1, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Cardenas Markets"] },
            { name: "Long-grain white rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Cardenas Markets", "Target"] },
            { name: "Cilantro", qty: 1, unit: "bunch", aisle: "Produce", packSize: 1, packUnit: "bunch", packPrice: 1.29, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] }
          ]
        },
        "Herb Roasted Turkey & Mashed Potatoes": {
          name: "Herb Roasted Turkey & Mashed Potatoes",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Roast turkey tenderloins with butter and herbs until juicy. Serve with creamy mashed potatoes and steamed green beans.",
          ingredients: [
            { name: "Deli sliced turkey", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Russet potatoes", qty: 2, unit: "lb", aisle: "Produce", packSize: 5, packUnit: "lb", packPrice: 3.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Butter", qty: 3, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Green beans", qty: 1, unit: "lb", aisle: "Produce", packSize: 1, packUnit: "lb", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Cheesy Beef & Potato Skillet": {
          name: "Cheesy Beef & Potato Skillet",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Dice potatoes and pan-fry until tender, brown ground beef in the same skillet, top with cheddar, and cover until melted.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Lucky", "Cardenas Markets"] },
            { name: "Baby potatoes", qty: 1.5, unit: "lb", aisle: "Produce", packSize: 1.5, packUnit: "lb", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Shredded cheddar", qty: 1.5, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Yellow onion", qty: 1, unit: "whole", aisle: "Produce", packSize: 1, packUnit: "whole", packPrice: 1.29, stores: ["Safeway", "Cardenas Markets", "Trader Joe's"] }
          ]
        },
        "Garlic Herb Salmon & Quinoa": {
          name: "Garlic Herb Salmon & Quinoa",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Fish"],
          instructions: "Simmer quinoa until fluffy. Bake salmon fillets brushed with olive oil, garlic, and lemon juice until tender.",
          ingredients: [
            { name: "Salmon fillets", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 11.99, stores: ["Whole Foods Market", "Safeway", "Trader Joe's"] },
            { name: "Quinoa", qty: 1.5, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Chicken & Broccoli Alfredo Bake": {
          name: "Chicken & Broccoli Alfredo Bake",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Toss cooked pasta, diced chicken, broccoli florets, and Alfredo sauce in a baking dish and bake until hot and lightly browned.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Fettuccine pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Broccoli crowns", qty: 2, unit: "whole", aisle: "Produce", packSize: 2, packUnit: "whole", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Alfredo sauce", qty: 1, unit: "jar", aisle: "Spices & Condiments", packSize: 1, packUnit: "jar", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Lucky"] }
          ]
        },
        "Crispy Fish Tacos & Cabbage Slaw": {
          name: "Crispy Fish Tacos & Cabbage Slaw",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Fish", "Gluten"],
          instructions: "Pan-sear white fish or salmon until crisp and flaky. Pile into warm tortillas with coleslaw mix, lime juice, and salsa.",
          ingredients: [
            { name: "Cod fillets", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 10.49, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Corn/flour tortillas", qty: 8, unit: "whole", aisle: "Bakery & Bread", packSize: 12, packUnit: "whole", packPrice: 3.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Coleslaw mix", qty: 1, unit: "bag", aisle: "Produce", packSize: 1, packUnit: "bag", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Fresh limes", qty: 2, unit: "whole", aisle: "Produce", packSize: 6, packUnit: "whole", packPrice: 1.99, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] }
          ]
        },
        "Sweet & Savory Pork Rice Bowls": {
          name: "Sweet & Savory Pork Rice Bowls",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Soy"],
          instructions: "Simmer jasmine rice. Pan-sear diced pork with soy sauce, honey, and garlic until glazed, then serve over rice with green beans.",
          ingredients: [
            { name: "Boneless pork chops", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Lucky", "Whole Foods Market"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Soy sauce", qty: 0.25, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Green beans", qty: 1, unit: "lb", aisle: "Produce", packSize: 1, packUnit: "lb", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Classic Beef Lasagna Skillet": {
          name: "Classic Beef Lasagna Skillet",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Brown ground beef and simmer with marinara sauce and broken pasta pieces until tender. Top with mozzarella and parmesan.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Lucky", "Cardenas Markets"] },
            { name: "Marinara sauce", qty: 1.5, unit: "cups", aisle: "Spices & Condiments", packSize: 3, packUnit: "cups", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Shredded mozzarella", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Grated parmesan", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Lemon Pepper Chicken & Asparagus": {
          name: "Lemon Pepper Chicken & Asparagus",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Sear chicken breasts with lemon pepper and butter until golden. Roast or sauté asparagus spears with lemon juice until tender-crisp.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Asparagus", qty: 1, unit: "bunch", aisle: "Produce", packSize: 1, packUnit: "bunch", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "Bacon Cheeseburger Pasta Skillet": {
          name: "Bacon Cheeseburger Pasta Skillet",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Crisp bacon and brown ground beef with onion. Stir in pasta, tomato sauce, and cheddar until creamy and hot.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Lucky", "Cardenas Markets"] },
            { name: "Bacon", qty: 6, unit: "slices", aisle: "Meat & Seafood", packSize: 12, packUnit: "slices", packPrice: 5.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Penne pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Shredded cheddar", qty: 1.5, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Southwest Chicken & Black Bean Skillet": {
          name: "Southwest Chicken & Black Bean Skillet",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Sauté diced chicken, bell pepper, black beans, and salsa in one skillet. Top with shredded cheddar and serve with lime.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Black beans", qty: 1, unit: "can", aisle: "Pantry & Grains", packSize: 2, packUnit: "cans", packPrice: 2.59, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Salsa", qty: 1, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Cardenas Markets"] },
            { name: "Shredded cheddar", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Pan-Seared Steak & Garlic Potatoes": {
          name: "Pan-Seared Steak & Garlic Potatoes",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Roast baby potatoes with garlic until golden. Sear steaks in a cast-iron skillet with butter, rest briefly, and slice.",
          ingredients: [
            { name: "Flank/skirt steak", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 13.99, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Baby potatoes", qty: 1.5, unit: "lb", aisle: "Produce", packSize: 1.5, packUnit: "lb", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Garlic", qty: 4, unit: "cloves", aisle: "Produce", packSize: 6, packUnit: "cloves", packPrice: 0.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "Garlic Shrimp & Rice Stir-Fry": {
          name: "Garlic Shrimp & Rice Stir-Fry",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Shellfish", "Soy"],
          instructions: "Steam jasmine rice. Stir-fry shrimp and mixed vegetables with garlic, soy sauce, and sesame oil until shrimp are opaque.",
          ingredients: [
            { name: "Peeled shrimp", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 10.99, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Stir-fry vegetable mix", qty: 1, unit: "bag", aisle: "Produce", packSize: 1, packUnit: "bag", packPrice: 3.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Soy sauce", qty: 0.25, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Baked Ranch Chicken & Potatoes": {
          name: "Baked Ranch Chicken & Potatoes",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Coat chicken breasts and diced potatoes with olive oil and ranch seasoning, then bake at 400°F until golden and tender.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Russet potatoes", qty: 1.5, unit: "lb", aisle: "Produce", packSize: 5, packUnit: "lb", packPrice: 3.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Sour cream", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 2.99, stores: ["Safeway", "Cardenas Markets", "Target"] }
          ]
        },
        "Italian Sausage & Pepper Hoagies": {
          name: "Italian Sausage & Pepper Hoagies",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Sauté Italian sausage links with sliced bell peppers and onions until browned. Pile into toasted buns with melted mozzarella.",
          ingredients: [
            { name: "Italian sausage", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Bell peppers", qty: 2, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Burger buns", qty: 4, unit: "whole", aisle: "Bakery & Bread", packSize: 6, packUnit: "whole", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Shredded mozzarella", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Creamy Pesto Chicken & Pasta": {
          name: "Creamy Pesto Chicken & Pasta",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten", "Tree Nuts"],
          instructions: "Boil pasta until al dente. Pan-sear diced chicken and toss with hot pasta, basil pesto, and cherry tomatoes.",
          ingredients: [
            { name: "Chicken breast", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Penne pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Basil pesto", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.49, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Cherry tomatoes", qty: 1, unit: "pint", aisle: "Produce", packSize: 1, packUnit: "pint", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Beef & Mushroom Rice Pilaf": {
          name: "Beef & Mushroom Rice Pilaf",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Brown ground beef and sliced mushrooms, stir in rice and chicken broth, cover, and simmer until liquid is absorbed.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Lucky", "Cardenas Markets"] },
            { name: "Sliced mushrooms", qty: 1.5, unit: "cups", aisle: "Produce", packSize: 2, packUnit: "cups", packPrice: 2.79, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Long-grain white rice", qty: 1.5, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Cardenas Markets", "Target"] },
            { name: "Chicken broth", qty: 3, unit: "cups", aisle: "Pantry & Grains", packSize: 4, packUnit: "cups", packPrice: 2.79, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Crispy Chicken Tenders & Green Beans": {
          name: "Crispy Chicken Tenders & Green Beans",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Bake or pan-sear chicken tenders until crisp and golden. Serve with garlic green beans and honey mustard or BBQ dip.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Green beans", qty: 1, unit: "lb", aisle: "Produce", packSize: 1, packUnit: "lb", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Honey", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 5.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Garlic Butter Steak & Broccoli": {
          name: "Garlic Butter Steak & Broccoli",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Sear sliced steak in butter and garlic until browned. Steam or sauté broccoli florets until tender and serve together.",
          ingredients: [
            { name: "Flank/skirt steak", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 13.99, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Broccoli crowns", qty: 2, unit: "whole", aisle: "Produce", packSize: 2, packUnit: "whole", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Garlic", qty: 3, unit: "cloves", aisle: "Produce", packSize: 6, packUnit: "cloves", packPrice: 0.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "Cheesy Taco Pasta Skillet": {
          name: "Cheesy Taco Pasta Skillet",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Brown ground beef with fajita seasoning, stir in cooked pasta, salsa, and black beans, and top with melted cheddar.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Penne pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Salsa", qty: 1, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Cardenas Markets"] },
            { name: "Shredded cheddar", qty: 1.5, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Lemon Herb Chicken & Quinoa Dinner": {
          name: "Lemon Herb Chicken & Quinoa Dinner",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Cook quinoa until tender. Pan-sear seasoned chicken breasts with lemon juice and parsley, then slice over quinoa.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Quinoa", qty: 1.5, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Fresh parsley", qty: 1, unit: "bunch", aisle: "Produce", packSize: 1, packUnit: "bunch", packPrice: 1.49, stores: ["Safeway", "Whole Foods Market", "Cardenas Markets"] }
          ]
        },
        "Baked Salmon & Garlic Green Beans": {
          name: "Baked Salmon & Garlic Green Beans",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Fish"],
          instructions: "Bake salmon fillets with olive oil and lemon for 14 minutes until flaky. Serve alongside sautéed garlic green beans.",
          ingredients: [
            { name: "Salmon fillets", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 11.99, stores: ["Whole Foods Market", "Safeway", "Trader Joe's"] },
            { name: "Green beans", qty: 1, unit: "lb", aisle: "Produce", packSize: 1, packUnit: "lb", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Pulled Pork & Cheddar Quesadillas": {
          name: "Pulled Pork & Cheddar Quesadillas",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Fill tortillas with BBQ pulled pork and shredded cheddar. Toast on a skillet until golden and crisp, then cut into wedges.",
          ingredients: [
            { name: "Pork shoulder", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 2, packUnit: "lb", packPrice: 9.99, stores: ["Safeway", "Lucky", "Cardenas Markets"] },
            { name: "Flour tortillas", qty: 6, unit: "whole", aisle: "Bakery & Bread", packSize: 8, packUnit: "whole", packPrice: 3.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Shredded cheddar", qty: 1.5, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] },
            { name: "BBQ sauce", qty: 0.5, unit: "cup", aisle: "Spices & Condiments", packSize: 3, packUnit: "cups", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Creamy Tomato Beef Macaroni": {
          name: "Creamy Tomato Beef Macaroni",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Brown ground beef with onion, stir in elbow/penne pasta, diced tomatoes, and broth, and simmer until pasta is tender.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Lucky", "Cardenas Markets"] },
            { name: "Penne pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Diced tomatoes", qty: 1, unit: "can", aisle: "Pantry & Grains", packSize: 1, packUnit: "can", packPrice: 1.79, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Shredded cheddar", qty: 0.75, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Teriyaki Chicken & Bell Pepper Stir-Fry": {
          name: "Teriyaki Chicken & Bell Pepper Stir-Fry",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Soy"],
          instructions: "Sear diced chicken and sliced bell peppers in a hot skillet, pour in teriyaki sauce, and serve over white rice.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Bell peppers", qty: 2, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Teriyaki sauce", qty: 0.5, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Long-grain white rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Cardenas Markets", "Target"] }
          ]
        },
        "Garlic Herb Pork Chops & Potatoes": {
          name: "Garlic Herb Pork Chops & Potatoes",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Roast baby potatoes until golden. Sear pork chops with garlic and butter until cooked through and serve warm.",
          ingredients: [
            { name: "Boneless pork chops", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Lucky", "Whole Foods Market"] },
            { name: "Baby potatoes", qty: 1.5, unit: "lb", aisle: "Produce", packSize: 1.5, packUnit: "lb", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Garlic", qty: 3, unit: "cloves", aisle: "Produce", packSize: 6, packUnit: "cloves", packPrice: 0.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Steak & Potato Fajita Skillet": {
          name: "Steak & Potato Fajita Skillet",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Gluten"],
          instructions: "Skillet-sear sliced steak, bell peppers, and diced potatoes with fajita seasoning until tender, then serve with tortillas.",
          ingredients: [
            { name: "Flank/skirt steak", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 13.99, stores: ["Cardenas Markets", "Safeway", "Whole Foods Market"] },
            { name: "Bell peppers", qty: 2, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Baby potatoes", qty: 1, unit: "lb", aisle: "Produce", packSize: 1.5, packUnit: "lb", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Flour tortillas", qty: 6, unit: "whole", aisle: "Bakery & Bread", packSize: 8, packUnit: "whole", packPrice: 3.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] }
          ]
        },
        "Spinach & Feta Chicken Pasta": {
          name: "Spinach & Feta Chicken Pasta",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Cook penne until tender. Sauté diced chicken with garlic and baby spinach, toss with pasta, and sprinkle with feta cheese.",
          ingredients: [
            { name: "Chicken breast", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Penne pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Baby spinach", qty: 3, unit: "cups", aisle: "Produce", packSize: 6, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Crumbled feta cheese", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 3.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] }
          ]
        },
        "Classic Beef & Bean Burritos": {
          name: "Classic Beef & Bean Burritos",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Brown seasoned ground beef and warm pinto beans. Spoon onto large flour tortillas with cheddar and salsa and roll up.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Pinto beans", qty: 1, unit: "can", aisle: "Pantry & Grains", packSize: 1, packUnit: "can", packPrice: 1.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Large flour tortillas", qty: 6, unit: "whole", aisle: "Bakery & Bread", packSize: 6, packUnit: "whole", packPrice: 3.79, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Shredded cheddar", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Honey Garlic Salmon & Asparagus": {
          name: "Honey Garlic Salmon & Asparagus",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Fish", "Soy"],
          instructions: "Roast asparagus spears alongside salmon fillets brushed with honey, garlic, and soy sauce until flaky and tender.",
          ingredients: [
            { name: "Salmon fillets", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 11.99, stores: ["Whole Foods Market", "Safeway", "Trader Joe's"] },
            { name: "Asparagus", qty: 1, unit: "bunch", aisle: "Produce", packSize: 1, packUnit: "bunch", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Honey", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 5.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Soy sauce", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 32, packUnit: "tbsp", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Creamy Chicken & Mushroom Pasta": {
          name: "Creamy Chicken & Mushroom Pasta",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Cook fettuccine until tender. Sauté sliced chicken and mushrooms, stir in Alfredo sauce and parmesan, and toss with pasta.",
          ingredients: [
            { name: "Chicken breast", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Sliced mushrooms", qty: 1.5, unit: "cups", aisle: "Produce", packSize: 2, packUnit: "cups", packPrice: 2.79, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Fettuccine pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Alfredo sauce", qty: 1, unit: "jar", aisle: "Spices & Condiments", packSize: 1, packUnit: "jar", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Lucky"] }
          ]
        },
        "Cheddar Melt Burgers & Salad": {
          name: "Cheddar Melt Burgers & Salad",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Grill or pan-sear beef patties with melted cheddar on burger buns. Serve with a crisp romaine salad.",
          ingredients: [
            { name: "Ground beef patties", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 9.49, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Burger buns", qty: 6, unit: "whole", aisle: "Bakery & Bread", packSize: 6, packUnit: "whole", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Sliced cheddar cheese", qty: 6, unit: "slices", aisle: "Dairy & Refrigerated", packSize: 12, packUnit: "slices", packPrice: 3.79, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Romaine lettuce", qty: 1, unit: "head", aisle: "Produce", packSize: 2, packUnit: "heads", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Sweet Chili Chicken & Rice": {
          name: "Sweet Chili Chicken & Rice",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Soy"],
          instructions: "Simmer jasmine rice. Sear diced chicken and broccoli, toss with sweet soy/honey glaze, and serve over rice.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Broccoli crowns", qty: 2, unit: "whole", aisle: "Produce", packSize: 2, packUnit: "whole", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Honey", qty: 3, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 5.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Baked Ziti Marinara": {
          name: "Baked Ziti Marinara",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Toss cooked penne with marinara sauce and mozzarella, transfer to a baking dish, and bake until bubbly and golden.",
          ingredients: [
            { name: "Penne pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Marinara sauce", qty: 2, unit: "cups", aisle: "Spices & Condiments", packSize: 3, packUnit: "cups", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Shredded mozzarella", qty: 1.5, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Grated parmesan", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Garlic Herb Cod & Rice Pilaf": {
          name: "Garlic Herb Cod & Rice Pilaf",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Fish"],
          instructions: "Simmer rice with broth until tender. Pan-sear cod fillets with garlic, lemon, and herbs until flaky.",
          ingredients: [
            { name: "Cod fillets", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 10.49, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Long-grain white rice", qty: 1.5, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Cardenas Markets", "Target"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Fresh parsley", qty: 1, unit: "bunch", aisle: "Produce", packSize: 1, packUnit: "bunch", packPrice: 1.49, stores: ["Safeway", "Whole Foods Market", "Cardenas Markets"] }
          ]
        },
        "Cheesy Beef & Salsa Skillet": {
          name: "Cheesy Beef & Salsa Skillet",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Brown ground beef with onion, stir in salsa and black beans, top with cheddar cheese, and serve with tortillas.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Salsa", qty: 1, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Cardenas Markets"] },
            { name: "Black beans", qty: 1, unit: "can", aisle: "Pantry & Grains", packSize: 2, packUnit: "cans", packPrice: 2.59, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Shredded cheddar", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Roasted Chicken & Veggie Medley": {
          name: "Roasted Chicken & Veggie Medley",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Toss chicken thighs, carrots, and bell peppers with olive oil and seasonings, then roast at 400°F until cooked through.",
          ingredients: [
            { name: "Bone-in chicken thighs", qty: 2, unit: "lb", aisle: "Meat & Seafood", packSize: 2, packUnit: "lb", packPrice: 7.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Carrots", qty: 3, unit: "whole", aisle: "Produce", packSize: 6, packUnit: "whole", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Bell peppers", qty: 2, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Creamy Garlic Mushroom Linguine": {
          name: "Creamy Garlic Mushroom Linguine",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Boil spaghetti until tender. Sauté sliced mushrooms and garlic in butter, stir in parmesan, and toss with pasta.",
          ingredients: [
            { name: "Spaghetti", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Sliced mushrooms", qty: 2, unit: "cups", aisle: "Produce", packSize: 2, packUnit: "cups", packPrice: 2.79, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Butter", qty: 3, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Grated parmesan", qty: 0.75, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Asada Fries & Carne Asada": {
          name: "Asada Fries & Carne Asada",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Bake frozen french fries until crisp. Sear sliced steak and layer over fries with cheddar, sour cream, and salsa.",
          ingredients: [
            { name: "Flank/skirt steak", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 13.99, stores: ["Cardenas Markets", "Safeway", "Whole Foods Market"] },
            { name: "Frozen french fries", qty: 1, unit: "bag", aisle: "Frozen", packSize: 1, packUnit: "bag", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Shredded cheddar", qty: 1.5, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Sour cream", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 2.99, stores: ["Safeway", "Cardenas Markets", "Target"] }
          ]
        },
        "Teriyaki Meatball Rice Bowls": {
          name: "Teriyaki Meatball Rice Bowls",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Eggs", "Gluten", "Soy"],
          instructions: "Bake beef meatballs until browned and toss with teriyaki sauce. Serve over steamed rice with broccoli.",
          ingredients: [
            { name: "Ground beef", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Teriyaki sauce", qty: 0.5, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Long-grain white rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Cardenas Markets", "Target"] },
            { name: "Broccoli crowns", qty: 2, unit: "whole", aisle: "Produce", packSize: 2, packUnit: "whole", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Citrus Herb Chicken & Salad": {
          name: "Citrus Herb Chicken & Salad",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Pan-sear chicken breasts with lemon and herbs until juicy. Serve sliced over romaine lettuce and cherry tomatoes.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Romaine lettuce", qty: 2, unit: "heads", aisle: "Produce", packSize: 2, packUnit: "heads", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Cherry tomatoes", qty: 1, unit: "pint", aisle: "Produce", packSize: 1, packUnit: "pint", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Smoky BBQ Chicken & Cornbread": {
          name: "Smoky BBQ Chicken & Cornbread",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Eggs", "Gluten"],
          instructions: "Bake chicken thighs basted with BBQ sauce until tender. Serve hot with freshly baked cornbread and green beans.",
          ingredients: [
            { name: "Bone-in chicken thighs", qty: 2, unit: "lb", aisle: "Meat & Seafood", packSize: 2, packUnit: "lb", packPrice: 7.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "BBQ sauce", qty: 0.75, unit: "cup", aisle: "Spices & Condiments", packSize: 3, packUnit: "cups", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Cornbread mix", qty: 1, unit: "box", aisle: "Pantry & Grains", packSize: 1, packUnit: "box", packPrice: 1.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Green beans", qty: 1, unit: "lb", aisle: "Produce", packSize: 1, packUnit: "lb", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Garlic Parmesan Salmon & Rice": {
          name: "Garlic Parmesan Salmon & Rice",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Fish"],
          instructions: "Simmer jasmine rice until tender. Pan-sear salmon fillets with garlic, butter, and grated parmesan until golden and flaky.",
          ingredients: [
            { name: "Salmon fillets", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 11.99, stores: ["Whole Foods Market", "Safeway", "Trader Joe's"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Grated parmesan", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Cheesy Beef & Tortilla Bake": {
          name: "Cheesy Beef & Tortilla Bake",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Layer browned ground beef, salsa, tortillas, and cheddar cheese in a baking dish and bake until melted and bubbly.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Flour tortillas", qty: 6, unit: "whole", aisle: "Bakery & Bread", packSize: 8, packUnit: "whole", packPrice: 3.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Salsa", qty: 1, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Cardenas Markets"] },
            { name: "Shredded cheddar", qty: 1.5, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Lemon Butter Shrimp & Asparagus": {
          name: "Lemon Butter Shrimp & Asparagus",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Shellfish"],
          instructions: "Sauté asparagus spears until tender-crisp, then cook shrimp with butter, garlic, and lemon juice for 3 minutes until pink.",
          ingredients: [
            { name: "Peeled shrimp", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 10.99, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Asparagus", qty: 1, unit: "bunch", aisle: "Produce", packSize: 1, packUnit: "bunch", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "Classic Chicken & Rice Soup Dinner": {
          name: "Classic Chicken & Rice Soup Dinner",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Simmer diced chicken, carrots, and celery in chicken broth, stir in rice, and cook until tender and comforting.",
          ingredients: [
            { name: "Chicken breast", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Chicken broth", qty: 6, unit: "cups", aisle: "Pantry & Grains", packSize: 4, packUnit: "cups", packPrice: 2.79, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Long-grain white rice", qty: 1, unit: "cup", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Cardenas Markets", "Target"] },
            { name: "Carrots", qty: 3, unit: "whole", aisle: "Produce", packSize: 6, packUnit: "whole", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Beef Fajita Tacos with Lime": {
          name: "Beef Fajita Tacos with Lime",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Gluten"],
          instructions: "Sear sliced steak and bell peppers with fajita seasoning. Serve in warm tortillas with fresh lime wedges and cilantro.",
          ingredients: [
            { name: "Flank/skirt steak", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 13.99, stores: ["Cardenas Markets", "Safeway", "Whole Foods Market"] },
            { name: "Bell peppers", qty: 2, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Corn/flour tortillas", qty: 8, unit: "whole", aisle: "Bakery & Bread", packSize: 12, packUnit: "whole", packPrice: 3.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Fresh limes", qty: 2, unit: "whole", aisle: "Produce", packSize: 6, packUnit: "whole", packPrice: 1.99, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] }
          ]
        },
        "Creamy Marinara Meatball Pasta": {
          name: "Creamy Marinara Meatball Pasta",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Eggs", "Gluten"],
          instructions: "Boil spaghetti until al dente. Simmer beef meatballs in marinara sauce, toss with pasta, and top with parmesan.",
          ingredients: [
            { name: "Ground beef", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Spaghetti", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Marinara sauce", qty: 1.5, unit: "cups", aisle: "Spices & Condiments", packSize: 3, packUnit: "cups", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Grated parmesan", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Crispy Parmesan Chicken & Potatoes": {
          name: "Crispy Parmesan Chicken & Potatoes",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Roast baby potatoes with olive oil. Coat chicken breasts in grated parmesan and bake until golden and cooked through.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Baby potatoes", qty: 1.5, unit: "lb", aisle: "Produce", packSize: 1.5, packUnit: "lb", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Grated parmesan", qty: 0.75, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Sweet Soy Pork & Veggie Stir-Fry": {
          name: "Sweet Soy Pork & Veggie Stir-Fry",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Soy"],
          instructions: "Stir-fry pork slices and mixed vegetables with garlic, soy sauce, and honey until tender and serve over rice.",
          ingredients: [
            { name: "Boneless pork chops", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Lucky", "Whole Foods Market"] },
            { name: "Stir-fry vegetable mix", qty: 1, unit: "bag", aisle: "Produce", packSize: 1, packUnit: "bag", packPrice: 3.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Soy sauce", qty: 0.25, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Honey", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 5.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Loaded Beef Nacho Skillet": {
          name: "Loaded Beef Nacho Skillet",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Brown seasoned ground beef with black beans. Layer tortilla chips, beef, cheddar, and salsa and warm until cheese melts.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Tortilla chips", qty: 1, unit: "bag", aisle: "Pantry & Grains", packSize: 1, packUnit: "bag", packPrice: 3.49, stores: ["Trader Joe's", "Cardenas Markets", "Safeway"] },
            { name: "Shredded cheddar", qty: 1.5, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Salsa", qty: 1, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Cardenas Markets"] }
          ]
        },
        "Lemon Herb Baked Salmon & Quinoa": {
          name: "Lemon Herb Baked Salmon & Quinoa",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Fish"],
          instructions: "Simmer quinoa until fluffy. Bake salmon fillets with lemon slices and fresh herbs until flaky and serve warm.",
          ingredients: [
            { name: "Salmon fillets", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 11.99, stores: ["Whole Foods Market", "Safeway", "Trader Joe's"] },
            { name: "Quinoa", qty: 1.5, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Fresh parsley", qty: 1, unit: "bunch", aisle: "Produce", packSize: 1, packUnit: "bunch", packPrice: 1.49, stores: ["Safeway", "Whole Foods Market", "Cardenas Markets"] }
          ]
        },
        "Chicken & Potato Curry Skillet": {
          name: "Chicken & Potato Curry Skillet",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Simmer diced chicken, potatoes, and carrots in seasoned broth until tender, then finish with a splash of cream or yogurt.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Baby potatoes", qty: 1.5, unit: "lb", aisle: "Produce", packSize: 1.5, packUnit: "lb", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Carrots", qty: 2, unit: "whole", aisle: "Produce", packSize: 6, packUnit: "whole", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Greek yogurt", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "oz", packPrice: 5.49, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] }
          ]
        },
        "Garlic Butter Beef & Noodles": {
          name: "Garlic Butter Beef & Noodles",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Eggs", "Gluten"],
          instructions: "Boil egg noodles until tender. Sear sliced steak with garlic and butter, toss with noodles, and sprinkle with parsley.",
          ingredients: [
            { name: "Flank/skirt steak", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 13.99, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Egg noodles", qty: 3, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 2.99, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Butter", qty: 3, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Garlic", qty: 3, unit: "cloves", aisle: "Produce", packSize: 6, packUnit: "cloves", packPrice: 0.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "Savory Chicken & Black Bean Bowls": {
          name: "Savory Chicken & Black Bean Bowls",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Simmer jasmine rice. Sear seasoned chicken with black beans and bell pepper, then serve over rice with lime.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Black beans", qty: 1, unit: "can", aisle: "Pantry & Grains", packSize: 2, packUnit: "cans", packPrice: 2.59, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Bell peppers", qty: 2, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "Baked Cheddar Chicken & Broccoli": {
          name: "Baked Cheddar Chicken & Broccoli",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Arrange chicken breasts and broccoli crowns on a baking sheet, season with oil and salt, and bake until tender; top with cheddar.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Broccoli crowns", qty: 2, unit: "whole", aisle: "Produce", packSize: 2, packUnit: "whole", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Shredded cheddar", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Classic Beef & Potato Tacos": {
          name: "Classic Beef & Potato Tacos",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Pan-fry diced potatoes until crisp, brown ground beef with seasoning, and spoon into warm tortillas with cheese and salsa.",
          ingredients: [
            { name: "Ground beef", qty: 1, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Baby potatoes", qty: 1, unit: "lb", aisle: "Produce", packSize: 1.5, packUnit: "lb", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Corn/flour tortillas", qty: 8, unit: "whole", aisle: "Bakery & Bread", packSize: 12, packUnit: "whole", packPrice: 3.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Shredded cheddar", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Garlic Herb Tilapia & Rice": {
          name: "Garlic Herb Tilapia & Rice",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Fish"],
          instructions: "Simmer jasmine rice until tender. Pan-sear fish fillets with garlic, lemon, and olive oil until flaky and serve with rice.",
          ingredients: [
            { name: "Cod fillets", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 10.49, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Creamy Chicken & Spinach Skillet": {
          name: "Creamy Chicken & Spinach Skillet",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Sear sliced chicken breasts, stir in baby spinach, garlic, and parmesan cream until wilted and rich.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Baby spinach", qty: 3, unit: "cups", aisle: "Produce", packSize: 6, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Grated parmesan", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Smoky Beef & Tomato Rice": {
          name: "Smoky Beef & Tomato Rice",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Brown ground beef with onion and garlic, stir in rice and diced tomatoes, and simmer until rice is tender.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Lucky", "Cardenas Markets"] },
            { name: "Long-grain white rice", qty: 1.5, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Cardenas Markets", "Target"] },
            { name: "Diced tomatoes", qty: 1, unit: "can", aisle: "Pantry & Grains", packSize: 1, packUnit: "can", packPrice: 1.79, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Yellow onion", qty: 1, unit: "whole", aisle: "Produce", packSize: 1, packUnit: "whole", packPrice: 1.29, stores: ["Safeway", "Cardenas Markets", "Trader Joe's"] }
          ]
        },
        "Crispy Honey Garlic Chicken": {
          name: "Crispy Honey Garlic Chicken",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Soy"],
          instructions: "Pan-sear chicken pieces until golden, toss in honey, garlic, and soy sauce until glossy, and serve with steamed rice.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Honey", qty: 3, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 5.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Soy sauce", qty: 0.25, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] }
          ]
        },
        "Baked Potato & Beef Chili Bowls": {
          name: "Baked Potato & Beef Chili Bowls",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Bake russet potatoes until tender and split open. Ladle warm beef and bean chili on top with cheddar and sour cream.",
          ingredients: [
            { name: "Russet potatoes", qty: 4, unit: "whole", aisle: "Produce", packSize: 5, packUnit: "lb", packPrice: 3.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Lucky", "Cardenas Markets"] },
            { name: "Kidney beans", qty: 1, unit: "can", aisle: "Pantry & Grains", packSize: 2, packUnit: "cans", packPrice: 2.69, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Shredded cheddar", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Garlic Herb Pork & Green Beans": {
          name: "Garlic Herb Pork & Green Beans",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Pan-sear pork chops in butter and garlic until cooked through. Sauté green beans until tender-crisp and serve together.",
          ingredients: [
            { name: "Boneless pork chops", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Lucky", "Whole Foods Market"] },
            { name: "Green beans", qty: 1, unit: "lb", aisle: "Produce", packSize: 1, packUnit: "lb", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Garlic", qty: 3, unit: "cloves", aisle: "Produce", packSize: 6, packUnit: "cloves", packPrice: 0.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "Italian Herb Chicken & Pasta": {
          name: "Italian Herb Chicken & Pasta",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Boil penne until al dente. Pan-sear seasoned chicken and toss with pasta, marinara sauce, and parmesan cheese.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Penne pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Marinara sauce", qty: 1.5, unit: "cups", aisle: "Spices & Condiments", packSize: 3, packUnit: "cups", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Grated parmesan", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Cajun Shrimp & Rice Skillet": {
          name: "Cajun Shrimp & Rice Skillet",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Shellfish"],
          instructions: "Sauté sliced bell pepper and onion, stir in rice and broth, simmer until tender, and cook shrimp in the last 3 minutes.",
          ingredients: [
            { name: "Peeled shrimp", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 10.99, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Long-grain white rice", qty: 1.5, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Cardenas Markets", "Target"] },
            { name: "Bell peppers", qty: 2, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Chicken broth", qty: 2.5, unit: "cups", aisle: "Pantry & Grains", packSize: 4, packUnit: "cups", packPrice: 2.79, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Classic Beef & Cheddar Quesadillas": {
          name: "Classic Beef & Cheddar Quesadillas",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Brown seasoned ground beef, layer inside flour tortillas with shredded cheddar, and crisp in a skillet until melted.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Flour tortillas", qty: 6, unit: "whole", aisle: "Bakery & Bread", packSize: 8, packUnit: "whole", packPrice: 3.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Shredded cheddar", qty: 1.5, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Salsa", qty: 0.5, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Cardenas Markets"] }
          ]
        },
        "Lemon Pepper Salmon & Potatoes": {
          name: "Lemon Pepper Salmon & Potatoes",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Fish"],
          instructions: "Roast baby potatoes with olive oil until tender, then bake salmon fillets with lemon slices and pepper until flaky.",
          ingredients: [
            { name: "Salmon fillets", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 11.99, stores: ["Whole Foods Market", "Safeway", "Trader Joe's"] },
            { name: "Baby potatoes", qty: 1.5, unit: "lb", aisle: "Produce", packSize: 1.5, packUnit: "lb", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Savory Pork & Apple Skillet": {
          name: "Savory Pork & Apple Skillet",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Sear pork chops in butter, add sliced apples and onion, and simmer briefly until tender and aromatic.",
          ingredients: [
            { name: "Boneless pork chops", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Lucky", "Whole Foods Market"] },
            { name: "Honeycrisp apples", qty: 2, unit: "whole", aisle: "Produce", packSize: 4, packUnit: "whole", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Yellow onion", qty: 1, unit: "whole", aisle: "Produce", packSize: 1, packUnit: "whole", packPrice: 1.29, stores: ["Safeway", "Cardenas Markets", "Trader Joe's"] }
          ]
        },
        "Creamy Garlic Chicken & Rice": {
          name: "Creamy Garlic Chicken & Rice",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Simmer jasmine rice until fluffy. Sear diced chicken with garlic and parmesan cream sauce and serve over rice.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Grated parmesan", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Garlic", qty: 3, unit: "cloves", aisle: "Produce", packSize: 6, packUnit: "cloves", packPrice: 0.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "Classic Beef & Bean Skillet": {
          name: "Classic Beef & Bean Skillet",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Brown ground beef with onion, stir in black beans and diced tomatoes, simmer 10 minutes, and top with cheddar.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Lucky", "Cardenas Markets"] },
            { name: "Black beans", qty: 1, unit: "can", aisle: "Pantry & Grains", packSize: 2, packUnit: "cans", packPrice: 2.59, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Diced tomatoes", qty: 1, unit: "can", aisle: "Pantry & Grains", packSize: 1, packUnit: "can", packPrice: 1.79, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Shredded cheddar", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Teriyaki Chicken & Quinoa Bowls": {
          name: "Teriyaki Chicken & Quinoa Bowls",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Soy"],
          instructions: "Simmer quinoa until tender. Sear sliced chicken with broccoli and teriyaki sauce and spoon over quinoa.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Quinoa", qty: 1.5, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Teriyaki sauce", qty: 0.5, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Broccoli crowns", qty: 2, unit: "whole", aisle: "Produce", packSize: 2, packUnit: "whole", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Mediterranean Chicken & Tomato Pasta": {
          name: "Mediterranean Chicken & Tomato Pasta",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Boil penne until al dente. Sauté diced chicken with tomatoes, garlic, and olive oil, toss with pasta, and top with feta.",
          ingredients: [
            { name: "Chicken breast", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Penne pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Roma tomatoes", qty: 2, unit: "whole", aisle: "Produce", packSize: 4, packUnit: "whole", packPrice: 2.49, stores: ["Safeway", "Cardenas Markets", "Trader Joe's"] },
            { name: "Crumbled feta cheese", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 3.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] }
          ]
        },
        "Crispy Beef Taquitos & Salsa": {
          name: "Crispy Beef Taquitos & Salsa",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Fill tortillas with seasoned ground beef and cheddar, roll tightly, and bake or pan-fry until crisp; serve with salsa.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Corn/flour tortillas", qty: 8, unit: "whole", aisle: "Bakery & Bread", packSize: 12, packUnit: "whole", packPrice: 3.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Shredded cheddar", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Salsa", qty: 1, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Cardenas Markets"] }
          ]
        },
        "Garlic Herb Salmon & Broccoli": {
          name: "Garlic Herb Salmon & Broccoli",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Fish"],
          instructions: "Pan-sear salmon fillets with garlic, lemon, and olive oil until flaky. Serve with steamed broccoli florets.",
          ingredients: [
            { name: "Salmon fillets", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 11.99, stores: ["Whole Foods Market", "Safeway", "Trader Joe's"] },
            { name: "Broccoli crowns", qty: 2, unit: "whole", aisle: "Produce", packSize: 2, packUnit: "whole", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Creamy Chicken & Potato Bake": {
          name: "Creamy Chicken & Potato Bake",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Layer sliced potatoes and seasoned chicken in a baking dish, pour broth/cream over top, and bake until tender.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Russet potatoes", qty: 2, unit: "lb", aisle: "Produce", packSize: 5, packUnit: "lb", packPrice: 3.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Chicken broth", qty: 1.5, unit: "cups", aisle: "Pantry & Grains", packSize: 4, packUnit: "cups", packPrice: 2.79, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Savory Beef & Rice Fajita Skillet": {
          name: "Savory Beef & Rice Fajita Skillet",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Brown sliced steak and bell peppers with fajita seasoning, stir in cooked rice, and serve hot with lime wedges.",
          ingredients: [
            { name: "Flank/skirt steak", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 13.99, stores: ["Cardenas Markets", "Safeway", "Whole Foods Market"] },
            { name: "Bell peppers", qty: 2, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Long-grain white rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Cardenas Markets", "Target"] },
            { name: "Fresh limes", qty: 2, unit: "whole", aisle: "Produce", packSize: 6, packUnit: "whole", packPrice: 1.99, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] }
          ]
        },
        "Honey Mustard Pork Chops & Rice": {
          name: "Honey Mustard Pork Chops & Rice",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Simmer jasmine rice. Pan-sear pork chops and glaze with honey and mustard until cooked through, then serve over rice.",
          ingredients: [
            { name: "Boneless pork chops", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Lucky", "Whole Foods Market"] },
            { name: "Honey", qty: 3, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 5.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Olive oil", qty: 1.5, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Classic Chicken & Marinara Bake": {
          name: "Classic Chicken & Marinara Bake",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Toss cooked penne and diced chicken with marinara sauce, top with mozzarella and parmesan, and bake until golden.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Penne pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Marinara sauce", qty: 1.5, unit: "cups", aisle: "Spices & Condiments", packSize: 3, packUnit: "cups", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Shredded mozzarella", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Garlic Butter Shrimp & Rice": {
          name: "Garlic Butter Shrimp & Rice",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Shellfish"],
          instructions: "Simmer jasmine rice until tender. Sauté peeled shrimp in butter and garlic for 3 minutes until pink and serve over rice.",
          ingredients: [
            { name: "Peeled shrimp", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 10.99, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Butter", qty: 3, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Garlic", qty: 4, unit: "cloves", aisle: "Produce", packSize: 6, packUnit: "cloves", packPrice: 0.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "Cheesy Beef & Potato Casserole": {
          name: "Cheesy Beef & Potato Casserole",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Brown ground beef with onion and layer with sliced potatoes and shredded cheddar; bake covered until potatoes are tender.",
          ingredients: [
            { name: "Ground beef", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Lucky", "Cardenas Markets"] },
            { name: "Russet potatoes", qty: 2, unit: "lb", aisle: "Produce", packSize: 5, packUnit: "lb", packPrice: 3.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Shredded cheddar", qty: 1.5, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] },
            { name: "Yellow onion", qty: 1, unit: "whole", aisle: "Produce", packSize: 1, packUnit: "whole", packPrice: 1.29, stores: ["Safeway", "Cardenas Markets", "Trader Joe's"] }
          ]
        },
        "Teriyaki Chicken & Snap Pea Stir-Fry": {
          name: "Teriyaki Chicken & Snap Pea Stir-Fry",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Soy"],
          instructions: "Sear sliced chicken and stir-fry vegetables with teriyaki sauce until glossy, then serve hot over steamed rice.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Stir-fry vegetable mix", qty: 1, unit: "bag", aisle: "Produce", packSize: 1, packUnit: "bag", packPrice: 3.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Teriyaki sauce", qty: 0.5, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Long-grain white rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Cardenas Markets", "Target"] }
          ]
        },
        "Lemon Herb Salmon & Roasted Carrots": {
          name: "Lemon Herb Salmon & Roasted Carrots",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Fish"],
          instructions: "Roast sliced carrots with olive oil for 15 minutes, add salmon fillets with lemon juice, and bake until salmon flakes easily.",
          ingredients: [
            { name: "Salmon fillets", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 11.99, stores: ["Whole Foods Market", "Safeway", "Trader Joe's"] },
            { name: "Carrots", qty: 3, unit: "whole", aisle: "Produce", packSize: 6, packUnit: "whole", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Savory Beef & Bean Tacos": {
          name: "Savory Beef & Bean Tacos",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Brown seasoned ground beef and warm black beans. Spoon into tortillas with cheddar, salsa, and fresh cilantro.",
          ingredients: [
            { name: "Ground beef", qty: 1, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Black beans", qty: 1, unit: "can", aisle: "Pantry & Grains", packSize: 2, packUnit: "cans", packPrice: 2.59, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Corn/flour tortillas", qty: 8, unit: "whole", aisle: "Bakery & Bread", packSize: 12, packUnit: "whole", packPrice: 3.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Shredded cheddar", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Creamy Parmesan Chicken & Broccoli": {
          name: "Creamy Parmesan Chicken & Broccoli",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Pan-sear diced chicken and broccoli florets, stir in butter and grated parmesan until creamy, and serve warm.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Broccoli crowns", qty: 2, unit: "whole", aisle: "Produce", packSize: 2, packUnit: "whole", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Grated parmesan", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Sweet & Tangy Pork Rice Bowls": {
          name: "Sweet & Tangy Pork Rice Bowls",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Soy"],
          instructions: "Simmer jasmine rice. Sear pork tenderloin or chops with honey, soy sauce, and garlic and serve over rice.",
          ingredients: [
            { name: "Boneless pork chops", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Lucky", "Whole Foods Market"] },
            { name: "Honey", qty: 3, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 5.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Soy sauce", qty: 0.25, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] }
          ]
        },
        "Classic Spaghetti & Mozzarella Bake": {
          name: "Classic Spaghetti & Mozzarella Bake",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Boil spaghetti until al dente, toss with marinara sauce and mozzarella, and bake until bubbly and lightly browned.",
          ingredients: [
            { name: "Spaghetti", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Marinara sauce", qty: 1.5, unit: "cups", aisle: "Spices & Condiments", packSize: 3, packUnit: "cups", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Shredded mozzarella", qty: 1.5, unit: "cups", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Grated parmesan", qty: 0.25, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Garlic Herb Steak & Potatoes": {
          name: "Garlic Herb Steak & Potatoes",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Roast baby potatoes with olive oil and garlic until tender. Sear steaks in butter until cooked to taste.",
          ingredients: [
            { name: "Flank/skirt steak", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 13.99, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Baby potatoes", qty: 1.5, unit: "lb", aisle: "Produce", packSize: 1.5, packUnit: "lb", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Garlic", qty: 4, unit: "cloves", aisle: "Produce", packSize: 6, packUnit: "cloves", packPrice: 0.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Cajun Chicken & Rice Bowls": {
          name: "Cajun Chicken & Rice Bowls",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Simmer long-grain rice. Pan-sear diced chicken and bell peppers with savory seasoning and serve over rice.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Long-grain white rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Cardenas Markets", "Target"] },
            { name: "Bell peppers", qty: 2, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Cheesy Beef & Salsa Burritos": {
          name: "Cheesy Beef & Salsa Burritos",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Brown ground beef with onion, stir in salsa, and spoon onto large flour tortillas with cheddar cheese before rolling.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Large flour tortillas", qty: 6, unit: "whole", aisle: "Bakery & Bread", packSize: 6, packUnit: "whole", packPrice: 3.79, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Salsa", qty: 1, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Cardenas Markets"] },
            { name: "Shredded cheddar", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Lemon Herb Baked Cod & Green Beans": {
          name: "Lemon Herb Baked Cod & Green Beans",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Fish"],
          instructions: "Bake cod fillets with lemon slices and olive oil until flaky. Serve alongside garlic-sautéed green beans.",
          ingredients: [
            { name: "Cod fillets", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 10.49, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Green beans", qty: 1, unit: "lb", aisle: "Produce", packSize: 1, packUnit: "lb", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Creamy Chicken & Mushroom Rice": {
          name: "Creamy Chicken & Mushroom Rice",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Simmer jasmine rice until fluffy. Sauté sliced chicken and mushrooms with parmesan and serve over rice.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Sliced mushrooms", qty: 1.5, unit: "cups", aisle: "Produce", packSize: 2, packUnit: "cups", packPrice: 2.79, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Grated parmesan", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Crispy Chicken & Potato Skillet": {
          name: "Crispy Chicken & Potato Skillet",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Dice baby potatoes and pan-fry until crisp, then cook seasoned chicken breast pieces until golden and tender.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Baby potatoes", qty: 1.5, unit: "lb", aisle: "Produce", packSize: 1.5, packUnit: "lb", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Garlic", qty: 3, unit: "cloves", aisle: "Produce", packSize: 6, packUnit: "cloves", packPrice: 0.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "Sweet Chili Pork & Broccoli": {
          name: "Sweet Chili Pork & Broccoli",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Soy"],
          instructions: "Sear pork slices with honey and soy sauce until glazed, then toss with steamed broccoli florets and serve warm.",
          ingredients: [
            { name: "Boneless pork chops", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Lucky", "Whole Foods Market"] },
            { name: "Broccoli crowns", qty: 2, unit: "whole", aisle: "Produce", packSize: 2, packUnit: "whole", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Honey", qty: 3, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 5.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Soy sauce", qty: 0.25, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Classic Beef & Penne Marinara": {
          name: "Classic Beef & Penne Marinara",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Boil penne until al dente. Brown ground beef, simmer with marinara sauce, toss with pasta, and top with parmesan.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Lucky", "Cardenas Markets"] },
            { name: "Penne pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Marinara sauce", qty: 1.5, unit: "cups", aisle: "Spices & Condiments", packSize: 3, packUnit: "cups", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Grated parmesan", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Garlic Herb Chicken & Quinoa Bake": {
          name: "Garlic Herb Chicken & Quinoa Bake",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: [],
          instructions: "Simmer quinoa until tender. Bake seasoned chicken breasts with olive oil and fresh herbs until golden and juicy.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Quinoa", qty: 1.5, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Fresh parsley", qty: 1, unit: "bunch", aisle: "Produce", packSize: 1, packUnit: "bunch", packPrice: 1.49, stores: ["Safeway", "Whole Foods Market", "Cardenas Markets"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Crispy Salmon & Sweet Potato Skillet": {
          name: "Crispy Salmon & Sweet Potato Skillet",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Fish"],
          instructions: "Roast diced sweet/russet potatoes until tender, then pan-sear salmon fillets with lemon and olive oil until flaky.",
          ingredients: [
            { name: "Salmon fillets", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 11.99, stores: ["Whole Foods Market", "Safeway", "Trader Joe's"] },
            { name: "Russet potatoes", qty: 1.5, unit: "lb", aisle: "Produce", packSize: 5, packUnit: "lb", packPrice: 3.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Olive oil", qty: 2, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 7.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Cheesy Beef & Black Bean Tacos": {
          name: "Cheesy Beef & Black Bean Tacos",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Brown seasoned ground beef and warm black beans. Spoon into tortillas with shredded cheddar and fresh salsa.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Black beans", qty: 1, unit: "can", aisle: "Pantry & Grains", packSize: 2, packUnit: "cans", packPrice: 2.59, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Corn/flour tortillas", qty: 8, unit: "whole", aisle: "Bakery & Bread", packSize: 12, packUnit: "whole", packPrice: 3.49, stores: ["Cardenas Markets", "Safeway", "Trader Joe's"] },
            { name: "Shredded cheddar", qty: 1, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 2, packUnit: "cups", packPrice: 4.49, stores: ["Safeway", "Target", "Lucky"] }
          ]
        },
        "Creamy Garlic Chicken & Fettuccine": {
          name: "Creamy Garlic Chicken & Fettuccine",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Boil fettuccine until al dente. Pan-sear chicken with garlic, stir in Alfredo sauce and parmesan, and toss with pasta.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Fettuccine pasta", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 2.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Alfredo sauce", qty: 1, unit: "jar", aisle: "Spices & Condiments", packSize: 1, packUnit: "jar", packPrice: 3.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Grated parmesan", qty: 0.5, unit: "cup", aisle: "Dairy & Refrigerated", packSize: 1, packUnit: "cup", packPrice: 4.29, stores: ["Safeway", "Trader Joe's", "Target"] }
          ]
        },
        "Teriyaki Steak & Broccoli Rice": {
          name: "Teriyaki Steak & Broccoli Rice",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Soy"],
          instructions: "Simmer jasmine rice. Sear sliced steak and broccoli florets with teriyaki sauce until glazed and serve over rice.",
          ingredients: [
            { name: "Flank/skirt steak", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 13.99, stores: ["Safeway", "Whole Foods Market", "Lucky"] },
            { name: "Broccoli crowns", qty: 2, unit: "whole", aisle: "Produce", packSize: 2, packUnit: "whole", packPrice: 2.99, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Teriyaki sauce", qty: 0.5, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.49, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] }
          ]
        },
        "Lemon Herb Chicken & Carrots": {
          name: "Lemon Herb Chicken & Carrots",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy"],
          instructions: "Simmer or roast sliced carrots with butter and herbs alongside pan-seared chicken breasts and fresh lemon.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Carrots", qty: 3, unit: "whole", aisle: "Produce", packSize: 6, packUnit: "whole", packPrice: 2.29, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Refrigerated", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Lemon", qty: 1, unit: "whole", aisle: "Produce", packSize: 3, packUnit: "whole", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        },
        "Classic Beef & Mushroom Pasta": {
          name: "Classic Beef & Mushroom Pasta",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Dairy", "Gluten"],
          instructions: "Boil spaghetti until al dente. Brown ground beef and sliced mushrooms, stir in marinara sauce, and toss with pasta.",
          ingredients: [
            { name: "Ground beef", qty: 1.25, unit: "lb", aisle: "Meat & Seafood", packSize: 1, packUnit: "lb", packPrice: 6.99, stores: ["Safeway", "Lucky", "Cardenas Markets"] },
            { name: "Sliced mushrooms", qty: 1.5, unit: "cups", aisle: "Produce", packSize: 2, packUnit: "cups", packPrice: 2.79, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Spaghetti", qty: 1, unit: "lb", aisle: "Pantry & Grains", packSize: 1, packUnit: "lb", packPrice: 1.99, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Marinara sauce", qty: 1.5, unit: "cups", aisle: "Spices & Condiments", packSize: 3, packUnit: "cups", packPrice: 3.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] }
          ]
        },
        "Honey Garlic Pork & Veggie Rice": {
          name: "Honey Garlic Pork & Veggie Rice",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: true,
          allergens: ["Soy"],
          instructions: "Simmer jasmine rice. Pan-sear pork chops with honey, garlic, and soy sauce and serve with stir-fry vegetables.",
          ingredients: [
            { name: "Boneless pork chops", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Lucky", "Whole Foods Market"] },
            { name: "Honey", qty: 3, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 5.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Stir-fry vegetable mix", qty: 1, unit: "bag", aisle: "Produce", packSize: 1, packUnit: "bag", packPrice: 3.99, stores: ["Trader Joe's", "Safeway", "Whole Foods Market"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] }
          ]
        }
      };

      const DISCOVERY_CATALOG = {
        "Classic Chicken Adobo": {
          name: "Classic Chicken Adobo",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: false,
          allergens: ["Soy"],
          instructions: "Simmer bone-in chicken thighs with soy sauce, vinegar, smashed garlic, and bay leaves for 25–30 minutes until tender and glazed. Serve over steamed jasmine rice.",
          ingredients: [
            { name: "Bone-in chicken thighs", qty: 2, unit: "lb", aisle: "Meat & Seafood", packSize: 2, packUnit: "lb", packPrice: 7.99, stores: ["Safeway", "Cardenas Markets", "Lucky"] },
            { name: "Soy sauce", qty: 0.5, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] },
            { name: "Garlic", qty: 6, unit: "cloves", aisle: "Produce", packSize: 6, packUnit: "cloves", packPrice: 0.99, stores: ["Safeway", "Cardenas Markets", "Trader Joe's"] },
            { name: "Jasmine rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 8, packUnit: "cups", packPrice: 4.99, stores: ["Trader Joe's", "Safeway", "Target"] },
            { name: "Bay leaves", qty: 2, unit: "whole", aisle: "Spices & Condiments", packSize: 10, packUnit: "whole", packPrice: 2.99, stores: ["Safeway", "Cardenas Markets", "Whole Foods Market"] }
          ]
        },
        "Garlic Butter Chicken Adobo Bowl": {
          name: "Garlic Butter Chicken Adobo Bowl",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: false,
          allergens: ["Dairy", "Soy"],
          instructions: "Simmer chicken with soy sauce and garlic until rich, swirl in butter at the end for a glossy sauce, and serve over white rice.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Cardenas Markets", "Target"] },
            { name: "Soy sauce", qty: 0.33, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Butter", qty: 2, unit: "tbsp", aisle: "Dairy & Eggs", packSize: 32, packUnit: "tbsp", packPrice: 4.49, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Long-grain white rice", qty: 2, unit: "cups", aisle: "Pantry & Grains", packSize: 6, packUnit: "cups", packPrice: 3.79, stores: ["Safeway", "Cardenas Markets", "Lucky"] }
          ]
        },
        "Honey Glazed Chicken Adobo": {
          name: "Honey Glazed Chicken Adobo",
          mealCategory: "Dinner",
          baseServings: 4,
          saved: false,
          allergens: ["Soy"],
          instructions: "Braise chicken with soy sauce, garlic, and honey until slightly caramelized and tender. Spoon over rice and serve warm.",
          ingredients: [
            { name: "Chicken breast", qty: 1.5, unit: "lb", aisle: "Meat & Seafood", packSize: 1.5, packUnit: "lb", packPrice: 8.99, stores: ["Safeway", "Trader Joe's", "Lucky"] },
            { name: "Honey", qty: 3, unit: "tbsp", aisle: "Spices & Condiments", packSize: 16, packUnit: "tbsp", packPrice: 5.49, stores: ["Safeway", "Trader Joe's", "Whole Foods Market"] },
            { name: "Soy sauce", qty: 0.33, unit: "cup", aisle: "Spices & Condiments", packSize: 2, packUnit: "cups", packPrice: 3.29, stores: ["Safeway", "Trader Joe's", "Target"] },
            { name: "Garlic", qty: 4, unit: "cloves", aisle: "Produce", packSize: 6, packUnit: "cloves", packPrice: 0.99, stores: ["Safeway", "Trader Joe's", "Cardenas Markets"] }
          ]
        }
      };