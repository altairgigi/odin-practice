import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Cart from '../pages/Cart';
import { CartContext } from '../context/CartContext';

const mockCartItems = [
  {
    product: { id: 1, title: 'Maglietta Base', price: 20 },
    quantity: 2,
  },
  {
    product: { id: 2, title: 'Zaino Tecnico', price: 50 },
    quantity: 1,
  },
];

describe('Cart page', () => {
  let handleAddItemToCart;
  let handleRemoveItemFromCart;

  beforeEach(() => {
    handleAddItemToCart = vi.fn();
    handleRemoveItemFromCart = vi.fn();
  });

  function renderCart(cart = mockCartItems) {
    return render(
      <CartContext.Provider
        value={{
          cart,
          handleAddItemToCart,
          handleRemoveItemFromCart,
        }}
      >
        <Cart />
      </CartContext.Provider>
    );
  }

  it('mostra gli articoli nel carrello e il totale iniziale con spedizione gratuita', () => {
    renderCart();

    expect(screen.getByRole('heading', { name: /cart/i })).toBeInTheDocument();
    expect(screen.getByText('Maglietta Base')).toBeInTheDocument();
    expect(screen.getByText('20')).toBeInTheDocument();
    expect(screen.getByText('Zaino Tecnico')).toBeInTheDocument();
    expect(screen.getByText('50')).toBeInTheDocument();

    // (20 * 2) + (50 * 1) + 0.00 = 90.00
    expect(screen.getByText(/total price:\s*90\.00/i)).toBeInTheDocument();
  });

  it('aggiorna il totale quando cambia il metodo di spedizione', async () => {
    const user = userEvent.setup();
    renderCart();

    const quickRadio = screen.getByRole('radio', { name: /quick.*10\.00/i });
    await user.click(quickRadio);
    expect(screen.getByText(/total price:\s*100\.00/i)).toBeInTheDocument();

    const standardRadio = screen.getByRole('radio', { name: /standard.*6\.00/i });
    await user.click(standardRadio);
    expect(screen.getByText(/total price:\s*96\.00/i)).toBeInTheDocument();

    const freeRadio = screen.getByRole('radio', { name: /free.*0\.00/i });
    await user.click(freeRadio);
    expect(screen.getByText(/total price:\s*90\.00/i)).toBeInTheDocument();
  });

  it('chiama handleAddItemToCart al cambio della quantità di un articolo', () => {
    renderCart();

    const quantityInputs = screen.getAllByRole('spinbutton');
    fireEvent.change(quantityInputs[0], { target: { value: '3' } });

    expect(handleAddItemToCart).toHaveBeenCalledTimes(1);
    expect(handleAddItemToCart).toHaveBeenCalledWith(mockCartItems[0].product, 3);
  });

  it('chiama handleRemoveItemFromCart quando si clicca su Remove', async () => {
    const user = userEvent.setup();
    renderCart();

    const removeButtons = screen.getAllByRole('button', { name: /remove/i });
    await user.click(removeButtons[1]);

    expect(handleRemoveItemFromCart).toHaveBeenCalledTimes(1);
    expect(handleRemoveItemFromCart).toHaveBeenCalledWith(mockCartItems[1].product);
  });

  it('mostra totale 0.00 e nessun pulsante Remove quando il carrello è vuoto', () => {
    renderCart([]);

    expect(screen.getByText(/total price:\s*0\.00/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /remove/i })).not.toBeInTheDocument();
  });
});