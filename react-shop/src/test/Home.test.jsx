import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from '../pages/Home';
import { CartContext } from '../context/CartContext';

const mockProducts = [
  {
    id: 1,
    title: 'Gadget One',
    price: 29.99,
    image: 'https://example.com/gadget-1.jpg',
  },
  {
    id: 2,
    title: 'Gadget Two',
    price: 49.99,
    image: 'https://example.com/gadget-2.jpg',
  },
];

describe('Home', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() =>
        Promise.resolve({
          json: () => Promise.resolve(mockProducts),
        })
      )
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders hero, product list and link to shop', () => {
    render(
      <CartContext.Provider value="{...}">
        <MemoryRouter>
          <Home />
        </MemoryRouter>
      </CartContext.Provider>
    );

    expect(
      screen.getByRole('heading', { name: /find your new wonder gadget/i })
    ).toBeInTheDocument();

    const shopLink = screen.getByRole('link', { name: /explore our shop/i });
    expect(shopLink).toBeInTheDocument();
    expect(shopLink).toHaveAttribute('href', '/shop');

    expect(
      screen.getByRole('heading', { name: /something special/i })
    ).toBeInTheDocument();
  });

  it('fetches correctly and with proper limit', async () => {
    render(
      <CartContext.Provider value="{...}">
        <MemoryRouter>
          <Home />
        </MemoryRouter>
      </CartContext.Provider>
    );

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith(
      'https://fakestoreapi.com/products/?limit=5'
    );

    expect(await screen.findByText('Gadget One')).toBeInTheDocument();
    expect(await screen.findByText('Gadget Two')).toBeInTheDocument();
  });
});