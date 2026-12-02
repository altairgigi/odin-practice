import ProductList from "../components/ProductList";

export default function Shop() {
  return (
    <div className="py-2 px-6">
      <h2 className="text-2xl font-bold">Shop</h2>
      <ProductList rows="5"/>
    </div>
  )
};