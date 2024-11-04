import React, { useState, useEffect } from 'react';
import { sendMealsToBackend, addRecipe, getSavedRecipes } from '/src/api/recipe-API-calls';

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
    //fetching saved recipes from backend 
    const fetchSavedRecipes = async () =>{
        try{
            const response = await getSavedRecipes();
            setSavedRecipes(response || []);
        } catch (error) {
            console.error('Error fetching saved recipes:', error);
        }
    }
    //fetch inventory items from backend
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
    //save recipe to backend & update list 
    const savedRecipe = async (recipe) => {
        try {
            await addRecipe(recipe);
            setSavedRecipes([...savedRecipes, recipe]);
        } catch (error){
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

    // Sidebar component defined within Recipes component
    const SavedRecipesSidebar = () => {
        return (
            <div className="saved-recipes-sidebar">
                <h2>Saved Recipes🥘</h2>
                {favoritedRecipe.length > 0 ? (
                    <ul>
                        {favoritedRecipe.map((recipe, index) => (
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
    //save recipe to backend & update list 
    const savedRecipe = async (recipe) => {
        try {
            await addRecipe(recipe);
            setSavedRecipes([...savedRecipes, recipe]);
        } catch (error){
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

    // Sidebar component defined within Recipes component
    const SavedRecipesSidebar = () => {
        return (
            <div className="saved-recipes-sidebar">
                <h2>Saved Recipes🥘</h2>
                {favoritedRecipe.length > 0 ? (
                    <ul>
                        {favoritedRecipe.map((recipe, index) => (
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
                                            color: favoritedRecipe.find(fav=> fav.title===recipe.title)?'red' : 'pink'
                                        }}
                                        onClick={() => toggleSaveRecipe(recipe)}
                                        >
                                            {favoritedRecipe.find(fav => fav.title === recipe.title) ? '❤️' : '🩷'}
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
            <SavedRecipesSidebar/>
        </div>
    );
};

export default Recipes;