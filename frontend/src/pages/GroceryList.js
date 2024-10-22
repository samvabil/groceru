import React, { useEffect, useState } from 'react';

const GroceryList = () => {
    // State to store the user's first name
    const [firstName, setFirstName] = useState('');

    // Fetch the user's first name from localStorage when the component mounts
    useEffect(() => {
        const storedFirstName = localStorage.getItem('firstName');
        if (storedFirstName) {
            setFirstName(storedFirstName);
        }
    }, []);

    // Categories
    const categories = ['All', 'Produce', 'Dairy', 'Grains', 'Frozen Foods'];
    
    // Selected category
    const [selectedCategory, setSelectedCategory] = useState('All');

    // State to track checked items
    const [checkedItems, setCheckedItems] = useState({});

    // Handler for category selection
    const handleCategoryChange = (event) => {
        setSelectedCategory(event.target.value);
    };

    // Placeholder for future data
    const groceryItems = [
        { name: 'Apples', category: 'Produce' },
        { name: 'Milk', category: 'Dairy' },
        { name: 'Bread', category: 'Grains' },
        { name: 'Frozen Peas', category: 'Frozen Foods' },
    ];

    // Filtered grocery items based on selected category
    const filteredItems = selectedCategory === 'All' 
        ? groceryItems 
        : groceryItems.filter(item => item.category === selectedCategory);

    // Handle checkbox change
    const handleCheckboxChange = (itemName) => {
        setCheckedItems((prev) => ({
            ...prev,
            [itemName]: !prev[itemName], // Toggle the checked state
        }));
    };

    // Dummy function for submit button (currently non-functional)
    const handleSubmit = (event) => {
        event.preventDefault();
        // Future logic to link to inventory file will go here
    };

    return (
        <div className="grocery-list-container">
            {/* Greeting message */}
            <h1>{firstName}'s Grocery List</h1>

            <h2>Grocery List</h2>

            {/* Dropdown for selecting category */}
            <label htmlFor="category-select">Select Category:</label>
            <select 
                id="category-select" 
                value={selectedCategory} 
                onChange={handleCategoryChange}
            >
                {categories.map(category => (
                    <option key={category} value={category}>
                        {category}
                    </option>
                ))}
            </select>

            {/* Displays filtered grocery items */}
            {filteredItems.length > 0 ? (
                <div>
                    {filteredItems.map((item, index) => (
                        <div 
                            key={index} 
                            style={{ 
                                marginBottom: '5px',
                                textDecoration: checkedItems[item.name] ? 'line-through' : 'none', // Strike-through when checked
                                color: checkedItems[item.name] ? 'gray' : 'black' // Gray out when checked
                            }}
                        >
                            <label>
                                <input
                                    type="checkbox"
                                    checked={!!checkedItems[item.name]} // Convert undefined to false
                                    onChange={() => handleCheckboxChange(item.name)}
                                />
                                {item.name}
                            </label>
                        </div>
                    ))}
                </div>
            ) : (
                <p>No items available for this category.</p>
            )}

            {/* Submit button - currently not functional */}
            <button onClick={handleSubmit} style={{ marginTop: '20px' }}>
                Submit
            </button>
        </div>
    );
};

export default GroceryList;


