import React, { useState, useEffect } from 'react';
import React, { useState, useEffect } from 'react';
import { sendMealsToBackend } from '/src/api/recipe-API-calls';

const Recipes = () => {    
    const [firstName, setFirstName] = useState('');

    // Fetch the user's first name from localStorage when the component mounts
    useEffect(() => {
        const storedFirstName = localStorage.getItem('first_name');
        if (storedFirstName) {
            setFirstName(storedFirstName);
        }
    }, []);

const BACK_URL = 'http://localhost:5001/';

const Recipes = () => {
    const [inventoryItems, setInventoryItems] = useState([]);
    const [recipes, setRecipes] = useState([]);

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
                        : null // Only include diet labels if they are an array and not empty
                }));
                setRecipes(formattedRecipes);
            } else {
                console.error("Backend response does not include recipes:", backendResponse);
            }
        } catch (error) {
            console.error('Error generating recipes:', error);
        }
    };

    return (
        <div className="recipes-container">
            <h1>{firstName}'s Recipe Journal</h1>
            <h1>Recipe Generator</h1>
            <div>
                <button onClick={handleGenerateRecipes}>Generate Recipes</button>
            </div>
            <div>
                <h2>Recipes:</h2>
                {recipes.length > 0 ? (
                    <ul>
                        {recipes.map((recipe, index) => (
                            <li key={index}>
                                <a href={recipe.link} target="_blank" rel="noopener noreferrer">
                                    {recipe.title}
                                </a>
                                <p>Calories: {recipe.calories}</p>
                                {recipe.dietLabels && <p>Diet Labels: {recipe.dietLabels}</p>} {/* Only show if dietLabels exists */}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>No recipes available. Try adjusting your selections.</p>
                )}
            </div>
        </div>
    );
};

export default Recipes;
