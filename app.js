const RecipeApp = (function () {

    console.log("RecipeApp initializing...");

    // =========================
    // Recipe Data (Enhanced)
    // =========================

    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            time: 25,
            difficulty: "easy",
            description: "A creamy Italian pasta dish.",
            category: "pasta",
            ingredients: ["Spaghetti", "Eggs", "Parmesan", "Pancetta", "Black pepper"],
            steps: [
                "Boil water and cook spaghetti.",
                {
                    text: "Prepare sauce",
                    substeps: [
                        "Whisk eggs and cheese",
                        "Cook pancetta",
                        "Mix everything together"
                    ]
                },
                "Serve hot."
            ]
        },
        {
            id: 2,
            title: "Chicken Tikka Masala",
            time: 45,
            difficulty: "medium",
            description: "Spiced creamy chicken curry.",
            category: "curry",
            ingredients: ["Chicken", "Tomatoes", "Cream", "Spices", "Onion"],
            steps: [
                "Marinate chicken.",
                "Cook chicken.",
                {
                    text: "Prepare sauce",
                    substeps: [
                        "Heat oil",
                        "Add onions",
                        {
                            text: "Add spices",
                            substeps: ["Cumin", "Garam masala"]
                        }
                    ]
                },
                "Combine and simmer."
            ]
        }
    ];

    // =========================
    // State
    // =========================

    let currentFilter = "all";
    let currentSort = "none";

    // =========================
    // DOM
    // =========================

    const recipeContainer = document.querySelector("#recipe-container");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const sortButtons = document.querySelectorAll(".sort-btn");

    // =========================
    // Recursive Step Renderer
    // =========================

    const renderSteps = (steps, level = 0) => {
        let html = `<ul class="step-level-${level}">`;

        steps.forEach(step => {
            if (typeof step === "string") {
                html += `<li>${step}</li>`;
            } else {
                html += `<li>${step.text}`;
                if (step.substeps) {
                    html += renderSteps(step.substeps, level + 1);
                }
                html += `</li>`;
            }
        });

        html += `</ul>`;
        return html;
    };

    const createRecipeCard = (recipe) => {
        return `
            <div class="recipe-card" data-id="${recipe.id}">
                <h3>${recipe.title}</h3>
                <div class="recipe-meta">
                    <span>⏱️ ${recipe.time} min</span>
                    <span class="difficulty ${recipe.difficulty}">
                        ${recipe.difficulty}
                    </span>
                </div>
                <p>${recipe.description}</p>

                <button class="toggle-btn" data-toggle="steps">Show Steps</button>
                <button class="toggle-btn" data-toggle="ingredients">Show Ingredients</button>

                <div class="steps-container hidden">
                    ${renderSteps(recipe.steps)}
                </div>

                <div class="ingredients-container hidden">
                    <ul>
                        ${recipe.ingredients.map(item => `<li>${item}</li>`).join("")}
                    </ul>
                </div>
            </div>
        `;
    };

    const renderRecipes = (data) => {
        recipeContainer.innerHTML = data.map(createRecipeCard).join("");
    };

    // =========================
    // Filter & Sort (Pure)
    // =========================

    const applyFilter = (data, filter) => {
        switch (filter) {
            case "easy":
                return data.filter(r => r.difficulty === "easy");
            case "medium":
                return data.filter(r => r.difficulty === "medium");
            case "hard":
                return data.filter(r => r.difficulty === "hard");
            case "quick":
                return data.filter(r => r.time < 30);
            default:
                return data;
        }
    };

    const applySort = (data, sort) => {
        const copy = [...data];

        switch (sort) {
            case "name":
                return copy.sort((a, b) => a.title.localeCompare(b.title));
            case "time":
                return copy.sort((a, b) => a.time - b.time);
            default:
                return copy;
        }
    };

    const updateDisplay = () => {
        let result = applyFilter(recipes, currentFilter);
        result = applySort(result, currentSort);
        renderRecipes(result);
        updateActiveButtons();
    };

    const updateActiveButtons = () => {
        filterButtons.forEach(btn =>
            btn.classList.toggle("active", btn.dataset.filter === currentFilter)
        );
        sortButtons.forEach(btn =>
            btn.classList.toggle("active", btn.dataset.sort === currentSort)
        );
    };

    // =========================
    // Event Delegation
    // =========================

    const handleToggleClick = (e) => {
        const button = e.target.closest(".toggle-btn");
        if (!button) return;

        const card = button.closest(".recipe-card");
        const toggleType = button.dataset.toggle;

        const container = card.querySelector(`.${toggleType}-container`);

        container.classList.toggle("hidden");

        button.textContent = container.classList.contains("hidden")
            ? `Show ${toggleType.charAt(0).toUpperCase() + toggleType.slice(1)}`
            : `Hide ${toggleType.charAt(0).toUpperCase() + toggleType.slice(1)}`;
    };

    const setupEventListeners = () => {

        filterButtons.forEach(btn => {
            btn.addEventListener("click", (e) => {
                currentFilter = e.target.dataset.filter;
                updateDisplay();
            });
        });

        sortButtons.forEach(btn => {
            btn.addEventListener("click", (e) => {
                currentSort = e.target.dataset.sort;
                updateDisplay();
            });
        });

        recipeContainer.addEventListener("click", handleToggleClick);

        console.log("Event listeners attached!");
    };

    const init = () => {
        updateDisplay();
        setupEventListeners();
        console.log("RecipeApp ready!");
    };

    return {
        init
    };

})();

document.addEventListener("DOMContentLoaded", RecipeApp.init);
