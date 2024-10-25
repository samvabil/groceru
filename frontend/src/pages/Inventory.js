import React, { useState, useEffect } from 'react';
import { getInventoryItems, addGroceryItem, deleteGroceryItem, updateGroceryItem, checkLoginStatus } from '/src/api/grocery-API-calls';

const Inventory = () => {
  const [groceryItems, setGroceryItems] = useState([]);
  const [newItem, setNewItem] = useState({ item_name: '', category: '', quantity: '', item_state: 'Low' });
  const [editingItemId, setEditingItemId] = useState(null);
  const [editedItem, setEditedItem] = useState({ item_name: '', category: '', quantity: '', item_state: 'Low' });
  const [errorMessage, setErrorMessage] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All'); // State for selected category
  const [selectedAvailability, setSelectedAvailability] = useState('All'); // State for selected availability

  useEffect(() => {
    checkLoginStatus();
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const data = await getInventoryItems(); 
      if (Array.isArray(data)) {
        setGroceryItems(data); // Set the items only if data is a valid array
      } else {
        setGroceryItems([]); // If data is not an array, set it as an empty array
        console.error('Unexpected data format:', data);
      }
    } catch (error) {
      console.error('Error fetching items:', error);
      setGroceryItems([]); // Ensure groceryItems is an empty array if there's an error
    }
  };
  
  const handleAddItem = async () => {
    const { item_name, category, quantity } = newItem;

    // Validation
    if (!item_name || !category || quantity === '' || quantity < 0) {
      setErrorMessage('🌟 All fields are required, and quantity must be a non-negative number! 🌟');
      return;
    }

    try {
      // Add new item and ensure `in_list = 0` by passing `false` for fromGroceryPage
      const addedItem = await addGroceryItem(newItem, false); // Set `false` here for Inventory
      
      setGroceryItems([...groceryItems, addedItem]); // Update the local state with the new item
      setNewItem({ item_name: '', category: '', quantity:  '', item_state: 'Low' });
    
    } catch (error) {
      console.error('Error adding item:', error);
      setErrorMessage('❌ Oops! Something went wrong while adding the item. ❌');
    }
  };
  
  
  
  const handleEditItem = (item_id) => {
    setEditingItemId(item_id);
    const itemToEdit = groceryItems.find(item => item.item_id === item_id);
    if (itemToEdit) {
      setEditedItem({ 
        item_name: itemToEdit.item_name, 
        category: itemToEdit.category, 
        quantity: itemToEdit.quantity, 
        item_state: itemToEdit.item_state 
      });
    } else {
      console.error('Error: Item not found');
      setErrorMessage('❌ Error: Item not found. ❌');
    }
  };

  const handleSaveEditedItem = async () => {
    const { item_name, category, quantity } = editedItem;

    // Validation
    if (!item_name || !category || quantity === '' || quantity < 0) {
      setErrorMessage('🌟 All fields are required, and quantity must be a non-negative number! 🌟');
      return;
    }

    const updatedItem = {
      item_name,
      category,
      quantity: parseInt(quantity, 10),
      item_state: editedItem.item_state,
    };

    try {
      const response = await updateGroceryItem(editingItemId, updatedItem);
      if (response) {
        console.log('Item updated successfully:', response);
        fetchItems(); // Refresh the list after updating
        setEditingItemId(null); // Clear editing state
        setErrorMessage('✅ Item updated successfully! ✅');
      }
    } catch (error) {
      console.error('Error updating item:', error);
      setErrorMessage('❌ Oops! Something went wrong while updating the item. ❌');
    }
  };

  const handleDeleteItem = async (item_id) => {
    try {
      await deleteGroceryItem(item_id);
      setGroceryItems(groceryItems.filter(item => item.item_id !== item_id));
      setErrorMessage('✅ Item deleted successfully! ✅');
    } catch (error) {
      console.error('Error deleting item:', error);
      setErrorMessage('❌ Oops! Something went wrong while deleting the item. ❌');
    }
  };

  const handleNewItemChange = (e, field) => {
    const { value } = e.target;
    setNewItem((prevItem) => ({
      ...prevItem,
      [field]: field === 'quantity' ? (value < 0 ? 0 : parseInt(value, 10)) : value // Prevent negative quantity
    }));
  };

  const handleEditedItemChange = (e, field) => {
    const { value } = e.target;
    setEditedItem((prevItem) => ({
      ...prevItem,
      [field]: field === 'quantity' ? (value < 0 ? 0 : parseInt(value, 10)) : value // Prevent negative quantity
    }));
  };

  // Handle category change
  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  // Handle availability change
  const handleAvailabilityChange = (event) => {
    setSelectedAvailability(event.target.value);
  };

  // Filtered grocery items based on selected category and availability
const filteredItems = Array.isArray(groceryItems) ? groceryItems.filter(item => {
  const categoryMatch = selectedCategory === 'All' || item.category === selectedCategory;
  const availabilityMatch = selectedAvailability === 'All' || item.item_state === selectedAvailability;
  return categoryMatch && availabilityMatch;
}) : [];


  return (
    <div className="inventory-container">
      <h1>Pantry Inventory</h1>
      {errorMessage && <div className="error-message">{errorMessage}</div>} {/* Display error messages */}

      {/* Dropdown for selecting category */}
      <label htmlFor="category-select">Select Category:</label>
      <select 
        id="category-select" 
        value={selectedCategory} 
        onChange={handleCategoryChange}
      >
        <option value="All">All</option>
        <option value="Produce">Produce</option>
        <option value="Dairy">Dairy</option>
        <option value="Grains">Grains</option>
        <option value="Frozen Foods">Frozen Foods</option>
      </select>

      {/* Dropdown for selecting availability */}
      <label htmlFor="availability-select">Select Availability:</label>
      <select 
        id="availability-select" 
        value={selectedAvailability} 
        onChange={handleAvailabilityChange}
      >
        <option value="All">All</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <div className="inventory-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Item State</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems && filteredItems.length > 0 ? (
              filteredItems.map(item => (
                <tr key={item.item_id || Math.random()}>
                  {editingItemId === item.item_id ? (
                    <>
                      <td>
                        <input
                          type="text"
                          value={editedItem.item_name}
                          onChange={(e) => handleEditedItemChange(e, 'item_name')}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={editedItem.category}
                          onChange={(e) => handleEditedItemChange(e, 'category')}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={editedItem.quantity}
                          onChange={(e) => handleEditedItemChange(e, 'quantity')}
                        />
                      </td>
                      <td>
                        <select
                          value={editedItem.item_state}
                          onChange={(e) => handleEditedItemChange(e, 'item_state')}
                        >
                          <option value="Low">Low</option>
                          <option value="Medium">Medium</option>
                          <option value="High">High</option>
                        </select>
                      </td>
                      <td>
                        <button onClick={handleSaveEditedItem}>Save</button>
                        <button onClick={() => setEditingItemId(null)}>Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{item.item_name}</td>
                      <td>{item.category}</td>
                      <td>{item.quantity}</td>
                      <td>{item.item_state}</td>
                      <td>
                        <button onClick={() => handleEditItem(item.item_id)}>Edit</button>
                        <button onClick={() => handleDeleteItem(item.item_id)}>Delete</button>
                      </td>
                    </>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No items found.</td>
              </tr>
            )}

            {/* Add New Item Row */}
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
                <input
                  type="text"
                  value={newItem.category}
                  onChange={(e) => handleNewItemChange(e, 'category')}
                  placeholder="Category"
                />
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
                <button onClick={handleAddItem}>Add Item</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inventory;
