const STORAGE_KEY = "solofuel_state_v1";

const recipeLibrary = [
  {
    name: "Greek Yogurt Berry Bowl",
    calories: 320,
    protein: 24,
    ingredients: ["greek yogurt", "berries", "oats", "honey"],
    moodTags: ["low-energy", "normal"],
    cycleTags: ["follicular", "ovulatory"],
    dietTags: ["vegetarian", "high-protein"],
  },
  {
    name: "Lentil Spinach Curry",
    calories: 520,
    protein: 26,
    ingredients: ["lentils", "spinach", "onion", "tomato", "garlic"],
    moodTags: ["stressed", "normal"],
    cycleTags: ["menstrual", "luteal"],
    dietTags: ["vegan", "vegetarian"],
  },
  {
    name: "Salmon Rice Power Bowl",
    calories: 610,
    protein: 39,
    ingredients: ["salmon", "rice", "avocado", "cucumber", "soy sauce"],
    moodTags: ["active", "normal"],
    cycleTags: ["ovulatory", "follicular"],
    dietTags: ["pescatarian", "high-protein"],
  },
  {
    name: "Egg Veggie Scramble",
    calories: 410,
    protein: 28,
    ingredients: ["eggs", "spinach", "bell pepper", "onion", "cheese"],
    moodTags: ["low-energy", "active", "normal"],
    cycleTags: ["all"],
    dietTags: ["vegetarian", "high-protein"],
  },
  {
    name: "Tofu Peanut Noodles",
    calories: 560,
    protein: 25,
    ingredients: ["tofu", "rice noodles", "peanut butter", "carrot", "soy sauce"],
    moodTags: ["social", "active", "normal"],
    cycleTags: ["luteal", "follicular"],
    dietTags: ["vegan", "vegetarian"],
  },
  {
    name: "Chicken Quinoa Salad",
    calories: 540,
    protein: 43,
    ingredients: ["chicken", "quinoa", "lettuce", "tomato", "olive oil"],
    moodTags: ["active", "normal", "social"],
    cycleTags: ["all"],
    dietTags: ["high-protein"],
  },
];

const state = loadState();

const profileForm = document.getElementById("profile-form");
const inventoryForm = document.getElementById("inventory-form");
const cookLogForm = document.getElementById("cook-log-form");
const importForm = document.getElementById("import-form");

profileForm.addEventListener("submit", onSaveProfile);
inventoryForm.addEventListener("submit", onAddInventory);
cookLogForm.addEventListener("submit", onLogMeal);
importForm.addEventListener("submit", onImportRecipe);

renderAll();

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaultState();
  try {
    const parsed = JSON.parse(raw);
    return { ...defaultState(), ...parsed };
  } catch (_err) {
    return defaultState();
  }
}

function defaultState() {
  return {
    profile: {
      calorieGoal: 2000,
      proteinGoal: 100,
      dietaryPreference: "none",
      mood: "normal",
      cyclePhase: "none",
    },
    inventory: [],
    cookLog: [],
    imports: [],
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function onSaveProfile(event) {
  event.preventDefault();
  state.profile = {
    calorieGoal: Number(document.getElementById("calorie-goal").value),
    proteinGoal: Number(document.getElementById("protein-goal").value),
    dietaryPreference: document.getElementById("dietary-preference").value,
    mood: document.getElementById("mood").value,
    cyclePhase: document.getElementById("cycle-phase").value,
  };
  saveState();
  renderAll();
}

function onAddInventory(event) {
  event.preventDefault();
  const input = document.getElementById("inventory-item");
  const item = input.value.trim().toLowerCase();
  if (!item) return;
  if (!state.inventory.includes(item)) state.inventory.push(item);
  input.value = "";
  saveState();
  renderInventory();
  renderRecipes();
}

function onLogMeal(event) {
  event.preventDefault();
  const name = document.getElementById("log-name").value.trim();
  const calories = Number(document.getElementById("log-calories").value);
  const protein = Number(document.getElementById("log-protein").value);
  if (!name) return;
  state.cookLog.unshift({
    name,
    calories,
    protein,
    at: new Date().toISOString(),
  });
  cookLogForm.reset();
  saveState();
  renderCookLog();
  renderProgress();
}

function onImportRecipe(event) {
  event.preventDefault();
  const title = document.getElementById("import-title").value.trim();
  const url = document.getElementById("import-url").value.trim();
  if (!title || !url) return;
  const isValid = /^https:\/\/(www\.)?(youtube\.com|youtu\.be|instagram\.com)\//.test(url);
  if (!isValid) {
    alert("Please use a valid YouTube or Instagram URL.");
    return;
  }
  state.imports.unshift({ title, url });
  importForm.reset();
  saveState();
  renderImports();
}

function renderAll() {
  renderProfile();
  renderInventory();
  renderRecipes();
  renderCookLog();
  renderProgress();
  renderImports();
}

function renderProfile() {
  document.getElementById("calorie-goal").value = state.profile.calorieGoal;
  document.getElementById("protein-goal").value = state.profile.proteinGoal;
  document.getElementById("dietary-preference").value = state.profile.dietaryPreference;
  document.getElementById("mood").value = state.profile.mood;
  document.getElementById("cycle-phase").value = state.profile.cyclePhase;
  document.getElementById("calories-goal-display").textContent = state.profile.calorieGoal;
  document.getElementById("protein-goal-display").textContent = state.profile.proteinGoal;
}

function renderInventory() {
  const list = document.getElementById("inventory-list");
  list.innerHTML = "";
  state.inventory.forEach((item) => {
    const li = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = item;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.className = "ghost";
    remove.addEventListener("click", () => {
      state.inventory = state.inventory.filter((x) => x !== item);
      saveState();
      renderInventory();
      renderRecipes();
    });
    li.append(label, remove);
    list.appendChild(li);
  });
}

function renderRecipes() {
  const container = document.getElementById("recipe-list");
  container.innerHTML = "";
  const suggested = getRecipeSuggestions().slice(0, 6);
  if (!suggested.length) {
    container.innerHTML = "<p>No matching recipes yet. Add more inventory items.</p>";
    return;
  }

  suggested.forEach(({ recipe, score, inventoryMatch }) => {
    const card = document.createElement("article");
    card.className = "recipe";
    const canCook = inventoryMatch >= Math.max(2, Math.ceil(recipe.ingredients.length / 2));
    card.innerHTML = `
      <h3>${recipe.name}</h3>
      <p>${recipe.calories} kcal • ${recipe.protein}g protein</p>
      <p>Inventory match: ${inventoryMatch}/${recipe.ingredients.length}</p>
      <p class="tiny">Ingredients: ${recipe.ingredients.join(", ")}</p>
      <p class="tiny">Relevance score: ${score}</p>
      <button ${canCook ? "" : "disabled"}>Cook This</button>
    `;
    const button = card.querySelector("button");
    button.addEventListener("click", () => {
      state.cookLog.unshift({
        name: recipe.name,
        calories: recipe.calories,
        protein: recipe.protein,
        at: new Date().toISOString(),
      });
      saveState();
      renderCookLog();
      renderProgress();
    });
    container.appendChild(card);
  });
}

function getRecipeSuggestions() {
  const { dietaryPreference, mood, cyclePhase, calorieGoal, proteinGoal } = state.profile;
  return recipeLibrary
    .filter((recipe) => matchesDiet(recipe, dietaryPreference))
    .map((recipe) => {
      const inventoryMatch = recipe.ingredients.filter((i) => state.inventory.includes(i)).length;
      let score = inventoryMatch * 3;
      if (recipe.moodTags.includes(mood)) score += 3;
      if (cyclePhase !== "none" && (recipe.cycleTags.includes(cyclePhase) || recipe.cycleTags.includes("all"))) {
        score += 2;
      }
      if (proteinGoal >= 120 && recipe.protein >= 30) score += 2;
      if (calorieGoal <= 1800 && recipe.calories <= 500) score += 1;
      return { recipe, score, inventoryMatch };
    })
    .sort((a, b) => b.score - a.score);
}

function matchesDiet(recipe, preference) {
  if (preference === "none") return true;
  if (preference === "high-protein") return recipe.protein >= 25;
  return recipe.dietTags.includes(preference);
}

function renderCookLog() {
  const list = document.getElementById("cook-log-list");
  list.innerHTML = "";
  state.cookLog.forEach((entry, index) => {
    const li = document.createElement("li");
    const date = new Date(entry.at);
    li.innerHTML = `
      <span>
        <strong>${entry.name}</strong>
        <small>${date.toLocaleString()}</small>
      </span>
      <span>${entry.calories} kcal, ${entry.protein}g</span>
      <button class="ghost" type="button">Delete</button>
    `;
    li.querySelector("button").addEventListener("click", () => {
      state.cookLog.splice(index, 1);
      saveState();
      renderCookLog();
      renderProgress();
    });
    list.appendChild(li);
  });
}

function renderProgress() {
  const today = new Date();
  const dayEntries = state.cookLog.filter((entry) => sameDay(today, new Date(entry.at)));
  const calories = dayEntries.reduce((sum, e) => sum + e.calories, 0);
  const protein = dayEntries.reduce((sum, e) => sum + e.protein, 0);
  document.getElementById("calories-total").textContent = String(calories);
  document.getElementById("protein-total").textContent = String(protein);
}

function sameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function renderImports() {
  const list = document.getElementById("import-list");
  list.innerHTML = "";
  state.imports.forEach((entry) => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="${entry.url}" target="_blank" rel="noreferrer">${entry.title}</a>`;
    list.appendChild(li);
  });
}
