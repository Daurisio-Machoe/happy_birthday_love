import { useState } from "react";
import { motion } from "framer-motion";

export default function SurpriseSection() {
  const [showSurprise, setShowSurprise] = useState(false);

  return (
    <section className="w-full min-h-screen bg-gradient-to-r from-[#D92938] via-[#03738C] to-[#999B9A] flex flex-col items-center justify-center text-center px-6 py-12">
      
      {/* Título da seção */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="font-sansita text-3xl sm:text-4xl md:text-5xl text-[#F2F2F2] mb-8"
      >
        Um botão especial só para ti 💖
      </motion.h2>

      {/* Botão surpresa */}
      <button
        onClick={() => setShowSurprise(true)}
        className="px-6 py-3 bg-[#000000] text-[#F2F2F2] rounded-lg shadow-lg hover:bg-[#03738C] transition font-poppins text-lg"
      >
        Clique para a surpresa 🎉
      </button>

      {/* Mensagem revelada */}
      {showSurprise && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mt-10 text-2xl sm:text-3xl font-greatvibes text-[#F2F2F2]"
        >
          💕 Olga, tu és o meu maior presente divino 💕, Te amo coisa linda
        </motion.div>
      )}
    </section>
  );
}
