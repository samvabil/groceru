import React, { useState } from 'react';
import GroceryForm from './GroceryForm';

const GroceryList = () => {
    const [isFormVisible, setIsFormVisible] = useState(false); // State to control form visibility
    const [groceryItems, setGroceryItems] = useState([]); // State to store grocery items

    // Toggle the visibility of the form
    const toggleForm = () => {
        setIsFormVisible(!isFormVisible);
    };

    // Handle form submission from GroceryForm
    const handleFormSubmit = (items) => {
        setGroceryItems(items); // Update grocery items state
        setIsFormVisible(false); // Hide the form
    };

    return (
        <div className="grocery-list-container" style={{ padding: '20px', position: 'relative', height: '100vh' }}>
            <h1>Grocery List</h1>
            <p>Grocery Items</p>
            <ul>
                {groceryItems.length > 0 ? (
                    groceryItems.map(item => (
                        <li key={item.item_id}>
                            {item.item_name} - {item.category} - {item.quantity}
                        </li>
                    ))
                ) : (
                    <li>No items found.</li>
                )}
            </ul>

            {/* Expandable form view */}
            {isFormVisible && (
                <GroceryForm onSubmit={handleFormSubmit} />
            )}

            {/* Button to toggle the form visibility, positioned at bottom right */}
            <button 
                onClick={toggleForm} 
                style={{
                    position: 'absolute', 
                    bottom: '20px', 
                    right: '20px', 
                    backgroundColor: '#4CAF50', // Green background
                    color: 'white', // White text
                    padding: '10px 20px', // Padding for button
                    border: 'none', // No border
                    borderRadius: '5px', // Rounded corners
                    cursor: 'pointer', // Pointer cursor on hover
                }}
            >
                {isFormVisible ? 'Hide Form' : 'Add Item'}
            </button>
        </div>
    );
};

export default GroceryList;
