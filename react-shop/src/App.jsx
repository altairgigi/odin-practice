import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { CartContext } from "./context/CartContext";
import Layout from "./components/Layout"
import Home from './pages/Home'
import Shop from './pages/Shop'
import Cart from './pages/Cart'

export default function App() {
  const [cart, setCart] = useState([]);

  function handleAddItemToCart(product, quantity){
    const item = cart.find(item => item.product.id === product.id)

    if(item){
      setCart(cart.map(item => {
        return item.product.id === product.id ? {...item, "quantity": quantity} : item
      }))
    }
    else {
      setCart([...cart, {product, quantity}])
    }
  };

  function handleRemoveItemFromCart(product){
    setCart(cart.filter(item => item.product.id !== product.id))
  };

  return (
    <CartContext.Provider value={{cart, handleAddItemToCart, handleRemoveItemFromCart}}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="cart" element={<Cart />} />
        </Route>
      </Routes>
    </CartContext.Provider>
  )
}