const BACK_URL = 'http://localhost:5001/';
const EDAMAM_API_URL = 'https://api.edamam.com/search';

// Sends selected meal details to the backend for processing
export const sendMealsToBackend = async (items) => {
    const token = localStorage.getItem('token');
    const payload = { items };

    console.log("Sending payload to backend:", payload);

    try {
        const response = await fetch(`${BACK_URL}meals_generated`, {
            method: 'POST',
            credentials: 'include',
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
        console.log("Backend response data:", data);
        return data;
    } catch (error) {
        console.error('Error sending meals to backend:', error);
        throw error;
    }
};

// Fetches recipes based on user preferences
export const fetchRecipesFromBackend = async (cuisineType, diet, allergies, calorieRange) => {
    const token = localStorage.getItem('token');
    const payload = { cuisineType, diet, allergies, calorieRange };

    try {
        const response = await fetch(`${BACK_URL}recipe_search`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            console.error("Failed response from backend:", response.status, response.statusText);
            throw new Error('Failed to fetch recipes from backend');
        }

        const data = await response.json();
        console.log("Backend response data with recipes:", data);
        return data;
    } catch (error) {
        console.error('Error fetching recipes from backend:', error);
        throw error;
    }
};

// Fetches saved recipes
export const fetchSavedRecipesData = async () => {
    try {
        const response = await fetch(`${BACK_URL}recipe_items`, {
            method: 'GET',
            credentials: 'include',
        });

        if (!response.ok) throw new Error('Failed to fetch saved recipes');

        return await response.json();
    } catch (error) {
        console.error('Error fetching saved recipes:', error);
        return [];
    }
};

// Fetches missing items by comparing ingredients with the database
export const getMissingItems = async (title) => {
    try {
        const ingredients = await fetchIngredients(title);
        const availableItemsData = await get_items();

        if (!availableItemsData || !Array.isArray(availableItemsData)) {
            throw new Error("Failed to fetch or parse available items from the database");
        }

        const normalizedAvailableItems = availableItemsData.map((item) => item.item_name.toLowerCase());

        const missingItems = ingredients.filter(
            (ingredient) => !normalizedAvailableItems.includes(ingredient.toLowerCase())
        );

        console.log("Fetched ingredients:", ingredients);
        console.log("Available items in inventory:", normalizedAvailableItems);
        console.log("Missing items:", missingItems);

        return missingItems;
    } catch (error) {
        console.error(`Error finding missing items for "${title}":`, error);
        throw error;
    }
};

// Cleans ingredients using the backend
export const cleanIngredients = async (ingredientsList) => {
    try {
        const response = await fetch(`${BACK_URL}clean_ingredients`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ ingredients: ingredientsList })
        });

        const data = await response.json();
        return data.cleaned_ingredients || [];
    } catch (error) {
        console.error("Error cleaning ingredients:", error);
        return [];
    }
};

// Fetch groceries from inventory
export const get_items = async () => {
    try {
        const response = await fetch(`${BACK_URL}allitems`, {
            method: 'GET',
            credentials: 'include',
        });

        if (!response.ok) throw new Error('Failed to fetch inventory items');

        return await response.json();
    } catch (error) {
        console.error('Error fetching inventory items:', error);
    }
};

// Fetches cleaned ingredients for a specific title
export const fetchIngredients = async (title) => {
    try {
        const response = await fetch(`${BACK_URL}fetch_ingredients`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title })
        });

        if (!response.ok) throw new Error('Failed to fetch ingredients');

        const data = await response.json();
        const rawIngredients = data.ingredientLines[0] || [];

        return await cleanIngredients(rawIngredients);
    } catch (error) {
        console.error(`Error fetching ingredients for "${title}":`, error);
        throw error;
    }
};


const toggleFavoriteRecipe = async (index, recipes) => {
    const recipe = recipes[index];

    if (!recipe) {
        return { success: false, message: 'Invalid recipe data.' };
    }

    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`http://localhost:5001/favorite_recipe`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ recipe }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            return { success: false, message: errorData.error || 'Failed to favorite the recipe.' };
        }

        const responseData = await response.json();
        return { success: true, message: responseData.message };
    } catch (error) {
        console.error('Error favoriting recipe:', error);
        return { success: false, message: 'An unexpected error occurred.' };
    }
};
