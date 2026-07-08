import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200/80">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-extrabold tracking-tight text-gray-900 hover:text-blue-700 transition-colors shrink-0"
        >
          Journals
        </Link>

        {/* Nav links */}
        <nav className="flex items-center gap-1 text-sm font-medium">
          <Link href="/" className="px-3 py-1.5 text-gray-600 rounded-md hover:bg-gray-100 hover:text-gray-900 transition-colors">
            Home
          </Link>
          <Link href="/categories" className="px-3 py-1.5 text-gray-600 rounded-md hover:bg-gray-100 hover:text-gray-900 transition-colors">
            Categories
          </Link>
          <Link href="/about" className="px-3 py-1.5 text-gray-600 rounded-md hover:bg-gray-100 hover:text-gray-900 transition-colors">
            About
          </Link>
          <Link
            href="/admin"
            className="ml-3 px-3 py-1.5 text-gray-400 rounded-md hover:bg-gray-100 hover:text-gray-600 transition-colors"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
