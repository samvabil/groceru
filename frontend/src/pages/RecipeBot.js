import React, { useState } from 'react';
import {
    fetchRecipesFromBackend,
    toggleSaveRecipe,
    toggleFavoriteRecipe,
    saveRecipe,
} from '/src/api/recipe-API-calls';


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
    const [showDietOptions, setShowDietOptions] = useState(false);
    const [savedRecipes, setSavedRecipes] = useState({});
    const [favoriteRecipes, setFavoriteRecipes] = useState({});
    const [showModal, setShowModal] = useState(false);
    const [farewellMessage, setFarewellMessage] = useState('');

    //using to reset when user closes the chatbot
    const resetSession = () => {
        setDiet('');
        setAllergies([]);
        setCalorieRange('');
        setCuisineType('');
        setRecipes([]);
        setResponseMessage('');
        setShowAllergies(false);
        setShowCalorieRange(false);
        setShowCuisineType(false);
        setShowDietOptions(false);
        setSavedRecipes({});
        setFavoriteRecipes({});
        setFarewellMessage('');
    };

    const openChatbot = () => {
        setShowModal(true);
        resetSession();
        } 
        
    const closeChatbotWithMessage = () => {
        setShowModal(false);
        setFarewellMessage('Goodbye! Let us know if you need recipes later! 🍊');
    };
    
    const handleDietClick = (selectedDiet) => {
        setDiet(selectedDiet);
        setShowAllergies(true);
    };

    const handleAllergyClick = (selectedAllergy) => {
        setAllergies((prevAllergies) =>
            prevAllergies.includes(selectedAllergy)
                ? prevAllergies.filter((allergy) => allergy !== selectedAllergy)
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
            setResponseMessage('Please select a diet, calorie range, and cuisine type.');
            return;
        }

        const items = { diet, allergies, calorieRange, cuisineType };

        try {
            const data = await fetchRecipesFromBackend(items);
            if (Array.isArray(data.recipes)) {
                setRecipes(data.recipes);
                setResponseMessage(data.message || 'Recipes fetched successfully!');
            } else {
                setResponseMessage(data.message || 'Failed to fetch recipes.');
            }
        } catch (error) {
            console.error('Error submitting preferences:', error);
            setResponseMessage('There was an error submitting your preferences.');
        }
    };

    
    const handleSaveClick = async (index) => {
        if (!recipes[index]) {
            console.error('Recipe not found at index:', index);
            return;
        }

        const result = await toggleSaveRecipe(index, recipes);
        if (result.success) {
            setFavoriteRecipes((prev) => ({ ...prev, [index]: true }));
            setResponseMessage(result.message || 'Recipe saved successfully!');
        } else {
            setResponseMessage(result.message || 'Failed to save the recipe.');
        }
    };

    const handleFavoriteClick = async (index) => {
        if (!recipes[index]) {
            console.error('Recipe not found at index:', index);
            return;
        }

        const result = await toggleFavoriteRecipe(index, recipes);
        if (result.success) {
            setFavoriteRecipes((prev) => ({ ...prev, [index]: true }));
            setResponseMessage(result.message || 'Recipe favorited successfully!');
        } else {
            setResponseMessage(result.message || 'Failed to favorite the recipe.');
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
        <div className="chatbot-container">
            {/* Open Chatbot Button */}
            <div className="button-container">
                <button
                    onClick={openChatbot}
                    style={{ padding: '10px 20px', cursor: 'pointer' }}
                >
                    🍊 Welcome to RecipeBot!
                </button>

                {/* Close Button */}
                {showModal && (
                    <button
                    onClick={() => {
                        resetSession(); // reset when closing recipebot
                        setShowModal(false);
                    }}
                    style={{ padding: '5px 10px', cursor: 'pointer', float: 'right' }}
                    >
                        ❌
                    </button>
                )}
            </div>

            {/* Farewell Message */}
            {farewellMessage && <p style={{ marginTop: '10px', color: '#ff6347' }}>{farewellMessage}</p>}

            {/* Chatbot Modal */}
            {showModal && (
                <div className="scrollable-modal">
                    <p>How are you feeling today?</p>
                    <button onClick={() => setShowDietOptions(true)}>Hungry 😋</button>
                    <button onClick={closeChatbotWithMessage}>Not Hungry 🚫</button>

                    {showDietOptions && (
                        <>
                            <h3>Select Diet Preference🥗🍽️:</h3>
                            {['vegetarian', 'vegan', 'low-sugar', 'high-protein', 'high-fiber', 'alcohol-free', 'balanced', 'None'].map((option) => (
                                <div
                                    key={option}
                                    onClick={() => handleDietClick(option)}
                                    style={boxStyle(diet === option)}
                                >
                                    {option}
                                </div>
                            ))}
                        </>
                    )}

                    {showAllergies && (
                        <>
                            <h3>Allergies🤧:</h3>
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
                            <h3>Calorie Range🔥:</h3>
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
                            <h3>Cuisine Type🍴:</h3>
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
                    <h3>Response:</h3>
                    <p>{responseMessage}</p>

                    {/* Recipes Section */}
                    {recipes.length > 0 && (
                        <>
                            <h3>Generated Recipes:</h3>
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
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default RecipeBot;
