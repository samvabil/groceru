import React, { useEffect, useState } from 'react';
import GroceryForm from './GroceryForm';
import { getGroceryItems, addGroceryItem, deleteGroceryItem, updateGroceryItem } from '/src/api/grocery-API-calls';

const GroceryList = () => {
    const [firstName, setFirstName] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false); // New state for modal visibility
    const [groceryItems, setGroceryItems] = useState([]);
    const [editingItemId, setEditingItemId] = useState(null);
    const [editedItem, setEditedItem] = useState({ item_name: '', category: '', quantity: '' });
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        const storedFirstName = localStorage.getItem('first_name');
        if (storedFirstName) {
            setFirstName(storedFirstName);
        }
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

    // Function to toggle the filter modal
    const toggleModal = () => {
        setIsModalOpen(!isModalOpen);
    };

    const handleCategoryChange = (event) => {
        setSelectedCategory(event.target.value);
        setIsModalOpen(false); // Close modal after selecting category
    };

    const filteredItems = selectedCategory === 'All' 
        ? groceryItems 
        : groceryItems.filter(item => item.category === selectedCategory);

    return (
        <div className="grocery-container">
            <h1 className="grocery-welcome">{firstName}'s Grocery List</h1>
            {errorMessage && <div className="error-message">{errorMessage}</div>}

            <div className="grocery-options-and-table">
                <div className="grocery-table-options">
                    {/* Filter Button */}
                    <button onClick={toggleModal} className="filter-button">
                        Filter by Category
                    </button>
                </div>

                {/* Filter Modal */}
                {isModalOpen && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <p>Filter by:</p>
                            <label htmlFor="category-select">Category</label>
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
                            <button onClick={toggleModal} className="close-modal">Close</button>
                        </div>
                    </div>
                )}

                <div className="grocery-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Quantity</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredItems.length > 0 ? (
                                filteredItems.map((item) => (
                                    <tr key={item.item_id}>
                                        <td>{item.item_name}</td>
                                        <td>{item.category}</td>
                                        <td>{item.quantity}</td>
                                        <td>
                                            <div className="action-buttons">
                                                <button onClick={() => handleEditItem(item.item_id)}>Edit</button>
                                                <button onClick={() => handleDeleteItem(item.item_id)}>Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3">No items available for this category.</td>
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
