const dishSelect = document.getElementById("dish-select");
const starRating = document.getElementById("star-rating");
const ratingMessage = document.getElementById("rating-message");
const submitButton = document.getElementById("submit-rating");
const ratingResults = document.getElementById("rating-results");

const STORAGE_KEY = "hallbiteRatings";

let selectedRating = 0;

// Load dishes from the weekly menu in menu.js.
// Keep this list synchronized with your menu.
const dishes = [
    "Idli",
    "Vada",
    "Sambhar",
    "Egg Curry",
    "Rajma",
    "Dalma",
    "Mung Chila",
    "Fish Curry",
    "Paneer Bhurji",
    "Peas Kachori",
    "Chicken Kosa",
    "Palak Paneer",
    "Veg Pulao",
    "Uttapam",
    "Jeera Rice",
    "Aloo Paratha",
    "Fish Mustard",
    "Hariyali Chicken",
    "Chilli Paneer",
    "Masala Dosa",
    "Kabuli Chhole",
    "Pasta",
    "Khichdi",
    "Veg Sandwich",
    "Chicken Biryani",
    "Veg Biryani",
    "Paneer Pasanda",
    "Pav Bhaji"
];

// Read saved ratings.
function getRatings() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
}

// Save ratings.
function saveRatings(ratings) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ratings));
}

// Add dishes to dropdown.
function loadDishes() {
    dishes.forEach(dish => {
        const option = document.createElement("option");
        option.value = dish;
        option.textContent = dish;
        dishSelect.appendChild(option);
    });
}

// Update star appearance.
function updateStars() {
    const stars = starRating.querySelectorAll("button");

    stars.forEach(star => {
        const value = Number(star.dataset.rating);
        star.textContent = value <= selectedRating ? "★" : "☆";
    });
}

// Select a rating.
starRating.addEventListener("click", event => {
    const star = event.target.closest("button");

    if (!star) return;

    selectedRating = Number(star.dataset.rating);

    updateStars();

    ratingMessage.textContent = `You selected ${selectedRating} out of 5 stars.`;
});

// Submit rating.
submitButton.addEventListener("click", () => {
    const dish = dishSelect.value;

    if (!dish) {
        ratingMessage.textContent = "Please select a dish.";
        return;
    }

    if (selectedRating === 0) {
        ratingMessage.textContent = "Please select a star rating.";
        return;
    }

    const ratings = getRatings();

    if (!ratings[dish]) {
        ratings[dish] = [];
    }

    ratings[dish].push(selectedRating);

    saveRatings(ratings);

    ratingMessage.textContent = "Thank you! Your rating has been saved.";

    dishSelect.value = "";
    selectedRating = 0;

    updateStars();
    displayResults();
});

// Display average ratings.
function displayResults() {
    const ratings = getRatings();

    ratingResults.innerHTML = "";

    const ratedDishes = Object.keys(ratings);

    if (ratedDishes.length === 0) {
        ratingResults.textContent = "No ratings yet. Be the first to rate a dish!";
        return;
    }

    ratedDishes.forEach(dish => {
        const dishRatings = ratings[dish];

        const average =
            dishRatings.reduce((total, rating) => total + rating, 0) /
            dishRatings.length;

        const resultCard = document.createElement("div");
        resultCard.className = "rating-card";

        const dishName = document.createElement("h3");
        dishName.textContent = dish;

        const averageText = document.createElement("p");
        averageText.textContent = `⭐ ${average.toFixed(1)} / 5`;

        const countText = document.createElement("p");
        countText.textContent = `${dishRatings.length} rating(s)`;

        resultCard.append(dishName, averageText, countText);
        ratingResults.appendChild(resultCard);
    });
}

// Initialize page.
loadDishes();
displayResults();