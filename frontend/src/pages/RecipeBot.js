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
    const [cuisineType, setCuisineType] = useState('');
    const [recipes, setRecipes] = useState([]);
    const [responseMessage, setResponseMessage] = useState('');
    const [showAllergies, setShowAllergies] = useState(false);
    const [showCuisineType, setShowCuisineType] = useState(false);
    const [showDietOptions, setShowDietOptions] = useState(false);
    const [savedRecipes, setSavedRecipes] = useState({});
    const [favoriteRecipes, setFavoriteRecipes] = useState({});
    const [showModal, setShowModal] = useState(false);
    const [farewellMessage, setFarewellMessage] = useState('');
    const [hoveredRecipe, setHoveredRecipe] = useState(null);

    const resetSession = () => {
        setDiet('');
        setAllergies([]);
        setCuisineType('');
        setRecipes([]);
        setResponseMessage('');
        setShowAllergies(false);
        setShowCuisineType(false);
        setShowDietOptions(false);
        setSavedRecipes({});
        setFavoriteRecipes({});
        setFarewellMessage('');
    };

    const openChatbot = () => {
        setShowModal(true);
        resetSession();
    };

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
        setShowCuisineType(true);
    };
   

    const handleCuisineTypeClick = (selectedCuisineType) => setCuisineType(selectedCuisineType);

    const submitPreferences = async () => {
        if (!diet || !cuisineType) {
            setResponseMessage('Please select a diet and cuisine type.');
            return;
        }

        const items = { diet, allergies, cuisineType };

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
            setSavedRecipes((prev) => ({ ...prev, [index]: true }));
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

    const handleMouseEnter = (index) => {
        setHoveredRecipe(index);
    };

    const handleMouseLeave = () => {
        setHoveredRecipe(null);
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
            <div className="button-container">
                <button
                    onClick={openChatbot}
                    style={{ padding: '10px 20px', cursor: 'pointer' }}
                >
                    🍊 Welcome to RecipeBot!
                </button>
                {showModal && (
                    <button
                        onClick={() => {
                            resetSession();
                            setShowModal(false);
                        }}
                        style={{ padding: '5px 10px', cursor: 'pointer', float: 'right' }}
                    >
                        ❌
                    </button>
                )}
            </div>

            {farewellMessage && <p style={{ marginTop: '10px', color: '#ff6347' }}>{farewellMessage}</p>}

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

                    {recipes.length > 0 && (
                        <ul>
                            {recipes.map((recipe, index) => (
                                <li
                                    key={index}
                                    onMouseEnter={() => handleMouseEnter(index)}
                                    onMouseLeave={handleMouseLeave}
                                    style={{ position: 'relative' }}
                                >
                                    <a href={recipe.link} target="_blank" rel="noopener noreferrer">
                                        {recipe.title}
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
                                    {hoveredRecipe === index && (
                                        <div
                                            style={{
                                                position: 'absolute',
                                                backgroundColor: '#f9f9f9',
                                                border: '1px solid #ccc',
                                                padding: '10px',
                                                zIndex: 1000,
                                                top: '20px',
                                                left: '5px',
                                                width: '100px',
                                                height: '200px',
                                            }}
                                        >
                                            <strong>{recipe.title}</strong>
                                            {recipe.image && (
                                                <img
                                                    src={recipe.image}
                                                    alt={recipe.title}
                                                    style={{ width: '100px', height: '100px', borderRadius: '8px' }}
                                                />
                                            )}
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}
        </div>
    );
};

export default RecipeBot;
