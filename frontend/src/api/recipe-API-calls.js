const EDAMAM_APP_ID = '94a3d85e';
const EDAMAM_APP_KEY = '414460cb70620765a59788238f3e3db7';
const BACK_URL = 'http://localhost:5001/';

/**
 * Sends selected meal details to the backend for further processing.
 * @param {string} mealType - Type of meal (breakfast, lunch, dinner).
 * @param {string} dietaryRestrictions - Dietary restrictions (e.g., low-carb, vegan).
 * @param {Array} items - List of inventory items.
 * @returns {Promise<Object>} - Backend response data.
 */
export const sendMealsToBackend = async (mealType, dietaryRestrictions, items) => {
    const token = localStorage.getItem('token');
    const payload = { meal_type: mealType, dietary_restrictions: dietaryRestrictions, items };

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
