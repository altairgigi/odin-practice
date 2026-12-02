export default function Footer() {
  return (
    <footer className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 bg-blue-500 text-sm">
      <span className="text-white">
         &copy; 2026 - Made with love by Gigi &hearts;
      </span>
      <a 
        href="https://github.com/altairgigi/odin-practice" target="_blank" rel="noopener noreferrer" className="text-white hover:underline mt-2 sm:mt-0">
        GitHub Repository
      </a>
    </footer>
  )
};