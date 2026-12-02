import Hero from "../components/Hero";
import ProductList from "../components/ProductList";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="py-2 px-6">
        <h2 className="text-2xl font-bold">Something Special</h2>
        <ProductList />
      </div>
    </>
  )
};