import { Link } from "react-router-dom";
import { mockPosts } from "../mockData";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center py-24 glass rounded-3xl mb-16 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/50 to-purple-100/50 -z-10"></div>
        <h1 className="text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Welcome to <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">BlogCMS</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto font-medium">
          Discover insights on Next.js, React, SEO, and Backlink Management in our latest articles.
        </p>
        <Link to="/blog" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-full font-bold hover:shadow-lg hover:scale-105 transition-all shadow-md inline-block">
          Explore Articles
        </Link>
      </motion.section>

      {/* Featured Posts Grid */}
      <section>
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900">Featured Articles</h2>
          <Link to="/blog" className="text-blue-600 font-bold hover:underline">View all</Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mockPosts.slice(0, 3).map((post, i) => (
            <motion.div 
              key={post.id} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
            >
              <div className="h-48 overflow-hidden relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/80 backdrop-blur text-blue-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3 font-medium">
                  <span>{post.date}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2 text-sm">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-100 to-purple-100 text-blue-700 flex items-center justify-center text-xs font-bold mr-3 border border-blue-200">
                      {post.author.charAt(0)}
                    </div>
                    <span className="text-sm font-bold text-gray-700">{post.author}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
