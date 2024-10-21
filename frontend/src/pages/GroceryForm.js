import React, { useState } from 'react';

const GroceryForm = ({ onSubmit }) => {
  const [groceryItems, setGroceryItems] = useState([]); // State to store grocery items
  const [newItem, setNewItem] = useState({ item_name: '', category: '', quantity: '' });
  const [errorMessage, setErrorMessage] = useState('');

  // Handle changes in the new item input fields
  const handleNewItemChange = (e, field) => {
    const { value } = e.target;
    setNewItem((prevItem) => ({
      ...prevItem,
      [field]: value
    }));
  };

  // Validate the new item input
  const validateNewItem = () => {
    if (!newItem.item_name.trim() && !newItem.category.trim() && !newItem.quantity) {
      return "🌈 Oh no! It seems like you forgot to add the item name, category, and quantity. Let’s get started! ✨";
    }
    if (!newItem.item_name.trim() && !newItem.category.trim()) {
      return "💖 Oops! Please enter both the item name and category. We can't wait to see what you're adding! 🎉";
    }
    if (!newItem.item_name.trim() && !newItem.quantity) {
      return "🌼 We need an item name and a positive quantity to add this. Let's fill those out! 😊";
    }
    if (!newItem.category.trim() && !newItem.quantity) {
      return "🍎 Hey there! It looks like we need a category and a positive quantity for your item. Can you help us out? 💕";
    }
    if (!newItem.item_name.trim()) {
      return "🌼 Oops! Please enter an item name. We can't wait to see what you add! 😊";
    }
    if (!newItem.category.trim()) {
      return "🍎 Hey there! Please share a category for your item. It helps us organize! 📦";
    }
    if (!Number.isInteger(parseInt(newItem.quantity)) || parseInt(newItem.quantity) <= 0) {
      return "🌟 Please enter a positive quantity. Let's keep it cheerful! 🥳";
    }
    
    return null;
  };

  // Add new item to the grocery list
  const handleAddItem = () => {
    const error = validateNewItem();
    if (error) {
      setErrorMessage(error);
      return;
    }

    const newItemToAdd = {
      ...newItem,
      item_id: groceryItems.length + 1,
      quantity: parseInt(newItem.quantity),
    };

    setGroceryItems((prevItems) => [...prevItems, newItemToAdd]);
    setNewItem({ item_name: '', category: '', quantity: '' });
    setErrorMessage('');
  };

  // Delete item from the grocery list
  const handleDeleteItem = (itemId) => {
    setGroceryItems(groceryItems.filter(item => item.item_id !== itemId));
  };

  // Increase item quantity
  const handleIncreaseQuantity = (itemId) => {
    setGroceryItems(groceryItems.map(item => 
      item.item_id === itemId ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  // Decrease item quantity
  const handleDecreaseQuantity = (itemId) => {
    setGroceryItems(groceryItems.map(item => 
      item.item_id === itemId ? { ...item, quantity: Math.max(item.quantity - 1, 0) } : item
    ));
  };

  // Handle form submission
  const handleSubmit = () => {
    onSubmit(groceryItems); // Pass items to parent component
    setGroceryItems([]); // Clear items
  };

  return (
    <div className="grocery-form-container" style={{ position: 'absolute', bottom: '20px', right: '20px', backgroundColor: '#fff', padding: '20px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)' }}>
      <h1> Add items to your List</h1>
      {errorMessage && <div className="error-message" style={{ color: 'red' }}>{errorMessage}</div>}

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
          {groceryItems.length > 0 ? (
            groceryItems.map(item => (
              <tr key={item.item_id}>
                <td>{item.item_name}</td>
                <td>{item.category}</td>
                <td>
  <button onClick={() => handleDecreaseQuantity(item.item_id)}>-</button>
  <span style={{ margin: '0 10px' }}>{item.quantity}</span>
  <button onClick={() => handleIncreaseQuantity(item.item_id)}>+</button>
</td>

                <td>
                  <button onClick={() => handleDeleteItem(item.item_id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No items in the list.</td>
            </tr>
          )}

          {/* Input row for adding new items */}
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

      {/* Submit Button at the bottom */}
      <button onClick={handleSubmit} style={{ marginTop: '10px' }}>Submit</button>
    </div>
  );
};

export default GroceryForm;
