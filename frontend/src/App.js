import React from 'react';

import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Inventory from './pages/Inventory';
import GroceryList from './pages/GroceryList';
import Recipes from './pages/Recipes';
import Register from './components/Register';
import Login from './components/Login';

function App() {
  return (
          <div>
          <Navbar />  {}
          <Routes>
            <Route path="/" element={<Home />} />  {}
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/grocery-list" element={<GroceryList />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>
  );
};
          
export default App;