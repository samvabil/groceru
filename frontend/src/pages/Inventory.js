import React, { useState, useEffect } from 'react';
import { getInventoryItems, addGroceryItem, deleteGroceryItem, updateGroceryItem, checkLoginStatus } from '/src/api/grocery-API-calls';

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
      const data = await getInventoryItems(); 
      setGroceryItems(data);
    } catch (error) {
      console.error('Error fetching items:', error);
    }
  };

  const handleAddItem = async () => {
    try {
      // Add new item and ensure `in_list = 0` by passing `false` for fromGroceryPage
      const addedItem = await addGroceryItem(newItem, false); // Set `false` here for Inventory
      
      setGroceryItems([...groceryItems, addedItem]); // Update the local state with the new item
      setNewItem({ item_name: '', category: '', quantity: 1 }); // Reset form fields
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
      <h1>Pantry Inventory</h1>
      <div className="inventory-table">
        {/* Table to display items */}
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Ensure groceryItems is defined and not empty */}
            {groceryItems && groceryItems.length > 0 ? (
              groceryItems.map(item => (
                <tr key={item.item_id}>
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
                        <button onClick={handleSaveEditedItem}>Save</button>
                        <button onClick={() => setEditingItemId(null)}>Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{item.item_name}</td>
                      <td>{item.category}</td>
                      <td>{item.quantity}</td>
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
                <td colSpan="4">No items found.</td>
              </tr>
            )}
    
            {/* Add new item row */}
            <tr>
              <td>
                <input
                  type="text"
                  value={newItem.item_name}
                  onChange={(e) => handleNewItemChange(e, 'item_name')}
                  placeholder="Item name"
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