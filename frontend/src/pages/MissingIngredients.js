import React, { useState } from 'react';
import { categorizeItem, locateItem } from '/src/api/openai-api-calls.js';
import { addGroceryItem } from '/src/api/grocery-API-calls';

const MissingIngredient = ({ missingIngredients, onSubmit }) => {
    const [ingredientsWithQuantities, setIngredientsWithQuantities] = useState(
        missingIngredients.map((ingredient) => ({
            name: ingredient,
            quantity: '',
            category: '', // Placeholder 
            location: '', // Placeholder 
            selected: false, // Track whether the ingredient is selected
        }))
    );

    const handleQuantityChange = (index, value) => {
        const updatedIngredients = [...ingredientsWithQuantities];
        updatedIngredients[index].quantity = value;
        setIngredientsWithQuantities(updatedIngredients);
    
        console.log("Updated Ingredients with Quantities after change:", updatedIngredients);
    };

    const handleCheckboxChange = (index) => {
        const updatedIngredients = [...ingredientsWithQuantities];
        updatedIngredients[index].selected = !updatedIngredients[index].selected;
        setIngredientsWithQuantities(updatedIngredients);

        console.log("Updated Ingredients with Checkbox Change:", updatedIngredients);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Filter out ingredients without a specified quantity
        const validIngredients = ingredientsWithQuantities.filter(
            (ingredient) => ingredient.quantity.trim() !== ''
        );
        
        console.log("Valid Ingredients to submit:", validIngredients); // Log the valid ingredients

        try {
            // Prepare ingredients with categorization and location
            const updatedIngredients = await Promise.all(
                validIngredients.map(async (ingredient) => {
                    const category = await categorizeItem(ingredient.name);
                    const location = await locateItem(ingredient.name);

                    console.log(`Category for ${ingredient.name}:`, category);  // Log category
                    console.log(`Location for ${ingredient.name}:`, location);  // Log location
                    
                    return {
                        ...ingredient,
                        category,
                        location,
                    };
                })
            );

            console.log("Updated Ingredients after categorization and location:", updatedIngredients);
            // Add each ingredient to the grocery list via API
            await Promise.all(
                updatedIngredients.map(async (ingredient) =>
                    addGroceryItem({
                        item_name: ingredient.name,
                        quantity: ingredient.quantity,
                        category: ingredient.category,
                        location: ingredient.location,
                    })
                )
            );

            // Notify parent component and reset local state
            onSubmit(updatedIngredients);
            setIngredientsWithQuantities(
                missingIngredients.map((ingredient) => ({
                    name: ingredient,
                    quantity: '',
                    category: '',
                    location: '',
                }))
            );

            alert("Ingredients successfully added to the grocery list!");
        } catch (error) {
            console.error("Error adding ingredients to grocery list:", error);
            alert("There was an error adding ingredients to the grocery list.");
        }
    };
    
    console.log("Ingredients with Quantities:", ingredientsWithQuantities);

    return (
        <div className="missing-ingredient-form">
            <h3>Looks like you're missing ingredients!:</h3>
            <p className="subtext">Select the ingredients you need and we'll add them to your grocery list.</p> {/* Smaller text */}
            <form onSubmit={handleSubmit}>
                {ingredientsWithQuantities.map((ingredient, index) => (
                    <div key={index} className="ingredient-row">
                        <label>
                        <input
                                type="checkbox"
                                checked={ingredient.selected}
                                onChange={() => handleCheckboxChange(index)}
                        />
                            {ingredient.name}:
                            <input
                                type="number"
                                min="1"
                                value={ingredient.quantity}
                                onChange={(e) => {
                                    console.log(`Quantity change for ${ingredient.name}:`, e.target.value);
                                    handleQuantityChange(index, e.target.value);
                                }}
                                placeholder="Quantity"
                                disabled={!ingredient.selected} // Disable quantity input if not selected
                            />
                        </label>
                    </div>
                ))}
                <button type="submit" className="add-to-grocery-button">
                    Add to Grocery List
                </button>
            </form>
        </div>
    );
};

export default MissingIngredient;
