import React, { useState, useEffect } from 'react';
import { sendMealsToBackend } from '/src/api/recipe-API-calls';

const Recipes = () => {
    const [firstName, setFirstName] = useState('');
    const [inventoryItems, setInventoryItems] = useState([]);
    const [recipes, setRecipes] = useState([]);
    const [hoveredLink, setHoveredLink] = useState(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const BACK_URL = 'http://localhost:5001/';

    // Fetch user's first name
    useEffect(() => {
        const storedFirstName = localStorage.getItem('first_name');
        if (storedFirstName) {
            setFirstName(storedFirstName);
        }
    }, []);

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

    const handleMouseEnter = (link, event) => {
        setHoveredLink(link);
        // Set mouse position using event coordinates to ensure consistency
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

        // Adjust position if the preview goes outside the viewport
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
        <div className="recipes-container">
            <h1>{firstName}'s Recipe Journal</h1>
            <div>
                <button onClick={handleGenerateRecipes}>Generate Recipes</button>
            </div>
            <div>
            <h2 className="left-aligned">Recipes:</h2>
    {recipes.length > 0 ? (
        <table style={{ width: '40%', borderCollapse: 'collapse', float: 'left' }}>
            <thead>
                <tr>
                    <th style={{ border: '1px solid #ccc', padding: '8px' }}>Title</th>
                    <th style={{ border: '1px solid #ccc', padding: '8px' }}>Calories</th>
                    <th style={{ border: '1px solid #ccc', padding: '8px' }}>Diet Labels</th>
                </tr>
            </thead>
            <tbody>
                {recipes.map((recipe, index) => (
                    <tr key={index}>
                        <td style={{ border: '1px solid #ccc', padding: '8px' }}>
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
                        <td style={{ border: '1px solid #ccc', padding: '8px' }}>{recipe.calories}</td>
                        <td style={{ border: '1px solid #ccc', padding: '8px' }}>{recipe.dietLabels || 'N/A'}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    ) : (
        <p>No recipes available. Try adjusting your selections.</p>
    )}
</div>
        </div>
    );
};

export default Recipes;