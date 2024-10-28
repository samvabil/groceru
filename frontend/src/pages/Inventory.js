import React, { useState, useEffect } from 'react';
import { getInventoryItems, addGroceryItem, deleteInventoryItem, updateGroceryItem, checkLoginStatus, updateItemInList } from '/src/api/grocery-API-calls'; // Assuming updateItemInList exists

const Inventory = () => {
  const [groceryItems, setGroceryItems] = useState([]);

  const [showAddRow, setShowAddRow] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showCheckboxes, setShowCheckboxes] = useState(false);
  const [anySelected, setAnySelected] = useState(false);

  const [newItem, setNewItem] = useState({ item_name: '', category: '', quantity: '', item_state: 'High' });
  const [editingItemId, setEditingItemId] = useState(null);
  const [editedItem, setEditedItem] = useState({ item_name: '', category: '', quantity: '', item_state: 'High' });
  const [errorMessage, setErrorMessage] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAvailability, setSelectedAvailability] = useState('All');
  const [selectedItems, setSelectedItems] = useState([]); // State for checkboxes
  const [firstName, setFirstName] = useState('');

  useEffect(() => {
    checkLoginStatus();
    const storedFirstName = localStorage.getItem('first_name');
        if (storedFirstName) {
            setFirstName(storedFirstName);
        }
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const data = await getInventoryItems(); 
      if (Array.isArray(data)) {
        setGroceryItems(data); 
      } else {
        setGroceryItems([]);
        console.error('Unexpected data format:', data);
      }
    } catch (error) {
      console.error('Error fetching items:', error);
      setGroceryItems([]);
    }
  };

  const handleCheckboxChange = (item_id) => {
    setSelectedItems((prevSelectedItems) => {
        const newSelectedItems = prevSelectedItems.includes(item_id)
            ? prevSelectedItems.filter(id => id !== item_id) // Remove the item if already selected
            : [...prevSelectedItems, item_id]; // Add the item if not selected

        // Check if any items are selected
        const isAnySelected = newSelectedItems.length > 0;
        setAnySelected(isAnySelected); // Update the visibility state

        return newSelectedItems; // Return the updated selection
    });
};
  
  const checkboxSubmit = async () => {
    console.log('Submit button clicked. Selected items:', selectedItems);
    try {
      if (selectedItems.length === 0) {
        setErrorMessage('❌ No items selected to update.');
        return;
      }
  
      console.log('Sending bulk update for items:', selectedItems);
      await updateItemInList(selectedItems, 1); // Call with the array and in_list = 1
  
      setErrorMessage('✅ Selected items have been updated to in_list = 1!');
      setSelectedItems([]); // Clear selected items after updating
      fetchItems(); // Refresh the list after updating
    } catch (error) {
      console.error('Error updating selected items:', error);
      setErrorMessage('❌ Oops! Something went wrong while updating the items.');
    }
  };
  
  
  const handleAddItem = async () => {
    const { item_name, category, quantity } = newItem;

    if (!item_name || !category || quantity === '' || quantity < 0) {
      setErrorMessage('🌟 All fields are required, and quantity must be a non-negative number! 🌟');
      return;
    }

    try {
      const addedItem = await addGroceryItem(newItem, false);
      setGroceryItems([...groceryItems, addedItem]);
      setNewItem({ item_name: '', category: '', quantity: '', item_state: 'Low' });
      setShowAddRow(false);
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
        fetchItems(); 
        setEditingItemId(null); 
        setErrorMessage('✅ Item updated successfully! ✅');
      }
    } catch (error) {
      console.error('Error updating item:', error);
      setErrorMessage('❌ Oops! Something went wrong while updating the item. ❌');
    }
  };

  const handleDeleteItem = async (item_id) => {
    try {
      await deleteInventoryItem(item_id);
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
      [field]: field === 'quantity' ? (value < 0 ? 0 : parseInt(value, 10)) : value
    }));
  };

  const handleEditedItemChange = (e, field) => {
    const { value } = e.target;
    setEditedItem((prevItem) => ({
      ...prevItem,
      [field]: field === 'quantity' ? (value < 0 ? 0 : parseInt(value, 10)) : value
    }));
  };

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  const handleAvailabilityChange = (event) => {
    setSelectedAvailability(event.target.value);
  };

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  const toggleCheckboxes = () => {
    setShowCheckboxes(!showCheckboxes);
  };

  const filteredItems = Array.isArray(groceryItems) ? groceryItems.filter(item => {
    const categoryMatch = selectedCategory === 'All' || item.category === selectedCategory;
    const availabilityMatch = selectedAvailability === 'All' || item.item_state === selectedAvailability;
    return categoryMatch && availabilityMatch;
  }) : [];

  return (
    <div className="inventory-container">
      <div className="inventory-welcome">
        <h1>Welcome to your current inventory, {firstName}!</h1>
        {errorMessage && <div className="error-message">{errorMessage}</div>}
      </div>

      {/* Filter Button */}
      <button onClick={toggleModal} className="filter-button">Filter</button>

      {/* Toggle Checkboxes Button */}
      <button onClick={toggleCheckboxes} className="toggle-checkboxes-button">
        {showCheckboxes} Add to Grocery List
      </button>


      {/* Filter Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div>
              <label htmlFor="category-select">Select Category:</label>
              <select id="category-select" value={selectedCategory} onChange={handleCategoryChange}>
                <option value="All">All</option>
                <option value="Produce">Produce</option>
                <option value="Dairy">Dairy</option>
                <option value="Grains">Grains</option>
                <option value="Frozen Foods">Frozen Foods</option>
              </select>
            </div>
            <div>
              <label htmlFor="availability-select">Select Availability:</label>
              <select id="availability-select" value={selectedAvailability} onChange={handleAvailabilityChange}>
                <option value="All">All</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="inventory-table">
        <table>
          <thead>
            <tr>
              {showCheckboxes && <th>Select</th>} {/* Conditional checkbox column */}
              <th>Name</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Stock</th>
              <th>Info</th>
              <th></th>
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
                       {showCheckboxes && (
                        <td>
                          <input
                           type="checkbox"
                           checked={selectedItems.includes(item.item_id)} // Reflects the checkbox state
                           onChange={() => handleCheckboxChange(item.item_id)} // Toggle checkbox on change
                         />
                        </td>
                      )}
                      <td>{item.item_name}</td>
                      <td>{item.category}</td>
                      <td>{item.quantity}</td>
                      <td>{item.item_state}</td>
                      <td>
                        <button onClick={() => alert('Dummy Button Clicked!')}>Dummy Button</button></td>
                      {/* Actions */}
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
                <td colSpan="6">No items found.</td>
              </tr>
            )}

            {/* Add New Item Row */}
            {/* <tr>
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
            </tr> */}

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
                  {/* Close Button */}
                <button onClick={() => setShowAddRow(false)} className="close-button">X</button>
              </td>
            </tr>
          ) : (
            <tr>
              <td colSpan="6">
                <button onClick={() => setShowAddRow(true)}>Add New Item</button>
              </td>
            </tr>
          )}
          </tbody>
        </table>
        {anySelected && (
          <button onClick={checkboxSubmit}>Submit Selected</button>
        )}
      </div>
    </div>
  );
};

export default Inventory;
