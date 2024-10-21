import React, { useState } from 'react';
import { addGroceryItem } from '/src/api/grocerylist-API-calls';

const GroceryForm = () => {
  const [groceryItems, setGroceryItems] = useState([]);
  const [newItem, setNewItem] = useState({ item_name: '', category: '', quantity: '' });
  const [errorMessage, setErrorMessage] = useState('');

  const handleNewItemChange = (e, field) => {
    setNewItem((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const validateNewItem = () => {
    const { item_name, category, quantity } = newItem;
    if (!item_name || !category || !quantity || quantity <= 0) {
      return "Please fill out all fields correctly!";
    }
    return null;
  };

  const handleAddItem = () => {
    const error = validateNewItem();
    if (error) {
      setErrorMessage(error);
      return;
    }

    setGroceryItems((prev) => [...prev, { ...newItem, quantity: parseInt(newItem.quantity) }]);
    setNewItem({ item_name: '', category: '', quantity: '' });
    setErrorMessage('');
  };

  const handleSubmit = async () => {
    try {
      await Promise.all(groceryItems.map(item => addGroceryItem(item)));
      setGroceryItems([]);
      alert("Grocery items submitted successfully!");
    } catch (error) {
      console.error('Error:', error);
      alert("Error submitting items.");
    }
  };

  return (
    <div className="grocery-form-container">
      <h1>Grocery List</h1>
      {errorMessage && <div className="error-message">{errorMessage}</div>}
      <table>
        <tbody>
          {groceryItems.length > 0 ? (
            groceryItems.map((item, index) => (
              <tr key={index}>
                <td>{item.item_name}</td>
                <td>{item.category}</td>
                <td>{item.quantity}</td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="3">No items added yet!</td></tr>
          )}
        </tbody>
      </table>
      <input type="text" placeholder="Item Name" value={newItem.item_name} onChange={(e) => handleNewItemChange(e, 'item_name')} />
      <input type="text" placeholder="Category" value={newItem.category} onChange={(e) => handleNewItemChange(e, 'category')} />
      <input type="number" placeholder="Quantity" value={newItem.quantity} onChange={(e) => handleNewItemChange(e, 'quantity')} />
      <button onClick={handleAddItem}>Add Item</button>
      <button onClick={handleSubmit}>Submit Groceries</button>
    </div>
  );
};

export default GroceryForm;

