/* global angular */

angular
  .module("solofuelApp", [])
  .factory("StateService", function ($window) {
    const STORAGE_KEY = "solofuel_state_v3";

    const recipeLibrary = [
      {
        name: "Shakshuka Egg Skillet",
        calories: 430,
        protein: 24,
        ingredients: ["eggs", "tomato", "onion", "garlic", "olive oil"],
        ingredientDetails: [
          { name: "eggs", qty: "3" },
          { name: "tomato", qty: "2" },
          { name: "onion", qty: "1/2" },
          { name: "garlic", qty: "2 cloves" },
          { name: "olive oil", qty: "1 tbsp" },
        ],
        steps: ["Sauté onions and garlic in olive oil", "Add tomatoes and simmer", "Crack eggs and cook until set"],
        videoUrl: "https://www.youtube.com/watch?v=8ZtInClXe1Q",
        image:
          "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80",
        cuisineTags: ["mediterranean"],
        cycleTags: ["all", "follicular"],
        dietTags: ["vegetarian", "eggitarian", "high-protein"],
      },
      {
        name: "Tofu Veg Noodle Bowl",
        calories: 510,
        protein: 26,
        ingredients: ["tofu", "noodles", "soy sauce", "carrot", "spring onion"],
        ingredientDetails: [
          { name: "tofu", qty: "200g" },
          { name: "noodles", qty: "150g" },
          { name: "soy sauce", qty: "2 tbsp" },
          { name: "carrot", qty: "1" },
          { name: "spring onion", qty: "2 stalks" },
        ],
        steps: ["Boil noodles", "Stir-fry tofu and veggies", "Toss with soy sauce and noodles"],
        videoUrl: "https://www.youtube.com/watch?v=YJwQ8G4x8bE",
        image:
          "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
        cuisineTags: ["chinese", "japanese"],
        cycleTags: ["luteal", "menstrual"],
        dietTags: ["vegan", "vegetarian"],
      },
      {
        name: "Mediterranean Chickpea Bowl",
        calories: 540,
        protein: 23,
        ingredients: ["chickpea", "cucumber", "tomato", "feta", "olive oil"],
        ingredientDetails: [
          { name: "chickpea", qty: "1 cup cooked" },
          { name: "cucumber", qty: "1/2" },
          { name: "tomato", qty: "1" },
          { name: "feta", qty: "1/4 cup" },
          { name: "olive oil", qty: "1 tbsp" },
        ],
        steps: ["Chop veggies", "Toss chickpeas with veggies", "Top with feta and olive oil"],
        videoUrl: "https://www.youtube.com/watch?v=cXkE0pBYQdU",
        image:
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
        cuisineTags: ["mediterranean"],
        cycleTags: ["all"],
        dietTags: ["vegan", "vegetarian", "eggitarian"],
      },
      {
        name: "Chicken Rice Stir Fry",
        calories: 620,
        protein: 40,
        ingredients: ["chicken", "rice", "soy sauce", "broccoli", "ginger"],
        ingredientDetails: [
          { name: "chicken", qty: "200g" },
          { name: "rice", qty: "1 cup cooked" },
          { name: "soy sauce", qty: "2 tbsp" },
          { name: "broccoli", qty: "1 cup" },
          { name: "ginger", qty: "1 tsp" },
        ],
        steps: ["Cook rice", "Stir-fry chicken with ginger", "Add broccoli and soy sauce", "Combine with rice"],
        videoUrl: "https://www.youtube.com/watch?v=H3eYq1cR0R8",
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
        cuisineTags: ["chinese"],
        cycleTags: ["ovulatory", "follicular"],
        dietTags: ["high-protein"],
      },
      {
        name: "Paneer Tikka Bowl",
        calories: 580,
        protein: 34,
        ingredients: ["paneer", "yogurt", "onion", "capsicum", "spices"],
        ingredientDetails: [
          { name: "paneer", qty: "200g" },
          { name: "yogurt", qty: "2 tbsp" },
          { name: "onion", qty: "1/2" },
          { name: "capsicum", qty: "1" },
          { name: "spices", qty: "1 tbsp tikka mix" },
        ],
        steps: ["Marinate paneer", "Skewer with veggies", "Roast or air-fry until charred"],
        videoUrl: "https://www.youtube.com/watch?v=vUHpY40n2N8",
        image:
          "https://images.unsplash.com/photo-1604908811370-10d57d7ec7df?auto=format&fit=crop&w=900&q=80",
        cuisineTags: ["indian"],
        cycleTags: ["all", "luteal"],
        dietTags: ["vegetarian", "eggitarian", "high-protein"],
      },
      {
        name: "Salmon Sushi Bowl",
        calories: 590,
        protein: 38,
        ingredients: ["salmon", "rice", "cucumber", "avocado", "soy sauce"],
        ingredientDetails: [
          { name: "salmon", qty: "150g" },
          { name: "rice", qty: "1 cup cooked" },
          { name: "cucumber", qty: "1/2" },
          { name: "avocado", qty: "1/2" },
          { name: "soy sauce", qty: "2 tbsp" },
        ],
        steps: ["Cook rice", "Assemble bowl with salmon and veggies", "Drizzle soy sauce"],
        videoUrl: "https://www.youtube.com/watch?v=nvQZQ0jrIS8",
        image:
          "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=900&q=80",
        cuisineTags: ["japanese"],
        cycleTags: ["ovulatory", "follicular"],
        dietTags: ["pescatarian", "high-protein"],
      },
    ];

    function defaultState() {
      return {
        auth: { isLoggedIn: false, onboarded: false, name: "", email: "" },
        profile: {
          calorieGoal: 2000,
          proteinGoal: 100,
          dietaryPreference: "none",
          cuisine: "mediterranean",
          cyclePhase: "none",
        },
        inventory: [],
        cookLog: [],
      };
    }

    function load() {
      const raw = $window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      try {
        const parsed = JSON.parse(raw);
        return {
          ...defaultState(),
          ...parsed,
          auth: { ...defaultState().auth, ...(parsed.auth || {}) },
          profile: { ...defaultState().profile, ...(parsed.profile || {}) },
          inventory: Array.isArray(parsed.inventory) ? parsed.inventory : [],
          cookLog: Array.isArray(parsed.cookLog) ? parsed.cookLog : [],
        };
      } catch (_err) {
        return defaultState();
      }
    }

    let state = load();

    function persist() {
      $window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    const api = {
      getState: () => state,
      getRecipes: () => recipeLibrary,
      save: persist,
      reset() {
        state = defaultState();
        persist();
      },
      logout() {
        state.auth = { ...defaultState().auth };
        persist();
      },
      addInventory(item) {
        if (!state.inventory.includes(item)) {
          state.inventory.push(item);
          state.inventory.sort();
          persist();
        }
      },
      removeInventory(item) {
        state.inventory = state.inventory.filter((x) => x !== item);
        persist();
      },
      addCookLog(entry) {
        state.cookLog.unshift(entry);
        persist();
      },
      deleteCookLogAt(index) {
        state.cookLog.splice(index, 1);
        persist();
      },
      addRecipe(recipe) {
        recipeLibrary.unshift(recipe);
      },
    };

    return api;
  })
  .component("appRoot", {
    template: `
      <div ng-if="!$ctrl.state.auth.isLoggedIn">
        <section class="auth-card">
          <h2>Login</h2>
          <form ng-submit="$ctrl.login()">
            <label>Name
              <input ng-model="$ctrl.loginForm.name" required />
            </label>
            <label>Email
              <input type="email" ng-model="$ctrl.loginForm.email" required />
            </label>
            <button type="submit">Continue</button>
          </form>
        </section>
      </div>

      <div ng-if="$ctrl.state.auth.isLoggedIn && !$ctrl.state.auth.onboarded">
        <section class="auth-card">
          <h2>Create Your Profile</h2>
          <form ng-submit="$ctrl.finishOnboarding()">
            <label>Calorie goal (kcal/day)
              <input type="number" min="500" ng-model="$ctrl.onboard.calorieGoal" required />
            </label>
            <label>Protein goal (g/day)
              <input type="number" min="10" ng-model="$ctrl.onboard.proteinGoal" required />
            </label>
            <label>Dietary preference
              <select ng-model="$ctrl.onboard.dietaryPreference">
                <option value="none">No preference</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="vegan">Vegan</option>
                <option value="pescatarian">Pescatarian</option>
                <option value="eggitarian">Eggitarian</option>
                <option value="high-protein">High Protein Focus</option>
              </select>
            </label>
            <label>Cuisine you like
              <select ng-model="$ctrl.onboard.cuisine">
                <option value="chinese">Chinese</option>
                <option value="mediterranean">Mediterranean</option>
                <option value="indian">Indian</option>
                <option value="mexican">Mexican</option>
                <option value="japanese">Japanese</option>
                <option value="american">American</option>
              </select>
            </label>
            <label>Cycle phase (optional)
              <select ng-model="$ctrl.onboard.cyclePhase">
                <option value="none">Not tracking</option>
                <option value="menstrual">Menstrual</option>
                <option value="follicular">Follicular</option>
                <option value="ovulatory">Ovulatory</option>
                <option value="luteal">Luteal</option>
              </select>
            </label>
            <button type="submit">Finish Onboarding</button>
          </form>
        </section>
      </div>

      <div ng-if="$ctrl.state.auth.isLoggedIn && $ctrl.state.auth.onboarded">
        <header class="topbar">
          <div>
            <h1>SoloFuel</h1>
          </div>
          <div class="profile-menu-wrap">
            <button class="profile-chip" type="button" ng-click="$ctrl.toggleProfileMenu()" aria-expanded="{{$ctrl.menuOpen}}">
              <span class="avatar">{{$ctrl.avatar}}</span>
              <span>{{$ctrl.state.auth.name || 'Profile'}}</span>
            </button>
            <div class="profile-dropdown" ng-class="{hidden: !$ctrl.menuOpen}">
              <button class="dropdown-item" type="button" ng-click="$ctrl.setTab('profile')">Open Profile</button>
              <button class="dropdown-item" type="button" ng-click="$ctrl.setTab('settings')">Settings</button>
              <button class="dropdown-item danger" type="button" ng-click="$ctrl.logout()">Logout</button>
            </div>
          </div>
        </header>

        <main>
          <nav class="tabs">
            <button class="tab-button" ng-class="{active: $ctrl.tab === 'dashboard'}" ng-click="$ctrl.setTab('dashboard')">Dashboard</button>
            <button class="tab-button" ng-class="{active: $ctrl.tab === 'groceries'}" ng-click="$ctrl.setTab('groceries')">Groceries</button>
            <button class="tab-button" ng-class="{active: $ctrl.tab === 'recipes'}" ng-click="$ctrl.setTab('recipes')">Recipes</button>
            <button class="tab-button" ng-class="{active: $ctrl.tab === 'progress'}" ng-click="$ctrl.setTab('progress')">Progress</button>
          </nav>

          <section class="panel" ng-class="{active: $ctrl.tab === 'dashboard'}">
            <progress-cards state="$ctrl.state" refresh-key="$ctrl.refreshKey" on-log="$ctrl.logRecipe(entry)" on-remove="$ctrl.removeCookEntry(index)" on-open-recipe-form="$ctrl.openRecipeForm()"></progress-cards>
          </section>

          <section class="panel" ng-class="{active: $ctrl.tab === 'groceries'}">
            <groceries state="$ctrl.state" on-add="$ctrl.addInventory(item)" on-remove="$ctrl.removeInventory(item)" on-add-recipe="$ctrl.addRecipe(recipe)"></groceries>
          </section>

          <section class="panel" ng-class="{active: $ctrl.tab === 'recipes'}">
            <recipe-list state="$ctrl.state" on-add-recipe="$ctrl.addRecipe(recipe)" force-open="$ctrl.recipeFormOpen"></recipe-list>
          </section>

          <section class="panel" ng-class="{active: $ctrl.tab === 'progress'}">
            <progress-view state="$ctrl.state"></progress-view>
          </section>

          <section class="panel" ng-class="{active: $ctrl.tab === 'settings'}">
            <settings-panel on-profile="$ctrl.setTab('profile')" on-logout="$ctrl.logout()" on-reset="$ctrl.reset()"></settings-panel>
          </section>
        </main>
      </div>
    `,
    controller: function (StateService, $document) {
      this.state = StateService.getState();
      this.tab = "dashboard";
      this.menuOpen = false;
      this.avatar = "?";
      this.refreshKey = 0;
      this.recipeFormOpen = 0;

      const updateAvatar = () => {
        const name = this.state.auth.name || "U";
        this.avatar = name.trim()[0]?.toUpperCase() || "U";
      };
      updateAvatar();

      this.loginForm = { name: "", email: "" };
      this.onboard = { ...this.state.profile };

      this.login = () => {
        this.state.auth.name = this.loginForm.name.trim();
        this.state.auth.email = this.loginForm.email.trim();
        this.state.auth.isLoggedIn = true;
        StateService.save();
      };

      this.finishOnboarding = () => {
        Object.assign(this.state.profile, this.onboard);
        this.state.auth.onboarded = true;
        StateService.save();
      };

      this.setTab = (tab) => {
        const fromGroceries = this.tab === "groceries" && tab === "dashboard";
        this.tab = tab;
        this.menuOpen = false;
        if (fromGroceries || tab === "dashboard") this.refreshKey += 1;
      };

      this.openRecipeForm = () => {
        this.recipeFormOpen = Date.now();
        this.tab = "recipes";
      };

      this.toggleProfileMenu = () => {
        this.menuOpen = !this.menuOpen;
      };

      $document.on("click", (evt) => {
        const target = evt.target;
        if (!target.closest(".profile-menu-wrap")) {
          this.menuOpen = false;
        }
      });

      this.logout = () => {
        StateService.logout();
        this.state = StateService.getState();
        this.tab = "dashboard";
        updateAvatar();
      };

      this.reset = () => {
        StateService.reset();
        this.state = StateService.getState();
        this.tab = "dashboard";
        updateAvatar();
      };

      this.addInventory = (item) => {
        StateService.addInventory(item);
      };

      this.removeInventory = (item) => {
        StateService.removeInventory(item);
      };

      this.saveProfile = (profile) => {
        Object.assign(this.state.profile, profile);
        StateService.save();
      };

      this.logRecipe = (entry) => {
        StateService.addCookLog(entry);
      };

      this.removeCookEntry = (index) => {
        StateService.deleteCookLogAt(index);
      };

      this.addRecipe = (recipe) => {
        StateService.addRecipe(recipe);
      };
    },
  })
  .component("progressCards", {
    bindings: { state: "<", refreshKey: "<", onLog: "&", onRemove: "&", onOpenRecipeForm: "&" },
    template: `
      <div class="progress-row">
        <div class="card">
          <h2>Today's Calorie Progress</h2>
          <p>{{$ctrl.today.calories}} / {{$ctrl.state.profile.calorieGoal}} kcal</p>
          <div class="progress-track"><div class="progress-fill" ng-style="{'width': $ctrl.caloriePct + '%'}"></div></div>
        </div>
        <div class="card">
          <h2>Today's Protein Progress</h2>
          <p>{{$ctrl.today.protein}} / {{$ctrl.state.profile.proteinGoal}} g</p>
          <div class="progress-track"><div class="progress-fill protein" ng-style="{'width': $ctrl.proteinPct + '%'}"></div></div>
        </div>
        <div class="card wide subcard">
          <h3>Today's Cook Log</h3>
          <ul>
            <li ng-repeat="entry in $ctrl.todayEntries track by $index">
              <span>
                <strong>{{entry.name}}</strong>
                <small>{{entry.time}}</small>
              </span>
              <span>{{entry.calories}} kcal, {{entry.protein}}g</span>
              <button type="button" class="ghost small" ng-click="$ctrl.onRemove({index: $index})">Remove</button>
            </li>
            <li ng-if="!$ctrl.todayEntries.length">No meals logged today yet.</li>
          </ul>
        </div>
      </div>
        <div class="card wide">
        <div class="card-header">
          <h2>Recommended Recipes</h2>
          <button type="button" class="ghost big" ng-click="$ctrl.onOpenRecipeForm()">Add Recipe</button>
        </div>
        <p class="hint">Only recipes with all required groceries available are shown.</p>
        <div class="recipe-grid">
          <article class="recipe clickable" ng-repeat="recipe in $ctrl.recipes" ng-click="$ctrl.openRecipe(recipe)">
            <img ng-src="{{recipe.image}}" alt="{{recipe.name}}" />
            <div class="recipe-body">
              <div class="recipe-top">
                <h3>{{recipe.name}}</h3>
                <span class="tag">{{recipe.dietTags[0] || 'flex'}}</span>
              </div>
              <p>{{recipe.calories}} kcal • {{recipe.protein}}g protein</p>
              <p class="tiny availability">Grocery available</p>
              <p class="tiny">Ingredients: {{recipe.ingredients.join(', ')}}</p>
            </div>
          </article>
          <div class="alert" ng-if="!$ctrl.recipes.length">
            <span>Time to restock.</span>
            <button type="button" class="ghost small" ng-click="$ctrl.onGoGroceries()">Go to Groceries</button>
          </div>
        </div>

        <div class="modal-backdrop" ng-if="$ctrl.selected">
          <div class="modal">
            <div class="modal-header">
              <h3>{{ $ctrl.selected.name }}</h3>
              <a ng-if="$ctrl.selected.videoUrl" class="icon-btn" ng-href="{{ $ctrl.selected.videoUrl }}" target="_blank" rel="noreferrer">Watch</a>
            </div>
            <p>{{ $ctrl.selected.calories }} kcal • {{ $ctrl.selected.protein }}g protein</p>
            <p class="tiny">Cuisine: {{ $ctrl.selected.cuisineTags.join(', ') }} • {{ $ctrl.selected.dietTags[0] || 'flex' }}</p>
            <h4>Ingredients</h4>
            <ul class="modal-list">
              <li ng-repeat="i in ($ctrl.selected.ingredientDetails || $ctrl.selected.ingredients)">
                <span ng-if="i.name">{{i.name}}<span ng-if="i.qty"> — {{i.qty}}</span></span>
                <span ng-if="!i.name">{{i}}</span>
              </li>
            </ul>
            <h4>Steps</h4>
            <ol class="modal-list">
              <li ng-repeat="step in $ctrl.selected.steps">{{step}}</li>
              <li ng-if="!$ctrl.selected.steps || !$ctrl.selected.steps.length">No steps provided.</li>
            </ol>
            <div class="modal-actions">
              <button type="button" class="ghost" ng-click="$ctrl.closeModal()">Cancel</button>
              <button type="button" ng-click="$ctrl.addRecipe($ctrl.selected)">Cook This</button>
            </div>
          </div>
        </div>
      </div>
    `,
    controller: function (StateService) {
      const sameDay = (a, b) =>
        a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

      this.$doCheck = () => {
        if (this._prevLen !== this.state.cookLog.length) {
          this._prevLen = this.state.cookLog.length;
          this.buildTodayEntries();
          computeToday();
        }
      };

      const computeToday = () => {
        const today = new Date();
        const entries = this.state.cookLog.filter((e) => sameDay(new Date(e.at), today));
        const calories = entries.reduce((s, e) => s + e.calories, 0);
        const protein = entries.reduce((s, e) => s + e.protein, 0);
        this.today = { calories, protein };
        this.caloriePct = Math.min(100, Math.round((calories / this.state.profile.calorieGoal) * 100));
        this.proteinPct = Math.min(100, Math.round((protein / this.state.profile.proteinGoal) * 100));
      };

      const matchesDiet = (recipe, preference) => {
        if (preference === "none") return true;
        if (preference === "high-protein") return recipe.protein >= 25;
        return recipe.dietTags.includes(preference);
      };

      const profileRecipes = () => {
        const { dietaryPreference, cuisine, cyclePhase, proteinGoal, calorieGoal } = this.state.profile;
        return StateService.getRecipes()
          .filter((r) => matchesDiet(r, dietaryPreference))
          .map((r) => {
            let score = 0;
            if (r.cuisineTags.includes(cuisine)) score += 3;
            if (cyclePhase !== "none" && (r.cycleTags.includes(cyclePhase) || r.cycleTags.includes("all"))) score += 2;
            if (proteinGoal >= 120 && r.protein >= 30) score += 2;
            if (calorieGoal <= 1800 && r.calories <= 500) score += 1;
            return { ...r, score };
          })
          .sort((a, b) => b.score - a.score);
      };

      const hasAllIngredients = (recipe) => recipe.ingredients.every((i) => this.state.inventory.includes(i));

      this.$onInit = () => {
        computeToday();
        this.recipes = profileRecipes().filter(hasAllIngredients).slice(0, 6);
        this.selected = null;
        this.buildTodayEntries();
        this._prevLen = this.state.cookLog.length;
      };

      this.$onChanges = () => {
        computeToday();
        this.recipes = profileRecipes().filter(hasAllIngredients).slice(0, 6);
        this.buildTodayEntries();
      };

      this.openRecipe = (recipe) => {
        this.selected = recipe;
      };

      this.closeModal = () => {
        this.selected = null;
      };

      this.addRecipe = (recipe) => {
        this.onLog({
          entry: {
            name: recipe.name,
            calories: recipe.calories,
            protein: recipe.protein,
            at: new Date().toISOString(),
          },
        });
        this._prevLen = this.state.cookLog.length; // updated via service reference
        computeToday();
        this.buildTodayEntries();
        this.closeModal();
      };

      this.buildTodayEntries = () => {
        const today = new Date();
        this.todayEntries = this.state.cookLog
          .filter((e) => sameDay(new Date(e.at), today))
          .map((e) => ({
            ...e,
            time: new Date(e.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          }));
      };
    },
  })
  .component("groceries", {
    bindings: { state: "<", onAdd: "&", onRemove: "&", onAddRecipe: "&" },
    template: `
      <div class="card wide">
        <h2>Grocery Inventory</h2>
        <form class="inventory-form" ng-submit="$ctrl.submit()">
          <input ng-model="$ctrl.newItem" placeholder="Add grocery item (e.g. eggs)" required />
          <button type="submit">Add</button>
        </form>
        <div class="inventory-grid">
          <div>
            <h3>Available in Inventory</h3>
            <ul>
              <li ng-repeat="item in $ctrl.state.inventory">
                <span>{{item}}</span>
                <button type="button" class="ghost small" ng-click="$ctrl.onRemove({item})">Remove</button>
              </li>
              <li ng-if="!$ctrl.state.inventory.length">No grocery items added yet.</li>
            </ul>
          </div>
          <div>
            <h3>Suggested to Buy</h3>
            <ul>
              <li ng-repeat="item in $ctrl.suggestions">
                <span>{{item.name}}</span>
                <small>{{item.count}} recipe(s)</small>
                <button type="button" class="ghost small" ng-click="$ctrl.onAdd({item: item.name})">+</button>
              </li>
              <li ng-if="!$ctrl.suggestions.length">All key groceries are available.</li>
            </ul>
          </div>
        </div>
      </div>
    `,
    controller: function (StateService) {
      const matchesDiet = (recipe, preference) => {
        if (preference === "none") return true;
        if (preference === "high-protein") return recipe.protein >= 25;
        return recipe.dietTags.includes(preference);
      };

      const profileRecipes = (state) => {
        const { dietaryPreference, cuisine, cyclePhase, proteinGoal, calorieGoal } = state.profile;
        return StateService.getRecipes()
          .filter((r) => matchesDiet(r, dietaryPreference))
          .map((r) => {
            let score = 0;
            if (r.cuisineTags.includes(cuisine)) score += 3;
            if (cyclePhase !== "none" && (r.cycleTags.includes(cyclePhase) || r.cycleTags.includes("all"))) score += 2;
            if (proteinGoal >= 120 && r.protein >= 30) score += 2;
            if (calorieGoal <= 1800 && r.calories <= 500) score += 1;
            return { ...r, score };
          })
          .sort((a, b) => b.score - a.score)
          .slice(0, 8);
      };

      this.$onInit = () => {
        this.newItem = "";
        this.buildSuggestions();
        this._prevInventoryLen = this.state.inventory.length;
      };

      this.$onChanges = () => {
        this.buildSuggestions();
      };

      this.$doCheck = () => {
        if (this._prevInventoryLen !== this.state.inventory.length) {
          this._prevInventoryLen = this.state.inventory.length;
          this.buildSuggestions();
        }
      };

      this.buildSuggestions = () => {
        const counts = {};
        profileRecipes(this.state).forEach((recipe) => {
          recipe.ingredients
            .filter((i) => !this.state.inventory.includes(i))
            .forEach((i) => (counts[i] = (counts[i] || 0) + 1));
        });
        this.suggestions = Object.entries(counts)
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
      };

      this.submit = () => {
        const item = (this.newItem || "").trim().toLowerCase();
        if (!item) return;
        this.onAdd({ item });
        this.newItem = "";
        this.buildSuggestions();
      };
    },
  })
  .component("recipeList", {
    bindings: { state: "<", onAddRecipe: "&", forceOpen: "<" },
    template: `
      <div class="card wide">
        <div class="card-header">
          <h2>All Recipes</h2>
          <button type="button" class="ghost big" title="Add Recipe" aria-label="Add Recipe" ng-click="$ctrl.openForm()">Add Recipe</button>
        </div>
        <div class="recipe-grid">
          <article class="recipe clickable" ng-repeat="recipe in $ctrl.allRecipes" ng-click="$ctrl.openRecipe(recipe)">
            <img ng-src="{{recipe.image}}" alt="{{recipe.name}}" />
            <div class="recipe-body">
                <div class="recipe-top">
                  <h3>{{recipe.name}}</h3>
                  <span class="tag">{{recipe.dietTags[0] || 'flex'}}</span>
                </div>
                <p>{{recipe.calories}} kcal • {{recipe.protein}}g protein</p>
                <p class="tiny">Cuisine: {{recipe.cuisineTags.join(', ')}}</p>
              </div>
            </article>
          </div>
        </div>

      <div class="card wide" ng-if="$ctrl.showForm" id="recipe-add-form">
        <div class="card-header">
          <h3>Add Recipe</h3>
          <button type="button" class="ghost small" ng-click="$ctrl.closeForm()">Back to Recipes</button>
        </div>
        <form class="recipe-form" ng-submit="$ctrl.submit()">
          <label>Name
            <input ng-model="$ctrl.form.name" required />
          </label>
          <label>Calories
            <input type="number" min="0" ng-model="$ctrl.form.calories" required />
          </label>
          <label>Protein (g)
            <input type="number" min="0" ng-model="$ctrl.form.protein" required />
          </label>
          <label>Cuisine
            <select ng-model="$ctrl.form.cuisineTags">
              <option value="mediterranean">Mediterranean</option>
              <option value="chinese">Chinese</option>
              <option value="indian">Indian</option>
              <option value="mexican">Mexican</option>
              <option value="japanese">Japanese</option>
              <option value="american">American</option>
            </select>
          </label>
          <label>Dietary tag
            <select ng-model="$ctrl.form.diet">
              <option value="none">None</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="pescatarian">Pescatarian</option>
              <option value="eggitarian">Eggitarian</option>
              <option value="high-protein">High Protein</option>
            </select>
          </label>
          <label>Video link (YouTube / Instagram)
            <input type="url" ng-model="$ctrl.form.videoUrl" placeholder="https://..." />
          </label>
          <label>Ingredients (one per line, format: name - quantity)
            <textarea ng-model="$ctrl.form.ingredientsText" rows="4" required></textarea>
          </label>
          <label>Steps (one per line)
            <textarea ng-model="$ctrl.form.stepsText" rows="4"></textarea>
          </label>
          <button type="submit">Save Recipe</button>
        </form>
      </div>

      <div class="card wide">
        <h3>Add Recipe Link</h3>
        <form class="recipe-form inline" ng-submit="$ctrl.submitLink()">
          <input type="url" ng-model="$ctrl.linkForm.url" placeholder="YouTube/Instagram link" required />
          <input type="text" ng-model="$ctrl.linkForm.name" placeholder="Optional title" />
          <button type="submit">Save Link</button>
        </form>
      </div>

      <div class="modal-backdrop" ng-if="$ctrl.selected">
        <div class="modal">
          <div class="modal-header">
            <h3>{{ $ctrl.selected.name }}</h3>
            <a ng-if="$ctrl.selected.videoUrl" class="icon-btn" ng-href="{{ $ctrl.selected.videoUrl }}" target="_blank" rel="noreferrer">Watch</a>
          </div>
          <p>{{ $ctrl.selected.calories }} kcal • {{ $ctrl.selected.protein }}g protein</p>
          <p class="tiny">Cuisine: {{ $ctrl.selected.cuisineTags.join(', ') }} • {{ $ctrl.selected.dietTags[0] || 'flex' }}</p>
          <h4>Ingredients</h4>
          <ul class="modal-list">
            <li ng-repeat="i in ($ctrl.selected.ingredientDetails || $ctrl.selected.ingredients)">
              <span ng-if="i.name">{{i.name}}<span ng-if="i.qty"> — {{i.qty}}</span></span>
              <span ng-if="!i.name">{{i}}</span>
            </li>
          </ul>
          <h4>Steps</h4>
          <ol class="modal-list">
            <li ng-repeat="step in $ctrl.selected.steps">{{step}}</li>
            <li ng-if="!$ctrl.selected.steps || !$ctrl.selected.steps.length">No steps provided.</li>
          </ol>
          <div class="modal-actions">
            <button type="button" class="ghost" ng-click="$ctrl.closeModal()">Close</button>
          </div>
        </div>
      </div>
    `,
    controller: function (StateService) {
      this.$onInit = () => {
        this.allRecipes = [...StateService.getRecipes()];
        this.showForm = false;
        this.form = this.blankForm();
        this.linkForm = { url: "", name: "" };
        this.selected = null;
        this._lastForce = this.forceOpen;
      };

      this.$onChanges = () => {
        this.allRecipes = [...StateService.getRecipes()];
        if (this.forceOpen && this.forceOpen !== this._lastForce) {
          this.showForm = true;
          this.selected = null;
          this._lastForce = this.forceOpen;
          this.scrollToForm();
        }
      };

      this.openForm = () => {
        this.showForm = true;
        this.selected = null;
        this.scrollToForm();
      };

      this.closeForm = () => {
        this.showForm = false;
      };

      this.scrollToForm = () => {
        setTimeout(() => {
          const el = document.getElementById("recipe-add-form");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 0);
      };

      this.blankForm = () => ({
        name: "",
        calories: 0,
        protein: 0,
        cuisineTags: "mediterranean",
        diet: "none",
        ingredientsText: "",
        stepsText: "",
        videoUrl: "",
      });

      this.submit = () => {
        const ingredients = (this.form.ingredientsText || "")
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean)
          .map((line) => {
            const [n, q] = line.split(/\s*[-:]\s*/);
            return { name: (n || "").toLowerCase(), qty: q || "" };
          });
        const steps = (this.form.stepsText || "").split("\n").map((s) => s.trim()).filter(Boolean);
        const recipe = {
          name: this.form.name,
          calories: Number(this.form.calories),
          protein: Number(this.form.protein),
          ingredients: ingredients.map((i) => i.name),
          ingredientDetails: ingredients,
          steps,
          videoUrl: this.form.videoUrl || "",
          image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
          cuisineTags: [this.form.cuisineTags],
          cycleTags: ["all"],
          dietTags: this.form.diet === "none" ? [] : [this.form.diet],
        };
        this.onAddRecipe({ recipe });
        this.form = this.blankForm();
        this.showForm = false;
        this.allRecipes = [...StateService.getRecipes()];
      };

      this.submitLink = () => {
        const url = (this.linkForm.url || "").trim();
        if (!url) return;
        const name = this.linkForm.name || new URL(url).hostname;
        const recipe = {
          name,
          calories: 0,
          protein: 0,
          ingredients: [],
          ingredientDetails: [],
          steps: [],
          videoUrl: url,
          image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
          cuisineTags: ["american"],
          cycleTags: ["all"],
          dietTags: [],
        };
        this.onAddRecipe({ recipe });
        this.linkForm = { url: "", name: "" };
        this.allRecipes = [...StateService.getRecipes()];
      };

      this.openRecipe = (recipe) => {
        this.selected = recipe;
      };

      this.closeModal = () => {
        this.selected = null;
      };
    },
  })
  .component("profilePanel", {
    bindings: { state: "<", onSave: "&" },
    template: `
      <div class="card wide">
        <h2>Your Profile</h2>
        <dl class="profile-summary">
          <dt>Name</dt><dd>{{$ctrl.state.auth.name}}</dd>
          <dt>Email</dt><dd>{{$ctrl.state.auth.email}}</dd>
          <dt>Calorie goal</dt><dd>{{$ctrl.state.profile.calorieGoal}} kcal/day</dd>
          <dt>Protein goal</dt><dd>{{$ctrl.state.profile.proteinGoal}} g/day</dd>
          <dt>Dietary preference</dt><dd>{{$ctrl.state.profile.dietaryPreference}}</dd>
          <dt>Cuisine</dt><dd>{{$ctrl.state.profile.cuisine}}</dd>
          <dt>Cycle phase</dt><dd>{{$ctrl.state.profile.cyclePhase}}</dd>
        </dl>
        <button type="button" ng-click="$ctrl.editing = !$ctrl.editing">Edit Profile</button>
        <form ng-if="$ctrl.editing" ng-submit="$ctrl.save()">
          <label>Calorie goal (kcal/day)
            <input type="number" min="500" ng-model="$ctrl.form.calorieGoal" required />
          </label>
          <label>Protein goal (g/day)
            <input type="number" min="10" ng-model="$ctrl.form.proteinGoal" required />
          </label>
          <label>Dietary preference
            <select ng-model="$ctrl.form.dietaryPreference">
              <option value="none">No preference</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="pescatarian">Pescatarian</option>
              <option value="eggitarian">Eggitarian</option>
              <option value="high-protein">High Protein Focus</option>
            </select>
          </label>
          <label>Cuisine you like
            <select ng-model="$ctrl.form.cuisine">
              <option value="chinese">Chinese</option>
              <option value="mediterranean">Mediterranean</option>
              <option value="indian">Indian</option>
              <option value="mexican">Mexican</option>
              <option value="japanese">Japanese</option>
              <option value="american">American</option>
            </select>
          </label>
          <label>Cycle phase (optional)
            <select ng-model="$ctrl.form.cyclePhase">
              <option value="none">Not tracking</option>
              <option value="menstrual">Menstrual</option>
              <option value="follicular">Follicular</option>
              <option value="ovulatory">Ovulatory</option>
              <option value="luteal">Luteal</option>
            </select>
          </label>
          <button type="submit">Save Profile</button>
        </form>
      </div>
    `,
    controller: function () {
      this.$onInit = () => {
        this.editing = false;
        this.form = { ...this.state.profile };
      };
      this.$onChanges = () => {
        this.form = { ...this.state.profile };
      };
      this.save = () => {
        this.onSave({ profile: { ...this.form } });
        this.editing = false;
      };
    },
  })
  .component("progressView", {
    bindings: { state: "<" },
    template: `
      <div class="card wide">
        <h2>Progress Calendar</h2>
        <div class="calendar-header">
          <button type="button" class="ghost" ng-click="$ctrl.move(-1)">Previous</button>
          <h3>{{$ctrl.monthLabel}}</h3>
          <button type="button" class="ghost" ng-click="$ctrl.move(1)">Next</button>
        </div>
        <div class="legend">
          <span><i class="dot green"></i>Goal hit</span>
          <span><i class="dot yellow"></i>Almost there</span>
          <span><i class="dot red"></i>Not hit</span>
        </div>
        <div class="calendar-grid">
          <div class="weekday" ng-repeat="w in $ctrl.weekdays">{{w}}</div>
          <div class="day-cell empty" ng-repeat="n in [].constructor($ctrl.offset) track by $index"></div>
          <div class="day-cell" ng-repeat="d in $ctrl.days" ng-class="d.status" title="{{d.tooltip}}">
            <strong>{{d.day}}</strong>
          </div>
        </div>
      </div>

      <div class="card wide">
        <h2>Previous Daily Logs</h2>
        <ul>
          <li ng-repeat="row in $ctrl.history" ng-class="row.status">
            <span>
              <strong>{{row.date}}</strong>
              <small>{{$ctrl.statusLabel(row.status)}}</small>
            </span>
            <span>{{row.calories}} kcal, {{row.protein}}g protein</span>
          </li>
          <li ng-if="!$ctrl.history.length">No previous logs yet.</li>
        </ul>
      </div>
    `,
    controller: function () {
      this.weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      this.month = new Date(new Date().getFullYear(), new Date().getMonth(), 1);

      const proteinStatus = (value, goal) => {
        if (goal <= 0) return "not-hit";
        if (value >= goal) return "goal-hit";
        if (value >= goal * 0.8) return "almost-there";
        return "not-hit";
      };

      const dateToKey = (date) => {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const d = String(date.getDate()).padStart(2, "0");
        return `${y}-${m}-${d}`;
      };

      const dailyTotals = (state) => {
        const map = {};
        state.cookLog.forEach((entry) => {
          const key = dateToKey(new Date(entry.at));
          if (!map[key]) map[key] = { calories: 0, protein: 0 };
          map[key].calories += entry.calories;
          map[key].protein += entry.protein;
        });
        return map;
      };

      this.statusLabel = (status) => {
        if (status === "goal-hit") return "Goal hit";
        if (status === "almost-there") return "Almost there";
        return "Not hit";
      };

      this.move = (step) => {
        this.month = new Date(this.month.getFullYear(), this.month.getMonth() + step, 1);
        this.build();
      };

      this.$onInit = () => this.build();
      this.$onChanges = () => this.build();

      this.build = () => {
        const totals = dailyTotals(this.state);
        const year = this.month.getFullYear();
        const month = this.month.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        this.monthLabel = firstDay.toLocaleDateString(undefined, { month: "long", year: "numeric" });
        this.offset = firstDay.getDay();
        this.days = [];
        for (let day = 1; day <= lastDay.getDate(); day += 1) {
          const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const t = totals[key];
          const status = t ? proteinStatus(t.protein, this.state.profile.proteinGoal) : "";
          const tooltip = t ? `${t.protein}g / ${this.state.profile.proteinGoal}g` : "";
          this.days.push({ day, status, tooltip });
        }
        this.history = Object.entries(totals)
          .sort((a, b) => (a[0] < b[0] ? 1 : -1))
          .map(([date, t]) => ({
            date,
            calories: t.calories,
            protein: t.protein,
            status: proteinStatus(t.protein, this.state.profile.proteinGoal),
          }));
      };
    },
  })
  .component("settingsPanel", {
    bindings: { onProfile: "&", onLogout: "&", onReset: "&" },
    template: `
      <div class="card wide">
        <h2>Settings</h2>
        <p class="hint">Manage your account and local app data.</p>
        <div class="settings-actions">
          <button type="button" class="ghost" ng-click="$ctrl.onProfile()">Go to Profile</button>
          <button type="button" class="ghost danger" ng-click="$ctrl.onLogout()">Logout</button>
          <button type="button" class="ghost danger" ng-click="$ctrl.onReset()">Reset Local Data</button>
        </div>
      </div>
    `,
  });
