import React, { useState, useEffect } from 'react';

const Recipes = () => {    
    const [firstName, setFirstName] = useState('');

    // Fetch the user's first name from localStorage when the component mounts
    useEffect(() => {
        const storedFirstName = localStorage.getItem('first_name');
        if (storedFirstName) {
            setFirstName(storedFirstName);
        }
    }, []);

    return (
        <div className="recipes-container">
            <h1>{firstName}'s Recipe Journal</h1>
        </div>
    );
};

export default Recipes;