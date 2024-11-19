import React, { useState, useEffect } from 'react';
import { sendMealsToBackend, saveRecipe, fetchSavedRecipesData, deleteRecipeItem } from '/src/api/recipe-API-calls';
import RecipeBot from './RecipeBot'; // Import RecipeBot component

const Recipes = () => {
    const [firstName, setFirstName] = useState('');
    const [inventoryItems, setInventoryItems] = useState([]);
    const [recipes, setRecipes] = useState([]);
    const [savedRecipes, setSavedRecipes] = useState([]);
    const [hoveredLink, setHoveredLink] = useState(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [favoritedRecipe, setFavoritedRecipes] = useState([]);
    const BACK_URL = 'http://localhost:5001/';

    // Fetch user's first name
    useEffect(() => {
        const storedFirstName = localStorage.getItem('first_name');
        if (storedFirstName) {
            setFirstName(storedFirstName);
        }
        fetchSavedRecipes();
    }, []);
    
    const fetchSavedRecipesData = async () => {
        const token = localStorage.getItem('token');
        try {
            const response = await fetch(`${BACK_URL}recipe_items`, {
                method: 'GET',
                credentials: 'include',
                headers: {
                    'Authorization': `Bearer ${token}`,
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

    // Fetch inventory items from backend
    useEffect(() => {
        const fetchInventoryItems = async () => {
            const token = localStorage.getItem('token');
            try {
                const response = await fetch(`${BACK_URL}inventory_items`, {
                    method: 'GET',
                    credentials: "include",
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
                if (!response.ok) throw new Error('Failed to fetch inventory items');

                const data = await response.json();
                console.log("Fetched inventory items:", data);
                setInventoryItems(data || []);
            } catch (error) {
                console.error('Error fetching inventory items:', error);
            }
        };

        fetchInventoryItems();
    }, []);

    
    const handleSaveRecipe = async (recipe) => {
        try {
            const response = await fetch(`${BACK_URL}recipe_items`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(recipe)
            });
            if (!response.ok) {
                throw new Error('Failed to save recipe');
            }
    
            // Fetch latest saved recipes after saving a new one
            await fetchSavedRecipesData(); // Make sure UI is updated with the new list
    
        } catch (error) {
            console.error('Error saving recipe:', error);
        }
    };
    

    const handleGenerateRecipes = async () => {
        console.log("Button clicked! Generate Recipe function triggered.");
        console.log("Inventory Items (before sending to backend):", inventoryItems);

        if (!Array.isArray(inventoryItems) || inventoryItems.length === 0) {
            console.error("Inventory items are empty or not an array. Please check if they were fetched correctly.");
            return;
        }

        try {
            const backendResponse = await sendMealsToBackend(inventoryItems);
            console.log("Response from backend:", backendResponse);

            if (backendResponse.recipes) {
                const formattedRecipes = backendResponse.recipes.map(recipe => ({
                    title: recipe.title,
                    link: recipe.link,
                    calories: recipe.calories,
                    dietLabels: Array.isArray(recipe.dietLabels) && recipe.dietLabels.length > 0 
                        ? recipe.dietLabels.join(', ') 
                        : null
                }));
                setRecipes(formattedRecipes);
            } else {
                console.error("Backend response does not include recipes:", backendResponse);
            }
        } catch (error) {
            console.error('Error generating recipes:', error);
        }
    };

    // Save recipe to backend & update list 
    const savedRecipe = async (recipe) => {
        try {
            await addRecipe(recipe);
            setSavedRecipes([...savedRecipes, recipe]);
        } catch (error){
            console.error('Error saving recipe:', error);
        }
    }

    // Toggle saving a recipe
    const toggleRecipe = async (recipe) => {
        try {
            if (isRecipeSaved(recipe)) {
                // Recipe is already saved, unfavorite it
                await deleteRecipe(recipe.title);  // Call delete recipe from backend
                setSavedRecipes(savedRecipes.filter(r => r.title !== recipe.title)); // Update state directly
            } else {
                // Recipe is not saved, favorite it
                await handleSaveRecipe(recipe);  // Save the recipe
            }
        } catch (error) {
            console.error('Error toggling recipe:', error);
        }
    };
    const isRecipeSaved = (recipe) => savedRecipes.some(savedRecipe => savedRecipe.title === recipe.title);
    
     //calls backend API to delete a recipe and updates the frontend state
     const deleteRecipe = async (recipeTitle) => {
        try {
            const response = await fetch(`${BACK_URL}recipe_items`, {
                method: 'DELETE',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ title: recipeTitle }),

            });

            if (!response.ok) {
                throw new Error('Failed to delete recipe');
            }

            const data = await response.json();
            console.log('Delete response:', data.message); // Log success message from backend

            // Remove recipe from local state
            setSavedRecipes((prevSavedRecipes) =>
                prevSavedRecipes.filter((recipe) => recipe.title !== recipeTitle)
            );

        } catch (error) {
            console.error('Error deleting recipe:', error);
        }
    };

    const fetchSavedRecipes = async () => {
        const token = localStorage.getItem('token');
        try {
            const response = await fetch(`${BACK_URL}recipe_items`, {
                method: 'GET',
                credentials: 'include',
                headers: {
                    'Authorization': `Bearer ${token}`,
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

    const SavedRecipesSidebar = ({ savedRecipes }) => (
        <div className="saved-recipes-sidebar">
            <h2>Saved Recipes🥘</h2>
            {savedRecipes.length > 0 ? (
                <ul>
                    {savedRecipes.map((recipe, index) => (
                        <li key={index}>
                            {recipe.link ? (
                                <a href={recipe.link} target="_blank" rel="noopener noreferrer">
                                    {recipe.title}
                                </a>
                            ) : (
                                <span>{recipe.title}</span>
                            )}
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No saved recipes yet!</p>
            )}
        </div>
    );

    const handleMouseEnter = (link, event) => {
        setHoveredLink(link);
        setMousePosition({ x: event.clientX, y: event.clientY });
    };

    const handleMouseLeave = () => {
        setHoveredLink(null);
    };

    const getAdjustedPosition = () => {
        const previewWidth = 500; // Width of the iframe
        const previewHeight = 400; // Height of the iframe
        const offset = 10; // Offset from the mouse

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

    return (
        <div className="grocery-container">
            <h1>{firstName}'s Recipe Journal</h1>

            {/* Integrate RecipeBot component here */}
            <RecipeBot />

            <div>
                <button className="fern-color-button" onClick={handleGenerateRecipes}>
                    Generate Recipes
                </button>
            </div>
            <div>
                <h2 className="left-aligned">Recipes:</h2>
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
                                            onMouseEnter={(event) => handleMouseEnter(recipe.link, event)}
                                            onMouseLeave={handleMouseLeave}
                                        >
                                            {recipe.title}
                                        </a>
                                        {hoveredLink === recipe.link && (
                                            <div
                                                className="hover-preview"
                                                style={{
                                                    position: 'fixed',
                                                    top: y + 'px',
                                                    left: x + 'px',
                                                    backgroundColor: 'white',
                                                    border: '1px solid #ccc',
                                                    padding: '10px',
                                                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                                                    zIndex: 10,
                                                }}
                                                onMouseEnter={() => setHoveredLink(recipe.link)}
                                                onMouseLeave={handleMouseLeave}
                                            >
                                                <iframe
                                                    src={recipe.link}
                                                    title={recipe.title}
                                                    style={{
                                                        width: '500px',
                                                        height: '500px',
                                                        border: '1px solid #ccc',
                                                        overflow: 'auto',
                                                    }}
                                                    sandbox="allow-same-origin allow-scripts"
                                                ></iframe>
                                            </div>
                                        )}
                                    </td>
                                    <td>{recipe.calories}</td>
                                    <td>{recipe.dietLabels || 'N/A'}</td>
                                    <td>
                                        <button className="heart-button"
                                        style={{
                                            color: savedRecipes.some(fav => fav && fav.title === recipe.title) ? 'red' : 'pink'
                                        }}
                                        onClick={() => toggleRecipe(recipe)}
                                        >
                                           {savedRecipes.some(fav => fav && fav.title === recipe.title) ? '❤️' : '🩷'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p>No recipes available. Try adjusting your selections.</p>
                )}
            </div>
            <SavedRecipesSidebar savedRecipes={savedRecipes} />
        </div>
    );
};

export default Recipes;
