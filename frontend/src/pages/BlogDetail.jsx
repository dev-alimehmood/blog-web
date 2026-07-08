import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import api from "../api";

export default function BlogDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/posts/${id}`)
      .then(res => {
        setPost(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="p-20 text-center text-xl font-bold text-gray-500">Loading Article...</div>;
  if (!post) {
    return <div className="p-20 text-center text-2xl font-bold">Post not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/blog" className="inline-flex items-center text-blue-600 font-bold mb-8 hover:underline">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Articles
      </Link>
      
      <motion.article 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl overflow-hidden shadow-sm border-white/50"
      >
        <div className="h-[400px] relative">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-8 left-8 right-8">
            <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-sm uppercase tracking-wide mb-4 inline-block">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-md">
              {post.title}
            </h1>
          </div>
        </div>
        
        <div className="p-8 md:p-12 bg-white/40 backdrop-blur">
          <div className="flex items-center justify-between border-b border-gray-200/50 pb-8 mb-8">
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-100 to-indigo-100 text-blue-700 flex items-center justify-center text-lg font-bold mr-4 border border-blue-200 shadow-sm">
                {post.authorId?.name?.charAt(0) || 'U'}
              </div>
              <div>
                <span className="block font-bold text-gray-900">{post.authorId?.name || 'Unknown'}</span>
                <span className="text-sm text-gray-500 font-medium">{new Date(post.createdAt).toLocaleDateString()} • {post.views?.toLocaleString() || 0} views</span>
              </div>
            </div>
          </div>

          <div className="prose prose-lg prose-blue max-w-none text-gray-700 font-medium">
            <p className="text-xl text-gray-800 leading-relaxed font-semibold mb-8">
              {post.excerpt}
            </p>
            <p className="mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor. Ut in nulla enim. Phasellus molestie magna non est bibendum non venenatis nisl tempor.
            </p>
            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">The Importance of {post.category}</h2>
            <p className="mb-6">
              Suspendisse dictum feugiat nisl ut dapibus. Mauris iaculis porttitor posuere. Praesent id metus massa, ut blandit odio. Proin quis tortor orci. Etiam at risus et justo dignissim congue. Donec congue lacinia dui, a porttitor lectus condimentum laoreet. Nunc eu ullamcorper orci. Quisque eget odio ac lectus vestibulum faucibus eget in metus.
            </p>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
