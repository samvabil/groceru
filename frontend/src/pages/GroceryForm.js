import React, { useState } from 'react';
import { addGroceryItem } from '/src/api/grocery-API-calls';

const GroceryForm = () => {
  const [groceryItems, setGroceryItems] = useState([]);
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

  // Add new item to the local state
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
      in_list: true // Set the in_list property to true
    };
    setGroceryItems([...groceryItems, newItemToAdd]);
    setNewItem({ item_name: '', category: '', quantity: '' });
    setErrorMessage('');
  };

  // Handle form submission to the API
  const handleSubmit = async () => {
    try {
      // Send each item to the grocery database via the API
      for (const item of groceryItems) {
        await addGroceryItem(item, true);
      }
      setGroceryItems([]); // Clear items after submission
      alert("Grocery items submitted successfully!");
    } catch (error) {
      console.error('Error submitting items:', error);
      alert("There was an error submitting your grocery items.");
    }
  };

  return (
    <div className="grocery-form-container" style={{ position: 'absolute', bottom: '20px', right: '20px', backgroundColor: '#fff', padding: '20px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)' }}>
      <h1>Grocery List</h1>
      {errorMessage && <div className="error-message">{errorMessage}</div>}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {groceryItems.length > 0 ? (
            groceryItems.map(item => (
              <tr key={item.item_id}>
                <td>{item.item_name}</td>
                <td>{item.category}</td>
                <td>{item.quantity}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No items added yet!</td>
            </tr>
          )}
        </tbody>
      </table>
      <input
        type="text"
        placeholder="Item Name"
        value={newItem.item_name}
        onChange={(e) => handleNewItemChange(e, 'item_name')}
      />
      <select
        value={newItem.category}
        onChange={(e)=> handleNewItemChange(e, 'category')}
      >
          <option value="">Select Category</option>
          <option value="Produce">Produce</option>
          <option value="Dairy">Dairy</option>
          <option value="Protein">Protein</option>
          <option value="Grains">Grains</option>
          <option value="Frozen Foods">Frozen Foods</option>
      </select>
      <input
        type="number"
        placeholder="Quantity"
        value={newItem.quantity}
        onChange={(e) => handleNewItemChange(e, 'quantity')}
      />
      <button onClick={handleAddItem}>Add Item</button>
      <button onClick={handleSubmit}>Submit Groceries</button>
    </div>
  );
};

export default GroceryForm;
