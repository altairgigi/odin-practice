import { NavLink } from "react-router-dom"

const activeItem = ({isActive}) => `font-medium transition-colors ${isActive ? 'text-white bg-blue-400 rounded-full px-2' : 'text-black hover:underline'}`

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-blue-500">
      <h1 className="text-2xl font-bold text-black">My Shop</h1>
      <nav className="flex gap-6">
        <NavLink to="/" className={activeItem}>Home</NavLink>
        <NavLink to="/shop" className={activeItem}>Shop</NavLink>
        <NavLink to="/cart" className={activeItem}>Cart</NavLink>
      </nav>
    </header>
  )
}