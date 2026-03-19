"use client";

import { motion } from "framer-motion";

const brands = [
  { name: "ACINDAR", sub: "Hierros y aceros" },
  { name: "TERNIUM", sub: "Acero plano" },
  { name: "SAINT-GOBAIN", sub: "Construcción" },
  { name: "ELIANE", sub: "Porcelanatos" },
  { name: "WEBER", sub: "Pegamentos y sellados" },
];

export default function Brands() {
  return (
    <section className="bg-zinc-900 border-y border-zinc-800 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-[#E85020] text-xs font-bold uppercase tracking-widest">
            Respaldo
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-black text-white tracking-tight">
            Representantes oficiales de{" "}
            <span className="text-zinc-400">las mejores marcas.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {brands.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 flex flex-col items-center text-center hover:border-[#E85020]/30 transition-colors duration-300 group"
            >
              <div className="w-12 h-12 bg-[#E85020]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#E85020]/20 transition-colors">
                <span className="text-[#E85020] font-black text-lg">
                  {b.name[0]}
                </span>
              </div>
              <div className="font-black text-white text-sm uppercase tracking-wider">
                {b.name}
              </div>
              <div className="text-zinc-500 text-xs mt-1">{b.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
