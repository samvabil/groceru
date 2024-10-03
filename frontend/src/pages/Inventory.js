import React, { useState, useEffect } from 'react';

const Inventory = () => {
  const [groceryItems, setGroceryItems] = useState([]); 
  const [newItem, setNewItem] = useState({ item_name: '', category: '', quantity: 1 }); 
  const [editingItemId, setEditingItemId] = useState(null); 
  const [editedItem, setEditedItem] = useState({ item_name: '', category: '', quantity: 1 }); 

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = () => {
    fetch('/items')
      .then(response => response.json())
      .then(data => setGroceryItems(data)) 
      .catch(error => console.error('Error fetching items:', error));
  };

  const handleAddItem = () => {
    fetch('/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem),
    })
      .then(response => response.json())
      .then(addedItem => {
        setGroceryItems([...groceryItems, addedItem]);
        setNewItem({ item_name: '', category: '', quantity: 1 });
      })
      .catch(error => console.error('Error adding item:', error));
  };

  const handleEditItem = (item_id) => {
    setEditingItemId(item_id);
    const itemToEdit = groceryItems.find(item => item.item_id === item_id);
    setEditedItem({ item_name: itemToEdit.item_name, category: itemToEdit.category, quantity: itemToEdit.quantity });
  };

  const handleSaveEditedItem = () => {
    fetch(`/items/${editingItemId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editedItem),
    })
      .then(response => response.json())
      .then(updatedItem => {
        setGroceryItems(groceryItems.map(item => item.item_id === editingItemId ? updatedItem : item));
        setEditingItemId(null);  // Reset edit mode
        setEditedItem({ item_name: '', category: '', quantity: 1 });
      })
      .catch(error => console.error('Error saving item:', error));
  };

  const handleDeleteItem = (item_id) => {
    fetch(`/items/${item_id}`, { method: 'DELETE' })
      .then(() => {
        setGroceryItems(groceryItems.filter(item => item.item_id !== item_id));
      })
      .catch(error => console.error('Error deleting item:', error));
  };

  const handleNewItemChange = (e, field) => {
    setNewItem({ ...newItem, [field]: e.target.value });
  };

  const handleEditedItemChange = (e, field) => {
    setEditedItem({ ...editedItem, [field]: e.target.value });
  };

  return (
    <div className="inventory-container">
      <h1>Pantry Inventory</h1>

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
          {groceryItems.map(item => (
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
          ))}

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
  );
};

export default Inventory;
