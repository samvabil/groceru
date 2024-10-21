import React from 'react';
import GroceryForm from './GroceryForm';

const GroceryList = () => {
  return (
    <div className="grocery-list-container">
      <h1>Your Grocery List</h1>
      <GroceryForm />
    </div>
  );
};

export default GroceryList;
