import React, { useEffect, useState } from 'react';
import GroceryForm from './GroceryForm';
import { getGroceryItems, addGroceryItem, deleteGroceryItem, transferGroceryToInventory } from '/src/api/grocery-API-calls';

const GroceryList = () => {
    const [firstName, setFirstName] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedLocation, setSelectedLocation] = useState('All');
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [groceryItems, setGroceryItems] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [inventoryErrorMessage, setInventoryErrorMessage] = useState('');

    const categories = ['All', 'Fresh Produce', 'Dairy and Eggs', 'Pantry Staples', 'Meat, Seafood, and Alternatives', 'Frozen Foods', 'Snacks and Beverages', 'Household and Miscellaneous'];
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
            setGroceryItems(items ? items.map(item => ({ ...item, selected: false })) : []);
        } catch (error) {
            setErrorMessage('❌ Failed to load items. Please try again later.');
        }
    };

    const handleDeleteItem = async (item_id) => {
        try {
            await deleteGroceryItem(item_id);
            setGroceryItems(prevItems => prevItems.filter(item => item.item_id !== item_id));
            setErrorMessage('✅ Item deleted successfully!');
        } catch (error) {
            setErrorMessage('❌ Error deleting item. Please try again.');
        }
    };

    const handleFormSubmit = (newItems) => {
        setGroceryItems(prevItems => [...prevItems, ...newItems]);
        setIsFormVisible(false);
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

    const handleCheckboxChange = (item_id) => {
        setGroceryItems(prevItems =>
            prevItems.map(item =>
                item.item_id === item_id ? { ...item, selected: !item.selected } : item
            )
        );
    };

    const filteredItems = groceryItems.filter(item => {
        const categoryMatch = selectedCategory === 'All' || item.category === selectedCategory;
        const locationMatch = selectedLocation === 'All' || item.location === selectedLocation;
        return categoryMatch && locationMatch;
    });

    const transferToInventory = async () => {
        const selectedItems = groceryItems.filter(item => item.selected);
    
        if (selectedItems.length === 0) {
            setErrorMessage('❌ No items selected to transfer to inventory.');
            return;
        }
    
        // Extract item IDs
        const itemIds = selectedItems.map(item => item.item_id);
    
        try {
            console.log("Selected item IDs to transfer:", itemIds);
    
            // Call backend API
            await transferGroceryToInventory(itemIds);
    
            // Remove transferred items from grocery list state and set `item_state` to "High"
            setGroceryItems(prevItems => 
                prevItems.filter(item => !item.selected)
            );
            setErrorMessage('✅ Items successfully transferred to inventory!');
        } catch (error) {
            console.error("Error transferring items to inventory:", error);
            setErrorMessage('❌ Failed to transfer items to inventory. Please try again.');
        }
    };            

    return (
        <div className="grocery-container">
            <h1 className="grocery-welcome">{firstName}'s Grocery List</h1>
            {errorMessage && <div className="error-message">{errorMessage}</div>}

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
                            <button onClick={toggleModal} className="close-modal">
                                Close
                            </button>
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
                                    <td colSpan="6">No items available for this filter.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {groceryItems.some(item => item.selected) && (
                <div className="grocery-add-submit">
                    <button onClick={transferToInventory} className="grocery-submit-button">
                        Submit Selected to Inventory
                    </button>
                </div>
            )}

            {isFormVisible && <GroceryForm onSubmit={handleFormSubmit} />}

            <button onClick={() => setIsFormVisible(!isFormVisible)} className="button">
                {isFormVisible ? 'Hide Form' : 'Add Item'}
                <img src="/images/plussign.png" alt="Add Icon" className="add-icon" />
            </button>
        </div>
    );
};

export default GroceryList;
