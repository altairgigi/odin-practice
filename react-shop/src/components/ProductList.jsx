import { useState, useEffect } from "react"
import ProductCard from "./ProductCard"

export default function ProductList({ rows = 1 }) {
  const [products, setProducts] = useState([])

  async function getProducts(){
    await fetch(`https://fakestoreapi.com/products/?limit=${rows*5}`)
    .then(response => response.json())
    .then(data => setProducts(data))
  }

  useEffect( () => {
    getProducts()
  });

  return(
    <div className="grid grid-cols-5 p-2 gap-5">
      {products.map((product) => {
        return (
          <ProductCard title={product.title} image={product.image} price={product.price} key={product.id}/>
        )
      })}
    </div>
  )
}