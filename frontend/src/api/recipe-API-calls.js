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


/**
 * Adds a new recipe to the user's saved recipes.
 * @param {Object} newRecipe - The recipe details to save.
 * @returns {Promise<Object>} - Backend response data after saving the recipe.
 */
export const addRecipe = async (newRecipe) => {
    const token = localStorage.getItem('token');

    try {
        const response = await fetch(`${BACK_URL}save_recipe`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newRecipe),
        });

        if (!response.ok) {
            console.error("Failed response from backend:", response.status, response.statusText);
            throw new Error('Failed to add recipe');
        }

        const data = await response.json();
        console.log("Recipe added successfully:", data);
        return data;
    } catch (error) {
        console.error('Error adding recipe:', error);
        throw error;
    }
};
