import { Home, PaintBucket, ShoppingCart } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center gap-2">
          <PaintBucket className="h-7 w-7 text-indigo-600 sm:h-8 sm:w-8" />
          <h1 className="text-xl font-bold text-gray-800 sm:text-2xl">ColorVision</h1>
        </div>

        <nav className="hidden gap-8 md:flex">
          <a href="#" className="flex items-center text-gray-600 hover:text-indigo-600">
            <Home className="mr-1 h-5 w-5" />
            <span>Home</span>
          </a>
          <a href="#" className="text-gray-600 hover:text-indigo-600">Shop</a>
          <a href="#" className="text-gray-600 hover:text-indigo-600">Gallery</a>
          <a href="#" className="text-gray-600 hover:text-indigo-600">About</a>
        </nav>

        <div className="flex items-center gap-4">
          <button type="button" className="relative cursor-pointer p-2" aria-label="Cart, 0 items">
            <ShoppingCart className="h-6 w-6 text-gray-600 hover:text-indigo-600" />
            <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-xs text-white">
              0
            </span>
          </button>
          <button type="button" className="hidden cursor-pointer rounded-md bg-indigo-600 px-4 py-2 text-white transition hover:bg-indigo-700 md:block">
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
}
