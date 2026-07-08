import { useState, useEffect } from "react";
import { FileText, Link as LinkIcon, Edit3, Eye } from "lucide-react";
import { motion } from "framer-motion";
import api from "../api";
import { mockPosts } from "../mockData";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/stats')
      .then(res => {
        setStats(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-10 text-center font-bold text-gray-500">Loading Dashboard...</div>;
  if (!stats) return <div className="p-10 text-center font-bold text-red-500">Error loading stats. Check database connection.</div>;
  
  const statCards = [
    { title: "Total Posts", value: stats.totalPosts, icon: FileText, color: "text-blue-600", bg: "bg-blue-100", border: "border-blue-200" },
    { title: "Published", value: stats.published, icon: Eye, color: "text-green-600", bg: "bg-green-100", border: "border-green-200" },
    { title: "Pending Review", value: stats.pendingReview, icon: Edit3, color: "text-yellow-600", bg: "bg-yellow-100", border: "border-yellow-200" },
    { title: "Live Backlinks", value: stats.liveBacklinks, icon: LinkIcon, color: "text-purple-600", bg: "bg-purple-100", border: "border-purple-200" },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: i * 0.1 }}
            className={`glass-card p-6 rounded-2xl flex items-center border-l-4 ${stat.border}`}
          >
            <div className={`p-4 rounded-xl ${stat.bg} ${stat.color} mr-5 shadow-sm`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">{stat.title}</p>
              <h3 className="text-3xl font-extrabold text-gray-900">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="glass-card rounded-3xl overflow-hidden"
      >
        <div className="px-8 py-5 border-b border-white/40 bg-white/40 backdrop-blur">
          <h3 className="font-bold text-gray-800 text-lg">Recent Posts Activity</h3>
        </div>
        <div className="divide-y divide-white/40">
          {mockPosts.slice(0, 5).map((post) => (
            <div key={post.id} className="p-6 px-8 flex items-center justify-between hover:bg-white/50 transition-colors cursor-pointer group">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-lg overflow-hidden mr-4 shadow-sm group-hover:scale-105 transition-transform">
                  <img src={post.image} alt="" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{post.title}</h4>
                  <p className="text-sm text-gray-500 mt-1 font-medium">By {post.author} • {post.date}</p>
                </div>
              </div>
              <div>
                <span className={`px-4 py-1.5 rounded-full text-xs font-bold shadow-sm ${
                  post.status === 'Published' ? 'bg-green-100 text-green-700 border border-green-200' :
                  post.status === 'Draft' ? 'bg-gray-200 text-gray-700 border border-gray-300' :
                  'bg-yellow-100 text-yellow-700 border border-yellow-200'
                }`}>
                  {post.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
