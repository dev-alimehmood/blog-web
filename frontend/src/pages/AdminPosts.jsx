import { useState, useEffect } from "react";
import { Plus, Search, MoreHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import api from "../api";

export default function AdminPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/posts')
      .then(res => {
        setPosts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-10 text-center font-bold text-gray-500">Loading Posts...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-3xl font-extrabold text-gray-800">Posts Directory</h2>
        <Link to="/admin/posts/new" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-xl hover:shadow-lg hover:scale-105 transition-all flex items-center shadow-md font-bold">
          <Plus className="w-5 h-5 mr-2" />
          Create Post
        </Link>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-3xl overflow-hidden"
      >
        <div className="p-5 border-b border-white/40 bg-white/40 backdrop-blur flex justify-between items-center">
          <div className="relative w-80">
            <Search className="w-5 h-5 absolute left-4 top-2.5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search posts..." 
              className="w-full pl-11 pr-4 py-2.5 glass rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm"
            />
          </div>
          <div className="flex space-x-3">
            <select className="glass border-white/50 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 shadow-sm focus:outline-none">
              <option>All Statuses</option>
              <option>Published</option>
              <option>Draft</option>
              <option>In Review</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/40 text-xs font-bold text-gray-500 uppercase tracking-wider bg-white/20">
                <th className="p-5">Post</th>
                <th className="p-5">Status</th>
                <th className="p-5">Category</th>
                <th className="p-5">Status</th>
                <th className="p-5">Date</th>
                <th className="p-5">Views</th>
                <th className="p-5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/30 text-sm">
              {posts.map((post) => (
                <tr key={post._id} className="hover:bg-white/50 transition-colors group">
                  <td className="p-5">
                    <div className="font-bold text-gray-900 mb-1">{post.title}</div>
                    <div className="text-gray-500 text-xs font-medium line-clamp-1 max-w-[300px]">{post.excerpt}</div>
                  </td>
                  <td className="p-5 font-bold text-gray-700">{post.authorId?.name || 'Unknown'}</td>
                  <td className="p-5">
                    <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold border border-blue-100">
                      {post.category}
                    </span>
                  </td>
                  <td className="p-5">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                      post.status === 'Published' ? 'bg-green-100 text-green-700 border border-green-200' :
                      post.status === 'Draft' ? 'bg-gray-100 text-gray-700 border border-gray-200' :
                      'bg-orange-100 text-orange-700 border border-orange-200'
                    }`}>
                      {post.status}
                    </span>
                  </td>
                  <td className="p-5 text-gray-500 font-medium">{new Date(post.createdAt).toLocaleDateString()}</td>
                  <td className="p-5 font-bold text-gray-700">{post.views?.toLocaleString() || 0}</td>
                  <td className="p-5 text-right">
                    <button className="p-2 hover:bg-white rounded-lg text-gray-400 hover:text-blue-600 transition-colors shadow-sm">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
