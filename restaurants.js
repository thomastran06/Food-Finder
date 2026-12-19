// Our restaurant list for the food picker.
// price:    "$", "$$", "$$$", "$$$$"
// vibe:     "Relaxed" (fast food, takeout), "Casual" (easy date night), "Dress-Up" (weekend dates, special events)
// location: "Close" (around Fairfax / Woodson), "Short drive" (Merrifield, Vienna, Tysons, Falls Church), "Worth the trip" (DC, Arlington)
// type:     "meal", "snack", "drinks" (coffee counts as drinks), "sweet"
// style:    "fast food" (order at a counter), "sit-down" (a real restaurant), "cafe" (coffee, bagels, drinks, sweets)
// hunger:   which hunger levels it fits: "snacky" (1-3), "hungry" (4-7), "starving" (8-10)
// times:    when it makes sense: "morning" (before 11am), "afternoon" (11am-5pm), "evening" (5-10pm), "late" (after 10pm)
//           These are rough guesses, not exact hours. Check real hours and fix any that are off.
// closedDays (optional): days it's closed, 0 = Sunday ... 6 = Saturday
// A place can have more than one value in a list, so it counts for each one.

const restaurants = [
  // ---------- Relaxed: fast food and takeout ----------
  { name: "Chipotle",           food: "Mexican",              price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["meal"],              hunger: ["hungry"],             style: ["fast food"], times: ["afternoon", "evening"],
    where: "Fair City Mall" },
  { name: "McDonald's",         food: "Burgers",              price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["meal", "snack"],     hunger: ["snacky", "hungry"],   style: ["fast food"], times: ["morning", "afternoon", "evening", "late"] },
  { name: "Wingstop",           food: "Wings",                price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["meal", "snack"],     hunger: ["hungry", "starving"], style: ["fast food"], times: ["afternoon", "evening", "late"] },
  { name: "Popeyes",            food: "Fried chicken",        price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["meal", "snack"],     hunger: ["hungry"],             style: ["fast food"], times: ["afternoon", "evening", "late"] },
  { name: "Dave's Hot Chicken", food: "Hot chicken",          price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["meal"],              hunger: ["hungry", "starving"], style: ["fast food"], times: ["afternoon", "evening", "late"],
    where: "Fair City Mall" },
  { name: "Raising Cane's",     food: "Chicken fingers",      price: ["$"],        vibe: ["Relaxed"],             location: ["Short drive"],
    type: ["meal"],              hunger: ["hungry", "starving"], style: ["fast food"], times: ["afternoon", "evening", "late"],
    where: "Falls Church" },
  { name: "Shake Shack",        food: "Burgers",              price: ["$", "$$"],  vibe: ["Relaxed", "Casual"],   location: ["Short drive"],
    type: ["meal", "snack", "sweet"], hunger: ["hungry"],             style: ["fast food"], times: ["afternoon", "evening"],
    where: "Tysons" },
  { name: "Bonchon",            food: "Korean fried chicken", price: ["$$"],       vibe: ["Relaxed", "Casual"],   location: ["Close"],
    type: ["meal"],              hunger: ["hungry", "starving"], style: ["sit-down"], times: ["afternoon", "evening", "late"],
    where: "Fairfax (Lee Hwy)" },

  // ---------- Drinks, coffee, snacks and sweets ----------
  { name: "TeaDo",              food: "Bubble tea",           price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["drinks", "sweet"],   hunger: ["snacky"],             style: ["cafe"], times: ["afternoon", "evening", "late"],
    where: "Annandale" },
  { name: "Coco's Sodas + Sweets", food: "Dirty sodas",       price: ["$"],        vibe: ["Relaxed"],             location: ["Short drive"],
    type: ["drinks", "sweet"],   hunger: ["snacky"],             style: ["cafe"], times: ["afternoon", "evening"],
    where: "Vienna" },
  { name: "Dunkin'",            food: "Coffee and donuts",    price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["drinks", "snack", "sweet"], hunger: ["snacky"],             style: ["cafe"], times: ["morning", "afternoon"] },
  { name: "A coffee cafe",      food: "Coffee",               price: ["$"],        vibe: ["Relaxed", "Casual"],   location: ["Close", "Short drive", "Worth the trip"],
    type: ["drinks"],            hunger: ["snacky"],             style: ["cafe"], times: ["morning", "afternoon"],
    where: "Any cafe in Fairfax, Falls Church or Arlington", maps: "coffee shop near me" },
  { name: "Pop Up Bagels",      food: "Bagels",               price: ["$"],        vibe: ["Relaxed", "Casual"],   location: ["Worth the trip"],
    type: ["meal", "snack"],     hunger: ["snacky", "hungry"],   style: ["cafe"], times: ["morning", "afternoon"],
    where: "Georgetown", note: "Check for new smears or butters first!" },
  { name: "Bagel Station 523",  food: "Bagels",               price: ["$"],        vibe: ["Relaxed", "Casual"],   location: ["Short drive"],
    type: ["meal", "snack", "drinks"], hunger: ["snacky", "hungry"], style: ["cafe"], times: ["morning", "afternoon"],
    where: "Maple Ave, Vienna (closes mid-afternoon)" },
  { name: "Senberry",           food: "Bowls",                price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["meal", "snack", "sweet"], hunger: ["snacky", "hungry"],   style: ["cafe"], times: ["morning", "afternoon"],
    where: "Main St, Fairfax (closes around 4pm)" },

  // ---------- Casual: easy date night ----------
  { name: "Outback Steakhouse", food: "Steakhouse",           price: ["$$"],       vibe: ["Casual"],              location: ["Close"],
    type: ["meal"],              hunger: ["starving"],           style: ["sit-down"], times: ["afternoon", "evening"],
    where: "Braddock Rd", note: "Bloomin' Onion. Non-negotiable." },
  { name: "Silverado",          food: "Southwestern",         price: ["$$"],       vibe: ["Casual"],              location: ["Close"],
    type: ["meal"],              hunger: ["starving"],           style: ["sit-down"], times: ["afternoon", "evening"],
    where: "Annandale" },
  { name: "Sweetwater Tavern",  food: "American",             price: ["$$"],       vibe: ["Casual"],              location: ["Short drive"],
    type: ["meal"],              hunger: ["hungry", "starving"], style: ["sit-down"], times: ["afternoon", "evening"],
    where: "Merrifield" },

  // ---------- Dress-Up: weekend dates and special events ----------
  { name: "Bartaco",            food: "Tacos",                price: ["$$"],       vibe: ["Casual", "Dress-Up"],  location: ["Short drive"],
    type: ["meal"],              hunger: ["hungry", "starving"], style: ["sit-down"], times: ["afternoon", "evening"],
    where: "Mosaic District" },
  { name: "Coastal Flats",      food: "Seafood",              price: ["$$", "$$$"], vibe: ["Casual", "Dress-Up"], location: ["Short drive"],
    type: ["meal"],              hunger: ["starving"],           style: ["sit-down"], times: ["afternoon", "evening"],
    where: "Tysons" },

  // ---------- Added Dec 18 ----------
  { name: "Chick-fil-A",        food: "Chicken sandwiches",   price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["meal", "snack"],     hunger: ["hungry"],             style: ["fast food"], times: ["morning", "afternoon", "evening"],
    where: "Annandale", closedDays: [0] },   // 0 = Sunday
  { name: "&pizza",             food: "Pizza",                price: ["$"],        vibe: ["Relaxed"],             location: ["Close"],
    type: ["meal"],              hunger: ["hungry", "starving"], style: ["fast food"], times: ["afternoon", "evening"],
    where: "Main St, Fairfax (by Fair City Mall)" },
  { name: "First Watch",        food: "Breakfast and brunch", price: ["$$"],       vibe: ["Casual"],              location: ["Close"],
    type: ["meal"],              hunger: ["hungry", "starving"], style: ["sit-down"], times: ["morning", "afternoon"],
    where: "Fair City Mall (closes 2:30pm)" },
  { name: "California Pizza Kitchen", food: "Pizza and pasta", price: ["$$"],      vibe: ["Casual"],              location: ["Short drive"],
    type: ["meal"],              hunger: ["hungry", "starving"], style: ["sit-down"], times: ["afternoon", "evening"],
    where: "Tysons Corner Center" },
  { name: "Yard House",         food: "American",             price: ["$$"],       vibe: ["Casual"],              location: ["Short drive"],
    type: ["meal"],              hunger: ["hungry", "starving"], style: ["sit-down"], times: ["afternoon", "evening", "late"],
    where: "Tysons Galleria" },
  { name: "Patsy's American",   food: "American and raw bar", price: ["$$"],       vibe: ["Casual", "Dress-Up"],  location: ["Short drive"],
    type: ["meal"],              hunger: ["starving"],           style: ["sit-down"], times: ["afternoon", "evening", "late"],
    where: "Leesburg Pike, Tysons" },
  { name: "Olive Garden",       food: "Italian",              price: ["$$"],       vibe: ["Casual"],              location: ["Short drive"],
    type: ["meal"],              hunger: ["hungry", "starving"], style: ["sit-down"], times: ["afternoon", "evening"],
    where: "Leesburg Pike, Tysons", note: "Unlimited breadsticks. You know what to do." },

  // ---------- $$$$: the big one ----------
  { name: "Gordon Ramsay Hell's Kitchen", food: "Fine dining",  price: ["$$$$"],     vibe: ["Dress-Up"],            location: ["Worth the trip"],
    type: ["meal"],              hunger: ["starving"],           style: ["sit-down"], times: ["afternoon", "evening"],
    where: "The Wharf, DC", note: "Book a reservation first. Get the Beef Wellington." },
];