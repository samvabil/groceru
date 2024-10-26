import React, { useEffect, useState } from 'react';
import GroceryForm from './GroceryForm';
import { getGroceryItems, addGroceryItem, deleteGroceryItem } from '/src/api/grocery-API-calls';
 



const GroceryList = () => {
    // State to store the user's first name
    const [firstName, setFirstName] = useState('');

    // Fetch the user's first name from localStorage when the component mounts
    useEffect(() => {
        const storedFirstName = localStorage.getItem('first_name');
        if (storedFirstName) {
            setFirstName(storedFirstName);
        }
    }, []);

    // Categories
    const categories = ['All', 'Produce', 'Dairy', 'Grains', 'Frozen Foods'];
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [groceryItems, setGroceryItems] = useState([]);

    useEffect(() => {
        const fetchGroceries = async () => {
            const items = await getGroceryItems();
            setGroceryItems(items || []);
        };
        fetchGroceries();
    }, []);

    const handleCategoryChange = (event) => {
        setSelectedCategory(event.target.value);
    };

    const filteredItems = selectedCategory === 'All' 
        ? groceryItems 
        : groceryItems.filter(item => item.category === selectedCategory);

    const incrementQuantity = async (itemId) => {
        const itemToUpdate = groceryItems.find(item => item.item_id === itemId);
        if (itemToUpdate) {
            const updatedItem = { ...itemToUpdate, quantity: itemToUpdate.quantity + 1 };
            setGroceryItems(prevItems => prevItems.map(item => item.item_id === itemId ? updatedItem : item));
        }
    };

    const decrementQuantity = async (itemId) => {
        const itemToUpdate = groceryItems.find(item => item.item_id === itemId);
        if (itemToUpdate && itemToUpdate.quantity > 0) {
            const updatedItem = { ...itemToUpdate, quantity: itemToUpdate.quantity - 1 };
            setGroceryItems(prevItems => prevItems.map(item => item.item_id === itemId ? updatedItem : item));
        }
    };

    const deleteItem = async (itemId) => {
        const confirmed = window.confirm('Are you sure you want to delete this item?');
        if (confirmed) {
            await deleteGroceryItem(itemId);
            setGroceryItems(prevItems => prevItems.filter(item => item.item_id !== itemId));
        }
    };

    const toggleForm = () => {
        setIsFormVisible(!isFormVisible);
    };

    const handleFormSubmit = async (newItem) => {
        const addedItem = await addGroceryItem(newItem, true);  // Grocery items pass `true`

        if (addedItem) {
            setGroceryItems(prevItems => [...prevItems, addedItem]);
        }
        setIsFormVisible(false);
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
                    padding: ' 5px 10px ',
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
