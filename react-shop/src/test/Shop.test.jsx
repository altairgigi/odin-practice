import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom';
import Shop from '../pages/Shop';
import { CartContext } from '../context/CartContext';

const mockProducts = [
  {
    id: 1,
    title: 'Product One',
    price: 19.99,
    image: 'https://example.com/shop-1.jpg',
  },
  {
    id: 2,
    title: 'Product Two',
    price: 39.99,
    image: 'https://example.com/shop-2.jpg',
  },
];

describe('Shop', () => {
  const mockCartContextValue = {
    cart: [],
    handleAddItemToCart: vi.fn(),
    handleRemoveItemFromCart: vi.fn(),
  };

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
    vi.clearAllMocks();
  });

  it('renders shop page title', async () => {
    render(
      <MemoryRouter>
        <CartContext.Provider value={mockCartContextValue}>
          <Shop />
        </CartContext.Provider>
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /shop/i })
    ).toBeInTheDocument();

    expect(await screen.findByText('Product One')).toBeInTheDocument();
  });

  it('fetch with correct limit and shows products', async () => {
    render(
      <MemoryRouter>
        <CartContext.Provider value={mockCartContextValue}>
          <Shop />
        </CartContext.Provider>
      </MemoryRouter>
    );

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith(
      'https://fakestoreapi.com/products/?limit=25'
    );

    expect(await screen.findByText('Product One')).toBeInTheDocument();
    expect(await screen.findByText('Product Two')).toBeInTheDocument();
  });

  it('adds a product to cart when the user presses the button', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <CartContext.Provider value={mockCartContextValue}>
          <Shop />
        </CartContext.Provider>
      </MemoryRouter>
    );

    // Attende il caricamento dei prodotti mockati
    await screen.findByText('Product One');

    // Seleziona tutti i bottoni di aggiunta e clicca quello del primo prodotto
    const addButtons = screen.getAllByRole('button', { name: /add to cart/i });
    await user.click(addButtons[0]);

    expect(mockCartContextValue.handleAddItemToCart).toHaveBeenCalledTimes(1);
    expect(mockCartContextValue.handleAddItemToCart).toHaveBeenCalledWith(
      mockProducts[0],
      1
    );
  });
});