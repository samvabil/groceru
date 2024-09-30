import React from 'react';
import logo from './images/GrocerU-icon.jpg'; 
import './styles.css';

function App() {
  return (
    <div>
      <h1>Hello! React is working!</h1>
      <img src={logo} alt="GrocerU Logo" className="small-image"/>
    </div>
  );
}

export default App;
