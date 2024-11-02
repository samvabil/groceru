import React, { useState } from 'react';
import { addGroceryItem } from '/src/api/grocery-API-calls';

const GroceryForm = ({ onSubmit }) => {
  const [groceryItems, setGroceryItems] = useState([]);
  const [newItem, setNewItem] = useState({ item_name: '', category: '', quantity: '' });
  const [errorMessage, setErrorMessage] = useState('');

  const handleNewItemChange = (e, field) => {
    const { value } = e.target;
    setNewItem((prevItem) => ({
      ...prevItem,
      [field]: value
    }));
  };

  const validateNewItem = () => {
    if (!newItem.item_name.trim() && !newItem.category.trim() && !newItem.quantity) {
        return "🌸 Oops! It looks like you forgot to add an item name, category, and quantity. Let's get everything ready! 🌟";
    }
    if (!newItem.item_name.trim() && !newItem.category.trim()) {
        return "📝 Please add an item name and select a category to keep things organized! 💖";
    }
    if (!newItem.item_name.trim() && (!newItem.quantity || parseInt(newItem.quantity) <= 0)) {
        return "🌼 An item name and a positive quantity will do the trick! Let’s add those. ✨";
    }
    if (!newItem.category.trim() && (!newItem.quantity || parseInt(newItem.quantity) <= 0)) {
        return "📦 Don’t forget a category and a positive quantity! Almost there! 😊";
    }
    if (!newItem.item_name.trim()) {
        return "🌷 Please give your item a name! Can’t wait to see what you’re adding! 🌱";
    }
    if (!newItem.category.trim()) {
        return "📂 Select a category to keep things tidy! 🌈";
    }
    if (!Number.isInteger(parseInt(newItem.quantity)) || parseInt(newItem.quantity) <= 0) {
        return "🔢 Please enter a positive quantity. Let’s keep it bright and organized! 🌞";
    }
    return null;
  };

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

    setGroceryItems([...groceryItems, newItemToAdd]);
    setNewItem({ item_name: '', category: '', quantity: '' });
    setErrorMessage('');
  };

  const handleSubmit = async () => {
    try {
      for (const item of groceryItems) {
        await addGroceryItem(item, true);
      }
      onSubmit(groceryItems); // Transfer items to GroceryList
      setGroceryItems([]); // Clear form items
      alert("Grocery items submitted successfully!");
    } catch (error) {
      console.error('Error submitting items:', error);
      alert("There was an error submitting your grocery items.");
    }
  };

  const handleDeleteItem = (item_id) => {
    setGroceryItems(groceryItems.filter(item => item.item_id !== item_id));
  };

  return (
    <div>
      <h2>Add Items to Your Grocery List</h2>
      {errorMessage && <div>{errorMessage}</div>}

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {groceryItems.length > 0 ? (
            groceryItems.map(item => (
              <tr key={item.item_id}>
                <td>{item.item_name}</td>
                <td>{item.category}</td>
                <td>{item.quantity}</td>
                <td>
                  <button onClick={() => handleDeleteItem(item.item_id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No items added yet!</td>
            </tr>
          )}
        </tbody>
      </table>

      <div>
        <input
          type="text"
          placeholder="Item Name"
          value={newItem.item_name}
          onChange={(e) => handleNewItemChange(e, 'item_name')}
        />
        <select
          value={newItem.category}
          onChange={(e) => handleNewItemChange(e, 'category')}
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
      </div>

      <div>
        <button onClick={handleAddItem}>Add to List</button>
        <button onClick={handleSubmit}>Submit Groceries</button>
      </div>
    </div>
  );
};

export default GroceryForm;