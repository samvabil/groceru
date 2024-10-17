import React from 'react';
import { Logout } from '/src/api/grocery-API-calls'; // Adjust the import path as necessary

const LogoutButton = () => {
    const handleLogout = async () => {
        try {
            const response = await Logout(); // Call your logout function here
             if (response.ok) {
                 window.location.href = 'http://localhost:3000/login'; // Redirecting to login page after logout
             } else {
                 console.error('Logout failed.');
             }
        } catch (error) {
            console.error('Error logging out:', error);
        }
    };

    return (
        <button onClick={handleLogout}>
            Logout
        </button>
    );
};

export default LogoutButton;