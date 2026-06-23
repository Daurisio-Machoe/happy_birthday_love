import { motion } from "framer-motion";

export default function MiniHeader() {
  return (
    <nav className="fixed top-0 w-full bg-gradient-to-r from-indigo-500 via-purple-400 to-pink-300 shadow-md px-6 py-4 ">
      {/* Logo animada */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold text-white animate-pulse"
      >
        <span className="text-pink-200 tracking-tighter">Ol</span> <span className="text-blue-200 tracking-tighter -ml-3 ">Dau</span> 
      </motion.div>
    </nav>
  );
}
