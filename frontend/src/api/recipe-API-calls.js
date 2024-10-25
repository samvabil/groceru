const BACK_URL = 'http://localhost:5001/'; // Your backend URL
const EDAMAM_APP_ID = '94a3d85e'; // Replace with your actual App ID
const EDAMAM_APP_KEY = '414460cb70620765a59788238f3e3db7'; // Replace with your actual App Key

// Function to fetch recipes from Edamam API based on user input
export const fetchRecipes = async (mealType, dietaryRestrictions) => {
  const url = `https://api.edamam.com/search?q=${mealType}&app_id=${EDAMAM_APP_ID}&app_key=${EDAMAM_APP_KEY}&diet=${dietaryRestrictions}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch recipes');
    }
    const data = await response.json();
    return data.hits; // Return the recipe hits
  } catch (error) {
    console.error('Error fetching recipes:', error);
    throw error; // Propagate error
  }
};

// Function to send recipe links to your backend
const sendRecipesToBackend = async (recipeLinks) => {
  try {
    const response = await fetch(`${BACK_URL}recipes_generated`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ recipes: recipeLinks }),
    });

    if (!response.ok) {
      throw new Error('Failed to save recipes to backend');
    }
    return await response.json(); // Return any response data if needed
  } catch (error) {
    console.error('Error sending recipes to backend:', error);
  }
};

// Endpoint to handle the recipe generation request
export const generateRecipe = async (mealType, dietaryRestrictions) => {
  try {
    const recipes = await fetchRecipes(mealType, dietaryRestrictions);
    const recipeLinks = recipes.map(recipe => ({
      title: recipe.recipe.label,
      link: recipe.recipe.url, // Get the URL to the recipe
    }));

    // Send the recipe links to the backend
    await sendRecipesToBackend(recipeLinks);

    return recipeLinks; // Return the recipe links
  } catch (error) {
    console.error('Error generating recipe:', error);
    throw error; // Propagate error
  }
};
