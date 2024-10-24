import React from 'react';
import { useState, useEffect } from 'react';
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
import ForgotPwrd from './components/ForgotPwrd';
import ResetPwrd from './components/ResetPwrd';
import axios from 'axios';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); 

  // useEffect(() => {
  //   const checkLoginStatus = async () => {
  //     try {
  //       const response = await axios.get('http://localhost:5001/login_status', { withCredentials: true });
  //       setIsLoggedIn(response.data.logged_in); // Update based on your response
  //     } catch (error) {
  //       console.error('Error checking login status:', error);
  //     }
  //   };

  //   checkLoginStatus();
  // }, []); 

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
            <Route path="/forgot-password" element={<ForgotPwrd />} />
            <Route path="/reset_password/:token" element={<ResetPwrd />} />
          </Routes>
        </div>
  );
};
          
export default App;