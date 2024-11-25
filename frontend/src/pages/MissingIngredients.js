import React, { useState } from 'react';
import { categorizeItem, locateItem } from '/src/api/openai-api-calls.js';

const MissingIngredient = ({ missingIngredients, onSubmit }) => {
    const [ingredientsWithQuantities, setIngredientsWithQuantities] = useState(
        missingIngredients.map((ingredient) => ({
            name: ingredient,
            quantity: '',
            category: '', // Placeholder 
            location: '', // Placeholder 
        }))
    );

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validIngredients = ingredientsWithQuantities.filter(
            (ingredient) => ingredient.quantity.trim() !== ''
        );

        const updatedIngredients = await Promise.all(
            validIngredients.map(async (ingredient) => {
                const category = await categorizeItem(ingredient.name);
                const location = await locateItem(ingredient.name);
                return {
                    ...ingredient,
                    category,
                    location,
                };
            })
        );

        // Call API to add items and pass updated ingredients to parent
        updatedIngredients.forEach((ingredient) => {
            addGroceryItem(ingredient.name, ingredient.quantity, ingredient.category, ingredient.location);
        });

        onSubmit(updatedIngredients); // Pass updated ingredients to parent
    };

    return (
        <div className="missing-ingredient-form">
            <h3>Missing Ingredients</h3>
            <form onSubmit={handleSubmit}>
                {ingredientsWithQuantities.map((ingredient, index) => (
                    <div key={index} className="ingredient-row">
                        <label>
                            {ingredient.name}:
                            <input
                                type="number"
                                min="1"
                                value={ingredient.quantity}
                                onChange={(e) => handleQuantityChange(index, e.target.value)}
                                placeholder="Quantity"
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
