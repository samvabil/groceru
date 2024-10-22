import React from 'react';
import { Link } from 'react-router-dom';
import Logout from './Logout';

const Navbar = ({ setIsLoggedIn }) => {
  return (
    <div className="private-nav">
      <nav>
        <ul>
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/inventory">Inventory</Link></li>
          <li><Link to="/grocery-list">Grocery List</Link></li>
          <li><Link to="/recipes">Recipes</Link></li>
          <li><Logout setIsLoggedIn={setIsLoggedIn} /></li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
