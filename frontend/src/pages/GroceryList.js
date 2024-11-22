import React, { useEffect, useState } from 'react';
import GroceryForm from './GroceryForm';
import { getGroceryItems, addGroceryItem, deleteGroceryItem } from '/src/api/grocery-API-calls';
import { categorizeItem, locateItem } from '/src/api/openai-api-calls.js';


const GroceryList = () => {
    const [firstName, setFirstName] = useState('');

    // const [isFormVisible, setIsFormVisible] = useState(false);
    const [showAddRow, setShowAddRow] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [groceryItems, setGroceryItems] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [inventoryErrorMessage, setInventoryErrorMessage] = useState('');

    const [editingItemId, setEditingItemId] = useState(null);
    const [editedItem, setEditedItem] = useState({ item_name: '', category: '', quantity: '', item_state: 'High', location: 'Pantry' });
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedLocation, setSelectedLocation] = useState('All');
    const [selectedAvailability, setSelectedAvailability] = useState('All');
    const [selectedItems, setSelectedItems] = useState([]); 

    const [newItem, setNewItem] = useState({ item_name: '', category: '', quantity: '', location: '' });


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

    const validateNewItem = () => {
        if (!newItem.item_name.trim() && !newItem.quantity ) {
          return "🌸 Oops! It looks like you forgot to add an item name or quantity!";
        }
        if (!newItem.item_name.trim()) {
          return "🌷 Please give your item a name!";
        }
        if (!Number.isInteger(parseInt(newItem.quantity)) || parseInt(newItem.quantity) <= 0) {
          return "🔢 Please enter a positive quantity.";
        }
        return null;
    };
    
    const handleAddItem = async () => {
        const error = validateNewItem();
        if (error) {
            setErrorMessage(error);
            return;
        }

        const category = await categorizeItem(newItem.item_name);
        const location = await locateItem(newItem.item_name);
        
        const newItemToAdd = {
            ...newItem,
            item_id: groceryItems.length + 1,
            category,
            quantity: parseInt(newItem.quantity),
            location,
        };

        const addedItem = await addGroceryItem(newItemToAdd, true);

        setGroceryItems([...groceryItems, addedItem]);
        setNewItem({ item_name: '', category: '', quantity: '', location: '' });
        setErrorMessage('');
    };

    const handleEditItem = (item_id) => {
        setEditingItemId(item_id);
        const itemToEdit = groceryItems.find(item => item.item_id === item_id);
        if (itemToEdit) {
          setEditedItem({
            item_name: itemToEdit.item_name,
            category: itemToEdit.category,
            quantity: itemToEdit.quantity,
            item_state: itemToEdit.item_state,
            location: itemToEdit.location
          });
        } else {
          console.error('Error: Item not found');
          setErrorWithTimer('❌ Error: Item not found. ❌');
        }
    };

    const handleSaveEditedItem = async () => {
        const { item_name, category, quantity, location } = editedItem;
    
        if (!item_name || !category || quantity === '' || quantity < 0 || !location) {
          setErrorWithTimer('🌟 All fields are required, and quantity must be a non-negative number! 🌟');
          return;
        }
    
        const updatedItem = {
          item_name,
          category,
          quantity: parseInt(quantity, 10),
          item_state: editedItem.item_state,
          location
        };
    
        try {
          const response = await updateGroceryItem(editingItemId, updatedItem);
          if (response) {
            console.log('Item updated successfully:', response);
            fetchItems(); 
            setEditingItemId(null); 
            setErrorWithTimer('✅ Item updated successfully! ✅');
          }
        } catch (error) {
          console.error('Error updating item:', error);
          setErrorWithTimer('❌ Oops! Something went wrong while updating the item. ❌');
        }
    };

    const handleAvailabilityChange = (event) => {
        setSelectedAvailability(event.target.value);
    };

    const handleCategoryChange = (event) => {
        setSelectedCategory(event.target.value);
    };


    const handleLocationChange = (event) => {
        setSelectedLocation(event.target.value);
    };

    const handleEditedItemChange = (e, field) => {
        const { value } = e.target;
        setEditedItem((prevItem) => ({
          ...prevItem,
          [field]: field === 'quantity' ? (value < 0 ? 0 : parseInt(value, 10)) : value
        }));
    };
    
    // const handleSubmit = async () => {
    //     // Check if no items have been added to the list before submitting
    //     if (groceryItems.length === 0) {
    //         setErrorMessage("⚠️ Please add items to the list before submitting.");
    //         return;
    //     }

    //     try {
    //         const newItems = await Promise.all(groceryItems.map(async (item) => {
    //         await addGroceryItem(item);
    //         return item;
    //         }));
    //         onSubmit(newItems); // Transfer items to GroceryList
    //         setGroceryItems([]); // Clear form items
    //         alert("Grocery items submitted successfully!");
    //     } catch (error) {
    //         console.error('Error submitting items:', error);
    //         alert("There was an error submitting your grocery items.");
    //     }
    // };

    // const handleFormSubmit = (newItems) => {
    //     setGroceryItems(prevItems => [...prevItems, ...newItems]);
    //     setIsFormVisible(false);
    // };
    const handleNewItemChange = (e, field) => {
        const { value } = e.target;
        setNewItem((prevItem) => ({
          ...prevItem,
          [field]: field === 'quantity' ? (value < 0 ? 0 : parseInt(value, 10)) : value
        }));
    };

    const toggleModal = () => {
        setIsModalOpen(!isModalOpen);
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


    return (
        <div className="grocery-container">
            <div className="grocery-welcome">
                <h1>{firstName}'s Grocery List</h1>
            </div>
            {errorMessage && <div className="error-message">{errorMessage}</div>}
            {inventoryErrorMessage && <div className="error-message">{inventoryErrorMessage}</div>}


            <div className="grocery-options-and-table">
                <div className="grocery-table-options">
                    <button onClick={toggleModal} className="filter-button">
                        Filter
                        <img src="/images/filter.png" alt="Filter Icon" className="filter" />
                    </button>
                    {/* <button onClick={() => setIsFormVisible(!isFormVisible)} className="button">
                         {isFormVisible ? 'Hide Form' : 'Add Items'}
                        <img src="/images/plussign.png" alt="Add Icon" className="pluss-sign" />
                    </button> */}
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
                                    <tr key={item.item_id}>
        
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
                                            <div className="inventory-actions">
                                                <button onClick={() => handleEditItem(item.item_id)}>Edit</button>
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
                            {/* Toggle the add row based on showAddRow state */}
                            {showAddRow ? (
                            <tr>
                                <td>
                                    <input
                                    type="text"
                                    value={newItem.item_name}
                                    onChange={(e) => handleNewItemChange(e, 'item_name')}
                                    placeholder="Item Name"
                                    />
                                </td>
                                <td>
                                    {/* where category would be */}
                                </td>
                                <td>
                                    <input
                                    type="number"
                                    value={newItem.quantity}
                                    onChange={(e) => handleNewItemChange(e, 'quantity')}
                                    placeholder="Quantity"
                                    />
                                </td>
                                <td>
                                    <select
                                    value={newItem.item_state}
                                    onChange={(e) => handleNewItemChange(e, 'item_state')}
                                    >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                    </select>
                                </td>
                                <td>
                                    {/* where location would be */}
                                </td>
                                <td>
                                    <button onClick={handleAddItem}>Add Item</button>
                                </td>
                                <td>
                                    {/* Close Add item Button */}
                                    <button onClick={() => setShowAddRow(false)} className="close-button">X</button>
                                    {/* </div> */}
                                </td>
                            </tr>
                            ) : (
                            <tr>
                                <td colSpan="7">
                                <div className="inventory-add-new-row">
                                    <button onClick={() => setShowAddRow(true)}>Add Items<img src="\images\plussign.png" className="pluss-sign"></img></button>
                                </div>
                                </td>
                            </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            {/* {isFormVisible && <GroceryForm onSubmit={handleFormSubmit} />} */}
        </div>
    );
};


export default GroceryList;
