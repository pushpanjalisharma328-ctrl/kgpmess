// ==========================================
// HALLBITE - ADMIN DASHBOARD
// ==========================================

// LocalStorage keys
const RATING_KEY = "hallbiteRatings";
const FEEDBACK_KEY = "hallbiteFeedback";
const POLL_KEY = "hallbitePoll";
const MENU_STORAGE_KEY = "hallbiteWeeklyMenu";

// Dashboard elements
const totalDishesElement = document.getElementById("total-dishes");
const totalRatingsElement = document.getElementById("total-ratings");
const totalFeedbackElement = document.getElementById("total-feedback");
const pendingFeedbackElement = document.getElementById("pending-feedback");

const adminMenuList = document.getElementById("admin-menu-list");
const adminFeedbackList = document.getElementById("admin-feedback-list");
const adminPollResults = document.getElementById("admin-poll-results");

// Menu form elements
const menuDay = document.getElementById("menu-day");
const menuMeal = document.getElementById("menu-meal");
const menuFoodType = document.getElementById("menu-food-type");
const menuDishName = document.getElementById("menu-dish-name");
const addMenuDishButton = document.getElementById("add-menu-dish");
const menuMessage = document.getElementById("menu-message");

// ==========================================
// 1. LOCAL STORAGE FUNCTIONS
// ==========================================

function readStorage(key, fallback) {
    try {
        const savedData = localStorage.getItem(key);
        return savedData ? JSON.parse(savedData) : fallback;
    } catch (error) {
        console.error(`Could not read ${key}:`, error);
        return fallback;
    }
}

function saveMenu(menu) {
    localStorage.setItem(
        MENU_STORAGE_KEY,
        JSON.stringify(menu)
    );
}

// Load weekly menu
let weeklyMenu = readStorage(MENU_STORAGE_KEY, null);

// ==========================================
// 2. DASHBOARD STATISTICS
// ==========================================

function displayStatistics() {
    const ratings = readStorage(RATING_KEY, {});
    const feedback = readStorage(FEEDBACK_KEY, []);

    const ratingCount = Object.values(ratings).reduce(
        (total, dishRatings) => {
            return total + (
                Array.isArray(dishRatings)
                    ? dishRatings.length
                    : 0
            );
        },
        0
    );

    const pendingCount = feedback.filter(
        item => !item.status || item.status === "Pending"
    ).length;

    const uniqueDishes = new Set();

    if (weeklyMenu) {
        Object.values(weeklyMenu).forEach(day => {
            Object.values(day).forEach(meal => {
                meal.groups.forEach(group => {
                    group.dishes.forEach(dish => {
                        uniqueDishes.add(dish);
                    });
                });
            });
        });
    }

    totalDishesElement.textContent = uniqueDishes.size;
    totalRatingsElement.textContent = ratingCount;
    totalFeedbackElement.textContent = feedback.length;
    pendingFeedbackElement.textContent = pendingCount;
}

// ==========================================
// 3. DISPLAY WEEKLY MENU
// ==========================================

function displayMenu() {
    adminMenuList.innerHTML = "";

    if (!weeklyMenu) {
        adminMenuList.textContent =
            "Please open the student Mess Menu page once to initialize the weekly menu.";
        return;
    }

    Object.entries(weeklyMenu).forEach(([day, meals]) => {

        Object.entries(meals).forEach(([mealName, mealData]) => {

            mealData.groups.forEach(group => {

                group.dishes.forEach(dish => {

                    const card = document.createElement("div");
                    card.className = "admin-card";

                    const heading = document.createElement("h3");
                    heading.textContent = dish;

                    const details = document.createElement("p");
                    details.textContent =
                        `${day} | ${mealName} | ${
                            group.type === "veg"
                                ? "Vegetarian"
                                : "Non-Vegetarian"
                        }`;

                    const editButton = document.createElement("button");
                    editButton.type = "button";
                    editButton.textContent = "Edit";
                    editButton.className = "edit-dish-btn";

                    editButton.addEventListener("click", () => {
                        editDish(day, mealName, group.type, dish);
                    });

                    const deleteButton = document.createElement("button");
                    deleteButton.type = "button";
                    deleteButton.textContent = "Delete";
                    deleteButton.className = "delete-dish-btn";

                    deleteButton.addEventListener("click", () => {
                        deleteDish(day, mealName, group.type, dish);
                    });

                    card.append(
                        heading,
                        details,
                        editButton,
                        deleteButton
                    );

                    adminMenuList.appendChild(card);
                });

            });

        });

    });
}

// ==========================================
// 4. ADD A NEW DISH
// ==========================================

function addDish() {
    if (!weeklyMenu) {
        menuMessage.textContent =
            "Please open the student Mess Menu page first.";
        return;
    }

    const day = menuDay.value;
    const meal = menuMeal.value;
    const type = menuFoodType.value;
    const dish = menuDishName.value.trim();

    if (!dish) {
        menuMessage.textContent = "Please enter a dish name.";
        return;
    }

    const mealData = weeklyMenu[day]?.[meal];

    if (!mealData) {
        menuMessage.textContent = "Selected meal was not found.";
        return;
    }

    let group = mealData.groups.find(
        item => item.type === type
    );

    if (!group) {
        group = {
            type: type,
            dishes: []
        };

        mealData.groups.push(group);
    }

    const alreadyExists = group.dishes.some(
        item => item.toLowerCase() === dish.toLowerCase()
    );

    if (alreadyExists) {
        menuMessage.textContent =
            "This dish already exists in the selected meal.";
        return;
    }

    group.dishes.push(dish);

    saveMenu(weeklyMenu);

    menuDishName.value = "";

    menuMessage.textContent =
        `${dish} added successfully to ${day} ${meal}.`;

    displayMenu();
    displayStatistics();
}

addMenuDishButton.addEventListener("click", addDish);

// ==========================================
// 5. EDIT AN EXISTING DISH
// ==========================================

function editDish(day, meal, type, oldDish) {
    const newDish = prompt(
        "Enter the updated dish name:",
        oldDish
    );

    if (newDish === null) return;

    const updatedDish = newDish.trim();

    if (!updatedDish) {
        alert("Dish name cannot be empty.");
        return;
    }

    const group = weeklyMenu[day][meal].groups.find(
        item => item.type === type
    );

    if (!group) return;

    if (group.dishes.some(
        dish => dish.toLowerCase() === updatedDish.toLowerCase()
            && dish !== oldDish
    )) {
        alert("This dish already exists in this food category.");
        return;
    }

    const index = group.dishes.indexOf(oldDish);

    if (index === -1) return;

    group.dishes[index] = updatedDish;

    saveMenu(weeklyMenu);

    displayMenu();
    displayStatistics();

    alert("Dish updated successfully!");
}

// ==========================================
// 6. DELETE AN EXISTING DISH
// ==========================================

function deleteDish(day, meal, type, dish) {
    const confirmed = confirm(
        `Are you sure you want to delete ${dish}?`
    );

    if (!confirmed) return;

    const mealData = weeklyMenu[day][meal];

    const group = mealData.groups.find(
        item => item.type === type
    );

    if (!group) return;

    group.dishes = group.dishes.filter(
        item => item !== dish
    );

    mealData.groups = mealData.groups.filter(
        item => item.dishes.length > 0
    );

    saveMenu(weeklyMenu);

    displayMenu();
    displayStatistics();

    alert("Dish deleted successfully!");
}

// ==========================================
// 7. FEEDBACK MANAGEMENT
// ==========================================

function displayFeedback() {
    const feedback = readStorage(FEEDBACK_KEY, []);

    adminFeedbackList.innerHTML = "";

    if (feedback.length === 0) {
        adminFeedbackList.textContent =
            "No student feedback available.";
        return;
    }

    feedback.forEach((item, index) => {

        const card = document.createElement("div");
        card.className = "admin-card";

        const heading = document.createElement("h3");
        heading.textContent = item.category;

        const message = document.createElement("p");
        message.textContent = item.message;

        const status = document.createElement("p");
        status.textContent =
            `Current status: ${item.status || "Pending"}`;

        const select = document.createElement("select");
        select.className = "feedback-status-select";
        select.dataset.index = index;

        ["Pending", "Reviewed", "Resolved"].forEach(value => {
            const option = document.createElement("option");
            option.value = value;
            option.textContent = value;
            option.selected =
                (item.status || "Pending") === value;

            select.appendChild(option);
        });

        card.append(heading, message, status, select);
        adminFeedbackList.appendChild(card);
    });
}

// Save updated feedback status
adminFeedbackList.addEventListener("change", event => {

    if (!event.target.matches(".feedback-status-select")) return;

    const index = Number(event.target.dataset.index);
    const feedback = readStorage(FEEDBACK_KEY, []);

    if (!feedback[index]) return;

    feedback[index].status = event.target.value;

    localStorage.setItem(
        FEEDBACK_KEY,
        JSON.stringify(feedback)
    );

    displayFeedback();
    displayStatistics();
});

// ==========================================
// 8. POLL RESULTS
// ==========================================

function displayPollResults() {
    const votes = readStorage(POLL_KEY, {});

    const options = [
        "Chicken Biryani",
        "Paneer Biryani",
        "Masala Dosa",
        "Pav Bhaji"
    ];

    const totalVotes = Object.values(votes).reduce(
        (total, count) => total + count,
        0
    );

    adminPollResults.innerHTML = "";

    options.forEach(option => {

        const count = votes[option] || 0;

        const percentage = totalVotes > 0
            ? (count / totalVotes) * 100
            : 0;

        const card = document.createElement("div");
        card.className = "admin-card";

        const heading = document.createElement("h3");
        heading.textContent = option;

        const result = document.createElement("p");
        result.textContent =
            `${count} vote(s) — ${percentage.toFixed(1)}%`;

        card.append(heading, result);
        adminPollResults.appendChild(card);
    });

    const total = document.createElement("p");
    total.textContent = `Total votes: ${totalVotes}`;

    adminPollResults.appendChild(total);
}

// ==========================================
// 9. INITIALIZE ADMIN DASHBOARD
// ==========================================

displayStatistics();
displayMenu();
displayFeedback();
displayPollResults();