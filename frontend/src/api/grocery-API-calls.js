const API_URL = 'http://localhost:5001/'; //Change based on what is specified in flask

// Fetch groceries (GET request)
export const getGroceries = async () => {
  try {
    const response = await fetch(`${API_URL}items`, { 
      method: 'GET', 
      credentials: 'include', 
    });
    if (!response.ok) {
      throw new Error('Failed to fetch groceries');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching groceries:', error);
  }
};

// Add a new grocery item (POST request)
export const addGroceryItem = async (newItem) => {
  try {
    const response = await fetch(`${API_URL}items`, {
      method: 'POST',
      credentials: 'include', 
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newItem),
    });

    if (!response.ok) {
      throw new Error('Failed to add grocery item');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error adding grocery item:', error);
  }
};

// Delete a grocery item (DELETE request)
export const deleteGroceryItem = async (id) => {
  try {
    const response = await fetch(`${API_URL}items/${id}`, {
      method: 'DELETE',
      credentials: 'include', 
    });

    if (!response.ok) {
      throw new Error('Failed to delete grocery item');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error deleting grocery item:', error);
  }
};

export const updateGroceryItem = async (id, updatedItem) => {
  try {
    const response = await fetch(`${API_URL}items/${id}`, {
      method: 'PUT',
      credentials: 'include', 
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedItem), // Send the updated item data
    });

    if (!response.ok) {
      throw new Error('Failed to update grocery item');
    }

    const data = await response.json();
    return data; // Return the updated item data
  } catch (error) {
    console.error('Error updating grocery item:', error);
  }
};

export const checkLoginStatus = async () => {
  try {
      const response = await fetch('http://localhost:5001/login_status', {
          method: 'GET',
          credentials: 'include',
          headers: {
              'Content-Type': 'application/json',
          },
      });

      if (response.ok) {  // Check if the response is successful
          const data = await response.json();
          if (data.logged_in) {
              console.log("You are logged in as user ID:", data.user_id);
              // Handle logged-in user state here (e.g., show user-specific UI)
          } else {
              console.log("You are not logged in.");
              // Handle logged-out state (e.g., redirect to login page)
          }
      } else {
          console.log("Failed to check login status. Status code:", response.status);
          // Handle non-200 responses here
      }
  } catch (error) {
      console.error("Error checking login status:", error);
      // Handle errors here
  }
};

export const Logout = async () => {
  try {
      const response = await fetch(`${API_URL}logout`, {
          method: 'POST',
          credentials: 'include', // Include credentials for session cookies
      });

      if (response.ok) {
          // Handle successful logout (e.g., redirect to login page or show a success message)
          window.location.href = 'http://localhost:3000/login'; // Redirect to login page
      } else {
          // Handle errors (e.g., show an error message)
          console.error('Logout failed.');
      }
  } catch (error) {
      console.error('An error occurred while logging out:', error);
  }
};