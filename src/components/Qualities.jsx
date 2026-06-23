import { motion } from "framer-motion";

export default function Qualities() {
  const qualities = [
    {
      nome: "Simpatia e Doçura",
      descricao: "Ela transmite ternura em cada gesto, com uma simpatia que aquece o coração."
    },
    {
      nome: "Beleza Formosa",
      descricao: "Linda e encantadora, sua presença me faz morrer de amores todos os dias."
    },
    {
      nome: "Maravilhosa",
      descricao: "Uma pessoa incrível, que ilumina minha vida com sua essência única."
    },
    {
      nome: "Presente Divino",
      descricao: "Um tesouro celestial, dado por Deus para transformar minha existência em felicidade."
    }
  ];

  return (
    <section className="w-full min-h-screen bg-gradient-to-r from-[#F2F2F2] via-[#999B9A] to-[#03738C] flex flex-col items-center justify-center px-6 py-12">
      
      {/* Título da seção */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="font-sansita text-3xl sm:text-4xl md:text-5xl text-[#D92938] mb-10 text-center"
      >
        As Qualidades da Minha Coisa Linda
      </motion.h2>

      {/* Renderização das qualidades */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl">
        {qualities.map((q, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.3, duration: 0.8 }}
            className="bg-[#F2F2F2] rounded-lg shadow-lg p-6 text-center"
          >
            <h3 className="font-poppins text-xl sm:text-2xl text-[#000000] font-semibold mb-3">
              {q.nome}
            </h3>
            <p className="font-poppins text-md sm:text-lg text-[#03738C] leading-relaxed">
              {q.descricao}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
