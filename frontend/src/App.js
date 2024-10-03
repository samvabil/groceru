import React from 'react';

import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Inventory from './pages/Inventory';

function App() {
  return (
          <div>
          <Navbar />  {}
          <Routes>
            <Route path="/" element={<Home />} />  {}
            <Route path="/inventory" element={<Inventory />} />
          </Routes>
        </div>
  );
};
          
export default App;