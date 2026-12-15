// Our restaurant list for the food picker.
// price:    "$", "$$", "$$$"
// vibe:     "Relaxed" (fast food, takeout), "Casual" (easy date night), "Dress-Up" (weekend dates, special events)
// location: "Close" (around Fairfax / Woodson), "Short drive" (Merrifield, Vienna, Tysons, Falls Church), "Worth the trip" (DC, Arlington)
// type:     "meal", "drinks", "dessert", "coffee"
// hunger:   which hunger levels it fits: "snacky" (1-3), "hungry" (4-7), "starving" (8-10)
// times:    when it makes sense: "morning" (before 11am), "afternoon" (11am-5pm), "evening" (5-10pm), "late" (after 10pm)
//           These are rough guesses, not exact hours. Check real hours and fix any that are off.
// A place can have more than one value in a list, so it counts for each one.

const restaurants = [
  // ---------- Relaxed: fast food and takeout ----------
  { name: "Chipotle",           food: "Mexican",              price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["meal"],              hunger: ["hungry"],             times: ["afternoon", "evening"] },
  { name: "McDonald's",         food: "Burgers",              price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["meal"],              hunger: ["snacky", "hungry"],   times: ["morning", "afternoon", "evening", "late"] },
  { name: "Wingstop",           food: "Wings",                price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["meal"],              hunger: ["hungry", "starving"], times: ["afternoon", "evening", "late"] },
  { name: "Popeyes",            food: "Fried chicken",        price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["meal"],              hunger: ["hungry"],             times: ["afternoon", "evening", "late"] },
  { name: "Dave's Hot Chicken", food: "Hot chicken",          price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["meal"],              hunger: ["hungry", "starving"], times: ["afternoon", "evening", "late"],
    where: "Fair City Mall" },
  { name: "Raising Cane's",     food: "Chicken fingers",      price: ["$"],        vibe: ["Relaxed"],             location: ["Short drive"],
    type: ["meal"],              hunger: ["hungry", "starving"], times: ["afternoon", "evening", "late"],
    where: "Falls Church" },
  { name: "Shake Shack",        food: "Burgers",              price: ["$", "$$"],  vibe: ["Relaxed", "Casual"],   location: ["Short drive"],
    type: ["meal", "dessert"],   hunger: ["hungry"],             times: ["afternoon", "evening"],
    where: "Tysons" },
  { name: "Bonchon",            food: "Korean fried chicken", price: ["$$"],       vibe: ["Relaxed", "Casual"],   location: ["Close"],
    type: ["meal"],              hunger: ["hungry", "starving"], times: ["afternoon", "evening", "late"],
    where: "Fairfax (Lee Hwy)" },

  // ---------- Drinks, dessert and coffee ----------
  { name: "TeaDo",              food: "Bubble tea",           price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["drinks", "dessert"], hunger: ["snacky"],             times: ["afternoon", "evening", "late"],
    where: "Annandale" },
  { name: "Coco's Sodas + Sweets", food: "Dirty sodas",       price: ["$"],        vibe: ["Relaxed"],             location: ["Short drive"],
    type: ["drinks", "dessert"], hunger: ["snacky"],             times: ["afternoon", "evening"],
    where: "Vienna" },
  { name: "Dunkin'",            food: "Coffee and donuts",    price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["coffee"],            hunger: ["snacky"],             times: ["morning", "afternoon"] },
  { name: "A coffee cafe",      food: "Coffee",               price: ["$"],        vibe: ["Relaxed", "Casual"],   location: ["Close", "Short drive", "Worth the trip"],
    type: ["coffee"],            hunger: ["snacky"],             times: ["morning", "afternoon"],
    where: "Any cafe in Fairfax, Falls Church or Arlington" },
  { name: "Pop Up Bagels",      food: "Bagels",               price: ["$"],        vibe: ["Relaxed", "Casual"],   location: ["Worth the trip"],
    type: ["meal"],              hunger: ["snacky", "hungry"],   times: ["morning", "afternoon"],
    where: "Georgetown", note: "Check for new smears or butters first!" },
  { name: "Senberry",           food: "Bowls",                price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["meal", "dessert"],   hunger: ["snacky", "hungry"],   times: ["morning", "afternoon"],
    where: "Main St, Fairfax (closes around 4pm)" },

  // ---------- Casual: easy date night ----------
  { name: "Outback Steakhouse", food: "Steakhouse",           price: ["$$"],       vibe: ["Casual"],              location: ["Close"],
    type: ["meal"],              hunger: ["starving"],           times: ["afternoon", "evening"],
    where: "Braddock Rd", note: "Bloomin' Onion. Non-negotiable." },
  { name: "Silverado",          food: "Southwestern",         price: ["$$"],       vibe: ["Casual"],              location: ["Close"],
    type: ["meal"],              hunger: ["starving"],           times: ["afternoon", "evening"],
    where: "Annandale" },
  { name: "Sweetwater Tavern",  food: "American",             price: ["$$"],       vibe: ["Casual"],              location: ["Short drive"],
    type: ["meal"],              hunger: ["hungry", "starving"], times: ["afternoon", "evening"],
    where: "Merrifield" },

  // ---------- Dress-Up: weekend dates and special events ----------
  { name: "Bartaco",            food: "Tacos",                price: ["$$"],       vibe: ["Casual", "Dress-Up"],  location: ["Short drive"],
    type: ["meal"],              hunger: ["hungry", "starving"], times: ["afternoon", "evening"],
    where: "Mosaic District" },
  { name: "Coastal Flats",      food: "Seafood",              price: ["$$", "$$$"], vibe: ["Casual", "Dress-Up"], location: ["Short drive"],
    type: ["meal"],              hunger: ["starving"],           times: ["afternoon", "evening"],
    where: "Tysons" },
];