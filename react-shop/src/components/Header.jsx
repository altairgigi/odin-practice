import { NavLink } from "react-router-dom"

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-blue-500 shadow-md">
      <h1 className="text-2xl font-bold text-black">My Shop</h1>
      <nav className="flex gap-6">
        <NavLink to="/" className={({isActive}) => `font-medium transition-colors ${isActive ? 'text-white bg-blue-400' : 'text-gray-600 hover:text-gray-950'}`}>Home</NavLink>
        <NavLink to="/shop" className={({isActive}) => `font-medium transition-colors ${isActive ? 'text-white bg-blue-400' : 'text-gray-600 hover:text-gray-950'}`}>Shop</NavLink>
        <NavLink to="/cart" className={({isActive}) => `font-medium transition-colors ${isActive ? 'text-white bg-blue-400' : 'text-gray-600 hover:text-gray-950'}`}>Cart</NavLink>
      </nav>
    </header>
  )
}