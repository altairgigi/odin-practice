import { useContext } from "react"
import { Link, NavLink } from "react-router-dom"
import { CartContext } from "../context/CartContext"

const activeItem = ({isActive}) => {
  return `font-medium transition-colors ${isActive ? 'text-white bg-blue-400 rounded-full px-2' : 'text-black hover:underline'}`
}  

export default function Header() {
  const { cart } = useContext(CartContext)

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0)

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-blue-500">
      <Link to="/">
        <h1 className="text-2xl font-bold text-black">WonderGadgets</h1>
      </Link>
      <nav className="flex gap-6">
        <NavLink to="/shop" className={activeItem}>Shop</NavLink>
        <NavLink to="/cart" className={activeItem}>Cart</NavLink>
        {itemCount > 0 && (
          <span className="rounded-full text-white bg-red-600 semibold">
            {itemCount}
          </span>
        )}
      </nav>
    </header>
  )
}