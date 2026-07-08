import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../api";

export default function BlogList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/posts')
      .then(res => {
        // Only show published posts on the public blog
        const publishedPosts = res.data.filter(p => p.status === 'Published');
        setPosts(publishedPosts);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-20 text-center text-xl font-bold text-gray-500">Loading Articles...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6 drop-shadow-sm tracking-tight">
          Our Latest <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Articles</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">
          Discover insights, tutorials, and strategies from our expert team to elevate your digital presence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, i) => (
          <Link key={post._id} to={`/blog/${post._id}`}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass-card rounded-3xl overflow-hidden group cursor-pointer flex flex-col h-full"
            >
              <div className="h-52 overflow-hidden relative">
                <img src={post.imageUrl || 'https://picsum.photos/800/400'} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur text-blue-700 px-3 py-1.5 rounded-full text-xs font-bold shadow-sm uppercase tracking-wide">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center text-sm text-gray-500 mb-3 font-medium">
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                  <span className="mx-2">•</span>
                  <span>{post.views?.toLocaleString() || 0} views</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-6 line-clamp-3 text-sm flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto border-t border-gray-100/50 pt-4">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-100 to-indigo-100 text-blue-700 flex items-center justify-center text-xs font-bold mr-3 border border-blue-200">
                      {post.authorId?.name?.charAt(0) || 'U'}
                    </div>
                    <span className="text-sm font-bold text-gray-700">{post.authorId?.name || 'Unknown'}</span>
                  </div>
                  <span className="text-blue-600 text-sm font-bold group-hover:translate-x-1 transition-transform flex items-center">
                    Read <span className="ml-1">&rarr;</span>
                  </span>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
