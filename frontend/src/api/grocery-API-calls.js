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

// Update an inventory item (PUT)
export const updateGroceryItem = async (id, updatedItem) => {
  try {
    const response = await fetch(`${API_URL}items/${id}`, {
      method: 'PUT',
      credentials: 'include', 
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedItem), 
    });

    if (!response.ok) {
      throw new Error('Failed to update grocery item');
    }

    const data = await response.json();
    return data; 
  } catch (error) {
    console.error('Error updating grocery item:', error);
  }
};

// Register new user
export const register = async (formData) => {
  try {
      const response = await fetch(`${API_URL}register`, {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
      });

      if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Registration failed');
      }

      return response.json(); // Return the successful registration response
  } catch (error) {
      throw error;
  }
};

// Log in user
export const login = async (formData) => {
  try {
      const response = await fetch(`${API_URL}login`, {
          method: 'POST',
          credentials: 'include',
          headers: {
              'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
      });

      if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Login failed');
      }

      return response.json();
  } catch (error) {
      throw error;
  }
};

// Logout logged in user
export const Logout = async () => {
  try {
      const response = await fetch(`${API_URL}logout`, {
          method: 'POST',
          credentials: 'include', 
      });

      if (response.ok) {
          window.location.href = 'http://localhost:3000/'; 
      } else {
          console.error('Logout failed.');
      }
  } catch (error) {
      console.error('An error occurred while logging out:', error);
  }
};

// Check login status for debugging
export const checkLoginStatus = async () => {
  try {
      const response = await fetch(`${API_URL}login_status`, {
          method: 'GET',
          credentials: 'include',
          headers: {
              'Content-Type': 'application/json',
          },
      });

      if (response.ok) { 
          const data = await response.json();
          if (data.logged_in) {
              console.log("You are logged in as user ID:", data.user_id);
          } else {
              console.log("You are not logged in.");
          }
      } else {
          console.log("Failed to check login status. Status code:", response.status);
      }
  } catch (error) {
      console.error("Error checking login status:", error);
  }
};
