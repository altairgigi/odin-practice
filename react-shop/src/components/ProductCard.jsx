import { useState, useContext } from "react"
import { CartContext } from "../context/CartContext"

export default function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(1)
  const { handleAddItemToCart } = useContext(CartContext)

  return (
    <div className="flex flex-col bg-white border border-blue-600 p-2 rounded-md shadow-md hover:shadow-xl">
      <img src={product.image} alt={product.title} className="w-full h-48 object-cover"/>
      <h3 className="text-3xl font-bold">{product.title}</h3>
      <div className="flex items-center justify-between mt-auto">
        <span className="text-lg font-semibold text-gray-800">{product.price}$</span>
        <div className="flex gap-1">
          <label>Qt.
            <input 
              type="number" 
              value={quantity} 
              onChange={(e) => setQuantity(Number(e.target.value))} 
              className="w-16 text-center rounded-md border border-green-700"/>
          </label>
        </div>
        <button className="px-4 py-2 rounded-md bg-green-700 text-white hover:bg-green-600" onClick={() => handleAddItemToCart(product, quantity)}>
          Add to card
        </button>
      </div>
    </div>
  )
}