import React, { useEffect, useState } from 'react';
import GroceryForm from './GroceryForm';
import { getGroceryItems, addGroceryItem, deleteGroceryItem } from '/src/api/grocery-API-calls';

const GroceryList = () => {
    const [firstName, setFirstName] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedLocation, setSelectedLocation] = useState('All');
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [groceryItems, setGroceryItems] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [inventoryErrorMessage, setInventoryErrorMessage] = useState('');

    const categories = ['All', 'Produce', 'Dairy', 'Grains', 'Frozen Foods'];
    const locations = ['All', 'Pantry', 'Fridge', 'Freezer'];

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
            console.log('Fetched items:', items); // Debugging: log the fetched items
            if (items && Array.isArray(items)) {
                setGroceryItems(items.map(item => ({ ...item, selected: false })));
            } else {
                setGroceryItems([]); // Fallback to an empty array if items are invalid
            }
        } catch (error) {
            console.error('Error fetching grocery items:', error);
            setErrorMessage('❌ Failed to load items. Please try again later.');
        }
    };

    const handleDeleteItem = async (item_id) => {
        try {
            await deleteGroceryItem(item_id);
            setGroceryItems(prevItems => prevItems.filter(item => item.item_id !== item_id));
            setErrorMessage('✅ Item deleted successfully!');
        } catch (error) {
            console.error('Error deleting item:', error);
            setErrorMessage('❌ Error deleting item. Please try again.');
        }
    };

    const handleFormSubmit = async (newItem) => {
        const { item_name, category, quantity, location } = newItem;
        if (!item_name || !category || quantity === '' || quantity < 0 || !location) {
            setErrorMessage('🌟 All fields are required, and quantity must be a non-negative number! 🌟');
            return;
        }

    const handleFormSubmit = (newItems) => {
        setGroceryItems(prevItems => [...prevItems, ...newItems.map(item => ({ ...item, selected: false }))]);
        // Keep the form open if you want to allow continuous editing, otherwise hide it
        setIsFormVisible(false);
    };

    // Function to handle "Submit to Inventory" button click
    const handleSubmitToInventory = () => {
        if (groceryItems.length === 0) {
            setInventoryErrorMessage('❌ No items in the grocery list to submit to inventory.');
        } else {
            setInventoryErrorMessage('');
            // Dummy action: You can add logic here to handle transferring items to the inventory
            alert('Items submitted to inventory!');
        }
    };

    const toggleModal = () => {
        setIsModalOpen(!isModalOpen);
    };

    const handleCategoryChange = (event) => {
        setSelectedCategory(event.target.value);
    };

    const handleLocationChange = (event) => {
        setSelectedLocation(event.target.value);
    };

    const filteredItems = groceryItems.filter(item => {
        const categoryMatch = selectedCategory === 'All' || item.category === selectedCategory;
        const locationMatch = selectedLocation === 'All' || item.location === selectedLocation;
        return categoryMatch && locationMatch;
    });

    return (
        <div className="grocery-container">
            <h1 className="grocery-welcome">{firstName}'s Grocery List</h1>
            {errorMessage && <div className="error-message">{errorMessage}</div>}
            {inventoryErrorMessage && <div className="error-message">{inventoryErrorMessage}</div>}

            <div className="grocery-options-and-table">
                <div className="grocery-table-options">
                    <button onClick={toggleModal} className="filter-button">
                        Filter
                        <img src="/images/filter.png" alt="Filter Icon" className="filter-icon" />
                    </button>
                </div>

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
                            <label htmlFor="location-select">Location</label>
                            <select 
                                id="location-select" 
                                value={selectedLocation} 
                                onChange={handleLocationChange}
                            >
                                {locations.map(location => (
                                    <option key={location} value={location}>
                                        {location}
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
                                <th>Select</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Quantity</th>
                                <th>Location</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredItems.length > 0 ? (
                                filteredItems.map((item) => (
                                    <tr key={item.item_id} style={{ backgroundColor: item.selected ? '#d3d3d3' : 'white' }}>
                                        <td>
                                            <input
                                                type="checkbox"
                                                checked={item.selected}
                                                onChange={() => handleCheckboxChange(item.item_id)}
                                            />
                                        </td>
                                        <td>{item.item_name}</td>
                                        <td>{item.category}</td>
                                        <td>{item.quantity}</td>
                                        <td>{item.location}</td>
                                        <td>
                                            <div className="action-buttons">
                                                <button onClick={() => handleDeleteItem(item.item_id)}>Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5">No items available for this filter.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* GroceryForm - Always Visible */}
            <GroceryForm onSubmit={handleFormSubmit} />

            {/* Add Item Button - Always Visible to Toggle the Form */}
            <button onClick={() => setIsFormVisible(!isFormVisible)} className="button">
                {isFormVisible ? 'Hide Form' : 'Add Item'}
                <img src="/images/plussign.png" alt="Add Icon" className="add-icon" />
            </button>

            {/* Submit to Inventory Button - Only Visible When Items Exist */}
            {groceryItems.length > 0 && (
                <button onClick={handleSubmitToInventory} className="button">
                    Submit to Inventory
                </button>
            )}
        </div>
    );
};

export default GroceryList;