import React, { useState, useEffect } from 'react';
import { getGroceries, addGroceryItem, deleteGroceryItem, updateGroceryItem, checkLoginStatus } from '/src/api/grocery-API-calls';

const Inventory = () => {
  const [groceryItems, setGroceryItems] = useState([]); 
  const [newItem, setNewItem] = useState({ item_name: '', category: '', quantity: 1 }); 
  const [editingItemId, setEditingItemId] = useState(null); 
  const [editedItem, setEditedItem] = useState({ item_name: '', category: '', quantity: 1 }); 
  useEffect(() => {
    checkLoginStatus();
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const data = await getGroceries(); 
      setGroceryItems(data);
    } catch (error) {
      console.error('Error fetching items:', error);
    }
  };

  const handleAddItem = async () => {
    try {
      const addedItem = await addGroceryItem(newItem); 
      setGroceryItems([...groceryItems, addedItem]); 
      setNewItem({ item_name: '', category: '', quantity: 1 });  
    } catch (error) {
      console.error('Error adding item:', error);
    }
  };

  const handleEditItem = (item_id) => {
    setEditingItemId(item_id);
    const itemToEdit = groceryItems.find(item => item.item_id === item_id);
    setEditedItem({ item_name: itemToEdit.item_name, category: itemToEdit.category, quantity: itemToEdit.quantity });
  };

  const handleSaveEditedItem = async () => {
    const updatedItem = {
      item_name: editedItem.item_name,
      category: editedItem.category,
      quantity: editedItem.quantity,
    };
  
    const response = await updateGroceryItem(editingItemId, updatedItem);
    
    if (response) {
      // Update the state or UI as needed
      console.log('Item updated successfully:', response);
    }
  };

  const handleDeleteItem = async (item_id) => {
    try {
      await deleteGroceryItem(item_id);  
      setGroceryItems(groceryItems.filter(item => item.item_id !== item_id)); 
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const handleNewItemChange = (e, field) => {
    const { value } = e.target;
    setNewItem((prevItem) => ({
        ...prevItem,
        [field]: field === 'quantity' ? parseInt(value, 10) : value // Convert quantity to integer
    }));
  };

  const handleEditedItemChange = (e, field) => {
    const { value } = e.target;
    setEditedItem((prevItem) => ({
      ...prevItem,
      [field]: field === 'quantity' ? parseInt(value, 10) : value // Convert quantity to integer
    }));
  };

  return (
    <div className="inventory-container">
    {/* Background Bubble (Inventory Table) */}
    <div className="inventory-background"></div>
    {/* Welcome Message */}
    <div className="welcome-bubble">
      <h1>Welcome to your inventory!</h1>
    </div>
    {/* Inventory Table (CSS Grid Layout) */}
    <div className="inventory-table">
      <div className="inventory-row inventory-header-row">
        <div className="inventory-cell">Item Name</div>
        <div className="inventory-cell">Quantity</div>
        <div className="inventory-cell">Category</div>
      </div>
      {/* Display existing items */}
      {groceryItems && groceryItems.length > 0 ? (
        groceryItems.map((item, index) => (
          <div
            key={item.item_id}
            // Alternating row colors
            className={`inventory-row ${index % 2 === 0 ? 'even-row' : 'odd-row'}`} 
          >
            {editingItemId === item.item_id ? (
              <>
                <div className="inventory-cell">
                  <input
                    type="text"
                    value={editedItem.item_name}
                    onChange={(e) => handleEditedItemChange(e, 'item_name')}
                  />
                </div>
                <div className="inventory-cell">
                  <input
                    type="number"
                    value={editedItem.quantity}
                    onChange={(e) => handleEditedItemChange(e, 'quantity')}
                  />
                </div>
                <div className="inventory-cell">
                  <input
                    type="text"
                    value={editedItem.category}
                    onChange={(e) => handleEditedItemChange(e, 'category')}
                  />
                </div>
                <div className="inventory-cell">
                  <button onClick={handleSaveEditedItem}>Save</button>
                  <button onClick={() => setEditingItemId(null)}>Cancel</button>
                </div>
              </>
            ) : (
              <>
                <div className="inventory-cell">{item.item_name}</div>
                <div className="inventory-cell">{item.quantity}</div>
                <div className="inventory-cell">{item.category}</div>
                <div className="inventory-cell">
                  <button onClick={() => {
                    setEditingItemId(item.item_id);
                    setEditedItem(item);  // Prepopulate the edit form with the current item's data
                  }}>Edit</button>
                </div>
              </>
            )}
          </div>
        ))
      ) : (
        <div className="no-items">No items in your inventory yet!</div>
      )}
    </div>

    {/* Add Item Form and Button */}
    <div className="inventory-form">
      <input type="text" placeholder="Item Name" value={newItem.item_name} onChange={(e) => handleNewItemChange(e, 'item_name')} />
      <input type="number" placeholder="Quantity" value={newItem.quantity} onChange={(e) => handleNewItemChange(e, 'quantity')} />
      <input type="text" placeholder="Category" value={newItem.category} onChange={(e) => handleNewItemChange(e, 'category')} />
      <button onClick={handleAddItem}>Add Item</button>
    </div>
  </div>
);
};

export default Inventory;
