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
export const fetchRecipesFromBackend = async (cuisineType, diet, allergies, calorieRange) => {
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

export const addRecipe = async (recipe) => {
    const token = localStorage.getItem('token');  // Retrieve token from localStorage
    const user_id = localStorage.getItem('user_id');  // Ensure user_id is available in localStorage



    // Log token and user_id to ensure they are available
    console.log("Token:", token);
    console.log("User ID:", user_id);

    // Log the recipe data being sent to the backend
    console.log("Saving recipe with details:", {
        user_id,  // Include user_id in the logged data
        title: recipe.title,
        link: recipe.link,
        calories: recipe.calories,
        dietLabels: recipe.dietLabels
    });

    try {
        // Send POST request to save the recipe
        const response = await fetch(`${BACK_URL}save_recipe`, {
            method: 'POST',
            credentials: 'include',  // Include credentials (cookies/session)
            headers: {
                'Content-Type': 'application/json',  // Indicate JSON content type
                'Authorization': `Bearer ${token}`,  // Include the token for authentication (if needed)
            },
            body: JSON.stringify({
                user_id: user_id,  // Explicitly include user_id
                title: recipe.title,
                link: recipe.link,
                calories: recipe.calories,
                dietLabels: recipe.dietLabels
            })  // Send the recipe data in the body
        });

        // Handle failure response
        if (!response.ok) {
            const errorData = await response.json();
            console.error("Failed response from backend:", response.status, response.statusText, errorData);
            throw new Error(`Backend error: ${errorData.message || response.statusText}`);
        }

        // Handle success response
        const data = await response.json();
        console.log("Recipe saved successfully:", data);
        return data;
    } catch (error) {
        console.error('Error saving recipe:', error);
        throw error;  // Throw the error to be handled by the caller
    }
};
