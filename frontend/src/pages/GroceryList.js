import React, { useState } from 'react';

const GroceryList = () => {
    //hard coded category 
    const categories = ['All', 'Produce', 'Dairy', 'Grains', 'Frozen Foods'];
    //selected category
    const [selectedCategory, setSelectedCategory] = useState('All');
    //state to track checked items
    const [checkedItems, setCheckedItems] = useState({});
    //handler for category selection
    const handleCategoryChange = (event) => {
        setSelectedCategory(event.target.value);
    };
    //placeholder for future data
    const groceryItems = [
        { name: 'Apples', category: 'Produce' },
        { name: 'Milk', category: 'Dairy' },
        { name: 'Bread', category: 'Grains' },
        { name: 'Frozen Peas', category: 'Frozen Foods' },
    ];

    //filtered grocery items based on selected category
    const filteredItems = selectedCategory === 'All'
        ? groceryItems
        : groceryItems.filter(item => item.category === selectedCategory);

    //handle checkbox change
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
            <h1>Welcome to your Grocery List 🛒!</h1>

            {/* Dropdown for selecting category */}
            <div className="category-selector">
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
            </div>
            {/* Displays filtered grocery items */}
            <div className="grocery-items">
                {filteredItems.length > 0 ? (
                    <div>
                        {filteredItems.map((item, index) => (
                            <div
                                key={index}
                                style={{
                                    marginBottom: '5px',
                                    // Strike-through when checked
                                    textDecoration: checkedItems[item.name] ? 'line-through' : 'none',
                                    // Gray out when checked
                                    color: checkedItems[item.name] ? 'gray' : 'black'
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
            </div>
            {/* Submit button - currently not functional */}
            <button className="submit-button" onClick={handleSubmit}>
                Done Shopping!
            </button>
        </div>
    );
};

export default GroceryList;

