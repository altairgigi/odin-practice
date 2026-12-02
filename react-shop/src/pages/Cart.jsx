import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const [delivery, setDelivery] = useState("0.00");
  const { cart, handleAddItemToCart, handleRemoveItemFromCart } = useContext(CartContext);
  const subtotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  const totalPrice = subtotal + Number(delivery);

  const handleChoice = (e) => {
    setDelivery(e.target.value)
  };

  return (
    <div className="py-2 px-6">
      <h2 className="text-2xl font-bold">Cart</h2>
      <div className="flex flex-col gap-3">
        <div className="flex flex-col">
          {cart.map((item) => {
            return ( 
              <div className="flex border justify-between bg-white rounded" key={item.product.id}>
                <div className="flex flex-col">
                  <span className="font-semibold">{item.product.title}</span>
                  <span>{item.product.price}</span>
                </div>
                <div className="flex gap-4">
                  <input 
                    type="number" 
                    min="1" 
                    value={item.quantity} 
                    onChange={(e) => handleAddItemToCart(item.product, Number(e.target.value))} 
                    className="w-16 text-center rounded-md border border-green-700"/>
                  <button className="rounded px-2 bg-red-700 text-white" onClick={() => handleRemoveItemFromCart(item.product)}>
                    Remove
                  </button>
                </div>
              </div>
            )
          })}
        </div>
        <div className="flex flex-col">
          <span>Choose your delivery method:</span>
          <label>
            <input 
              type="radio" 
              name="delivery" 
              value="10.00"
              checked={delivery === "10.00"}
              onChange={handleChoice}
            />
            Quick (24-48 hours): 10.00
          </label>
          <label>
            <input 
              type="radio" 
              name="delivery" 
              value="6.00"
              checked={delivery === "6.00"}
              onChange={handleChoice}
            />
            Standard (3-5 business days): 6.00
          </label>
          <label>
            <input 
              type="radio" 
              name="delivery" 
              value="0.00"
              checked={delivery === "0.00"}
              onChange={handleChoice}
            />
            Free (10-14 business days): 0.00
          </label>
        </div>
      </div>
      <div className="flex justify-between">
        <span className="font-semibold">Total Price: {totalPrice.toFixed(2)}</span>
        <button className="px-4 py-2 rounded-md bg-green-700 text-white hover:bg-green-600">
          Go to Checkout
        </button>
      </div>
    </div>
  )
};