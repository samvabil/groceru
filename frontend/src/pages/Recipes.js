import React, { useState, useEffect } from 'react';
import { sendMealsToBackend, addRecipe } from '/src/api/recipe-API-calls';
import RecipeBot from './RecipeBot'; // Import RecipeBot component

const Recipes = () => {
    const [firstName, setFirstName] = useState('');
    const [inventoryItems, setInventoryItems] = useState([]);
    const [recipes, setRecipes] = useState([]);
    const [savedRecipes, setSavedRecipes] = useState([]);
    const [hoveredLink, setHoveredLink] = useState(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const BACK_URL = 'http://localhost:5001/';

    // Fetch user's first name
    useEffect(() => {
        const storedFirstName = localStorage.getItem('first_name');
        if (storedFirstName) {
            setFirstName(storedFirstName);
        }
        fetchSavedRecipes();
    }, []);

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
            await addRecipe(recipe);  // This adds the recipe to the backend
            setSavedRecipes(prev => [...prev, recipe]);  // Use functional form for state update
        } catch (error) {
            console.error('Error saving recipe:', error);
        }
    }

    const toggleSaveRecipe = async (recipe) => {
        const isSaved = savedRecipes.some(saved => saved.title === recipe.title);
        if (isSaved) {
            // Remove from local state and backend
            const updateSavedRecipes = savedRecipes.filter(fav => fav.title !== recipe.title);
            setSavedRecipes(updateSavedRecipes);

            await fetch('/api/delete-recipe', {  // Delete from backend
                method: 'DELETE',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: recipe.title })
            });
        } else {
            // Add to local state and backend
            setSavedRecipes(prev => [...prev, recipe]);  // Use functional state update
            await addRecipe(recipe);  // Call the function to save to backend
        }
    };

    // Verifying the recipe is saved
    const isRecipeSaved = (recipeTitle) => {
        return savedRecipes.some(savedRecipe => savedRecipe.title === recipeTitle);
    }

    const fetchSavedRecipes = async () => {
        const token = localStorage.getItem('token');
        try {
            const response = await fetch(`${BACK_URL}get_saved_recipes`, {
                method: 'GET',
                credentials: 'include',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            if (!response.ok) throw new Error('Failed to fetch saved recipes');
            const data = await response.json();
            setSavedRecipes(data || []);
        } catch (error) {
            console.error('Error fetching saved recipes:', error);
        }
    };

    const handleSaveRecipe = async (recipe) => {
        const response = await fetch('/save_recipe', {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`,  // Add token if necessary
            },
            body: JSON.stringify({
                title: recipe.title,
                link: recipe.link,
                calories: recipe.calories,
                dietLabels: recipe.dietLabels
            })
        });

        if (response.ok) {
            console.log('Recipe saved successfully!');
            // Handle success (e.g., update UI)
        } else {
            console.error('Failed to save recipe🍽️!');
        }
    };

    // Sidebar component defined within Recipes component
    const SavedRecipesSidebar = ({ savedRecipes }) => {
        return (
            <div className="saved-recipes-sidebar">
                <h2>Saved Recipes🥘</h2>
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
    };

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
                                                color: savedRecipes.find(fav => fav.title === recipe.title) ? 'red' : 'pink'
                                            }}
                                            onClick={() => toggleSaveRecipe(recipe)}
                                        >
                                            {savedRecipes.find(fav => fav.title === recipe.title) ? '❤️' : '🩷'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p>No recipes available just yet!</p>
                )}
            </div>
            <SavedRecipesSidebar savedRecipes={savedRecipes} />
        </div>
    );
};

export default Recipes;
