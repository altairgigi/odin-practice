import { useState, useEffect } from "react"
import ProductCard from "./ProductCard"

export default function ProductList({ rows = 1 }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let ignore = false;
    
    async function getProducts(){
      const response = await fetch(`https://fakestoreapi.com/products/?limit=${rows*5}`);
      const data = await response.json();

      if(!ignore) {
        setProducts(data)
      };
    };
    
    getProducts();

    return () => {
      ignore = true;
    };
  }, [rows]);

  return(
    <div className="grid grid-cols-5 p-2 gap-5">
      {products.map((product) => {
        return <ProductCard product={product} key={product.id}/>
      })}
    </div>
  )
}