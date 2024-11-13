const BACK_URL= 'http://localhost:5001/';

const categorizeItem = async (itemName) => {
    const categories = ["Fresh Produce", "Dairy and Eggs", "Pantry Staples", "Meat and Seafood", "Frozen Foods", "Beverages"];
    const prompt = `Out of these categories: ${categories.join(", ")}, which category does the item "${itemName}" best fit in?`;
    
    try {
        const response = await fetch('/api/openai', {  // Assuming you have a backend route to handle this API call
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ prompt }),
        });
        
        const data = await response.json();
        return data.category || "";  // Assume the response includes a 'category' field
    } catch (error) {
        console.error("Error categorizing item:", error);
        return "";
    }
};