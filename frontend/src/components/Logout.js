import React from 'react';

const Logout = () => {
    const handleLogout = async () => {
        try {
            const response = await fetch('http://localhost:5001/logout', {
                method: 'POST',
                credentials: 'include', // Include credentials for session cookies
            });

            if (response.ok) {
                // Handle successful logout (e.g., redirect to login page or show a success message)
                window.location.href = '/login'; // Redirect to login page
            } else {
                // Handle errors (e.g., show an error message)
                console.error('Logout failed.');
            }
        } catch (error) {
            console.error('An error occurred while logging out:', error);
        }
    };

    return (
        <button onClick={handleLogout}>
            Logout
        </button>
    );
};

export default Logout;