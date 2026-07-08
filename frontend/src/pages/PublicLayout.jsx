import { Outlet, Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <nav className="glass-nav sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                BlogCMS
              </Link>
              <div className="hidden md:ml-10 md:flex md:space-x-8">
                <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Home</Link>
                <Link to="/blog" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Blog</Link>
                <Link to="/about" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">About</Link>
                <Link to="/contact" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Contact</Link>
              </div>
            </div>
            <div className="flex items-center">
              <Link to="/admin" className="text-gray-600 hover:text-blue-600 mr-4 transition-colors font-medium">Admin Login</Link>
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2 rounded-full hover:shadow-lg hover:-translate-y-0.5 transition-all shadow-md font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="glass border-t py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 font-medium">
          <p>&copy; 2026 BlogCMS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
