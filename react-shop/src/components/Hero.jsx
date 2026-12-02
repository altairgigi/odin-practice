import { Link } from 'react-router-dom';
import heroImage from '../assets/hero-image.jpg';

export default function Hero() {
  return (
    <div className="relative h-[70vh] bg-cover bg-center" style={{backgroundImage: `url(${heroImage})`}}>
      <div className="absolute inset-0 bg-black/30"></div>
      <div className='relative h-full z-10 grid place-items-center gap-6 text-white'>
        <h2 className="text-6xl font-bold z-10">Find your new wonder gadget</h2>
        <Link className="inline-block p-2 bg-green-600 hover:bg-green-500 font-semibold rounded-2xl" to="/shop">Explore our shop</Link>
      </div>
    </div>
  )
};