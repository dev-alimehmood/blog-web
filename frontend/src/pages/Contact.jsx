import { motion } from "framer-motion";

export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-10 shadow-sm"
      >
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Get in Touch</h1>
        <p className="text-gray-600 mb-8 font-medium">We'd love to hear from you. Send us a message.</p>

        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
              <input type="text" className="w-full px-4 py-3 glass rounded-xl border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-inner" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
              <input type="email" className="w-full px-4 py-3 glass rounded-xl border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-inner" placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
            <textarea rows="5" className="w-full px-4 py-3 glass rounded-xl border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-inner" placeholder="How can we help you?"></textarea>
          </div>
          <button type="button" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg hover:scale-105 transition-all w-full md:w-auto">
            Send Message
          </button>
        </form>
      </motion.div>
    </div>
  );
}
