// ==========================================
// HALLBITE - WEEKLY MESS MENU
// November 2026
// ==========================================


// 1. WEEKLY MENU DATA

const defaultWeeklyMenu = {

    Monday: {
        Breakfast: {
            time: "7:00 AM - 10:00 AM",
            groups: [
                {
                    type: "veg",
                    dishes: ["Idli (2)", "Vada (2)", "Sambhar", "White Chutney"]
                }
            ]
        },

        Lunch: {
            time: "12:00 PM - 2:00 PM",
            groups: [
                {
                    type: "non-veg",
                    dishes: ["Egg Curry"]
                },
                {
                    type: "veg",
                    dishes: ["Rajma", "Dalma / Dahi"]
                }
            ]
        },

        Snacks: {
            time: "4:00 PM - 6:00 PM",
            groups: [
                {
                    type: "veg",
                    dishes: ["Veg Patties", "Bread", "Peanut Butter", "Plain Butter"]
                }
            ]
        },

        Dinner: {
            time: "7:00 PM - 9:00 PM",
            groups: [
                {
                    type: "veg",
                    dishes: [
                        "Chole Bhature / Puri",
                        "Rajbhog / Sondesh",
                        "Chana Dal",
                        "Sambhar",
                        "Rice"
                    ]
                }
            ]
        }
    },


    Tuesday: {
        Breakfast: {
            time: "7:00 AM - 10:00 AM",
            groups: [
                {
                    type: "veg",
                    dishes: [
                        "Mung Chila (2)",
                        "Dhania-Pudina Chutney",
                        "Sprouts / Cornflakes",
                        "Hot Milk"
                    ]
                }
            ]
        },

        Lunch: {
            time: "12:00 PM - 2:00 PM",
            groups: [
                {
                    type: "non-veg",
                    dishes: ["Fish Curry"]
                },
                {
                    type: "veg",
                    dishes: [
                        "Paneer Bhurji",
                        "Capsicum",
                        "Corn",
                        "Peas",
                        "Beans",
                        "Kadhi Pakoda",
                        "Seasonal Fruits"
                    ]
                }
            ]
        },

        Snacks: {
            time: "4:00 PM - 6:00 PM",
            groups: [
                {
                    type: "veg",
                    dishes: [
                        "Samosa Chat (2)",
                        "Bread",
                        "Peanut Butter",
                        "Plain Butter"
                    ]
                }
            ]
        },

        Dinner: {
            time: "7:00 PM - 9:00 PM",
            groups: [
                {
                    type: "veg",
                    dishes: ["Lobia", "Veg Manchurian", "Suji Halwa"]
                }
            ]
        }
    },


    Wednesday: {
        Breakfast: {
            time: "7:00 AM - 10:00 AM",
            groups: [
                {
                    type: "veg",
                    dishes: ["Peas Kachori (4)", "Ghugni"]
                }
            ]
        },

        Lunch: {
            time: "12:00 PM - 2:00 PM",
            groups: [
                {
                    type: "non-veg",
                    dishes: ["Fish Curry"]
                },
                {
                    type: "veg",
                    dishes: ["Mushroom Matar Masala", "Lauki Chana Daal"]
                }
            ]
        },

        Snacks: {
            time: "4:00 PM - 6:00 PM",
            groups: [
                {
                    type: "veg",
                    dishes: [
                        "Veg Momos (4)",
                        "Bread",
                        "Peanut Butter",
                        "Plain Butter"
                    ]
                }
            ]
        },

        Dinner: {
            time: "7:00 PM - 9:00 PM",
            groups: [
                {
                    type: "non-veg",
                    dishes: ["Chicken Kosa"]
                },
                {
                    type: "veg",
                    dishes: ["Palak Paneer", "Veg Pulao", "Badam Chikki"]
                }
            ]
        }
    },


    Thursday: {
        Breakfast: {
            time: "7:00 AM - 10:00 AM",
            groups: [
                {
                    type: "veg",
                    dishes: ["Uttapam (2)", "White Chutney", "Sambhar"]
                }
            ]
        },

        Lunch: {
            time: "12:00 PM - 2:00 PM",
            groups: [
                {
                    type: "veg",
                    dishes: [
                        "Basmati Jeera Rice",
                        "Dal Fry",
                        "Barbati-Aloo Fry",
                        "Karela-Aloo Fry",
                        "Dahi"
                    ]
                }
            ]
        },

        Snacks: {
            time: "4:00 PM - 6:00 PM",
            groups: [
                {
                    type: "veg",
                    dishes: [
                        "Paruppu Varai (2)",
                        "Bread",
                        "Peanut Butter",
                        "Plain Butter"
                    ]
                }
            ]
        },

        Dinner: {
            time: "7:00 PM - 9:00 PM",
            groups: [
                {
                    type: "non-veg",
                    dishes: ["Egg Curry"]
                },
                {
                    type: "veg",
                    dishes: ["Gobi Aloo Masala", "Papdi Chat"]
                }
            ]
        }
    },


    Friday: {
        Breakfast: {
            time: "7:00 AM - 10:00 AM",
            groups: [
                {
                    type: "veg",
                    dishes: [
                        "Aloo Paratha (2)",
                        "Raita",
                        "Raw Amla Chutney",
                        "Sprouts"
                    ]
                }
            ]
        },

        Lunch: {
            time: "12:00 PM - 2:00 PM",
            groups: [
                {
                    type: "non-veg",
                    dishes: ["Fish Mustard"]
                },
                {
                    type: "veg",
                    dishes: ["Soyabean Bhurji", "Kala Chana"]
                }
            ]
        },

        Snacks: {
            time: "4:00 PM - 6:00 PM",
            groups: [
                {
                    type: "veg",
                    dishes: [
                        "Mini Dahi Pakodi",
                        "Bread",
                        "Peanut Butter",
                        "Plain Butter"
                    ]
                }
            ]
        },

        Dinner: {
            time: "7:00 PM - 9:00 PM",
            groups: [
                {
                    type: "non-veg",
                    dishes: ["Hariyali Chicken"]
                },
                {
                    type: "veg",
                    dishes: [
                        "Chilli Paneer",
                        "Plain Basmati Rice",
                        "Chocolate"
                    ]
                }
            ]
        }
    },


    Saturday: {
        Breakfast: {
            time: "7:00 AM - 10:00 AM",
            groups: [
                {
                    type: "veg",
                    dishes: ["Masala Dosa (2)", "White Chutney", "Sambhar"]
                }
            ]
        },

        Lunch: {
            time: "12:00 PM - 2:00 PM",
            groups: [
                {
                    type: "veg",
                    dishes: [
                        "Kabuli Chhole",
                        "Sukto / Aloo Fry",
                        "Tender Coconut (1)"
                    ]
                }
            ]
        },

        Snacks: {
            time: "4:00 PM - 6:00 PM",
            groups: [
                {
                    type: "veg",
                    dishes: [
                        "Pasta",
                        "Bread",
                        "Peanut Butter",
                        "Plain Butter"
                    ]
                }
            ]
        },

        Dinner: {
            time: "7:00 PM - 9:00 PM",
            groups: [
                {
                    type: "veg",
                    dishes: [
                        "Khichdi",
                        "Cabbage Sabji",
                        "Beguni",
                        "Chutney",
                        "Roasted Papad"
                    ]
                }
            ]
        }
    },


    Sunday: {
        Breakfast: {
            time: "7:00 AM - 10:00 AM",
            groups: [
                {
                    type: "veg",
                    dishes: [
                        "Veg Sandwich (2)",
                        "Sprouts / Cornflakes",
                        "Hot Milk"
                    ]
                }
            ]
        },

        Lunch: {
            time: "12:00 PM - 2:00 PM",
            groups: [
                {
                    type: "non-veg",
                    dishes: ["Chicken Biryani", "Aloo", "Half Egg"]
                },
                {
                    type: "veg",
                    dishes: [
                        "Veg Biryani",
                        "Paneer Pasanda",
                        "Dhania-Pudina Raita",
                        "Ice Cream"
                    ]
                }
            ]
        },

        Snacks: {
            time: "4:00 PM - 6:00 PM",
            groups: [
                {
                    type: "veg",
                    dishes: [
                        "Pav Bhaji",
                        "Bread",
                        "Peanut Butter",
                        "Plain Butter"
                    ]
                }
            ]
        },

        Dinner: {
            time: "7:00 PM - 9:00 PM",
            groups: [
                {
                    type: "veg",
                    dishes: ["Dal Tadka", "Jalebi (2)"]
                }
            ]
        }
    }

};
// ==========================================
// 2. LOAD MENU FROM LOCAL STORAGE
// ==========================================

const MENU_STORAGE_KEY = "hallbiteWeeklyMenu";

let weeklyMenu;

try {
    const savedMenu = localStorage.getItem(MENU_STORAGE_KEY);

    if (savedMenu) {
        weeklyMenu = JSON.parse(savedMenu);
    } else {
        weeklyMenu = defaultWeeklyMenu;

        localStorage.setItem(
            MENU_STORAGE_KEY,
            JSON.stringify(weeklyMenu)
        );
    }
} catch (error) {
    console.error("Error loading menu:", error);

    weeklyMenu = defaultWeeklyMenu;

    localStorage.setItem(
        MENU_STORAGE_KEY,
        JSON.stringify(weeklyMenu)
    );
}


// 2. SELECT HTML ELEMENTS

const menuResults = document.getElementById("menu-results");
const searchResults = document.getElementById("search-results");

const searchInput = document.getElementById("menu-search");
const searchButton = document.getElementById("search-btn");

const dayFilter = document.getElementById("day-filter");
const mealFilter = document.getElementById("meal-filter");
const foodFilter = document.getElementById("food-filter");

const dayButtons = document.querySelectorAll(".day-btn");

let selectedDay = "Monday";
// Get the correct image for each dish
function getDishImage(dish) {
    const imageMap = {
        "idli": "idli.jpg",
        "dahi": "curd.jpg",
        "dalma": "dalma.jpg",
        "vada": "vada sambar.jpg",
        "sambhar": "sambar.jpg",
        "sambar": "sambar.jpg",
        "veg patties": "veg patties.jpg",
        "bread": "bread.jpg",
        "peanut butter": "peanut.jpg",
        "plain butter": "butter.jpg",
        "chole bhature": "chole bhature.jpg",
        "puri": "puri aloodam.jpg",
        "rajbhog": "rajbhog.jpg",
        "sondesh": "sandesh.jpg",
        "rice": "rice.jpg",
        "chana dal": "dal.jpg",
        "white chutney": "pudina.jpg",
        "egg curry": "egg curry.jpg",
        "rajma": "rajma.jpg",
        "dhania-pudina chutney": "pudina.jpg",
        "sprouts": "sprouts.jpg",
        "cornflakes": "conflakes and milk.jpg",
        "suji halwa": "halwa.jpg",
        "lobia": "lobia.jpg",
        "veg manchurian": "manchurian.jpg",
        "samosa chat": "samosa chaat.jpg",
        "seasonal fruits": "seasonal.jpg",
        "veg momos": "momos.jpg",
        "badam chikki": "chikki.jpg",
        "veg sandwich": "sandwich.jpg",
        "chicken biryani": "biryani.jpg",
        "paneer pasanda": "pasanda.jpg",
        "ice cream": "ice.jpg",
        "dhania-pudina raita": "raita.jpg",
        "dal tadka": "dal tadka.jpg",
        "roasted papad": "papad.jpg",
        "beguni": "beguni.jpg",
        "cabbage sabji": "cabbage.jpg",
        "pasta": "pasta.jpg",
        "chutney": "chutney.jpg",
        "tender coconut": "coconut.jpg",
        "sukto": "shukto.jpg",
        "aloo fry": "aloofry.jpg",
        "kabuli chhole": "chole.jpg",
        "chocolate": "chocolate.jpg",
        "plain basmati rice": "basmati rice.jpg",
        "mini dahi pakodi": "dahi pakori.jpg",
        "soyabean bhurji": "soya bhurji.jpg",
        "kala chana": "kala chana.jpg",
        "fish mustard": "fish mustard.jpg",
        "raw amla chutney": "amla.jpg",
        "dal fry": "dal fry.jpg",
        "barbati-aloo fry": "barbati fry.jpg",
        "karela-aloo fry": "karelafry.jpg",
        "papdi chat": "papdi.jpg",
        "paruppu varai": "varai.jpg",
        "gobi aloo masala": "gobi.jpg",
        "raita": "raita.jpg",
        "basmati jeera rice": "jeerarice.jpg",
        "hariyali chicken": "hariyali chicken.jpg",
        "chilli paneer": "chilli paneer.jpg",
        "mung chila": "mung chila.jpg",
        "ghugni": "ghugni.jpg",
        "lauki chana daal": "lauki chana.jpg",
        "mushroom matar": "mashroom.jpg",
        "kadhi pakoda": "kadi pakoda.jpg",
        "fish curry": "fish curry.jpg",
        "paneer bhurji": "paneer bhurji.jpg",
        "peas kachori": "kachori.jpg",
        "chicken kosa": "chicken kosa.jpg",
        "palak paneer": "palak paneer.jpg",
        "veg pulao": "veg pulao.jpg",
        "uttapam": "uttapam.jpg",
        "aloo paratha": "aloo paratha.jpg",
        "masala dosa": "dosa.jpg",
        "khichdi": "khichdi.jpg",
        "veg biryani": "veg biryani.jpg",
        "pav bhaji": "pav bhaji.jpg",
        "jalebi": "jalebi.jpg"
    };

    const dishNames = dish.split("/").map(name =>
        name.replace(/\([^)]*\)/g, "").trim().toLowerCase()
    );

    return dishNames.map(name => ({
        name: name,
        image: imageMap[name]
            ? `assets/${imageMap[name]}`
            : "assets/hero-food.jpg"
    }));
}


// 3. CREATE MENU CARD

// 3. CREATE MENU CARD

function createMealCard(mealName, mealData, day) {
    const card = document.createElement("article");
    card.className = "meal-card";

    const heading = document.createElement("h3");
    heading.textContent = mealName;

    const time = document.createElement("span");
    time.className = "meal-time";
    time.textContent = mealData.time;

    const dayLabel = document.createElement("p");
    dayLabel.textContent = day;
    dayLabel.className = "meal-day";

    card.append(heading, time, dayLabel);

    mealData.groups.forEach(group => {
        const typeLabel = document.createElement("span");

        typeLabel.className = group.type === "veg"
            ? "food-type veg"
            : "food-type non-veg";

        typeLabel.textContent = group.type === "veg"
            ? "VEGETARIAN"
            : "NON-VEGETARIAN";

        const dishList = document.createElement("ul");
        dishList.className = "dish-list";

        group.dishes.forEach(dish => {
            const item = document.createElement("li");
            item.className = "dish-item";

            const dishImages = getDishImage(dish);

            const imageContainer = document.createElement("div");
            imageContainer.className = "dish-images";

            dishImages.forEach(dishInfo => {
                const image = document.createElement("img");

                image.src = dishInfo.image;
                image.alt = dishInfo.name;
                image.className = "dish-image";
                image.loading = "lazy";

                image.onerror = function () {
                    this.onerror = null;
                    this.src = "assets/hero-food.jpg";
                };

                imageContainer.appendChild(image);
            });

            const dishName = document.createElement("span");
            dishName.textContent = dish;
            dishName.className = "dish-name";

            item.append(imageContainer, dishName);
            dishList.appendChild(item);
        });

        card.append(typeLabel, dishList);
    });

    return card;
}
// 4. DISPLAY WEEKLY MENU

function displayMenu() {

    menuResults.replaceChildren();
    searchResults.replaceChildren();

    const day = dayFilter.value === "all"
        ? selectedDay
        : dayFilter.value;

    const selectedMeals = mealFilter.value;

    let meals = weeklyMenu[day];

    Object.entries(meals).forEach(([mealName, mealData]) => {

        if (
            selectedMeals !== "all" &&
            selectedMeals !== mealName
        ) {
            return;
        }

        const filteredGroups = mealData.groups
            .map(group => {

                const dishes = group.dishes.filter(dish => {

                    if (foodFilter.value === "all") {
                        return true;
                    }

                    return group.type === foodFilter.value;

                });

                return {
                    type: group.type,
                    dishes
                };

            })
            .filter(group => group.dishes.length > 0);

        if (filteredGroups.length === 0) {
            return;
        }

        const card = createMealCard(
            mealName,
            {
                time: mealData.time,
                groups: filteredGroups
            },
            day
        );

        menuResults.appendChild(card);

    });

    if (!menuResults.children.length) {

        const message = document.createElement("p");

        message.className = "no-results";
        message.textContent = "No matching meals found.";

        menuResults.appendChild(message);

    }

}


// 5. SEARCH ACROSS THE ENTIRE WEEK

function searchMenu() {

    const query = searchInput.value.trim().toLowerCase();

    searchResults.replaceChildren();

    if (!query) {

        searchResults.textContent = "";

        displayMenu();

        return;

    }

    menuResults.replaceChildren();

    let matches = [];

    Object.entries(weeklyMenu).forEach(([day, meals]) => {

        Object.entries(meals).forEach(([mealName, mealData]) => {

            if (
                dayFilter.value !== "all" &&
                dayFilter.value !== day
            ) {
                return;
            }

            if (
                mealFilter.value !== "all" &&
                mealFilter.value !== mealName
            ) {
                return;
            }

            mealData.groups.forEach(group => {

                if (
                    foodFilter.value !== "all" &&
                    foodFilter.value !== group.type
                ) {
                    return;
                }

                group.dishes.forEach(dish => {

                    if (dish.toLowerCase().includes(query)) {

                        matches.push({
                            dish,
                            day,
                            meal: mealName,
                            type: group.type,
                            time: mealData.time
                        });

                    }

                });

            });

        });

    });


    // Display search results

    if (matches.length === 0) {

        const message = document.createElement("div");

        message.className = "no-results";
        message.textContent =
            "Sorry! No matching dishes found. Try another search.";

        searchResults.appendChild(message);

        return;

    }


    const resultHeading = document.createElement("h3");

    resultHeading.textContent =
        `Found ${matches.length} matching dish(es)`;

    resultHeading.style.marginBottom = "20px";

    searchResults.appendChild(resultHeading);


    matches.forEach(result => {

        const card = document.createElement("div");

        card.className = "search-result-card";

        const heading = document.createElement("h3");
        heading.textContent = result.dish;

        const details = document.createElement("p");

        details.textContent =
            `${result.day} | ${result.meal} | ${result.time}`;

        const type = document.createElement("p");

        type.textContent =
            result.type === "veg"
                ? "Vegetarian"
                : "Non-Vegetarian";

        card.append(heading, details, type);

        searchResults.appendChild(card);

    });

}


// 6. DAY NAVIGATION
// 6. DAY NAVIGATION

function updateDayButtons() {
    dayButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.day === selectedDay
        );
    });
}

dayButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedDay = button.dataset.day;

        if (dayFilter) {
            dayFilter.value = "all";
        }

        updateDayButtons();

        if (searchInput.value.trim()) {
            searchMenu();
        } else {
            displayMenu();
        }
    });
});


// 7. FILTER EVENTS

dayFilter.addEventListener("change", () => {
    if (dayFilter.value !== "all") {
        selectedDay = dayFilter.value;
        updateDayButtons();
    }

    if (searchInput.value.trim()) {
        searchMenu();
    } else {
        displayMenu();
    }
});

mealFilter.addEventListener("change", () => {
    if (searchInput.value.trim()) {
        searchMenu();
    } else {
        displayMenu();
    }
});

foodFilter.addEventListener("change", () => {
    if (searchInput.value.trim()) {
        searchMenu();
    } else {
        displayMenu();
    }
});


// 8. SEARCH EVENTS

searchButton.addEventListener("click", searchMenu);

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchMenu();
    }
});


// 9. INITIALIZE MENU

updateDayButtons();
displayMenu();