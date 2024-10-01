import React, { useState } from 'react';

const Inventory = () => {
    const [groceryItems, setGroceryItems] = useState([]);
  
    const locationOptions = ['Pantry', 'Freezer', 'Fridge'];
    const useOptions = ['High', 'Medium', 'Low'];
    const groceryListOptions = ['Might need soon', 'Stocked', 'Might not repurchase'];
    const initialItemState = { name: '', location: 'Pantry', meals: '', use: 'High', groceryList: 'Stocked' };
    const [newItem, setNewItem] = useState(initialItemState);
  
    const handleAddItem = () => {
      setGroceryItems([...groceryItems, newItem]);
      setNewItem(initialItemState);
    };
  
    const handleDeleteItem = (index) => {
      const updatedItems = groceryItems.filter((item, i) => i !== index);
      setGroceryItems(updatedItems);
    };
  
    const handleChange = (e, field) => {
      setNewItem({ ...newItem, [field]: e.target.value });
    };
  
    return (
      <div className="home-container">
        <h1>Pantry Inventory</h1>
        
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Location</th>
              <th>Meals</th>
              <th>Use</th>
              <th>Grocery List</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {groceryItems.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.location}</td>
                <td>{item.meals}</td>
                <td>{item.use}</td>
                <td>{item.groceryList}</td>
                <td>
                  <button onClick={() => handleDeleteItem(index)}>Delete</button>
                </td>
              </tr>
            ))}
            <tr>
              <td>
                <input
                  type="text"
                  value={newItem.name}
                  onChange={(e) => handleChange(e, 'name')}
                  placeholder="Grocery Item"
                />
              </td>
              <td>
                <select value={newItem.location} onChange={(e) => handleChange(e, 'location')}>
                  {locationOptions.map((loc, idx) => (
                    <option key={idx} value={loc}>{loc}</option>
                  ))}
                </select>
              </td>
              <td>
                <input
                  type="text"
                  value={newItem.meals}
                  onChange={(e) => handleChange(e, 'meals')}
                  placeholder="Meals"
                />
              </td>
              <td>
                <select value={newItem.use} onChange={(e) => handleChange(e, 'use')}>
                  {useOptions.map((use, idx) => (
                    <option key={idx} value={use}>{use}</option>
                  ))}
                </select>
              </td>
              <td>
                <select value={newItem.groceryList} onChange={(e) => handleChange(e, 'groceryList')}>
                  {groceryListOptions.map((gList, idx) => (
                    <option key={idx} value={gList}>{gList}</option>
                  ))}
                </select>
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
