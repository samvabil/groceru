import React from 'react';
import { Link } from 'react-router-dom';
import Logout from './Logout';

const Navbar = () => {
  return (
    <nav>
      <ul>
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/inventory">Inventory</Link></li>
        <li><Link to="/grocery-list">Grocery List</Link></li>
        <li><Link to="/recipes">Recipes</Link></li>
        {/* <li><Link to="/register">Register</Link></li>
        <li><Link to="/login">Log In</Link></li> */}
        <li><Logout /></li>
      </ul>
    </nav>
  );
};

export default Navbar;
