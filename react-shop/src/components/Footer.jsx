export default function Footer() {
  return (
    <footer className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 bg-blue-500 border-t border-gray-200 text-sm text-gray-500">
      <span className="text-white">
        My shop made with love by Gigi
      </span>
      <a 
        href="https://www.github.com/altairgigi" target="_blank" rel="noopener noreferrer" className="text-white hover:underline mt-2 sm:mt-0">
        GitHub Profile
      </a>
    </footer>
  )
}