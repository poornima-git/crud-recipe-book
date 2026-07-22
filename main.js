// Store all recipes
let recipes = [];

// Hidden input for edit
const editInput = document.getElementById("editIndex");

// Load recipes from Local Storage
if (localStorage.getItem("recipes")) {
    recipes = JSON.parse(localStorage.getItem("recipes"));
    displayRecipes();
}

// Add or Update Recipe
recipeForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const recipe = {
        name: recipeName.value.trim(),
        category: category.value,
        time: time.value.trim(),
        image: image.value.trim(),
        ingredients: ingredients.value.trim(),
        steps: steps.value.trim()
    };

    if (
        recipe.name === "" ||
        recipe.category === "" ||
        recipe.time === "" ||
        recipe.image === "" ||
        recipe.ingredients === "" ||
        recipe.steps === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    if (editInput.value === "") {
        recipes.push(recipe);
    } else {
        recipes[editInput.value] = recipe;
    }

    localStorage.setItem("recipes", JSON.stringify(recipes));

    recipeForm.reset();
    editInput.value = "";

    displayRecipes();

});

// Display Recipes
function displayRecipes() {

    recipeList.innerHTML = "";

    if (recipes.length === 0) {

        recipeList.innerHTML = `
            <div class="col-12">
                <h3 class="text-center text-secondary">
                    No Recipes Added
                </h3>
            </div>
        `;

        return;
    }

    recipes.forEach((item, index) => {

        recipeList.innerHTML += `

        <div class="col-md-4 mb-4">

            <div class="card recipe-card h-100 shadow">

                <img src="${item.image}" class="card-img-top">

                <div class="card-body">

                    <h4 class="text-success">${item.name}</h4>

                    <span class="badge bg-success mb-2">
                        ${item.category}
                    </span>

                    <p><strong>Cooking Time:</strong> ${item.time}</p>

                    <p>
                        <strong>Ingredients</strong><br>
                        ${item.ingredients}
                    </p>

                    <p>
                        <strong>Preparation</strong><br>
                        ${item.steps}
                    </p>

                    <div class="d-flex justify-content-between mt-3">

                        <button
                            class="btn btn-warning"
                            onclick="editRecipe(${index})">
                            Edit
                        </button>

                        <button
                            class="btn btn-danger"
                            onclick="deleteRecipe(${index})">
                            Delete
                        </button>

                    </div>

                </div>

            </div>

        </div>

        `;

    });

}

// Edit Recipe
function editRecipe(index) {

    const recipe = recipes[index];

    recipeName.value = recipe.name;
    category.value = recipe.category;
    time.value = recipe.time;
    image.value = recipe.image;
    ingredients.value = recipe.ingredients;
    steps.value = recipe.steps;

    editInput.value = index;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// Delete Recipe
function deleteRecipe(index) {

    if (confirm("Delete this recipe?")) {

        recipes.splice(index, 1);

        localStorage.setItem("recipes", JSON.stringify(recipes));

        displayRecipes();

    }

}

// Search Recipe
search.addEventListener("keyup", function () {

    const keyword = search.value.toLowerCase();

    recipeList.innerHTML = "";

    const filteredRecipes = recipes.filter(recipe =>
        recipe.name.toLowerCase().includes(keyword)
    );

    if (filteredRecipes.length === 0) {

        recipeList.innerHTML = `
            <div class="col-12">
                <h3 class="text-center text-danger">
                    No Matching Recipes
                </h3>
            </div>
        `;

        return;
    }

    filteredRecipes.forEach(item => {

        const originalIndex = recipes.indexOf(item);

        recipeList.innerHTML += `

        <div class="col-md-4 mb-4">

            <div class="card recipe-card h-100 shadow">

                <img src="${item.image}" class="card-img-top">

                <div class="card-body">

                    <h4 class="text-success">${item.name}</h4>

                    <span class="badge bg-success mb-2">
                        ${item.category}
                    </span>

                    <p><strong>Cooking Time:</strong> ${item.time}</p>

                    <p>
                        <strong>Ingredients</strong><br>
                        ${item.ingredients}
                    </p>

                    <p>
                        <strong>Preparation</strong><br>
                        ${item.steps}
                    </p>

                    <div class="d-flex justify-content-between mt-3">

                        <button
                            class="btn btn-warning"
                            onclick="editRecipe(${originalIndex})">
                            Edit
                        </button>

                        <button
                            class="btn btn-danger"
                            onclick="deleteRecipe(${originalIndex})">
                            Delete
                        </button>

                    </div>

                </div>

            </div>

        </div>

        `;

    });

});