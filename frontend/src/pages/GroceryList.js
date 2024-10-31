import React, { useEffect, useState } from 'react';
import GroceryForm from './GroceryForm';
import { getGroceryItems, addGroceryItem, deleteGroceryItem, updateGroceryItem } from '/src/api/grocery-API-calls';

const GroceryList = () => {
    const [firstName, setFirstName] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [groceryItems, setGroceryItems] = useState([]);
    const [editingItemId, setEditingItemId] = useState(null);
    const [editedItem, setEditedItem] = useState({ item_name: '', category: '', quantity: '' });
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        const storedFirstName = localStorage.getItem('first_name');
        if (storedFirstName) {
            setFirstName(storedFirstName);
        }
    }, []);

    useEffect(() => {
        fetchGroceries();
    }, []);

    const fetchGroceries = async () => {
        try {
            const items = await getGroceryItems();
            setGroceryItems(items || []);
        } catch (error) {
            console.error('Error fetching grocery items:', error);
            setErrorMessage('❌ Failed to load items. Please try again later.');
        }
    };

    const categories = ['All', 'Produce', 'Dairy', 'Grains', 'Frozen Foods'];

    const handleCategoryChange = (event) => {
        setSelectedCategory(event.target.value);
    };

    const filteredItems = selectedCategory === 'All' 
        ? groceryItems 
        : groceryItems.filter(item => item.category === selectedCategory);

    const handleEditItem = (item_id) => {
        setEditingItemId(item_id);
        const itemToEdit = groceryItems.find(item => item.item_id === item_id);
        if (itemToEdit) {
            setEditedItem({
                item_name: itemToEdit.item_name,
                category: itemToEdit.category,
                quantity: itemToEdit.quantity,
            });
        } else {
            setErrorMessage('❌ Error: Item not found.');
        }
    };

    const handleSaveEditedItem = async () => {
        const { quantity } = editedItem;

        if (quantity === '' || quantity < 0) {
            setErrorMessage('🌟 Quantity must be a non-negative number! 🌟');
            return;
        }

        try {
            const updatedItem = { ...editedItem, quantity: parseInt(quantity, 10) };
            await updateGroceryItem(editingItemId, updatedItem);
            setGroceryItems(prevItems =>
                prevItems.map(item => (item.item_id === editingItemId ? updatedItem : item))
            );
            setEditingItemId(null);
            setErrorMessage('✅ Item updated successfully!');
        } catch (error) {
            console.error('Error updating item:', error);
            setErrorMessage('❌ Oops! Something went wrong while updating the item.');
        }
    };

    const handleDeleteItem = async (item_id) => {
        try {
            await deleteGroceryItem(item_id);
            setGroceryItems(prevItems => prevItems.filter(item => item.item_id !== item_id));
            setErrorMessage('✅ Item deleted successfully!');
        } catch (error) {
            console.error('Error deleting item:', error);
            setErrorMessage('❌ Oops! Something went wrong while deleting the item.');
        }
    };

    const handleFormSubmit = async (newItem) => {
        // Validation for empty fields
        const { item_name, category, quantity } = newItem;
        if (!item_name || !category || quantity === '' || quantity < 0) {
            setErrorMessage('🌟 All fields are required, and quantity must be a non-negative number! 🌟');
            return;
        }

        try {
            const addedItem = await addGroceryItem(newItem, true);
            if (addedItem) {
                setGroceryItems(prevItems => [...prevItems, addedItem]);
                setIsFormVisible(false);
                setErrorMessage('✅ Item added successfully!');
            }
        } catch (error) {
            console.error('Error adding item:', error);
            setErrorMessage('❌ Oops! Something went wrong while adding the item.');
        }
    };

    const handleEditedItemChange = (e, field) => {
        const { value } = e.target;
        setEditedItem(prevItem => ({
            ...prevItem,
            [field]: field === 'quantity' ? (value < 0 ? 0 : parseInt(value, 10)) : value,
        }));
    };

    return (
        <div className="grocery-container">
            <h1 className="grocery-welcome">{firstName}'s Grocery List</h1>
            {errorMessage && <div className="error-message">{errorMessage}</div>}

            <div className="grocery-options-and-table">
                <div className="grocery-table-options">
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

                <div className="grocery-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Item</th>
                                <th>Category</th>
                                <th>Quantity</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredItems.length > 0 ? (
                                filteredItems.map((item) => (
                                    <tr key={item.item_id}>
                                        <td>{item.item_name}</td>
                                        <td>{item.category}</td>
                                        <td>
                                            {editingItemId === item.item_id ? (
                                                <input
                                                    type="number"
                                                    value={editedItem.quantity}
                                                    onChange={(e) => handleEditedItemChange(e, 'quantity')}
                                                />
                                            ) : (
                                                item.quantity
                                            )}
                                        </td>
                                        <td>
                                            {editingItemId === item.item_id ? (
                                                <button onClick={handleSaveEditedItem}>Save</button>
                                            ) : (
                                                <>
                                                    <button onClick={() => handleEditItem(item.item_id)}>Edit</button>
                                                    <button onClick={() => handleDeleteItem(item.item_id)}>Delete</button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4">No items available for this category.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {isFormVisible && (
                <GroceryForm onSubmit={handleFormSubmit} />
            )}

            <button onClick={() => setIsFormVisible(!isFormVisible)} className="button">
                {isFormVisible ? 'Hide Form' : 'Add Item'}
            </button>
        </div>
    );
};

export default GroceryList;
