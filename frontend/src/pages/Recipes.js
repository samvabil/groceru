import React, { useState, useEffect } from 'react';
import {
    sendMealsToBackend,
    fetchSavedRecipesData,
    getIngredientsByTitle,
    fetchIngredients,
} from '/src/api/recipe-API-calls';
import { getInventoryItems } from '/src/api/grocery-API-calls';
import RecipeBot from './RecipeBot';

const Recipes = () => {
    const [firstName, setFirstName] = useState('');
    const [inventoryItems, setInventoryItems] = useState([]);
    const [recipes, setRecipes] = useState([]);
    const [savedRecipes, setSavedRecipes] = useState([]);
    const [favoritedRecipes, setFavoritedRecipes] = useState([]);
    const BACK_URL = 'http://localhost:5001/';

    // Fetch user's first name
    useEffect(() => {
        const storedFirstName = localStorage.getItem('first_name');
        if (storedFirstName) {
            setFirstName(storedFirstName);
        }
        fetchSavedRecipes();
        fetchFavoritedRecipes();
        fetchInventory();
    }, []);

    // Fetch saved recipes
    const fetchSavedRecipes = async () => {
        const token = localStorage.getItem('token');
        try {
            const response = await fetch(`${BACK_URL}recipe_items`, {
                method: 'GET',
                credentials: 'include',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });
            if (!response.ok) throw new Error('Failed to fetch saved recipes');
            const data = await response.json();
            setSavedRecipes(data || []);
        } catch (error) {
            console.error('Error fetching saved recipes:', error);
        }
    };

    // Fetch favorited recipes
    const fetchFavoritedRecipes = async () => {
        const token = localStorage.getItem('token');
        try {
            const response = await fetch(`${BACK_URL}recipe_items1`, {
                method: 'GET',
                credentials: 'include',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });
            if (!response.ok) throw new Error('Failed to fetch favorited recipes');
            const data = await response.json();
            setFavoritedRecipes(data || []);
        } catch (error) {
            console.error('Error fetching favorited recipes:', error);
        }
    };

    // Fetch inventory items
    const fetchInventory = async () => {
        try {
            const items = await getInventoryItems();
            setInventoryItems(items || []);
        } catch (error) {
            console.error('Error fetching inventory items:', error);
        }
    };

    const calculateMissingIngredients = (recipeIngredients, inventoryItems) => {
        const sanitizedInventoryItems = inventoryItems
            .filter(item => typeof item === 'string')
            .map(item => item.toLowerCase().trim());
        const inventorySet = new Set(sanitizedInventoryItems);
        return recipeIngredients.filter(
            ingredient =>
                typeof ingredient === 'string' &&
                !inventorySet.has(ingredient.toLowerCase().trim())
        );
    };

    const handleGenerateRecipes = async () => {
        if (!Array.isArray(inventoryItems) || inventoryItems.length === 0) {
            console.error('Inventory items are empty or not an array.');
            return;
        }
        try {
            const backendResponse = await sendMealsToBackend(inventoryItems);
            if (backendResponse.recipes) {
                const formattedRecipes = backendResponse.recipes.map(recipe => ({
                    title: recipe.title,
                    link: recipe.link,
                    dietLabels: recipe.dietLabels?.join(', ') || null,
                    image: recipe.image,
                }));
                setRecipes(formattedRecipes);
            }
        } catch (error) {
            console.error('Error generating recipes:', error);
        }
    };

    const handleCookNow = async title => {
        try {
            const recipeIngredients = await fetchIngredients(title);
            const missing = calculateMissingIngredients(recipeIngredients, inventoryItems);
            if (missing.length > 0) {
                alert(`Missing Ingredients for "${title}":\n${missing.join('\n')}`);
            } else {
                alert(`You have all the ingredients for "${title}"! 🎉`);
            }
        } catch (error) {
            alert(`Error fetching ingredients for "${title}": ${error.message}`);
        }
    };

    const toggleRecipe = async recipe => {
        try {
            if (savedRecipes.some(r => r.title === recipe.title)) {
                await deleteRecipe(recipe.title);
            } else {
                await handleSaveRecipe(recipe);
            }
        } catch (error) {
            console.error('Error toggling recipe:', error);
        }
    };

    const handleSaveRecipe = async recipe => {
        try {
            const response = await fetch(`${BACK_URL}recipe_items`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
                body: JSON.stringify(recipe),
            });
            if (!response.ok) throw new Error('Failed to save recipe');
            const savedRecipe = await response.json();
            setSavedRecipes(prev => [...prev, savedRecipe]);
        } catch (error) {
            console.error('Error saving recipe:', error);
        }
    };

    const deleteRecipe = async (recipeTitle) => {
        try {
            // Send DELETE request to backend with the recipe title in the body
            const response = await fetch(`${BACK_URL}recipe_items`, {
                method: 'DELETE',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('token')}`, // Retrieve token from localStorage
                },
                body: JSON.stringify({ title: recipeTitle }), // Send the title in the body as JSON
            });
    
            // Check if the response is successful
            if (!response.ok) throw new Error('Failed to delete recipe');
    
            // Update the UI by filtering out the deleted recipe from the state
            setSavedRecipes((prev) => prev.filter((recipe) => recipe.title !== recipeTitle));
            
        } catch (error) {
            // Log the error if something goes wrong
            console.error('Error deleting recipe:', error);
        }
    };
    
    

    return (
        <div className="grocery-container">
            <h1>{firstName}'s Recipe Journal</h1>
            <RecipeBot />
            <button className="fern-color-button" onClick={handleGenerateRecipes}>
                Generate Recipes
            </button>

           
            {recipes.length > 0 ? (
                <table className="fern-color-table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Calories</th>
                            <th>Diet Labels</th>
                            <th>Image</th>
                            <th>Favorite Recipe</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recipes.map((recipe, index) => (
                            <tr key={index}>
                                <td>
                                    <a href={recipe.link} target="_blank" rel="noopener noreferrer">
                                        {recipe.title}
                                    </a>
                                </td>
                            
                                <td>{recipe.dietLabels || 'N/A'}</td>
                                <td>
                                    {recipe.image ? (
                                        <img
                                            src={recipe.image}
                                            alt={recipe.title}
                                            style={{
                                                width: '100px',
                                                height: '100px',
                                                objectFit: 'cover',
                                                borderRadius: '8px',
                                            }}
                                        />
                                    ) : (
                                        <p>No Image Available</p>
                                    )}
                                </td>
                                <td>
                                    <button
                                        className="heart-button"
                                        onClick={() => toggleRecipe(recipe)}
                                    >
                                        {savedRecipes.some(r => r.title === recipe.title)
                                            ? '❤️'
                                            : '🩷'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p></p>
            )}

            <h2>Saved Recipes 🥘:</h2>
            {savedRecipes.length > 0 ? (
                <table className="fern-color-table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Image</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {savedRecipes.map((recipe, index) => (
                            <tr key={index}>
                                <td>
                                    <a href={recipe.link} target="_blank" rel="noopener noreferrer">
                                        {recipe.title}
                                    </a>
                                </td>
                                <td>
                                    {recipe.image ? (
                                        <img
                                            src={recipe.image}
                                            alt={recipe.title}
                                            style={{
                                                width: '100px',
                                                height: '100px',
                                                objectFit: 'cover',
                                                borderRadius: '8px',
                                            }}
                                        />
                                    ) : (
                                        <p>No Image Available</p>
                                    )}
                                </td>
                                <td>
                                <button
    className="transparent-button"
    onClick={() => deleteRecipe(recipe.title)}
    style={{
        background: 'transparent',
        border: 'solid',
        fontSize: '20px',
        cursor: 'pointer',
    }}
>
    🗑️
</button>

                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p>No saved recipes yet!</p>
            )}

            <h2>Favorite Recipes ❤️:</h2>
            {favoritedRecipes.length > 0 ? (
                <table className="fern-color-table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Image</th>
                            <th>Cook Now</th>
                        </tr>
                    </thead>
                    <tbody>
                        {favoritedRecipes.map((recipe, index) => (
                            <tr key={index}>
                                <td>
                                    <a href={recipe.link} target="_blank" rel="noopener noreferrer">
                                        {recipe.title}
                                    </a>
                                </td>
                                <td>
                                    {recipe.image ? (
                                        <img
                                            src={recipe.image}
                                            alt={recipe.title}
                                            style={{
                                                width: '100px',
                                                height: '100px',
                                                objectFit: 'cover',
                                                borderRadius: '8px',
                                            }}
                                        />
                                    ) : (
                                        <p>No Image Available</p>
                                    )}
                                </td>
                                <td>
                                    <button
                                        className="cook-now-button"
                                        onClick={() => handleCookNow(recipe.title)}
                                    >
                                        Cook Now 👩‍🍳
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p>No favorite recipes yet!</p>
            )}
        </div>
    );
};

export default Recipes;
