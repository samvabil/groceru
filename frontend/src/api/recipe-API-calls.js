const BACK_URL = 'http://localhost:5001/';
const EDAMAM_API_URL = 'https://api.edamam.com/search';

/**
 * Sends selected meal details to the backend for further processing.
 * @param {Array} items - List of inventory items.
 * @returns {Promise<Object>} - Backend response data.
 */
/**
 * Sends selected meal details to the backend for further processing.
 * @param {Array} items - List of inventory items.
 * @returns {Promise<Object>} - Backend response data.
 */
export const sendMealsToBackend = async (items) => {
    const token = localStorage.getItem('token');
    const payload = { items };  // Only include items

    // Log the payload being sent to the backend
    console.log("Sending payload to backend:", payload);

    try {
        const response = await fetch(`${BACK_URL}meals_generated`, {
            method: 'POST',
            credentials: "include",
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            console.error("Failed response from backend:", response.status, response.statusText);
            throw new Error('Failed to send meals to backend');
        }

        const data = await response.json();
        console.log("Backend response data:", data); // Log backend response for debugging
        return data;
    } catch (error) {
        console.error('Error sending meals to backend:', error);
        throw error;
    }
};

/**
 * Fetches recipes from Edamam API based on user-selected preferences.
 * @param {string} cuisineType - Selected cuisine type (e.g., Italian).
 * @param {string} diet - Selected diet preference (e.g., Balanced).
 * @param {Array<string>} allergies - List of selected allergies (e.g., Dairy-Free).
 * @param {string} calorieRange - Calorie range input by the user.
 * @returns {Promise<Object>} - Edamam API response data.
 */
export const fetchRecipesFromBackend = async ( cuisineType, diet, allergies, calorieRange) => {
    const token = localStorage.getItem('token'); // Authorization token if needed
    const payload = { cuisineType, diet, allergies, calorieRange }; // Construct request payload

    try {
        // Send preferences to backend via POST request
        const response = await fetch(`${BACK_URL}recipe_search`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(payload) // Send preferences in JSON format
        });

        if (!response.ok) {
            console.error("Failed response from backend:", response.status, response.statusText);
            throw new Error('Failed to fetch recipes from backend');
        }

        const data = await response.json();
        console.log("Backend response data with recipes:", data); // Log the response for debugging
        return data;
    } catch (error) {
        console.error('Error fetching recipes from backend:', error);
        throw error;
    }
};
/**
 * Fetches the user's saved recipes from the backend.
 * @returns {Promise<Object>} - Backend response data with saved recipes.
 */
export const fetchSavedRecipesData = async () => {
    try {
        const response = await fetch('/recipe_items', {
            method: 'GET',
            credentials: 'include',
        });
        if (!response.ok) {
            throw new Error('Failed to fetch saved recipes');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching saved recipes:', error);
        return [];
    }
};

/**
 * Adds a new recipe for the logged-in user.
 * @param {Object} recipe - The recipe details to be saved.
 * @returns {Promise<Object|null>} - Backend response data with saved recipe or null if failed.
 */
export const saveRecipe = async (recipe) => {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${BACK_URL}recipe_items`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                title: recipe.title,           // Recipe title
                link: recipe.link,             // Recipe link (URL)
                calories: recipe.calories || 0, // Default to 0 if not provided
                dietLabels: recipe.dietLabels || "", // Default to empty string
            }),
        });

        if (!response.ok) throw new Error('Failed to save recipe');

        return await response.json(); // Return backend's response
    } catch (error) {
        console.error('Error saving recipe:', error);
        return null; // Return null in case of an error
    }
};


/**
 * Deletes a recipe from the backend based on its title.
 * @param {string} title - The title of the recipe to delete.
 * @returns {Promise<void>} - Resolves if the deletion is successful.
 */
export const deleteRecipeItem = async (title) => {
    try {
        const response = await fetch(`${BACK_URL}recipe_items/${title}`, {
            method: 'DELETE',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to delete recipe');
        }
    } catch (error) {
        console.error('Error deleting recipe:', error);
    }
};

export const toggleSaveRecipe = async (index, recipes) => {
    const token = localStorage.getItem('token'); // Authorization token if needed
    const recipe = recipes[index]; // Get the recipe to save/un-save

    if (!recipe || !recipe.id || !recipe.title || !recipe.link) {
        console.error("Invalid recipe data for saving.");
        return { success: false, message: "Invalid recipe data." };
    }

    const payload = {
        id: recipe.id,
        title: recipe.title,
        link: recipe.link,
        calories: recipe.calories,
        isSaved: !recipe.isSaved, // Toggle save state
    };

    try {
        const response = await fetch(`${BACK_URL}save_recipe`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            console.error("Failed response from backend:", response.status, response.statusText);
            throw new Error('Failed to save the recipe');
        }

        const data = await response.json();
        console.log("Save recipe response:", data);
        return data; // Return the response for further handling
    } catch (error) {
        console.error('Error saving recipe:', error);
        return { success: false, message: "Error occurred while saving the recipe." };
    }
};

export const toggleFavoriteRecipe = async (index, recipes) => {
    const token = localStorage.getItem('token'); // Authorization token if needed
    const recipe = recipes[index]; // Get the recipe to favorite/un-favorite

    if (!recipe || !recipe.id || !recipe.title || !recipe.link) {
        console.error("Invalid recipe data for favoriting.");
        return { success: false, message: "Invalid recipe data." };
    }

    const payload = {
        id: recipe.id,
        title: recipe.title,
        link: recipe.link,
        calories: recipe.calories,
        isFavorited: !recipe.isFavorited, // Toggle favorite state
    };

    try {
        const response = await fetch(`${BACK_URL}save_recipe`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            console.error("Failed response from backend:", response.status, response.statusText);
            throw new Error('Failed to favorite the recipe');
        }

        const data = await response.json();
        console.log("Favorite recipe response:", data);
        return data; // Return the response for further handling
    } catch (error) {
        console.error('Error favoriting recipe:', error);
        return { success: false, message: "Error occurred while favoriting the recipe." };
    }
};


