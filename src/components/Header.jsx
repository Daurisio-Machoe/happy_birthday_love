import { motion } from "framer-motion";

export default function Header() {
  return (
    <header className=" mt-10 w-full h-screen bg-gradient-to-r from-pink-400  to-pink-200 flex flex-col items-center justify-center text-center px-4">
      
      {/* Título principal */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="font-greatvibes text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white drop-shadow-lg"
      >
        Feliz Aniversário, Amor!
      </motion.h1>

      {/* Subtítulo */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="font-poppins mt-6 text-xl sm:text-2xl md:text-2xl lg:text-3xl text-pink-100 font-light max-w-2xl"
      >
        Hoje celebramos você, minha razão de sorrir 💖
      </motion.p>

      {/* Ícones decorativos */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="mt-10 flex space-x-4"
      >
        <span className="text-2xl sm:text-3xl md:text-4xl animate-bounce">💕</span>
        <span className="text-2xl sm:text-3xl md:text-4xl animate-bounce delay-200">🎉</span>
        <span className="text-2xl sm:text-3xl md:text-4xl animate-bounce delay-500">🌹</span>
      </motion.div>
    </header>
  );
}
