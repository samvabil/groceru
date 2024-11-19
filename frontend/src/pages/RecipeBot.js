import React, { useState } from 'react';
import { fetchRecipesFromBackend, toggleSaveRecipe, toggleFavoriteRecipe } from '/src/api/recipe-API-calls';

const RecipeBot = () => {
    const [diet, setDiet] = useState('');
    const [allergies, setAllergies] = useState([]);
    const [calorieRange, setCalorieRange] = useState('');
    const [cuisineType, setCuisineType] = useState('');
    const [recipes, setRecipes] = useState([]);
    const [responseMessage, setResponseMessage] = useState('');
    const [showAllergies, setShowAllergies] = useState(false);
    const [showCalorieRange, setShowCalorieRange] = useState(false);
    const [showCuisineType, setShowCuisineType] = useState(false);
    const [chatStep, setChatStep] = useState(0);
    const [savedRecipes, setSavedRecipes] = useState({});
    const [favoriteRecipes, setFavoriteRecipes] = useState({});

    const handleDietClick = (selectedDiet) => {
        setDiet(selectedDiet);
        setShowAllergies(true);
    };

    const handleAllergyClick = (selectedAllergy) => {
        setAllergies((prevAllergies) =>
            prevAllergies.includes(selectedAllergy)
                ? prevAllergies.filter(allergy => allergy !== selectedAllergy)
                : [...prevAllergies, selectedAllergy]
        );
        setShowCalorieRange(true);
    };

    const handleCalorieRangeClick = (selectedCalorieRange) => {
        setCalorieRange(selectedCalorieRange);
        setShowCuisineType(true);
    };

    const handleCuisineTypeClick = (selectedCuisineType) => setCuisineType(selectedCuisineType);

    const submitPreferences = async () => {
        if (!diet || !calorieRange || !cuisineType) {
            setResponseMessage("Please select a diet, calorie range, and cuisine type.");
            return;
        }

        const items = { diet, allergies, calorieRange, cuisineType };

        try {
            const data = await fetchRecipesFromBackend(items);
            console.log('Fetched recipes:', data.recipes); // Debug: log the fetched recipes
            if (Array.isArray(data.recipes)) {
                setRecipes(data.recipes);
                setResponseMessage(data.message || "Recipes fetched successfully!");
            } else {
                console.error('Recipes are not an array:', data.recipes); // Debug: log the invalid response
                setResponseMessage(data.message || "Failed to fetch recipes.");
            }
        } catch (error) {
            console.error('Error submitting preferences:', error);
            setResponseMessage("There was an error submitting your preferences.");
        }
    };

    const handleChatbotClick = () => setChatStep(1);

    const handleSaveClick = async (index) => {
        console.log('Clicked Save for index:', index); // Debug: log the clicked index
        if (!recipes[index]) {
            console.error('Recipe not found at index:', index); // Debug: log if recipe is missing
            return;
        }

        const result = await toggleSaveRecipe(index, recipes);
        if (result.success) {
            setResponseMessage(result.message || "Recipe saved successfully!");
        } else {
            setResponseMessage(result.message || "Failed to save the recipe.");
        }
    };

    const handleFavoriteClick = async (index) => {
        console.log('Clicked Favorite for index:', index); // Debug: log the clicked index
        if (!recipes[index]) {
            console.error('Recipe not found at index:', index); // Debug: log if recipe is missing
            return;
        }

        const result = await toggleFavoriteRecipe(index, recipes);
        if (result.success) {
            setResponseMessage(result.message || "Recipe favorited successfully!");
        } else {
            setResponseMessage(result.message || "Failed to favorite the recipe.");
        }
    };

    const boxStyle = (isSelected) => ({
        cursor: 'pointer',
        border: '1px solid #ccc',
        backgroundColor: isSelected ? '#a3d5d3' : 'transparent',
        color: isSelected ? 'white' : 'black',
        padding: '5px 10px',
        margin: '5px 5px 0 0',
        borderRadius: '8px',
        display: 'inline-block',
        transition: 'background-color 0.3s',
    });

    return (
        <div>
            <button onClick={handleChatbotClick} style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer' }}>
                Chatbot
            </button>

            {chatStep === 1 && (
                <div>
                    <p>Hey, how are you?</p>
                    <button onClick={() => setChatStep(2)}>Hungry</button>
                    <button onClick={() => setChatStep(3)}>Not Hungry</button>
                </div>
            )}

            {chatStep === 2 && (
                <div>
                    <p>What do you want to cook?</p>
                    <h2>Select Your Dietary Preferences</h2>

                    <h3>Diet:</h3>
                    {['vegetarian', 'vegan', 'low-sugar', 'high-protein', 'high-fiber', 'alcohol-free', 'balanced', 'None'].map((option) => (
                        <div
                            key={option}
                            onClick={() => handleDietClick(option)}
                            style={boxStyle(diet === option)}
                        >
                            {option}
                        </div>
                    ))}

                    {showAllergies && (
                        <>
                            <h3>Allergies:</h3>
                            {['Gluten', 'Dairy', 'Eggs', 'Soy', 'Wheat', 'Fish', 'None'].map((option) => (
                                <div
                                    key={option}
                                    onClick={() => handleAllergyClick(option)}
                                    style={boxStyle(allergies.includes(option))}
                                >
                                    {option}
                                </div>
                            ))}
                        </>
                    )}

                    {showCalorieRange && (
                        <>
                            <h3>Calorie Range:</h3>
                            {['0-500', '500-1000', '1000-1500', '1500-2000'].map((option) => (
                                <div
                                    key={option}
                                    onClick={() => handleCalorieRangeClick(option)}
                                    style={boxStyle(calorieRange === option)}
                                >
                                    {option}
                                </div>
                            ))}
                        </>
                    )}

                    {showCuisineType && (
                        <>
                            <h3>Cuisine Type:</h3>
                            {['Italian', 'Mexican', 'Chinese', 'Indian', 'Japanese', 'Greek', 'French', 'Thai', 'Spanish', 'Mediterranean'].map((option) => (
                                <div
                                    key={option}
                                    onClick={() => handleCuisineTypeClick(option)}
                                    style={boxStyle(cuisineType === option)}
                                >
                                    {option}
                                </div>
                            ))}
                        </>
                    )}

                    <button onClick={submitPreferences} style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer' }}>
                        Submit
                    </button>
                </div>
            )}

            {chatStep === 3 && (
                <div>
                    <p>Would you like to cook?</p>
                    <button onClick={() => setChatStep(2)}>Yes</button>
                    <button onClick={() => setChatStep(4)}>No</button>
                </div>
            )}

            {chatStep === 4 && (
                <p>See you soon!</p>
            )}

            <h3>Response:</h3>
            <p>{responseMessage}</p>

            {recipes.length > 0 && (
                <div>
                    <h3>Recipes:</h3>
                    <ul>
                        {recipes.map((recipe, index) => (
                            <li key={index}>
                                <a href={recipe.link} target="_blank" rel="noopener noreferrer">
                                    {recipe.title} - {Math.round(recipe.calories)} calories
                                </a>
                                <span
                                    style={{ marginLeft: '10px', cursor: 'pointer' }}
                                    onClick={() => handleSaveClick(index)}
                                >
                                    {savedRecipes[index] ? '💾 Saved' : '💾 Save'}
                                </span>
                                <span
                                    style={{ marginLeft: '10px', cursor: 'pointer' }}
                                    onClick={() => handleFavoriteClick(index)}
                                >
                                    {favoriteRecipes[index] ? '❤️ Favorited' : '❤️ Favorite'}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default RecipeBot;
