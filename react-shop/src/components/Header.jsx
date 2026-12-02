import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const activeItem = ({isActive}) => {
  return `font-medium transition-colors ${isActive ? 'text-white bg-blue-400 rounded-full px-2' : 'text-black hover:underline'}`;
};  

export default function Header() {
  const { cart } = useContext(CartContext);

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-blue-500">
      <Link to="/">
        <h1 className="text-2xl font-bold text-black">WonderGadgets</h1>
      </Link>
      <nav className="flex gap-6">
        <NavLink to="/shop" className={activeItem}>Shop</NavLink>
        <NavLink to="/cart" className={activeItem}>
          <div className="relative flex items-center">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" 
              />
            </svg>
          
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 flex rounded-full text-xs text-center justify-center text-white bg-red-600 semibold">
                {itemCount}
              </span>
            )}
          </div>
        </NavLink>
      </nav>
    </header>
  )
};