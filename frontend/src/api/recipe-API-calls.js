
const BACK_URL = 'http://localhost:5001/';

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
 * Fetches the user's saved recipes from the backend.
 * @returns {Promise<Object>} - Backend response data with saved recipes.
 */
export const getSavedRecipes = async () => {
    const token = localStorage.getItem('token');

    try {
        const response = await fetch(`${BACK_URL}my_recipes`, {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            console.error("Failed response from backend:", response.status, response.statusText);
            throw new Error('Failed to fetch saved recipes');
        }

        const data = await response.json();
        return data.recipes; // Return the array of recipes
    } catch (error) {
        console.error('Error fetching saved recipes:', error);
    }
};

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
            body: JSON.stringify(newRecipe), // Send the recipe details
        });

        if (!response.ok) {
            console.error("Failed response from backend:", response.status, response.statusText);
            throw new Error('Failed to add recipe');
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error adding recipe:', error);
    }
};
