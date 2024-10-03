const API_URL = 'http://localhost:5001/'; //Change based on what is specified in flask

// Fetch groceries (GET request)
export const getGroceries = async (id) => {
  try {
    const response = await fetch(`${API_URL}items${id}`);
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