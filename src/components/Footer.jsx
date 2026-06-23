import { motion } from "framer-motion";

export default function Footer() {
  const palavras = [
    "Esposa",
    "Amada",
    "Amante",
    "Cúmplice",
    "Mãe dos meus filhos",
    "Companheira",
  ];

  return (
    <footer className="relative w-full h-28 overflow-hidden bg-gradient-to-r from-[#03738C] via-[#999B9A] to-[#D92938]">
      {/* Texto fixo */}
      <div className="absolute left-0 top-0 z-10 flex items-center h-full w-[230px] px-3 bg-[#03738C]">
        <h2 className="font-sansita text-xl sm:text-3xl md:text-4xl text-[#F2F2F2]">
          Quero que sejas minha
        </h2>
      </div>

      {/* Carrossel */}
      <div className="absolute inset-0 flex items-center overflow-hidden">
        <motion.div
          className="flex gap-8 whitespace-nowrap"
          animate={{
            x: ["100%", "-100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {/* Duplicamos as palavras para criar um loop contínuo */}
          {[...palavras, ...palavras].map((palavra, index) => (
            <div
              key={index}
              className="font-poppins text-xl text-white bg-black/40 px-4 py-2 rounded-lg"
            >
              {palavra}
            </div>
          ))}
        </motion.div>
      </div>
    </footer>
  );
}