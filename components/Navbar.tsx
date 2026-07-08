import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between py-5 border-b border-gray-100">
          <Link href="/" className="text-3xl font-extrabold text-gray-900 tracking-tight hover:text-blue-700 transition-colors">
            Journals
          </Link>
          <span className="text-sm text-gray-500 font-medium mt-2 sm:mt-0">Thoughts on life, technology &amp; everything in between</span>
        </div>
        <nav className="flex flex-wrap gap-2 py-3 justify-center sm:justify-start">
          <Link
            href="/"
            className="px-4 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-blue-50 hover:text-blue-700 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/categories"
            className="px-4 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-blue-50 hover:text-blue-700 transition-colors"
          >
            Categories
          </Link>
          <Link
            href="/about"
            className="px-4 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-blue-50 hover:text-blue-700 transition-colors"
          >
            About
          </Link>
          <Link
            href="/admin"
            className="px-4 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-blue-50 hover:text-blue-700 transition-colors sm:ml-auto"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
