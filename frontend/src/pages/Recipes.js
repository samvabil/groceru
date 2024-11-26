import React, { useState, useEffect } from 'react';
import {
    sendMealsToBackend,
    fetchSavedRecipesData,
    deleteRecipeItem,
    getIngredientsByTitle,
    fetchIngredients,  // Fetch ingredients by recipe title
} from '/src/api/recipe-API-calls';
import {getInventoryItems} from  '/src/api/grocery-API-calls';
import RecipeBot from './RecipeBot'; // Import RecipeBot component
import MissingIngredients from './MissingIngredients';

const Recipes = () => {
    const [firstName, setFirstName] = useState('');
    const [inventoryItems, setInventoryItems] = useState([]);
    const [recipes, setRecipes] = useState([]);
    const [savedRecipes, setSavedRecipes] = useState([]);
    const [favoritedRecipes, setFavoritedRecipes] = useState([]);
    const [hoveredLink, setHoveredLink] = useState(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [missingIngredients, setMissingIngredients] = useState([]);
    const [showMissingIngredientsForm, setShowMissingIngredientsForm] = useState(false); // Add state to control form visibility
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
        // Ensure all inventory items are strings
        const sanitizedInventoryItems = inventoryItems
            .filter(item => typeof item === 'string') // Filter out non-string items
            .map(item => item.toLowerCase().trim());  // Convert to lowercase and trim spaces
    
        const inventorySet = new Set(sanitizedInventoryItems);
    
        return recipeIngredients.filter(
            ingredient =>
                typeof ingredient === 'string' && // Ensure the ingredient is a string
                !inventorySet.has(ingredient.toLowerCase().trim())
        );
    };
    
    // Generate recipes
    const handleGenerateRecipes = async () => {
        if (!Array.isArray(inventoryItems) || inventoryItems.length === 0) {
            console.error('Inventory items are empty or not an array.');
            return;
        }
        try {
            const backendResponse = await sendMealsToBackend(inventoryItems);
            if (backendResponse.recipes) {
                const formattedRecipes = backendResponse.recipes.map((recipe) => ({
                    title: recipe.title,
                    link: recipe.link,
                    calories: recipe.calories,
                    dietLabels: recipe.dietLabels?.join(', ') || null,
                }));
                setRecipes(formattedRecipes);
            }
        } catch (error) {
            console.error('Error generating recipes:', error);
        }
    };
    //save recipe to backend & update list 
    const savedRecipe = async (recipe) => {
        try {
            await addRecipe(recipe);
            setSavedRecipes([...savedRecipes, recipe]);
        } catch (error) {
            console.error('Error saving recipe:', error);
        }
    }
    //verifying the recipe is saved
    const isRecipeSaved = (recipeTitle) => {
        return savedRecipes.some(savedRecipe => savedRecipe.title = recipeTitle);
    }
    //toggle saving a recipe
    const toggleSaveRecipe = (recipe) => {
        // Check if the recipe is already favorited
        setFavoritedRecipes((prevFavorites) => {
            if (prevFavorites.find(fav => fav.title === recipe.title)) {
                // If it is, remove it from favorites
                return prevFavorites.filter(fav => fav.title !== recipe.title);
            } else {
                // If it is not, add it to favorites
                return [...prevFavorites, recipe];
            }
        });
    }

    const toggleRecipe = async (recipe) => {
        try {
            if (savedRecipes.some((r) => r.title === recipe.title)) {
                // Recipe is already saved, remove it
                await deleteRecipe(recipe.title);
            } else {
                // Recipe is not saved, add it
                await handleSaveRecipe(recipe);
            }
        } catch (error) {
            console.error('Error toggling recipe:', error);
        }
    };

    const handleSaveRecipe = async (recipe) => {
        console.log('Saving recipe:', recipe);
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
            setSavedRecipes((prev) => [...prev, savedRecipe]);
        } catch (error) {
            console.error('Error saving recipe:', error);
        }
    };

    const deleteRecipe = async (recipeTitle) => {
        try {
            const response = await fetch(`${BACK_URL}recipe_items`, {
                method: 'DELETE',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
                body: JSON.stringify({ title: recipeTitle }),
            });
            if (!response.ok) throw new Error('Failed to delete recipe');
            setSavedRecipes((prev) => prev.filter((recipe) => recipe.title !== recipeTitle));
        } catch (error) {
            console.error('Error deleting recipe:', error);
        }
    };

    const handleMouseEnter = (link, event) => {
        setHoveredLink(link);
        setMousePosition({ x: event.clientX, y: event.clientY });
    };

    const handleMouseLeave = () => {
        setHoveredLink(null);
    };

    const getAdjustedPosition = () => {
        const previewWidth = 500;
        const previewHeight = 400;
        const offset = 10;
        let x = mousePosition.x + offset;
        let y = mousePosition.y + offset;
        if (x + previewWidth > window.innerWidth) {
            x = window.innerWidth - previewWidth - offset;
        }
        if (y + previewHeight > window.innerHeight) {
            y = window.innerHeight - previewHeight - offset;
        }
        return { x, y };
    };

    const { x, y } = getAdjustedPosition();

    const SavedRecipesSidebar = ({ savedRecipes }) => (
        <div className="saved-recipes-sidebar">
            <h2>Saved Recipes 🥘</h2>
            {savedRecipes.length > 0 ? (
                <ul>
                    {savedRecipes.map((recipe, index) => (
                        <li key={index}>
                            <a href={recipe.link} target="_blank" rel="noopener noreferrer">
                                {recipe.title}
                            </a>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No saved recipes yet!</p>
            )}
        </div>
    );

    const FavoriteRecipesSidebar = ({ favoritedRecipes }) => {
        const handleCookNow = async (title) => {
            try {
                const recipeIngredients = await fetchIngredients(title); // Fetch ingredients for the recipe
                const missing = calculateMissingIngredients(recipeIngredients, inventoryItems); // Get missing ingredients
                setMissingIngredients(missing);
                setShowMissingIngredientsForm(true);
                // Display missing ingredients
                if (missing.length > 0) {
                    setShowMissingIngredientsForm(true); 
                } else {
                    alert(`You have all the ingredients for "${title}"! 🎉`);
                }
            } catch (error) {
                alert(`Error fetching ingredients for "${title}": ${error.message}`);
            }
        };

        const handleAddToGroceryList = (updatedIngredients) => {
            console.log("Added ingredients to grocery list:", updatedIngredients);
            setShowMissingIngredientsForm(false); // Close the form after submission
        };

        return (
            <div className="favorite-recipes-sidebar">
                <h2>Favorite Recipes ❤️</h2>
                {favoritedRecipes.length > 0 ? (
                    <ul>
                        {favoritedRecipes.map((recipe, index) => (
                            <li key={index}>
                                <a href={recipe.link} target="_blank" rel="noopener noreferrer">
                                    {recipe.title}
                                </a>
                                <button
                                    className="cook-now-button"
                                    onClick={() => handleCookNow(recipe.title)}
                                >
                                    Cook Now
                                </button>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>No favorite recipes yet!</p>
                )}
                {showMissingIngredientsForm && (
                    <MissingIngredients
                        missingIngredients={missingIngredients}
                        onSubmit={handleAddToGroceryList}
                    />
                )}
            </div>
        );
    };

    return (
        <div className="grocery-container">
            <h1>{firstName}'s Recipe Journal</h1>
            <RecipeBot />
            <button className="fern-color-button" onClick={handleGenerateRecipes}>
                Generate Recipes
            </button>
            <h2>Recipes:</h2>
            {recipes.length > 0 ? (
                <table className="fern-color-table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Calories</th>
                            <th>Diet Labels</th>
                            <th>Favorite Recipe</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recipes.map((recipe, index) => (
                            <tr key={index}>
                                <td>
                                    <a
                                        href={recipe.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onMouseEnter={(e) => handleMouseEnter(recipe.link, e)}
                                        onMouseLeave={handleMouseLeave}
                                    >
                                        {recipe.title}
                                    </a>
                                    {hoveredLink === recipe.link && (
                                        <div
                                            className="hover-preview"
                                            style={{
                                                position: 'fixed',
                                                top: y,
                                                left: x,
                                                backgroundColor: 'white',
                                                border: '1px solid #ccc',
                                                padding: '10px',
                                                boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                                            }}
                                        >
                                            <iframe
                                                src={recipe.link}
                                                title={recipe.title}
                                                style={{ width: '500px', height: '500px', border: 'none' }}
                                                sandbox="allow-same-origin allow-scripts"
                                            ></iframe>
                                        </div>
                                    )}
                                </td>
                                <td>{recipe.calories}</td>
                                <td>{recipe.dietLabels || 'N/A'}</td>
                                <td>
                                    <button
                                        className="heart-button"
                                        onClick={() => toggleRecipe(recipe)}
                                    >
                                        {savedRecipes.some((r) => r.title === recipe.title)
                                            ? '❤️'
                                            : '🩷'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p>No recipes available. Try generating some.</p>
            )}
            <SavedRecipesSidebar savedRecipes={savedRecipes} />
            <FavoriteRecipesSidebar favoritedRecipes={favoritedRecipes} />
        </div>
    );
};

export default Recipes;
