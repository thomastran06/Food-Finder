// ================================================
//  What should we eat? - the app logic
//  (restaurants.js loads first, so `restaurants` is available here)
// ================================================

// ----- 1. The questions -----
// key:     which restaurant field this question checks
// options: the buttons; `value` must match the words used in restaurants.js
const questions = [
  {
    key: "type",
    text: "What are we feeling?",
    options: [
      { label: "A real meal", value: "meal" },
      { label: "A snack", value: "snack" },
      { label: "Drinks or coffee", value: "drinks" },
      { label: "Something sweet", value: "sweet" },
    ],
  },
  {
    key: "hunger",
    text: "How hungry are you?",
    slider: true, // this one is a 1-10 slider instead of buttons
  },
  {
    key: "vibe",
    text: "What's the vibe?",
    options: [
      { label: "Relaxed (sweatpants)", value: "Relaxed" },
      { label: "Casual date night", value: "Casual" },
      { label: "Dress up", value: "Dress-Up" },
    ],
  },
  {
    key: "style",
    text: "What kind of place?",
    options: [
      { label: "Fast food", value: "fast food" },
      { label: "Sit-down restaurant", value: "sit-down" },
      { label: "Cafe or shop", value: "cafe" },
      { label: "Doesn't matter", value: "any" },
    ],
  },
  {
    key: "price",
    text: "What's the budget?",
    options: [
      { label: "$  (cheap eats)", value: "$" },
      { label: "$$  (treat ourselves)", value: "$$" },
      { label: "$$$  (special occasion)", value: "$$$" },
      { label: "$$$$  (go big)", value: "$$$$" },
    ],
  },
  {
    key: "location",
    text: "How far are we going?",
    options: [
      { label: "Close by", value: "Close" },
      { label: "Short drive", value: "Short drive" },
      { label: "Road trip (DC, Arlington)", value: "Worth the trip" },
    ],
  },
];

// Fun lines for the result screen (one is picked at random)
const messages = [
  "The council has decided. No appeals.",
  "This is the one. Trust the process.",
  "Don't overthink it. Just go.",
  "Your stomach has spoken.",
  "Tanka Jahari approves this message.",
];

// ----- 2. Grab the elements from index.html -----
const startScreen = document.getElementById("start-screen");
const questionScreen = document.getElementById("question-screen");
const resultScreen = document.getElementById("result-screen");

const progress = document.getElementById("progress");
const questionText = document.getElementById("question-text");
const answersBox = document.getElementById("answers");

const resultName = document.getElementById("result-name");
const resultDetails = document.getElementById("result-details");
const resultMessage = document.getElementById("result-message");
const resultReasons = document.getElementById("result-reasons");
const mapsBtn = document.getElementById("maps-btn");

const tanka = document.getElementById("tanka");
const tankaText = document.getElementById("tanka-text");

const startBtn = document.getElementById("start-btn");
const vetoBtn = document.getElementById("veto-btn");
const restartBtn = document.getElementById("restart-btn");

// ----- 3. Variables that change while the app runs -----
let step = 0;          // which question we're on
let answers = {};      // her answers, like { type: "meal", vibe: "Casual", ... }
let vetoed = [];       // names of places that got vetoed this round
let currentPick = null;
let currentReasons = []; // which answers the current pick matched

// ----- Recent picks (remembered in her browser with localStorage) -----
// localStorage keeps data on her phone even after she closes the app.
// try/catch is there because some browsers (like private tabs) block it.
const RECENT_KEY = "recentPicks";
const RECENT_LIMIT = 3; // how many recent picks to remember

function loadRecent() {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY)) || [];
  } catch {
    return [];
  }
}

function saveRecent(list) {
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(list));
  } catch {
    // if saving fails, the app still works; it just won't remember
  }
}

function addRecent(name) {
  const list = loadRecent().filter((n) => n !== name); // no duplicates
  list.unshift(name);                                  // newest first
  saveRecent(list.slice(0, RECENT_LIMIT));             // keep the last 3
}

function removeRecent(name) {
  saveRecent(loadRecent().filter((n) => n !== name));
}

// ----- 4. Helper functions -----

// Show one screen and hide the other two
function showScreen(screen) {
  startScreen.classList.add("hidden");
  questionScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  screen.classList.remove("hidden");
}

// Read the clock and turn it into a time of day
function getTimeOfDay() {
  const hour = new Date().getHours(); // 0-23
  if (hour < 11) return "morning";
  if (hour < 17) return "afternoon";
  if (hour < 22) return "evening";
  return "late";
}

// Turn the 1-10 slider into a hunger level
function hungerLevel(number) {
  if (number <= 3) return "snacky";
  if (number <= 7) return "hungry";
  return "starving";
}

// Pick a random item from a list
function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// ----- 5. Questions -----
function showQuestion() {
  const q = questions[step];
  progress.textContent = `Question ${step + 1} of ${questions.length}`;
  questionText.textContent = q.text;
  answersBox.innerHTML = ""; // clear the old buttons

  if (q.slider) {
    // Big number that changes as she drags the slider
    const number = document.createElement("p");
    number.id = "hunger-value";
    number.textContent = "5";

    const slider = document.createElement("input");
    slider.type = "range";
    slider.min = 1;
    slider.max = 10;
    slider.value = 5;
    slider.id = "hunger-slider";
    slider.addEventListener("input", () => {
      number.textContent = slider.value;
    });

    const nextBtn = document.createElement("button");
    nextBtn.textContent = "Next";
    nextBtn.addEventListener("click", () => {
      pickAnswer(q.key, hungerLevel(Number(slider.value)));
    });

    answersBox.append(number, slider, nextBtn);
  } else {
    // One button per option
    q.options.forEach((option) => {
      const btn = document.createElement("button");
      btn.textContent = option.label;
      btn.addEventListener("click", () => pickAnswer(q.key, option.value));
      answersBox.appendChild(btn);
    });
  }
}

// Save the answer and move to the next question (or the result)
function pickAnswer(key, value) {
  answers[key] = value;
  step++;
  if (step < questions.length) {
    showQuestion();
  } else {
    vetoed = [];
    showResult();
  }
}

// ----- 6. The scoring -----
function pickRestaurant() {
  const time = getTimeOfDay();
  const today = new Date().getDay(); // 0 = Sunday, 1 = Monday ... 6 = Saturday

  // Must-haves: open today, right time of day, right type, and not vetoed
  let options = restaurants.filter(
    (r) =>
      !(r.closedDays || []).includes(today) &&
      r.times.includes(time) &&
      r.type.includes(answers.type) &&
      !vetoed.includes(r.name)
  );

  if (options.length === 0) return null;

  // Kind of place: only keep matching places, unless she picked "Doesn't matter".
  // If nothing matches, ignore this question instead of showing "Nothing left".
  if (answers.style !== "any") {
    const sameStyle = options.filter((r) => r.style.includes(answers.style));
    if (sameStyle.length > 0) options = sameStyle;
  }

  // Nice-to-haves: one point for each answer that matches
  const recent = loadRecent();
  let bestScore = -Infinity;
  let bestPlaces = [];

  options.forEach((r) => {
    const reasons = matchReasons(r);
    let score = reasons.length;

    // Ate here recently? Lose 1.5 points so it doesn't come up every time
    if (recent.includes(r.name)) score -= 1.5;

    if (score > bestScore) {
      bestScore = score;
      bestPlaces = [r];
    } else if (score === bestScore) {
      bestPlaces.push(r); // tie: keep both
    }
  });

  const pick = randomFrom(bestPlaces); // ties are broken at random
  currentReasons = matchReasons(pick);
  return pick;
}

// List the answers a restaurant matches (each one is worth a point)
function matchReasons(r) {
  const reasons = [];
  if (r.vibe.includes(answers.vibe)) reasons.push(answers.vibe.toLowerCase());
  if (r.price.includes(answers.price)) reasons.push(answers.price);
  if (r.location.includes(answers.location)) reasons.push(answers.location.toLowerCase());
  if (r.hunger.includes(answers.hunger)) reasons.push(answers.hunger);
  return reasons;
}

// Build a Google Maps search link for a restaurant
function mapsLink(r) {
  // Use a custom search if the restaurant has one, otherwise name + area
  const area = (r.where || "Fairfax VA").replace(/\(.*?\)/g, ""); // drop notes like "(closes ...)"
  const query = r.maps || `${r.name} ${area}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

// ----- 7. The result screen -----
function showResult() {
  showScreen(resultScreen);
  currentPick = pickRestaurant();

  if (currentPick === null) {
    resultName.textContent = "Nothing left!";
    resultDetails.textContent = "";
    resultMessage.textContent = "You vetoed everything. Start over and be less picky.";
    resultReasons.textContent = "";
    vetoBtn.classList.add("hidden");
    mapsBtn.classList.add("hidden");
    return;
  }

  resultName.textContent = currentPick.name;
  resultDetails.textContent = currentPick.where
    ? `${currentPick.food} · ${currentPick.where}`
    : currentPick.food;
  resultMessage.textContent = currentPick.note || randomFrom(messages);

  // Why it was picked (kind of place first, if she chose one and it matches)
  const shown = [...currentReasons];
  if (answers.style !== "any" && currentPick.style.includes(answers.style)) {
    shown.unshift(answers.style);
  }
  resultReasons.textContent = shown.length
    ? `Matched: ${shown.join(" · ")}`
    : "Best we could do right now";

  // Directions and hours
  mapsBtn.href = mapsLink(currentPick);
  mapsBtn.classList.remove("hidden");

  vetoBtn.classList.remove("hidden");
  addRecent(currentPick.name); // remember this pick
}

// ----- 8. Buttons -----
startBtn.addEventListener("click", () => {
  step = 0;
  answers = {};
  showScreen(questionScreen);
  showQuestion();
});

vetoBtn.addEventListener("click", () => {
  vetoed.push(currentPick.name);
  removeRecent(currentPick.name); // vetoed means we didn't go, so don't count it as recent

  // Tanka Jahari takes over the screen...
  resultScreen.classList.add("vetoing");
  tanka.classList.remove("hidden");
  tankaText.classList.remove("hidden");
  vetoBtn.classList.add("hidden");
  restartBtn.classList.add("hidden");
  mapsBtn.classList.add("hidden");

  // ...then leaves after 5 seconds and a new place is picked
  setTimeout(() => {
    resultScreen.classList.remove("vetoing");
    tanka.classList.add("hidden");
    tankaText.classList.add("hidden");
    restartBtn.classList.remove("hidden");
    showResult();
  }, 5000);
});

restartBtn.addEventListener("click", () => {
  showScreen(startScreen);
});

// ----- 9. Install as an app (service worker) -----
// Only runs in browsers that support it. Older ones just skip this.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // If it fails, the app still works normally online
    });
  });
}