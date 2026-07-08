import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-12 text-center shadow-sm relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/40 to-purple-100/40 -z-10"></div>
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
          About <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">BlogCMS</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium leading-relaxed">
          We are dedicated to providing the best content management and SEO backlink platform. 
          Our modern stack is built with React, Tailwind CSS, and a premium glassmorphism design 
          to deliver an unparalleled user experience.
        </p>
      </motion.div>
    </div>
  );
}
