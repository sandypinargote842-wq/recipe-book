const FAVORITES_KEY = "recipe-book-favorites-v1";

let favorites = loadFavorites();
let showFavoritesOnly = false;

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const difficultyFilter = document.getElementById("difficultyFilter");
const timeFilter = document.getElementById("timeFilter");
const favoritesBtn = document.getElementById("favoritesBtn");
const recipeGrid = document.getElementById("recipeGrid");
const resultCount = document.getElementById("resultCount");
const recipeModal = document.getElementById("recipeModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveFavorites() {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

function isFavorite(id) {
  return favorites.indexOf(id) !== -1;
}

function toggleFavorite(id) {
  if (isFavorite(id)) {
    favorites = favorites.filter(function (f) { return f !== id; });
  } else {
    favorites.push(id);
  }
  saveFavorites();
  render();
}

function matchesTime(recipe) {
  const value = timeFilter.value;
  if (value === "under30") return recipe.time < 30;
  if (value === "30to60") return recipe.time >= 30 && recipe.time <= 60;
  if (value === "over60") return recipe.time > 60;
  return true;
}

function getFiltered() {
  const query = searchInput.value.trim().toLowerCase();
  return RECIPES.filter(function (r) {
    if (categoryFilter.value !== "all" && r.category !== categoryFilter.value) return false;
    if (difficultyFilter.value !== "all" && r.difficulty !== difficultyFilter.value) return false;
    if (!matchesTime(r)) return false;
    if (showFavoritesOnly && !isFavorite(r.id)) return false;
    if (query) {
      const hay = (r.name + " " + r.description + " " + r.ingredients.join(" ")).toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

function render() {
  const list = getFiltered();
  resultCount.textContent = "Showing " + list.length + " of " + RECIPES.length + " recipes";
  recipeGrid.innerHTML = "";
  if (list.length === 0) {
    recipeGrid.innerHTML = '<p class="empty-note">No recipes match. Try clearing a filter.</p>';
    return;
  }
  list.forEach(function (recipe) {
    const card = document.createElement("article");
    card.className = "recipe-card";
    card.innerHTML =
      '<div class="recipe-banner">' + recipe.emoji + "</div>" +
      '<div class="recipe-body">' +
      "<h2>" + recipe.name + "</h2>" +
      '<div class="badges">' +
      '<span class="badge badge-' + recipe.category.toLowerCase() + '">' + recipe.category + "</span>" +
      '<span class="badge">' + recipe.difficulty + "</span>" +
      '<span class="badge">' + recipe.time + " min</span>" +
      '<span class="badge">' + recipe.servings + " servings</span>" +
      "</div>" +
      "<p>" + recipe.description + "</p>" +
      '<div class="card-actions">' +
      '<span class="view-link">View recipe &rarr;</span>' +
      '<button type="button" class="fav-btn" title="Toggle favorite">' + (isFavorite(recipe.id) ? "★" : "☆") + "</button>" +
      "</div></div>";
    card.addEventListener("click", function () { openRecipe(recipe); });
    card.querySelector(".fav-btn").addEventListener("click", function (e) {
      e.stopPropagation();
      toggleFavorite(recipe.id);
    });
    recipeGrid.appendChild(card);
  });
}

function openRecipe(recipe) {
  modalBody.innerHTML =
    "<h2>" + recipe.emoji + " " + recipe.name + "</h2>" +
    '<div class="modal-meta">' +
    '<span class="badge badge-' + recipe.category.toLowerCase() + '">' + recipe.category + "</span>" +
    '<span class="badge">' + recipe.difficulty + "</span>" +
    '<span class="badge">' + recipe.time + " min</span>" +
    '<span class="badge">' + recipe.servings + " servings</span>" +
    "</div>" +
    "<p>" + recipe.description + "</p>" +
    "<h3>Ingredients</h3><ul>" +
    recipe.ingredients.map(function (i) { return "<li>" + i + "</li>"; }).join("") +
    "</ul>" +
    "<h3>Steps</h3><ol>" +
    recipe.steps.map(function (s) { return "<li>" + s + "</li>"; }).join("") +
    "</ol>" +
    '<p style="margin-top:16px"><button type="button" class="btn-toggle" id="modalFavBtn">' +
    (isFavorite(recipe.id) ? "★ Remove from favorites" : "☆ Add to favorites") +
    "</button></p>";
  recipeModal.classList.remove("hidden");
  document.getElementById("modalFavBtn").addEventListener("click", function () {
    toggleFavorite(recipe.id);
    openRecipe(recipe);
  });
}

function closeModal() {
  recipeModal.classList.add("hidden");
}

searchInput.addEventListener("input", render);
categoryFilter.addEventListener("change", render);
difficultyFilter.addEventListener("change", render);
timeFilter.addEventListener("change", render);
favoritesBtn.addEventListener("click", function () {
  showFavoritesOnly = !showFavoritesOnly;
  favoritesBtn.classList.toggle("active", showFavoritesOnly);
  favoritesBtn.textContent = showFavoritesOnly ? "Showing favorites only" : "Show favorites only";
  render();
});
closeModalBtn.addEventListener("click", closeModal);
recipeModal.addEventListener("click", function (e) {
  if (e.target === recipeModal) closeModal();
});

render();
