import { getInventoryItems, addGroceryItem, deleteGroceryItem, updateGroceryItem, checkLoginStatus, updateItemInList } from '/src/api/grocery-API-calls'; // Assuming updateItemInList exists

const Inventory = () => {
  const [groceryItems, setGroceryItems] = useState([]);
  const [newItem, setNewItem] = useState({ item_name: '', category: '', quantity: '', item_state: 'Low' });
  const [selectedItems, setSelectedItems] = useState([]); // State for checkboxes
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    checkLoginStatus();
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const data = await getInventoryItems(); 
      if (Array.isArray(data)) {
        setGroceryItems(data);
      } else {
        setGroceryItems([]);
        console.error('Unexpected data format:', data);
      }
    } catch (error) {
      console.error('Error fetching items:', error);
      setGroceryItems([]);
    }
  };

  const handleCheckboxChange = (item_id) => {
    setSelectedItems((prevSelectedItems) =>
      prevSelectedItems.includes(item_id)
        ? prevSelectedItems.filter(id => id !== item_id)
        : [...prevSelectedItems, item_id]
    );
  };

  const checkboxSubmit = async () => {
    try {
      await Promise.all(
        selectedItems.map(async (item_id) => {
          await updateItemInList(item_id, { in_list: 1 }); // Assuming this is the API to update the `in_list` field
        })
      );
      setErrorMessage('✅ Selected items have been updated to in_list = 1!');
      fetchItems(); // Refresh the items after updating
    } catch (error) {
      console.error('Error updating selected items:', error);
      setErrorMessage('❌ Oops! Something went wrong while updating the items.');
    }
  };

  return (
    <div className="inventory-container">
      <h1>Pantry Inventory</h1>
      {errorMessage && <div className="error-message">{errorMessage}</div>}
      
      <div className="inventory-table">
        <table>
          <thead>
            <tr>
              <th>Select</th>
              <th>Name</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Item State</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {groceryItems.map(item => (
              <tr key={item.item_id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item.item_id)}
                    onChange={() => handleCheckboxChange(item.item_id)}
                  />
                </td>
                <td>{item.item_name}</td>
                <td>{item.category}</td>
                <td>{item.quantity}</td>
                <td>{item.item_state}</td>
                <td>
                  <button onClick={() => handleEditItem(item.item_id)}>Edit</button>
                  <button onClick={() => handleDeleteItem(item.item_id)}>Delete</button>
                </td>
              </tr>
            ))}

            {/* Add New Item Row */}
            <tr>
              <td></td>
              <td>
                <input
                  type="text"
                  value={newItem.item_name}
                  onChange={(e) => handleNewItemChange(e, 'item_name')}
                  placeholder="Item Name"
                />
              </td>
              <td>
                <input
                  type="text"
                  value={newItem.category}
                  onChange={(e) => handleNewItemChange(e, 'category')}
                  placeholder="Category"
                />
              </td>
              <td>
                <input
                  type="number"
                  value={newItem.quantity}
                  onChange={(e) => handleNewItemChange(e, 'quantity')}
                  placeholder="Quantity"
                />
              </td>
              <td>
                <select
                  value={newItem.item_state}
                  onChange={(e) => handleNewItemChange(e, 'item_state')}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </td>
              <td>
                <button onClick={handleAddItem}>Add Item</button>
              </td>
            </tr>
          </tbody>
        </table>
        <button onClick={checkboxSubmit}>Submit Selected</button>
      </div>
    </div>
  );
};

export default Inventory;
