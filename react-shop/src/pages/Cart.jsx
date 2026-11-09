import { useContext } from "react"
import { CartContext } from "../context/CartContext"

export default function Cart() {
  const { cart, handleAddItemToCart, handleRemoveItemFromCart } = useContext(CartContext)
  const totalPrice = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0)

  return (
    <div className="py-2 px-6">
      <h2 className="text-2xl font-bold">Cart</h2>
      <div className="flex flex-col">
        {cart.map((item) => {
          return ( 
            <div className="flex border justify-between bg-white rounded" key={item.product.id}>
              <div className="flex flex-col">
                <span className="font-semibold">{item.product.title}</span>
                <span>{item.product.price}</span>
              </div>
              <div className="flex gap-4">
                <input type="number" value={item.quantity} onChange={() => handleAddItemToCart(item.product, Number(item.quantity))} className="w-16 text-center rounded-md border border-green-700"/>
                <button className="rounded px-2 bg-red-700 text-white" onClick={() => handleRemoveItemFromCart(item.product)}>Remove</button>
              </div>
            </div>
          )
        })}
      </div>
      <span className="font-semibold">Total Price: {totalPrice}</span>
    </div>
  )
}