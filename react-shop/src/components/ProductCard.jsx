export default function ProductCard({ image, name, price }) {
  return (
    <div className="flex flex-col bg-white border border-blue-600 rounded-md shadow-sm hover:shadow-md">
      <img src={image} alt={name} className="w-full h-48 object-cover"/>
      <h3 className="text-3xl font-bold">{name}</h3>
      <div className="flex items-center justify-between mt-auto">
        <span className="text-lg font-semibold text-gray-800">{price}</span>
        <button className="px-4 py-2 rounded-md bg-green-700 text-white hover:bg-green-600">Add to card</button>
      </div>
    </div>
  )
}