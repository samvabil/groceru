import React from 'react';
import { useState } from 'react';

import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Inventory from './pages/Inventory';
import GroceryList from './pages/GroceryList';
import Recipes from './pages/Recipes';
import Register from './components/Register';
import LandingPage from './pages/LandingPage';
import Login from './components/Login';
import PublicNavBar from './components/PublicNavBar';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  return (
        <div>
          {isLoggedIn ? <Navbar setIsLoggedIn={setIsLoggedIn} /> : <PublicNavBar />} 
          <Routes>
            <Route path="/" element={<LandingPage />} />  {}
            <Route path="/home" element={<Home />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/grocery-list" element={<GroceryList />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} /> 
          </Routes>
        </div>
  );
};
          
export default App;