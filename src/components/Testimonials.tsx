"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Eduardo",
    role: "Transportista",
    text: "Excelente atención, más para nosotros los transportistas. Siempre encuentro lo que necesito y el servicio es rápido.",
    stars: 5,
  },
  {
    name: "Pablo",
    role: "Constructor",
    text: "Buena atención de toda la gente. Calidad y precio de sus productos, difícil de encontrar en otro lado.",
    stars: 5,
  },
  {
    name: "Luis",
    role: "Arquitecto",
    text: "Buen lugar y gran stock de hierros. La atención de su personal fue excelente. Los recomiendo sin dudarlo.",
    stars: 5,
  },
  {
    name: "Martín R.",
    role: "Desarrollista",
    text: "Llevamos más de 10 años trabajando con MDonzelli para nuestras obras. El asesoramiento técnico es de primera.",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-zinc-950 py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-[#E85020] text-xs font-bold uppercase tracking-widest">
            Testimonios
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight text-white">
            Lo que dicen{" "}
            <span className="text-zinc-400">nuestros clientes.</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col hover:border-zinc-700 transition-colors duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <Star
                    key={si}
                    size={14}
                    className="text-[#E85020] fill-[#E85020]"
                  />
                ))}
              </div>

              <p className="text-zinc-300 text-sm leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="mt-5 pt-5 border-t border-zinc-800 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E85020]/20 flex items-center justify-center text-[#E85020] font-black text-sm shrink-0">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-zinc-500 text-xs">{t.role} · Google</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
