import React, { useState } from 'react';

const RecipeBot = () => {
    const [diet, setDiet] = useState('');
    const [allergies, setAllergies] = useState([]);
    const [calorieRange, setCalorieRange] = useState('');
    const [responseMessage, setResponseMessage] = useState('');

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

    const handleDietChange = (event) => setDiet(event.target.value);
    const handleAllergyChange = (event) => {
        const selectedAllergy = event.target.value;
        setAllergies(prevAllergies =>
            prevAllergies.includes(selectedAllergy)
                ? prevAllergies.filter(allergy => allergy !== selectedAllergy)
                : [...prevAllergies, selectedAllergy]
        );
    };
    const handleCalorieRangeChange = (event) => setCalorieRange(event.target.value);

    return (
        <div>
            <h2>Select Your Dietary Preferences</h2>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    submitPreferences();
                }}
            >
                <h3>Diet:</h3>
<label><input type="radio" name="diet" value="Vegetarian" onChange={handleDietChange} /> Vegetarian</label><br />
<label><input type="radio" name="diet" value="Vegan" onChange={handleDietChange} /> Vegan</label><br />
<label><input type="radio" name="diet" value="Low-Carb" onChange={handleDietChange} /> Low-Carb</label><br />
<label><input type="radio" name="diet" value="Low-Fat" onChange={handleDietChange} /> Low-Fat</label><br />
<label><input type="radio" name="diet" value="High-Protein" onChange={handleDietChange} /> High-Protein</label><br />
<label><input type="radio" name="diet" value="Alcohol-Free" onChange={handleDietChange} /> Alcohol-Free</label><br />
<label><input type="radio" name="diet" value="Keto" onChange={handleDietChange} /> Keto</label><br />
<label><input type="radio" name="diet" value="Balanced" onChange={handleDietChange} /> Balanced</label><br />

                <h3>Allergies:</h3>
<label><input type="checkbox" name="allergies" value="Dairy-Free" onChange={handleAllergyChange} /> Dairy-Free</label><br />
<label><input type="checkbox" name="allergies" value="Egg-Free" onChange={handleAllergyChange} /> Egg-Free</label><br />
<label><input type="checkbox" name="allergies" value="Fish-Free" onChange={handleAllergyChange} /> Fish-Free</label><br />
<label><input type="checkbox" name="allergies" value="Gluten-Free" onChange={handleAllergyChange} /> Gluten-Free</label><br />
<label><input type="checkbox" name="allergies" value="Lupine-Free" onChange={handleAllergyChange} /> Lupine-Free</label><br />


                <h3>Calorie Range:</h3>
<label><input type="radio" name="calorieRange" value="0-500" onChange={handleCalorieRangeChange} /> 0-500</label><br />
<label><input type="radio" name="calorieRange" value="500-1000" onChange={handleCalorieRangeChange} /> 500-1000</label><br />
<label><input type="radio" name="calorieRange" value="1000-1500" onChange={handleCalorieRangeChange} /> 1000-1500</label><br />
<label><input type="radio" name="calorieRange" value="1500+" onChange={handleCalorieRangeChange} /> 1500+</label><br />


                <button type="submit">Submit</button>
            </form>

            <h3>Response:</h3>
            <p>{responseMessage}</p>
        </div>
    );
};

export default RecipeBot;
