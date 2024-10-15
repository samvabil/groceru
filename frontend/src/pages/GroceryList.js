import React, { useState } from 'react';

const GroceryList = () => {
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

    // This will later be used to retrieve grocery items from a store's API or database
    const groceryItems = []; // Placeholder for future data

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

    return (
        <div className="grocery-list-container">
            <h1>Grocery List</h1>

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
                        <div key={index} style={{ marginBottom: '5px' }}>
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
        </div>
    );
};

export default GroceryList;