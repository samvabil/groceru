import React, { useState } from 'react';

const RecipeBot = () => {
    const [diet, setDiet] = useState('');
    const [allergies, setAllergies] = useState([]);
    const [calorieRange, setCalorieRange] = useState('');
    const [responseMessage, setResponseMessage] = useState('');

    // Submission function that sends all preferences at once
    const submitPreferences = async () => {
        if (!diet || !calorieRange) {
            setResponseMessage("Please select a diet and calorie range.");
            return;
        }

        try {
            const response = await fetch('/get_preferences', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ diet, allergies, calorieRange })
            });

            const result = await response.json();
            setResponseMessage(result.message || "Preferences submitted successfully!");
        } catch (error) {
            console.error('Error submitting preferences:', error);
            setResponseMessage("There was an error submitting your preferences.");
        }
    };

    const handleDietClick = (selectedDiet) => setDiet(selectedDiet);

    const handleAllergyClick = (selectedAllergy) => {
        setAllergies((prevAllergies) =>
            prevAllergies.includes(selectedAllergy)
                ? prevAllergies.filter(allergy => allergy !== selectedAllergy)
                : [...prevAllergies, selectedAllergy]
        );
    };

    const handleCalorieRangeClick = (selectedCalorieRange) => setCalorieRange(selectedCalorieRange);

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
            <h2>Select Your Dietary Preferences</h2>

            <h3>Diet:</h3>
            {['Vegetarian', 'Vegan', 'Low-Carb', 'Low-Fat', 'High-Protein', 'Alcohol-Free', 'Keto', 'Balanced'].map((option) => (
                <div
                    key={option}
                    onClick={() => handleDietClick(option)}
                    style={boxStyle(diet === option)}
                >
                    {option}
                </div>
            ))}

            <h3>Allergies:</h3>
            {['Dairy-Free', 'Egg-Free', 'Fish-Free', 'Gluten-Free', 'Lupine-Free'].map((option) => (
                <div
                    key={option}
                    onClick={() => handleAllergyClick(option)}
                    style={boxStyle(allergies.includes(option))}
                >
                    {option}
                </div>
            ))}

            <h3>Calorie Range:</h3>
            {['0-500', '500-1000', '1000-1500', '1500+'].map((option) => (
                <div
                    key={option}
                    onClick={() => handleCalorieRangeClick(option)}
                    style={boxStyle(calorieRange === option)}
                >
                    {option}
                </div>
            ))}

            <button onClick={submitPreferences} style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer' }}>
                Submit
            </button>

            <h3>Response:</h3>
            <p>{responseMessage}</p>
        </div>
    );
};

export default RecipeBot;
