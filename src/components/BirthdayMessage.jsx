import { motion } from "framer-motion";

export default function BirthdayMessage() {
  return (
    <section className="w-full min-h-screen bg-[#F2F2F2] flex flex-col items-center justify-center text-center px-6 py-12">
      
      {/* Título da mensagem */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="font-sansita text-3xl sm:text-4xl md:text-5xl text-[#D92938] mb-6"
      >
        Olga meu amor
      </motion.h2>

      {/* Texto da mensagem */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="font-poppins text-lg sm:text-xl md:text-2xl text-[#000000] max-w-3xl leading-relaxed"
      >
        <div className="py-5 px-2 rounded-md shadow-lg mb-5" >
          Hoje é o teu dia especial, e eu quero celebrá‑lo com toda a intensidade que o meu coração sente por ti. 
          Cada aniversário teu é mais do que uma data: é a lembrança de como a minha vida se tornou mais bela desde que te conheci.  
          Com certeza és a razão do meu stress mas tambem da minha felicidade, mitas vezes me tirar do sério mas tenho que confeçar que és a inspiração dos meus sonhos e a certeza de que o amor verdadeiro existe.  
        </div>
        <br /> 
        <div className="py-5 px-2 rounded-md shadow-lg mb-5" >
          Não te vou desejar 1000 anos de vida, pois seria uma grande ironía, desejo que nesse breve sopro que é a existencia, possamos tiras das pequenas coisas, grandes emoções, e fazer das coisa insignificantes um espetáculo da vida. que cada abraço seja cheio de ternura e que cada palavra que eu te diga seja um reflexo do amor que sinto por te.
          <br />
        </div>
        <div className="py-5 px-2 rounded-md shadow-lg mb-5" >
          Te amar com certeza é um mimo, mesmo com tanta teimosia entulhada em si baixinha, eu não aguento contigo 
        </div>
      </motion.p>

      {/* Assinatura */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="font-greatvibes text-2xl sm:text-3xl text-[#03738C] mt-8"
      >
        Com todo o meu amor, Daurisio 💖
      </motion.p>
    </section>
  );
}
