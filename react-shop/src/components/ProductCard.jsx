export default function ProductCard({ title, image, price }) {
  return (
    <div className="flex flex-col bg-white border border-blue-600 p-2 rounded-md shadow-md hover:shadow-xl">
      <img src={image} alt={title} className="w-full h-48 object-cover"/>
      <h3 className="text-3xl font-bold">{title}</h3>
      <div className="flex items-center justify-between mt-auto">
        <span className="text-lg font-semibold text-gray-800">{price}$</span>
        <button className="px-4 py-2 rounded-md bg-green-700 text-white hover:bg-green-600">Add to card</button>
      </div>
    </div>
  )
}