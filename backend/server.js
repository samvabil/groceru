// Import required modules
const express = require('express'); // Express framework
const sqlite3 = require('sqlite3').verbose(); // SQLite database
const bodyParser = require('body-parser'); // Body parser for handling JSON requests
const cors = require('cors'); // CORS middleware

// Initialize the Express app
const app = express(); // Create an instance of the Express app
const port = 5001; // Define the port to run the server

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(bodyParser.json()); // Enable parsing of JSON bodies

// Serve static files from the "public" directory
app.use(express.static('public'));

// Connect to SQLite database
const db = new sqlite3.Database('inventory.db');

// Create a table for the inventory if it doesn't already exist
db.run(`CREATE TABLE IF NOT EXISTS inventory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    location TEXT,
    meals TEXT,
    use TEXT,
    groceryList TEXT
)`);

// API route to retrieve all items from the inventory (using mock data for now)
app.get('/api/inventory', (req, res) => {
    // Mock data for testing
    const mockData = [
        {
            id: 1,
            name: "Bananas",
            location: "Fridge",
            meals: "5",
            use: "High",
            groceryList: "Stocked"
        },
        {
            id: 2,
            name: "Milk",
            location: "Fridge",
            meals: "2",
            use: "Medium",
            groceryList: "Might need soon"
        }
    ];

    res.json({ items: mockData });
});

// Start the server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
