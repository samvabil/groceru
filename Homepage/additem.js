import React, { useState } from 'react';

const GroceryForm = () => {
  // State management for form data
  const [groceryItem, setGroceryItem] = useState({
    name: '',
    quantity: '',
    category: '',
  });

  // Predefined categories
  const categories = [
    'Pantry Staples',
    'Fresh Produce',
    'Dairy',
    'Meat and Seafood',
    'Frozen Foods',
    'Beverages',
    'Household and Miscellaneous',
  ];

  // Handling input changes
  const handleChange = (e) => {
    setGroceryItem({
      ...groceryItem,
      [e.target.name]: e.target.value,
    });
  };

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Send data to the backend API
    const response = await fetch('/api/grocery', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(groceryItem),
    });

    if (response.ok) {
      console.log('Item added successfully');
      // Optionally, reset the form
      setGroceryItem({ name: '', quantity: '', category: '' });
    } else {
      console.log('Error adding item');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Item Name:</label>
        <input
          type="text"
          name="name"
          value={groceryItem.name}
          onChange={handleChange}
          placeholder="Enter item name"
          required
        />
      </div>
      <div>
        <label>Quantity:</label>
        <input
          type="number"
          name="quantity"
          value={groceryItem.quantity}
          onChange={handleChange}
          placeholder="Enter quantity"
          required
        />
      </div>
      <div>
        <label>Category:</label>
        <select
          name="category"
          value={groceryItem.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
      <button type="submit">Add Item</button>
    </form>
  );
};

export default GroceryForm;
