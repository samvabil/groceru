import React, { useState } from 'react';
import GroceryForm from './GroceryForm';

const GroceryList = () => {
    const categories = ['All', 'Produce', 'Dairy', 'Grains', 'Frozen Foods'];
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [isFormVisible, setIsFormVisible] = useState(false);
    
    // Initialize with some test data
    const [groceryItems, setGroceryItems] = useState([
        { item_id: 1, item_name: 'Apple', category: 'Produce', quantity: 3 },
        { item_id: 2, item_name: 'Milk', category: 'Dairy', quantity: 1 },
        { item_id: 3, item_name: 'Bread', category: 'Grains', quantity: 2 }
    ]);

    const handleCategoryChange = (event) => {
        setSelectedCategory(event.target.value);
    };

    const filteredItems = selectedCategory === 'All' 
        ? groceryItems 
        : groceryItems.filter(item => item.category === selectedCategory);

    const incrementQuantity = (itemId) => {
        setGroceryItems(prevItems =>
            prevItems.map(item =>
                item.item_id === itemId
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    const decrementQuantity = (itemId) => {
        setGroceryItems(prevItems =>
            prevItems.map(item =>
                item.item_id === itemId && item.quantity > 0
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        );
    };

    const deleteItem = (itemId) => {
        setGroceryItems(prevItems =>
            prevItems.filter(item => item.item_id !== itemId)
        );
    };

    const toggleForm = () => {
        setIsFormVisible(!isFormVisible);
    };

    const handleFormSubmit = (newItem) => {
        console.log('New item submitted:', newItem); // Log the new item
        setGroceryItems((prevItems) => [...prevItems, newItem]);
        setIsFormVisible(false); // Hide the form after submission
    };

    return (
        <div className="grocery-list-container" style={{ padding: '20px', position: 'relative', height: '100vh' }}>
            <h1>Grocery List</h1>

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

            <table style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Item</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Category</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Quantity</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredItems.length > 0 ? (
                        filteredItems.map((item) => (
                            <tr key={item.item_id}>
                                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{item.item_name}</td>
                                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{item.category}</td>
                                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                                    <button onClick={() => decrementQuantity(item.item_id)}>-</button>
                                    {item.quantity}
                                    <button onClick={() => incrementQuantity(item.item_id)}>+</button>
                                </td>
                                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                                    <button onClick={() => deleteItem(item.item_id)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4" style={{ textAlign: 'center', padding: '8px' }}>No items available for this category.</td>
                        </tr>
                    )}
                </tbody>
            </table>

            {isFormVisible && (
                <GroceryForm onSubmit={handleFormSubmit} />
            )}

            <button 
                onClick={toggleForm} 
                style={{
                    position: 'absolute', 
                    bottom: '20px', 
                    right: '20px', 
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    padding: '10px 20px',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                }}
            >
                {isFormVisible ? 'Hide Form' : 'Add Item'}
            </button>
        </div>
    );
};

export default GroceryList;
