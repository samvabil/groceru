import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import '@testing-library/jest-dom'; // Import for extended matchers like toBeInTheDocument
import Inventory from '../pages/Inventory';
import { getGroceries, addGroceryItem, deleteGroceryItem, updateGroceryItem } from '../api/grocery-API-calls';

jest.mock('../api/grocery-API-calls', () => ({
  getGroceries: jest.fn(),
  addGroceryItem: jest.fn(),
  deleteGroceryItem: jest.fn(),
  updateGroceryItem: jest.fn(),
}));

describe('Inventory Page', () => {
  beforeEach(() => {
    getGroceries.mockResolvedValue([]);
  });

  it('renders the inventory page and displays fetched items', async () => {
    getGroceries.mockResolvedValue([
      { item_id: 1, item_name: 'Apples', category: 'Fruits', quantity: 5 },
    ]);

    await act(async () => {
      render(<Inventory />);
    });

    expect(await screen.findByText('Apples')).toBeInTheDocument();
  });

  it('adds a new item to the inventory', async () => {
    addGroceryItem.mockResolvedValue({ item_id: 2, item_name: 'Bananas', category: 'Fruits', quantity: 3 });

    await act(async () => {
      render(<Inventory />);
    });

    fireEvent.change(screen.getByPlaceholderText('Item name'), { target: { value: 'Bananas' } });
    fireEvent.change(screen.getByPlaceholderText('Category'), { target: { value: 'Fruits' } });
    fireEvent.change(screen.getByPlaceholderText('Quantity'), { target: { value: 3 } });

    fireEvent.click(screen.getByText('Add Item'));

    expect(await screen.findByText('Bananas')).toBeInTheDocument();
    expect(addGroceryItem).toHaveBeenCalled();
  });

  it('edits an item in the inventory', async () => {
    getGroceries.mockResolvedValue([{ item_id: 1, item_name: 'Apples', category: 'Fruits', quantity: 5 }]);
    updateGroceryItem.mockResolvedValue({ item_id: 1, item_name: 'Apples', category: 'Fruits', quantity: 10 });

    await act(async () => {
      render(<Inventory />);
    });

    fireEvent.click(await screen.findByText('Edit'));

    fireEvent.change(screen.getByDisplayValue('5'), { target: { value: '10' } });
    fireEvent.click(screen.getByText('Save'));

    expect(updateGroceryItem).toHaveBeenCalled();
    expect(await screen.findByDisplayValue('10')).toBeInTheDocument(); // Use findByDisplayValue for input fields
  });

  it('deletes an item from the inventory', async () => {
    getGroceries.mockResolvedValue([{ item_id: 1, item_name: 'Apples', category: 'Fruits', quantity: 5 }]);

    await act(async () => {
      render(<Inventory />);
    });

    fireEvent.click(await screen.findByText('Delete'));

    expect(deleteGroceryItem).toHaveBeenCalled();
  });
});
