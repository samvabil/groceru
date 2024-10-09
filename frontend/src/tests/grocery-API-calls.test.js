import { getGroceries, addGroceryItem, deleteGroceryItem, updateGroceryItem } from '../api/grocery-API-calls';

global.fetch = jest.fn();

describe('Grocery API Calls', () => {

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should fetch grocery items', async () => {
    const mockGroceries = [
      { item_id: 1, item_name: 'Apples', category: 'Fruits', quantity: 5 },
      { item_id: 2, item_name: 'Bananas', category: 'Fruits', quantity: 10 },
    ];

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockGroceries
    });

    const groceries = await getGroceries();

    expect(fetch).toHaveBeenCalledWith('http://localhost:5001/items');
    expect(groceries).toEqual(mockGroceries);
  });

  it('should add a grocery item', async () => {
    const newItem = { item_name: 'Oranges', category: 'Fruits', quantity: 8 };

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ ...newItem, item_id: 3 })
    });

    const addedItem = await addGroceryItem(newItem);

    expect(fetch).toHaveBeenCalledWith('http://localhost:5001/items', expect.objectContaining({
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem),
    }));
    expect(addedItem).toEqual({ ...newItem, item_id: 3 });
  });

  it('should update a grocery item', async () => {
    const updatedItem = { item_name: 'Oranges', category: 'Fruits', quantity: 12 };
    const itemId = 3;

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ ...updatedItem, item_id: itemId })
    });

    const result = await updateGroceryItem(itemId, updatedItem);

    expect(fetch).toHaveBeenCalledWith(`http://localhost:5001/items/${itemId}`, expect.objectContaining({
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedItem),
    }));
    expect(result).toEqual({ ...updatedItem, item_id: itemId });
  });

  it('should delete a grocery item', async () => {
    const itemId = 3;

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ message: 'Item deleted.' })
    });

    const response = await deleteGroceryItem(itemId);

    expect(fetch).toHaveBeenCalledWith(`http://localhost:5001/items/${itemId}`, expect.objectContaining({
      method: 'DELETE'
    }));
    expect(response).toEqual({ message: 'Item deleted.' });
  });
});
